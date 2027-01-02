// Reglas B1 a B5 del préstamo de bicicletas. No conoce la base de datos, la red ni el reloj del sistema.
const MS_POR_HORA = 3_600_000;
const MS_POR_DIA = 24 * MS_POR_HORA;
export const HORAS_DE_PRESTAMO = 4;
export const MAXIMO_DIAS_DE_SUSPENSION = 7;

export interface Prestamo {
  id: number;
  idPersona: number;
  idBicicleta: number;
  inicio: Date;
}

export type EstadoBicicleta = "disponible" | "prestada" | "mantenimiento";

export interface Solicitud {
  bicicleta: EstadoBicicleta;
  prestamosAbiertos: number;
  suspendidaHasta: Date | null;
  ahora: Date;
}

export type Rechazo = "persona-suspendida" | "prestamo-abierto" | "bicicleta-no-disponible";

/** Devuelve el primer motivo de rechazo, en el orden B5, B1, B2, o null si se autoriza. */
export function evaluarSolicitud(s: Solicitud): Rechazo | null {
  if (s.suspendidaHasta && s.ahora < s.suspendidaHasta) return "persona-suspendida";
  if (s.prestamosAbiertos > 0) return "prestamo-abierto";
  if (s.bicicleta !== "disponible") return "bicicleta-no-disponible";
  return null;
}

/** B3 y B4: un día por cada hora iniciada después de las 4 horas, con un máximo de 7. */
export function diasDeSuspension(inicio: Date, devolucion: Date): number {
  const horas = (devolucion.getTime() - inicio.getTime()) / MS_POR_HORA;
  if (!(horas >= 0)) throw new RangeError("La devolución es anterior al préstamo");
  const retraso = Math.max(0, Math.ceil(horas - HORAS_DE_PRESTAMO));
  return Math.min(retraso, MAXIMO_DIAS_DE_SUSPENSION);
}

export function finDeSuspension(devolucion: Date, dias: number): Date | null {
  return dias === 0 ? null : new Date(devolucion.getTime() + dias * MS_POR_DIA);
}
