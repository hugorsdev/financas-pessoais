import { ApiProperty, ApiPropertyOptional, PartialType } from '@nestjs/swagger';
import { IsIn } from 'class-validator';
import { IsData, Opcional, Texto, ValorCentavos } from '../../common/decorators.js';
import { FiltroMesDto } from '../../common/filtro.dto.js';
import { STATUS_DESPESA, type StatusDespesa } from '../despesa.entity.js';

export class CriarDespesaDto {
  @ApiProperty({ example: 'Internet' })
  @Texto()
  descricao: string;

  @ApiProperty({ example: 'Serviços' })
  @Texto()
  categoria: string;

  @ApiProperty({ example: 11990, description: 'Valor em centavos' })
  @ValorCentavos()
  valorCentavos: number;

  @ApiProperty({ example: '2026-11-20' })
  @IsData()
  vencimento: string;

  @ApiPropertyOptional({ example: '2026-11-18' })
  @Opcional()
  @IsData()
  dataPagamento?: string;

  @ApiPropertyOptional({ enum: STATUS_DESPESA })
  @Opcional()
  @IsIn(STATUS_DESPESA)
  status?: StatusDespesa;
}

export class AtualizarDespesaDto extends PartialType(CriarDespesaDto, { skipNullProperties: false }) {}

export class PagarDto {
  @ApiPropertyOptional({ description: 'Padrão: hoje' })
  @Opcional()
  @IsData()
  dataPagamento?: string;
}

export class FiltroDespesasDto extends FiltroMesDto {
  @ApiPropertyOptional({ enum: STATUS_DESPESA })
  @Opcional()
  @IsIn(STATUS_DESPESA)
  status?: StatusDespesa;
}
