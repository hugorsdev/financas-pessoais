"use client";

import { useEffect, useRef } from "react";
import estilos from "./ui.module.css";

interface Props {
  mensagem: string;
  ocupado: boolean;
  aoConfirmar: () => void;
  aoCancelar: () => void;
}

export function Confirmacao({ mensagem, ocupado, aoConfirmar, aoCancelar }: Props) {
  const dialogo = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const elemento = dialogo.current;
    elemento?.showModal();
    return () => elemento?.close();
  }, []);

  return (
    <dialog
      ref={dialogo}
      className={estilos.dialogo}
      onCancel={(evento) => {
        evento.preventDefault();
        aoCancelar();
      }}
    >
      <p>{mensagem}</p>
      <div className={estilos.acoes}>
        <button type="button" className={estilos.botao} onClick={aoCancelar} autoFocus>
          Cancelar
        </button>
        <button type="button" className={estilos.perigo} onClick={aoConfirmar} disabled={ocupado}>
          Excluir
        </button>
      </div>
    </dialog>
  );
}
