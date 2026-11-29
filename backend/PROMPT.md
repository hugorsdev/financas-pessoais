# Prompt: backend do Finanças Pessoal

## Sobre o projeto

**Finanças Pessoal** é uma aplicação para acompanhar o dinheiro de quem trabalha por projetos. Nela eu registro o que tenho a receber por cada trabalho e as contas que preciso pagar, e vejo quanto entrou, quanto saiu, o que está pendente ou atrasado e qual é o saldo do mês.

## Prompt

```text
Crie o backend do projeto "Finanças Pessoal" na pasta backend deste repositório, usando Node.js, NestJS e TypeScript em modo strict.

Objetivo: registrar o que recebo por trabalhos realizados e os gastos que preciso pagar. Uso pessoal, um único usuário, sem autenticação nesta fase.

Banco de dados: em memória, com TypeORM e SQLite (":memory:"), preparado para trocar por PostgreSQL depois. Os dados podem se perder ao reiniciar. Inclua dados fictícios de exemplo.

Entidades:
- Receita: descrição, cliente, valor, data do trabalho, data prevista de pagamento, data do recebimento (opcional), status (pendente | recebido).
- Despesa: descrição, categoria, valor, vencimento, data do pagamento (opcional), status (pendente | pago).

Regras:
- Valores em centavos (inteiro) e sempre maiores que zero.
- "Atrasado" é calculado (pendente com data vencida), não é gravado.
- Datas no formato AAAA-MM-DD.

API (prefixo /api):
- CRUD de /receitas e /despesas, com filtro por mês e status.
- PATCH para marcar como recebido ou pago.
- GET /resumo?mes=AAAA-MM: total recebido, a receber, pago, a pagar, saldo realizado e saldo previsto.

Qualidade: um módulo por domínio, DTOs com class-validator, ValidationPipe global, CORS para http://localhost:3000, porta 3001, documentação Swagger em /api/docs, testes das regras do resumo e um teste e2e do CRUD. README com instruções.

Entrega: instale, rode os testes e o build, suba o servidor e mostre que os endpoints respondem.
```
