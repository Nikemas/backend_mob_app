import { User } from '../../player/entities/user.entity';
import { BuffType } from '../../common/enums';
export declare class Shadow {
    id: string;
    user_id: string;
    user: User;
    source_quest_id: string;
    shadow_name: string;
    buff_type: BuffType;
    buff_value: number;
    extracted_at: Date;
}
