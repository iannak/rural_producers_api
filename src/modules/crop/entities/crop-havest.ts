import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Crop } from './crop.entity';
import { Farm } from '../../farm/entities/farm.entity';
import { Harvest } from '../../harvest/entities/harvest.entity';

@Entity('crop_harvests')
export class CropHarvest {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('decimal', { precision: 10, scale: 2, nullable: true })
  plantedArea: number;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  createdAt: Date;

  @ManyToOne(() => Farm, (farm) => farm.cropHarvests)
  @JoinColumn({ name: 'farm_id' })
  farm: Farm;

  @Column()
  farmId: string;

  @ManyToOne(() => Crop, (crop) => crop.cropHarvests)
  @JoinColumn({ name: 'crop_id' })
  crop: Crop;

  @Column()
  cropId: string;

  @ManyToOne(() => Harvest, (harvest) => harvest.cropHarvests)
  @JoinColumn({ name: 'harvest_id' })
  harvest: Harvest;

  @Column()
  harvestId: string;
}
