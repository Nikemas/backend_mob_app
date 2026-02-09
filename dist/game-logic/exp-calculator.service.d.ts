import { QuestDifficulty } from '../common/enums';
export declare class ExpCalculatorService {
    private readonly baseXpTable;
    getBaseXp(difficulty: QuestDifficulty): number;
    getXpRequiredForLevel(level: number): number;
    getProgressPercent(currentExp: number, level: number): number;
}
