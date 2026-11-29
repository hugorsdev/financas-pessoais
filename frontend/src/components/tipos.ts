import type { Despesa, Receita } from "@/lib/api";

export type Lancamento = Receita | Despesa;

export interface CampoTexto {
  nome: string;
  rotulo: string;
  tipo: "text" | "date";
}

/** O que difere entre a tela de receitas e a de despesas. */
export interface Tipo {
  rota: "receitas" | "despesas";
  titulo: string;
  singular: string;
  /** Campos obrigatórios além do valor, com os nomes dos DTOs do backend. */
  campos: CampoTexto[];
  campoVencimento: "dataPrevistaPagamento" | "vencimento";
  campoLiquidacao: "dataRecebimento" | "dataPagamento";
  rotuloLiquidacao: string;
  statusLiquidado: "recebido" | "pago";
  acao: "receber" | "pagar";
  rotuloAcao: string;
}

export const TIPO_RECEITA: Tipo = {
  rota: "receitas",
  titulo: "Receitas",
  singular: "receita",
  campos: [
    { nome: "descricao", rotulo: "Descrição", tipo: "text" },
    { nome: "cliente", rotulo: "Cliente", tipo: "text" },
    { nome: "dataTrabalho", rotulo: "Data do trabalho", tipo: "date" },
    { nome: "dataPrevistaPagamento", rotulo: "Previsão de pagamento", tipo: "date" },
  ],
  campoVencimento: "dataPrevistaPagamento",
  campoLiquidacao: "dataRecebimento",
  rotuloLiquidacao: "Data do recebimento",
  statusLiquidado: "recebido",
  acao: "receber",
  rotuloAcao: "Marcar como recebido",
};

export const TIPO_DESPESA: Tipo = {
  rota: "despesas",
  titulo: "Despesas",
  singular: "despesa",
  campos: [
    { nome: "descricao", rotulo: "Descrição", tipo: "text" },
    { nome: "categoria", rotulo: "Categoria", tipo: "text" },
    { nome: "vencimento", rotulo: "Vencimento", tipo: "date" },
  ],
  campoVencimento: "vencimento",
  campoLiquidacao: "dataPagamento",
  rotuloLiquidacao: "Data do pagamento",
  statusLiquidado: "pago",
  acao: "pagar",
  rotuloAcao: "Marcar como pago",
};

/** Lê um campo de texto pelo nome definido em Tipo. */
export function lerCampo(item: Lancamento, nome: string): string {
  const valor = (item as unknown as Record<string, unknown>)[nome];
  return typeof valor === "string" ? valor : "";
}
