import { describe, expect, it } from "vitest";
import { centavosParaCampo, formatarData, reaisParaCentavos, somarDias } from "./formatos";

describe("reaisParaCentavos", () => {
  it.each([
    ["10", 1000],
    ["10,5", 1050],
    ["0,01", 1],
    ["19,99", 1999],
    ["1,15", 115],
    ["1.234,56", 123456],
    ["1.234", 123400],
    [" R$ 3.500,00 ", 350000],
    ["20.000.000,00", 2_000_000_000],
  ])("converte %s", (texto, centavos) => {
    expect(reaisParaCentavos(texto)).toBe(centavos);
  });

  it.each(["", "0", "-5", "abc", "12.50", "1,234", "1.23,00", "20.000.000,01"])(
    "rejeita %s",
    (texto) => {
      expect(reaisParaCentavos(texto)).toBeNull();
    },
  );

  it("faz o caminho de volta", () => {
    expect(reaisParaCentavos(centavosParaCampo(100005))).toBe(100005);
  });
});

describe("datas", () => {
  it("formata sem mudar o dia", () => {
    expect(formatarData("2026-01-01")).toBe("01/01/2026");
  });

  it("soma dias atravessando o ano", () => {
    expect(somarDias("2026-12-20", 30)).toBe("2027-01-19");
  });
});
