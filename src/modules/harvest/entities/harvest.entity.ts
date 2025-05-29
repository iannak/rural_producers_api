import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Crop } from '../../crop/entities/crop.entity';

@Entity()
export class Harvest {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  year: string;

  @OneToMany(() => Crop, (crop) => crop.harvest)
  crops: Crop[];
}
