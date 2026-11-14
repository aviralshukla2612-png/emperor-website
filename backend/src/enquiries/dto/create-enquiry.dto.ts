import { IsEmail, IsNotEmpty, IsOptional, IsString, Length, Matches } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateEnquiryDto {
  @ApiProperty({ example: 'Rohan Sharma' })
  @IsString()
  @IsNotEmpty()
  @Length(2, 100)
  fullName!: string;

  @ApiProperty({ example: 'rohan.sharma@example.com' })
  @IsEmail()
  @IsNotEmpty()
  email!: string;

  @ApiPropertyOptional({ example: '+91' })
  @IsString()
  @IsOptional()
  countryCode?: string;

  @ApiProperty({ example: '9876543210' })
  @IsString()
  @IsNotEmpty()
  @Matches(/^\d{10}$/, { message: 'Phone number must be exactly 10 digits' })
  phone!: string;

  @ApiPropertyOptional({ example: 'Custom Software Engineering' })
  @IsString()
  @IsOptional()
  service?: string;

  @ApiPropertyOptional({ example: '₹2,00,000 - ₹5,00,000' })
  @IsString()
  @IsOptional()
  budget?: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  customBudget?: string;

  @ApiProperty({ example: 'Looking to develop an enterprise cloud management platform.' })
  @IsString()
  @IsNotEmpty()
  @Length(5, 5000)
  message!: string;

  @ApiPropertyOptional({ example: '/contact' })
  @IsString()
  @IsOptional()
  sourcePage?: string;

  @ApiPropertyOptional({ example: 'honeypot field - should be empty' })
  @IsString()
  @IsOptional()
  botField?: string;
}
