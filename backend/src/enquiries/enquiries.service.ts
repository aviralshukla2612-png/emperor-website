import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { AuditService } from '../audit/audit.service';
import { CreateEnquiryDto } from './dto/create-enquiry.dto';
import { UpdateEnquiryDto } from './dto/update-enquiry.dto';
import { CreateEnquiryNoteDto } from './dto/create-enquiry-note.dto';
import { EnquiryStatus } from '@prisma/client';

@Injectable()
export class EnquiriesService {
  constructor(
    private prisma: PrismaService,
    private auditService: AuditService,
  ) {}

  async createPublicEnquiry(dto: CreateEnquiryDto) {
    // Anti-spam honeypot check: if botField is filled, quietly succeed without persisting
    if (dto.botField && dto.botField.trim().length > 0) {
      return { success: true, message: 'Enquiry received successfully.' };
    }

    const enquiry = await this.prisma.contactEnquiry.create({
      data: {
        fullName: dto.fullName.trim(),
        email: dto.email.toLowerCase().trim(),
        countryCode: dto.countryCode || '+91',
        phone: dto.phone.trim(),
        service: dto.service || null,
        budget: dto.budget || null,
        customBudget: dto.customBudget || null,
        message: dto.message.trim(),
        sourcePage: dto.sourcePage || '/contact',
        status: EnquiryStatus.NEW,
      },
    });

    console.log(`[ENQUIRY] New contact enquiry from ${enquiry.fullName} (${enquiry.email})`);

    return {
      success: true,
      message: 'Thank you! Your enquiry has been received. Our team will contact you within 24-48 hours.',
      id: enquiry.id,
    };
  }

  async findAll(params: {
    page?: number;
    limit?: number;
    search?: string;
    status?: EnquiryStatus;
    service?: string;
    startDate?: string;
    endDate?: string;
    isArchived?: boolean;
  }) {
    const page = params.page || 1;
    const limit = params.limit || 20;
    const skip = (page - 1) * limit;

    const where: any = {
      isArchived: params.isArchived ?? false,
    };

    if (params.status) {
      where.status = params.status;
    }

    if (params.service) {
      where.service = { contains: params.service, mode: 'insensitive' };
    }

    if (params.search) {
      where.OR = [
        { fullName: { contains: params.search, mode: 'insensitive' } },
        { email: { contains: params.search, mode: 'insensitive' } },
        { phone: { contains: params.search } },
      ];
    }

    if (params.startDate || params.endDate) {
      where.createdAt = {};
      if (params.startDate) where.createdAt.gte = new Date(params.startDate);
      if (params.endDate) where.createdAt.lte = new Date(params.endDate);
    }

    const [total, items] = await Promise.all([
      this.prisma.contactEnquiry.count({ where }),
      this.prisma.contactEnquiry.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        include: {
          _count: {
            select: { notes: true },
          },
        },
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

  async findOne(id: string) {
    const enquiry = await this.prisma.contactEnquiry.findUnique({
      where: { id },
      include: {
        notes: {
          orderBy: { createdAt: 'desc' },
          include: {
            author: {
              select: { id: true, name: true, email: true, role: true },
            },
          },
        },
      },
    });

    if (!enquiry) {
      throw new NotFoundException('Contact enquiry not found');
    }

    return enquiry;
  }

  async update(id: string, dto: UpdateEnquiryDto, adminId: string) {
    const existing = await this.prisma.contactEnquiry.findUnique({ where: { id } });
    if (!existing) {
      throw new NotFoundException('Contact enquiry not found');
    }

    const updated = await this.prisma.contactEnquiry.update({
      where: { id },
      data: dto,
    });

    await this.auditService.logAction({
      userId: adminId,
      action: 'ENQUIRY_UPDATED',
      entity: 'ContactEnquiry',
      entityId: id,
      details: { previousStatus: existing.status, newStatus: dto.status, isArchived: dto.isArchived },
    });

    return updated;
  }

  async addNote(id: string, dto: CreateEnquiryNoteDto, adminId: string) {
    const existing = await this.prisma.contactEnquiry.findUnique({ where: { id } });
    if (!existing) {
      throw new NotFoundException('Contact enquiry not found');
    }

    const note = await this.prisma.enquiryNote.create({
      data: {
        enquiryId: id,
        authorId: adminId,
        note: dto.note.trim(),
      },
      include: {
        author: {
          select: { id: true, name: true, email: true },
        },
      },
    });

    await this.auditService.logAction({
      userId: adminId,
      action: 'ENQUIRY_NOTE_ADDED',
      entity: 'ContactEnquiry',
      entityId: id,
      details: { noteLength: dto.note.length },
    });

    return note;
  }

  async exportCsv(status?: EnquiryStatus) {
    const where: any = {};
    if (status) where.status = status;

    const items = await this.prisma.contactEnquiry.findMany({
      where,
      orderBy: { createdAt: 'desc' },
    });

    const headers = ['ID', 'Date', 'Full Name', 'Email', 'Phone', 'Service', 'Budget', 'Status', 'Message'];
    const escapeCsv = (str: string | null | undefined) => {
      if (!str) return '""';
      const clean = String(str).replace(/"/g, '""');
      return `"${clean}"`;
    };

    const rows = items.map((i) => [
      i.id,
      i.createdAt.toISOString(),
      escapeCsv(i.fullName),
      escapeCsv(i.email),
      escapeCsv(`${i.countryCode} ${i.phone}`),
      escapeCsv(i.service),
      escapeCsv(i.budget || i.customBudget),
      escapeCsv(i.status),
      escapeCsv(i.message),
    ].join(','));

    return [headers.join(','), ...rows].join('\n');
  }

  async delete(id: string, adminId: string) {
    const existing = await this.prisma.contactEnquiry.findUnique({ where: { id } });
    if (!existing) {
      throw new NotFoundException('Contact enquiry not found');
    }

    await this.prisma.contactEnquiry.delete({ where: { id } });

    await this.auditService.logAction({
      userId: adminId,
      action: 'ENQUIRY_DELETED',
      entity: 'ContactEnquiry',
      entityId: id,
      details: { email: existing.email, name: existing.fullName },
    });

    return { success: true, message: 'Enquiry deleted' };
  }
}
