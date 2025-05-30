import { CropHarvest } from '../../crop/entities/crop-havest';
import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';

@Entity('harvests')
export class Harvest {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  name: string; // Ex: "Safra 2021", "Safra 2022"

  @Column({ type: 'int' })
  year: number;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  createdAt: Date;

  @OneToMany(() => CropHarvest, (cropHarvest) => cropHarvest.harvest)
  cropHarvests: CropHarvest[];
}
