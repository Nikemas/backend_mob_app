"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.GameLogicModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const exp_calculator_service_1 = require("./exp-calculator.service");
const level_up_service_1 = require("./level-up.service");
const penalty_service_1 = require("./penalty.service");
const quest_entity_1 = require("../quests/entities/quest.entity");
let GameLogicModule = class GameLogicModule {
};
exports.GameLogicModule = GameLogicModule;
exports.GameLogicModule = GameLogicModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([quest_entity_1.Quest])],
        providers: [exp_calculator_service_1.ExpCalculatorService, level_up_service_1.LevelUpService, penalty_service_1.PenaltyService],
        exports: [exp_calculator_service_1.ExpCalculatorService, level_up_service_1.LevelUpService, penalty_service_1.PenaltyService],
    })
], GameLogicModule);
//# sourceMappingURL=game-logic.module.js.map