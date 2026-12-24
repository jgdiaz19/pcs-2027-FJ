import { describe, expect, it } from "vitest";
import { avisoDeMulta } from "./aviso.js";

describe("avisoDeMulta", () => {
  it("informa la multa que calcula el paquete", () => {
    const aviso = avisoDeMulta({ nombre: "Andrea", usuario: "estudiante", horas: 30, mes: 3 });
    expect(aviso).toBe("Andrea: multa de $10.00.");
  });
  it("informa una devolución dentro de la tolerancia", () => {
    const aviso = avisoDeMulta({ nombre: "Miguel", usuario: "docente", horas: 1, mes: 3 });
    expect(aviso).toBe("Miguel: devolución sin multa.");
  });
});
