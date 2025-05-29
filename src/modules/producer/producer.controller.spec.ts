import { Test, TestingModule } from '@nestjs/testing';
import { ProducerController } from './producer.controller';
import { ProducerService } from './producer.service';
import { Producer } from './entities/producer.entity';

describe('ProducerController', () => {
  let controller: ProducerController;
  let service: ProducerService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ProducerController],
      providers: [
        {
          provide: ProducerService,
          useValue: {
            create: jest.fn(),
            findAll: jest.fn(),
            findOne: jest.fn(),
            update: jest.fn(),
            remove: jest.fn(),
          },
        },
      ],
    }).compile();

    controller = module.get<ProducerController>(ProducerController);
    service = module.get<ProducerService>(ProducerService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should create a producer', async () => {
    const producer = { id: '1', name: 'João', document: '12345678901' } as Producer;
    jest.spyOn(service, 'create').mockResolvedValue(producer);

    const result = await controller.create({ name: 'João', document: '12345678901' });
    expect(result).toEqual(producer);
  });

  it('should find all producers', async () => {
    const producers = [
      { id: '1', name: 'João', document: '12345678901' },
      { id: '2', name: 'Maria', document: '98765432100' },
    ] as Producer[];

    jest.spyOn(service, 'findAll').mockResolvedValue(producers);
    const result = await controller.findAll();
    expect(result).toEqual(producers);
  });

  it('should find one producer', async () => {
    const producer = { id: '1', name: 'João', document: '12345678901' } as Producer;
    jest.spyOn(service, 'findOne').mockResolvedValue(producer);

    const result = await controller.findOne('1');
    expect(result).toEqual(producer);
  });

  it('should update a producer', async () => {
    const producer = { id: '1', name: 'João Silva', document: '12345678901' } as Producer;
    jest.spyOn(service, 'update').mockResolvedValue(producer);

    const result = await controller.update('1', { name: 'João Silva' });
    expect(result).toEqual(producer);
  });

  it('should remove a producer', async () => {
    jest.spyOn(service, 'remove').mockResolvedValue(undefined);
    await expect(controller.remove('1')).resolves.not.toThrow();
  });
}); 