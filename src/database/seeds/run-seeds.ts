import { NestFactory } from '@nestjs/core';
import { Logger } from '@nestjs/common';
import { AppModule } from '../../app.module';
import { SeedService } from './seed.service';

async function runSeeds() {
  const logger = new Logger('SeedRunner');

  try {
    logger.log('🌱 Creating NestJS application for seeding...');

    // Criar aplicação usando o AppModule principal
    const app = await NestFactory.createApplicationContext(AppModule);

    logger.log('📦 Getting SeedService...');
    const seedService = app.get(SeedService);

    logger.log('🚀 Running seeds...');
    await seedService.runAllSeeds();

    await app.close();
    logger.log('✅ Seeding completed successfully!');
    process.exit(0);
  } catch (error) {
    logger.error('❌ Error during seeding:', error);
    process.exit(1);
  }
}

runSeeds();
