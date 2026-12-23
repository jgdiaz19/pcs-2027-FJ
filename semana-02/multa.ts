// Código heredado: calcula la multa por devolver tarde un libro de la biblioteca.
// Lo escribió alguien que ya no está en el equipo. Funciona y está en uso.

// h: horas de retraso; m: mes (1 = enero, 12 = diciembre); p: ¿es su primer retraso del semestre?
export function calc(t: string, h: number, m: number, p: boolean): number {
  let r = 0;
  if (h > 0) {
    if (t === "estudiante") {
      if (h <= 5) {
        r = 0;
      } else {
        if (m === 7 || m === 12) {
          r = Math.ceil(h / 24) * 3;
        } else {
          r = Math.ceil(h / 24) * 5;
        }
        if (r > 100) {
          r = 100;
        }
        if (p) {
          r = r * 0.5;
        }
      }
    } else if (t === "docente") {
      if (h <= 5) {
        r = 0;
      } else {
        r = Math.ceil(h / 24) * 8;
        if (r > 160) {
          r = 160;
        }
        if (p) {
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

export type TipoUsuario = "estudiante" | "docente";

export interface Retraso {
  usuario: TipoUsuario;
  horas: number;
  mes: number;
  primerRetraso: boolean;
}

// Punto de entrada que usa el resto del sistema. Su firma no cambia.
export function calcularMulta(retraso: Retraso): number {
  return calc(retraso.usuario, retraso.horas, retraso.mes, retraso.primerRetraso);
}
