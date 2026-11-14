import { IsEmail, IsNotEmpty, IsOptional, IsString, Length, Matches } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateApplicationDto {
  @ApiProperty({ example: 'Pooja Patel' })
  @IsString()
  @IsNotEmpty()
  @Length(2, 100)
  fullName!: string;

  @ApiProperty({ example: 'pooja.patel@example.com' })
  @IsEmail()
  @IsNotEmpty()
  email!: string;

  @ApiProperty({ example: '9876543210' })
  @IsString()
  @IsNotEmpty()
  @Matches(/^\d{10}$/, { message: 'Phone number must be exactly 10 digits' })
  phone!: string;

  @ApiPropertyOptional({ example: 'senior-ai-engineer' })
  @IsString()
  @IsOptional()
  jobSlug?: string;

  @ApiPropertyOptional({ example: 'Senior AI Engineer' })
  @IsString()
  @IsOptional()
  roleTitle?: string;

  @ApiPropertyOptional({ example: 'Acme Systems' })
  @IsString()
  @IsOptional()
  company?: string;

  @ApiPropertyOptional({ example: 'Yes' })
  @IsString()
  @IsOptional()
  currentlyWorking?: string;

  @ApiPropertyOptional({ example: 'https://linkedin.com/in/poojapatel' })
  @IsString()
  @IsOptional()
  portfolioUrl?: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  message?: string;
}
