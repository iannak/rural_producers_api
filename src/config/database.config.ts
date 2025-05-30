import { CropHarvest } from '@/modules/crop/entities/crop-havest';
import { Crop } from '@/modules/crop/entities/crop.entity';
import { Farm } from '@/modules/farm/entities/farm.entity';
import { Harvest } from '@/modules/harvest/entities/harvest.entity';
import { Producer } from '@/modules/producer/entities/producer.entity';
import type { TypeOrmModuleOptions } from '@nestjs/typeorm';

export const databaseConfig: TypeOrmModuleOptions = {
  type: 'postgres',
  host: process.env.DATABASE_HOST || 'localhost',
  port: Number.parseInt(process.env.DATABASE_PORT) || 5432,
  username: process.env.DATABASE_USER || 'postgres',
  password: process.env.DATABASE_PASSWORD || 'postgres',
  database: process.env.DATABASE_NAME || 'rural_db',
  entities: [Producer, Farm, Crop, Harvest, CropHarvest],
  synchronize: process.env.NODE_ENV !== 'production',
  logging: process.env.NODE_ENV === 'development' ? ['error', 'warn'] : false,
  retryAttempts: 10,
  retryDelay: 3000,
  autoLoadEntities: true,
  connectTimeoutMS: 60000,
  maxQueryExecutionTime: 60000,
  ssl:
    process.env.NODE_ENV === 'production'
      ? { rejectUnauthorized: false }
      : false,
  extra: {
    max: 20,
    min: 5,
    acquire: 30000,
    idle: 10000,
    evict: 1000,
    createTimeoutMillis: 30000,
    destroyTimeoutMillis: 5000,
    idleTimeoutMillis: 30000,
    reapIntervalMillis: 1000,
    createRetryIntervalMillis: 200,
  },
};
