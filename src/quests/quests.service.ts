import {
  Injectable,
  NotFoundException,
  BadRequestException,
  ForbiddenException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DataSource, Between } from 'typeorm';
import { Quest } from './entities/quest.entity';
import { PlayerStats } from '../player/entities/player-stats.entity';
import { ExpCalculatorService } from '../game-logic/exp-calculator.service';
import { LevelUpService } from '../game-logic/level-up.service';
import { PenaltyService } from '../game-logic/penalty.service';
import { CreateQuestDto, QuestFilterDto } from './dto';
import { QuestStatus } from '../common/enums';

@Injectable()
export class QuestsService {
  constructor(
    @InjectRepository(Quest)
    private readonly questRepo: Repository<Quest>,
    @InjectRepository(PlayerStats)
    private readonly statsRepo: Repository<PlayerStats>,
    private readonly expCalc: ExpCalculatorService,
    private readonly levelUpService: LevelUpService,
    private readonly penaltyService: PenaltyService,
    private readonly dataSource: DataSource,
  ) {}

  async findAll(userId: string, filter: QuestFilterDto) {
    const where: any = { user_id: userId };

    if (filter.type) where.type = filter.type;
    if (filter.status) where.status = filter.status;
    if (filter.date) {
      const start = new Date(filter.date);
      const end = new Date(filter.date);
      end.setHours(23, 59, 59, 999);
      where.created_at = Between(start, end);
    }

    return this.questRepo.find({
      where,
      order: { created_at: 'DESC' },
    });
  }

  async create(userId: string, dto: CreateQuestDto) {
    const hasPenalty = await this.penaltyService.hasActivePenalty(userId);
    if (hasPenalty) {
      throw new ForbiddenException(
        'You have an active penalty quest. Complete it first!',
      );
    }

    const expReward = this.expCalc.getBaseXp(dto.difficulty);

    const quest = this.questRepo.create({
      user_id: userId,
      title: dto.title,
      description: dto.description,
      type: dto.type,
      difficulty: dto.difficulty,
      stat_reward: dto.stat_reward,
      exp_reward: expReward,
      deadline: dto.deadline ? new Date(dto.deadline) : undefined,
    });

    return this.questRepo.save(quest);
  }

  async complete(userId: string, questId: string) {
    return this.dataSource.transaction(async (manager) => {
      const quest = await manager.findOne(Quest, {
        where: { id: questId, user_id: userId },
      });
      if (!quest) throw new NotFoundException('Quest not found');
      if (quest.status !== QuestStatus.ACTIVE) {
        throw new BadRequestException('Quest is not active');
      }

      quest.status = QuestStatus.COMPLETED;
      quest.completed_at = new Date();
      await manager.save(quest);

      const stats = await manager.findOne(PlayerStats, {
        where: { user_id: userId },
      });
      if (!stats) throw new NotFoundException('Player stats not found');

      // Apply stat reward if present
      if (quest.stat_reward) {
        const statKey = quest.stat_reward.toLowerCase() as
          | 'strength'
          | 'intelligence'
          | 'vitality'
          | 'sense';
        stats[statKey] += 1;
      }

      const { stats: updated, leveledUp, levelsGained } =
        this.levelUpService.processExpGain(stats, quest.exp_reward);
      await manager.save(updated);

      return {
        quest_id: quest.id,
        status: quest.status,
        gained_exp: quest.exp_reward,
        leveled_up: leveledUp,
        levels_gained: levelsGained,
        current_level: updated.level,
        current_exp: Number(updated.current_exp),
        rank: updated.rank,
      };
    });
  }

  async fail(userId: string, questId: string) {
    const quest = await this.questRepo.findOne({
      where: { id: questId, user_id: userId },
    });
    if (!quest) throw new NotFoundException('Quest not found');
    if (quest.status !== QuestStatus.ACTIVE) {
      throw new BadRequestException('Quest is not active');
    }

    quest.status = QuestStatus.FAILED;
    await this.questRepo.save(quest);

    return { quest_id: quest.id, status: quest.status };
  }
}
