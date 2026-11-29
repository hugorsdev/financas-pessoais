/** Data local de hoje em AAAA-MM-DD. */
export function hoje(agora: Date = new Date()): string {
  const mes = String(agora.getMonth() + 1).padStart(2, '0');
  const dia = String(agora.getDate()).padStart(2, '0');
  return `${agora.getFullYear()}-${mes}-${dia}`;
}

export function dataValida(valor: unknown): boolean {
  if (typeof valor !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(valor)) return false;
  const data = new Date(`${valor}T00:00:00Z`);
  return !Number.isNaN(data.getTime()) && data.toISOString().startsWith(valor);
}

export function intervaloDoMes(mes: string): [string, string] {
  const [ano, numero] = mes.split('-').map(Number);
  const ultimoDia = new Date(Date.UTC(ano!, numero!, 0)).getUTCDate();
  return [`${mes}-01`, `${mes}-${ultimoDia}`];
}

/** Atrasado = ainda pendente e com a data vencida (vencer hoje não é atraso). */
export function estaAtrasado(pendente: boolean, vencimento: string, referencia = hoje()): boolean {
  return pendente && vencimento < referencia;
}
