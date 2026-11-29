# Finanças Pessoal

Aplicação para acompanhar o dinheiro de quem trabalha por projetos: registre o que há a receber por cada trabalho e as contas a pagar, e veja quanto entrou, quanto saiu, o que está pendente ou atrasado e qual é o saldo do mês.

## Funcionalidades

- **Início:** recebido, a receber, pago, a pagar, saldo realizado e saldo previsto do mês escolhido, além das pendências atrasadas ou que vencem em até 30 dias.
- **Receitas:** cadastrar, editar, excluir, filtrar por status e marcar como recebido.
- **Despesas:** cadastrar, editar, excluir, filtrar por status e marcar como pago.

## Tecnologias

| Parte | Tecnologias |
| --- | --- |
| Backend | Node.js, NestJS 12, TypeScript, TypeORM, SQLite em memória |
| Frontend | Next.js 16 (App Router), React 19, TypeScript, CSS Modules |
| Testes | Vitest |

## Estrutura

```text
.
├── backend/    API REST (porta 3001)
└── frontend/   interface web (porta 3000)
```

## Pré-requisitos

- Node.js 22.12 ou superior (o gerador de código do NestJS pede 22.22.3+ ou 24.15+)
- npm
- Git

## Como executar

Clone o repositório:

```bash
git clone https://github.com/hugorsdev/financas-pessoais.git
```

```bash
cd financas-pessoais
```

O backend e o frontend rodam ao mesmo tempo, **cada um em um terminal**. Comece pelo backend. Os comandos abaixo partem da raiz do projeto.

### 1. Backend

```bash
cd backend
```

```bash
npm install
```

```bash
npm run start:dev
```

- API: http://localhost:3001/api
- Documentação (Swagger): http://localhost:3001/api/docs

### 2. Frontend

Em outro terminal:

```bash
cd frontend
```

```bash
npm install
```

```bash
npm run dev
```

Abra http://localhost:3000. Use exatamente esse endereço, pois a API só aceita essa origem.

Para encerrar qualquer um dos dois, pressione `Ctrl+C` no terminal correspondente.

## Configuração

Nada precisa ser configurado para rodar localmente.

| Variável | Onde | Padrão | Efeito |
| --- | --- | --- | --- |
| `PORT` | backend | `3001` | Porta da API |
| `HOST` | backend | `127.0.0.1` | Interface de rede da API |
| `SEED` | backend | ligado | `false` inicia sem os dados de exemplo |
| `NEXT_PUBLIC_API_URL` | frontend | `http://localhost:3001/api` | Endereço da API |

As variáveis do backend são lidas do ambiente (ele não carrega arquivos `.env`). Por exemplo, para iniciar sem dados de exemplo:

```bash
SEED=false npm run start:dev
```

No frontend, copie `.env.example` para `.env.local` e ajuste o valor. Se mudar a porta da API, atualize `NEXT_PUBLIC_API_URL`.

## Testes e verificação

No backend:

```bash
npm test
```

```bash
npm run test:e2e
```

```bash
npm run lint
```

```bash
npm run build
```

No frontend:

```bash
npm test
```

```bash
npm run lint
```

```bash
npm run build
```

## Limitações atuais

- **Os dados são perdidos quando o backend reinicia**, porque o banco fica em memória.
- Não há autenticação: a aplicação é para uso local, por uma única pessoa. Não a exponha na internet.

## Mais detalhes

- [Backend](backend/README.md): endpoints e regras de negócio
- [Frontend](frontend/README.md): telas e comportamento
- Prompts usados na criação: [backend](backend/PROMPT.md) e [frontend](frontend/PROMPT.md)
