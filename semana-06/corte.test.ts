// Pruebas del corte del mostrador (práctica 6, parte E). Deben seguir en verde después de cada cambio.
import { describe, expect, it } from "vitest";
import { foliosRepetidos, foliosSinPago, mayorVenta, ventasPorProducto } from "./corte.js";

describe("corte del mostrador", () => {
  it("C1: devuelve los folios sin pago en el orden en que se emitieron", () => {
    expect(foliosSinPago(["A-3", "A-1", "A-2"], ["A-1"])).toEqual(["A-3", "A-2"]);
  });

  it("C1: conserva las repeticiones de un folio sin pago", () => {
    expect(foliosSinPago(["A-1", "A-1"], [])).toEqual(["A-1", "A-1"]);
  });

  it("C2: devuelve cada aparición después de la primera", () => {
    expect(foliosRepetidos(["A-1", "A-2", "A-1", "A-1"])).toEqual(["A-1", "A-1"]);
  });

  it("C3: suma los importes por producto", () => {
    const ventas = [
      { producto: "Copias", importe: 20 },
      { producto: "Engargolado", importe: 45 },
      { producto: "Copias", importe: 10 },
    ];
    expect([...ventasPorProducto(ventas)]).toEqual([
      ["Copias", 30],
      ["Engargolado", 45],
    ]);
  });

  it("C4: en un empate devuelve la venta que se registró primero", () => {
    const primera = { producto: "Copias", importe: 45 };
    expect(mayorVenta([primera, { producto: "Engargolado", importe: 45 }])).toBe(primera);
  });

  it("C4: sin ventas devuelve undefined", () => {
    expect(mayorVenta([])).toBeUndefined();
  });
});
