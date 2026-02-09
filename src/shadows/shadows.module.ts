import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ShadowsController } from './shadows.controller';
import { ShadowsService } from './shadows.service';
import { Shadow } from './entities/shadow.entity';
import { Quest } from '../quests/entities/quest.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Shadow, Quest])],
  controllers: [ShadowsController],
  providers: [ShadowsService],
  exports: [ShadowsService],
})
export class ShadowsModule {}
