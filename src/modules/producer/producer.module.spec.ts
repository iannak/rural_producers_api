import { Test, TestingModule } from '@nestjs/testing';
import { ProducerModule } from './producer.module';
import { ProducerController } from './producer.controller';
import { ProducerService } from './producer.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Producer } from './entities/producer.entity';

describe('ProducerModule', () => {
  let module: TestingModule;

  beforeEach(async () => {
    module = await Test.createTestingModule({
      imports: [
        TypeOrmModule.forRoot({
          type: 'postgres',
          host: 'localhost',
          port: 5432,
          username: 'postgres',
          password: 'postgres',
          database: 'rural_db',
          entities: [Producer],
          synchronize: true,
        }),
        ProducerModule,
      ],
    }).compile();
  });

  it('should be defined', () => {
    expect(module).toBeDefined();
  });

  it('should have ProducerController', () => {
    const controller = module.get<ProducerController>(ProducerController);
    expect(controller).toBeDefined();
  });

  it('should have ProducerService', () => {
    const service = module.get<ProducerService>(ProducerService);
    expect(service).toBeDefined();
  });
}); 