import { describe, expect, it } from "vitest";
import { Reembolsos, type Solicitud } from "./reembolsos.js";

const solicitud = (cambios: Partial<Solicitud> = {}): Solicitud => ({
  folio: "R-1",
  pagado: 400,
  diasAntes: 10,
  beca: false,
  canceladoPorOrganizador: false,
  ...cambios,
});

describe("Reembolsos", () => {
  it("devuelve todo menos la comisión con 10 días de anticipación", () => {
    expect(new Reembolsos().procesar(solicitud())).toEqual({ ok: true, monto: 350 });
  });

  it("devuelve la mitad menos la comisión con 5 días", () => {
    expect(new Reembolsos().procesar(solicitud({ diasAntes: 5 }))).toEqual({
      ok: true,
      monto: 150,
    });
  });

  it("devuelve 80 % menos la comisión a quien tiene beca, con 5 días", () => {
    const resultado = new Reembolsos().procesar(solicitud({ diasAntes: 5, beca: true }));
    expect(resultado).toEqual({ ok: true, monto: 270 });
  });

  it("no cobra comisión si cancela la organización", () => {
    const resultado = new Reembolsos().procesar(solicitud({ canceladoPorOrganizador: true }));
    expect(resultado).toEqual({ ok: true, monto: 400 });
  });

  it("rechaza un pago de 0", () => {
    expect(() => new Reembolsos().procesar(solicitud({ pagado: 0 }))).toThrow(RangeError);
  });

  it("suma los reembolsos", () => {
    const reembolsos = new Reembolsos();
    reembolsos.procesar(solicitud());
    reembolsos.procesar(solicitud({ folio: "R-2", diasAntes: 5 }));
    expect(reembolsos.total()).toBe(500);
  });
});
