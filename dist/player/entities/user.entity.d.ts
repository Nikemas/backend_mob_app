import { PlayerStats } from './player-stats.entity';
import { Quest } from '../../quests/entities/quest.entity';
import { Shadow } from '../../shadows/entities/shadow.entity';
export declare class User {
    id: string;
    email: string;
    password_hash: string;
    nickname: string;
    avatar_url: string;
    timezone: string;
    created_at: Date;
    last_login: Date;
    refresh_token: string;
    stats: PlayerStats;
    quests: Quest[];
    shadows: Shadow[];
}
