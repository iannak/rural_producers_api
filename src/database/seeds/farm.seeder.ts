import type { Farm } from 'src/modules/farm/entities/farm.entity';
import type { Producer } from 'src/modules/producer/entities/producer.entity';
import { Repository } from 'typeorm';

export class FarmSeeder {
  constructor(private readonly farmRepository: Repository<Farm>) {}

  async seed(producers: Producer[]): Promise<Farm[]> {
    const farmsData = [
      {
        name: 'Fazenda Boa Esperança',
        city: 'Ribeirão Preto',
        state: 'SP',
        totalArea: 500.0,
        arableArea: 350.0,
        vegetationArea: 150.0,
        producerId: producers[0].id,
      },
      {
        name: 'Sítio Santa Maria',
        city: 'Uberlândia',
        state: 'MG',
        totalArea: 250.0,
        arableArea: 180.0,
        vegetationArea: 70.0,
        producerId: producers[1].id,
      },
      {
        name: 'Fazenda Três Irmãos',
        city: 'Campo Grande',
        state: 'MS',
        totalArea: 1200.0,
        arableArea: 900.0,
        vegetationArea: 300.0,
        producerId: producers[2].id,
      },
      {
        name: 'Estância do Vale',
        city: 'Goiânia',
        state: 'GO',
        totalArea: 800.0,
        arableArea: 600.0,
        vegetationArea: 200.0,
        producerId: producers[2].id, // Mesmo produtor, múltiplas fazendas
      },
      {
        name: 'Fazenda Sol Nascente',
        city: 'Cuiabá',
        state: 'MT',
        totalArea: 2000.0,
        arableArea: 1500.0,
        vegetationArea: 500.0,
        producerId: producers[3].id,
      },
      {
        name: 'Chácara Bela Vista',
        city: 'Londrina',
        state: 'PR',
        totalArea: 150.0,
        arableArea: 100.0,
        vegetationArea: 50.0,
        producerId: producers[4].id,
      },
      {
        name: 'Fazenda Água Limpa',
        city: 'Barreiras',
        state: 'BA',
        totalArea: 1500.0,
        arableArea: 1200.0,
        vegetationArea: 300.0,
        producerId: producers[5].id,
      },
      {
        name: 'Cooperativa Central',
        city: 'Dourados',
        state: 'MS',
        totalArea: 3000.0,
        arableArea: 2500.0,
        vegetationArea: 500.0,
        producerId: producers[6].id,
      },
      {
        name: 'Fazenda Verde Vida',
        city: 'Palmas',
        state: 'TO',
        totalArea: 600.0,
        arableArea: 450.0,
        vegetationArea: 150.0,
        producerId: producers[7].id,
      },
      {
        name: 'Sítio Recanto Feliz',
        city: 'Cascavel',
        state: 'PR',
        totalArea: 300.0,
        arableArea: 220.0,
        vegetationArea: 80.0,
        producerId: producers[8].id,
      },
      {
        name: 'Fazenda Horizonte',
        city: 'Rio Verde',
        state: 'GO',
        totalArea: 1000.0,
        arableArea: 750.0,
        vegetationArea: 250.0,
        producerId: producers[8].id, // Mesmo produtor, múltiplas fazendas
      },
      {
        name: 'Chácara Primavera',
        city: 'Piracicaba',
        state: 'SP',
        totalArea: 80.0,
        arableArea: 60.0,
        vegetationArea: 20.0,
        producerId: producers[9].id,
      },
    ];

    const farms: Farm[] = [];
    for (const farmData of farmsData) {
      const existingFarm = await this.farmRepository.findOne({
        where: { name: farmData.name, producerId: farmData.producerId },
      });

      if (!existingFarm) {
        const farm = this.farmRepository.create(farmData);
        const savedFarm = await this.farmRepository.save(farm);
        farms.push(savedFarm);
      } else {
        farms.push(existingFarm);
      }
    }

    return farms;
  }
}
