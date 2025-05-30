import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import * as request from 'supertest';
import { SeedService } from '../../src/database/seeds/seed.service';
import { AppModule } from '../../src/app.module';

describe('Seeds (e2e)', () => {
  let app: INestApplication;
  let seedService: SeedService;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.setGlobalPrefix('api');

    seedService = moduleFixture.get<SeedService>(SeedService);

    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  describe('After running seeds', () => {
    beforeAll(async () => {
      await seedService.runAllSeeds();
    });

    it('should have created producers', async () => {
      const response = await request(app.getHttpServer())
        .get('/api/producers')
        .expect(200);

      expect(response.body).toHaveLength(10);
      expect(response.body[0]).toHaveProperty('name');
      expect(response.body[0]).toHaveProperty('documentNumber');
      expect(response.body[0]).toHaveProperty('documentType');
    });

    it('should have created farms', async () => {
      const response = await request(app.getHttpServer())
        .get('/api/farms')
        .expect(200);

      expect(response.body).toHaveLength(12);
      expect(response.body[0]).toHaveProperty('name');
      expect(response.body[0]).toHaveProperty('city');
      expect(response.body[0]).toHaveProperty('state');
      expect(response.body[0]).toHaveProperty('totalArea');
    });

    it('should have created crops', async () => {
      const response = await request(app.getHttpServer())
        .get('/api/crops')
        .expect(200);

      expect(response.body).toHaveLength(15);
      expect(response.body.some((crop) => crop.name === 'Soja')).toBe(true);
      expect(response.body.some((crop) => crop.name === 'Milho')).toBe(true);
      expect(response.body.some((crop) => crop.name === 'Café')).toBe(true);
    });

    it('should have created harvests', async () => {
      const response = await request(app.getHttpServer())
        .get('/api/crops/harvests')
        .expect(200);

      expect(response.body).toHaveLength(5);
      expect(response.body.some((harvest) => harvest.year === 2024)).toBe(true);
      expect(response.body.some((harvest) => harvest.year === 2023)).toBe(true);
    });

    it('should have created crop-harvest associations', async () => {
      const response = await request(app.getHttpServer())
        .get('/api/crops/crop-harvests')
        .expect(200);

      expect(response.body.length).toBeGreaterThan(0);
      expect(response.body[0]).toHaveProperty('farm');
      expect(response.body[0]).toHaveProperty('crop');
      expect(response.body[0]).toHaveProperty('harvest');
      expect(response.body[0]).toHaveProperty('plantedArea');
    });

    it('should have valid dashboard data', async () => {
      const response = await request(app.getHttpServer())
        .get('/api/dashboard')
        .expect(200);

      expect(response.body).toHaveProperty('totalFarms');
      expect(response.body).toHaveProperty('totalArea');
      expect(response.body).toHaveProperty('stateDistribution');
      expect(response.body).toHaveProperty('cropDistribution');
      expect(response.body).toHaveProperty('landUseDistribution');

      expect(response.body.totalFarms).toBe(12);
      expect(response.body.totalArea).toBeGreaterThan(0);
      expect(response.body.stateDistribution).toBeInstanceOf(Array);
      expect(response.body.cropDistribution).toBeInstanceOf(Array);
    });

    it('should have farms with valid area calculations', async () => {
      const response = await request(app.getHttpServer())
        .get('/api/farms')
        .expect(200);

      response.body.forEach((farm) => {
        expect(farm.arableArea + farm.vegetationArea).toBeLessThanOrEqual(
          farm.totalArea,
        );
        expect(farm.arableArea).toBeGreaterThanOrEqual(0);
        expect(farm.vegetationArea).toBeGreaterThanOrEqual(0);
        expect(farm.totalArea).toBeGreaterThan(0);
      });
    });

    it('should have producers with valid documents', async () => {
      const response = await request(app.getHttpServer())
        .get('/api/producers')
        .expect(200);

      response.body.forEach((producer) => {
        if (producer.documentType === 'CPF') {
          expect(producer.documentNumber).toHaveLength(11);
        } else if (producer.documentType === 'CNPJ') {
          expect(producer.documentNumber).toHaveLength(14);
        }
      });
    });
  });
});
