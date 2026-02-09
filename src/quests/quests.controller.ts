import {
  Controller,
  Get,
  Post,
  Patch,
  Body,
  Param,
  Query,
  UseGuards,
  ParseUUIDPipe,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiResponse } from '@nestjs/swagger';
import { QuestsService } from './quests.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { CreateQuestDto, QuestFilterDto } from './dto';

@ApiTags('Quests')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('api/v1/quests')
export class QuestsController {
  constructor(private readonly questsService: QuestsService) {}

  @Get()
  @ApiOperation({ summary: 'List quests with filters' })
  @ApiResponse({ status: 200, description: 'List of quests' })
  findAll(
    @CurrentUser('id') userId: string,
    @Query() filter: QuestFilterDto,
  ) {
    return this.questsService.findAll(userId, filter);
  }

  @Post()
  @ApiOperation({ summary: 'Create a new quest' })
  @ApiResponse({ status: 201, description: 'Quest created' })
  @ApiResponse({ status: 403, description: 'Active penalty blocks creation' })
  create(
    @CurrentUser('id') userId: string,
    @Body() dto: CreateQuestDto,
  ) {
    return this.questsService.create(userId, dto);
  }

  @Patch(':id/complete')
  @ApiOperation({ summary: 'Complete a quest and earn XP' })
  @ApiResponse({ status: 200, description: 'Quest completed, XP gained' })
  complete(
    @CurrentUser('id') userId: string,
    @Param('id', ParseUUIDPipe) questId: string,
  ) {
    return this.questsService.complete(userId, questId);
  }

  @Patch(':id/fail')
  @ApiOperation({ summary: 'Mark quest as failed' })
  @ApiResponse({ status: 200, description: 'Quest failed' })
  fail(
    @CurrentUser('id') userId: string,
    @Param('id', ParseUUIDPipe) questId: string,
  ) {
    return this.questsService.fail(userId, questId);
  }
}
