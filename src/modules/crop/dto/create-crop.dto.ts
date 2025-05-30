import { IsString, IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateCropDto {
  @ApiProperty({
    description: 'Nome da cultura',
    example: 'Soja',
    examples: {
      soja: {
        value: 'Soja',
        summary: 'Cultura de soja',
      },
      milho: {
        value: 'Milho',
        summary: 'Cultura de milho',
      },
      cafe: {
        value: 'Café',
        summary: 'Cultura de café',
      },
      algodao: {
        value: 'Algodão',
        summary: 'Cultura de algodão',
      },
    },
  })
  @IsString()
  @IsNotEmpty()
  name: string;
}
