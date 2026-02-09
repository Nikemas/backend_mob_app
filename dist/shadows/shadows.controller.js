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
exports.ShadowsController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const shadows_service_1 = require("./shadows.service");
const jwt_auth_guard_1 = require("../auth/guards/jwt-auth.guard");
const current_user_decorator_1 = require("../common/decorators/current-user.decorator");
const extract_shadow_dto_1 = require("./dto/extract-shadow.dto");
let ShadowsController = class ShadowsController {
    shadowsService;
    constructor(shadowsService) {
        this.shadowsService = shadowsService;
    }
    findAll(userId) {
        return this.shadowsService.findAll(userId);
    }
    extract(userId, dto) {
        return this.shadowsService.extract(userId, dto);
    }
};
exports.ShadowsController = ShadowsController;
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'List all shadows (army)' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Shadow army' }),
    __param(0, (0, current_user_decorator_1.CurrentUser)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], ShadowsController.prototype, "findAll", null);
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({ summary: 'Extract shadow from completed A/S-rank quest' }),
    (0, swagger_1.ApiResponse)({ status: 201, description: 'Shadow extracted' }),
    (0, swagger_1.ApiResponse)({ status: 400, description: 'Invalid quest for extraction' }),
    __param(0, (0, current_user_decorator_1.CurrentUser)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, extract_shadow_dto_1.ExtractShadowDto]),
    __metadata("design:returntype", void 0)
], ShadowsController.prototype, "extract", null);
exports.ShadowsController = ShadowsController = __decorate([
    (0, swagger_1.ApiTags)('Shadows'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, common_1.Controller)('api/v1/shadows'),
    __metadata("design:paramtypes", [shadows_service_1.ShadowsService])
], ShadowsController);
//# sourceMappingURL=shadows.controller.js.map