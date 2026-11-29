import { Module } from '@nestjs/common';
import { DespesasModule } from '../despesas/despesas.module.js';
import { ReceitasModule } from '../receitas/receitas.module.js';
import { ResumoController } from './resumo.controller.js';

@Module({
  imports: [ReceitasModule, DespesasModule],
  controllers: [ResumoController],
})
export class ResumoModule {}
