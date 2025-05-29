import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { Producer } from '../modules/producer/entities/producer.entity';
import { Farm } from '../modules/farm/entities/farm.entity';
import { Harvest } from '../modules/harvest/entities/harvest.entity';
import { Crop } from '../modules/crop/entities/crop.entity';
import 'dotenv/config';

export const typeOrmConfig: TypeOrmModuleOptions = {
  type: 'postgres',
  host: process.env.DATABASE_HOST,
  port: parseInt(process.env.DATABASE_PORT, 10),
  username: process.env.DATABASE_USER,
  password: process.env.DATABASE_PASSWORD,
  database: process.env.DATABASE_NAME,
  entities: [Producer, Farm, Harvest, Crop],
  synchronize: true, // Set to false in production
};

console.log(typeOrmConfig);
