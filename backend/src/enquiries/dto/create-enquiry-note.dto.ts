import { IsNotEmpty, IsString, Length } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateEnquiryNoteDto {
  @ApiProperty({ example: 'Client requested follow-up meeting on Friday.' })
  @IsString()
  @IsNotEmpty()
  @Length(2, 2000)
  note!: string;
}
