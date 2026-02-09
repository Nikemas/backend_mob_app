import { ExpCalculatorService } from './exp-calculator.service';
import { QuestDifficulty } from '../common/enums';

describe('ExpCalculatorService', () => {
  let service: ExpCalculatorService;

  beforeEach(() => {
    service = new ExpCalculatorService();
  });

  describe('getBaseXp', () => {
    it('should return 10 for E-rank', () => {
      expect(service.getBaseXp(QuestDifficulty.E)).toBe(10);
    });

    it('should return 25 for D-rank', () => {
      expect(service.getBaseXp(QuestDifficulty.D)).toBe(25);
    });

    it('should return 50 for C-rank', () => {
      expect(service.getBaseXp(QuestDifficulty.C)).toBe(50);
    });

    it('should return 100 for B-rank', () => {
      expect(service.getBaseXp(QuestDifficulty.B)).toBe(100);
    });

    it('should return 250 for A-rank', () => {
      expect(service.getBaseXp(QuestDifficulty.A)).toBe(250);
    });

    it('should return 500 for S-rank', () => {
      expect(service.getBaseXp(QuestDifficulty.S)).toBe(500);
    });
  });

  describe('getXpRequiredForLevel', () => {
    it('should return 100 for level 1 (100 * 1^2.5)', () => {
      expect(service.getXpRequiredForLevel(1)).toBe(100);
    });

    it('should return 565 for level 2 (100 * 2^2.5)', () => {
      expect(service.getXpRequiredForLevel(2)).toBe(565);
    });

    it('should return 1558 for level 3', () => {
      expect(service.getXpRequiredForLevel(3)).toBe(Math.floor(100 * Math.pow(3, 2.5)));
    });

    it('should return 3200 for level 4', () => {
      expect(service.getXpRequiredForLevel(4)).toBe(Math.floor(100 * Math.pow(4, 2.5)));
    });

    it('should scale exponentially for level 10', () => {
      const expected = Math.floor(100 * Math.pow(10, 2.5));
      expect(service.getXpRequiredForLevel(10)).toBe(expected);
    });
  });

  describe('getProgressPercent', () => {
    it('should return 0 for 0 exp', () => {
      expect(service.getProgressPercent(0, 1)).toBe(0);
    });

    it('should return 50 when halfway', () => {
      const required = service.getXpRequiredForLevel(1); // 100
      expect(service.getProgressPercent(50, 1)).toBe(50);
    });

    it('should cap at 100', () => {
      expect(service.getProgressPercent(999999, 1)).toBe(100);
    });
  });
});
