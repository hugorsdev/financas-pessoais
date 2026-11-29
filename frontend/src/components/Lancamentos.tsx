"use client";

import { useState } from "react";
import { chamarApi } from "@/lib/api";
import { formatarData, formatarReais } from "@/lib/formatos";
import { useDados } from "@/lib/hooks";
import { Confirmacao } from "./Confirmacao";
import { Carregando, Erro, Vazio } from "./Estado";
import { Formulario } from "./Formulario";
import { type Lancamento, lerCampo, type Tipo } from "./tipos";
import estilos from "./ui.module.css";

export function Lancamentos({ tipo }: { tipo: Tipo }) {
  const [status, setStatus] = useState("");
  // undefined: formulário fechado; null: novo registro.
  const [editando, setEditando] = useState<Lancamento | null | undefined>(undefined);
  const [excluindo, setExcluindo] = useState<Lancamento>();
  const [ocupado, setOcupado] = useState(false);
  const [falha, setFalha] = useState("");

  const { dados, erro, carregando, recarregar } = useDados<Lancamento[]>(
    `/${tipo.rota}${status ? `?status=${status}` : ""}`,
  );

  async function executar(caminho: string, metodo: string, corpo?: unknown) {
    setOcupado(true);
    setFalha("");
    try {
      await chamarApi(caminho, { metodo, corpo });
      recarregar();
    } catch (excecao) {
      setFalha((excecao as Error).message);
    } finally {
      setOcupado(false);
      setExcluindo(undefined);
    }
  }

  function aoSalvar() {
    setEditando(undefined);
    recarregar();
  }

  return (
    <main className={estilos.pagina}>
      <div className={estilos.cabecalho}>
        <h1>{tipo.titulo}</h1>
        <label className={estilos.campo}>
          Status
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="">Todos</option>
            <option value="pendente">Pendentes</option>
            <option value={tipo.statusLiquidado}>
              {tipo.statusLiquidado === "pago" ? "Pagos" : "Recebidos"}
            </option>
          </select>
        </label>
        <button type="button" className={estilos.primario} onClick={() => setEditando(null)}>
          Nova {tipo.singular}
        </button>
      </div>

      {editando !== undefined && (
        <Formulario
          key={editando?.id ?? "novo"}
          tipo={tipo}
          item={editando}
          aoSalvar={aoSalvar}
          aoCancelar={() => setEditando(undefined)}
        />
      )}

      {falha && (
        <p className={estilos.erro} role="alert">
          {falha}
        </p>
      )}

      {carregando ? (
        <Carregando />
      ) : erro ? (
        <Erro mensagem={erro} aoTentar={recarregar} />
      ) : !dados?.length ? (
        <Vazio mensagem={`Nenhuma ${tipo.singular} encontrada.`} />
      ) : (
        <ul className={estilos.lista}>
          {dados.map((item) => {
            const liquidacao = lerCampo(item, tipo.campoLiquidacao);
            return (
              <li key={item.id} className={estilos.item}>
                <div className={estilos.principal}>
                  <strong>{item.descricao}</strong>
                  <p className={estilos.detalhe}>
                    {"cliente" in item ? item.cliente : item.categoria} · vence em{" "}
                    {formatarData(lerCampo(item, tipo.campoVencimento))}
                  </p>
                </div>
                <div className={estilos.lateral}>
                  <strong>{formatarReais(item.valorCentavos)}</strong>
                  <span className={item.atrasado ? estilos.negativo : estilos.detalhe}>
                    {liquidacao
                      ? `${item.status === "pago" ? "Pago" : "Recebido"} em ${formatarData(liquidacao)}`
                      : item.atrasado
                        ? "Atrasado"
                        : "Pendente"}
                  </span>
                </div>
                <div className={estilos.acoes}>
                  {item.status === "pendente" && (
                    <button
                      type="button"
                      className={estilos.botao}
                      disabled={ocupado}
                      onClick={() => executar(`/${tipo.rota}/${item.id}/${tipo.acao}`, "PATCH", {})}
                    >
                      {tipo.rotuloAcao}
                    </button>
                  )}
                  <button type="button" className={estilos.botao} onClick={() => setEditando(item)}>
                    Editar
                  </button>
                  <button type="button" className={estilos.perigo} onClick={() => setExcluindo(item)}>
                    Excluir
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      )}

      {excluindo && (
        <Confirmacao
          mensagem={`Excluir "${excluindo.descricao}" (${formatarReais(excluindo.valorCentavos)})? Não é possível desfazer.`}
          ocupado={ocupado}
          aoCancelar={() => setExcluindo(undefined)}
          aoConfirmar={() => {
            if (editando?.id === excluindo.id) setEditando(undefined);
            void executar(`/${tipo.rota}/${excluindo.id}`, "DELETE");
          }}
        />
      )}
    </main>
  );
}
