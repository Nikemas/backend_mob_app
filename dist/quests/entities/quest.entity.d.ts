import { User } from '../../player/entities/user.entity';
import { TimeLog } from '../../timelogs/entities/time-log.entity';
import { QuestType, QuestStatus, QuestDifficulty, StatType } from '../../common/enums';
export declare class Quest {
    id: string;
    user_id: string;
    user: User;
    title: string;
    description: string;
    type: QuestType;
    stat_reward: StatType;
    exp_reward: number;
    difficulty: QuestDifficulty;
    deadline: Date;
    status: QuestStatus;
    completed_at: Date;
    is_penalty: boolean;
    created_at: Date;
    time_logs: TimeLog[];
}
