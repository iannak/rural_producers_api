import { IsString, IsNotEmpty, IsNumber, Min, Max } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';

export class CreateHarvestDto {
  @ApiProperty({
    description: 'Nome da safra',
    example: 'Safra 2024',
    examples: {
      safra2023: {
        value: 'Safra 2023',
        summary: 'Safra do ano 2023',
      },
      safra2024: {
        value: 'Safra 2024',
        summary: 'Safra do ano 2024',
      },
      safra2025: {
        value: 'Safra 2025',
        summary: 'Safra do ano 2025',
      },
    },
  })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({
    description: 'Ano da safra',
    example: 2024,
    minimum: 2000,
    maximum: 2030,
    examples: {
      ano2023: {
        value: 2023,
        summary: 'Ano 2023',
      },
      ano2024: {
        value: 2024,
        summary: 'Ano 2024',
      },
      ano2025: {
        value: 2025,
        summary: 'Ano 2025',
      },
    },
  })
  @IsNumber()
  @Min(2000)
  @Max(2030)
  @Type(() => Number)
  year: number;
}
