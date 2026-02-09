import { LevelUpService } from './level-up.service';
import { ExpCalculatorService } from './exp-calculator.service';
import { PlayerStats } from '../player/entities/player-stats.entity';
import { Rank } from '../common/enums';

function createMockStats(overrides: Partial<PlayerStats> = {}): PlayerStats {
  const stats = new PlayerStats();
  stats.id = 'test-id';
  stats.user_id = 'user-id';
  stats.level = 1;
  stats.current_exp = '0';
  stats.rank = Rank.E;
  stats.strength = 10;
  stats.intelligence = 10;
  stats.vitality = 10;
  stats.sense = 10;
  stats.available_points = 0;
  Object.assign(stats, overrides);
  return stats;
}

describe('LevelUpService', () => {
  let service: LevelUpService;
  let expCalc: ExpCalculatorService;

  beforeEach(() => {
    expCalc = new ExpCalculatorService();
    service = new LevelUpService(expCalc);
  });

  it('should add exp without leveling up', () => {
    const stats = createMockStats();
    const { stats: updated, leveledUp, levelsGained } =
      service.processExpGain(stats, 50);

    expect(leveledUp).toBe(false);
    expect(levelsGained).toBe(0);
    expect(Number(updated.current_exp)).toBe(50);
    expect(updated.level).toBe(1);
  });

  it('should level up from 1 to 2 at 100 XP', () => {
    const stats = createMockStats();
    const { stats: updated, leveledUp, levelsGained } =
      service.processExpGain(stats, 100);

    expect(leveledUp).toBe(true);
    expect(levelsGained).toBe(1);
    expect(updated.level).toBe(2);
    expect(Number(updated.current_exp)).toBe(0);
    // Auto +1 all stats
    expect(updated.strength).toBe(11);
    expect(updated.intelligence).toBe(11);
    expect(updated.vitality).toBe(11);
    expect(updated.sense).toBe(11);
    expect(updated.available_points).toBe(3);
  });

  it('should handle multi-level-up with excess XP', () => {
    const stats = createMockStats();
    // Level 1 requires 100, level 2 requires 565 → total 665 for lvl 3
    const { stats: updated, levelsGained } =
      service.processExpGain(stats, 700);

    expect(levelsGained).toBe(2);
    expect(updated.level).toBe(3);
    expect(Number(updated.current_exp)).toBe(700 - 100 - 565);
    expect(updated.available_points).toBe(6); // 3 per level * 2
  });

  it('should update rank at level 10 to D', () => {
    const stats = createMockStats({ level: 9, current_exp: '0' });
    // Need to reach level 10
    const required = expCalc.getXpRequiredForLevel(9);
    const { stats: updated } = service.processExpGain(stats, required);

    expect(updated.level).toBe(10);
    expect(updated.rank).toBe(Rank.D);
  });

  it('should keep rank E below level 10', () => {
    const stats = createMockStats({ level: 5 });
    const { stats: updated } = service.processExpGain(stats, 1);

    expect(updated.rank).toBe(Rank.E);
  });
});
