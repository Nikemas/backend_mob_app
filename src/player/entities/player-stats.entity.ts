import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToOne,
  JoinColumn,
} from 'typeorm';
import { Rank } from '../../common/enums';
import { User } from './user.entity';

@Entity('player_stats')
export class PlayerStats {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'uuid' })
  user_id: string;

  @OneToOne(() => User, (user) => user.stats)
  @JoinColumn({ name: 'user_id' })
  user: User;

  @Column({ default: 1 })
  level: number;

  @Column({ type: 'bigint', default: 0 })
  current_exp: string;

  @Column({ type: 'enum', enum: Rank, default: Rank.E })
  rank: Rank;

  @Column({ default: 10 })
  strength: number;

  @Column({ default: 10 })
  intelligence: number;

  @Column({ default: 10 })
  vitality: number;

  @Column({ default: 10 })
  sense: number;

  @Column({ default: 0 })
  available_points: number;
}
