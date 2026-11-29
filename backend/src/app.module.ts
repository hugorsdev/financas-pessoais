import { Module } from '@nestjs/common';
import { DatabaseModule } from './database/database.module.js';
import { SeedService } from './database/seed.service.js';
import { DespesasModule } from './despesas/despesas.module.js';
import { ReceitasModule } from './receitas/receitas.module.js';
import { ResumoModule } from './resumo/resumo.module.js';

@Module({
  imports: [DatabaseModule, ReceitasModule, DespesasModule, ResumoModule],
  providers: [SeedService],
})
export class AppModule {}
