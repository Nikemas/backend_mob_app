import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, IsNull, DataSource } from 'typeorm';
import { TimeLog } from './entities/time-log.entity';
import { Quest } from '../quests/entities/quest.entity';
import { PlayerStats } from '../player/entities/player-stats.entity';
import { QuestStatus } from '../common/enums';
import { StartTimerDto } from './dto/start-timer.dto';
import { StopTimerDto } from './dto/stop-timer.dto';

const POMODORO_DURATION = 25 * 60; // 25 minutes in seconds
const POMODORO_BONUS_XP = 5;

@Injectable()
export class TimelogsService {
  constructor(
    @InjectRepository(TimeLog)
    private readonly timelogRepo: Repository<TimeLog>,
    @InjectRepository(Quest)
    private readonly questRepo: Repository<Quest>,
    @InjectRepository(PlayerStats)
    private readonly statsRepo: Repository<PlayerStats>,
    private readonly dataSource: DataSource,
  ) {}

  async start(userId: string, dto: StartTimerDto) {
    const quest = await this.questRepo.findOne({
      where: { id: dto.quest_id, user_id: userId, status: QuestStatus.ACTIVE },
    });
    if (!quest) throw new NotFoundException('Active quest not found');

    // Check if there's already a running timer for this quest
    const running = await this.timelogRepo.findOne({
      where: { quest_id: dto.quest_id, end_time: IsNull() },
    });
    if (running) {
      throw new BadRequestException('Timer already running for this quest');
    }

    const log = this.timelogRepo.create({
      quest_id: dto.quest_id,
      start_time: new Date(),
    });
    return this.timelogRepo.save(log);
  }

  async stop(userId: string, dto: StopTimerDto) {
    return this.dataSource.transaction(async (manager) => {
      const log = await manager.findOne(TimeLog, {
        where: { id: dto.timelog_id },
        relations: ['quest'],
      });
      if (!log) throw new NotFoundException('TimeLog not found');
      if (log.end_time) throw new BadRequestException('Timer already stopped');

      // Verify quest belongs to user
      if (log.quest.user_id !== userId) {
        throw new NotFoundException('TimeLog not found');
      }

      log.end_time = new Date();
      log.duration_seconds = Math.floor(
        (log.end_time.getTime() - log.start_time.getTime()) / 1000,
      );
      await manager.save(log);

      // Pomodoro bonus: +5 XP per 25 min
      const pomodoroSessions = Math.floor(
        log.duration_seconds / POMODORO_DURATION,
      );
      let bonusXp = 0;

      if (pomodoroSessions > 0) {
        bonusXp = pomodoroSessions * POMODORO_BONUS_XP;
        const stats = await manager.findOne(PlayerStats, {
          where: { user_id: userId },
        });
        if (stats) {
          stats.current_exp = String(Number(stats.current_exp) + bonusXp);
          await manager.save(stats);
        }
      }

      return {
        id: log.id,
        quest_id: log.quest_id,
        start_time: log.start_time,
        end_time: log.end_time,
        duration_seconds: log.duration_seconds,
        pomodoro_sessions: pomodoroSessions,
        bonus_xp: bonusXp,
      };
    });
  }

  async findByQuest(userId: string, questId: string) {
    const quest = await this.questRepo.findOne({
      where: { id: questId, user_id: userId },
    });
    if (!quest) throw new NotFoundException('Quest not found');

    return this.timelogRepo.find({
      where: { quest_id: questId },
      order: { start_time: 'DESC' },
    });
  }
}
