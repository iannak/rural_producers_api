import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { CropHarvest } from './crop-havest';

@Entity('crops')
export class Crop {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  name: string;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  createdAt: Date;

  @OneToMany(() => CropHarvest, (cropHarvest) => cropHarvest.crop)
  cropHarvests: CropHarvest[];
}
