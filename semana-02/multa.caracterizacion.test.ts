// Pruebas de caracterización: fijan el comportamiento actual del código heredado.
// Deben seguir en verde después de cada refactorización. No las modifiques.
import { describe, expect, it } from "vitest";
import { calcularMulta } from "./multa.js";

const MARZO = 3;
const JULIO = 7;
const DICIEMBRE = 12;

describe("caracterización: estudiantes", () => {
  it("no cobra las primeras 2 horas", () => {
    expect(
      calcularMulta({ usuario: "estudiante", horas: 2, mes: MARZO, primerRetraso: false }),
    ).toBe(0);
  });
  it("cobra $5 por día o fracción en el semestre", () => {
    expect(
      calcularMulta({ usuario: "estudiante", horas: 6, mes: MARZO, primerRetraso: false }),
    ).toBe(5);
    expect(
      calcularMulta({ usuario: "estudiante", horas: 24, mes: MARZO, primerRetraso: false }),
    ).toBe(5);
    expect(
      calcularMulta({ usuario: "estudiante", horas: 25, mes: MARZO, primerRetraso: false }),
    ).toBe(10);
  });
  it("cobra $3 por día o fracción en julio y diciembre", () => {
    expect(
      calcularMulta({ usuario: "estudiante", horas: 60, mes: JULIO, primerRetraso: false }),
    ).toBe(9);
    expect(
      calcularMulta({ usuario: "estudiante", horas: 60, mes: DICIEMBRE, primerRetraso: false }),
    ).toBe(9);
  });
  it("no cobra más de $100", () => {
    expect(
      calcularMulta({ usuario: "estudiante", horas: 600, mes: MARZO, primerRetraso: false }),
    ).toBe(100);
  });
  it("aplica 50 % de descuento al primer retraso, después del tope", () => {
    expect(
      calcularMulta({ usuario: "estudiante", horas: 36, mes: MARZO, primerRetraso: true }),
    ).toBe(5);
    expect(
      calcularMulta({ usuario: "estudiante", horas: 600, mes: MARZO, primerRetraso: true }),
    ).toBe(50);
  });
});

describe("caracterización: docentes", () => {
  it("cobra $8 por día o fracción en cualquier mes", () => {
    expect(calcularMulta({ usuario: "docente", horas: 48, mes: MARZO, primerRetraso: false })).toBe(
      16,
    );
    expect(calcularMulta({ usuario: "docente", horas: 48, mes: JULIO, primerRetraso: false })).toBe(
      16,
    );
  });
  it("no cobra más de $160 y aplica el descuento del primer retraso", () => {
    expect(
      calcularMulta({ usuario: "docente", horas: 900, mes: MARZO, primerRetraso: false }),
    ).toBe(160);
    expect(calcularMulta({ usuario: "docente", horas: 900, mes: MARZO, primerRetraso: true })).toBe(
      80,
    );
  });
});

describe("caracterización: entradas inválidas", () => {
  it("regresa -1 si las horas no son positivas", () => {
    expect(
      calcularMulta({ usuario: "estudiante", horas: 0, mes: MARZO, primerRetraso: false }),
    ).toBe(-1);
    expect(calcularMulta({ usuario: "docente", horas: -5, mes: MARZO, primerRetraso: false })).toBe(
      -1,
    );
  });
});
