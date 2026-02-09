import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  OneToOne,
  OneToMany,
} from 'typeorm';
import { PlayerStats } from './player-stats.entity';
import { Quest } from '../../quests/entities/quest.entity';
import { Shadow } from '../../shadows/entities/shadow.entity';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  email: string;

  @Column()
  password_hash: string;

  @Column()
  nickname: string;

  @Column({ nullable: true })
  avatar_url: string;

  @Column({ default: 'UTC' })
  timezone: string;

  @CreateDateColumn()
  created_at: Date;

  @Column({ type: 'timestamp', nullable: true })
  last_login: Date;

  @Column({ nullable: true })
  refresh_token: string;

  @OneToOne(() => PlayerStats, (stats) => stats.user, { cascade: true })
  stats: PlayerStats;

  @OneToMany(() => Quest, (quest) => quest.user)
  quests: Quest[];

  @OneToMany(() => Shadow, (shadow) => shadow.user)
  shadows: Shadow[];
}
