import { PartialType } from '@nestjs/swagger';
import { CreateFarmDto } from './create-farm.dto';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateFarmDto extends PartialType(CreateFarmDto) {
  @ApiProperty({
    description: 'Nome da fazenda',
    example: 'Fazenda Boa Vista Atualizada',
    required: false,
  })
  name?: string;

  @ApiProperty({
    description: 'Cidade onde a fazenda está localizada',
    example: 'Ribeirão Preto',
    required: false,
  })
  city?: string;

  @ApiProperty({
    description: 'Estado onde a fazenda está localizada',
    example: 'SP',
    required: false,
  })
  state?: string;

  @ApiProperty({
    description: 'Área total da fazenda em hectares',
    example: 550,
    minimum: 0,
    required: false,
  })
  totalArea?: number;

  @ApiProperty({
    description: 'Área agricultável da fazenda em hectares',
    example: 350,
    minimum: 0,
    required: false,
  })
  arableArea?: number;

  @ApiProperty({
    description: 'Área de vegetação da fazenda em hectares',
    example: 200,
    minimum: 0,
    required: false,
  })
  vegetationArea?: number;

  @ApiProperty({
    description: 'ID do produtor',
    example: '123e4567-e89b-12d3-a456-426614174000',
    format: 'uuid',
    required: false,
  })
  producerId?: string;
}
