import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateCropDto } from './dto/create-crop.dto';
import { UpdateCropDto } from './dto/update-crop.dto';
import { Crop } from './entities/crop.entity';
import { Harvest } from '../harvest/entities/harvest.entity';
import { CropHarvest } from './entities/crop-havest';
import { Farm } from '../farm/entities/farm.entity';
import { CreateHarvestDto } from '../harvest/dto/create-harvest.dto';
import { CreateCropHarvestDto } from './dto/create-crop-havest.dto';
import { PaginationQueryDto } from '../../shared/dto/pagination-query.dto';

@Injectable()
export class CropsService {
  constructor(
    @InjectRepository(Crop) private readonly cropRepository: Repository<Crop>,
    @InjectRepository(Harvest)
    private readonly harvestRepository: Repository<Harvest>,
    @InjectRepository(CropHarvest)
    private readonly cropHarvestRepository: Repository<CropHarvest>,
    @InjectRepository(Farm) private readonly farmRepository: Repository<Farm>,
  ) {}

  // Métodos para Crops
  async createCrop(createCropDto: CreateCropDto): Promise<Crop> {
    const existingCrop = await this.cropRepository.findOne({
      where: { name: createCropDto.name },
    });

    if (existingCrop) {
      throw new ConflictException('Já existe uma cultura com este nome');
    }

    const crop = this.cropRepository.create(createCropDto);
    return this.cropRepository.save(crop);
  }

  async findAllCrops(paginationQuery: PaginationQueryDto) {
    const { page = 1, limit = 10 } = paginationQuery;
    const [data, total] = await this.cropRepository.findAndCount({
      relations: ['cropHarvests'],
      order: { name: 'ASC' },
      skip: (page - 1) * limit,
      take: limit,
    });
    return { data, total, page, limit };
  }

  async findOneCrop(id: string): Promise<Crop> {
    const crop = await this.cropRepository.findOne({
      where: { id },
      relations: ['cropHarvests', 'cropHarvests.farm', 'cropHarvests.harvest'],
    });

    if (!crop) {
      throw new NotFoundException(`Cultura com ID ${id} não encontrada`);
    }

    return crop;
  }

  async updateCrop(id: string, updateCropDto: UpdateCropDto): Promise<Crop> {
    const crop = await this.findOneCrop(id);

    if (updateCropDto.name && updateCropDto.name !== crop.name) {
      const existingCrop = await this.cropRepository.findOne({
        where: { name: updateCropDto.name },
      });

      if (existingCrop) {
        throw new ConflictException('Já existe uma cultura com este nome');
      }
    }

    Object.assign(crop, updateCropDto);
    return this.cropRepository.save(crop);
  }

  async removeCrop(id: string): Promise<void> {
    const crop = await this.findOneCrop(id);
    await this.cropRepository.remove(crop);
  }

  // Métodos para Harvests
  async createHarvest(createHarvestDto: CreateHarvestDto): Promise<Harvest> {
    const existingHarvest = await this.harvestRepository.findOne({
      where: {
        name: createHarvestDto.name,
        year: createHarvestDto.year,
      },
    });

    if (existingHarvest) {
      throw new ConflictException('Já existe uma safra com este nome e ano');
    }

    const harvest = this.harvestRepository.create(createHarvestDto);
    return this.harvestRepository.save(harvest);
  }

  async findAllHarvests(): Promise<Harvest[]> {
    return this.harvestRepository.find({
      relations: ['cropHarvests'],
      order: { year: 'DESC', name: 'ASC' },
    });
  }

  async findOneHarvest(id: string): Promise<Harvest> {
    const harvest = await this.harvestRepository.findOne({
      where: { id },
      relations: ['cropHarvests', 'cropHarvests.farm', 'cropHarvests.crop'],
    });

    if (!harvest) {
      throw new NotFoundException(`Safra com ID ${id} não encontrada`);
    }

    return harvest;
  }

  async updateHarvest(
    id: string,
    updateHarvestDto: Partial<CreateHarvestDto>,
  ): Promise<Harvest> {
    const harvest = await this.findOneHarvest(id);

    if (
      (updateHarvestDto.name && updateHarvestDto.name !== harvest.name) ||
      (updateHarvestDto.year && updateHarvestDto.year !== harvest.year)
    ) {
      const existingHarvest = await this.harvestRepository.findOne({
        where: {
          name: updateHarvestDto.name || harvest.name,
          year: updateHarvestDto.year || harvest.year,
        },
      });

      if (existingHarvest && existingHarvest.id !== id) {
        throw new ConflictException('Já existe uma safra com este nome e ano');
      }
    }

    Object.assign(harvest, updateHarvestDto);
    return this.harvestRepository.save(harvest);
  }

  async removeHarvest(id: string): Promise<void> {
    const harvest = await this.findOneHarvest(id);
    await this.harvestRepository.remove(harvest);
  }

  // Métodos para CropHarvests
  async createCropHarvest(
    createCropHarvestDto: CreateCropHarvestDto,
  ): Promise<CropHarvest> {
    const { farmId, cropId, harvestId, plantedArea } = createCropHarvestDto;

    const farm = await this.farmRepository.findOne({ where: { id: farmId } });
    if (!farm) {
      throw new NotFoundException(`Fazenda com ID ${farmId} não encontrada`);
    }

    const crop = await this.cropRepository.findOne({ where: { id: cropId } });
    if (!crop) {
      throw new NotFoundException(`Cultura com ID ${cropId} não encontrada`);
    }

    const harvest = await this.harvestRepository.findOne({
      where: { id: harvestId },
    });
    if (!harvest) {
      throw new NotFoundException(`Safra com ID ${harvestId} não encontrada`);
    }

    const existingCropHarvest = await this.cropHarvestRepository.findOne({
      where: { farmId, cropId, harvestId },
    });

    if (existingCropHarvest) {
      throw new ConflictException(
        'Esta associação cultura-fazenda-safra já existe',
      );
    }

    if (plantedArea && plantedArea > farm.arableArea) {
      throw new ConflictException(
        'A área plantada não pode ser maior que a área agricultável da fazenda',
      );
    }

    const cropHarvest = this.cropHarvestRepository.create({
      farmId,
      cropId,
      harvestId,
      plantedArea,
    });

    return this.cropHarvestRepository.save(cropHarvest);
  }

  async findAllCropHarvests(): Promise<CropHarvest[]> {
    return this.cropHarvestRepository.find({
      relations: ['farm', 'farm.producer', 'crop', 'harvest'],
      order: {
        createdAt: 'DESC',
      },
    });
  }

  async findOneCropHarvest(id: string): Promise<CropHarvest> {
    const cropHarvest = await this.cropHarvestRepository.findOne({
      where: { id },
      relations: ['farm', 'farm.producer', 'crop', 'harvest'],
    });

    if (!cropHarvest) {
      throw new NotFoundException(
        `Associação cultura-fazenda-safra com ID ${id} não encontrada`,
      );
    }

    return cropHarvest;
  }

  async updateCropHarvest(
    id: string,
    updateData: Partial<CreateCropHarvestDto>,
  ): Promise<CropHarvest> {
    const cropHarvest = await this.findOneCropHarvest(id);

    if (updateData.plantedArea) {
      const farm = await this.farmRepository.findOne({
        where: { id: updateData.farmId || cropHarvest.farmId },
      });

      if (farm && updateData.plantedArea > farm.arableArea) {
        throw new ConflictException(
          'A área plantada não pode ser maior que a área agricultável da fazenda',
        );
      }
    }

    Object.assign(cropHarvest, updateData);
    return this.cropHarvestRepository.save(cropHarvest);
  }

  async removeCropHarvest(id: string): Promise<void> {
    const cropHarvest = await this.findOneCropHarvest(id);
    await this.cropHarvestRepository.remove(cropHarvest);
  }

  async findCropHarvestsByFarm(farmId: string): Promise<CropHarvest[]> {
    return this.cropHarvestRepository.find({
      where: { farmId },
      relations: ['crop', 'harvest'],
      order: { createdAt: 'DESC' },
    });
  }

  async findCropHarvestsByCrop(cropId: string): Promise<CropHarvest[]> {
    return this.cropHarvestRepository.find({
      where: { cropId },
      relations: ['farm', 'farm.producer', 'harvest'],
      order: { createdAt: 'DESC' },
    });
  }

  async findCropHarvestsByHarvest(harvestId: string): Promise<CropHarvest[]> {
    return this.cropHarvestRepository.find({
      where: { harvestId },
      relations: ['farm', 'farm.producer', 'crop'],
      order: { createdAt: 'DESC' },
    });
  }
}
