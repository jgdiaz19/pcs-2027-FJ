import { describe, expect, it } from "vitest";
import { registrarSolicitud } from "./solicitudes.js";
import type { Dependencias, Solicitud } from "./tipos.js";

/** Dependencias de prueba. Cada prueba cambia solo lo que necesita. */
function dependencias(cambios: Partial<Dependencias> = {}) {
  const guardadas: Solicitud[] = [];
  const fallas: { mensaje: string; causa: unknown }[] = [];
  const deps: Dependencias = {
    hoy: () => "2027-04-12",
    prestamosAbiertos: () => 0,
    guardar: (solicitud) => {
      guardadas.push(solicitud);
      return `P-${String(guardadas.length)}`;
    },
    registrarFalla: (mensaje, causa) => {
      fallas.push({ mensaje, causa });
    },
    ...cambios,
  };
  return { deps, guardadas, fallas };
}

/** Texto JSON de una solicitud correcta, con los cambios indicados. */
function solicitud(cambios: Record<string, unknown> = {}): string {
  return JSON.stringify({
    matricula: "S24000001",
    ejemplares: ["E-001-2"],
    recoger: "2027-04-13",
    ...cambios,
  });
}

describe("registrarSolicitud", () => {
  it("registra una solicitud correcta y devuelve su folio", () => {
    const { deps, guardadas } = dependencias();
    const resultado = registrarSolicitud(solicitud(), deps);
    expect(resultado).toEqual({
      ok: true,
      valor: {
        folio: "P-1",
        solicitud: { matricula: "S24000001", ejemplares: ["E-001-2"], recoger: "2027-04-13" },
      },
    });
    expect(guardadas).toHaveLength(1);
  });

  it("acepta tres ejemplares si no hay préstamos abiertos", () => {
    const { deps } = dependencias();
    const texto = solicitud({ ejemplares: ["E-001-2", "E-006-1", "E-008-1"] });
    expect(registrarSolicitud(texto, deps).ok).toBe(true);
  });

  it("rechaza una solicitud sin matrícula", () => {
    const { deps } = dependencias();
    expect(registrarSolicitud(solicitud({ matricula: "" }), deps)).toMatchObject({
      ok: false,
      error: { tipo: "datos-invalidos" },
    });
  });

  it("rechaza si se rebasa el máximo de préstamos", () => {
    const { deps, guardadas } = dependencias({ prestamosAbiertos: () => 3 });
    expect(registrarSolicitud(solicitud(), deps)).toEqual({
      ok: false,
      error: { tipo: "limite", disponibles: 0 },
    });
    expect(guardadas).toHaveLength(0);
  });
});
