import { Repository } from 'typeorm';
import { Quest } from '../quests/entities/quest.entity';
import { User } from '../player/entities/user.entity';
export declare class DailyResetService {
    private readonly questRepo;
    private readonly userRepo;
    private readonly logger;
    constructor(questRepo: Repository<Quest>, userRepo: Repository<User>);
    handleDailyReset(): Promise<void>;
    processUserDailyReset(userId: string): Promise<void>;
    private generateDailyQuests;
    private getBaseXp;
}
