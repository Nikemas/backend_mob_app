import { Controller, Get, Put, Body, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiResponse } from '@nestjs/swagger';
import { PlayerService } from './player.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { DistributePointsDto } from './dto/distribute-points.dto';

@ApiTags('Player')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('api/v1/player')
export class PlayerController {
  constructor(private readonly playerService: PlayerService) {}

  @Get('me')
  @ApiOperation({ summary: 'Get current player profile with stats and progress' })
  @ApiResponse({ status: 200, description: 'Player profile' })
  getProfile(@CurrentUser('id') userId: string) {
    return this.playerService.getProfile(userId);
  }

  @Put('stats')
  @ApiOperation({ summary: 'Distribute available stat points' })
  @ApiResponse({ status: 200, description: 'Stats updated' })
  @ApiResponse({ status: 400, description: 'Not enough points' })
  distributePoints(
    @CurrentUser('id') userId: string,
    @Body() dto: DistributePointsDto,
  ) {
    return this.playerService.distributePoints(userId, dto);
  }
}
