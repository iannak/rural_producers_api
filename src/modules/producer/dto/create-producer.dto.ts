import { IsNotEmpty, IsString, Matches } from 'class-validator';
import { cpf, cnpj } from 'cpf-cnpj-validator';

export class CreateProducerDto {
  @IsNotEmpty()
  @IsString()
  name: string;

  @IsNotEmpty()
  @Matches(/^\d{11}$|^\d{14}$/, { message: 'CPF ou CNPJ inválido' })
  document: string;
}

