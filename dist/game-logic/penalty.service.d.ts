import { Repository } from 'typeorm';
import { Quest } from '../quests/entities/quest.entity';
export declare class PenaltyService {
    private readonly questRepo;
    constructor(questRepo: Repository<Quest>);
    hasActivePenalty(userId: string): Promise<boolean>;
    getActivePenalty(userId: string): Promise<Quest | null>;
}
