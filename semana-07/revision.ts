// Tipos para registrar los hallazgos de una revisión de código (práctica 7).
// No modifiques este archivo: las pruebas del docente lo usan.

export type Categoria = "funcionalidad" | "diseño" | "pruebas" | "legibilidad" | "seguridad";

/**
 * bloqueante: debe corregirse antes de fusionar.
 * sugerencia: mejora el código; la decide quien lo escribió.
 * detalle: menor, no detiene la fusión.
 * pregunta: falta información para opinar.
 */
export type Severidad = "bloqueante" | "sugerencia" | "detalle" | "pregunta";

export interface Hallazgo {
  /** Línea de src/reembolsos.ts en la versión que se revisa (commit de main). */
  linea: number;
  categoria: Categoria;
  severidad: Severidad;
  /** El comentario como lo leería quien escribió el código: qué pasa, con qué entrada y por qué. */
  comentario: string;
}

export interface HallazgoIA extends Hallazgo {
  veredicto: "acierto" | "falso-positivo";
  /** Cómo lo comprobaste: regla, prueba o entrada concreta. */
  razon: string;
}
