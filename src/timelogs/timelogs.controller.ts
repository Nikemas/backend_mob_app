import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  UseGuards,
  ParseUUIDPipe,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiResponse } from '@nestjs/swagger';
import { TimelogsService } from './timelogs.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { StartTimerDto } from './dto/start-timer.dto';
import { StopTimerDto } from './dto/stop-timer.dto';

@ApiTags('TimeLogs')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('api/v1/timelogs')
export class TimelogsController {
  constructor(private readonly timelogsService: TimelogsService) {}

  @Post('start')
  @ApiOperation({ summary: 'Start timer for a quest' })
  @ApiResponse({ status: 201, description: 'Timer started' })
  start(
    @CurrentUser('id') userId: string,
    @Body() dto: StartTimerDto,
  ) {
    return this.timelogsService.start(userId, dto);
  }

  @Post('stop')
  @ApiOperation({ summary: 'Stop timer and calculate duration + pomodoro bonus' })
  @ApiResponse({ status: 201, description: 'Timer stopped, bonus XP calculated' })
  stop(
    @CurrentUser('id') userId: string,
    @Body() dto: StopTimerDto,
  ) {
    return this.timelogsService.stop(userId, dto);
  }

  @Get('quest/:questId')
  @ApiOperation({ summary: 'List time logs for a quest' })
  @ApiResponse({ status: 200, description: 'Time logs for quest' })
  findByQuest(
    @CurrentUser('id') userId: string,
    @Param('questId', ParseUUIDPipe) questId: string,
  ) {
    return this.timelogsService.findByQuest(userId, questId);
  }
}
