import { Injectable, Logger } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Quest } from '../quests/entities/quest.entity';
import { User } from '../player/entities/user.entity';
import {
  QuestStatus,
  QuestType,
  QuestDifficulty,
} from '../common/enums';

@Injectable()
export class DailyResetService {
  private readonly logger = new Logger(DailyResetService.name);

  constructor(
    @InjectRepository(Quest)
    private readonly questRepo: Repository<Quest>,
    @InjectRepository(User)
    private readonly userRepo: Repository<User>,
  ) {}

  @Cron(CronExpression.EVERY_DAY_AT_MIDNIGHT)
  async handleDailyReset() {
    this.logger.log('Running daily reset...');

    const users = await this.userRepo.find();

    for (const user of users) {
      await this.processUserDailyReset(user.id);
    }

    this.logger.log(`Daily reset complete for ${users.length} users`);
  }

  async processUserDailyReset(userId: string) {
    // 1. Find all active DAILY quests and mark them as FAILED
    const activeDailies = await this.questRepo.find({
      where: {
        user_id: userId,
        type: QuestType.DAILY,
        status: QuestStatus.ACTIVE,
      },
    });

    const failedCount = activeDailies.length;

    for (const quest of activeDailies) {
      quest.status = QuestStatus.FAILED;
      await this.questRepo.save(quest);
    }

    // 2. Count today's completed dailies for penalty check
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const completedToday = await this.questRepo
      .createQueryBuilder('q')
      .where('q.user_id = :userId', { userId })
      .andWhere('q.type = :type', { type: QuestType.DAILY })
      .andWhere('q.status = :status', { status: QuestStatus.COMPLETED })
      .andWhere('q.completed_at >= :today', { today })
      .andWhere('q.completed_at < :tomorrow', { tomorrow })
      .getCount();

    const totalDailies = failedCount + completedToday;

    // 3. Create penalty quest if not 100% completion
    if (totalDailies > 0 && completedToday < totalDailies) {
      const penalty = this.questRepo.create({
        user_id: userId,
        title: 'PENALTY: Incomplete Daily Quests',
        description: `You failed ${failedCount} out of ${totalDailies} daily quests. Complete this penalty quest to restore your status.`,
        type: QuestType.DAILY,
        difficulty: QuestDifficulty.C,
        exp_reward: 0,
        is_penalty: true,
        status: QuestStatus.ACTIVE,
      });
      await this.questRepo.save(penalty);
      this.logger.warn(`Penalty quest created for user ${userId}`);
    }

    // 4. Generate new daily quests
    const newDailies = this.generateDailyQuests(userId);
    for (const quest of newDailies) {
      await this.questRepo.save(quest);
    }
  }

  private generateDailyQuests(userId: string): Quest[] {
    const templates = [
      {
        title: 'Morning Workout',
        description: 'Complete a morning exercise session',
        difficulty: QuestDifficulty.E,
      },
      {
        title: 'Read for 30 minutes',
        description: 'Read a book or educational material for at least 30 minutes',
        difficulty: QuestDifficulty.E,
      },
      {
        title: 'Study Session',
        description: 'Complete a focused study/work session',
        difficulty: QuestDifficulty.D,
      },
    ];

    return templates.map((t) =>
      this.questRepo.create({
        user_id: userId,
        title: t.title,
        description: t.description,
        type: QuestType.DAILY,
        difficulty: t.difficulty,
        exp_reward: this.getBaseXp(t.difficulty),
        status: QuestStatus.ACTIVE,
      }),
    );
  }

  private getBaseXp(difficulty: QuestDifficulty): number {
    const table: Record<QuestDifficulty, number> = {
      [QuestDifficulty.E]: 10,
      [QuestDifficulty.D]: 25,
      [QuestDifficulty.C]: 50,
      [QuestDifficulty.B]: 100,
      [QuestDifficulty.A]: 250,
      [QuestDifficulty.S]: 500,
    };
    return table[difficulty] ?? 10;
  }
}
