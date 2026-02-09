import { Controller, Get, Post, Body, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiResponse } from '@nestjs/swagger';
import { ShadowsService } from './shadows.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { ExtractShadowDto } from './dto/extract-shadow.dto';

@ApiTags('Shadows')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('api/v1/shadows')
export class ShadowsController {
  constructor(private readonly shadowsService: ShadowsService) {}

  @Get()
  @ApiOperation({ summary: 'List all shadows (army)' })
  @ApiResponse({ status: 200, description: 'Shadow army' })
  findAll(@CurrentUser('id') userId: string) {
    return this.shadowsService.findAll(userId);
  }

  @Post()
  @ApiOperation({ summary: 'Extract shadow from completed A/S-rank quest' })
  @ApiResponse({ status: 201, description: 'Shadow extracted' })
  @ApiResponse({ status: 400, description: 'Invalid quest for extraction' })
  extract(
    @CurrentUser('id') userId: string,
    @Body() dto: ExtractShadowDto,
  ) {
    return this.shadowsService.extract(userId, dto);
  }
}
