import { IsNotEmpty, IsString, IsNumber, Min } from 'class-validator';

export class CreateFarmDto {
  @IsNotEmpty()
  @IsString()
  name: string;

  @IsNotEmpty()
  @IsString()
  city: string;

  @IsNotEmpty()
  @IsString()
  state: string;

  @IsNumber()
  @Min(0)
  totalArea: number;

  @IsNumber()
  @Min(0)
  arableArea: number;

  @IsNumber()
  @Min(0)
  vegetationArea: number;

  @IsNotEmpty()
  producerId: string;
}
