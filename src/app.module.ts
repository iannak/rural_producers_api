import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';

import { DashboardModule } from './modules/dashboard/dashboard.module';
import { ProducersModule } from './modules/producer/producer.module';
import { FarmsModule } from './modules/farm/farm.module';
import { CropsModule } from './modules/crop/crop.module';
import { Producer } from './modules/producer/entities/producer.entity';
import { Farm } from './modules/farm/entities/farm.entity';
import { Crop } from './modules/crop/entities/crop.entity';
import { Harvest } from './modules/harvest/entities/harvest.entity';
import { CropHarvest } from './modules/crop/entities/crop-havest';
import { SeedModule } from './database/seeds/seed.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        type: 'postgres',
        host: configService.get('DATABASE_HOST', 'localhost'),
        port: configService.get<number>('DATABASE_PORT', 5432),
        username: configService.get('DATABASE_USER', 'postgres'),
        password: configService.get('DATABASE_PASSWORD', 'postgres'),
        database: configService.get('DATABASE_NAME', 'rural_producers'),
        entities: [Producer, Farm, Crop, Harvest, CropHarvest],
        synchronize: configService.get('NODE_ENV') !== 'production',
        logging: configService.get('NODE_ENV') !== 'production',
      }),
    }),
    ProducersModule,
    FarmsModule,
    CropsModule,
    DashboardModule,
    SeedModule,
  ],
})
export class AppModule {}
