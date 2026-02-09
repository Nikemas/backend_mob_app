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
exports.LevelUpService = void 0;
const common_1 = require("@nestjs/common");
const enums_1 = require("../common/enums");
const exp_calculator_service_1 = require("./exp-calculator.service");
const RANK_THRESHOLDS = [
    { level: 1, rank: enums_1.Rank.E },
    { level: 10, rank: enums_1.Rank.D },
    { level: 25, rank: enums_1.Rank.C },
    { level: 50, rank: enums_1.Rank.B },
    { level: 75, rank: enums_1.Rank.A },
    { level: 100, rank: enums_1.Rank.S },
];
let LevelUpService = class LevelUpService {
    expCalc;
    constructor(expCalc) {
        this.expCalc = expCalc;
    }
    processExpGain(stats, expGained) {
        let currentExp = Number(stats.current_exp) + expGained;
        let currentLevel = stats.level;
        let levelsGained = 0;
        while (true) {
            const required = this.expCalc.getXpRequiredForLevel(currentLevel);
            if (currentExp >= required) {
                currentExp -= required;
                currentLevel++;
                levelsGained++;
                stats.strength += 1;
                stats.intelligence += 1;
                stats.vitality += 1;
                stats.sense += 1;
                stats.available_points += 3;
            }
            else {
                break;
            }
        }
        stats.current_exp = String(currentExp);
        stats.level = currentLevel;
        stats.rank = this.calculateRank(currentLevel);
        return { stats, leveledUp: levelsGained > 0, levelsGained };
    }
    calculateRank(level) {
        let rank = enums_1.Rank.E;
        for (const threshold of RANK_THRESHOLDS) {
            if (level >= threshold.level) {
                rank = threshold.rank;
            }
        }
        return rank;
    }
};
exports.LevelUpService = LevelUpService;
exports.LevelUpService = LevelUpService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [exp_calculator_service_1.ExpCalculatorService])
], LevelUpService);
//# sourceMappingURL=level-up.service.js.map