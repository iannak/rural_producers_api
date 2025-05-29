import { Producer } from './producer.entity';

describe('Producer', () => {
  it('should be defined', () => {
    expect(new Producer()).toBeDefined();
  });

  it('should have id', () => {
    const producer = new Producer();
    producer.id = '1';
    expect(producer.id).toBe('1');
  });

  it('should have name', () => {
    const producer = new Producer();
    producer.name = 'João';
    expect(producer.name).toBe('João');
  });

  it('should have document', () => {
    const producer = new Producer();
    producer.document = '12345678901';
    expect(producer.document).toBe('12345678901');
  });

  it('should have farms', () => {
    const producer = new Producer();
    expect(producer.farms).toBeDefined();
  });

  it('should have created_at', () => {
    const producer = new Producer();
    expect(producer.created_at).toBeDefined();
  });

  it('should have updated_at', () => {
    const producer = new Producer();
    expect(producer.updated_at).toBeDefined();
  });
}); 