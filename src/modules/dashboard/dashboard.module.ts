import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DashboardController } from './dashboard.controller';
import { DashboardService } from './dashboard.service';
import { Farm } from '../farm/entities/farm.entity';
import { CropHarvest } from '../crop/entities/crop-havest';

@Module({
  imports: [TypeOrmModule.forFeature([Farm, CropHarvest])],
  controllers: [DashboardController],
  providers: [DashboardService],
})
export class DashboardModule {}
