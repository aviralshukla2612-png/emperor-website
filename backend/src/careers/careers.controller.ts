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
  UseInterceptors,
  UploadedFile,
  Res,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { Response } from 'express';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import * as path from 'path';
import * as crypto from 'crypto';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiConsumes } from '@nestjs/swagger';
import { CareersService } from './careers.service';
import { CreateJobDto } from './dto/create-job.dto';
import { UpdateJobDto } from './dto/update-job.dto';
import { CreateApplicationDto } from './dto/create-application.dto';
import { UpdateApplicationStatusDto } from './dto/update-application-status.dto';
import { CreateApplicationNoteDto } from './dto/create-application-note.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { Public } from '../common/decorators/public.decorator';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { Role, ApplicationStatus } from '@prisma/client';

const resumeMulterConfig = {
  storage: diskStorage({
    destination: './private_uploads/resumes',
    filename: (req, file, cb) => {
      const ext = path.extname(file.originalname);
      const randomName = crypto.randomBytes(16).toString('hex');
      cb(null, `${randomName}${ext}`);
    },
  }),
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB limit
  },
};

@ApiTags('Careers & Recruitment')
@Controller()
export class CareersController {
  constructor(private readonly careersService: CareersService) {}

  // --- Public Endpoints ---
  @Public()
  @Get('public/jobs')
  @ApiOperation({ summary: 'Get published job openings for careers page' })
  async getPublicJobs() {
    return this.careersService.getPublicJobs();
  }

  @Public()
  @Get('public/jobs/:slug')
  @ApiOperation({ summary: 'Get single published job opening' })
  async getPublicJobBySlug(@Param('slug') slug: string) {
    return this.careersService.getPublicJobBySlug(slug);
  }

  @Public()
  @Post('public/applications')
  @UseInterceptors(FileInterceptor('resume', resumeMulterConfig))
  @ApiConsumes('multipart/form-data')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Submit public career application with resume upload' })
  async submitApplication(
    @Body() dto: CreateApplicationDto,
    @UploadedFile() file?: Express.Multer.File,
  ) {
    return this.careersService.submitApplication(dto, file);
  }

  // --- Admin Jobs ---
  @Get('admin/jobs')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.SUPER_ADMIN, Role.RECRUITMENT_MANAGER)
  @ApiOperation({ summary: 'List all job openings (Admin)' })
  async getAdminJobs() {
    return this.careersService.getAdminJobs();
  }

  @Post('admin/jobs')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.SUPER_ADMIN, Role.RECRUITMENT_MANAGER)
  @ApiOperation({ summary: 'Create new job opening' })
  async createJob(
    @Body() dto: CreateJobDto,
    @CurrentUser('id') adminId: string,
  ) {
    return this.careersService.createJob(dto, adminId);
  }

  @Patch('admin/jobs/:id')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.SUPER_ADMIN, Role.RECRUITMENT_MANAGER)
  @ApiOperation({ summary: 'Update job opening' })
  async updateJob(
    @Param('id') id: string,
    @Body() dto: UpdateJobDto,
    @CurrentUser('id') adminId: string,
  ) {
    return this.careersService.updateJob(id, dto, adminId);
  }

  @Delete('admin/jobs/:id')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.SUPER_ADMIN)
  @ApiOperation({ summary: 'Delete job opening (Super Admin only)' })
  async deleteJob(
    @Param('id') id: string,
    @CurrentUser('id') adminId: string,
  ) {
    return this.careersService.deleteJob(id, adminId);
  }

  // --- Admin Applications ---
  @Get('admin/applications')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.SUPER_ADMIN, Role.RECRUITMENT_MANAGER)
  @ApiOperation({ summary: 'List candidate applications with filters' })
  async getAdminApplications(
    @Query('page') page?: string,
    @Query('limit') limit?: string,
    @Query('status') status?: ApplicationStatus,
    @Query('jobId') jobId?: string,
    @Query('search') search?: string,
  ) {
    return this.careersService.getAdminApplications({
      page: page ? parseInt(page, 10) : 1,
      limit: limit ? parseInt(limit, 10) : 20,
      status,
      jobId,
      search,
    });
  }

  @Get('admin/applications/export')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.SUPER_ADMIN, Role.RECRUITMENT_MANAGER)
  @ApiOperation({ summary: 'Export career applications to CSV' })
  async exportCsv(@Query('status') status: ApplicationStatus, @Res() res: Response) {
    const csv = await this.careersService.exportApplicationsCsv(status);
    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', `attachment; filename=applications-${Date.now()}.csv`);
    return res.status(HttpStatus.OK).send(csv);
  }

  @Get('admin/applications/:id')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.SUPER_ADMIN, Role.RECRUITMENT_MANAGER)
  @ApiOperation({ summary: 'Get application details, status history, and notes' })
  async getApplicationById(@Param('id') id: string) {
    return this.careersService.getApplicationById(id);
  }

  @Patch('admin/applications/:id')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.SUPER_ADMIN, Role.RECRUITMENT_MANAGER)
  @ApiOperation({ summary: 'Update recruitment status & record history' })
  async updateApplicationStatus(
    @Param('id') id: string,
    @Body() dto: UpdateApplicationStatusDto,
    @CurrentUser('id') adminId: string,
  ) {
    return this.careersService.updateApplicationStatus(id, dto, adminId);
  }

  @Post('admin/applications/:id/notes')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.SUPER_ADMIN, Role.RECRUITMENT_MANAGER)
  @ApiOperation({ summary: 'Add private interview note' })
  async addApplicationNote(
    @Param('id') id: string,
    @Body() dto: CreateApplicationNoteDto,
    @CurrentUser('id') adminId: string,
  ) {
    return this.careersService.addApplicationNote(id, dto, adminId);
  }

  @Get('admin/applications/:id/resume')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.SUPER_ADMIN, Role.RECRUITMENT_MANAGER)
  @ApiOperation({ summary: 'Securely download candidate resume (Authorized recruiters only)' })
  async downloadResume(@Param('id') id: string, @Res() res: Response) {
    const { filePath, originalName, mimeType } = await this.careersService.getResumeFile(id);
    res.setHeader('Content-Type', mimeType);
    res.setHeader('Content-Disposition', `attachment; filename="${encodeURIComponent(originalName)}"`);
    return res.sendFile(filePath);
  }
}
