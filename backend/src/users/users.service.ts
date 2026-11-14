import { Injectable, ConflictException, NotFoundException, BadRequestException } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { PrismaService } from '../prisma/prisma.service';
import { AuditService } from '../audit/audit.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UsersService {
  constructor(
    private prisma: PrismaService,
    private auditService: AuditService,
  ) {}

  async findAll() {
    return this.prisma.adminUser.findMany({
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        isActive: true,
        lastLoginAt: true,
        createdAt: true,
        updatedAt: true,
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: string) {
    const user = await this.prisma.adminUser.findUnique({
      where: { id },
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        isActive: true,
        lastLoginAt: true,
        createdAt: true,
        updatedAt: true,
      },
    });
    if (!user) {
      throw new NotFoundException('Admin user not found');
    }
    return user;
  }

  async create(dto: CreateUserDto, currentAdminId: string) {
    const existing = await this.prisma.adminUser.findUnique({
      where: { email: dto.email.toLowerCase().trim() },
    });
    if (existing) {
      throw new ConflictException('An administrator with this email already exists');
    }

    const passwordHash = await bcrypt.hash(dto.password, 10);
    const user = await this.prisma.adminUser.create({
      data: {
        email: dto.email.toLowerCase().trim(),
        name: dto.name.trim(),
        passwordHash,
        role: dto.role,
        isActive: true,
      },
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        isActive: true,
        createdAt: true,
      },
    });

    await this.auditService.logAction({
      userId: currentAdminId,
      action: 'ADMIN_CREATED',
      entity: 'AdminUser',
      entityId: user.id,
      details: { email: user.email, role: user.role },
    });

    return user;
  }

  async update(id: string, dto: UpdateUserDto, currentAdminId: string) {
    const user = await this.prisma.adminUser.findUnique({ where: { id } });
    if (!user) {
      throw new NotFoundException('Admin user not found');
    }

    const data: any = {};
    if (dto.name) data.name = dto.name.trim();
    if (dto.email) data.email = dto.email.toLowerCase().trim();
    if (dto.role) data.role = dto.role;
    if (typeof dto.isActive === 'boolean') {
      if (id === currentAdminId && !dto.isActive) {
        throw new BadRequestException('You cannot deactivate your own administrative account');
      }
      data.isActive = dto.isActive;
    }
    if (dto.password) {
      data.passwordHash = await bcrypt.hash(dto.password, 10);
    }

    const updated = await this.prisma.adminUser.update({
      where: { id },
      data,
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        isActive: true,
        updatedAt: true,
      },
    });

    await this.auditService.logAction({
      userId: currentAdminId,
      action: 'ADMIN_UPDATED',
      entity: 'AdminUser',
      entityId: id,
      details: { changedFields: Object.keys(data) },
    });

    return updated;
  }

  async delete(id: string, currentAdminId: string) {
    if (id === currentAdminId) {
      throw new BadRequestException('You cannot delete your own administrative account');
    }
    const user = await this.prisma.adminUser.findUnique({ where: { id } });
    if (!user) {
      throw new NotFoundException('Admin user not found');
    }

    await this.prisma.adminUser.delete({ where: { id } });

    await this.auditService.logAction({
      userId: currentAdminId,
      action: 'ADMIN_DELETED',
      entity: 'AdminUser',
      entityId: id,
      details: { email: user.email, role: user.role },
    });

    return { success: true, message: 'Administrator account deleted' };
  }
}
