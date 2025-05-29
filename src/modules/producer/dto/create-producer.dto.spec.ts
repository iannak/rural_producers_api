import { validate } from 'class-validator';
import { CreateProducerDto } from './create-producer.dto';

describe('CreateProducerDto', () => {
  it('should be defined', () => {
    expect(new CreateProducerDto()).toBeDefined();
  });

  it('should validate required fields', async () => {
    const dto = new CreateProducerDto();
    const errors = await validate(dto);
    expect(errors.length).toBeGreaterThan(0);
  });

  it('should validate name', async () => {
    const dto = new CreateProducerDto();
    dto.name = '';
    const errors = await validate(dto);
    expect(errors.length).toBeGreaterThan(0);
  });

  it('should validate document', async () => {
    const dto = new CreateProducerDto();
    dto.document = '123';
    const errors = await validate(dto);
    expect(errors.length).toBeGreaterThan(0);
  });

  it('should validate valid CPF', async () => {
    const dto = new CreateProducerDto();
    dto.name = 'João';
    dto.document = '12345678901';
    const errors = await validate(dto);
    expect(errors.length).toBe(0);
  });

  it('should validate valid CNPJ', async () => {
    const dto = new CreateProducerDto();
    dto.name = 'João';
    dto.document = '12345678901234';
    const errors = await validate(dto);
    expect(errors.length).toBe(0);
  });
}); 