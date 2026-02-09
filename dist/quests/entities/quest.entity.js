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
Object.defineProperty(exports, "__esModule", { value: true });
exports.Quest = void 0;
const typeorm_1 = require("typeorm");
const user_entity_1 = require("../../player/entities/user.entity");
const time_log_entity_1 = require("../../timelogs/entities/time-log.entity");
const enums_1 = require("../../common/enums");
let Quest = class Quest {
    id;
    user_id;
    user;
    title;
    description;
    type;
    stat_reward;
    exp_reward;
    difficulty;
    deadline;
    status;
    completed_at;
    is_penalty;
    created_at;
    time_logs;
};
exports.Quest = Quest;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], Quest.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid' }),
    __metadata("design:type", String)
], Quest.prototype, "user_id", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => user_entity_1.User, (user) => user.quests),
    (0, typeorm_1.JoinColumn)({ name: 'user_id' }),
    __metadata("design:type", user_entity_1.User)
], Quest.prototype, "user", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], Quest.prototype, "title", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], Quest.prototype, "description", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'enum', enum: enums_1.QuestType, default: enums_1.QuestType.CUSTOM }),
    __metadata("design:type", String)
], Quest.prototype, "type", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'enum', enum: enums_1.StatType, nullable: true }),
    __metadata("design:type", String)
], Quest.prototype, "stat_reward", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int' }),
    __metadata("design:type", Number)
], Quest.prototype, "exp_reward", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'enum', enum: enums_1.QuestDifficulty, default: enums_1.QuestDifficulty.E }),
    __metadata("design:type", String)
], Quest.prototype, "difficulty", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'timestamp', nullable: true }),
    __metadata("design:type", Date)
], Quest.prototype, "deadline", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'enum', enum: enums_1.QuestStatus, default: enums_1.QuestStatus.ACTIVE }),
    __metadata("design:type", String)
], Quest.prototype, "status", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'timestamp', nullable: true }),
    __metadata("design:type", Date)
], Quest.prototype, "completed_at", void 0);
__decorate([
    (0, typeorm_1.Column)({ default: false }),
    __metadata("design:type", Boolean)
], Quest.prototype, "is_penalty", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)(),
    __metadata("design:type", Date)
], Quest.prototype, "created_at", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => time_log_entity_1.TimeLog, (log) => log.quest),
    __metadata("design:type", Array)
], Quest.prototype, "time_logs", void 0);
exports.Quest = Quest = __decorate([
    (0, typeorm_1.Entity)('quests')
], Quest);
//# sourceMappingURL=quest.entity.js.map