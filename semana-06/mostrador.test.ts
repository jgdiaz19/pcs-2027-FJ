// Red de pruebas heredada: 5 pruebas en verde que dejan varias reglas sin cubrir.
// Complétala antes de refactorizar (práctica 6, parte B).
import { describe, expect, it } from "vitest";
import { generarRecibo, resumenDelDia, type Linea, type Pedido } from "./mostrador.js";

const copias: Linea = { producto: "Juego de copias", categoria: "copias", precio: 20, cantidad: 1 };
const engargolado: Linea = {
  producto: "Engargolado",
  categoria: "engargolado",
  precio: 45,
  cantidad: 1,
};

/** Pedido de una persona administrativa, a las 10, sin pasta; cada prueba cambia lo que necesita. */
const pedido = (cambios: Partial<Pedido> = {}): Pedido => ({
  folio: "A-1",
  tipo: "administrativo",
  hora: 10,
  conPasta: false,
  lineas: [copias],
  ...cambios,
});

describe("generarRecibo", () => {
  it("cobra el precio de un producto a una persona administrativa", () => {
    expect(generarRecibo(pedido()).total).toBe(20);
  });

  it("aplica 10 % de descuento a estudiantes", () => {
    expect(generarRecibo(pedido({ tipo: "estudiante" })).total).toBe(18);
  });

  it("resta $15 cuando hay copias y engargolado", () => {
    expect(generarRecibo(pedido({ lineas: [copias, engargolado] })).total).toBe(50);
  });

  it("escribe un renglón por producto", () => {
    expect(generarRecibo(pedido()).renglones).toEqual(["1 x Juego de copias $20.00"]);
  });
});

describe("resumenDelDia", () => {
  it("cuenta los pedidos y suma las ventas", () => {
    const resumen = resumenDelDia([pedido(), pedido({ folio: "A-2" })]);
    expect(resumen).toEqual({ pedidos: 2, ventas: 40, masVendido: "Juego de copias" });
  });
});
