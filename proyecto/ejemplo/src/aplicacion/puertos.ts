import type { EstadoBicicleta, Prestamo } from "../dominio/prestamo.js";

export type Reloj = () => Date;

/** Lo que el servicio necesita de la persistencia. La infraestructura lo implementa. */
export interface RepositorioPrestamos {
  estadoBicicleta(idBicicleta: number): Promise<EstadoBicicleta | undefined>;
  situacionPersona(
    idPersona: number,
  ): Promise<{ prestamosAbiertos: number; suspendidaHasta: Date | null } | undefined>;
  abrir(idPersona: number, idBicicleta: number, inicio: Date): Promise<Prestamo>;
  buscarAbierto(idPrestamo: number): Promise<Prestamo | undefined>;
  /** Identificadores de todas las bicicletas y de la bicicleta de cada préstamo, abierto o cerrado. */
  historial(): Promise<{ bicicletas: number[]; prestamos: { idBicicleta: number }[] }>;
  /** Cierra el préstamo y guarda la suspensión en una sola transacción. Devuelve false si ya estaba cerrado. */
  cerrar(prestamo: Prestamo, devolucion: Date, suspendidaHasta: Date | null): Promise<boolean>;
}
