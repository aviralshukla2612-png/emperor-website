import {
  Controller,
  Get,
  Patch,
  Param,
  Body,
  UseGuards,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { ContentService } from './content.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { Public } from '../common/decorators/public.decorator';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { Role } from '@prisma/client';

@ApiTags('Website Settings & Content')
@Controller()
export class ContentController {
  constructor(private readonly contentService: ContentService) {}

  @Public()
  @Get('public/settings')
  @ApiOperation({ summary: 'Get public website settings and contact channels' })
  async getPublicSettings() {
    return this.contentService.getPublicSettings();
  }

  @Get('admin/settings')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.SUPER_ADMIN, Role.CONTENT_MANAGER)
  @ApiOperation({ summary: 'Get all website settings for administration' })
  async getAllAdminSettings() {
    return this.contentService.getAllAdminSettings();
  }

  @Patch('admin/settings/:key')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.SUPER_ADMIN)
  @ApiOperation({ summary: 'Update website setting (Super Admin only)' })
  async updateSetting(
    @Param('key') key: string,
    @Body('value') value: any,
    @Body('description') description?: string,
    @CurrentUser('id') adminId?: string,
  ) {
    return this.contentService.updateSetting(key, value, description, adminId);
  }
}
