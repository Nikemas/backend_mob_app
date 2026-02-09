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
exports.TimeLog = void 0;
const typeorm_1 = require("typeorm");
const quest_entity_1 = require("../../quests/entities/quest.entity");
let TimeLog = class TimeLog {
    id;
    quest_id;
    quest;
    start_time;
    end_time;
    duration_seconds;
};
exports.TimeLog = TimeLog;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], TimeLog.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid' }),
    __metadata("design:type", String)
], TimeLog.prototype, "quest_id", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => quest_entity_1.Quest, (quest) => quest.time_logs),
    (0, typeorm_1.JoinColumn)({ name: 'quest_id' }),
    __metadata("design:type", quest_entity_1.Quest)
], TimeLog.prototype, "quest", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'timestamp' }),
    __metadata("design:type", Date)
], TimeLog.prototype, "start_time", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'timestamp', nullable: true }),
    __metadata("design:type", Date)
], TimeLog.prototype, "end_time", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', default: 0 }),
    __metadata("design:type", Number)
], TimeLog.prototype, "duration_seconds", void 0);
exports.TimeLog = TimeLog = __decorate([
    (0, typeorm_1.Entity)('time_logs')
], TimeLog);
//# sourceMappingURL=time-log.entity.js.map