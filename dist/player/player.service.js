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
exports.PlayerService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const user_entity_1 = require("./entities/user.entity");
const player_stats_entity_1 = require("./entities/player-stats.entity");
const exp_calculator_service_1 = require("../game-logic/exp-calculator.service");
let PlayerService = class PlayerService {
    userRepo;
    statsRepo;
    expCalc;
    constructor(userRepo, statsRepo, expCalc) {
        this.userRepo = userRepo;
        this.statsRepo = statsRepo;
        this.expCalc = expCalc;
    }
    async getProfile(userId) {
        const user = await this.userRepo.findOne({
            where: { id: userId },
            relations: ['stats'],
        });
        if (!user)
            throw new common_1.NotFoundException('User not found');
        const stats = user.stats;
        const currentExp = Number(stats.current_exp);
        const xpRequired = this.expCalc.getXpRequiredForLevel(stats.level);
        const progress = this.expCalc.getProgressPercent(currentExp, stats.level);
        return {
            id: user.id,
            email: user.email,
            nickname: user.nickname,
            avatar_url: user.avatar_url,
            timezone: user.timezone,
            created_at: user.created_at,
            stats: {
                level: stats.level,
                rank: stats.rank,
                current_exp: currentExp,
                xp_to_next_level: xpRequired,
                progress_percent: progress,
                strength: stats.strength,
                intelligence: stats.intelligence,
                vitality: stats.vitality,
                sense: stats.sense,
                available_points: stats.available_points,
            },
        };
    }
    async distributePoints(userId, dto) {
        const stats = await this.statsRepo.findOne({ where: { user_id: userId } });
        if (!stats)
            throw new common_1.NotFoundException('Player stats not found');
        const totalSpend = dto.strength + dto.intelligence + dto.vitality + dto.sense;
        if (totalSpend === 0) {
            throw new common_1.BadRequestException('Must distribute at least 1 point');
        }
        if (totalSpend > stats.available_points) {
            throw new common_1.BadRequestException(`Not enough points. Available: ${stats.available_points}, requested: ${totalSpend}`);
        }
        stats.strength += dto.strength;
        stats.intelligence += dto.intelligence;
        stats.vitality += dto.vitality;
        stats.sense += dto.sense;
        stats.available_points -= totalSpend;
        await this.statsRepo.save(stats);
        return {
            strength: stats.strength,
            intelligence: stats.intelligence,
            vitality: stats.vitality,
            sense: stats.sense,
            available_points: stats.available_points,
        };
    }
};
exports.PlayerService = PlayerService;
exports.PlayerService = PlayerService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(user_entity_1.User)),
    __param(1, (0, typeorm_1.InjectRepository)(player_stats_entity_1.PlayerStats)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        exp_calculator_service_1.ExpCalculatorService])
], PlayerService);
//# sourceMappingURL=player.service.js.map