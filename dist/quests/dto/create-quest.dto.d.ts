import { QuestType, QuestDifficulty, StatType } from '../../common/enums';
export declare class CreateQuestDto {
    title: string;
    description?: string;
    type: QuestType;
    difficulty: QuestDifficulty;
    stat_reward?: StatType;
    deadline?: string;
}
