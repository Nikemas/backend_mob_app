"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ExpCalculatorService = void 0;
const common_1 = require("@nestjs/common");
const enums_1 = require("../common/enums");
let ExpCalculatorService = class ExpCalculatorService {
    baseXpTable = {
        [enums_1.QuestDifficulty.E]: 10,
        [enums_1.QuestDifficulty.D]: 25,
        [enums_1.QuestDifficulty.C]: 50,
        [enums_1.QuestDifficulty.B]: 100,
        [enums_1.QuestDifficulty.A]: 250,
        [enums_1.QuestDifficulty.S]: 500,
    };
    getBaseXp(difficulty) {
        return this.baseXpTable[difficulty] ?? 10;
    }
    getXpRequiredForLevel(level) {
        return Math.floor(100 * Math.pow(level, 2.5));
    }
    getProgressPercent(currentExp, level) {
        const required = this.getXpRequiredForLevel(level);
        if (required === 0)
            return 100;
        return Math.min(100, Math.floor((currentExp / required) * 100));
    }
};
exports.ExpCalculatorService = ExpCalculatorService;
exports.ExpCalculatorService = ExpCalculatorService = __decorate([
    (0, common_1.Injectable)()
], ExpCalculatorService);
//# sourceMappingURL=exp-calculator.service.js.map