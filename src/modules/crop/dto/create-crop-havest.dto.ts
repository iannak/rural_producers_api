import { IsNumber, IsUUID, Min, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';

export class CreateCropHarvestDto {
  @ApiProperty({
    description: 'ID da fazenda',
    example: '123e4567-e89b-12d3-a456-426614174000',
    format: 'uuid',
  })
  @IsUUID()
  farmId: string;

  @ApiProperty({
    description: 'ID da cultura',
    example: '123e4567-e89b-12d3-a456-426614174000',
    format: 'uuid',
  })
  @IsUUID()
  cropId: string;

  @ApiProperty({
    description: 'ID da safra',
    example: '123e4567-e89b-12d3-a456-426614174000',
    format: 'uuid',
  })
  @IsUUID()
  harvestId: string;

  @ApiProperty({
    description: 'Área plantada em hectares',
    example: 100,
    minimum: 0,
    required: false,
    examples: {
      pequena: {
        value: 50,
        summary: 'Área plantada pequena',
      },
      media: {
        value: 200,
        summary: 'Área plantada média',
      },
      grande: {
        value: 500,
        summary: 'Área plantada grande',
      },
    },
  })
  @IsNumber()
  @Min(0)
  @IsOptional()
  @Type(() => Number)
  plantedArea?: number;
}
