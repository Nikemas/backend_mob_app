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
exports.QuestsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const quest_entity_1 = require("./entities/quest.entity");
const player_stats_entity_1 = require("../player/entities/player-stats.entity");
const exp_calculator_service_1 = require("../game-logic/exp-calculator.service");
const level_up_service_1 = require("../game-logic/level-up.service");
const penalty_service_1 = require("../game-logic/penalty.service");
const enums_1 = require("../common/enums");
let QuestsService = class QuestsService {
    questRepo;
    statsRepo;
    expCalc;
    levelUpService;
    penaltyService;
    dataSource;
    constructor(questRepo, statsRepo, expCalc, levelUpService, penaltyService, dataSource) {
        this.questRepo = questRepo;
        this.statsRepo = statsRepo;
        this.expCalc = expCalc;
        this.levelUpService = levelUpService;
        this.penaltyService = penaltyService;
        this.dataSource = dataSource;
    }
    async findAll(userId, filter) {
        const where = { user_id: userId };
        if (filter.type)
            where.type = filter.type;
        if (filter.status)
            where.status = filter.status;
        if (filter.date) {
            const start = new Date(filter.date);
            const end = new Date(filter.date);
            end.setHours(23, 59, 59, 999);
            where.created_at = (0, typeorm_2.Between)(start, end);
        }
        return this.questRepo.find({
            where,
            order: { created_at: 'DESC' },
        });
    }
    async create(userId, dto) {
        const hasPenalty = await this.penaltyService.hasActivePenalty(userId);
        if (hasPenalty) {
            throw new common_1.ForbiddenException('You have an active penalty quest. Complete it first!');
        }
        const expReward = this.expCalc.getBaseXp(dto.difficulty);
        const quest = this.questRepo.create({
            user_id: userId,
            title: dto.title,
            description: dto.description,
            type: dto.type,
            difficulty: dto.difficulty,
            stat_reward: dto.stat_reward,
            exp_reward: expReward,
            deadline: dto.deadline ? new Date(dto.deadline) : undefined,
        });
        return this.questRepo.save(quest);
    }
    async complete(userId, questId) {
        return this.dataSource.transaction(async (manager) => {
            const quest = await manager.findOne(quest_entity_1.Quest, {
                where: { id: questId, user_id: userId },
            });
            if (!quest)
                throw new common_1.NotFoundException('Quest not found');
            if (quest.status !== enums_1.QuestStatus.ACTIVE) {
                throw new common_1.BadRequestException('Quest is not active');
            }
            quest.status = enums_1.QuestStatus.COMPLETED;
            quest.completed_at = new Date();
            await manager.save(quest);
            const stats = await manager.findOne(player_stats_entity_1.PlayerStats, {
                where: { user_id: userId },
            });
            if (!stats)
                throw new common_1.NotFoundException('Player stats not found');
            if (quest.stat_reward) {
                const statKey = quest.stat_reward.toLowerCase();
                stats[statKey] += 1;
            }
            const { stats: updated, leveledUp, levelsGained } = this.levelUpService.processExpGain(stats, quest.exp_reward);
            await manager.save(updated);
            return {
                quest_id: quest.id,
                status: quest.status,
                gained_exp: quest.exp_reward,
                leveled_up: leveledUp,
                levels_gained: levelsGained,
                current_level: updated.level,
                current_exp: Number(updated.current_exp),
                rank: updated.rank,
            };
        });
    }
    async fail(userId, questId) {
        const quest = await this.questRepo.findOne({
            where: { id: questId, user_id: userId },
        });
        if (!quest)
            throw new common_1.NotFoundException('Quest not found');
        if (quest.status !== enums_1.QuestStatus.ACTIVE) {
            throw new common_1.BadRequestException('Quest is not active');
        }
        quest.status = enums_1.QuestStatus.FAILED;
        await this.questRepo.save(quest);
        return { quest_id: quest.id, status: quest.status };
    }
};
exports.QuestsService = QuestsService;
exports.QuestsService = QuestsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(quest_entity_1.Quest)),
    __param(1, (0, typeorm_1.InjectRepository)(player_stats_entity_1.PlayerStats)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        exp_calculator_service_1.ExpCalculatorService,
        level_up_service_1.LevelUpService,
        penalty_service_1.PenaltyService,
        typeorm_2.DataSource])
], QuestsService);
//# sourceMappingURL=quests.service.js.map