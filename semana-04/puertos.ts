// Puertos de la biblioteca (práctica 4): las interfaces de las que depende la lógica.
// No cambies estos tipos: las pruebas del docente construyen la biblioteca con ellos.

export interface Libro {
  readonly isbn: string;
  readonly titulo: string;
  readonly ejemplares: number;
}

export interface Prestamo {
  readonly matricula: string;
  readonly isbn: string;
  readonly inicio: Date;
  readonly vence: Date;
}

/** Dónde se consultan los libros. */
export interface Catalogo {
  buscar(isbn: string): Libro | undefined;
}

/** Dónde se guardan los préstamos activos. */
export interface RegistroPrestamos {
  /** Préstamos activos de una persona. */
  activosDe(matricula: string): readonly Prestamo[];
  /** Cuántos ejemplares de un libro están prestados ahora. */
  prestadosDe(isbn: string): number;
  guardar(prestamo: Prestamo): void;
  /** Quita el préstamo y lo devuelve; undefined si no existía. */
  quitar(matricula: string, isbn: string): Prestamo | undefined;
}

/** De dónde sale la fecha y hora actual. */
export interface Reloj {
  ahora(): Date;
}

/** Cómo se avisa a la persona. */
export interface Notificador {
  enviar(matricula: string, mensaje: string): void;
}

export interface Dependencias {
  readonly catalogo: Catalogo;
  readonly registro: RegistroPrestamos;
  readonly reloj: Reloj;
  readonly notificador: Notificador;
}

export type MotivoRechazo = "libro-inexistente" | "limite" | "sin-ejemplares";

export type ResultadoPrestamo =
  | { readonly ok: true; readonly prestamo: Prestamo }
  | { readonly ok: false; readonly motivo: MotivoRechazo };

export type ResultadoDevolucion =
  | { readonly ok: true; readonly multa: number }
  | { readonly ok: false; readonly motivo: "sin-prestamo" };
