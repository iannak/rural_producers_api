import type { Harvest } from 'src/modules/harvest/entities/harvest.entity';
import { Repository } from 'typeorm';

export class HarvestSeeder {
  constructor(private readonly harvestRepository: Repository<Harvest>) {}

  async seed(): Promise<Harvest[]> {
    const harvestsData = [
      { name: 'Safra 2020', year: 2020 },
      { name: 'Safra 2021', year: 2021 },
      { name: 'Safra 2022', year: 2022 },
      { name: 'Safra 2023', year: 2023 },
      { name: 'Safra 2024', year: 2024 },
    ];

    const harvests: Harvest[] = [];
    for (const harvestData of harvestsData) {
      const existingHarvest = await this.harvestRepository.findOne({
        where: { name: harvestData.name },
      });

      if (!existingHarvest) {
        const harvest = this.harvestRepository.create(harvestData);
        const savedHarvest = await this.harvestRepository.save(harvest);
        harvests.push(savedHarvest);
      } else {
        harvests.push(existingHarvest);
      }
    }

    return harvests;
  }
}
