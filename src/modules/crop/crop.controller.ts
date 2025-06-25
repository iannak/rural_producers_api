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
import { CreateCropDto } from './dto/create-crop.dto';
import { UpdateCropDto } from './dto/update-crop.dto';
import { CropsService } from './crop.service';
import { PaginationQueryDto } from '../../shared/dto/pagination-query.dto';

@ApiTags('crops')
@Controller('crops')
export class CropsController {
  private readonly logger = new Logger(CropsController.name);

  constructor(private readonly cropsService: CropsService) {}

  @Post()
  @ApiOperation({
    summary: 'Criar uma nova cultura',
    description:
      'Cadastra uma nova cultura que pode ser plantada nas fazendas.',
  })
  @ApiBody({
    type: CreateCropDto,
    examples: {
      graos: {
        summary: 'Grãos',
        description: 'Cultura de grãos',
        value: {
          name: 'Soja',
        },
      },
      cereais: {
        summary: 'Cereais',
        description: 'Cultura de cereais',
        value: {
          name: 'Milho',
        },
      },
      frutas: {
        summary: 'Frutas',
        description: 'Cultura frutífera',
        value: {
          name: 'Laranja',
        },
      },
      permanentes: {
        summary: 'Culturas Permanentes',
        description: 'Culturas de ciclo longo',
        value: {
          name: 'Café',
        },
      },
    },
  })
  @ApiResponse({
    status: 201,
    description: 'Cultura criada com sucesso',
    schema: {
      example: {
        id: 'crop123-456e-789a-bcde-f012345678900',
        name: 'Soja',
        createdAt: '2024-01-15T09:00:00.000Z',
      },
    },
  })
  @ApiResponse({
    status: 400,
    description: 'Cultura já existe',
    schema: {
      example: {
        statusCode: 400,
        message: 'Já existe uma cultura com este nome',
        error: 'Bad Request',
      },
    },
  })
  async createCrop(@Body() createCropDto: CreateCropDto) {
    this.logger.log('POST /crops');
    return this.cropsService.createCrop(createCropDto);
  }

  @Get()
  @ApiOperation({
    summary: 'Listar todas as culturas',
    description:
      'Retorna uma lista de todas as culturas cadastradas no sistema.',
  })
  @ApiResponse({
    status: 200,
    description: 'Lista de culturas',
    schema: {
      example: {
        data: [
          {
            id: 'crop123-456e-789a-bcde-f012345678900',
            name: 'Soja',
            createdAt: '2024-01-15T09:00:00.000Z',
            cropHarvests: [],
          },
          {
            id: 'crop456-789a-bcde-f012-3456789012345',
            name: 'Milho',
            createdAt: '2024-01-15T09:05:00.000Z',
            cropHarvests: [],
          },
        ],
        total: 2,
        page: 1,
        limit: 10
      },
    },
  })
  async findAllCrops(@Query() paginationQuery: PaginationQueryDto) {
    this.logger.log('GET /crops');
    return this.cropsService.findAllCrops(paginationQuery);
  }

  @Get(':id')
  @ApiOperation({
    summary: 'Buscar uma cultura pelo ID',
    description:
      'Retorna os dados de uma cultura específica, incluindo seus plantios.',
  })
  @ApiParam({
    name: 'id',
    description: 'ID único da cultura (UUID)',
    example: 'crop123-456e-789a-bcde-f012345678900',
  })
  @ApiResponse({
    status: 200,
    description: 'Cultura encontrada',
  })
  @ApiResponse({
    status: 404,
    description: 'Cultura não encontrada',
  })
  async findOneCrop(@Param('id') id: string) {
    this.logger.log(`GET /crops/${id}`);
    return this.cropsService.findOneCrop(id);
  }

  @Put(':id')
  @ApiOperation({
    summary: 'Atualizar uma cultura',
    description: 'Atualiza os dados de uma cultura existente.',
  })
  @ApiParam({
    name: 'id',
    description: 'ID único da cultura (UUID)',
    example: 'crop123-456e-789a-bcde-f012345678900',
  })
  @ApiResponse({
    status: 200,
    description: 'Cultura atualizada',
  })
  @ApiResponse({
    status: 404,
    description: 'Cultura não encontrada',
  })
  async updateCrop(
    @Param('id') id: string,
    @Body() updateCropDto: UpdateCropDto,
  ) {
    this.logger.log(`PUT /crops/${id}`);
    return this.cropsService.updateCrop(id, updateCropDto);
  }

  @Delete(':id')
  @ApiOperation({
    summary: 'Remover uma cultura',
    description: 'Remove uma cultura do sistema.',
  })
  @ApiParam({
    name: 'id',
    description: 'ID único da cultura (UUID)',
    example: 'crop123-456e-789a-bcde-f012345678900',
  })
  @ApiResponse({
    status: 200,
    description: 'Cultura removida com sucesso',
  })
  @ApiResponse({
    status: 404,
    description: 'Cultura não encontrada',
  })
  async removeCrop(@Param('id') id: string) {
    this.logger.log(`DELETE /crops/${id}`);
    return this.cropsService.removeCrop(id);
  }
}
