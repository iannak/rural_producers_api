import {
  Injectable,
  NotFoundException,
  Logger,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Farm } from './entities/farm.entity';
import { CreateFarmDto } from './dto/create-farm.dto';
import { UpdateFarmDto } from './dto/update-farm.dto';
import { ProducersService } from '../producer/producer.service';
import { PaginationQueryDto } from '../../shared/dto/pagination-query.dto';

@Injectable()
export class FarmsService {
  private readonly logger = new Logger(FarmsService.name);

  constructor(
    @InjectRepository(Farm)
    private readonly farmRepository: Repository<Farm>,
    private readonly producersService: ProducersService,
  ) {}

  async create(createFarmDto: CreateFarmDto): Promise<Farm> {
    this.logger.log(`Creating farm: ${createFarmDto.name}`);

    // Verificar se o produtor existe
    await this.producersService.findOne(createFarmDto.producerId);

    // Validar áreas
    this.validateAreas(
      createFarmDto.totalArea,
      createFarmDto.arableArea,
      createFarmDto.vegetationArea,
    );

    const farm = this.farmRepository.create(createFarmDto);
    return this.farmRepository.save(farm);
  }

  async findAll(paginationQuery: PaginationQueryDto) {
    this.logger.log('Finding all farms');
    const { page = 1, limit = 10 } = paginationQuery;
    const [data, total] = await this.farmRepository.findAndCount({
      relations: [
        'producer',
        'cropHarvests',
        'cropHarvests.crop',
        'cropHarvests.harvest',
      ],
      skip: (page - 1) * limit,
      take: limit,
    });
    return { data, total, page, limit };
  }

  async findOne(id: string): Promise<Farm> {
    this.logger.log(`Finding farm with id: ${id}`);
    const farm = await this.farmRepository.findOne({
      where: { id },
      relations: [
        'producer',
        'cropHarvests',
        'cropHarvests.crop',
        'cropHarvests.harvest',
      ],
    });

    if (!farm) {
      throw new NotFoundException(`Fazenda com ID ${id} não encontrada`);
    }

    return farm;
  }

  async update(id: string, updateFarmDto: UpdateFarmDto): Promise<Farm> {
    this.logger.log(`Updating farm with id: ${id}`);
    const farm = await this.findOne(id);

    // Se o produtor foi alterado, verificar se existe
    if (updateFarmDto.producerId) {
      await this.producersService.findOne(updateFarmDto.producerId);
    }

    // Se alguma área foi alterada, validar
    if (
      updateFarmDto.totalArea !== undefined ||
      updateFarmDto.arableArea !== undefined ||
      updateFarmDto.vegetationArea !== undefined
    ) {
      const totalArea = updateFarmDto.totalArea ?? farm.totalArea;
      const arableArea = updateFarmDto.arableArea ?? farm.arableArea;
      const vegetationArea =
        updateFarmDto.vegetationArea ?? farm.vegetationArea;

      this.validateAreas(totalArea, arableArea, vegetationArea);
    }

    Object.assign(farm, updateFarmDto);
    return this.farmRepository.save(farm);
  }

  async remove(id: string): Promise<void> {
    this.logger.log(`Removing farm with id: ${id}`);
    const farm = await this.findOne(id);
    await this.farmRepository.remove(farm);
  }

  private validateAreas(
    totalArea: number,
    arableArea: number,
    vegetationArea: number,
  ): void {
    if (arableArea + vegetationArea > totalArea) {
      throw new BadRequestException(
        'A soma das áreas agricultável e de vegetação não pode ser maior que a área total',
      );
    }
  }
}
