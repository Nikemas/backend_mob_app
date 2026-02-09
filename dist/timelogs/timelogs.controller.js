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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TimelogsController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const timelogs_service_1 = require("./timelogs.service");
const jwt_auth_guard_1 = require("../auth/guards/jwt-auth.guard");
const current_user_decorator_1 = require("../common/decorators/current-user.decorator");
const start_timer_dto_1 = require("./dto/start-timer.dto");
const stop_timer_dto_1 = require("./dto/stop-timer.dto");
let TimelogsController = class TimelogsController {
    timelogsService;
    constructor(timelogsService) {
        this.timelogsService = timelogsService;
    }
    start(userId, dto) {
        return this.timelogsService.start(userId, dto);
    }
    stop(userId, dto) {
        return this.timelogsService.stop(userId, dto);
    }
    findByQuest(userId, questId) {
        return this.timelogsService.findByQuest(userId, questId);
    }
};
exports.TimelogsController = TimelogsController;
__decorate([
    (0, common_1.Post)('start'),
    (0, swagger_1.ApiOperation)({ summary: 'Start timer for a quest' }),
    (0, swagger_1.ApiResponse)({ status: 201, description: 'Timer started' }),
    __param(0, (0, current_user_decorator_1.CurrentUser)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, start_timer_dto_1.StartTimerDto]),
    __metadata("design:returntype", void 0)
], TimelogsController.prototype, "start", null);
__decorate([
    (0, common_1.Post)('stop'),
    (0, swagger_1.ApiOperation)({ summary: 'Stop timer and calculate duration + pomodoro bonus' }),
    (0, swagger_1.ApiResponse)({ status: 201, description: 'Timer stopped, bonus XP calculated' }),
    __param(0, (0, current_user_decorator_1.CurrentUser)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, stop_timer_dto_1.StopTimerDto]),
    __metadata("design:returntype", void 0)
], TimelogsController.prototype, "stop", null);
__decorate([
    (0, common_1.Get)('quest/:questId'),
    (0, swagger_1.ApiOperation)({ summary: 'List time logs for a quest' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Time logs for quest' }),
    __param(0, (0, current_user_decorator_1.CurrentUser)('id')),
    __param(1, (0, common_1.Param)('questId', common_1.ParseUUIDPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", void 0)
], TimelogsController.prototype, "findByQuest", null);
exports.TimelogsController = TimelogsController = __decorate([
    (0, swagger_1.ApiTags)('TimeLogs'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, common_1.Controller)('api/v1/timelogs'),
    __metadata("design:paramtypes", [timelogs_service_1.TimelogsService])
], TimelogsController);
//# sourceMappingURL=timelogs.controller.js.map