import { IsArray, IsBoolean, IsNotEmpty, IsNumber, IsOptional, IsString } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateJobDto {
  @ApiProperty({ example: 'Senior AI Engineer' })
  @IsString()
  @IsNotEmpty()
  title!: string;

  @ApiProperty({ example: 'senior-ai-engineer' })
  @IsString()
  @IsNotEmpty()
  slug!: string;

  @ApiProperty({ example: 'Development' })
  @IsString()
  @IsNotEmpty()
  department!: string;

  @ApiPropertyOptional({ example: 'Full Time' })
  @IsString()
  @IsOptional()
  type?: string;

  @ApiPropertyOptional({ example: 'On-Site' })
  @IsString()
  @IsOptional()
  workMode?: string;

  @ApiPropertyOptional({ example: 'Ahmedabad, India' })
  @IsString()
  @IsOptional()
  location?: string;

  @ApiProperty({ example: '4 - 7 years' })
  @IsString()
  @IsNotEmpty()
  experience!: string;

  @ApiPropertyOptional({ example: '/images/job_ai_architect.jpg' })
  @IsString()
  @IsOptional()
  image?: string;

  @ApiProperty({ example: 'Lead our AI core architecture and multi-agent RAG implementations.' })
  @IsString()
  @IsNotEmpty()
  description!: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  requirements?: string;

  @ApiPropertyOptional({ type: [String], example: ['Python', 'PyTorch', 'LangChain'] })
  @IsArray()
  @IsOptional()
  tags?: string[];

  @ApiPropertyOptional({ default: true })
  @IsBoolean()
  @IsOptional()
  isPublished?: boolean;

  @ApiPropertyOptional({ default: 0 })
  @IsNumber()
  @IsOptional()
  displayOrder?: number;
}
