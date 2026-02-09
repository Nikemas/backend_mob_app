import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Quest } from '../../quests/entities/quest.entity';

@Entity('time_logs')
export class TimeLog {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'uuid' })
  quest_id: string;

  @ManyToOne(() => Quest, (quest) => quest.time_logs)
  @JoinColumn({ name: 'quest_id' })
  quest: Quest;

  @Column({ type: 'timestamp' })
  start_time: Date;

  @Column({ type: 'timestamp', nullable: true })
  end_time: Date;

  @Column({ type: 'int', default: 0 })
  duration_seconds: number;
}
