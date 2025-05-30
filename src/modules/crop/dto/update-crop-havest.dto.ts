import { PartialType } from '@nestjs/swagger';
import { CreateCropHarvestDto } from './create-crop-havest.dto';

export class UpdateCropHarvestDto extends PartialType(CreateCropHarvestDto) {}
