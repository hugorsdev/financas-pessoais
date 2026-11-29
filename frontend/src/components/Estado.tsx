import estilos from "./ui.module.css";

export function Carregando() {
  return (
    <p className={estilos.estado} role="status">
      Carregando…
    </p>
  );
}

export function Vazio({ mensagem }: { mensagem: string }) {
  return <p className={estilos.estado}>{mensagem}</p>;
}

export function Erro({ mensagem, aoTentar }: { mensagem: string; aoTentar: () => void }) {
  return (
    <div className={estilos.estado} role="alert">
      <p className={estilos.erro}>{mensagem}</p>
      <button type="button" className={estilos.botao} onClick={aoTentar}>
        Tentar novamente
      </button>
    </div>
  );
}
