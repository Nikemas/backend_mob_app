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
exports.DistributePointsDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
class DistributePointsDto {
    strength;
    intelligence;
    vitality;
    sense;
}
exports.DistributePointsDto = DistributePointsDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 1, description: 'Points to add to Strength' }),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], DistributePointsDto.prototype, "strength", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 0, description: 'Points to add to Intelligence' }),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], DistributePointsDto.prototype, "intelligence", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 0, description: 'Points to add to Vitality' }),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], DistributePointsDto.prototype, "vitality", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 0, description: 'Points to add to Sense' }),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], DistributePointsDto.prototype, "sense", void 0);
//# sourceMappingURL=distribute-points.dto.js.map