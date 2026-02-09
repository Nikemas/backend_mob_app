import { Repository } from 'typeorm';
import { Shadow } from './entities/shadow.entity';
import { Quest } from '../quests/entities/quest.entity';
import { ExtractShadowDto } from './dto/extract-shadow.dto';
export declare class ShadowsService {
    private readonly shadowRepo;
    private readonly questRepo;
    constructor(shadowRepo: Repository<Shadow>, questRepo: Repository<Quest>);
    findAll(userId: string): Promise<Shadow[]>;
    extract(userId: string, dto: ExtractShadowDto): Promise<Shadow>;
}
