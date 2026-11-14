import {
  Injectable,
  NotFoundException,
  BadRequestException,
  ForbiddenException,
} from '@nestjs/common';
import * as fs from 'fs';
import * as path from 'path';
import { PrismaService } from '../prisma/prisma.service';
import { AuditService } from '../audit/audit.service';
import { CreateJobDto } from './dto/create-job.dto';
import { UpdateJobDto } from './dto/update-job.dto';
import { CreateApplicationDto } from './dto/create-application.dto';
import { UpdateApplicationStatusDto } from './dto/update-application-status.dto';
import { CreateApplicationNoteDto } from './dto/create-application-note.dto';
import { ApplicationStatus } from '@prisma/client';

@Injectable()
export class CareersService {
  private readonly resumeDir = path.resolve(process.cwd(), 'private_uploads', 'resumes');

  constructor(
    private prisma: PrismaService,
    private auditService: AuditService,
  ) {
    if (!fs.existsSync(this.resumeDir)) {
      fs.mkdirSync(this.resumeDir, { recursive: true });
    }
  }

  // --- Public Operations ---
  async getPublicJobs() {
    return this.prisma.jobOpening.findMany({
      where: { isPublished: true },
      orderBy: { displayOrder: 'asc' },
      select: {
        id: true,
        slug: true,
        title: true,
        department: true,
        type: true,
        workMode: true,
        location: true,
        experience: true,
        image: true,
        description: true,
        requirements: true,
        tags: true,
        createdAt: true,
      },
    });
  }

  async getPublicJobBySlug(slug: string) {
    const job = await this.prisma.jobOpening.findUnique({
      where: { slug },
    });
    if (!job || !job.isPublished) {
      throw new NotFoundException('Job opening not found or no longer available');
    }
    return job;
  }

  async submitApplication(
    dto: CreateApplicationDto,
    file?: Express.Multer.File,
  ) {
    if (!file) {
      throw new BadRequestException('A valid resume document (PDF, DOC, or DOCX) is required.');
    }

    // Server-side MIME & extension validation
    const allowedMimes = [
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    ];

    if (!allowedMimes.includes(file.mimetype)) {
      if (fs.existsSync(file.path)) fs.unlinkSync(file.path);
      throw new BadRequestException('Invalid resume format. Only PDF, DOC, and DOCX files are permitted.');
    }

    // Optional job link
    let matchedJob = null;
    if (dto.jobSlug) {
      matchedJob = await this.prisma.jobOpening.findUnique({
        where: { slug: dto.jobSlug },
      });
    }

    const application = await this.prisma.careerApplication.create({
      data: {
        jobId: matchedJob?.id || null,
        roleTitle: matchedJob?.title || dto.roleTitle || 'General Application',
        fullName: dto.fullName.trim(),
        email: dto.email.toLowerCase().trim(),
        phone: dto.phone.trim(),
        company: dto.company || null,
        currentlyWorking: dto.currentlyWorking || 'Yes',
        portfolioUrl: dto.portfolioUrl || null,
        message: dto.message || null,
        resumePath: file.filename,
        resumeOriginalName: file.originalname,
        resumeMimeType: file.mimetype,
        resumeSize: file.size,
        status: ApplicationStatus.NEW,
      },
    });

    // Record initial status history
    await this.prisma.applicationStatusHistory.create({
      data: {
        applicationId: application.id,
        fromStatus: ApplicationStatus.NEW,
        toStatus: ApplicationStatus.NEW,
        reason: 'Application submitted by candidate',
      },
    });

    console.log(`[CAREERS] New application submitted: ${application.fullName} for ${application.roleTitle}`);

    return {
      success: true,
      message: 'Your application has been received. Our talent acquisition team will review your profile shortly.',
      id: application.id,
    };
  }

  // --- Admin Job Operations ---
  async getAdminJobs() {
    return this.prisma.jobOpening.findMany({
      orderBy: { displayOrder: 'asc' },
      include: {
        _count: {
          select: { applications: true },
        },
      },
    });
  }

  async createJob(dto: CreateJobDto, adminId: string) {
    const existing = await this.prisma.jobOpening.findUnique({
      where: { slug: dto.slug.toLowerCase().trim() },
    });
    if (existing) {
      throw new BadRequestException('A job opening with this slug already exists');
    }

    const job = await this.prisma.jobOpening.create({
      data: {
        ...dto,
        slug: dto.slug.toLowerCase().trim(),
        tags: dto.tags || [],
      },
    });

    await this.auditService.logAction({
      userId: adminId,
      action: 'JOB_CREATED',
      entity: 'JobOpening',
      entityId: job.id,
      details: { title: job.title, slug: job.slug },
    });

    return job;
  }

  async updateJob(id: string, dto: UpdateJobDto, adminId: string) {
    const existing = await this.prisma.jobOpening.findUnique({ where: { id } });
    if (!existing) {
      throw new NotFoundException('Job opening not found');
    }

    const updated = await this.prisma.jobOpening.update({
      where: { id },
      data: dto,
    });

    await this.auditService.logAction({
      userId: adminId,
      action: 'JOB_UPDATED',
      entity: 'JobOpening',
      entityId: id,
      details: { title: updated.title },
    });

    return updated;
  }

  async deleteJob(id: string, adminId: string) {
    const existing = await this.prisma.jobOpening.findUnique({ where: { id } });
    if (!existing) {
      throw new NotFoundException('Job opening not found');
    }

    await this.prisma.jobOpening.delete({ where: { id } });

    await this.auditService.logAction({
      userId: adminId,
      action: 'JOB_DELETED',
      entity: 'JobOpening',
      entityId: id,
      details: { title: existing.title },
    });

    return { success: true, message: 'Job opening deleted' };
  }

  // --- Admin Applications Operations ---
  async getAdminApplications(params: {
    page?: number;
    limit?: number;
    status?: ApplicationStatus;
    jobId?: string;
    search?: string;
  }) {
    const page = params.page || 1;
    const limit = params.limit || 20;
    const skip = (page - 1) * limit;

    const where: any = { isArchived: false };
    if (params.status) where.status = params.status;
    if (params.jobId) where.jobId = params.jobId;
    if (params.search) {
      where.OR = [
        { fullName: { contains: params.search, mode: 'insensitive' } },
        { email: { contains: params.search, mode: 'insensitive' } },
        { phone: { contains: params.search } },
        { roleTitle: { contains: params.search, mode: 'insensitive' } },
      ];
    }

    const [total, items] = await Promise.all([
      this.prisma.careerApplication.count({ where }),
      this.prisma.careerApplication.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        include: {
          job: {
            select: { id: true, title: true, department: true },
          },
          _count: {
            select: { notes: true, history: true },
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

  async getApplicationById(id: string) {
    const application = await this.prisma.careerApplication.findUnique({
      where: { id },
      include: {
        job: true,
        notes: {
          orderBy: { createdAt: 'desc' },
          include: {
            author: { select: { id: true, name: true, email: true, role: true } },
          },
        },
        history: {
          orderBy: { createdAt: 'desc' },
          include: {
            author: { select: { id: true, name: true, email: true } },
          },
        },
      },
    });

    if (!application) {
      throw new NotFoundException('Career application not found');
    }

    return application;
  }

  async updateApplicationStatus(
    id: string,
    dto: UpdateApplicationStatusDto,
    adminId: string,
  ) {
    const existing = await this.prisma.careerApplication.findUnique({ where: { id } });
    if (!existing) {
      throw new NotFoundException('Application not found');
    }

    const updated = await this.prisma.$transaction(async (tx) => {
      const app = await tx.careerApplication.update({
        where: { id },
        data: {
          status: dto.status,
          interviewDate: dto.interviewDate ? new Date(dto.interviewDate) : undefined,
        },
      });

      await tx.applicationStatusHistory.create({
        data: {
          applicationId: id,
          authorId: adminId,
          fromStatus: existing.status,
          toStatus: dto.status,
          reason: dto.reason || `Status updated to ${dto.status}`,
        },
      });

      return app;
    });

    await this.auditService.logAction({
      userId: adminId,
      action: 'APPLICATION_STATUS_UPDATED',
      entity: 'CareerApplication',
      entityId: id,
      details: { fromStatus: existing.status, toStatus: dto.status, reason: dto.reason },
    });

    return updated;
  }

  async addApplicationNote(id: string, dto: CreateApplicationNoteDto, adminId: string) {
    const existing = await this.prisma.careerApplication.findUnique({ where: { id } });
    if (!existing) {
      throw new NotFoundException('Application not found');
    }

    const note = await this.prisma.applicationNote.create({
      data: {
        applicationId: id,
        authorId: adminId,
        note: dto.note.trim(),
      },
      include: {
        author: { select: { id: true, name: true, email: true } },
      },
    });

    await this.auditService.logAction({
      userId: adminId,
      action: 'APPLICATION_NOTE_ADDED',
      entity: 'CareerApplication',
      entityId: id,
    });

    return note;
  }

  async getResumeFile(id: string) {
    const application = await this.prisma.careerApplication.findUnique({
      where: { id },
      select: {
        resumePath: true,
        resumeOriginalName: true,
        resumeMimeType: true,
      },
    });

    if (!application) {
      throw new NotFoundException('Application not found');
    }

    const filePath = path.join(this.resumeDir, application.resumePath);
    if (!fs.existsSync(filePath)) {
      throw new NotFoundException('Resume file not found on disk');
    }

    return {
      filePath,
      originalName: application.resumeOriginalName,
      mimeType: application.resumeMimeType,
    };
  }

  async exportApplicationsCsv(status?: ApplicationStatus) {
    const where: any = { isArchived: false };
    if (status) where.status = status;

    const items = await this.prisma.careerApplication.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      include: { job: true },
    });

    const headers = ['ID', 'Date', 'Full Name', 'Email', 'Phone', 'Position', 'Company', 'Currently Working', 'Status', 'Portfolio'];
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
      escapeCsv(i.phone),
      escapeCsv(i.roleTitle || i.job?.title),
      escapeCsv(i.company),
      escapeCsv(i.currentlyWorking),
      escapeCsv(i.status),
      escapeCsv(i.portfolioUrl),
    ].join(','));

    return [headers.join(','), ...rows].join('\n');
  }
}
