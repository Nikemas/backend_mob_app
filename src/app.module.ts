import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ScheduleModule } from '@nestjs/schedule';
import { AuthModule } from './auth/auth.module';
import { PlayerModule } from './player/player.module';
import { QuestsModule } from './quests/quests.module';
import { ShadowsModule } from './shadows/shadows.module';
import { TimelogsModule } from './timelogs/timelogs.module';
import { GameLogicModule } from './game-logic/game-logic.module';
import { SchedulerModule } from './scheduler/scheduler.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),

    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => {
        const databaseUrl = config.get('DATABASE_URL');
        if (databaseUrl) {
          return {
            type: 'postgres',
            url: databaseUrl,
            autoLoadEntities: true,
            synchronize: true,
            ssl: { rejectUnauthorized: false },
          };
        }
        return {
          type: 'postgres',
          host: config.get('DB_HOST', 'localhost'),
          port: config.get<number>('DB_PORT', 5432),
          username: config.get('DB_USERNAME', 'admin'),
          password: config.get('DB_PASSWORD', 'system_password'),
          database: config.get('DB_NAME', 'the_system_db'),
          autoLoadEntities: true,
          synchronize: true,
        };
      },
    }),

    ScheduleModule.forRoot(),

    AuthModule,
    PlayerModule,
    QuestsModule,
    ShadowsModule,
    TimelogsModule,
    GameLogicModule,
    SchedulerModule,
  ],
})
export class AppModule {}
