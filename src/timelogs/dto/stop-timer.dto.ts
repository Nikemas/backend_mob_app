import { ApiProperty } from '@nestjs/swagger';
import { IsUUID } from 'class-validator';

export class StopTimerDto {
  @ApiProperty({ description: 'TimeLog ID to stop' })
  @IsUUID()
  timelog_id: string;
}
