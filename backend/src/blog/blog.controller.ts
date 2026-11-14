import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  Query,
  UseGuards,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { BlogService } from './blog.service';
import { CreateBlogPostDto } from './dto/create-post.dto';
import { UpdateBlogPostDto } from './dto/update-post.dto';
import { CreateCategoryDto } from './dto/create-category.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { Public } from '../common/decorators/public.decorator';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { Role, ContentStatus } from '@prisma/client';

@ApiTags('Blog & Insights CMS')
@Controller()
export class BlogController {
  constructor(private readonly blogService: BlogService) {}

  // --- Public Endpoints ---
  @Public()
  @Get('public/blog')
  @ApiOperation({ summary: 'Get published blog posts with pagination and filters' })
  async getPublicPosts(
    @Query('page') page?: string,
    @Query('limit') limit?: string,
    @Query('category') categorySlug?: string,
    @Query('search') search?: string,
  ) {
    return this.blogService.getPublicPosts({
      page: page ? parseInt(page, 10) : 1,
      limit: limit ? parseInt(limit, 10) : 10,
      categorySlug,
      search,
    });
  }

  @Public()
  @Get('public/blog/categories')
  @ApiOperation({ summary: 'Get blog categories' })
  async getPublicCategories() {
    return this.blogService.getPublicCategories();
  }

  @Public()
  @Get('public/blog/:slug')
  @ApiOperation({ summary: 'Get single published article by slug' })
  async getPublicPostBySlug(@Param('slug') slug: string) {
    return this.blogService.getPublicPostBySlug(slug);
  }

  // --- Admin Endpoints ---
  @Get('admin/blog')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.SUPER_ADMIN, Role.CONTENT_MANAGER)
  @ApiOperation({ summary: 'List all blog articles with draft/publish status' })
  async getAdminPosts(
    @Query('page') page?: string,
    @Query('limit') limit?: string,
    @Query('status') status?: ContentStatus,
    @Query('categoryId') categoryId?: string,
    @Query('search') search?: string,
  ) {
    return this.blogService.getAdminPosts({
      page: page ? parseInt(page, 10) : 1,
      limit: limit ? parseInt(limit, 10) : 20,
      status,
      categoryId,
      search,
    });
  }

  @Get('admin/blog/categories')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.SUPER_ADMIN, Role.CONTENT_MANAGER)
  @ApiOperation({ summary: 'List blog categories for editor' })
  async getCategories() {
    return this.blogService.getCategories();
  }

  @Post('admin/blog/categories')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.SUPER_ADMIN, Role.CONTENT_MANAGER)
  @ApiOperation({ summary: 'Create blog category' })
  async createCategory(
    @Body() dto: CreateCategoryDto,
    @CurrentUser('id') adminId: string,
  ) {
    return this.blogService.createCategory(dto, adminId);
  }

  @Delete('admin/blog/categories/:id')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.SUPER_ADMIN)
  @ApiOperation({ summary: 'Delete blog category' })
  async deleteCategory(
    @Param('id') id: string,
    @CurrentUser('id') adminId: string,
  ) {
    return this.blogService.deleteCategory(id, adminId);
  }

  @Get('admin/blog/:id')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.SUPER_ADMIN, Role.CONTENT_MANAGER)
  @ApiOperation({ summary: 'Get single article for editing' })
  async getAdminPostById(@Param('id') id: string) {
    return this.blogService.getAdminPostById(id);
  }

  @Post('admin/blog')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.SUPER_ADMIN, Role.CONTENT_MANAGER)
  @ApiOperation({ summary: 'Create blog article' })
  async createPost(
    @Body() dto: CreateBlogPostDto,
    @CurrentUser('id') adminId: string,
  ) {
    return this.blogService.createPost(dto, adminId);
  }

  @Patch('admin/blog/:id')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.SUPER_ADMIN, Role.CONTENT_MANAGER)
  @ApiOperation({ summary: 'Update blog article' })
  async updatePost(
    @Param('id') id: string,
    @Body() dto: UpdateBlogPostDto,
    @CurrentUser('id') adminId: string,
  ) {
    return this.blogService.updatePost(id, dto, adminId);
  }

  @Delete('admin/blog/:id')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.SUPER_ADMIN, Role.CONTENT_MANAGER)
  @ApiOperation({ summary: 'Delete blog article' })
  async deletePost(
    @Param('id') id: string,
    @CurrentUser('id') adminId: string,
  ) {
    return this.blogService.deletePost(id, adminId);
  }

  @Post('admin/blog/:id/publish')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.SUPER_ADMIN, Role.CONTENT_MANAGER)
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Publish blog article' })
  async publishPost(
    @Param('id') id: string,
    @CurrentUser('id') adminId: string,
  ) {
    return this.blogService.publishPost(id, adminId);
  }

  @Post('admin/blog/:id/unpublish')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.SUPER_ADMIN, Role.CONTENT_MANAGER)
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Unpublish blog article back to draft' })
  async unpublishPost(
    @Param('id') id: string,
    @CurrentUser('id') adminId: string,
  ) {
    return this.blogService.unpublishPost(id, adminId);
  }
}
