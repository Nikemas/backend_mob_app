import { QuestsService } from './quests.service';
import { CreateQuestDto, QuestFilterDto } from './dto';
export declare class QuestsController {
    private readonly questsService;
    constructor(questsService: QuestsService);
    findAll(userId: string, filter: QuestFilterDto): Promise<import("./entities/quest.entity").Quest[]>;
    create(userId: string, dto: CreateQuestDto): Promise<import("./entities/quest.entity").Quest>;
    complete(userId: string, questId: string): Promise<{
        quest_id: string;
        status: import("../common/enums").QuestStatus.COMPLETED;
        gained_exp: number;
        leveled_up: boolean;
        levels_gained: number;
        current_level: number;
        current_exp: number;
        rank: import("../common/enums").Rank;
    }>;
    fail(userId: string, questId: string): Promise<{
        quest_id: string;
        status: import("../common/enums").QuestStatus.FAILED;
    }>;
}
