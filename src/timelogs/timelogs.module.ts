import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TimelogsController } from './timelogs.controller';
import { TimelogsService } from './timelogs.service';
import { TimeLog } from './entities/time-log.entity';
import { Quest } from '../quests/entities/quest.entity';
import { PlayerStats } from '../player/entities/player-stats.entity';

@Module({
  imports: [TypeOrmModule.forFeature([TimeLog, Quest, PlayerStats])],
  controllers: [TimelogsController],
  providers: [TimelogsService],
  exports: [TimelogsService],
})
export class TimelogsModule {}
