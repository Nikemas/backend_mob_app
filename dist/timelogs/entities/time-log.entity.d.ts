import { Quest } from '../../quests/entities/quest.entity';
export declare class TimeLog {
    id: string;
    quest_id: string;
    quest: Quest;
    start_time: Date;
    end_time: Date;
    duration_seconds: number;
}
