import { ShadowsService } from './shadows.service';
import { ExtractShadowDto } from './dto/extract-shadow.dto';
export declare class ShadowsController {
    private readonly shadowsService;
    constructor(shadowsService: ShadowsService);
    findAll(userId: string): Promise<import("./entities/shadow.entity").Shadow[]>;
    extract(userId: string, dto: ExtractShadowDto): Promise<import("./entities/shadow.entity").Shadow>;
}
