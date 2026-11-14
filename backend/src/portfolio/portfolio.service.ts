import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { AuditService } from '../audit/audit.service';
import { CreatePortfolioProjectDto } from './dto/create-project.dto';
import { UpdatePortfolioProjectDto } from './dto/update-project.dto';
import { ContentStatus } from '@prisma/client';

@Injectable()
export class PortfolioService {
  constructor(
    private prisma: PrismaService,
    private auditService: AuditService,
  ) {}

  // --- Public Operations ---
  async getPublicProjects(params: {
    industry?: string;
    service?: string;
    search?: string;
  }) {
    const where: any = {
      status: ContentStatus.PUBLISHED,
    };

    if (params.industry) {
      where.industry = { equals: params.industry, mode: 'insensitive' };
    }

    if (params.service) {
      where.services = { has: params.service };
    }

    if (params.search) {
      where.OR = [
        { title: { contains: params.search, mode: 'insensitive' } },
        { shortDescription: { contains: params.search, mode: 'insensitive' } },
        { clientName: { contains: params.search, mode: 'insensitive' } },
      ];
    }

    return this.prisma.portfolioProject.findMany({
      where,
      orderBy: [{ displayOrder: 'asc' }, { createdAt: 'desc' }],
    });
  }

  async getPublicProjectBySlug(slug: string) {
    const project = await this.prisma.portfolioProject.findUnique({
      where: { slug },
    });

    if (!project || project.status !== ContentStatus.PUBLISHED) {
      throw new NotFoundException('Project not found or unpublished');
    }

    return project;
  }

  async getPublicIndustries() {
    const projects = await this.prisma.portfolioProject.findMany({
      where: { status: ContentStatus.PUBLISHED },
      select: { industry: true },
      distinct: ['industry'],
    });
    return projects.map((p: { industry: string }) => p.industry);
  }

  // --- Admin Operations ---
  async getAdminProjects(params: {
    page?: number;
    limit?: number;
    status?: ContentStatus;
    industry?: string;
    search?: string;
  }) {
    const page = params.page || 1;
    const limit = params.limit || 20;
    const skip = (page - 1) * limit;

    const where: any = {};
    if (params.status) where.status = params.status;
    if (params.industry) where.industry = params.industry;
    if (params.search) {
      where.OR = [
        { title: { contains: params.search, mode: 'insensitive' } },
        { slug: { contains: params.search, mode: 'insensitive' } },
        { clientName: { contains: params.search, mode: 'insensitive' } },
      ];
    }

    const [total, items] = await Promise.all([
      this.prisma.portfolioProject.count({ where }),
      this.prisma.portfolioProject.findMany({
        where,
        skip,
        take: limit,
        orderBy: [{ displayOrder: 'asc' }, { updatedAt: 'desc' }],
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

  async getAdminProjectById(id: string) {
    const project = await this.prisma.portfolioProject.findUnique({ where: { id } });
    if (!project) throw new NotFoundException('Portfolio project not found');
    return project;
  }

  async createProject(dto: CreatePortfolioProjectDto, adminId: string) {
    const cleanSlug = dto.slug.toLowerCase().trim().replace(/[^a-z0-9-]+/g, '-');
    const existing = await this.prisma.portfolioProject.findUnique({ where: { slug: cleanSlug } });
    if (existing) {
      throw new BadRequestException('A project with this slug already exists');
    }

    const project = await this.prisma.portfolioProject.create({
      data: {
        ...dto,
        slug: cleanSlug,
        services: dto.services || [],
        technologies: dto.technologies || [],
        galleryImages: dto.galleryImages || [],
      },
    });

    await this.auditService.logAction({
      userId: adminId,
      action: 'PORTFOLIO_PROJECT_CREATED',
      entity: 'PortfolioProject',
      entityId: project.id,
      details: { title: project.title, slug: project.slug },
    });

    return project;
  }

  async updateProject(id: string, dto: UpdatePortfolioProjectDto, adminId: string) {
    const existing = await this.prisma.portfolioProject.findUnique({ where: { id } });
    if (!existing) throw new NotFoundException('Project not found');

    const data: any = { ...dto };
    if (dto.slug) {
      const cleanSlug = dto.slug.toLowerCase().trim().replace(/[^a-z0-9-]+/g, '-');
      if (cleanSlug !== existing.slug) {
        const slugExists = await this.prisma.portfolioProject.findUnique({ where: { slug: cleanSlug } });
        if (slugExists) throw new BadRequestException('A project with this slug already exists');
        data.slug = cleanSlug;
      }
    }

    const updated = await this.prisma.portfolioProject.update({
      where: { id },
      data,
    });

    await this.auditService.logAction({
      userId: adminId,
      action: 'PORTFOLIO_PROJECT_UPDATED',
      entity: 'PortfolioProject',
      entityId: id,
      details: { title: updated.title, status: updated.status },
    });

    return updated;
  }

  async deleteProject(id: string, adminId: string) {
    const existing = await this.prisma.portfolioProject.findUnique({ where: { id } });
    if (!existing) throw new NotFoundException('Project not found');

    await this.prisma.portfolioProject.delete({ where: { id } });

    await this.auditService.logAction({
      userId: adminId,
      action: 'PORTFOLIO_PROJECT_DELETED',
      entity: 'PortfolioProject',
      entityId: id,
      details: { title: existing.title },
    });

    return { success: true, message: 'Portfolio project deleted' };
  }

  async publishProject(id: string, adminId: string) {
    const updated = await this.prisma.portfolioProject.update({
      where: { id },
      data: { status: ContentStatus.PUBLISHED },
    });

    await this.auditService.logAction({
      userId: adminId,
      action: 'PORTFOLIO_PROJECT_PUBLISHED',
      entity: 'PortfolioProject',
      entityId: id,
    });

    return updated;
  }
}
