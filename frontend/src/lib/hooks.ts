"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { chamarApi } from "./api";
import { hoje } from "./formatos";

const semAssinatura = () => () => {};

/** Data de hoje no navegador; vazia durante a pré-renderização. */
export function useHoje(): string {
  return useSyncExternalStore(semAssinatura, () => hoje(), () => "");
}

/** Busca um GET da API. Com caminho null, não busca nada. */
export function useDados<T>(caminho: string | null) {
  const [versao, setVersao] = useState(0);
  const [resultado, setResultado] = useState<{ caminho: string; dados?: T; erro?: string }>();

  useEffect(() => {
    if (!caminho) return;
    const controle = new AbortController();
    chamarApi<T>(caminho, { sinal: controle.signal })
      .then((dados) => {
        if (!controle.signal.aborted) setResultado({ caminho, dados });
      })
      .catch((erro: Error) => {
        if (!controle.signal.aborted) setResultado({ caminho, erro: erro.message });
      });
    return () => controle.abort();
  }, [caminho, versao]);

  const recarregar = useCallback(() => setVersao((atual) => atual + 1), []);
  // Ignora o resultado de uma busca anterior enquanto a nova não chega.
  const atual = resultado && resultado.caminho === caminho ? resultado : undefined;

  return { dados: atual?.dados, erro: atual?.erro, carregando: !atual, recarregar };
}
