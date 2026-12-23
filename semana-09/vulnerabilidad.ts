// Tipos para registrar las vulnerabilidades de la práctica 9. No cambies este archivo.

export type Regla = "S1" | "S2" | "S3" | "S4" | "S5" | "S6";

/** Categorías del OWASP Top 10:2025. */
export type Categoria =
  | "A01 Control de acceso"
  | "A02 Configuración"
  | "A03 Cadena de suministro"
  | "A04 Criptografía"
  | "A05 Inyección"
  | "A06 Diseño inseguro"
  | "A07 Autenticación"
  | "A08 Integridad"
  | "A09 Registro y alertas"
  | "A10 Condiciones excepcionales";

export interface Vulnerabilidad {
  /** Regla de seguridad que se incumple. */
  readonly regla: Regla;
  readonly archivo: "src/portal.ts" | "src/config.ts";
  /** Línea del archivo en la rama main. */
  readonly linea: number;
  readonly categoria: Categoria;
  /** Entrada o acción que la aprovecha. */
  readonly ataque: string;
  /** Qué obtiene o qué daña quien ataca. */
  readonly impacto: string;
  /** La detectó el análisis estático de la parte B. */
  readonly laDetectoLaHerramienta: boolean;
}
