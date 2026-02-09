import { Repository, DataSource } from 'typeorm';
import { TimeLog } from './entities/time-log.entity';
import { Quest } from '../quests/entities/quest.entity';
import { PlayerStats } from '../player/entities/player-stats.entity';
import { StartTimerDto } from './dto/start-timer.dto';
import { StopTimerDto } from './dto/stop-timer.dto';
export declare class TimelogsService {
    private readonly timelogRepo;
    private readonly questRepo;
    private readonly statsRepo;
    private readonly dataSource;
    constructor(timelogRepo: Repository<TimeLog>, questRepo: Repository<Quest>, statsRepo: Repository<PlayerStats>, dataSource: DataSource);
    start(userId: string, dto: StartTimerDto): Promise<TimeLog>;
    stop(userId: string, dto: StopTimerDto): Promise<{
        id: string;
        quest_id: string;
        start_time: Date;
        end_time: Date;
        duration_seconds: number;
        pomodoro_sessions: number;
        bonus_xp: number;
    }>;
    findByQuest(userId: string, questId: string): Promise<TimeLog[]>;
}
