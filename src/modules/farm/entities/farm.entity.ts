import { CropHarvest } from '../../crop/entities/crop-havest';
import { Producer } from '../../producer/entities/producer.entity';
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToMany,
  JoinColumn,
} from 'typeorm';

@Entity('farms')
export class Farm {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column()
  city: string;

  @Column()
  state: string;

  @Column('decimal', { precision: 10, scale: 2 })
  totalArea: number;

  @Column('decimal', { precision: 10, scale: 2 })
  arableArea: number;

  @Column('decimal', { precision: 10, scale: 2 })
  vegetationArea: number;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  createdAt: Date;

  @Column({
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP',
    onUpdate: 'CURRENT_TIMESTAMP',
  })
  updatedAt: Date;

  @ManyToOne(() => Producer, (producer) => producer.farms)
  @JoinColumn({ name: 'producer_id' })
  producer: Producer;

  @Column()
  producerId: string;

  @OneToMany(() => CropHarvest, (cropHarvest) => cropHarvest.farm)
  cropHarvests: CropHarvest[];
}
