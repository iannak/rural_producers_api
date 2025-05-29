import { Test, TestingModule } from '@nestjs/testing';
import { DashboardService } from './dashboard.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Farm } from '../farm/entities/farm.entity';
import { Crop } from '../crop/entities/crop.entity';
import { Repository } from 'typeorm';

describe('DashboardService', () => {
  let service: DashboardService;
  let farmRepo: Repository<Farm>;
  let cropRepo: Repository<Crop>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        DashboardService,
        {
          provide: getRepositoryToken(Farm),
          useClass: Repository,
        },
        {
          provide: getRepositoryToken(Crop),
          useClass: Repository,
        },
      ],
    }).compile();

    service = module.get<DashboardService>(DashboardService);
    farmRepo = module.get<Repository<Farm>>(getRepositoryToken(Farm));
    cropRepo = module.get<Repository<Crop>>(getRepositoryToken(Crop));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should get total farms', async () => {
    jest.spyOn(farmRepo, 'count').mockResolvedValue(5);
    const result = await service.getTotalFarms();
    expect(result).toBe(5);
  });

  it('should get total hectares', async () => {
    const mockResult = { total: 5000 };
    jest.spyOn(farmRepo, 'createQueryBuilder').mockReturnValue({
      select: jest.fn().mockReturnThis(),
      getRawOne: jest.fn().mockResolvedValue(mockResult),
    } as any);

    const result = await service.getTotalHectares();
    expect(result).toBe(5000);
  });

  it('should get farms by state', async () => {
    const mockResult = [
      { state: 'SP', count: 3 },
      { state: 'RJ', count: 2 },
    ];
    jest.spyOn(farmRepo, 'createQueryBuilder').mockReturnValue({
      select: jest.fn().mockReturnThis(),
      addSelect: jest.fn().mockReturnThis(),
      groupBy: jest.fn().mockReturnThis(),
      getRawMany: jest.fn().mockResolvedValue(mockResult),
    } as any);

    const result = await service.getFarmsByState();
    expect(result).toEqual(mockResult);
  });

  it('should get crops by type', async () => {
    const mockResult = [
      { name: 'Soja', count: 10 },
      { name: 'Milho', count: 5 },
    ];
    jest.spyOn(cropRepo, 'createQueryBuilder').mockReturnValue({
      select: jest.fn().mockReturnThis(),
      addSelect: jest.fn().mockReturnThis(),
      groupBy: jest.fn().mockReturnThis(),
      getRawMany: jest.fn().mockResolvedValue(mockResult),
    } as any);

    const result = await service.getCropsByType();
    expect(result).toEqual(mockResult);
  });

  it('should get land use', async () => {
    const mockResult = {
      arableArea: 3000,
      vegetationArea: 2000,
    };
    jest.spyOn(farmRepo, 'createQueryBuilder').mockReturnValue({
      select: jest.fn().mockReturnThis(),
      addSelect: jest.fn().mockReturnThis(),
      getRawOne: jest.fn().mockResolvedValue(mockResult),
    } as any);

    const result = await service.getLandUse();
    expect(result).toEqual(mockResult);
  });
}); 