// Red de pruebas heredada: 5 pruebas en verde que dejan varias reglas sin cubrir.
// Complétala antes de refactorizar (práctica 6, parte B).
import { describe, expect, it } from "vitest";
import { generarTicket, resumenDelDia, type Linea, type Pedido } from "./cafeteria.js";

const cafe: Linea = { producto: "Café", categoria: "bebida", precio: 20, cantidad: 1 };
const torta: Linea = { producto: "Torta", categoria: "comida", precio: 45, cantidad: 1 };

/** Pedido de una persona externa, a las 10, para comer aquí; cada prueba cambia lo que necesita. */
const pedido = (cambios: Partial<Pedido> = {}): Pedido => ({
  folio: "A-1",
  tipo: "externo",
  hora: 10,
  paraLlevar: false,
  lineas: [cafe],
  ...cambios,
});

describe("generarTicket", () => {
  it("cobra el precio de un producto a una persona externa", () => {
    expect(generarTicket(pedido()).total).toBe(20);
  });

  it("aplica 10 % de descuento a estudiantes", () => {
    expect(generarTicket(pedido({ tipo: "alumno" })).total).toBe(18);
  });

  it("resta $15 cuando hay bebida y comida", () => {
    expect(generarTicket(pedido({ lineas: [cafe, torta] })).total).toBe(50);
  });

  it("escribe un renglón por producto", () => {
    expect(generarTicket(pedido()).renglones).toEqual(["1 x Café $20.00"]);
  });
});

describe("resumenDelDia", () => {
  it("cuenta los pedidos y suma las ventas", () => {
    const resumen = resumenDelDia([pedido(), pedido({ folio: "A-2" })]);
    expect(resumen).toEqual({ pedidos: 2, ventas: 40, masVendido: "Café" });
  });
});
