import type { CropHarvest } from 'src/modules/crop/entities/crop-havest';
import type { Crop } from 'src/modules/crop/entities/crop.entity';
import type { Farm } from 'src/modules/farm/entities/farm.entity';
import type { Harvest } from 'src/modules/harvest/entities/harvest.entity';
import { Repository } from 'typeorm';

export class CropHarvestSeeder {
  constructor(
    private readonly cropHarvestRepository: Repository<CropHarvest>,
  ) {}

  async seed(
    farms: Farm[],
    crops: Crop[],
    harvests: Harvest[],
  ): Promise<CropHarvest[]> {
    const cropHarvests: CropHarvest[] = [];

    // Mapear culturas por nome para facilitar o acesso
    const cropMap = new Map(crops.map((crop) => [crop.name, crop]));
    const harvestMap = new Map(
      harvests.map((harvest) => [harvest.year, harvest]),
    );

    // Definir plantios por fazenda e safra
    const plantingData = [
      // Fazenda Boa Esperança (SP) - Fazenda 0
      {
        farmIndex: 0,
        plantings: [
          { cropName: 'Soja', harvestYear: 2023, plantedArea: 200 },
          { cropName: 'Milho', harvestYear: 2023, plantedArea: 150 },
          { cropName: 'Soja', harvestYear: 2024, plantedArea: 220 },
          { cropName: 'Café', harvestYear: 2024, plantedArea: 130 },
        ],
      },
      // Sítio Santa Maria (MG) - Fazenda 1
      {
        farmIndex: 1,
        plantings: [
          { cropName: 'Café', harvestYear: 2023, plantedArea: 120 },
          { cropName: 'Milho', harvestYear: 2023, plantedArea: 60 },
          { cropName: 'Café', harvestYear: 2024, plantedArea: 130 },
          { cropName: 'Feijão', harvestYear: 2024, plantedArea: 50 },
        ],
      },
      // Fazenda Três Irmãos (MS) - Fazenda 2
      {
        farmIndex: 2,
        plantings: [
          { cropName: 'Soja', harvestYear: 2022, plantedArea: 400 },
          { cropName: 'Milho', harvestYear: 2022, plantedArea: 300 },
          { cropName: 'Soja', harvestYear: 2023, plantedArea: 450 },
          { cropName: 'Milho', harvestYear: 2023, plantedArea: 350 },
          { cropName: 'Soja', harvestYear: 2024, plantedArea: 500 },
          { cropName: 'Algodão', harvestYear: 2024, plantedArea: 400 },
        ],
      },
      // Estância do Vale (GO) - Fazenda 3
      {
        farmIndex: 3,
        plantings: [
          { cropName: 'Soja', harvestYear: 2023, plantedArea: 300 },
          { cropName: 'Milho', harvestYear: 2023, plantedArea: 200 },
          { cropName: 'Sorgo', harvestYear: 2024, plantedArea: 100 },
          { cropName: 'Soja', harvestYear: 2024, plantedArea: 350 },
        ],
      },
      // Fazenda Sol Nascente (MT) - Fazenda 4
      {
        farmIndex: 4,
        plantings: [
          { cropName: 'Soja', harvestYear: 2022, plantedArea: 800 },
          { cropName: 'Milho', harvestYear: 2022, plantedArea: 500 },
          { cropName: 'Algodão', harvestYear: 2023, plantedArea: 600 },
          { cropName: 'Soja', harvestYear: 2023, plantedArea: 700 },
          { cropName: 'Soja', harvestYear: 2024, plantedArea: 900 },
          { cropName: 'Milho', harvestYear: 2024, plantedArea: 600 },
        ],
      },
      // Chácara Bela Vista (PR) - Fazenda 5
      {
        farmIndex: 5,
        plantings: [
          { cropName: 'Soja', harvestYear: 2023, plantedArea: 60 },
          { cropName: 'Milho', harvestYear: 2023, plantedArea: 40 },
          { cropName: 'Feijão', harvestYear: 2024, plantedArea: 30 },
          { cropName: 'Trigo', harvestYear: 2024, plantedArea: 70 },
        ],
      },
      // Fazenda Água Limpa (BA) - Fazenda 6
      {
        farmIndex: 6,
        plantings: [
          { cropName: 'Soja', harvestYear: 2022, plantedArea: 600 },
          { cropName: 'Milho', harvestYear: 2022, plantedArea: 400 },
          { cropName: 'Algodão', harvestYear: 2023, plantedArea: 500 },
          { cropName: 'Soja', harvestYear: 2023, plantedArea: 700 },
          { cropName: 'Soja', harvestYear: 2024, plantedArea: 800 },
          { cropName: 'Sorgo', harvestYear: 2024, plantedArea: 400 },
        ],
      },
      // Cooperativa Central (MS) - Fazenda 7
      {
        farmIndex: 7,
        plantings: [
          { cropName: 'Soja', harvestYear: 2021, plantedArea: 1200 },
          { cropName: 'Milho', harvestYear: 2021, plantedArea: 800 },
          { cropName: 'Soja', harvestYear: 2022, plantedArea: 1300 },
          { cropName: 'Algodão', harvestYear: 2022, plantedArea: 700 },
          { cropName: 'Soja', harvestYear: 2023, plantedArea: 1400 },
          { cropName: 'Milho', harvestYear: 2023, plantedArea: 900 },
          { cropName: 'Soja', harvestYear: 2024, plantedArea: 1500 },
          { cropName: 'Cana-de-açúcar', harvestYear: 2024, plantedArea: 1000 },
        ],
      },
      // Fazenda Verde Vida (TO) - Fazenda 8
      {
        farmIndex: 8,
        plantings: [
          { cropName: 'Soja', harvestYear: 2023, plantedArea: 250 },
          { cropName: 'Milho', harvestYear: 2023, plantedArea: 200 },
          { cropName: 'Arroz', harvestYear: 2024, plantedArea: 150 },
          { cropName: 'Soja', harvestYear: 2024, plantedArea: 300 },
        ],
      },
      // Sítio Recanto Feliz (PR) - Fazenda 9
      {
        farmIndex: 9,
        plantings: [
          { cropName: 'Soja', harvestYear: 2023, plantedArea: 120 },
          { cropName: 'Milho', harvestYear: 2023, plantedArea: 100 },
          { cropName: 'Trigo', harvestYear: 2024, plantedArea: 80 },
          { cropName: 'Feijão', harvestYear: 2024, plantedArea: 140 },
        ],
      },
      // Fazenda Horizonte (GO) - Fazenda 10
      {
        farmIndex: 10,
        plantings: [
          { cropName: 'Soja', harvestYear: 2022, plantedArea: 400 },
          { cropName: 'Milho', harvestYear: 2022, plantedArea: 300 },
          { cropName: 'Soja', harvestYear: 2023, plantedArea: 450 },
          { cropName: 'Sorgo', harvestYear: 2023, plantedArea: 200 },
          { cropName: 'Soja', harvestYear: 2024, plantedArea: 500 },
          { cropName: 'Girassol', harvestYear: 2024, plantedArea: 250 },
        ],
      },
      // Chácara Primavera (SP) - Fazenda 11
      {
        farmIndex: 11,
        plantings: [
          { cropName: 'Café', harvestYear: 2023, plantedArea: 40 },
          { cropName: 'Banana', harvestYear: 2023, plantedArea: 20 },
          { cropName: 'Café', harvestYear: 2024, plantedArea: 45 },
          { cropName: 'Laranja', harvestYear: 2024, plantedArea: 15 },
        ],
      },
    ];

    // Criar os registros de plantio
    for (const farmData of plantingData) {
      const farm = farms[farmData.farmIndex];
      if (!farm) continue;

      for (const planting of farmData.plantings) {
        const crop = cropMap.get(planting.cropName);
        const harvest = harvestMap.get(planting.harvestYear);

        if (!crop || !harvest) continue;

        const existingCropHarvest = await this.cropHarvestRepository.findOne({
          where: {
            farmId: farm.id,
            cropId: crop.id,
            harvestId: harvest.id,
          },
        });

        if (!existingCropHarvest) {
          const cropHarvest = this.cropHarvestRepository.create({
            farmId: farm.id,
            cropId: crop.id,
            harvestId: harvest.id,
            plantedArea: planting.plantedArea,
          });

          const savedCropHarvest =
            await this.cropHarvestRepository.save(cropHarvest);
          cropHarvests.push(savedCropHarvest);
        }
      }
    }

    return cropHarvests;
  }
}
