import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { AuditService } from '../audit/audit.service';
import { CreateBlogPostDto } from './dto/create-post.dto';
import { UpdateBlogPostDto } from './dto/update-post.dto';
import { CreateCategoryDto } from './dto/create-category.dto';
import { ContentStatus } from '@prisma/client';

@Injectable()
export class BlogService {
  constructor(
    private prisma: PrismaService,
    private auditService: AuditService,
  ) {}

  // --- Public Endpoints ---
  async getPublicPosts(params: {
    page?: number;
    limit?: number;
    categorySlug?: string;
    search?: string;
  }) {
    const page = params.page || 1;
    const limit = params.limit || 10;
    const skip = (page - 1) * limit;

    const where: any = {
      status: ContentStatus.PUBLISHED,
      publishedAt: { lte: new Date() },
    };

    if (params.categorySlug) {
      where.category = { slug: params.categorySlug };
    }

    if (params.search) {
      where.OR = [
        { title: { contains: params.search, mode: 'insensitive' } },
        { excerpt: { contains: params.search, mode: 'insensitive' } },
        { content: { contains: params.search, mode: 'insensitive' } },
      ];
    }

    const [total, items] = await Promise.all([
      this.prisma.blogPost.count({ where }),
      this.prisma.blogPost.findMany({
        where,
        skip,
        take: limit,
        orderBy: { publishedAt: 'desc' },
        include: {
          category: { select: { id: true, name: true, slug: true } },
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

  async getPublicPostBySlug(slug: string) {
    const post = await this.prisma.blogPost.findUnique({
      where: { slug },
      include: {
        category: true,
      },
    });

    if (!post || post.status !== ContentStatus.PUBLISHED || (post.publishedAt && post.publishedAt > new Date())) {
      throw new NotFoundException('Article not found or not published');
    }

    return post;
  }

  async getPublicCategories() {
    return this.prisma.blogCategory.findMany({
      orderBy: { name: 'asc' },
      include: {
        _count: {
          select: {
            posts: {
              where: { status: ContentStatus.PUBLISHED },
            },
          },
        },
      },
    });
  }

  // --- Admin Endpoints ---
  async getAdminPosts(params: {
    page?: number;
    limit?: number;
    status?: ContentStatus;
    categoryId?: string;
    search?: string;
  }) {
    const page = params.page || 1;
    const limit = params.limit || 20;
    const skip = (page - 1) * limit;

    const where: any = {};
    if (params.status) where.status = params.status;
    if (params.categoryId) where.categoryId = params.categoryId;
    if (params.search) {
      where.OR = [
        { title: { contains: params.search, mode: 'insensitive' } },
        { excerpt: { contains: params.search, mode: 'insensitive' } },
        { slug: { contains: params.search, mode: 'insensitive' } },
      ];
    }

    const [total, items] = await Promise.all([
      this.prisma.blogPost.count({ where }),
      this.prisma.blogPost.findMany({
        where,
        skip,
        take: limit,
        orderBy: { updatedAt: 'desc' },
        include: {
          category: { select: { id: true, name: true, slug: true } },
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

  async getAdminPostById(id: string) {
    const post = await this.prisma.blogPost.findUnique({
      where: { id },
      include: { category: true },
    });
    if (!post) throw new NotFoundException('Blog post not found');
    return post;
  }

  async createPost(dto: CreateBlogPostDto, adminId: string) {
    const cleanSlug = dto.slug.toLowerCase().trim().replace(/[^a-z0-9-]+/g, '-');
    const existing = await this.prisma.blogPost.findUnique({ where: { slug: cleanSlug } });
    if (existing) {
      throw new BadRequestException('An article with this URL slug already exists');
    }

    const publishedAt = dto.status === ContentStatus.PUBLISHED
      ? (dto.publishedAt ? new Date(dto.publishedAt) : new Date())
      : (dto.publishedAt ? new Date(dto.publishedAt) : null);

    const post = await this.prisma.blogPost.create({
      data: {
        ...dto,
        slug: cleanSlug,
        publishedAt,
        scheduledAt: dto.scheduledAt ? new Date(dto.scheduledAt) : null,
      },
    });

    await this.auditService.logAction({
      userId: adminId,
      action: 'BLOG_POST_CREATED',
      entity: 'BlogPost',
      entityId: post.id,
      details: { title: post.title, slug: post.slug, status: post.status },
    });

    return post;
  }

  async updatePost(id: string, dto: UpdateBlogPostDto, adminId: string) {
    const existing = await this.prisma.blogPost.findUnique({ where: { id } });
    if (!existing) throw new NotFoundException('Blog post not found');

    const data: any = { ...dto };
    if (dto.slug) {
      const cleanSlug = dto.slug.toLowerCase().trim().replace(/[^a-z0-9-]+/g, '-');
      if (cleanSlug !== existing.slug) {
        const slugExists = await this.prisma.blogPost.findUnique({ where: { slug: cleanSlug } });
        if (slugExists) throw new BadRequestException('An article with this URL slug already exists');
        data.slug = cleanSlug;
      }
    }

    if (dto.publishedAt) data.publishedAt = new Date(dto.publishedAt);
    if (dto.scheduledAt) data.scheduledAt = new Date(dto.scheduledAt);

    const updated = await this.prisma.blogPost.update({
      where: { id },
      data,
    });

    await this.auditService.logAction({
      userId: adminId,
      action: 'BLOG_POST_UPDATED',
      entity: 'BlogPost',
      entityId: id,
      details: { title: updated.title, status: updated.status },
    });

    return updated;
  }

  async deletePost(id: string, adminId: string) {
    const existing = await this.prisma.blogPost.findUnique({ where: { id } });
    if (!existing) throw new NotFoundException('Blog post not found');

    await this.prisma.blogPost.delete({ where: { id } });

    await this.auditService.logAction({
      userId: adminId,
      action: 'BLOG_POST_DELETED',
      entity: 'BlogPost',
      entityId: id,
      details: { title: existing.title },
    });

    return { success: true, message: 'Blog post deleted' };
  }

  async publishPost(id: string, adminId: string) {
    const updated = await this.prisma.blogPost.update({
      where: { id },
      data: {
        status: ContentStatus.PUBLISHED,
        publishedAt: new Date(),
      },
    });

    await this.auditService.logAction({
      userId: adminId,
      action: 'BLOG_POST_PUBLISHED',
      entity: 'BlogPost',
      entityId: id,
    });

    return updated;
  }

  async unpublishPost(id: string, adminId: string) {
    const updated = await this.prisma.blogPost.update({
      where: { id },
      data: {
        status: ContentStatus.DRAFT,
      },
    });

    await this.auditService.logAction({
      userId: adminId,
      action: 'BLOG_POST_UNPUBLISHED',
      entity: 'BlogPost',
      entityId: id,
    });

    return updated;
  }

  // --- Category Management ---
  async getCategories() {
    return this.prisma.blogCategory.findMany({
      orderBy: { name: 'asc' },
      include: {
        _count: { select: { posts: true } },
      },
    });
  }

  async createCategory(dto: CreateCategoryDto, adminId: string) {
    const cleanSlug = dto.slug.toLowerCase().trim().replace(/[^a-z0-9-]+/g, '-');
    const existing = await this.prisma.blogCategory.findUnique({ where: { slug: cleanSlug } });
    if (existing) throw new BadRequestException('A category with this slug already exists');

    const cat = await this.prisma.blogCategory.create({
      data: {
        name: dto.name.trim(),
        slug: cleanSlug,
        description: dto.description || null,
      },
    });

    await this.auditService.logAction({
      userId: adminId,
      action: 'BLOG_CATEGORY_CREATED',
      entity: 'BlogCategory',
      entityId: cat.id,
      details: { name: cat.name },
    });

    return cat;
  }

  async deleteCategory(id: string, adminId: string) {
    const cat = await this.prisma.blogCategory.findUnique({ where: { id } });
    if (!cat) throw new NotFoundException('Category not found');

    await this.prisma.blogCategory.delete({ where: { id } });

    await this.auditService.logAction({
      userId: adminId,
      action: 'BLOG_CATEGORY_DELETED',
      entity: 'BlogCategory',
      entityId: id,
      details: { name: cat.name },
    });

    return { success: true, message: 'Category deleted' };
  }
}
