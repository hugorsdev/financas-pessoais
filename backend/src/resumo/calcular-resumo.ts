export interface Resumo {
  mes: string;
  recebido: number;
  aReceber: number;
  pago: number;
  aPagar: number;
  saldoRealizado: number;
  saldoPrevisto: number;
}

interface Lancamento {
  valorCentavos: number;
  status: string;
}

function somar(lancamentos: Lancamento[], status: string): number {
  return lancamentos
    .filter((item) => item.status === status)
    .reduce((total, item) => total + item.valorCentavos, 0);
}

/** Recebe os lançamentos já filtrados pelo mês. Todos os valores em centavos. */
export function calcularResumo(mes: string, receitas: Lancamento[], despesas: Lancamento[]): Resumo {
  const recebido = somar(receitas, 'recebido');
  const aReceber = somar(receitas, 'pendente');
  const pago = somar(despesas, 'pago');
  const aPagar = somar(despesas, 'pendente');
  return {
    mes,
    recebido,
    aReceber,
    pago,
    aPagar,
    saldoRealizado: recebido - pago,
    saldoPrevisto: recebido + aReceber - (pago + aPagar),
  };
}
