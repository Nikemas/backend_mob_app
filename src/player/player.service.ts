import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';
import { PlayerStats } from './entities/player-stats.entity';
import { ExpCalculatorService } from '../game-logic/exp-calculator.service';
import { DistributePointsDto } from './dto/distribute-points.dto';

@Injectable()
export class PlayerService {
  constructor(
    @InjectRepository(User)
    private readonly userRepo: Repository<User>,
    @InjectRepository(PlayerStats)
    private readonly statsRepo: Repository<PlayerStats>,
    private readonly expCalc: ExpCalculatorService,
  ) {}

  async getProfile(userId: string) {
    const user = await this.userRepo.findOne({
      where: { id: userId },
      relations: ['stats'],
    });
    if (!user) throw new NotFoundException('User not found');

    const stats = user.stats;
    const currentExp = Number(stats.current_exp);
    const xpRequired = this.expCalc.getXpRequiredForLevel(stats.level);
    const progress = this.expCalc.getProgressPercent(currentExp, stats.level);

    return {
      id: user.id,
      email: user.email,
      nickname: user.nickname,
      avatar_url: user.avatar_url,
      timezone: user.timezone,
      created_at: user.created_at,
      stats: {
        level: stats.level,
        rank: stats.rank,
        current_exp: currentExp,
        xp_to_next_level: xpRequired,
        progress_percent: progress,
        strength: stats.strength,
        intelligence: stats.intelligence,
        vitality: stats.vitality,
        sense: stats.sense,
        available_points: stats.available_points,
      },
    };
  }

  async distributePoints(userId: string, dto: DistributePointsDto) {
    const stats = await this.statsRepo.findOne({ where: { user_id: userId } });
    if (!stats) throw new NotFoundException('Player stats not found');

    const totalSpend =
      dto.strength + dto.intelligence + dto.vitality + dto.sense;
    if (totalSpend === 0) {
      throw new BadRequestException('Must distribute at least 1 point');
    }
    if (totalSpend > stats.available_points) {
      throw new BadRequestException(
        `Not enough points. Available: ${stats.available_points}, requested: ${totalSpend}`,
      );
    }

    stats.strength += dto.strength;
    stats.intelligence += dto.intelligence;
    stats.vitality += dto.vitality;
    stats.sense += dto.sense;
    stats.available_points -= totalSpend;

    await this.statsRepo.save(stats);

    return {
      strength: stats.strength,
      intelligence: stats.intelligence,
      vitality: stats.vitality,
      sense: stats.sense,
      available_points: stats.available_points,
    };
  }
}
