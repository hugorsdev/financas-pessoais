"use client";

import { type FormEvent, useState } from "react";
import { chamarApi } from "@/lib/api";
import { centavosParaCampo, reaisParaCentavos } from "@/lib/formatos";
import { type Lancamento, lerCampo, type Tipo } from "./tipos";
import estilos from "./ui.module.css";

interface Props {
  tipo: Tipo;
  item: Lancamento | null;
  aoSalvar: () => void;
  aoCancelar: () => void;
}

export function Formulario({ tipo, item, aoSalvar, aoCancelar }: Props) {
  const [status, setStatus] = useState<string>(item?.status ?? "pendente");
  const [erro, setErro] = useState("");
  const [salvando, setSalvando] = useState(false);

  async function salvar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    const formulario = new FormData(evento.currentTarget);
    const texto = (nome: string) => String(formulario.get(nome) ?? "").trim();

    const valorCentavos = reaisParaCentavos(texto("valor"));
    if (valorCentavos === null) {
      setErro("Informe um valor entre R$ 0,01 e R$ 20.000.000,00, como 1.234,56.");
      return;
    }

    const corpo: Record<string, string | number> = { valorCentavos, status };
    for (const campo of tipo.campos) corpo[campo.nome] = texto(campo.nome);
    // A API rejeita data de liquidação em registro pendente.
    const liquidacao = texto(tipo.campoLiquidacao);
    if (status !== "pendente" && liquidacao) corpo[tipo.campoLiquidacao] = liquidacao;

    setSalvando(true);
    setErro("");
    try {
      await chamarApi(item ? `/${tipo.rota}/${item.id}` : `/${tipo.rota}`, {
        metodo: item ? "PATCH" : "POST",
        corpo,
      });
      aoSalvar();
    } catch (falha) {
      setErro((falha as Error).message);
      setSalvando(false);
    }
  }

  return (
    <form className={estilos.formulario} onSubmit={salvar}>
      <h2>
        {item ? "Editar" : "Nova"} {tipo.singular}
      </h2>
      {tipo.campos.map((campo) => (
        <label key={campo.nome} className={estilos.campo}>
          {campo.rotulo}
          <input
            name={campo.nome}
            type={campo.tipo}
            required
            maxLength={campo.tipo === "text" ? 200 : undefined}
            defaultValue={item ? lerCampo(item, campo.nome) : ""}
          />
        </label>
      ))}
      <label className={estilos.campo}>
        Valor (R$)
        <input
          name="valor"
          inputMode="decimal"
          placeholder="0,00"
          required
          defaultValue={item ? centavosParaCampo(item.valorCentavos) : ""}
        />
      </label>
      <label className={estilos.campo}>
        Status
        <select name="status" value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="pendente">Pendente</option>
          <option value={tipo.statusLiquidado}>
            {tipo.statusLiquidado === "pago" ? "Pago" : "Recebido"}
          </option>
        </select>
      </label>
      {status !== "pendente" && (
        <label className={estilos.campo}>
          {tipo.rotuloLiquidacao} (vazio = hoje)
          <input
            name={tipo.campoLiquidacao}
            type="date"
            defaultValue={item ? lerCampo(item, tipo.campoLiquidacao) : ""}
          />
        </label>
      )}
      {erro && (
        <p className={`${estilos.erro} ${estilos.largo}`} role="alert">
          {erro}
        </p>
      )}
      <div className={estilos.acoes}>
        <button type="submit" className={estilos.primario} disabled={salvando}>
          {salvando ? "Salvando…" : "Salvar"}
        </button>
        <button type="button" className={estilos.botao} onClick={aoCancelar}>
          Cancelar
        </button>
      </div>
    </form>
  );
}
