import { ApiProperty } from '@nestjs/swagger';
import { IsInt, Min } from 'class-validator';

export class DistributePointsDto {
  @ApiProperty({ example: 1, description: 'Points to add to Strength' })
  @IsInt()
  @Min(0)
  strength: number;

  @ApiProperty({ example: 0, description: 'Points to add to Intelligence' })
  @IsInt()
  @Min(0)
  intelligence: number;

  @ApiProperty({ example: 0, description: 'Points to add to Vitality' })
  @IsInt()
  @Min(0)
  vitality: number;

  @ApiProperty({ example: 0, description: 'Points to add to Sense' })
  @IsInt()
  @Min(0)
  sense: number;
}
