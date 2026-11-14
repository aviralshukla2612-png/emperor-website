import { IsEmail, IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class ForgotPasswordDto {
  @ApiProperty({ example: 'admin@emperorsmartsolutions.com' })
  @IsEmail()
  @IsNotEmpty()
  email!: string;
}
