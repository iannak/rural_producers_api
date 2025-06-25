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
import { CreateProducerDto } from './dto/create-producer.dto';
import { UpdateProducerDto } from './dto/update-producer.dto';
import { Producer } from './entities/producer.entity';
import { ProducersService } from './producer.service';
import { PaginationQueryDto } from '../../shared/dto/pagination-query.dto';

@ApiTags('producers')
@Controller('producers')
export class ProducersController {
  private readonly logger = new Logger(ProducersController.name);

  constructor(private readonly producersService: ProducersService) {}

  @Post()
  @ApiOperation({
    summary: 'Criar um novo produtor',
    description:
      'Cria um novo produtor rural com CPF ou CNPJ válido. O documento será validado e não pode estar duplicado no sistema.',
  })
  @ApiBody({
    type: CreateProducerDto,
    examples: {
      pessoaFisica: {
        summary: 'Pessoa Física',
        description: 'Exemplo de criação de produtor pessoa física',
        value: {
          name: 'João Silva Santos',
          documentNumber: '529.982.247-25',
          documentType: 'CPF',
        },
      },
      pessoaJuridica: {
        summary: 'Pessoa Jurídica',
        description: 'Exemplo de criação de produtor pessoa jurídica',
        value: {
          name: 'Agropecuária Boa Vista Ltda',
          documentNumber: '11.222.333/0001-81',
          documentType: 'CNPJ',
        },
      },
      cooperativa: {
        summary: 'Cooperativa',
        description: 'Exemplo de criação de cooperativa',
        value: {
          name: 'Cooperativa Agrícola Regional',
          documentNumber: '98.765.432/0001-12',
          documentType: 'CNPJ',
        },
      },
    },
  })
  @ApiResponse({
    status: 201,
    description: 'Produtor criado com sucesso',
    schema: {
      example: {
        id: '123e4567-e89b-12d3-a456-426614174000',
        name: 'João Silva Santos',
        documentNumber: '52998224725',
        documentType: 'CPF',
        isActive: true,
        createdAt: '2024-01-15T10:30:00.000Z',
        updatedAt: '2024-01-15T10:30:00.000Z',
        farms: [],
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
          'O CPF ou CNPJ informado é inválido',
          'Já existe um produtor com este documento',
        ],
        error: 'Bad Request',
      },
    },
  })
  async create(
    @Body() createProducerDto: CreateProducerDto,
  ): Promise<Producer> {
    this.logger.log('POST /producers');
    return this.producersService.create(createProducerDto);
  }

  @Get()
  @ApiOperation({
    summary: 'Listar todos os produtores',
    description:
      'Retorna uma lista de todos os produtores ativos cadastrados no sistema, incluindo suas fazendas.',
  })
  @ApiResponse({
    status: 200,
    description: 'Lista de produtores',
    schema: {
      example: {
        data: [
          {
            id: '123e4567-e89b-12d3-a456-426614174000',
            name: 'João Silva Santos',
            documentNumber: '52998224725',
            documentType: 'CPF',
            isActive: true,
            createdAt: '2024-01-15T10:30:00.000Z',
            updatedAt: '2024-01-15T10:30:00.000Z',
            farms: [
              {
                id: '456e7890-e89b-12d3-a456-426614174001',
                name: 'Fazenda Boa Esperança',
                city: 'Ribeirão Preto',
                state: 'SP',
                totalArea: 500.0,
                arableArea: 350.0,
                vegetationArea: 150.0,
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
    this.logger.log('GET /producers');
    return this.producersService.findAll(paginationQuery);
  }

  @Get(':id')
  @ApiOperation({
    summary: 'Buscar um produtor pelo ID',
    description:
      'Retorna os dados de um produtor específico, incluindo todas as suas fazendas.',
  })
  @ApiParam({
    name: 'id',
    description: 'ID único do produtor (UUID)',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @ApiResponse({
    status: 200,
    description: 'Produtor encontrado',
    schema: {
      example: {
        id: '123e4567-e89b-12d3-a456-426614174000',
        name: 'João Silva Santos',
        documentNumber: '52998224725',
        documentType: 'CPF',
        isActive: true,
        createdAt: '2024-01-15T10:30:00.000Z',
        updatedAt: '2024-01-15T10:30:00.000Z',
        farms: [
          {
            id: '456e7890-e89b-12d3-a456-426614174001',
            name: 'Fazenda Boa Esperança',
            city: 'Ribeirão Preto',
            state: 'SP',
            totalArea: 500.0,
            arableArea: 350.0,
            vegetationArea: 150.0,
            createdAt: '2024-01-15T11:00:00.000Z',
            updatedAt: '2024-01-15T11:00:00.000Z',
          },
        ],
      },
    },
  })
  @ApiResponse({
    status: 404,
    description: 'Produtor não encontrado',
    schema: {
      example: {
        statusCode: 404,
        message:
          'Produtor com ID 123e4567-e89b-12d3-a456-426614174000 não encontrado',
        error: 'Not Found',
      },
    },
  })
  async findOne(@Param('id') id: string): Promise<Producer> {
    this.logger.log(`GET /producers/${id}`);
    return this.producersService.findOne(id);
  }

  @Put(':id')
  @ApiOperation({
    summary: 'Atualizar um produtor',
    description:
      'Atualiza os dados de um produtor existente. Todos os campos são opcionais.',
  })
  @ApiParam({
    name: 'id',
    description: 'ID único do produtor (UUID)',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @ApiBody({
    type: UpdateProducerDto,
    examples: {
      nomeCompleto: {
        summary: 'Atualizar Nome',
        description: 'Atualizar apenas o nome do produtor',
        value: {
          name: 'João Silva Santos Filho',
        },
      },
      documentoCompleto: {
        summary: 'Atualizar Documento',
        description: 'Atualizar documento e tipo',
        value: {
          documentNumber: '98.765.432-10',
          documentType: 'CPF',
        },
      },
      dadosCompletos: {
        summary: 'Atualização Completa',
        description: 'Atualizar todos os dados',
        value: {
          name: 'Maria Silva Santos',
          documentNumber: '85.214.796-32',
          documentType: 'CPF',
        },
      },
    },
  })
  @ApiResponse({
    status: 200,
    description: 'Produtor atualizado',
    schema: {
      example: {
        id: '123e4567-e89b-12d3-a456-426614174000',
        name: 'João Silva Santos Filho',
        documentNumber: '52998224725',
        documentType: 'CPF',
        isActive: true,
        createdAt: '2024-01-15T10:30:00.000Z',
        updatedAt: '2024-01-15T14:30:00.000Z',
        farms: [],
      },
    },
  })
  @ApiResponse({
    status: 404,
    description: 'Produtor não encontrado',
  })
  async update(
    @Param('id') id: string,
    @Body() updateProducerDto: UpdateProducerDto,
  ): Promise<Producer> {
    this.logger.log(`PUT /producers/${id}`);
    return this.producersService.update(id, updateProducerDto);
  }

  @Delete(':id')
  @ApiOperation({
    summary: 'Remover um produtor',
    description:
      'Remove um produtor do sistema (soft delete - marca como inativo).',
  })
  @ApiParam({
    name: 'id',
    description: 'ID único do produtor (UUID)',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @ApiResponse({
    status: 200,
    description: 'Produtor removido com sucesso',
    schema: {
      example: {
        message: 'Produtor removido com sucesso',
      },
    },
  })
  @ApiResponse({
    status: 404,
    description: 'Produtor não encontrado',
  })
  async remove(@Param('id') id: string): Promise<void> {
    this.logger.log(`DELETE /producers/${id}`);
    return this.producersService.remove(id);
  }
}
