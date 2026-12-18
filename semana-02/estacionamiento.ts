// Código heredado: calcula el cobro del estacionamiento de la Facultad.
// Lo escribió alguien que ya no está en el equipo. Funciona y está en uso.

// d: día de la semana (0 = domingo, 6 = sábado); e: ¿tiene credencial de estudiante?
export function calc(t: string, m: number, d: number, e: boolean): number {
  let r = 0;
  if (m > 0) {
    if (t === "auto") {
      if (m <= 15) {
        r = 0;
      } else {
        if (d === 0 || d === 6) {
          r = Math.ceil(m / 60) * 10;
        } else {
          r = Math.ceil(m / 60) * 15;
        }
        if (r > 120) {
          r = 120;
        }
        if (e) {
          r = r * 0.5;
        }
      }
    } else if (t === "moto") {
      if (m <= 15) {
        r = 0;
      } else {
        r = Math.ceil(m / 60) * 8;
        if (r > 60) {
          r = 60;
        }
        if (e) {
          r = r * 0.5;
        }
      }
    } else {
      r = 0;
    }
  } else {
    r = -1;
  }
  return r;
}

export type Vehiculo = "auto" | "moto";

export interface Estancia {
  vehiculo: Vehiculo;
  minutos: number;
  dia: number;
  estudiante: boolean;
}

// Punto de entrada que usa el resto del sistema. Su firma no cambia.
export function calcularTarifa(estancia: Estancia): number {
  return calc(estancia.vehiculo, estancia.minutos, estancia.dia, estancia.estudiante);
}
