import { IsNotEmpty, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateApplicationNoteDto {
  @ApiProperty({ example: 'Candidate cleared round 1 technical interview.' })
  @IsString()
  @IsNotEmpty()
  note!: string;
}
