import { IsArray, IsBoolean, IsEnum, IsNotEmpty, IsNumber, IsOptional, IsString } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { ContentStatus } from '@prisma/client';

export class CreatePortfolioProjectDto {
  @ApiProperty({ example: 'Fintech High-Speed Settlement Ledger' })
  @IsString()
  @IsNotEmpty()
  title!: string;

  @ApiProperty({ example: 'fintech-high-speed-settlement-ledger' })
  @IsString()
  @IsNotEmpty()
  slug!: string;

  @ApiProperty({ example: 'Real-time multi-currency settlement engine.' })
  @IsString()
  @IsNotEmpty()
  shortDescription!: string;

  @ApiProperty({ example: 'Comprehensive enterprise case study overview...' })
  @IsString()
  @IsNotEmpty()
  overview!: string;

  @ApiPropertyOptional({ example: 'Apex Global Banking' })
  @IsString()
  @IsOptional()
  clientName?: string;

  @ApiProperty({ example: 'FinTech & Banking' })
  @IsString()
  @IsNotEmpty()
  industry!: string;

  @ApiPropertyOptional({ type: [String], example: ['Custom Software Engineering', 'Cloud DevOps'] })
  @IsArray()
  @IsOptional()
  services?: string[];

  @ApiPropertyOptional({ type: [String], example: ['Next.js', 'NestJS', 'PostgreSQL', 'Kafka'] })
  @IsArray()
  @IsOptional()
  technologies?: string[];

  @ApiPropertyOptional({ example: '/images/fintech_advantage.jpg' })
  @IsString()
  @IsOptional()
  coverImage?: string;

  @ApiPropertyOptional({ type: [String] })
  @IsArray()
  @IsOptional()
  galleryImages?: string[];

  @ApiPropertyOptional({ example: 'https://emperorsmartsolutions.com/fintech/' })
  @IsString()
  @IsOptional()
  projectUrl?: string;

  @ApiPropertyOptional({ default: false })
  @IsBoolean()
  @IsOptional()
  isFeatured?: boolean;

  @ApiPropertyOptional({ default: 0 })
  @IsNumber()
  @IsOptional()
  displayOrder?: number;

  @ApiPropertyOptional({ enum: ContentStatus, default: ContentStatus.DRAFT })
  @IsEnum(ContentStatus)
  @IsOptional()
  status?: ContentStatus;
}
