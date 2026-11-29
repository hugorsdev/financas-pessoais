import { ApiPropertyOptional } from '@nestjs/swagger';
import { Matches } from 'class-validator';
import { Opcional } from './decorators.js';

export const FORMATO_MES = /^\d{4}-(0[1-9]|1[0-2])$/;

export class FiltroMesDto {
  @ApiPropertyOptional({ example: '2026-11' })
  @Opcional()
  @Matches(FORMATO_MES, { message: 'mes deve estar no formato AAAA-MM' })
  mes?: string;
}
