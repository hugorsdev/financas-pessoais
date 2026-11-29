import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Between, FindOptionsWhere, Repository } from 'typeorm';
import { estaAtrasado, intervaloDoMes } from '../common/datas.js';
import { resolverLiquidacao } from '../common/liquidacao.js';
import { Despesa } from './despesa.entity.js';
import { AtualizarDespesaDto, CriarDespesaDto, FiltroDespesasDto } from './dto/despesa.dto.js';

export type DespesaResposta = Despesa & { atrasado: boolean };

@Injectable()
export class DespesasService {
  constructor(@InjectRepository(Despesa) private readonly repositorio: Repository<Despesa>) {}

  /**
   * No filtro por mês, uma despesa paga pertence ao mês do pagamento;
   * uma pendente, ao mês do vencimento.
   */
  async listar({ mes, status }: FiltroDespesasDto = {}): Promise<DespesaResposta[]> {
    let where: FindOptionsWhere<Despesa>[] = [status ? { status } : {}];
    if (mes) {
      const periodo = Between(...intervaloDoMes(mes));
      where = [
        { status: 'pago' as const, dataPagamento: periodo },
        { status: 'pendente' as const, vencimento: periodo },
      ].filter((condicao) => !status || condicao.status === status);
    }
    const despesas = await this.repositorio.find({
      where,
      order: { vencimento: 'ASC', id: 'ASC' },
    });
    return despesas.map((despesa) => this.responder(despesa));
  }

  async buscar(id: number): Promise<DespesaResposta> {
    return this.responder(await this.obter(id));
  }

  async criar(dto: CriarDespesaDto): Promise<DespesaResposta> {
    const { status, data } = resolverLiquidacao('pago', {
      status: dto.status,
      data: dto.dataPagamento,
    });
    const despesa = this.repositorio.create({ ...dto, status, dataPagamento: data });
    return this.responder(await this.repositorio.save(despesa));
  }

  async atualizar(id: number, dto: AtualizarDespesaDto): Promise<DespesaResposta> {
    const atual = await this.obter(id);
    const { status, data } = resolverLiquidacao(
      'pago',
      { status: dto.status, data: dto.dataPagamento },
      { status: atual.status, data: atual.dataPagamento },
    );
    const despesa = this.repositorio.merge(atual, dto);
    despesa.status = status;
    despesa.dataPagamento = data;
    return this.responder(await this.repositorio.save(despesa));
  }

  pagar(id: number, dataPagamento?: string): Promise<DespesaResposta> {
    return this.atualizar(id, { status: 'pago', dataPagamento });
  }

  async remover(id: number): Promise<void> {
    await this.repositorio.remove(await this.obter(id));
  }

  private async obter(id: number): Promise<Despesa> {
    const despesa = await this.repositorio.findOneBy({ id });
    if (!despesa) throw new NotFoundException(`Despesa ${id} não encontrada`);
    return despesa;
  }

  private responder(despesa: Despesa): DespesaResposta {
    return { ...despesa, atrasado: estaAtrasado(despesa.status === 'pendente', despesa.vencimento) };
  }
}
