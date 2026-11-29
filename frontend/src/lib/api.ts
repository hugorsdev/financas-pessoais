export const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001/api";

export interface Receita {
  id: number;
  descricao: string;
  cliente: string;
  valorCentavos: number;
  dataTrabalho: string;
  dataPrevistaPagamento: string;
  dataRecebimento: string | null;
  status: "pendente" | "recebido";
  atrasado: boolean;
}

export interface Despesa {
  id: number;
  descricao: string;
  categoria: string;
  valorCentavos: number;
  vencimento: string;
  dataPagamento: string | null;
  status: "pendente" | "pago";
  atrasado: boolean;
}

export interface Resumo {
  mes: string;
  recebido: number;
  aReceber: number;
  pago: number;
  aPagar: number;
  saldoRealizado: number;
  saldoPrevisto: number;
}

export async function chamarApi<T>(
  caminho: string,
  opcoes: { metodo?: string; corpo?: unknown; sinal?: AbortSignal } = {},
): Promise<T> {
  const { metodo = "GET", corpo, sinal } = opcoes;
  let resposta: Response;
  try {
    resposta = await fetch(`${API_URL}${caminho}`, {
      method: metodo,
      headers: corpo === undefined ? undefined : { "Content-Type": "application/json" },
      body: corpo === undefined ? undefined : JSON.stringify(corpo),
      cache: "no-store",
      signal: sinal,
    });
  } catch {
    throw new Error("Não foi possível conectar à API. Verifique se o backend está rodando.");
  }
  if (!resposta.ok) {
    const erro = (await resposta.json().catch(() => null)) as { message?: string | string[] } | null;
    const mensagem = [erro?.message ?? `Erro ${resposta.status}`].flat().join("; ");
    throw new Error(mensagem);
  }
  return (resposta.status === 204 ? undefined : await resposta.json()) as T;
}
