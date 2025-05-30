import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { SeedService } from './seed.service';
import { Producer } from 'src/modules/producer/entities/producer.entity';
import { Farm } from 'src/modules/farm/entities/farm.entity';
import { Crop } from 'src/modules/crop/entities/crop.entity';
import { Harvest } from 'src/modules/harvest/entities/harvest.entity';
import { CropHarvest } from 'src/modules/crop/entities/crop-havest';

@Module({
  imports: [
    TypeOrmModule.forFeature([Producer, Farm, Crop, Harvest, CropHarvest]),
  ],
  providers: [SeedService],
  exports: [SeedService],
})
export class SeedModule {}
