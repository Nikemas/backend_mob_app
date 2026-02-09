import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PlayerController } from './player.controller';
import { PlayerService } from './player.service';
import { User } from './entities/user.entity';
import { PlayerStats } from './entities/player-stats.entity';
import { GameLogicModule } from '../game-logic/game-logic.module';

@Module({
  imports: [TypeOrmModule.forFeature([User, PlayerStats]), GameLogicModule],
  controllers: [PlayerController],
  providers: [PlayerService],
  exports: [PlayerService],
})
export class PlayerModule {}
