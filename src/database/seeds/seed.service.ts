import { CropHarvest } from '@/modules/crop/entities/crop-havest';
import { Crop } from '@/modules/crop/entities/crop.entity';
import { Farm } from '@/modules/farm/entities/farm.entity';
import { Harvest } from '@/modules/harvest/entities/harvest.entity';
import { Producer } from '@/modules/producer/entities/producer.entity';
import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import type { Repository } from 'typeorm';

@Injectable()
export class SeedService {
  private readonly logger = new Logger(SeedService.name);

  constructor(
    @InjectRepository(Producer)
    private readonly producerRepository: Repository<Producer>,
    @InjectRepository(Farm)
    private readonly farmRepository: Repository<Farm>,
    @InjectRepository(Crop)
    private readonly cropRepository: Repository<Crop>,
    @InjectRepository(Harvest)
    private readonly harvestRepository: Repository<Harvest>,
    @InjectRepository(CropHarvest)
    private readonly cropHarvestRepository: Repository<CropHarvest>,
  ) {}

  async runAllSeeds(): Promise<void> {
    this.logger.log('🌱 Iniciando seeds...');

    try {
      // Verificar se já existem dados
      const producerCount = await this.producerRepository.count();
      if (producerCount > 0) {
        this.logger.log('⚠️  Seeds já foram executados. Pulando...');
        return;
      }

      await this.seedCrops();
      await this.seedHarvests();
      await this.seedProducers();
      await this.seedFarms();
      await this.seedCropHarvests();

      this.logger.log('✅ Seeds executados com sucesso!');
    } catch (error) {
      this.logger.error('❌ Erro ao executar seeds:', error);
      throw error;
    }
  }

  private async seedCrops(): Promise<void> {
    this.logger.log('🌾 Criando culturas...');

    const crops = [
      { name: 'Soja' },
      { name: 'Milho' },
      { name: 'Café' },
      { name: 'Cana-de-açúcar' },
      { name: 'Algodão' },
      { name: 'Arroz' },
      { name: 'Feijão' },
      { name: 'Trigo' },
      { name: 'Sorgo' },
      { name: 'Girassol' },
      { name: 'Amendoim' },
      { name: 'Mandioca' },
      { name: 'Banana' },
      { name: 'Laranja' },
      { name: 'Uva' },
    ];

    for (const cropData of crops) {
      const crop = this.cropRepository.create(cropData);
      await this.cropRepository.save(crop);
    }

    this.logger.log(`✅ ${crops.length} culturas criadas`);
  }

  private async seedHarvests(): Promise<void> {
    this.logger.log('📅 Criando safras...');

    const harvests = [
      { name: 'Safra 2020', year: 2020 },
      { name: 'Safra 2021', year: 2021 },
      { name: 'Safra 2022', year: 2022 },
      { name: 'Safra 2023', year: 2023 },
      { name: 'Safra 2024', year: 2024 },
    ];

    for (const harvestData of harvests) {
      const harvest = this.harvestRepository.create(harvestData);
      await this.harvestRepository.save(harvest);
    }

    this.logger.log(`✅ ${harvests.length} safras criadas`);
  }

  private async seedProducers(): Promise<void> {
    this.logger.log('👨‍🌾 Criando produtores...');

    const producers = [
      {
        name: 'João Silva Santos',
        documentNumber: '52998224725',
        documentType: 'CPF' as const,
      },
      {
        name: 'Maria Oliveira Costa',
        documentNumber: '85214796332',
        documentType: 'CPF' as const,
      },
      {
        name: 'Carlos Eduardo Ferreira',
        documentNumber: '74125896314',
        documentType: 'CPF' as const,
      },
      {
        name: 'Ana Paula Rodrigues',
        documentNumber: '96385274185',
        documentType: 'CPF' as const,
      },
      {
        name: 'José Roberto Lima',
        documentNumber: '15975348625',
        documentType: 'CPF' as const,
      },
      {
        name: 'Agropecuária Boa Vista Ltda',
        documentNumber: '11222333000181',
        documentType: 'CNPJ' as const,
      },
      {
        name: 'Fazendas Reunidas do Sul S.A.',
        documentNumber: '98765432000112',
        documentType: 'CNPJ' as const,
      },
      {
        name: 'Cooperativa Agrícola Regional',
        documentNumber: '45678912000134',
        documentType: 'CNPJ' as const,
      },
      {
        name: 'Granja Esperança Ltda',
        documentNumber: '78912345000156',
        documentType: 'CNPJ' as const,
      },
      {
        name: 'Agronegócio Futuro S.A.',
        documentNumber: '32165498000178',
        documentType: 'CNPJ' as const,
      },
    ];

    for (const producerData of producers) {
      const producer = this.producerRepository.create(producerData);
      await this.producerRepository.save(producer);
    }

    this.logger.log(`✅ ${producers.length} produtores criados`);
  }

  private async seedFarms(): Promise<void> {
    this.logger.log('🏡 Criando fazendas...');

    const producers = await this.producerRepository.find();

    const farms = [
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
        totalArea: 180.5,
        arableArea: 120.0,
        vegetationArea: 60.5,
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
        name: 'Chácara Primavera',
        city: 'Campinas',
        state: 'SP',
        totalArea: 85.5,
        arableArea: 60.0,
        vegetationArea: 25.5,
        producerId: producers[3].id,
      },
      {
        name: 'Estância do Vale',
        city: 'Goiânia',
        state: 'GO',
        totalArea: 800.0,
        arableArea: 600.0,
        vegetationArea: 200.0,
        producerId: producers[4].id,
      },
      {
        name: 'Fazenda Sol Nascente',
        city: 'Cuiabá',
        state: 'MT',
        totalArea: 2000.0,
        arableArea: 1600.0,
        vegetationArea: 400.0,
        producerId: producers[5].id,
      },
      {
        name: 'Cooperativa Central',
        city: 'Dourados',
        state: 'MS',
        totalArea: 1500.0,
        arableArea: 1200.0,
        vegetationArea: 300.0,
        producerId: producers[6].id,
      },
      {
        name: 'Fazenda Horizonte',
        city: 'Rio Verde',
        state: 'GO',
        totalArea: 1000.0,
        arableArea: 750.0,
        vegetationArea: 250.0,
        producerId: producers[7].id,
      },
      {
        name: 'Chácara Bela Vista',
        city: 'Londrina',
        state: 'PR',
        totalArea: 150.0,
        arableArea: 100.0,
        vegetationArea: 50.0,
        producerId: producers[8].id,
      },
      {
        name: 'Fazenda Água Limpa',
        city: 'Barreiras',
        state: 'BA',
        totalArea: 1500.0,
        arableArea: 1100.0,
        vegetationArea: 400.0,
        producerId: producers[9].id,
      },
      {
        name: 'Sítio Recanto Feliz',
        city: 'Cascavel',
        state: 'PR',
        totalArea: 300.0,
        arableArea: 220.0,
        vegetationArea: 80.0,
        producerId: producers[0].id,
      },
      {
        name: 'Fazenda Verde Vida',
        city: 'Palmas',
        state: 'TO',
        totalArea: 600.0,
        arableArea: 450.0,
        vegetationArea: 150.0,
        producerId: producers[1].id,
      },
    ];

    for (const farmData of farms) {
      const farm = this.farmRepository.create(farmData);
      await this.farmRepository.save(farm);
    }

    this.logger.log(`✅ ${farms.length} fazendas criadas`);
  }

  private async seedCropHarvests(): Promise<void> {
    this.logger.log('🌱 Criando associações cultura-fazenda-safra...');

    const farms = await this.farmRepository.find();
    const crops = await this.cropRepository.find();
    const harvests = await this.harvestRepository.find();

    // Encontrar culturas específicas
    const soja = crops.find((c) => c.name === 'Soja');
    const milho = crops.find((c) => c.name === 'Milho');
    const cafe = crops.find((c) => c.name === 'Café');
    const algodao = crops.find((c) => c.name === 'Algodão');
    const cana = crops.find((c) => c.name === 'Cana-de-açúcar');

    // Encontrar safras específicas
    const safra2024 = harvests.find((h) => h.year === 2024);
    const safra2023 = harvests.find((h) => h.year === 2023);

    if (
      !soja ||
      !milho ||
      !cafe ||
      !algodao ||
      !cana ||
      !safra2024 ||
      !safra2023
    ) {
      throw new Error('Culturas ou safras necessárias não encontradas');
    }

    const cropHarvests = [
      // Fazenda Boa Esperança - SP
      {
        farmId: farms[0].id,
        cropId: soja.id,
        harvestId: safra2024.id,
        plantedArea: 200.0,
      },
      {
        farmId: farms[0].id,
        cropId: milho.id,
        harvestId: safra2024.id,
        plantedArea: 150.0,
      },
      // Sítio Santa Maria - MG
      {
        farmId: farms[1].id,
        cropId: cafe.id,
        harvestId: safra2024.id,
        plantedArea: 80.0,
      },
      {
        farmId: farms[1].id,
        cropId: milho.id,
        harvestId: safra2023.id,
        plantedArea: 40.0,
      },
      // Fazenda Três Irmãos - MS
      {
        farmId: farms[2].id,
        cropId: soja.id,
        harvestId: safra2024.id,
        plantedArea: 600.0,
      },
      {
        farmId: farms[2].id,
        cropId: milho.id,
        harvestId: safra2024.id,
        plantedArea: 300.0,
      },
      // Chácara Primavera - SP
      {
        farmId: farms[3].id,
        cropId: cafe.id,
        harvestId: safra2024.id,
        plantedArea: 35.0,
      },
      {
        farmId: farms[3].id,
        cropId: milho.id,
        harvestId: safra2023.id,
        plantedArea: 25.0,
      },
      // Estância do Vale - GO
      {
        farmId: farms[4].id,
        cropId: soja.id,
        harvestId: safra2024.id,
        plantedArea: 400.0,
      },
      {
        farmId: farms[4].id,
        cropId: algodao.id,
        harvestId: safra2024.id,
        plantedArea: 200.0,
      },
      // Fazenda Sol Nascente - MT
      {
        farmId: farms[5].id,
        cropId: soja.id,
        harvestId: safra2024.id,
        plantedArea: 1000.0,
      },
      {
        farmId: farms[5].id,
        cropId: milho.id,
        harvestId: safra2024.id,
        plantedArea: 600.0,
      },
      // Cooperativa Central - MS
      {
        farmId: farms[6].id,
        cropId: soja.id,
        harvestId: safra2024.id,
        plantedArea: 800.0,
      },
      {
        farmId: farms[6].id,
        cropId: algodao.id,
        harvestId: safra2024.id,
        plantedArea: 400.0,
      },
      // Fazenda Horizonte - GO
      {
        farmId: farms[7].id,
        cropId: soja.id,
        harvestId: safra2024.id,
        plantedArea: 500.0,
      },
      {
        farmId: farms[7].id,
        cropId: milho.id,
        harvestId: safra2024.id,
        plantedArea: 250.0,
      },
      // Chácara Bela Vista - PR
      {
        farmId: farms[8].id,
        cropId: soja.id,
        harvestId: safra2024.id,
        plantedArea: 70.0,
      },
      {
        farmId: farms[8].id,
        cropId: milho.id,
        harvestId: safra2023.id,
        plantedArea: 30.0,
      },
      // Fazenda Água Limpa - BA
      {
        farmId: farms[9].id,
        cropId: soja.id,
        harvestId: safra2024.id,
        plantedArea: 700.0,
      },
      {
        farmId: farms[9].id,
        cropId: algodao.id,
        harvestId: safra2024.id,
        plantedArea: 400.0,
      },
      // Sítio Recanto Feliz - PR
      {
        farmId: farms[10].id,
        cropId: soja.id,
        harvestId: safra2024.id,
        plantedArea: 150.0,
      },
      {
        farmId: farms[10].id,
        cropId: milho.id,
        harvestId: safra2023.id,
        plantedArea: 70.0,
      },
      // Fazenda Verde Vida - TO
      {
        farmId: farms[11].id,
        cropId: soja.id,
        harvestId: safra2024.id,
        plantedArea: 300.0,
      },
      {
        farmId: farms[11].id,
        cropId: milho.id,
        harvestId: safra2024.id,
        plantedArea: 150.0,
      },
      // Algumas associações da safra 2023
      {
        farmId: farms[0].id,
        cropId: soja.id,
        harvestId: safra2023.id,
        plantedArea: 180.0,
      },
      {
        farmId: farms[2].id,
        cropId: soja.id,
        harvestId: safra2023.id,
        plantedArea: 550.0,
      },
      {
        farmId: farms[5].id,
        cropId: soja.id,
        harvestId: safra2023.id,
        plantedArea: 900.0,
      },
      // Café permanente
      {
        farmId: farms[1].id,
        cropId: cafe.id,
        harvestId: safra2023.id,
        plantedArea: 80.0,
      },
      {
        farmId: farms[3].id,
        cropId: cafe.id,
        harvestId: safra2023.id,
        plantedArea: 35.0,
      },
      // Cana-de-açúcar
      {
        farmId: farms[0].id,
        cropId: cana.id,
        harvestId: safra2024.id,
        plantedArea: 100.0,
      },
      {
        farmId: farms[9].id,
        cropId: cana.id,
        harvestId: safra2024.id,
        plantedArea: 200.0,
      },
    ];

    for (const cropHarvestData of cropHarvests) {
      const cropHarvest = this.cropHarvestRepository.create(cropHarvestData);
      await this.cropHarvestRepository.save(cropHarvest);
    }

    this.logger.log(
      `✅ ${cropHarvests.length} associações cultura-fazenda-safra criadas`,
    );
  }
}
