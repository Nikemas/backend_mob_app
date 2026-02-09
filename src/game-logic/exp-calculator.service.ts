import { Injectable } from '@nestjs/common';
import { QuestDifficulty } from '../common/enums';

@Injectable()
export class ExpCalculatorService {
  private readonly baseXpTable: Record<QuestDifficulty, number> = {
    [QuestDifficulty.E]: 10,
    [QuestDifficulty.D]: 25,
    [QuestDifficulty.C]: 50,
    [QuestDifficulty.B]: 100,
    [QuestDifficulty.A]: 250,
    [QuestDifficulty.S]: 500,
  };

  getBaseXp(difficulty: QuestDifficulty): number {
    return this.baseXpTable[difficulty] ?? 10;
  }

  /** XP_required = 100 * Level^2.5 */
  getXpRequiredForLevel(level: number): number {
    return Math.floor(100 * Math.pow(level, 2.5));
  }

  /** Calculate progress percentage toward next level */
  getProgressPercent(currentExp: number, level: number): number {
    const required = this.getXpRequiredForLevel(level);
    if (required === 0) return 100;
    return Math.min(100, Math.floor((currentExp / required) * 100));
  }
}
