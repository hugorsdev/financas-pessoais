# Prompt: frontend do Finanças Pessoal

## Sobre o projeto

**Finanças Pessoal** é uma aplicação para acompanhar o dinheiro de quem trabalha por projetos. Nela eu registro o que tenho a receber por cada trabalho e as contas que preciso pagar, e vejo quanto entrou, quanto saiu, o que está pendente ou atrasado e qual é o saldo do mês.

## Prompt

```text
Crie o frontend do projeto "Finanças Pessoal" na pasta frontend deste repositório, usando Next.js (App Router), React e TypeScript.

Ele consome a API NestJS que está na pasta backend (http://localhost:3001/api, configurável por NEXT_PUBLIC_API_URL). Leia os DTOs do backend antes de começar e não invente campos.

Telas:
- Início: seletor de mês, cartões com recebido, a receber, pago, a pagar e saldo, e lista dos próximos vencimentos e atrasados.
- Receitas: listar, criar, editar, excluir, filtrar por status e marcar como recebido.
- Despesas: o mesmo, marcando como pago.

Requisitos:
- Interface em português do Brasil, valores em R$ e datas em DD/MM/AAAA.
- Converter reais para centavos sem erro de arredondamento.
- Estados de carregamento, vazio e erro; confirmação antes de excluir.
- Layout responsivo (celular e computador), com CSS Modules e sem biblioteca de componentes.

Entrega: rode o lint e o build, suba junto com o backend e teste no navegador o cadastro de uma receita e de uma despesa.
```
