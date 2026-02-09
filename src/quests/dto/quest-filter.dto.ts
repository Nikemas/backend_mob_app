import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsEnum, IsOptional, IsDateString } from 'class-validator';
import { QuestType, QuestStatus } from '../../common/enums';

export class QuestFilterDto {
  @ApiPropertyOptional({ enum: QuestType })
  @IsEnum(QuestType)
  @IsOptional()
  type?: QuestType;

  @ApiPropertyOptional({ enum: QuestStatus })
  @IsEnum(QuestStatus)
  @IsOptional()
  status?: QuestStatus;

  @ApiPropertyOptional({ example: '2026-02-06' })
  @IsDateString()
  @IsOptional()
  date?: string;
}
