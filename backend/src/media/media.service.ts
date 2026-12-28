import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import * as fs from 'fs';
import * as path from 'path';
import { PrismaService } from '../prisma/prisma.service';
import { AuditService } from '../audit/audit.service';
import { UpdateMediaDto } from './dto/update-media.dto';

@Injectable()
export class MediaService {
  private readonly uploadDir = path.resolve(process.cwd(), 'uploads');

  constructor(
    private prisma: PrismaService,
    private auditService: AuditService,
  ) {
    if (!fs.existsSync(this.uploadDir)) {
      fs.mkdirSync(this.uploadDir, { recursive: true });
    }
  }

  async uploadFile(file: Express.Multer.File, adminId: string, altText?: string) {
    if (!file) {
      throw new BadRequestException('No file uploaded');
    }

    const allowedMimes = ['image/jpeg', 'image/png', 'image/webp', 'image/svg+xml', 'image/gif'];
    if (!allowedMimes.includes(file.mimetype)) {
      if (fs.existsSync(file.path)) fs.unlinkSync(file.path);
      throw new BadRequestException('Unsupported media format. Only JPEG, PNG, WEBP, SVG, and GIF are allowed.');
    }

    // Magic-byte signature verification for binary image formats
    if (file.mimetype !== 'image/svg+xml' && fs.existsSync(file.path)) {
      const fd = fs.openSync(file.path, 'r');
      const buf = Buffer.alloc(12);
      fs.readSync(fd, buf, 0, 12, 0);
      fs.closeSync(fd);

      const isJpeg = buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff;
      const isPng = buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47;
      const isGif = buf.slice(0, 3).toString('ascii') === 'GIF';
      const isWebp = buf.slice(0, 4).toString('ascii') === 'RIFF' && buf.slice(8, 12).toString('ascii') === 'WEBP';

      if (!isJpeg && !isPng && !isGif && !isWebp) {
        fs.unlinkSync(file.path);
        throw new BadRequestException('File content does not match a valid image signature.');
      }
    }

    const publicUrl = `/uploads/${file.filename}`;

    const asset = await this.prisma.mediaAsset.create({
      data: {
        filename: file.filename,
        originalName: file.originalname,
        mimeType: file.mimetype,
        sizeBytes: file.size,
        storagePath: file.path,
        url: publicUrl,
        altText: altText || file.originalname.replace(/\.[^/.]+$/, ''),
      },
    });

    await this.auditService.logAction({
      userId: adminId,
      action: 'MEDIA_UPLOADED',
      entity: 'MediaAsset',
      entityId: asset.id,
      details: { filename: asset.filename, sizeBytes: asset.sizeBytes },
    });

    return asset;
  }

  async findAll(params: { page?: number; limit?: number; search?: string; mimeType?: string }) {
    const page = params.page || 1;
    const limit = params.limit || 24;
    const skip = (page - 1) * limit;

    const where: any = {};
    if (params.mimeType) where.mimeType = { startsWith: params.mimeType };
    if (params.search) {
      where.OR = [
        { originalName: { contains: params.search, mode: 'insensitive' } },
        { altText: { contains: params.search, mode: 'insensitive' } },
      ];
    }

    const [total, items] = await Promise.all([
      this.prisma.mediaAsset.count({ where }),
      this.prisma.mediaAsset.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
      }),
    ]);

    return {
      items,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async update(id: string, dto: UpdateMediaDto, adminId: string) {
    const asset = await this.prisma.mediaAsset.findUnique({ where: { id } });
    if (!asset) throw new NotFoundException('Media asset not found');

    const updated = await this.prisma.mediaAsset.update({
      where: { id },
      data: dto,
    });

    await this.auditService.logAction({
      userId: adminId,
      action: 'MEDIA_METADATA_UPDATED',
      entity: 'MediaAsset',
      entityId: id,
    });

    return updated;
  }

  async delete(id: string, adminId: string) {
    const asset = await this.prisma.mediaAsset.findUnique({ where: { id } });
    if (!asset) throw new NotFoundException('Media asset not found');

    // Check if asset URL is referenced in active posts or portfolio projects
    const [blogRefCount, projRefCount] = await Promise.all([
      this.prisma.blogPost.count({ where: { coverImage: asset.url } }),
      this.prisma.portfolioProject.count({ where: { coverImage: asset.url } }),
    ]);

    if (blogRefCount > 0 || projRefCount > 0) {
      throw new BadRequestException('Cannot delete this asset: it is currently referenced as a cover image in active content.');
    }

    if (fs.existsSync(asset.storagePath)) {
      try {
        fs.unlinkSync(asset.storagePath);
      } catch (err) {
        console.warn('Failed to delete file from disk:', err);
      }
    }

    await this.prisma.mediaAsset.delete({ where: { id } });

    await this.auditService.logAction({
      userId: adminId,
      action: 'MEDIA_DELETED',
      entity: 'MediaAsset',
      entityId: id,
      details: { filename: asset.filename },
    });

    return { success: true, message: 'Media asset deleted successfully' };
  }
}
