// Tipos para la bitácora de depuración de la práctica 11. No cambies este archivo.

export interface Depuracion {
  readonly falla: "F1" | "F2" | "F3" | "F4" | "F5";
  /** Lo que supusiste antes de abrir el depurador. */
  readonly hipotesis: string;
  readonly resultado: "confirmada" | "descartada";
  /** Dónde pusiste el punto de interrupción y qué valor observaste. */
  readonly evidencia: string;
  /** El defecto que produce la falla, no el síntoma. */
  readonly causa: string;
  readonly archivo: "src/app.ts" | "src/prestamos.ts" | "src/repositorio.ts";
  /** Línea del defecto en la rama main. */
  readonly linea: number;
}
