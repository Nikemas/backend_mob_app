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
exports.Shadow = void 0;
const typeorm_1 = require("typeorm");
const user_entity_1 = require("../../player/entities/user.entity");
const enums_1 = require("../../common/enums");
let Shadow = class Shadow {
    id;
    user_id;
    user;
    source_quest_id;
    shadow_name;
    buff_type;
    buff_value;
    extracted_at;
};
exports.Shadow = Shadow;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], Shadow.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid' }),
    __metadata("design:type", String)
], Shadow.prototype, "user_id", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => user_entity_1.User, (user) => user.shadows),
    (0, typeorm_1.JoinColumn)({ name: 'user_id' }),
    __metadata("design:type", user_entity_1.User)
], Shadow.prototype, "user", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid', nullable: true }),
    __metadata("design:type", String)
], Shadow.prototype, "source_quest_id", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], Shadow.prototype, "shadow_name", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'enum', enum: enums_1.BuffType }),
    __metadata("design:type", String)
], Shadow.prototype, "buff_type", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'float', default: 0 }),
    __metadata("design:type", Number)
], Shadow.prototype, "buff_value", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)(),
    __metadata("design:type", Date)
], Shadow.prototype, "extracted_at", void 0);
exports.Shadow = Shadow = __decorate([
    (0, typeorm_1.Entity)('shadows')
], Shadow);
//# sourceMappingURL=shadow.entity.js.map