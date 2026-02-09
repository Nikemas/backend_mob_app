import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ExpCalculatorService } from './exp-calculator.service';
import { LevelUpService } from './level-up.service';
import { PenaltyService } from './penalty.service';
import { Quest } from '../quests/entities/quest.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Quest])],
  providers: [ExpCalculatorService, LevelUpService, PenaltyService],
  exports: [ExpCalculatorService, LevelUpService, PenaltyService],
})
export class GameLogicModule {}
