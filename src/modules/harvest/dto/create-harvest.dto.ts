import { IsNotEmpty, IsString } from 'class-validator';

export class CreateHarvestDto {
  @IsNotEmpty()
  @IsString()
  year: string;
}
