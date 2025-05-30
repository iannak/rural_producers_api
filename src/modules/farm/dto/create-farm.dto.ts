import {
  IsString,
  IsNotEmpty,
  IsNumber,
  IsUUID,
  Min,
  ValidateIf,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';

export class CreateFarmDto {
  @ApiProperty({
    description: 'Nome da fazenda',
    example: 'Fazenda Boa Vista',
    examples: {
      fazenda: {
        value: 'Fazenda Boa Esperança',
        summary: 'Nome de fazenda',
      },
      sitio: {
        value: 'Sítio Santa Maria',
        summary: 'Nome de sítio',
      },
      chacara: {
        value: 'Chácara Bela Vista',
        summary: 'Nome de chácara',
      },
    },
  })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({
    description: 'Cidade onde a fazenda está localizada',
    example: 'Ribeirão Preto',
    examples: {
      sp: {
        value: 'Ribeirão Preto',
        summary: 'Cidade em SP',
      },
      mg: {
        value: 'Uberlândia',
        summary: 'Cidade em MG',
      },
      ms: {
        value: 'Campo Grande',
        summary: 'Cidade em MS',
      },
    },
  })
  @IsString()
  @IsNotEmpty()
  city: string;

  @ApiProperty({
    description: 'Estado onde a fazenda está localizada',
    example: 'SP',
    examples: {
      sp: {
        value: 'SP',
        summary: 'São Paulo',
      },
      mg: {
        value: 'MG',
        summary: 'Minas Gerais',
      },
      ms: {
        value: 'MS',
        summary: 'Mato Grosso do Sul',
      },
      go: {
        value: 'GO',
        summary: 'Goiás',
      },
    },
  })
  @IsString()
  @IsNotEmpty()
  state: string;

  @ApiProperty({
    description: 'Área total da fazenda em hectares',
    example: 500,
    minimum: 0,
    examples: {
      pequena: {
        value: 150,
        summary: 'Propriedade pequena',
      },
      media: {
        value: 500,
        summary: 'Propriedade média',
      },
      grande: {
        value: 1500,
        summary: 'Propriedade grande',
      },
    },
  })
  @IsNumber()
  @Min(0)
  @Type(() => Number)
  totalArea: number;

  @ApiProperty({
    description: 'Área agricultável da fazenda em hectares',
    example: 300,
    minimum: 0,
    examples: {
      pequena: {
        value: 100,
        summary: 'Área agricultável pequena',
      },
      media: {
        value: 350,
        summary: 'Área agricultável média',
      },
      grande: {
        value: 1200,
        summary: 'Área agricultável grande',
      },
    },
  })
  @IsNumber()
  @Min(0)
  @Type(() => Number)
  @ValidateIf((o) => o.totalArea >= o.arableArea + o.vegetationArea)
  arableArea: number;

  @ApiProperty({
    description: 'Área de vegetação da fazenda em hectares',
    example: 200,
    minimum: 0,
    examples: {
      pequena: {
        value: 50,
        summary: 'Área de vegetação pequena',
      },
      media: {
        value: 150,
        summary: 'Área de vegetação média',
      },
      grande: {
        value: 300,
        summary: 'Área de vegetação grande',
      },
    },
  })
  @IsNumber()
  @Min(0)
  @Type(() => Number)
  @ValidateIf((o) => o.totalArea >= o.arableArea + o.vegetationArea)
  vegetationArea: number;

  @ApiProperty({
    description: 'ID do produtor',
    example: '123e4567-e89b-12d3-a456-426614174000',
    format: 'uuid',
  })
  @IsUUID()
  producerId: string;
}
