// Pruebas de caracterización: fijan el comportamiento actual del código heredado.
// Deben seguir en verde después de cada refactorización. No las modifiques.
import { describe, expect, it } from "vitest";
import { calcularTarifa } from "./estacionamiento.js";

const LUNES = 1;
const SABADO = 6;
const DOMINGO = 0;

describe("caracterización: autos", () => {
  it("no cobra los primeros 10 minutos", () => {
    expect(calcularTarifa({ vehiculo: "auto", minutos: 10, dia: LUNES, estudiante: false })).toBe(
      0,
    );
  });
  it("cobra $15 por hora o fracción entre semana", () => {
    expect(calcularTarifa({ vehiculo: "auto", minutos: 16, dia: LUNES, estudiante: false })).toBe(
      15,
    );
    expect(calcularTarifa({ vehiculo: "auto", minutos: 60, dia: LUNES, estudiante: false })).toBe(
      15,
    );
    expect(calcularTarifa({ vehiculo: "auto", minutos: 61, dia: LUNES, estudiante: false })).toBe(
      30,
    );
  });
  it("cobra $10 por hora o fracción en sábado y domingo", () => {
    expect(calcularTarifa({ vehiculo: "auto", minutos: 150, dia: SABADO, estudiante: false })).toBe(
      30,
    );
    expect(
      calcularTarifa({ vehiculo: "auto", minutos: 150, dia: DOMINGO, estudiante: false }),
    ).toBe(30);
  });
  it("no cobra más de $120 al día", () => {
    expect(calcularTarifa({ vehiculo: "auto", minutos: 600, dia: LUNES, estudiante: false })).toBe(
      120,
    );
  });
  it("aplica 50 % de descuento a estudiantes después del tope", () => {
    expect(calcularTarifa({ vehiculo: "auto", minutos: 90, dia: LUNES, estudiante: true })).toBe(
      15,
    );
    expect(calcularTarifa({ vehiculo: "auto", minutos: 600, dia: LUNES, estudiante: true })).toBe(
      60,
    );
  });
});

describe("caracterización: motos", () => {
  it("cobra $8 por hora o fracción cualquier día", () => {
    expect(calcularTarifa({ vehiculo: "moto", minutos: 120, dia: LUNES, estudiante: false })).toBe(
      16,
    );
    expect(calcularTarifa({ vehiculo: "moto", minutos: 120, dia: SABADO, estudiante: false })).toBe(
      16,
    );
  });
  it("no cobra más de $60 al día y aplica el descuento de estudiante", () => {
    expect(calcularTarifa({ vehiculo: "moto", minutos: 900, dia: LUNES, estudiante: false })).toBe(
      60,
    );
    expect(calcularTarifa({ vehiculo: "moto", minutos: 900, dia: LUNES, estudiante: true })).toBe(
      30,
    );
  });
});

describe("caracterización: entradas inválidas", () => {
  it("regresa -1 si los minutos no son positivos", () => {
    expect(calcularTarifa({ vehiculo: "auto", minutos: 0, dia: LUNES, estudiante: false })).toBe(
      -1,
    );
    expect(calcularTarifa({ vehiculo: "moto", minutos: -5, dia: LUNES, estudiante: false })).toBe(
      -1,
    );
  });
});
