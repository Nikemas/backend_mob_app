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
exports.TimelogsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const time_log_entity_1 = require("./entities/time-log.entity");
const quest_entity_1 = require("../quests/entities/quest.entity");
const player_stats_entity_1 = require("../player/entities/player-stats.entity");
const enums_1 = require("../common/enums");
const POMODORO_DURATION = 25 * 60;
const POMODORO_BONUS_XP = 5;
let TimelogsService = class TimelogsService {
    timelogRepo;
    questRepo;
    statsRepo;
    dataSource;
    constructor(timelogRepo, questRepo, statsRepo, dataSource) {
        this.timelogRepo = timelogRepo;
        this.questRepo = questRepo;
        this.statsRepo = statsRepo;
        this.dataSource = dataSource;
    }
    async start(userId, dto) {
        const quest = await this.questRepo.findOne({
            where: { id: dto.quest_id, user_id: userId, status: enums_1.QuestStatus.ACTIVE },
        });
        if (!quest)
            throw new common_1.NotFoundException('Active quest not found');
        const running = await this.timelogRepo.findOne({
            where: { quest_id: dto.quest_id, end_time: (0, typeorm_2.IsNull)() },
        });
        if (running) {
            throw new common_1.BadRequestException('Timer already running for this quest');
        }
        const log = this.timelogRepo.create({
            quest_id: dto.quest_id,
            start_time: new Date(),
        });
        return this.timelogRepo.save(log);
    }
    async stop(userId, dto) {
        return this.dataSource.transaction(async (manager) => {
            const log = await manager.findOne(time_log_entity_1.TimeLog, {
                where: { id: dto.timelog_id },
                relations: ['quest'],
            });
            if (!log)
                throw new common_1.NotFoundException('TimeLog not found');
            if (log.end_time)
                throw new common_1.BadRequestException('Timer already stopped');
            if (log.quest.user_id !== userId) {
                throw new common_1.NotFoundException('TimeLog not found');
            }
            log.end_time = new Date();
            log.duration_seconds = Math.floor((log.end_time.getTime() - log.start_time.getTime()) / 1000);
            await manager.save(log);
            const pomodoroSessions = Math.floor(log.duration_seconds / POMODORO_DURATION);
            let bonusXp = 0;
            if (pomodoroSessions > 0) {
                bonusXp = pomodoroSessions * POMODORO_BONUS_XP;
                const stats = await manager.findOne(player_stats_entity_1.PlayerStats, {
                    where: { user_id: userId },
                });
                if (stats) {
                    stats.current_exp = String(Number(stats.current_exp) + bonusXp);
                    await manager.save(stats);
                }
            }
            return {
                id: log.id,
                quest_id: log.quest_id,
                start_time: log.start_time,
                end_time: log.end_time,
                duration_seconds: log.duration_seconds,
                pomodoro_sessions: pomodoroSessions,
                bonus_xp: bonusXp,
            };
        });
    }
    async findByQuest(userId, questId) {
        const quest = await this.questRepo.findOne({
            where: { id: questId, user_id: userId },
        });
        if (!quest)
            throw new common_1.NotFoundException('Quest not found');
        return this.timelogRepo.find({
            where: { quest_id: questId },
            order: { start_time: 'DESC' },
        });
    }
};
exports.TimelogsService = TimelogsService;
exports.TimelogsService = TimelogsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(time_log_entity_1.TimeLog)),
    __param(1, (0, typeorm_1.InjectRepository)(quest_entity_1.Quest)),
    __param(2, (0, typeorm_1.InjectRepository)(player_stats_entity_1.PlayerStats)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.DataSource])
], TimelogsService);
//# sourceMappingURL=timelogs.service.js.map