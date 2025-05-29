import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Producer } from './entities/producer.entity';
import { CreateProducerDto } from './dto/create-producer.dto';
import { UpdateProducerDto } from './dto/update-producer.dto';

@Injectable()
export class ProducerService {
  constructor(
    @InjectRepository(Producer)
    private producerRepository: Repository<Producer>,
  ) {}

  async create(createProducerDto: CreateProducerDto): Promise<Producer> {
    const producer = this.producerRepository.create(createProducerDto);
    return this.producerRepository.save(producer);
  }

  async findAll(): Promise<Producer[]> {
    return this.producerRepository.find();
  }

  async findOne(id: string): Promise<Producer> {
    return this.producerRepository.findOneOrFail({ where: { id } });
  }

  async update(id: string, updateProducerDto: UpdateProducerDto): Promise<Producer> {
    await this.producerRepository.update(id, updateProducerDto);
    return this.findOne(id);
  }

  async remove(id: string): Promise<void> {
    await this.producerRepository.delete(id);
  }
}
