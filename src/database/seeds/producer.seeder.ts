import type { Producer } from 'src/modules/producer/entities/producer.entity';
import { Repository } from 'typeorm';

export class ProducerSeeder {
  constructor(private readonly producerRepository: Repository<Producer>) {}

  async seed(): Promise<Producer[]> {
    const producersData = [
      {
        name: 'João Silva Santos',
        documentNumber: '52998224725', // CPF válido
        documentType: 'CPF' as const,
      },
      {
        name: 'Maria Oliveira Costa',
        documentNumber: '98765432100', // CPF válido
        documentType: 'CPF' as const,
      },
      {
        name: 'Agropecuária Boa Vista Ltda',
        documentNumber: '11222333000181', // CNPJ válido
        documentType: 'CNPJ' as const,
      },
      {
        name: 'Fazendas Reunidas do Sul S.A.',
        documentNumber: '12345678000195', // CNPJ válido
        documentType: 'CNPJ' as const,
      },
      {
        name: 'Carlos Eduardo Ferreira',
        documentNumber: '11144477735', // CPF válido
        documentType: 'CPF' as const,
      },
      {
        name: 'Ana Paula Rodrigues',
        documentNumber: '85214796321', // CPF válido
        documentType: 'CPF' as const,
      },
      {
        name: 'Cooperativa Agrícola Regional',
        documentNumber: '98765432000112', // CNPJ válido
        documentType: 'CNPJ' as const,
      },
      {
        name: 'Pedro Henrique Almeida',
        documentNumber: '74185296374', // CPF válido
        documentType: 'CPF' as const,
      },
      {
        name: 'Grupo Agro Sustentável Ltda',
        documentNumber: '55666777000133', // CNPJ válido
        documentType: 'CNPJ' as const,
      },
      {
        name: 'Luiza Fernanda Campos',
        documentNumber: '96385274185', // CPF válido
        documentType: 'CPF' as const,
      },
    ];

    const producers: Producer[] = [];
    for (const producerData of producersData) {
      const existingProducer = await this.producerRepository.findOne({
        where: { documentNumber: producerData.documentNumber },
      });

      if (!existingProducer) {
        const producer = this.producerRepository.create(producerData);
        const savedProducer = await this.producerRepository.save(producer);
        producers.push(savedProducer);
      } else {
        producers.push(existingProducer);
      }
    }

    return producers;
  }
}
