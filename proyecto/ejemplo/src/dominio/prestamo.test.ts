import { describe, expect, it } from "vitest";
import { diasDeSuspension, evaluarSolicitud, finDeSuspension, type Solicitud } from "./prestamo.js";

const AHORA = new Date("2027-05-17T10:00:00Z");
const solicitud = (cambios: Partial<Solicitud> = {}): Solicitud => ({
  bicicleta: "disponible",
  prestamosAbiertos: 0,
  suspendidaHasta: null,
  ahora: AHORA,
  ...cambios,
});

describe("evaluarSolicitud", () => {
  it("autoriza a una persona sin préstamos y una bicicleta disponible", () => {
    expect(evaluarSolicitud(solicitud())).toBeNull();
  });

  it("B1: rechaza a quien ya tiene una bicicleta", () => {
    expect(evaluarSolicitud(solicitud({ prestamosAbiertos: 1 }))).toBe("prestamo-abierto");
  });

  it.each(["prestada", "mantenimiento"] as const)("B2: rechaza una bicicleta %s", (bicicleta) => {
    expect(evaluarSolicitud(solicitud({ bicicleta }))).toBe("bicicleta-no-disponible");
  });

  it("B5: rechaza un milisegundo antes del fin de la suspensión y autoriza al cumplirse", () => {
    const despues = new Date(AHORA.getTime() + 1);
    expect(evaluarSolicitud(solicitud({ suspendidaHasta: despues }))).toBe("persona-suspendida");
    expect(evaluarSolicitud(solicitud({ suspendidaHasta: AHORA }))).toBeNull();
  });
});

describe("diasDeSuspension", () => {
  const en = (horas: number, minutos = 0) =>
    diasDeSuspension(AHORA, new Date(AHORA.getTime() + (horas * 60 + minutos) * 60_000));

  it("B3: cuatro horas exactas no generan suspensión", () => {
    expect(en(4)).toBe(0);
  });

  it("B4: cuenta un día por cada hora iniciada de retraso", () => {
    expect(en(4, 1)).toBe(1);
    expect(en(5)).toBe(1);
    expect(en(5, 1)).toBe(2);
  });

  it("B4: el máximo es de siete días", () => {
    expect(en(11)).toBe(7);
    expect(en(30)).toBe(7);
  });

  it("rechaza una devolución anterior al préstamo", () => {
    expect(() => en(-1)).toThrow(RangeError);
  });
});

describe("finDeSuspension", () => {
  it("suma los días a la hora de la devolución, o no hay suspensión", () => {
    expect(finDeSuspension(AHORA, 2)).toEqual(new Date("2027-05-19T10:00:00Z"));
    expect(finDeSuspension(AHORA, 0)).toBeNull();
  });
});
