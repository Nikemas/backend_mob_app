import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Shadow } from './entities/shadow.entity';
import { Quest } from '../quests/entities/quest.entity';
import { ExtractShadowDto } from './dto/extract-shadow.dto';
import { QuestStatus, QuestDifficulty } from '../common/enums';

@Injectable()
export class ShadowsService {
  constructor(
    @InjectRepository(Shadow)
    private readonly shadowRepo: Repository<Shadow>,
    @InjectRepository(Quest)
    private readonly questRepo: Repository<Quest>,
  ) {}

  async findAll(userId: string) {
    return this.shadowRepo.find({
      where: { user_id: userId },
      order: { extracted_at: 'DESC' },
    });
  }

  async extract(userId: string, dto: ExtractShadowDto) {
    const quest = await this.questRepo.findOne({
      where: { id: dto.source_quest_id, user_id: userId },
    });
    if (!quest) throw new NotFoundException('Quest not found');
    if (quest.status !== QuestStatus.COMPLETED) {
      throw new BadRequestException('Quest must be completed to extract shadow');
    }
    if (
      quest.difficulty !== QuestDifficulty.S &&
      quest.difficulty !== QuestDifficulty.A
    ) {
      throw new BadRequestException(
        'Shadows can only be extracted from A-rank or S-rank quests',
      );
    }

    const existing = await this.shadowRepo.findOne({
      where: { source_quest_id: dto.source_quest_id },
    });
    if (existing) {
      throw new BadRequestException('Shadow already extracted from this quest');
    }

    const shadow = this.shadowRepo.create({
      user_id: userId,
      source_quest_id: dto.source_quest_id,
      shadow_name: dto.shadow_name,
      buff_type: dto.buff_type,
      buff_value: dto.buff_value,
    });

    return this.shadowRepo.save(shadow);
  }
}
