import { DataSource } from 'typeorm';
import { Producer } from '../../modules/producer/entities/producer.entity';
import { Farm } from '../../modules/farm/entities/farm.entity';
import { Harvest } from '../../modules/harvest/entities/harvest.entity';
import { Crop } from '../../modules/crop/entities/crop.entity';

export async function seed(dataSource: DataSource) {
  const producerRepository = dataSource.getRepository(Producer);
  const farmRepository = dataSource.getRepository(Farm);
  const harvestRepository = dataSource.getRepository(Harvest);
  const cropRepository = dataSource.getRepository(Crop);

  // Criar produtores
  const producer1 = await producerRepository.save({
    document: '12345678901',
    name: 'João Silva',
  });

  const producer2 = await producerRepository.save({
    document: '98765432109876',
    name: 'Maria Santos',
  });

  // Criar fazendas
  const farm1 = await farmRepository.save({
    name: 'Fazenda São João',
    city: 'São Paulo',
    state: 'SP',
    totalArea: 1000,
    arableArea: 600,
    vegetationArea: 400,
    producer: producer1,
  });

  const farm2 = await farmRepository.save({
    name: 'Fazenda Boa Vista',
    city: 'Rio de Janeiro',
    state: 'RJ',
    totalArea: 2000,
    arableArea: 1200,
    vegetationArea: 800,
    producer: producer2,
  });

  // Criar safras
  const harvest1 = await harvestRepository.save({
    year: '2021',
    farm: farm1,
  });

  const harvest2 = await harvestRepository.save({
    year: '2022',
    farm: farm1,
  });

  const harvest3 = await harvestRepository.save({
    year: '2021',
    farm: farm2,
  });

  // Criar culturas plantadas
  await cropRepository.save([
    {
      name: 'Soja',
      farm: farm1,
      harvest: harvest1,
    },
    {
      name: 'Milho',
      farm: farm1,
      harvest: harvest1,
    },
    {
      name: 'Café',
      farm: farm1,
      harvest: harvest2,
    },
    {
      name: 'Soja',
      farm: farm2,
      harvest: harvest3,
    },
  ]);
}
