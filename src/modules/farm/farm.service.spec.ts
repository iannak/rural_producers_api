import { Test, TestingModule } from '@nestjs/testing';
import { FarmService } from './farm.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Farm } from './entities/farm.entity';
import { Repository } from 'typeorm';
import { BadRequestException } from '@nestjs/common';

describe('FarmService', () => {
  let service: FarmService;
  let repo: Repository<Farm>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        FarmService,
        {
          provide: getRepositoryToken(Farm),
          useClass: Repository,
        },
      ],
    }).compile();

    service = module.get<FarmService>(FarmService);
    repo = module.get<Repository<Farm>>(getRepositoryToken(Farm));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should create a farm with valid areas', async () => {
    const farm = {
      id: '1',
      name: 'Test Farm',
      city: 'Test City',
      state: 'TS',
      totalArea: 1000,
      arableArea: 600,
      vegetationArea: 400,
      producer: {
        id: 'producer-uuid',
        name: 'Test Producer',
        document: '12345678901',
        farms: [],
        created_at: new Date(),
        updated_at: new Date(),
      },
      crops: [],
    } as Farm;

    jest.spyOn(repo, 'create').mockReturnValue(farm);
    jest.spyOn(repo, 'save').mockResolvedValue(farm);
    const result = await service.create({
      name: 'Test Farm',
      city: 'Test City',
      state: 'TS',
      totalArea: 1000,
      arableArea: 600,
      vegetationArea: 400,
      producerId: 'producer-uuid',
    });

    expect(result).toEqual(farm);
  });

  it('should throw error when areas exceed total area', async () => {
    const createFarmDto = {
      name: 'Invalid Farm',
      city: 'Test City',
      state: 'TS',
      totalArea: 1000,
      arableArea: 600,
      vegetationArea: 500, // This would make total > 1000
      producerId: 'producer-uuid',
    };

    await expect(service.create(createFarmDto)).rejects.toThrow(
      BadRequestException,
    );
  });

  it('should find all farms', async () => {
    const farms = [
      {
        id: '1',
        name: 'Farm 1',
        city: 'City 1',
        state: 'TS',
        totalArea: 1000,
        arableArea: 600,
        vegetationArea: 400,
      },
      {
        id: '2',
        name: 'Farm 2',
        city: 'City 2',
        state: 'TS',
        totalArea: 2000,
        arableArea: 1200,
        vegetationArea: 800,
      },
    ] as Farm[];

    jest.spyOn(repo, 'find').mockResolvedValue(farms);
    const result = await service.findAll();
    expect(result).toEqual(farms);
  });
});
