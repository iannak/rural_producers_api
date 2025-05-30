import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Farm } from '../farm/entities/farm.entity';
import { CropHarvest } from '../crop/entities/crop-havest';

@Injectable()
export class DashboardService {
  private readonly logger = new Logger(DashboardService.name);

  constructor(
    @InjectRepository(Farm)
    private readonly farmRepository: Repository<Farm>,
    @InjectRepository(CropHarvest)
    private readonly cropHarvestRepository: Repository<CropHarvest>,
  ) {}

  async getDashboardData() {
    this.logger.log('Getting dashboard data');

    const [
      totalFarms,
      totalArea,
      stateDistribution,
      cropDistribution,
      landUseDistribution,
    ] = await Promise.all([
      this.getTotalFarms(),
      this.getTotalArea(),
      this.getStateDistribution(),
      this.getCropDistribution(),
      this.getLandUseDistribution(),
    ]);

    return {
      totalFarms,
      totalArea,
      stateDistribution,
      cropDistribution,
      landUseDistribution,
    };
  }

  private async getTotalFarms(): Promise<number> {
    return this.farmRepository.count();
  }

  private async getTotalArea(): Promise<number> {
    const result = await this.farmRepository
      .createQueryBuilder('farm')
      .select('SUM(farm.totalArea)', 'total')
      .getRawOne();

    return Number(result.total) || 0;
  }

  private async getStateDistribution() {
    const result = await this.farmRepository
      .createQueryBuilder('farm')
      .select('farm.state', 'state')
      .addSelect('COUNT(farm.id)', 'count')
      .addSelect('SUM(farm.totalArea)', 'area')
      .groupBy('farm.state')
      .getRawMany();

    return result.map((item) => ({
      state: item.state,
      count: Number(item.count),
      area: Number(item.area),
    }));
  }

  private async getCropDistribution() {
    const result = await this.cropHarvestRepository
      .createQueryBuilder('cropHarvest')
      .leftJoinAndSelect('cropHarvest.crop', 'crop')
      .leftJoinAndSelect('cropHarvest.harvest', 'harvest')
      .select('crop.name', 'cropName')
      .addSelect('harvest.name', 'harvestName')
      .addSelect('COUNT(cropHarvest.id)', 'count')
      .addSelect('SUM(cropHarvest.plantedArea)', 'area')
      .groupBy('crop.name')
      .addGroupBy('harvest.name')
      .getRawMany();

    return result.map((item) => ({
      cropName: item.cropName,
      harvestName: item.harvestName,
      count: Number(item.count),
      area: Number(item.area) || 0,
    }));
  }

  private async getLandUseDistribution() {
    const result = await this.farmRepository
      .createQueryBuilder('farm')
      .select('SUM(farm.arableArea)', 'arableArea')
      .addSelect('SUM(farm.vegetationArea)', 'vegetationArea')
      .addSelect(
        'SUM(farm.totalArea - farm.arableArea - farm.vegetationArea)',
        'otherArea',
      )
      .getRawOne();

    return {
      arableArea: Number(result.arableArea) || 0,
      vegetationArea: Number(result.vegetationArea) || 0,
      otherArea: Number(result.otherArea) || 0,
    };
  }
}
