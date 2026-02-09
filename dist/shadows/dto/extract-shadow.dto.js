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
exports.ExtractShadowDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
const enums_1 = require("../../common/enums");
class ExtractShadowDto {
    source_quest_id;
    shadow_name;
    buff_type;
    buff_value;
}
exports.ExtractShadowDto = ExtractShadowDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'ID of the completed quest to extract from' }),
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], ExtractShadowDto.prototype, "source_quest_id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Iron Commander' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(64),
    __metadata("design:type", String)
], ExtractShadowDto.prototype, "shadow_name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: enums_1.BuffType, example: enums_1.BuffType.STRENGTH }),
    (0, class_validator_1.IsEnum)(enums_1.BuffType),
    __metadata("design:type", String)
], ExtractShadowDto.prototype, "buff_type", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 1.5 }),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], ExtractShadowDto.prototype, "buff_value", void 0);
//# sourceMappingURL=extract-shadow.dto.js.map