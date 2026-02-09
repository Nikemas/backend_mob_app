import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
  OneToMany,
} from 'typeorm';
import { User } from '../../player/entities/user.entity';
import { TimeLog } from '../../timelogs/entities/time-log.entity';
import {
  QuestType,
  QuestStatus,
  QuestDifficulty,
  StatType,
} from '../../common/enums';

@Entity('quests')
export class Quest {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'uuid' })
  user_id: string;

  @ManyToOne(() => User, (user) => user.quests)
  @JoinColumn({ name: 'user_id' })
  user: User;

  @Column()
  title: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({ type: 'enum', enum: QuestType, default: QuestType.CUSTOM })
  type: QuestType;

  @Column({ type: 'enum', enum: StatType, nullable: true })
  stat_reward: StatType;

  @Column({ type: 'int' })
  exp_reward: number;

  @Column({ type: 'enum', enum: QuestDifficulty, default: QuestDifficulty.E })
  difficulty: QuestDifficulty;

  @Column({ type: 'timestamp', nullable: true })
  deadline: Date;

  @Column({ type: 'enum', enum: QuestStatus, default: QuestStatus.ACTIVE })
  status: QuestStatus;

  @Column({ type: 'timestamp', nullable: true })
  completed_at: Date;

  @Column({ default: false })
  is_penalty: boolean;

  @CreateDateColumn()
  created_at: Date;

  @OneToMany(() => TimeLog, (log) => log.quest)
  time_logs: TimeLog[];
}
