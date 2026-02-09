"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ShadowsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const shadow_entity_1 = require("./entities/shadow.entity");
const quest_entity_1 = require("../quests/entities/quest.entity");
const enums_1 = require("../common/enums");
let ShadowsService = class ShadowsService {
    shadowRepo;
    questRepo;
    constructor(shadowRepo, questRepo) {
        this.shadowRepo = shadowRepo;
        this.questRepo = questRepo;
    }
    async findAll(userId) {
        return this.shadowRepo.find({
            where: { user_id: userId },
            order: { extracted_at: 'DESC' },
        });
    }
    async extract(userId, dto) {
        const quest = await this.questRepo.findOne({
            where: { id: dto.source_quest_id, user_id: userId },
        });
        if (!quest)
            throw new common_1.NotFoundException('Quest not found');
        if (quest.status !== enums_1.QuestStatus.COMPLETED) {
            throw new common_1.BadRequestException('Quest must be completed to extract shadow');
        }
        if (quest.difficulty !== enums_1.QuestDifficulty.S &&
            quest.difficulty !== enums_1.QuestDifficulty.A) {
            throw new common_1.BadRequestException('Shadows can only be extracted from A-rank or S-rank quests');
        }
        const existing = await this.shadowRepo.findOne({
            where: { source_quest_id: dto.source_quest_id },
        });
        if (existing) {
            throw new common_1.BadRequestException('Shadow already extracted from this quest');
        }
        const shadow = this.shadowRepo.create({
            user_id: userId,
            source_quest_id: dto.source_quest_id,
            shadow_name: dto.shadow_name,
            buff_type: dto.buff_type,
            buff_value: dto.buff_value,
        });
        return this.shadowRepo.save(shadow);
    }
};
exports.ShadowsService = ShadowsService;
exports.ShadowsService = ShadowsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(shadow_entity_1.Shadow)),
    __param(1, (0, typeorm_1.InjectRepository)(quest_entity_1.Quest)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository])
], ShadowsService);
//# sourceMappingURL=shadows.service.js.map