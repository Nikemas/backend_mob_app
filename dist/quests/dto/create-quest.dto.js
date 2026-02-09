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
exports.CreateQuestDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
const enums_1 = require("../../common/enums");
class CreateQuestDto {
    title;
    description;
    type;
    difficulty;
    stat_reward;
    deadline;
}
exports.CreateQuestDto = CreateQuestDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Complete 100 push-ups' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(200),
    __metadata("design:type", String)
], CreateQuestDto.prototype, "title", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: 'Do 100 push-ups before midnight' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateQuestDto.prototype, "description", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: enums_1.QuestType, example: enums_1.QuestType.DAILY }),
    (0, class_validator_1.IsEnum)(enums_1.QuestType),
    __metadata("design:type", String)
], CreateQuestDto.prototype, "type", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: enums_1.QuestDifficulty, example: enums_1.QuestDifficulty.D }),
    (0, class_validator_1.IsEnum)(enums_1.QuestDifficulty),
    __metadata("design:type", String)
], CreateQuestDto.prototype, "difficulty", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ enum: enums_1.StatType, example: enums_1.StatType.STRENGTH }),
    (0, class_validator_1.IsEnum)(enums_1.StatType),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateQuestDto.prototype, "stat_reward", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: '2026-02-07T23:59:59Z' }),
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateQuestDto.prototype, "deadline", void 0);
//# sourceMappingURL=create-quest.dto.js.map