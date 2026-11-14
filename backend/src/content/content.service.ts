import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { AuditService } from '../audit/audit.service';

@Injectable()
export class ContentService {
  constructor(
    private prisma: PrismaService,
    private auditService: AuditService,
  ) {}

  async getPublicSettings() {
    const settings = await this.prisma.websiteSetting.findMany();
    const result: Record<string, any> = {};
    for (const s of settings) {
      try {
        result[s.key] = JSON.parse(s.valueJson);
      } catch {
        result[s.key] = s.valueJson;
      }
    }
    return result;
  }

  async getAllAdminSettings() {
    return this.prisma.websiteSetting.findMany({
      orderBy: { key: 'asc' },
    });
  }

  async updateSetting(key: string, value: any, description?: string, adminId?: string) {
    const valueJson = typeof value === 'string' ? value : JSON.stringify(value);

    const setting = await this.prisma.websiteSetting.upsert({
      where: { key },
      update: {
        valueJson,
        ...(description ? { description } : {}),
      },
      create: {
        key,
        valueJson,
        description,
      },
    });

    if (adminId) {
      await this.auditService.logAction({
        userId: adminId,
        action: 'WEBSITE_SETTING_UPDATED',
        entity: 'WebsiteSetting',
        entityId: key,
        details: { key },
      });
    }

    return setting;
  }
}
