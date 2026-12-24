// Tipos de la API de préstamos (práctica 11). No cambies este archivo.

export interface Prestamo {
  readonly idPrestamo: number;
  readonly idUsuario: number;
  readonly idEjemplar: number;
  /** Fecha y hora sin zona, por ejemplo «2027-05-10T09:00:00». */
  readonly fechaPrestamo: string;
  readonly fechaDevolucion: string;
  /** Vacía mientras el préstamo sigue abierto. */
  readonly fechaDevolucionReal: string | null;
}

export interface NuevoPrestamo {
  readonly idUsuario: number;
  readonly idEjemplar: number;
  readonly inicio: Date;
  readonly vence: Date;
}

export interface Multa {
  readonly idMulta: number;
  readonly monto: number;
}

export type Motivo =
  | "datos-invalidos"
  | "usuario-inexistente"
  | "ejemplar-inexistente"
  | "ejemplar-prestado"
  | "limite"
  | "prestamo-inexistente"
  | "ya-devuelto";

export type Resultado<T> =
  { readonly ok: true; readonly valor: T } | { readonly ok: false; readonly motivo: Motivo };

/** Lo que el servicio necesita de la base de datos. */
export interface Repositorio {
  existeUsuario(idUsuario: number): Promise<boolean>;
  existeEjemplar(idEjemplar: number): Promise<boolean>;
  contarAbiertos(idUsuario: number): Promise<number>;
  abiertosDe(idUsuario: number): Promise<Prestamo[]>;
  /** Devuelve undefined si el ejemplar ya tiene un préstamo abierto. */
  insertar(nuevo: NuevoPrestamo): Promise<Prestamo | undefined>;
  buscar(idPrestamo: number): Promise<Prestamo | undefined>;
  /** Registra la devolución. Devuelve undefined si el préstamo no existe o ya se había devuelto. */
  registrarDevolucion(idPrestamo: number, fecha: Date): Promise<Prestamo | undefined>;
  multasPendientes(idUsuario: number): Promise<Multa[]>;
}

export type Reloj = () => Date;
