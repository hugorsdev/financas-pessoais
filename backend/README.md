# Finanças Pessoal: backend

API para registrar o que há a receber por trabalhos e as contas a pagar.
NestJS 12, TypeScript (strict), TypeORM e SQLite em memória.

## Como rodar

Requer Node.js 22.12 ou superior.

```bash
npm install
```

```bash
npm run start:dev
```

- API: http://localhost:3001/api
- Documentação (Swagger): http://localhost:3001/api/docs

| Variável | Padrão | Efeito |
| --- | --- | --- |
| `PORT` | `3001` | Porta do servidor |
| `HOST` | `127.0.0.1` | Interface de rede. A API não tem autenticação: não exponha |
| `SEED` | ligado | `false` inicia sem os dados de exemplo |

**Os dados são perdidos a cada reinício** (banco em memória).

## Endpoints

| Método | Rota |
| --- | --- |
| GET, POST | `/api/receitas`, `/api/despesas` |
| GET, PATCH, DELETE | `/api/receitas/:id`, `/api/despesas/:id` |
| PATCH | `/api/receitas/:id/receber`, `/api/despesas/:id/pagar` |
| GET | `/api/resumo?mes=AAAA-MM` |

Filtros das listas: `?mes=AAAA-MM` e `?status=pendente|recebido|pago`.

## Regras

- Valores em centavos (`valorCentavos`), inteiros, de 1 a 2.000.000.000.
- Datas em `AAAA-MM-DD`.
- `atrasado` é calculado: pendente com data anterior a hoje.
- Um lançamento recebido/pago conta no mês em que foi liquidado; um pendente, no mês previsto.
- `saldoRealizado = recebido - pago`
- `saldoPrevisto = (recebido + aReceber) - (pago + aPagar)`

## Verificação

```bash
npm test
```

```bash
npm run test:e2e
```

```bash
npm run build
```

## PostgreSQL no futuro

Altere `src/database/database.module.ts`, instale o driver `pg` e substitua `synchronize` por migrations.
