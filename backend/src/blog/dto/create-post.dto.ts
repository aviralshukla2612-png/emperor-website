import { IsArray, IsEnum, IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { ContentStatus } from '@prisma/client';

export class CreateBlogPostDto {
  @ApiProperty({ example: 'Designing Resilient Microservices' })
  @IsString()
  @IsNotEmpty()
  title!: string;

  @ApiProperty({ example: 'designing-resilient-microservices' })
  @IsString()
  @IsNotEmpty()
  slug!: string;

  @ApiProperty({ example: 'Architecture patterns for cloud distributed systems.' })
  @IsString()
  @IsNotEmpty()
  excerpt!: string;

  @ApiProperty({ example: '## Architecture Overview\n\nFull markdown content...' })
  @IsString()
  @IsNotEmpty()
  content!: string;

  @ApiPropertyOptional({ description: 'Structured H2 sections array' })
  @IsOptional()
  sections?: any;

  @ApiPropertyOptional({ example: '/images/coming_soon_blog.jpg' })
  @IsString()
  @IsOptional()
  coverImage?: string;

  @ApiPropertyOptional({ example: 'Emperor Engineering' })
  @IsString()
  @IsOptional()
  authorName?: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  categoryId?: string;

  @ApiPropertyOptional({ enum: ContentStatus, default: ContentStatus.DRAFT })
  @IsEnum(ContentStatus)
  @IsOptional()
  status?: ContentStatus;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  publishedAt?: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  scheduledAt?: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  metaTitle?: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  metaDescription?: string;

  @ApiPropertyOptional({ type: [String] })
  @IsArray()
  @IsOptional()
  metaKeywords?: string[];

  @ApiPropertyOptional({ example: '6 min read' })
  @IsString()
  @IsOptional()
  readTime?: string;
}
