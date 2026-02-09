import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { QuestsController } from './quests.controller';
import { QuestsService } from './quests.service';
import { Quest } from './entities/quest.entity';
import { PlayerStats } from '../player/entities/player-stats.entity';
import { GameLogicModule } from '../game-logic/game-logic.module';

@Module({
  imports: [TypeOrmModule.forFeature([Quest, PlayerStats]), GameLogicModule],
  controllers: [QuestsController],
  providers: [QuestsService],
  exports: [QuestsService],
})
export class QuestsModule {}
