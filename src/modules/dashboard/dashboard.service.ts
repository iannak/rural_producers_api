import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Farm } from '../farm/entities/farm.entity';
import { Crop } from '../crop/entities/crop.entity';

@Injectable()
export class DashboardService {
  constructor(
    @InjectRepository(Farm)
    private farmRepository: Repository<Farm>,
    @InjectRepository(Crop)
    private cropRepository: Repository<Crop>,
  ) {}

  async getTotalFarms(): Promise<number> {
    return this.farmRepository.count();
  }

  async getTotalHectares(): Promise<number> {
    const result = await this.farmRepository
      .createQueryBuilder('farm')
      .select('SUM(farm.totalArea)', 'total')
      .getRawOne();
    return result?.total || 0;
  }

  async getFarmsByState(): Promise<{ state: string; count: number }[]> {
    return this.farmRepository
      .createQueryBuilder('farm')
      .select('farm.state', 'state')
      .addSelect('COUNT(*)', 'count')
      .groupBy('farm.state')
      .getRawMany();
  }

  async getCropsByType(): Promise<{ name: string; count: number }[]> {
    return this.cropRepository
      .createQueryBuilder('crop')
      .select('crop.name', 'name')
      .addSelect('COUNT(*)', 'count')
      .groupBy('crop.name')
      .getRawMany();
  }

  async getLandUse(): Promise<{
    arableArea: number;
    vegetationArea: number;
  }> {
    const result = await this.farmRepository
      .createQueryBuilder('farm')
      .select('SUM(farm.arableArea)', 'arableArea')
      .addSelect('SUM(farm.vegetationArea)', 'vegetationArea')
      .getRawOne();

    return {
      arableArea: result?.arableArea || 0,
      vegetationArea: result?.vegetationArea || 0,
    };
  }
} 