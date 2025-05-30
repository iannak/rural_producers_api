import { IsString, IsNotEmpty, IsEnum, Validate } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { CpfCnpjValidator } from '../../../common/cpf-cnpj-validator';

export class CreateProducerDto {
  @ApiProperty({
    description: 'CPF ou CNPJ do produtor',
    example: '123.456.789-00',
    examples: {
      cpf: {
        value: '529.982.247-25',
        summary: 'CPF válido',
      },
      cnpj: {
        value: '11.222.333/0001-81',
        summary: 'CNPJ válido',
      },
    },
  })
  @IsString()
  @IsNotEmpty()
  @Validate(CpfCnpjValidator)
  documentNumber: string;

  @ApiProperty({
    description: 'Nome do produtor',
    example: 'João Silva',
    examples: {
      pessoaFisica: {
        value: 'João Silva Santos',
        summary: 'Nome de pessoa física',
      },
      pessoaJuridica: {
        value: 'Agropecuária Boa Vista Ltda',
        summary: 'Nome de pessoa jurídica',
      },
    },
  })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({
    description: 'Tipo de documento',
    enum: ['CPF', 'CNPJ'],
    example: 'CPF',
    examples: {
      cpf: {
        value: 'CPF',
        summary: 'Pessoa Física',
      },
      cnpj: {
        value: 'CNPJ',
        summary: 'Pessoa Jurídica',
      },
    },
  })
  @IsEnum(['CPF', 'CNPJ'])
  documentType: 'CPF' | 'CNPJ';
}
