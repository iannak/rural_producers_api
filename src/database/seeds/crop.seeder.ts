import type { Crop } from '../../modules/crop/entities/crop.entity';
import { Repository } from 'typeorm';

export class CropSeeder {
  constructor(private readonly cropRepository: Repository<Crop>) {}

  async seed(): Promise<Crop[]> {
    const cropsData = [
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

    const crops: Crop[] = [];
    for (const cropData of cropsData) {
      const existingCrop = await this.cropRepository.findOne({
        where: { name: cropData.name },
      });

      if (!existingCrop) {
        const crop = this.cropRepository.create(cropData);
        const savedCrop = await this.cropRepository.save(crop);
        crops.push(savedCrop);
      } else {
        crops.push(existingCrop);
      }
    }

    return crops;
  }
}
