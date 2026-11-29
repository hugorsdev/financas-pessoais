"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import estilos from "./ui.module.css";

const paginas = [
  { href: "/", nome: "Início" },
  { href: "/receitas", nome: "Receitas" },
  { href: "/despesas", nome: "Despesas" },
];

export function Navegacao() {
  const caminho = usePathname();
  return (
    <header className={estilos.topo}>
      <nav className={estilos.navegacao}>
        <span className={estilos.marca}>Finanças Pessoal</span>
        {paginas.map(({ href, nome }) => (
          <Link
            key={href}
            href={href}
            className={estilos.link}
            aria-current={caminho === href ? "page" : undefined}
          >
            {nome}
          </Link>
        ))}
      </nav>
    </header>
  );
}
