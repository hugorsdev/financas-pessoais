import { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { AppModule } from '../src/app.module.js';
import { configurarApp } from '../src/app.setup.js';

describe('API (e2e)', () => {
  let app: INestApplication;
  const api = () => request(app.getHttpServer());

  beforeEach(async () => {
    const modulo = await Test.createTestingModule({ imports: [AppModule] }).compile();
    app = modulo.createNestApplication();
    configurarApp(app);
    await app.init();
  });

  afterEach(() => app.close());

  const casos = [
    {
      rota: 'receitas',
      acao: 'receber',
      liquidado: 'recebido',
      campoData: 'dataRecebimento',
      campoResumo: 'recebido',
      corpo: {
        descricao: 'Trabalho',
        cliente: 'Cliente',
        valorCentavos: 1000,
        dataTrabalho: '2020-01-02',
        dataPrevistaPagamento: '2020-01-10',
      },
    },
    {
      rota: 'despesas',
      acao: 'pagar',
      liquidado: 'pago',
      campoData: 'dataPagamento',
      campoResumo: 'pago',
      corpo: { descricao: 'Conta', categoria: 'Casa', valorCentavos: 1000, vencimento: '2020-01-10' },
    },
  ];

  describe.each(casos)('$rota', ({ rota, acao, liquidado, campoData, campoResumo, corpo }) => {
    it('cria, lista, filtra, atualiza, liquida e exclui', async () => {
      const { body: criado } = await api().post(`/api/${rota}`).send(corpo).expect(201);
      expect(criado).toMatchObject({ status: 'pendente', atrasado: true, [campoData]: null });

      const lista = await api().get(`/api/${rota}?mes=2020-01&status=pendente`).expect(200);
      expect(lista.body).toHaveLength(1);
      await api().get(`/api/${rota}?mes=2020-02`).expect(200, []);

      await api()
        .patch(`/api/${rota}/${criado.id}`)
        .send({ valorCentavos: 2500 })
        .expect(200)
        .expect(({ body }) => expect(body.valorCentavos).toBe(2500));

      // Pago/recebido em fevereiro passa a contar em fevereiro.
      await api()
        .patch(`/api/${rota}/${criado.id}/${acao}`)
        .send({ [campoData]: '2020-02-03' })
        .expect(200)
        .expect(({ body }) => expect(body).toMatchObject({ status: liquidado, atrasado: false }));

      const resumo = await api().get('/api/resumo?mes=2020-02').expect(200);
      expect(resumo.body[campoResumo]).toBe(2500);

      await api()
        .patch(`/api/${rota}/${criado.id}`)
        .send({ status: 'pendente' })
        .expect(200)
        .expect(({ body }) => expect(body[campoData]).toBeNull());

      await api().delete(`/api/${rota}/${criado.id}`).expect(204);
      await api().get(`/api/${rota}/${criado.id}`).expect(404);
    });

    it('rejeita entradas inválidas', async () => {
      for (const invalido of [
        { valorCentavos: 0 },
        { valorCentavos: 10.5 },
        { valorCentavos: '100' },
        { descricao: '   ' },
        { descricao: null },
        { [campoData]: '2020-02-30' },
        { status: 'pendente', [campoData]: '2020-01-01' },
        { campoInexistente: 1 },
      ]) {
        await api().post(`/api/${rota}`).send({ ...corpo, ...invalido }).expect(400);
      }
      const { body } = await api().post(`/api/${rota}`).send(corpo).expect(201);
      await api().patch(`/api/${rota}/${body.id}`).send({ descricao: null }).expect(400);
      await api().get(`/api/${rota}?mes=2020-13`).expect(400);
    });
  });

  it('exige o mês no resumo', () => api().get('/api/resumo').expect(400));
});
