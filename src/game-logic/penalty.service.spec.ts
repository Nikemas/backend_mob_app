import { PenaltyService } from './penalty.service';
import { Repository } from 'typeorm';
import { Quest } from '../quests/entities/quest.entity';
import { QuestStatus } from '../common/enums';

describe('PenaltyService', () => {
  let service: PenaltyService;
  let questRepo: jest.Mocked<Repository<Quest>>;

  beforeEach(() => {
    questRepo = {
      count: jest.fn(),
      findOne: jest.fn(),
    } as any;
    service = new PenaltyService(questRepo);
  });

  describe('hasActivePenalty', () => {
    it('should return true when penalty quest exists', async () => {
      questRepo.count.mockResolvedValue(1);

      const result = await service.hasActivePenalty('user-1');

      expect(result).toBe(true);
      expect(questRepo.count).toHaveBeenCalledWith({
        where: {
          user_id: 'user-1',
          is_penalty: true,
          status: QuestStatus.ACTIVE,
        },
      });
    });

    it('should return false when no penalty quest', async () => {
      questRepo.count.mockResolvedValue(0);

      const result = await service.hasActivePenalty('user-1');
      expect(result).toBe(false);
    });
  });

  describe('getActivePenalty', () => {
    it('should return penalty quest if exists', async () => {
      const mockQuest = { id: 'q1', is_penalty: true } as Quest;
      questRepo.findOne.mockResolvedValue(mockQuest);

      const result = await service.getActivePenalty('user-1');
      expect(result).toEqual(mockQuest);
    });

    it('should return null if no penalty', async () => {
      questRepo.findOne.mockResolvedValue(null);

      const result = await service.getActivePenalty('user-1');
      expect(result).toBeNull();
    });
  });
});
