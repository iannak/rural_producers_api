import { Injectable } from '@nestjs/common';
import { CreateHarvestDto } from './dto/create-harvest.dto';
import { UpdateHarvestDto } from './dto/update-harvest.dto';
import { Repository } from 'typeorm';
import { Harvest } from './entities/harvest.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { PaginationQueryDto } from '../../shared/dto/pagination-query.dto';

@Injectable()
export class HarvestService {
  constructor(
    @InjectRepository(Harvest)
    private harvestRepository: Repository<Harvest>,
  ) {}
  create(createHarvestDto: CreateHarvestDto) {
    return `This action adds a new harvest with data: ${JSON.stringify(createHarvestDto)}`;
  }

  findAll(paginationQuery: PaginationQueryDto) {
    const { page = 1, limit = 10 } = paginationQuery;
    return this.harvestRepository.findAndCount({
      skip: (page - 1) * limit,
      take: limit,
    }).then(([data, total]) => ({ data, total, page, limit }));
  }

  findOne(id: number) {
    return `This action returns a #${id} harvest`;
  }

  update(id: number, updateHarvestDto: UpdateHarvestDto) {
    return `This action updates a #${id} harvest with data: ${JSON.stringify(updateHarvestDto)}`;
  }

  remove(id: number) {
    return this.harvestRepository.delete(id);
  }
}
