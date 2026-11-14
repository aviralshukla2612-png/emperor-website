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
import { PortfolioService } from './portfolio.service';
import { CreatePortfolioProjectDto } from './dto/create-project.dto';
import { UpdatePortfolioProjectDto } from './dto/update-project.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { Public } from '../common/decorators/public.decorator';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { Role, ContentStatus } from '@prisma/client';

@ApiTags('Portfolio & Projects CMS')
@Controller()
export class PortfolioController {
  constructor(private readonly portfolioService: PortfolioService) {}

  // --- Public Endpoints ---
  @Public()
  @Get('public/projects')
  @ApiOperation({ summary: 'Get published portfolio projects' })
  async getPublicProjects(
    @Query('industry') industry?: string,
    @Query('service') service?: string,
    @Query('search') search?: string,
  ) {
    return this.portfolioService.getPublicProjects({ industry, service, search });
  }

  @Public()
  @Get('public/projects/industries')
  @ApiOperation({ summary: 'Get distinct portfolio industries' })
  async getPublicIndustries() {
    return this.portfolioService.getPublicIndustries();
  }

  @Public()
  @Get('public/projects/:slug')
  @ApiOperation({ summary: 'Get single published project details' })
  async getPublicProjectBySlug(@Param('slug') slug: string) {
    return this.portfolioService.getPublicProjectBySlug(slug);
  }

  // --- Admin Endpoints ---
  @Get('admin/projects')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.SUPER_ADMIN, Role.CONTENT_MANAGER)
  @ApiOperation({ summary: 'List all portfolio projects with status' })
  async getAdminProjects(
    @Query('page') page?: string,
    @Query('limit') limit?: string,
    @Query('status') status?: ContentStatus,
    @Query('industry') industry?: string,
    @Query('search') search?: string,
  ) {
    return this.portfolioService.getAdminProjects({
      page: page ? parseInt(page, 10) : 1,
      limit: limit ? parseInt(limit, 10) : 20,
      status,
      industry,
      search,
    });
  }

  @Get('admin/projects/:id')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.SUPER_ADMIN, Role.CONTENT_MANAGER)
  @ApiOperation({ summary: 'Get single project for editing' })
  async getAdminProjectById(@Param('id') id: string) {
    return this.portfolioService.getAdminProjectById(id);
  }

  @Post('admin/projects')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.SUPER_ADMIN, Role.CONTENT_MANAGER)
  @ApiOperation({ summary: 'Create portfolio project' })
  async createProject(
    @Body() dto: CreatePortfolioProjectDto,
    @CurrentUser('id') adminId: string,
  ) {
    return this.portfolioService.createProject(dto, adminId);
  }

  @Patch('admin/projects/:id')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.SUPER_ADMIN, Role.CONTENT_MANAGER)
  @ApiOperation({ summary: 'Update portfolio project' })
  async updateProject(
    @Param('id') id: string,
    @Body() dto: UpdatePortfolioProjectDto,
    @CurrentUser('id') adminId: string,
  ) {
    return this.portfolioService.updateProject(id, dto, adminId);
  }

  @Delete('admin/projects/:id')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.SUPER_ADMIN, Role.CONTENT_MANAGER)
  @ApiOperation({ summary: 'Delete portfolio project' })
  async deleteProject(
    @Param('id') id: string,
    @CurrentUser('id') adminId: string,
  ) {
    return this.portfolioService.deleteProject(id, adminId);
  }

  @Post('admin/projects/:id/publish')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.SUPER_ADMIN, Role.CONTENT_MANAGER)
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Publish portfolio project' })
  async publishProject(
    @Param('id') id: string,
    @CurrentUser('id') adminId: string,
  ) {
    return this.portfolioService.publishProject(id, adminId);
  }
}
