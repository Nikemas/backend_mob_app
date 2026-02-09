import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DailyResetService } from './daily-reset.service';
import { Quest } from '../quests/entities/quest.entity';
import { User } from '../player/entities/user.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Quest, User])],
  providers: [DailyResetService],
})
export class SchedulerModule {}
