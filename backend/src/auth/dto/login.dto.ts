import { IsEmail, IsNotEmpty, IsString, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class LoginDto {
  @ApiProperty({ example: 'admin@emperorsmartsolutions.com' })
  @IsEmail()
  @IsNotEmpty()
  email!: string;

  @ApiProperty({ example: 'EmperorAdmin2026!Secure' })
  @IsString()
  @IsNotEmpty()
  @MinLength(8)
  password!: string;
}
