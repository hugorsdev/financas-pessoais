# Finanças Pessoal: frontend

Interface em Next.js (App Router), React e TypeScript, com CSS Modules.

## Como rodar

Suba primeiro o backend (veja `../backend/README.md`). Depois, nesta pasta:

```bash
npm install
```

```bash
npm run dev
```

Abra http://localhost:3000. Use exatamente esse endereço: a API só aceita essa origem.

A URL da API pode ser alterada com `NEXT_PUBLIC_API_URL` (veja `.env.example`; copie para `.env.local`).

## Telas

- **Início:** resumo do mês escolhido e pendências atrasadas ou que vencem em até 30 dias.
- **Receitas** e **Despesas:** listar, filtrar por status, criar, editar, excluir e marcar como recebido/pago (com a data de hoje; para outra data, use Editar).

Valores são digitados no padrão brasileiro (`1.234,56`) e enviados à API em centavos.

## Verificação

```bash
npm test
```

```bash
npm run lint
```

```bash
npm run build
```
