import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import * as request from 'supertest';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProducerModule } from './producer.module';
import { Producer } from './entities/producer.entity';

describe('Producer Integration Tests', () => {
  let app: INestApplication;
  let createdProducerId: string;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [
        TypeOrmModule.forRoot({
          type: 'postgres',
          host: 'localhost',
          port: 5432,
          username: 'postgres',
          password: 'postgres',
          database: 'rural_db_test',
          entities: [Producer],
          synchronize: true,
        }),
        ProducerModule,
      ],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('should create a producer', () => {
    return request(app.getHttpServer())
      .post('/producer')
      .send({
        name: 'Test Producer',
        document: '12345678901',
      })
      .expect(201)
      .expect((res) => {
        expect(res.body).toHaveProperty('id');
        expect(res.body.name).toBe('Test Producer');
        expect(res.body.document).toBe('12345678901');
        expect(res.body).toHaveProperty('created_at');
        expect(res.body).toHaveProperty('updated_at');
        createdProducerId = res.body.id;
      });
  });

  it('should get all producers', async () => {
    // First create a producer
    await request(app.getHttpServer())
      .post('/producer')
      .send({
        name: 'Test Producer 2',
        document: '98765432100',
      });

    // Then get all producers
    return request(app.getHttpServer())
      .get('/producer')
      .expect(200)
      .expect((res) => {
        expect(Array.isArray(res.body)).toBe(true);
        expect(res.body.length).toBeGreaterThan(0);
        expect(res.body[0]).toHaveProperty('id');
        expect(res.body[0]).toHaveProperty('name');
        expect(res.body[0]).toHaveProperty('document');
        expect(res.body[0]).toHaveProperty('created_at');
        expect(res.body[0]).toHaveProperty('updated_at');
      });
  });

  it('should get one producer', () => {
    return request(app.getHttpServer())
      .get(`/producer/${createdProducerId}`)
      .expect(200)
      .expect((res) => {
        expect(res.body).toHaveProperty('id', createdProducerId);
        expect(res.body.name).toBe('Test Producer');
        expect(res.body.document).toBe('12345678901');
        expect(res.body).toHaveProperty('created_at');
        expect(res.body).toHaveProperty('updated_at');
      });
  });

  it('should update a producer', () => {
    return request(app.getHttpServer())
      .patch(`/producer/${createdProducerId}`)
      .send({
        name: 'Updated Producer',
      })
      .expect(200)
      .expect((res) => {
        expect(res.body).toHaveProperty('id', createdProducerId);
        expect(res.body.name).toBe('Updated Producer');
        expect(res.body.document).toBe('12345678901');
        expect(res.body).toHaveProperty('created_at');
        expect(res.body).toHaveProperty('updated_at');
      });
  });

  it('should delete a producer', () => {
    return request(app.getHttpServer())
      .delete(`/producer/${createdProducerId}`)
      .expect(200);
  });

  it('should validate CPF format', () => {
    return request(app.getHttpServer())
      .post('/producer')
      .send({
        name: 'Invalid Producer',
        document: '123', // Invalid CPF
      })
      .expect(400);
  });

  it('should validate CNPJ format', () => {
    return request(app.getHttpServer())
      .post('/producer')
      .send({
        name: 'Invalid Producer',
        document: '1234567890123', // Invalid CNPJ
      })
      .expect(400);
  });

  it('should validate unique document', async () => {
    // First create a producer
    await request(app.getHttpServer())
      .post('/producer')
      .send({
        name: 'Test Producer 3',
        document: '11122233344',
      });

    // Then try to create another producer with the same document
    return request(app.getHttpServer())
      .post('/producer')
      .send({
        name: 'Test Producer 4',
        document: '11122233344',
      })
      .expect(400);
  });
}); 