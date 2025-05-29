import { Test, TestingModule } from '@nestjs/testing';
import { ProducerService } from './producer.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Producer } from './entities/producer.entity';
import { Repository } from 'typeorm';

describe('ProducerService', () => {
  let service: ProducerService;
  let repo: Repository<Producer>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ProducerService,
        {
          provide: getRepositoryToken(Producer),
          useClass: Repository,
        },
      ],
    }).compile();

    service = module.get<ProducerService>(ProducerService);
    repo = module.get<Repository<Producer>>(getRepositoryToken(Producer));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should create a producer', async () => {
    const producer = { id: '1', name: 'João', document: '12345678901' } as Producer;
    jest.spyOn(repo, 'create').mockReturnValue(producer);
    jest.spyOn(repo, 'save').mockResolvedValue(producer);

    const result = await service.create({ name: 'João', document: '12345678901' });
    expect(result).toEqual(producer);
  });

  it('should find all producers', async () => {
    const producers = [
      { id: '1', name: 'João', document: '12345678901' },
      { id: '2', name: 'Maria', document: '98765432100' },
    ] as Producer[];

    jest.spyOn(repo, 'find').mockResolvedValue(producers);
    const result = await service.findAll();
    expect(result).toEqual(producers);
  });

  it('should find one producer', async () => {
    const producer = { id: '1', name: 'João', document: '12345678901' } as Producer;
    jest.spyOn(repo, 'findOneOrFail').mockResolvedValue(producer);

    const result = await service.findOne('1');
    expect(result).toEqual(producer);
  });

  it('should update a producer', async () => {
    const producer = { id: '1', name: 'João Silva', document: '12345678901' } as Producer;
    jest.spyOn(repo, 'update').mockResolvedValue(undefined);
    jest.spyOn(repo, 'findOneOrFail').mockResolvedValue(producer);

    const result = await service.update('1', { name: 'João Silva' });
    expect(result).toEqual(producer);
  });

  it('should remove a producer', async () => {
    jest.spyOn(repo, 'delete').mockResolvedValue(undefined);
    await expect(service.remove('1')).resolves.not.toThrow();
  });
}); 