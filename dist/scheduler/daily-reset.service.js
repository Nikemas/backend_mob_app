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
var DailyResetService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.DailyResetService = void 0;
const common_1 = require("@nestjs/common");
const schedule_1 = require("@nestjs/schedule");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const quest_entity_1 = require("../quests/entities/quest.entity");
const user_entity_1 = require("../player/entities/user.entity");
const enums_1 = require("../common/enums");
let DailyResetService = DailyResetService_1 = class DailyResetService {
    questRepo;
    userRepo;
    logger = new common_1.Logger(DailyResetService_1.name);
    constructor(questRepo, userRepo) {
        this.questRepo = questRepo;
        this.userRepo = userRepo;
    }
    async handleDailyReset() {
        this.logger.log('Running daily reset...');
        const users = await this.userRepo.find();
        for (const user of users) {
            await this.processUserDailyReset(user.id);
        }
        this.logger.log(`Daily reset complete for ${users.length} users`);
    }
    async processUserDailyReset(userId) {
        const activeDailies = await this.questRepo.find({
            where: {
                user_id: userId,
                type: enums_1.QuestType.DAILY,
                status: enums_1.QuestStatus.ACTIVE,
            },
        });
        const failedCount = activeDailies.length;
        for (const quest of activeDailies) {
            quest.status = enums_1.QuestStatus.FAILED;
            await this.questRepo.save(quest);
        }
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);
        const completedToday = await this.questRepo
            .createQueryBuilder('q')
            .where('q.user_id = :userId', { userId })
            .andWhere('q.type = :type', { type: enums_1.QuestType.DAILY })
            .andWhere('q.status = :status', { status: enums_1.QuestStatus.COMPLETED })
            .andWhere('q.completed_at >= :today', { today })
            .andWhere('q.completed_at < :tomorrow', { tomorrow })
            .getCount();
        const totalDailies = failedCount + completedToday;
        if (totalDailies > 0 && completedToday < totalDailies) {
            const penalty = this.questRepo.create({
                user_id: userId,
                title: 'PENALTY: Incomplete Daily Quests',
                description: `You failed ${failedCount} out of ${totalDailies} daily quests. Complete this penalty quest to restore your status.`,
                type: enums_1.QuestType.DAILY,
                difficulty: enums_1.QuestDifficulty.C,
                exp_reward: 0,
                is_penalty: true,
                status: enums_1.QuestStatus.ACTIVE,
            });
            await this.questRepo.save(penalty);
            this.logger.warn(`Penalty quest created for user ${userId}`);
        }
        const newDailies = this.generateDailyQuests(userId);
        for (const quest of newDailies) {
            await this.questRepo.save(quest);
        }
    }
    generateDailyQuests(userId) {
        const templates = [
            {
                title: 'Morning Workout',
                description: 'Complete a morning exercise session',
                difficulty: enums_1.QuestDifficulty.E,
            },
            {
                title: 'Read for 30 minutes',
                description: 'Read a book or educational material for at least 30 minutes',
                difficulty: enums_1.QuestDifficulty.E,
            },
            {
                title: 'Study Session',
                description: 'Complete a focused study/work session',
                difficulty: enums_1.QuestDifficulty.D,
            },
        ];
        return templates.map((t) => this.questRepo.create({
            user_id: userId,
            title: t.title,
            description: t.description,
            type: enums_1.QuestType.DAILY,
            difficulty: t.difficulty,
            exp_reward: this.getBaseXp(t.difficulty),
            status: enums_1.QuestStatus.ACTIVE,
        }));
    }
    getBaseXp(difficulty) {
        const table = {
            [enums_1.QuestDifficulty.E]: 10,
            [enums_1.QuestDifficulty.D]: 25,
            [enums_1.QuestDifficulty.C]: 50,
            [enums_1.QuestDifficulty.B]: 100,
            [enums_1.QuestDifficulty.A]: 250,
            [enums_1.QuestDifficulty.S]: 500,
        };
        return table[difficulty] ?? 10;
    }
};
exports.DailyResetService = DailyResetService;
__decorate([
    (0, schedule_1.Cron)(schedule_1.CronExpression.EVERY_DAY_AT_MIDNIGHT),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], DailyResetService.prototype, "handleDailyReset", null);
exports.DailyResetService = DailyResetService = DailyResetService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(quest_entity_1.Quest)),
    __param(1, (0, typeorm_1.InjectRepository)(user_entity_1.User)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository])
], DailyResetService);
//# sourceMappingURL=daily-reset.service.js.map