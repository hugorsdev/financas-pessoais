import type { Metadata } from "next";
import { Lancamentos } from "@/components/Lancamentos";
import { TIPO_DESPESA } from "@/components/tipos";

export const metadata: Metadata = { title: "Despesas · Finanças Pessoal" };

export default function Pagina() {
  return <Lancamentos tipo={TIPO_DESPESA} />;
}
