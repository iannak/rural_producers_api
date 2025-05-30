import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { Crop } from './entities/crop.entity';
import { Harvest } from '../harvest/entities/harvest.entity';
import { CropHarvest } from './entities/crop-havest';
import { Farm } from '../farm/entities/farm.entity';
import { FarmsModule } from '../farm/farm.module';
import { CropsController } from './crop.controller';
import { CropsService } from './crop.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([Crop, Harvest, CropHarvest, Farm]),
    FarmsModule,
  ],
  controllers: [CropsController],
  providers: [CropsService],
  exports: [CropsService],
})
export class CropsModule {}
