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
  Res,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { Response } from 'express';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { EnquiriesService } from './enquiries.service';
import { CreateEnquiryDto } from './dto/create-enquiry.dto';
import { UpdateEnquiryDto } from './dto/update-enquiry.dto';
import { CreateEnquiryNoteDto } from './dto/create-enquiry-note.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { Public } from '../common/decorators/public.decorator';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { Role, EnquiryStatus } from '@prisma/client';

@ApiTags('Contact Enquiries')
@Controller()
export class EnquiriesController {
  constructor(private readonly enquiriesService: EnquiriesService) {}

  @Public()
  @Post('public/contact')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Submit public website contact enquiry' })
  async createPublicEnquiry(@Body() dto: CreateEnquiryDto) {
    return this.enquiriesService.createPublicEnquiry(dto);
  }

  @Get('admin/enquiries')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.SUPER_ADMIN, Role.ENQUIRY_MANAGER)
  @ApiOperation({ summary: 'List contact enquiries with filters & pagination' })
  async findAll(
    @Query('page') page?: string,
    @Query('limit') limit?: string,
    @Query('search') search?: string,
    @Query('status') status?: EnquiryStatus,
    @Query('service') service?: string,
    @Query('startDate') startDate?: string,
    @Query('endDate') endDate?: string,
    @Query('isArchived') isArchived?: string,
  ) {
    return this.enquiriesService.findAll({
      page: page ? parseInt(page, 10) : 1,
      limit: limit ? parseInt(limit, 10) : 20,
      search,
      status,
      service,
      startDate,
      endDate,
      isArchived: isArchived === 'true',
    });
  }

  @Get('admin/enquiries/export')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.SUPER_ADMIN, Role.ENQUIRY_MANAGER)
  @ApiOperation({ summary: 'Export contact enquiries to CSV' })
  async exportCsv(@Query('status') status: EnquiryStatus, @Res() res: Response) {
    const csv = await this.enquiriesService.exportCsv(status);
    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', `attachment; filename=enquiries-${Date.now()}.csv`);
    return res.status(HttpStatus.OK).send(csv);
  }

  @Get('admin/enquiries/:id')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.SUPER_ADMIN, Role.ENQUIRY_MANAGER)
  @ApiOperation({ summary: 'Get single enquiry detail and internal notes' })
  async findOne(@Param('id') id: string) {
    return this.enquiriesService.findOne(id);
  }

  @Patch('admin/enquiries/:id')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.SUPER_ADMIN, Role.ENQUIRY_MANAGER)
  @ApiOperation({ summary: 'Update enquiry status or archive state' })
  async update(
    @Param('id') id: string,
    @Body() dto: UpdateEnquiryDto,
    @CurrentUser('id') adminId: string,
  ) {
    return this.enquiriesService.update(id, dto, adminId);
  }

  @Post('admin/enquiries/:id/notes')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.SUPER_ADMIN, Role.ENQUIRY_MANAGER)
  @ApiOperation({ summary: 'Add internal team follow-up note to an enquiry' })
  async addNote(
    @Param('id') id: string,
    @Body() dto: CreateEnquiryNoteDto,
    @CurrentUser('id') adminId: string,
  ) {
    return this.enquiriesService.addNote(id, dto, adminId);
  }

  @Delete('admin/enquiries/:id')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.SUPER_ADMIN)
  @ApiOperation({ summary: 'Delete enquiry (Super Admin only)' })
  async delete(@Param('id') id: string, @CurrentUser('id') adminId: string) {
    return this.enquiriesService.delete(id, adminId);
  }
}
