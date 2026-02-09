import { Rank } from '../../common/enums';
import { User } from './user.entity';
export declare class PlayerStats {
    id: string;
    user_id: string;
    user: User;
    level: number;
    current_exp: string;
    rank: Rank;
    strength: number;
    intelligence: number;
    vitality: number;
    sense: number;
    available_points: number;
}
