import { Repository, DataSource } from 'typeorm';
import { Quest } from './entities/quest.entity';
import { PlayerStats } from '../player/entities/player-stats.entity';
import { ExpCalculatorService } from '../game-logic/exp-calculator.service';
import { LevelUpService } from '../game-logic/level-up.service';
import { PenaltyService } from '../game-logic/penalty.service';
import { CreateQuestDto, QuestFilterDto } from './dto';
import { QuestStatus } from '../common/enums';
export declare class QuestsService {
    private readonly questRepo;
    private readonly statsRepo;
    private readonly expCalc;
    private readonly levelUpService;
    private readonly penaltyService;
    private readonly dataSource;
    constructor(questRepo: Repository<Quest>, statsRepo: Repository<PlayerStats>, expCalc: ExpCalculatorService, levelUpService: LevelUpService, penaltyService: PenaltyService, dataSource: DataSource);
    findAll(userId: string, filter: QuestFilterDto): Promise<Quest[]>;
    create(userId: string, dto: CreateQuestDto): Promise<Quest>;
    complete(userId: string, questId: string): Promise<{
        quest_id: string;
        status: QuestStatus.COMPLETED;
        gained_exp: number;
        leveled_up: boolean;
        levels_gained: number;
        current_level: number;
        current_exp: number;
        rank: import("../common/enums").Rank;
    }>;
    fail(userId: string, questId: string): Promise<{
        quest_id: string;
        status: QuestStatus.FAILED;
    }>;
}
