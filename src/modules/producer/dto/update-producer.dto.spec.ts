import { validate } from 'class-validator';
import { UpdateProducerDto } from './update-producer.dto';

describe('UpdateProducerDto', () => {
  it('should be defined', () => {
    expect(new UpdateProducerDto()).toBeDefined();
  });

  it('should validate name', async () => {
    const dto = new UpdateProducerDto();
    dto.name = '';
    const errors = await validate(dto);
    expect(errors.length).toBeGreaterThan(0);
  });

  it('should validate document', async () => {
    const dto = new UpdateProducerDto();
    dto.document = '123';
    const errors = await validate(dto);
    expect(errors.length).toBeGreaterThan(0);
  });

  it('should validate valid CPF', async () => {
    const dto = new UpdateProducerDto();
    dto.name = 'João';
    dto.document = '12345678901';
    const errors = await validate(dto);
    expect(errors.length).toBe(0);
  });

  it('should validate valid CNPJ', async () => {
    const dto = new UpdateProducerDto();
    dto.name = 'João';
    dto.document = '12345678901234';
    const errors = await validate(dto);
    expect(errors.length).toBe(0);
  });

  it('should allow partial updates', async () => {
    const dto = new UpdateProducerDto();
    dto.name = 'João';
    const errors = await validate(dto);
    expect(errors.length).toBe(0);
  });
}); 