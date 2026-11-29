const moeda = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

export const VALOR_MAXIMO_CENTAVOS = 2_000_000_000;

export function formatarReais(centavos: number): string {
  return moeda.format(centavos / 100);
}

/** 123456 -> "1234,56", para preencher o campo de edição. */
export function centavosParaCampo(centavos: number): string {
  return `${Math.floor(centavos / 100)},${String(centavos % 100).padStart(2, "0")}`;
}

/**
 * Converte texto no padrão brasileiro ("1.234,56") em centavos, sem usar ponto
 * flutuante. Retorna null se o texto for ambíguo ou estiver fora do limite da API.
 */
export function reaisParaCentavos(texto: string): number | null {
  const limpo = texto.replace(/^\s*R\$/, "").trim();
  const partes = /^(\d{1,3}(?:\.\d{3})+|\d+)(?:,(\d{1,2}))?$/.exec(limpo);
  if (!partes) return null;
  const inteiros = Number(partes[1].replaceAll(".", ""));
  const centavos = inteiros * 100 + Number((partes[2] ?? "").padEnd(2, "0"));
  return centavos >= 1 && centavos <= VALOR_MAXIMO_CENTAVOS ? centavos : null;
}

/** "2026-11-05" -> "05/11/2026". Manipula o texto para não sofrer com fuso. */
export function formatarData(data: string): string {
  const [ano, mes, dia] = data.split("-");
  return `${dia}/${mes}/${ano}`;
}

/** Data local de hoje em AAAA-MM-DD. */
export function hoje(agora: Date = new Date()): string {
  const mes = String(agora.getMonth() + 1).padStart(2, "0");
  const dia = String(agora.getDate()).padStart(2, "0");
  return `${agora.getFullYear()}-${mes}-${dia}`;
}

export function somarDias(data: string, dias: number): string {
  const resultado = new Date(`${data}T00:00:00Z`);
  resultado.setUTCDate(resultado.getUTCDate() + dias);
  return resultado.toISOString().slice(0, 10);
}
