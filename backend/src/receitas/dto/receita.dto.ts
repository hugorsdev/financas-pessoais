import { ApiProperty, ApiPropertyOptional, PartialType } from '@nestjs/swagger';
import { IsIn } from 'class-validator';
import { IsData, Opcional, Texto, ValorCentavos } from '../../common/decorators.js';
import { FiltroMesDto } from '../../common/filtro.dto.js';
import { STATUS_RECEITA, type StatusReceita } from '../receita.entity.js';

export class CriarReceitaDto {
  @ApiProperty({ example: 'Site institucional' })
  @Texto()
  descricao: string;

  @ApiProperty({ example: 'Padaria Exemplo' })
  @Texto()
  cliente: string;

  @ApiProperty({ example: 350000, description: 'Valor em centavos' })
  @ValorCentavos()
  valorCentavos: number;

  @ApiProperty({ example: '2026-11-02' })
  @IsData()
  dataTrabalho: string;

  @ApiProperty({ example: '2026-11-10' })
  @IsData()
  dataPrevistaPagamento: string;

  @ApiPropertyOptional({ example: '2026-11-10' })
  @Opcional()
  @IsData()
  dataRecebimento?: string;

  @ApiPropertyOptional({ enum: STATUS_RECEITA })
  @Opcional()
  @IsIn(STATUS_RECEITA)
  status?: StatusReceita;
}

export class AtualizarReceitaDto extends PartialType(CriarReceitaDto, { skipNullProperties: false }) {}

export class ReceberDto {
  @ApiPropertyOptional({ description: 'Padrão: hoje' })
  @Opcional()
  @IsData()
  dataRecebimento?: string;
}

export class FiltroReceitasDto extends FiltroMesDto {
  @ApiPropertyOptional({ enum: STATUS_RECEITA })
  @Opcional()
  @IsIn(STATUS_RECEITA)
  status?: StatusReceita;
}
