import { Injectable } from '@nestjs/common';
import { PlayerStats } from '../player/entities/player-stats.entity';
import { Rank } from '../common/enums';
import { ExpCalculatorService } from './exp-calculator.service';

const RANK_THRESHOLDS: { level: number; rank: Rank }[] = [
  { level: 1, rank: Rank.E },
  { level: 10, rank: Rank.D },
  { level: 25, rank: Rank.C },
  { level: 50, rank: Rank.B },
  { level: 75, rank: Rank.A },
  { level: 100, rank: Rank.S },
];

@Injectable()
export class LevelUpService {
  constructor(private readonly expCalc: ExpCalculatorService) {}

  processExpGain(
    stats: PlayerStats,
    expGained: number,
  ): { stats: PlayerStats; leveledUp: boolean; levelsGained: number } {
    let currentExp = Number(stats.current_exp) + expGained;
    let currentLevel = stats.level;
    let levelsGained = 0;

    while (true) {
      const required = this.expCalc.getXpRequiredForLevel(currentLevel);
      if (currentExp >= required) {
        currentExp -= required;
        currentLevel++;
        levelsGained++;

        // Auto +1 to all stats per level
        stats.strength += 1;
        stats.intelligence += 1;
        stats.vitality += 1;
        stats.sense += 1;
        stats.available_points += 3;
      } else {
        break;
      }
    }

    stats.current_exp = String(currentExp);
    stats.level = currentLevel;
    stats.rank = this.calculateRank(currentLevel);

    return { stats, leveledUp: levelsGained > 0, levelsGained };
  }

  private calculateRank(level: number): Rank {
    let rank = Rank.E;
    for (const threshold of RANK_THRESHOLDS) {
      if (level >= threshold.level) {
        rank = threshold.rank;
      }
    }
    return rank;
  }
}
