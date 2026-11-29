import { Injectable, OnApplicationBootstrap } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { hoje } from '../common/datas.js';
import { Despesa } from '../despesas/despesa.entity.js';
import { Receita } from '../receitas/receita.entity.js';

/** Dados fictícios no mês atual. Desative com SEED=false. */
@Injectable()
export class SeedService implements OnApplicationBootstrap {
  constructor(
    @InjectRepository(Receita) private readonly receitas: Repository<Receita>,
    @InjectRepository(Despesa) private readonly despesas: Repository<Despesa>,
  ) {}

  async onApplicationBootstrap(): Promise<void> {
    if (process.env.SEED === 'false') return;

    const mes = hoje().slice(0, 7);
    const dia = (d: string) => `${mes}-${d}`;

    await this.receitas.save([
      {
        descricao: 'Site institucional',
        cliente: 'Padaria Exemplo',
        valorCentavos: 350000,
        dataTrabalho: dia('02'),
        dataPrevistaPagamento: dia('10'),
        dataRecebimento: dia('10'),
        status: 'recebido',
      },
      {
        descricao: 'Manutenção de sistema',
        cliente: 'Oficina Modelo',
        valorCentavos: 120000,
        dataTrabalho: dia('15'),
        dataPrevistaPagamento: dia('28'),
        dataRecebimento: null,
        status: 'pendente',
      },
    ]);

    await this.despesas.save([
      {
        descricao: 'Aluguel',
        categoria: 'Moradia',
        valorCentavos: 150000,
        vencimento: dia('05'),
        dataPagamento: dia('05'),
        status: 'pago',
      },
      {
        descricao: 'Internet',
        categoria: 'Serviços',
        valorCentavos: 11990,
        vencimento: dia('20'),
        dataPagamento: null,
        status: 'pendente',
      },
    ]);
  }
}
