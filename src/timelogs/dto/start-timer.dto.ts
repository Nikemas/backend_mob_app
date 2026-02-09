import { ApiProperty } from '@nestjs/swagger';
import { IsUUID } from 'class-validator';

export class StartTimerDto {
  @ApiProperty({ description: 'Quest ID to track time for' })
  @IsUUID()
  quest_id: string;
}
