import type { Metadata } from "next";
import { Lancamentos } from "@/components/Lancamentos";
import { TIPO_RECEITA } from "@/components/tipos";

export const metadata: Metadata = { title: "Receitas · Finanças Pessoal" };

export default function Pagina() {
  return <Lancamentos tipo={TIPO_RECEITA} />;
}
