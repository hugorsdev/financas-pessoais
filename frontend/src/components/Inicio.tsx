"use client";

import Link from "next/link";
import { useState } from "react";
import type { Despesa, Receita, Resumo } from "@/lib/api";
import { formatarData, formatarReais, somarDias } from "@/lib/formatos";
import { useDados, useHoje } from "@/lib/hooks";
import { Carregando, Erro, Vazio } from "./Estado";
import estilos from "./ui.module.css";

const DIAS_A_FRENTE = 30;

function Cartao({ rotulo, valor, sinal }: { rotulo: string; valor: number; sinal?: boolean }) {
  const cor = sinal ? (valor < 0 ? estilos.negativo : estilos.positivo) : "";
  return (
    <div className={estilos.cartao}>
      <p className={estilos.rotulo}>{rotulo}</p>
      <p className={`${estilos.valor} ${cor}`}>{formatarReais(valor)}</p>
    </div>
  );
}

function ResumoDoMes({ mes }: { mes: string }) {
  const { dados, erro, carregando, recarregar } = useDados<Resumo>(
    mes ? `/resumo?mes=${mes}` : null,
  );
  if (carregando) return <Carregando />;
  if (erro || !dados) return <Erro mensagem={erro ?? "Sem dados."} aoTentar={recarregar} />;
  return (
    <div className={estilos.cartoes}>
      <Cartao rotulo="Recebido" valor={dados.recebido} />
      <Cartao rotulo="A receber" valor={dados.aReceber} />
      <Cartao rotulo="Pago" valor={dados.pago} />
      <Cartao rotulo="A pagar" valor={dados.aPagar} />
      <Cartao rotulo="Saldo realizado" valor={dados.saldoRealizado} sinal />
      <Cartao rotulo="Saldo previsto" valor={dados.saldoPrevisto} sinal />
    </div>
  );
}

/** Pendentes atrasados e os que vencem nos próximos dias, de qualquer mês. */
function Vencimentos() {
  const hoje = useHoje();
  const receitas = useDados<Receita[]>("/receitas?status=pendente");
  const despesas = useDados<Despesa[]>("/despesas?status=pendente");

  if (!hoje || receitas.carregando || despesas.carregando) return <Carregando />;
  const erro = receitas.erro ?? despesas.erro;
  if (erro) {
    return (
      <Erro
        mensagem={erro}
        aoTentar={() => {
          receitas.recarregar();
          despesas.recarregar();
        }}
      />
    );
  }

  const limite = somarDias(hoje, DIAS_A_FRENTE);
  const itens = [
    ...(receitas.dados ?? []).map((r) => ({
      chave: `r${r.id}`,
      href: "/receitas",
      tipo: "A receber",
      data: r.dataPrevistaPagamento,
      ...r,
    })),
    ...(despesas.dados ?? []).map((d) => ({
      chave: `d${d.id}`,
      href: "/despesas",
      tipo: "A pagar",
      data: d.vencimento,
      ...d,
    })),
  ]
    .filter((item) => item.data <= limite)
    .sort((a, b) => a.data.localeCompare(b.data));

  if (!itens.length) return <Vazio mensagem="Nada atrasado nem a vencer nos próximos 30 dias." />;

  return (
    <ul className={estilos.lista}>
      {itens.map((item) => (
        <li key={item.chave} className={estilos.item}>
          <div className={estilos.principal}>
            <Link href={item.href}>
              <strong>{item.descricao}</strong>
            </Link>
            <p className={estilos.detalhe}>
              {item.tipo} · {formatarData(item.data)}
            </p>
          </div>
          <div className={estilos.lateral}>
            <strong>{formatarReais(item.valorCentavos)}</strong>
            <span className={item.atrasado ? estilos.negativo : estilos.detalhe}>
              {item.atrasado ? "Atrasado" : "A vencer"}
            </span>
          </div>
        </li>
      ))}
    </ul>
  );
}

export function Inicio() {
  const hoje = useHoje();
  const [escolhido, setEscolhido] = useState("");
  const mes = escolhido || hoje.slice(0, 7);

  return (
    <main className={estilos.pagina}>
      <div className={estilos.cabecalho}>
        <h1>Início</h1>
        <label className={estilos.campo}>
          Mês
          <input type="month" value={mes} onChange={(e) => setEscolhido(e.target.value)} />
        </label>
      </div>
      <ResumoDoMes mes={mes} />
      <h2>Próximos vencimentos e atrasados</h2>
      <Vencimentos />
    </main>
  );
}
