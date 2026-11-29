import { dataValida, estaAtrasado, intervaloDoMes } from './datas.js';

describe('datas', () => {
  it('rejeita datas inexistentes e formatos diferentes', () => {
    expect(dataValida('2028-02-29')).toBe(true);
    expect(dataValida('2026-02-29')).toBe(false);
    expect(dataValida('2026-13-01')).toBe(false);
    expect(dataValida('01/11/2026')).toBe(false);
    expect(dataValida('2026-11-01T10:00:00Z')).toBe(false);
  });

  it('calcula o último dia do mês', () => {
    expect(intervaloDoMes('2026-02')).toEqual(['2026-02-01', '2026-02-28']);
    expect(intervaloDoMes('2026-12')).toEqual(['2026-12-01', '2026-12-31']);
  });

  it('considera atrasado só o pendente com data anterior a hoje', () => {
    expect(estaAtrasado(true, '2026-11-09', '2026-11-10')).toBe(true);
    expect(estaAtrasado(true, '2026-11-10', '2026-11-10')).toBe(false);
    expect(estaAtrasado(false, '2026-11-09', '2026-11-10')).toBe(false);
  });
});
