"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ShadowsModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const shadows_controller_1 = require("./shadows.controller");
const shadows_service_1 = require("./shadows.service");
const shadow_entity_1 = require("./entities/shadow.entity");
const quest_entity_1 = require("../quests/entities/quest.entity");
let ShadowsModule = class ShadowsModule {
};
exports.ShadowsModule = ShadowsModule;
exports.ShadowsModule = ShadowsModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([shadow_entity_1.Shadow, quest_entity_1.Quest])],
        controllers: [shadows_controller_1.ShadowsController],
        providers: [shadows_service_1.ShadowsService],
        exports: [shadows_service_1.ShadowsService],
    })
], ShadowsModule);
//# sourceMappingURL=shadows.module.js.map