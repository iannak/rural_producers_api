import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Put,
  Delete,
  Logger,
  Query,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiBody,
} from '@nestjs/swagger';
import { CreateFarmDto } from './dto/create-farm.dto';
import { UpdateFarmDto } from './dto/update-farm.dto';
import { Farm } from './entities/farm.entity';
import { FarmsService } from './farm.service';
import { PaginationQueryDto } from '../../shared/dto/pagination-query.dto';

@ApiTags('farms')
@Controller('farms')
export class FarmsController {
  private readonly logger = new Logger(FarmsController.name);

  constructor(private readonly farmsService: FarmsService) {}

  @Post()
  @ApiOperation({
    summary: 'Criar uma nova fazenda',
    description:
      'Cria uma nova fazenda para um produtor. A soma das áreas agricultável e de vegetação não pode exceder a área total.',
  })
  @ApiBody({
    type: CreateFarmDto,
    examples: {
      pequenaPropriedade: {
        summary: 'Pequena Propriedade',
        description: 'Fazenda de até 100 hectares',
        value: {
          name: 'Sítio Bela Vista',
          city: 'Piracicaba',
          state: 'SP',
          totalArea: 85.5,
          arableArea: 60.0,
          vegetationArea: 25.5,
          producerId: '123e4567-e89b-12d3-a456-426614174000',
        },
      },
      mediaPropriedade: {
        summary: 'Média Propriedade',
        description: 'Fazenda entre 100 e 1000 hectares',
        value: {
          name: 'Fazenda Boa Esperança',
          city: 'Ribeirão Preto',
          state: 'SP',
          totalArea: 500.0,
          arableArea: 375.0,
          vegetationArea: 125.0,
          producerId: '123e4567-e89b-12d3-a456-426614174000',
        },
      },
      grandePropriedade: {
        summary: 'Grande Propriedade',
        description: 'Fazenda acima de 1000 hectares',
        value: {
          name: 'Fazenda Sol Nascente',
          city: 'Cuiabá',
          state: 'MT',
          totalArea: 2500.0,
          arableArea: 2000.0,
          vegetationArea: 500.0,
          producerId: '456e7890-e89b-12d3-a456-426614174001',
        },
      },
    },
  })
  @ApiResponse({
    status: 201,
    description: 'Fazenda criada com sucesso',
    schema: {
      example: {
        id: '789e0123-e89b-12d3-a456-426614174002',
        name: 'Fazenda Boa Esperança',
        city: 'Ribeirão Preto',
        state: 'SP',
        totalArea: 500.0,
        arableArea: 375.0,
        vegetationArea: 125.0,
        producerId: '123e4567-e89b-12d3-a456-426614174000',
        createdAt: '2024-01-15T11:00:00.000Z',
        updatedAt: '2024-01-15T11:00:00.000Z',
        producer: {
          id: '123e4567-e89b-12d3-a456-426614174000',
          name: 'João Silva Santos',
          documentType: 'CPF',
        },
        cropHarvests: [],
      },
    },
  })
  @ApiResponse({
    status: 400,
    description: 'Dados inválidos',
    schema: {
      example: {
        statusCode: 400,
        message: [
          'A soma das áreas agricultável e de vegetação não pode ser maior que a área total',
        ],
        error: 'Bad Request',
      },
    },
  })
  async create(@Body() createFarmDto: CreateFarmDto): Promise<Farm> {
    this.logger.log('POST /farms');
    return this.farmsService.create(createFarmDto);
  }

  @Get()
  @ApiOperation({
    summary: 'Listar todas as fazendas',
    description:
      'Retorna uma lista de todas as fazendas cadastradas, incluindo dados do produtor e cultivos.',
  })
  @ApiResponse({
    status: 200,
    description: 'Lista de fazendas',
    schema: {
      example: {
        data: [
          {
            id: '789e0123-e89b-12d3-a456-426614174002',
            name: 'Fazenda Boa Esperança',
            city: 'Ribeirão Preto',
            state: 'SP',
            totalArea: 500.0,
            arableArea: 375.0,
            vegetationArea: 125.0,
            createdAt: '2024-01-15T11:00:00.000Z',
            updatedAt: '2024-01-15T11:00:00.000Z',
            producer: {
              id: '123e4567-e89b-12d3-a456-426614174000',
              name: 'João Silva Santos',
              documentNumber: '52998224725',
              documentType: 'CPF',
            },
            cropHarvests: [
              {
                id: 'abc123-def456-ghi789',
                plantedArea: 200.0,
                crop: {
                  id: 'crop123',
                  name: 'Soja',
                },
                harvest: {
                  id: 'harvest123',
                  name: 'Safra 2024',
                  year: 2024,
                },
              },
            ],
          },
        ],
        total: 1,
        page: 1,
        limit: 10
      },
    },
  })
  async findAll(
    @Query() paginationQuery: PaginationQueryDto
  ) {
    this.logger.log('GET /farms');
    return this.farmsService.findAll(paginationQuery);
  }

  @Get(':id')
  @ApiOperation({
    summary: 'Buscar uma fazenda pelo ID',
    description:
      'Retorna os dados de uma fazenda específica, incluindo produtor e todos os cultivos.',
  })
  @ApiParam({
    name: 'id',
    description: 'ID único da fazenda (UUID)',
    example: '789e0123-e89b-12d3-a456-426614174002',
  })
  @ApiResponse({
    status: 200,
    description: 'Fazenda encontrada',
    schema: {
      example: {
        id: '789e0123-e89b-12d3-a456-426614174002',
        name: 'Fazenda Boa Esperança',
        city: 'Ribeirão Preto',
        state: 'SP',
        totalArea: 500.0,
        arableArea: 375.0,
        vegetationArea: 125.0,
        createdAt: '2024-01-15T11:00:00.000Z',
        updatedAt: '2024-01-15T11:00:00.000Z',
        producer: {
          id: '123e4567-e89b-12d3-a456-426614174000',
          name: 'João Silva Santos',
          documentNumber: '52998224725',
          documentType: 'CPF',
        },
        cropHarvests: [
          {
            id: 'abc123-def456-ghi789',
            plantedArea: 200.0,
            createdAt: '2024-01-15T12:00:00.000Z',
            crop: {
              id: 'crop123',
              name: 'Soja',
            },
            harvest: {
              id: 'harvest123',
              name: 'Safra 2024',
              year: 2024,
            },
          },
        ],
      },
    },
  })
  @ApiResponse({
    status: 404,
    description: 'Fazenda não encontrada',
  })
  async findOne(@Param('id') id: string): Promise<Farm> {
    this.logger.log(`GET /farms/${id}`);
    return this.farmsService.findOne(id);
  }

  @Put(':id')
  @ApiOperation({
    summary: 'Atualizar uma fazenda',
    description:
      'Atualiza os dados de uma fazenda existente. Todos os campos são opcionais.',
  })
  @ApiParam({
    name: 'id',
    description: 'ID único da fazenda (UUID)',
    example: '789e0123-e89b-12d3-a456-426614174002',
  })
  @ApiBody({
    type: UpdateFarmDto,
    examples: {
      nome: {
        summary: 'Atualizar Nome',
        description: 'Atualizar apenas o nome da fazenda',
        value: {
          name: 'Fazenda Boa Esperança Renovada',
        },
      },
      areas: {
        summary: 'Atualizar Áreas',
        description: 'Atualizar as áreas da fazenda',
        value: {
          totalArea: 550.0,
          arableArea: 400.0,
          vegetationArea: 150.0,
        },
      },
      localizacao: {
        summary: 'Atualizar Localização',
        description: 'Atualizar cidade e estado',
        value: {
          city: 'Sertãozinho',
          state: 'SP',
        },
      },
    },
  })
  @ApiResponse({
    status: 200,
    description: 'Fazenda atualizada',
    schema: {
      example: {
        id: '789e0123-e89b-12d3-a456-426614174002',
        name: 'Fazenda Boa Esperança Renovada',
        city: 'Ribeirão Preto',
        state: 'SP',
        totalArea: 500.0,
        arableArea: 375.0,
        vegetationArea: 125.0,
        producerId: '123e4567-e89b-12d3-a456-426614174000',
        createdAt: '2024-01-15T11:00:00.000Z',
        updatedAt: '2024-01-15T15:30:00.000Z',
      },
    },
  })
  @ApiResponse({
    status: 404,
    description: 'Fazenda não encontrada',
  })
  async update(
    @Param('id') id: string,
    @Body() updateFarmDto: UpdateFarmDto,
  ): Promise<Farm> {
    this.logger.log(`PUT /farms/${id}`);
    return this.farmsService.update(id, updateFarmDto);
  }

  @Delete(':id')
  @ApiOperation({
    summary: 'Remover uma fazenda',
    description: 'Remove uma fazenda do sistema permanentemente.',
  })
  @ApiParam({
    name: 'id',
    description: 'ID único da fazenda (UUID)',
    example: '789e0123-e89b-12d3-a456-426614174002',
  })
  @ApiResponse({
    status: 200,
    description: 'Fazenda removida com sucesso',
    schema: {
      example: {
        message: 'Fazenda removida com sucesso',
      },
    },
  })
  @ApiResponse({
    status: 404,
    description: 'Fazenda não encontrada',
  })
  async remove(@Param('id') id: string): Promise<void> {
    this.logger.log(`DELETE /farms/${id}`);
    return this.farmsService.remove(id);
  }
}
