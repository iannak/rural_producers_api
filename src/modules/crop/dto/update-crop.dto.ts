import { PartialType } from '@nestjs/swagger';
import { CreateHarvestDto } from '../../../modules/harvest/dto/create-harvest.dto';

export class UpdateCropDto extends PartialType(CreateHarvestDto) {}
