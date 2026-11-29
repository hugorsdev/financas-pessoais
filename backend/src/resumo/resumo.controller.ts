import { Controller, Get, Query } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { Matches } from 'class-validator';
import { FORMATO_MES } from '../common/filtro.dto.js';
import { DespesasService } from '../despesas/despesas.service.js';
import { ReceitasService } from '../receitas/receitas.service.js';
import { calcularResumo, Resumo } from './calcular-resumo.js';

export class ConsultaResumoDto {
  @Matches(FORMATO_MES, { message: 'mes é obrigatório, no formato AAAA-MM' })
  mes: string;
}

@ApiTags('resumo')
@Controller('resumo')
export class ResumoController {
  constructor(
    private readonly receitas: ReceitasService,
    private readonly despesas: DespesasService,
  ) {}

  @Get()
  async obter(@Query() { mes }: ConsultaResumoDto): Promise<Resumo> {
    const [receitas, despesas] = await Promise.all([
      this.receitas.listar({ mes }),
      this.despesas.listar({ mes }),
    ]);
    return calcularResumo(mes, receitas, despesas);
  }
}
