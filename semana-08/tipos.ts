// Tipos y puertos del registro de solicitudes (práctica 8).
// No cambies este archivo: las pruebas del docente construyen el módulo con estos tipos.

/** Solicitud de préstamo que ya pasó todas las validaciones. */
export interface Solicitud {
  readonly matricula: string;
  /** Códigos de los ejemplares, por ejemplo E-001-2. */
  readonly ejemplares: readonly string[];
  /** Día en que la persona recoge los ejemplares, en formato AAAA-MM-DD. */
  readonly recoger: string;
}

export interface Problema {
  /** Campo con el problema; «solicitud» si afecta al mensaje completo. */
  readonly campo: string;
  readonly mensaje: string;
}

/** Errores esperados: quien llama debe decidir qué hacer con cada uno. */
export type ErrorSolicitud =
  | { readonly tipo: "json-invalido" }
  | { readonly tipo: "datos-invalidos"; readonly problemas: readonly Problema[] }
  | { readonly tipo: "limite"; readonly disponibles: number }
  | { readonly tipo: "no-disponible" };

export type Resultado<T, E> =
  { readonly ok: true; readonly valor: T } | { readonly ok: false; readonly error: E };

export interface Comprobante {
  readonly folio: string;
  readonly solicitud: Solicitud;
}

/** El almacén no respondió: es una falla del entorno, no de los datos. */
export class ErrorAlmacen extends Error {
  override readonly name = "ErrorAlmacen";
}

export interface Dependencias {
  /** Fecha de hoy en formato AAAA-MM-DD. */
  hoy(): string;
  /** Préstamos abiertos de una persona: un entero de 0 a 3. */
  prestamosAbiertos(matricula: string): number;
  /** Guarda la solicitud y devuelve su folio. Lanza ErrorAlmacen si no puede guardarla. */
  guardar(solicitud: Solicitud): string;
  /** Registra una falla para quien mantiene el sistema. La persona usuaria no la ve. */
  registrarFalla(mensaje: string, causa: unknown): void;
}
