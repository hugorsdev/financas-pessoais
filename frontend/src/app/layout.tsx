import type { Metadata } from "next";
import { Navegacao } from "@/components/Navegacao";
import "./globals.css";

export const metadata: Metadata = {
  title: "Finanças Pessoal",
  description: "Controle do que há a receber por trabalhos e das contas a pagar.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>
        <Navegacao />
        {children}
      </body>
    </html>
  );
}
