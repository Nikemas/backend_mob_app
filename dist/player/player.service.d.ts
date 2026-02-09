import { Repository } from 'typeorm';
import { User } from './entities/user.entity';
import { PlayerStats } from './entities/player-stats.entity';
import { ExpCalculatorService } from '../game-logic/exp-calculator.service';
import { DistributePointsDto } from './dto/distribute-points.dto';
export declare class PlayerService {
    private readonly userRepo;
    private readonly statsRepo;
    private readonly expCalc;
    constructor(userRepo: Repository<User>, statsRepo: Repository<PlayerStats>, expCalc: ExpCalculatorService);
    getProfile(userId: string): Promise<{
        id: string;
        email: string;
        nickname: string;
        avatar_url: string;
        timezone: string;
        created_at: Date;
        stats: {
            level: number;
            rank: import("../common/enums").Rank;
            current_exp: number;
            xp_to_next_level: number;
            progress_percent: number;
            strength: number;
            intelligence: number;
            vitality: number;
            sense: number;
            available_points: number;
        };
    }>;
    distributePoints(userId: string, dto: DistributePointsDto): Promise<{
        strength: number;
        intelligence: number;
        vitality: number;
        sense: number;
        available_points: number;
    }>;
}
