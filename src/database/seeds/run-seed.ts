import { DataSource } from 'typeorm';
import 'dotenv/config';
import { seed } from './seed';
import { Producer } from '../../modules/producer/entities/producer.entity';
import { Farm } from '../../modules/farm/entities/farm.entity';
import { Harvest } from '../../modules/harvest/entities/harvest.entity';
import { Crop } from '../../modules/crop/entities/crop.entity';

async function runSeed() {
  const dataSource = new DataSource({
    type: 'postgres',
    host: process.env.DATABASE_HOST || 'localhost',
    port: parseInt(process.env.DATABASE_PORT, 10),
    username: process.env.DATABASE_USER,
    password: process.env.DATABASE_PASSWORD,
    database: process.env.DATABASE_NAME,
    entities: [Producer, Farm, Harvest, Crop],
    synchronize: true,
  });
  console.log(dataSource);
  try {
    await dataSource.initialize();
    await seed(dataSource);
    console.log('Seed completed successfully');
  } catch (error) {
    console.error('Error during seed:', error);
  } finally {
    await dataSource.destroy();
  }
}

runSeed();
