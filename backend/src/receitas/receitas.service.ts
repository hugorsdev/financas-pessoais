import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Between, FindOptionsWhere, Repository } from 'typeorm';
import { estaAtrasado, intervaloDoMes } from '../common/datas.js';
import { resolverLiquidacao } from '../common/liquidacao.js';
import { AtualizarReceitaDto, CriarReceitaDto, FiltroReceitasDto } from './dto/receita.dto.js';
import { Receita } from './receita.entity.js';

export type ReceitaResposta = Receita & { atrasado: boolean };

@Injectable()
export class ReceitasService {
  constructor(@InjectRepository(Receita) private readonly repositorio: Repository<Receita>) {}

  /**
   * No filtro por mês, uma receita recebida pertence ao mês do recebimento;
   * uma pendente, ao mês da data prevista.
   */
  async listar({ mes, status }: FiltroReceitasDto = {}): Promise<ReceitaResposta[]> {
    let where: FindOptionsWhere<Receita>[] = [status ? { status } : {}];
    if (mes) {
      const periodo = Between(...intervaloDoMes(mes));
      where = [
        { status: 'recebido' as const, dataRecebimento: periodo },
        { status: 'pendente' as const, dataPrevistaPagamento: periodo },
      ].filter((condicao) => !status || condicao.status === status);
    }
    const receitas = await this.repositorio.find({
      where,
      order: { dataPrevistaPagamento: 'ASC', id: 'ASC' },
    });
    return receitas.map((receita) => this.responder(receita));
  }

  async buscar(id: number): Promise<ReceitaResposta> {
    return this.responder(await this.obter(id));
  }

  async criar(dto: CriarReceitaDto): Promise<ReceitaResposta> {
    const { status, data } = resolverLiquidacao('recebido', {
      status: dto.status,
      data: dto.dataRecebimento,
    });
    const receita = this.repositorio.create({ ...dto, status, dataRecebimento: data });
    return this.responder(await this.repositorio.save(receita));
  }

  async atualizar(id: number, dto: AtualizarReceitaDto): Promise<ReceitaResposta> {
    const atual = await this.obter(id);
    const { status, data } = resolverLiquidacao(
      'recebido',
      { status: dto.status, data: dto.dataRecebimento },
      { status: atual.status, data: atual.dataRecebimento },
    );
    const receita = this.repositorio.merge(atual, dto);
    receita.status = status;
    receita.dataRecebimento = data;
    return this.responder(await this.repositorio.save(receita));
  }

  receber(id: number, dataRecebimento?: string): Promise<ReceitaResposta> {
    return this.atualizar(id, { status: 'recebido', dataRecebimento });
  }

  async remover(id: number): Promise<void> {
    await this.repositorio.remove(await this.obter(id));
  }

  private async obter(id: number): Promise<Receita> {
    const receita = await this.repositorio.findOneBy({ id });
    if (!receita) throw new NotFoundException(`Receita ${id} não encontrada`);
    return receita;
  }

  private responder(receita: Receita): ReceitaResposta {
    return {
      ...receita,
      atrasado: estaAtrasado(receita.status === 'pendente', receita.dataPrevistaPagamento),
    };
  }
}
