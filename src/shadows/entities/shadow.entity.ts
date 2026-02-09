import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
} from 'typeorm';
import { User } from '../../player/entities/user.entity';
import { BuffType } from '../../common/enums';

@Entity('shadows')
export class Shadow {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'uuid' })
  user_id: string;

  @ManyToOne(() => User, (user) => user.shadows)
  @JoinColumn({ name: 'user_id' })
  user: User;

  @Column({ type: 'uuid', nullable: true })
  source_quest_id: string;

  @Column()
  shadow_name: string;

  @Column({ type: 'enum', enum: BuffType })
  buff_type: BuffType;

  @Column({ type: 'float', default: 0 })
  buff_value: number;

  @CreateDateColumn()
  extracted_at: Date;
}
