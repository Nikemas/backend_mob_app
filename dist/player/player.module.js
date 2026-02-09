"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PlayerModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const player_controller_1 = require("./player.controller");
const player_service_1 = require("./player.service");
const user_entity_1 = require("./entities/user.entity");
const player_stats_entity_1 = require("./entities/player-stats.entity");
const game_logic_module_1 = require("../game-logic/game-logic.module");
let PlayerModule = class PlayerModule {
};
exports.PlayerModule = PlayerModule;
exports.PlayerModule = PlayerModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([user_entity_1.User, player_stats_entity_1.PlayerStats]), game_logic_module_1.GameLogicModule],
        controllers: [player_controller_1.PlayerController],
        providers: [player_service_1.PlayerService],
        exports: [player_service_1.PlayerService],
    })
], PlayerModule);
//# sourceMappingURL=player.module.js.map