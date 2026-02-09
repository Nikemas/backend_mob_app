import { PlayerStats } from '../player/entities/player-stats.entity';
import { ExpCalculatorService } from './exp-calculator.service';
export declare class LevelUpService {
    private readonly expCalc;
    constructor(expCalc: ExpCalculatorService);
    processExpGain(stats: PlayerStats, expGained: number): {
        stats: PlayerStats;
        leveledUp: boolean;
        levelsGained: number;
    };
    private calculateRank;
}
