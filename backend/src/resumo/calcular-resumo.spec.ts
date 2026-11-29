import { calcularResumo } from './calcular-resumo.js';

describe('calcularResumo', () => {
  it('separa realizado de previsto', () => {
    const resumo = calcularResumo(
      '2026-11',
      [
        { valorCentavos: 100000, status: 'recebido' },
        { valorCentavos: 50000, status: 'pendente' },
      ],
      [
        { valorCentavos: 30000, status: 'pago' },
        { valorCentavos: 20000, status: 'pendente' },
      ],
    );
    expect(resumo).toEqual({
      mes: '2026-11',
      recebido: 100000,
      aReceber: 50000,
      pago: 30000,
      aPagar: 20000,
      saldoRealizado: 70000,
      saldoPrevisto: 100000,
    });
  });

  it('zera um mês sem lançamentos', () => {
    expect(calcularResumo('2026-01', [], [])).toMatchObject({ saldoRealizado: 0, saldoPrevisto: 0 });
  });

  it('permite saldo negativo', () => {
    const resumo = calcularResumo('2026-11', [], [{ valorCentavos: 100, status: 'pago' }]);
    expect(resumo.saldoRealizado).toBe(-100);
  });
});
