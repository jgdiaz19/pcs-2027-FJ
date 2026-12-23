// Registro de solicitudes de préstamo que llegan de la terminal de autoservicio.
// Funciona con datos correctos. Con los demás, falla o los acepta sin avisar.
import type { Comprobante, Dependencias, ErrorSolicitud, Resultado, Solicitud } from "./tipos.js";

const MAXIMO_PRESTAMOS = 3;

export function registrarSolicitud(
  texto: string,
  deps: Dependencias,
): Resultado<Comprobante, ErrorSolicitud> {
  const solicitud = JSON.parse(texto) as Solicitud;
  if (!solicitud.matricula) {
    return {
      ok: false,
      error: {
        tipo: "datos-invalidos",
        problemas: [{ campo: "matricula", mensaje: "Falta la matrícula" }],
      },
    };
  }

  const abiertos = deps.prestamosAbiertos(solicitud.matricula);
  if (abiertos + solicitud.ejemplares.length > MAXIMO_PRESTAMOS) {
    return { ok: false, error: { tipo: "limite", disponibles: MAXIMO_PRESTAMOS - abiertos } };
  }

  let folio = "";
  try {
    folio = deps.guardar(solicitud);
  } catch {
    // Que la terminal no se detenga
  }
  return { ok: true, valor: { folio, solicitud } };
}
