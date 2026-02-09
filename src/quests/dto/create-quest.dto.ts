import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsString,
  IsEnum,
  IsOptional,
  IsDateString,
  MaxLength,
} from 'class-validator';
import { QuestType, QuestDifficulty, StatType } from '../../common/enums';

export class CreateQuestDto {
  @ApiProperty({ example: 'Complete 100 push-ups' })
  @IsString()
  @MaxLength(200)
  title: string;

  @ApiPropertyOptional({ example: 'Do 100 push-ups before midnight' })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiProperty({ enum: QuestType, example: QuestType.DAILY })
  @IsEnum(QuestType)
  type: QuestType;

  @ApiProperty({ enum: QuestDifficulty, example: QuestDifficulty.D })
  @IsEnum(QuestDifficulty)
  difficulty: QuestDifficulty;

  @ApiPropertyOptional({ enum: StatType, example: StatType.STRENGTH })
  @IsEnum(StatType)
  @IsOptional()
  stat_reward?: StatType;

  @ApiPropertyOptional({ example: '2026-02-07T23:59:59Z' })
  @IsDateString()
  @IsOptional()
  deadline?: string;
}
