import { TimelogsService } from './timelogs.service';
import { StartTimerDto } from './dto/start-timer.dto';
import { StopTimerDto } from './dto/stop-timer.dto';
export declare class TimelogsController {
    private readonly timelogsService;
    constructor(timelogsService: TimelogsService);
    start(userId: string, dto: StartTimerDto): Promise<import("./entities/time-log.entity").TimeLog>;
    stop(userId: string, dto: StopTimerDto): Promise<{
        id: string;
        quest_id: string;
        start_time: Date;
        end_time: Date;
        duration_seconds: number;
        pomodoro_sessions: number;
        bonus_xp: number;
    }>;
    findByQuest(userId: string, questId: string): Promise<import("./entities/time-log.entity").TimeLog[]>;
}
