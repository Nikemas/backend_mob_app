import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsUUID, IsEnum, IsNumber, MaxLength } from 'class-validator';
import { BuffType } from '../../common/enums';

export class ExtractShadowDto {
  @ApiProperty({ description: 'ID of the completed quest to extract from' })
  @IsUUID()
  source_quest_id: string;

  @ApiProperty({ example: 'Iron Commander' })
  @IsString()
  @MaxLength(64)
  shadow_name: string;

  @ApiProperty({ enum: BuffType, example: BuffType.STRENGTH })
  @IsEnum(BuffType)
  buff_type: BuffType;

  @ApiProperty({ example: 1.5 })
  @IsNumber()
  buff_value: number;
}
