import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Quest } from '../quests/entities/quest.entity';
import { QuestStatus } from '../common/enums';

@Injectable()
export class PenaltyService {
  constructor(
    @InjectRepository(Quest)
    private readonly questRepo: Repository<Quest>,
  ) {}

  async hasActivePenalty(userId: string): Promise<boolean> {
    const count = await this.questRepo.count({
      where: {
        user_id: userId,
        is_penalty: true,
        status: QuestStatus.ACTIVE,
      },
    });
    return count > 0;
  }

  async getActivePenalty(userId: string): Promise<Quest | null> {
    return this.questRepo.findOne({
      where: {
        user_id: userId,
        is_penalty: true,
        status: QuestStatus.ACTIVE,
      },
    });
  }
}
