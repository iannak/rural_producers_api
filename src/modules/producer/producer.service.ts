import {
  Injectable,
  NotFoundException,
  Logger,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Producer } from './entities/producer.entity';
import { CreateProducerDto } from './dto/create-producer.dto';
import { UpdateProducerDto } from './dto/update-producer.dto';
import { CpfCnpjValidator } from 'src/common/cpf-cnpj-validator';
import { PaginationQueryDto } from '../../shared/dto/pagination-query.dto';

@Injectable()
export class ProducersService {
  private readonly logger = new Logger(ProducersService.name);
  private readonly cpfCnpjValidator = new CpfCnpjValidator();

  constructor(
    @InjectRepository(Producer)
    private readonly producerRepository: Repository<Producer>,
  ) {}

  async create(createProducerDto: CreateProducerDto): Promise<Producer> {
    this.logger.log(
      `Creating producer with document: ${createProducerDto.documentNumber}`,
    );

    if (!this.cpfCnpjValidator.validate(createProducerDto.documentNumber)) {
      throw new BadRequestException('CPF ou CNPJ inválido');
    }

    const cleanDocument = createProducerDto.documentNumber.replace(
      /[^\d]/g,
      '',
    );

    const existingProducer = await this.producerRepository.findOne({
      where: { documentNumber: cleanDocument },
    });

    if (existingProducer) {
      throw new BadRequestException('Já existe um produtor com este documento');
    }

    const producer = this.producerRepository.create({
      ...createProducerDto,
      documentNumber: cleanDocument,
    });

    return this.producerRepository.save(producer);
  }

  async findAll(paginationQuery: PaginationQueryDto) {
    this.logger.log('Finding all producers');
    const { page = 1, limit = 10 } = paginationQuery;
    const [data, total] = await this.producerRepository.findAndCount({
      where: { isActive: true },
      relations: ['farms'],
      skip: (page - 1) * limit,
      take: limit,
    });
    return { data, total, page, limit };
  }

  async findOne(id: string): Promise<Producer> {
    this.logger.log(`Finding producer with id: ${id}`);
    const producer = await this.producerRepository.findOne({
      where: { id, isActive: true },
      relations: ['farms'],
    });

    if (!producer) {
      throw new NotFoundException(`Produtor com ID ${id} não encontrado`);
    }

    return producer;
  }

  async update(
    id: string,
    updateProducerDto: UpdateProducerDto,
  ): Promise<Producer> {
    this.logger.log(`Updating producer with id: ${id}`);
    const producer = await this.findOne(id);

    if (updateProducerDto.documentNumber) {
      if (!this.cpfCnpjValidator.validate(updateProducerDto.documentNumber)) {
        throw new BadRequestException('CPF ou CNPJ inválido');
      }

      const cleanDocument = updateProducerDto.documentNumber.replace(
        /[^\d]/g,
        '',
      );

      const existingProducer = await this.producerRepository.findOne({
        where: { documentNumber: cleanDocument },
      });

      if (existingProducer && existingProducer.id !== id) {
        throw new BadRequestException(
          'Já existe um produtor com este documento',
        );
      }

      updateProducerDto.documentNumber = cleanDocument;
    }

    Object.assign(producer, updateProducerDto);
    return this.producerRepository.save(producer);
  }

  async remove(id: string): Promise<void> {
    this.logger.log(`Removing producer with id: ${id}`);
    const producer = await this.findOne(id);

    producer.isActive = false;
    await this.producerRepository.save(producer);
  }
}
