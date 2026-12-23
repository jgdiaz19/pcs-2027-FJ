import { describe, expect, it } from "vitest";
import { crearBase } from "./base.js";
import { claveDeFirma } from "./config.js";
import { Portal, type Sesion } from "./portal.js";

const ANDREA: Sesion = { idUsuario: 1, tipo: "Estudiante" };
const JOSE: Sesion = { idUsuario: 6, tipo: "Administrativo" };

function abrirPortal() {
  const base = crearBase();
  const fallas: { mensaje: string; causa: unknown }[] = [];
  const portal = new Portal(base, (mensaje, causa) => {
    fallas.push({ mensaje, causa });
  });
  return { portal, base, fallas };
}

describe("Portal", () => {
  it("busca por una parte del título, en orden alfabético", () => {
    const { portal } = abrirPortal();
    const resultado = portal.buscarLibros("Bases");
    expect(resultado.ok && resultado.valor.map((libro) => libro.titulo)).toEqual([
      "Fundamentos de Bases de Datos",
      "Sistemas de Bases de Datos",
    ]);
  });

  it("ordena por precio", () => {
    const { portal } = abrirPortal();
    const resultado = portal.buscarLibros("", "precio");
    expect(resultado.ok && resultado.valor.map((libro) => libro.precio)).toEqual([
      300, 650, 780, 850,
    ]);
  });

  it("muestra a una persona su propio préstamo", () => {
    const { portal } = abrirPortal();
    expect(portal.verPrestamo(ANDREA, 10)).toMatchObject({
      ok: true,
      valor: { idPrestamo: 10, titulo: "Refactoring", vence: "2027-04-26" },
    });
  });

  it("pide iniciar sesión para ver un préstamo", () => {
    const { portal } = abrirPortal();
    expect(portal.verPrestamo(undefined, 10)).toMatchObject({ error: { tipo: "no-autorizado" } });
  });

  it("el personal administrativo condona una multa", () => {
    const { portal, base } = abrirPortal();
    expect(portal.condonarMulta(JOSE, 20)).toEqual({ ok: true, valor: "condonada" });
    expect(base.prepare("SELECT pagada FROM multas WHERE id_multa = 20").get()).toEqual({
      pagada: 1,
    });
  });

  it("lee la clave de firma del entorno", () => {
    const clave = "clave-de-prueba-con-treinta-y-dos-caracteres";
    expect(claveDeFirma({ CLAVE_FIRMA: clave })).toBe(clave);
  });
});
