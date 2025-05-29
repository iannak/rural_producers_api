import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Crop } from './entities/crop.entity';
import { CropService } from './crop.service';
import { CropController } from './crop.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Crop])],
  controllers: [CropController],
  providers: [CropService],
  exports: [TypeOrmModule], // importante se outros módulos precisarem da entidade
})
export class CropModule {}

