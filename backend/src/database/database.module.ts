import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Despesa } from '../despesas/despesa.entity.js';
import { Receita } from '../receitas/receita.entity.js';

/** Para migrar ao PostgreSQL, troque apenas a configuração abaixo (e use migrations). */
@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'better-sqlite3',
      database: ':memory:',
      entities: [Receita, Despesa],
      synchronize: true,
    }),
    TypeOrmModule.forFeature([Receita, Despesa]),
  ],
  exports: [TypeOrmModule],
})
export class DatabaseModule {}
