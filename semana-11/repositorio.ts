// Acceso a PostgreSQL. Es la implementación real del puerto Repositorio.
import type { PGlite } from "@electric-sql/pglite";
import type { Multa, NuevoPrestamo, Prestamo, Repositorio } from "./tipos.js";

const COLUMNAS = `id_prestamo AS "idPrestamo", id_usuario AS "idUsuario", id_ejemplar AS "idEjemplar",
  fecha_prestamo AS "fechaPrestamo", fecha_devolucion AS "fechaDevolucion",
  fecha_devolucion_real AS "fechaDevolucionReal"`;

const VALOR_REPETIDO = "23505"; // código de PostgreSQL para unique_violation

const esValorRepetido = (causa: unknown): boolean =>
  causa instanceof Error && "code" in causa && causa.code === VALOR_REPETIDO;

/** Fecha y hora sin zona, como la guarda la columna TIMESTAMP. */
const aTexto = (fecha: Date): string => fecha.toISOString().slice(0, 19);

export class RepositorioPostgres implements Repositorio {
  constructor(private readonly base: PGlite) {}

  async existeUsuario(idUsuario: number): Promise<boolean> {
    const sql = "SELECT 1 FROM usuarios WHERE id_usuario = $1";
    return (await this.base.query(sql, [idUsuario])).rows.length > 0;
  }

  async existeEjemplar(idEjemplar: number): Promise<boolean> {
    const sql = "SELECT 1 FROM ejemplares WHERE id_ejemplar = $1";
    return (await this.base.query(sql, [idEjemplar])).rows.length > 0;
  }

  async contarAbiertos(idUsuario: number): Promise<number> {
    const sql = "SELECT id_prestamo FROM prestamos WHERE id_usuario = $1";
    return (await this.base.query(sql, [idUsuario])).rows.length;
  }

  async abiertosDe(idUsuario: number): Promise<Prestamo[]> {
    const sql = `SELECT ${COLUMNAS} FROM prestamos
      WHERE id_usuario = $1 AND fecha_devolucion_real IS NULL ORDER BY fecha_devolucion`;
    return (await this.base.query<Prestamo>(sql, [idUsuario])).rows;
  }

  async insertar(nuevo: NuevoPrestamo): Promise<Prestamo | undefined> {
    const sql = `INSERT INTO prestamos (id_usuario, id_ejemplar, fecha_prestamo, fecha_devolucion)
      VALUES ($1, $2, $3, $4) RETURNING ${COLUMNAS}`;
    const valores = [nuevo.idUsuario, nuevo.idEjemplar, aTexto(nuevo.inicio), aTexto(nuevo.vence)];
    try {
      return (await this.base.query<Prestamo>(sql, valores)).rows[0];
    } catch (causa) {
      // El índice prestamo_abierto_por_ejemplar impide prestar dos veces el mismo ejemplar.
      if (esValorRepetido(causa)) return undefined;
      throw causa;
    }
  }

  async buscar(idPrestamo: number): Promise<Prestamo | undefined> {
    const sql = `SELECT ${COLUMNAS} FROM prestamos WHERE id_prestamo = $1`;
    return (await this.base.query<Prestamo>(sql, [idPrestamo])).rows[0];
  }

  async registrarDevolucion(idPrestamo: number, fecha: Date): Promise<Prestamo | undefined> {
    const sql = `UPDATE prestamos SET fecha_devolucion_real = $2
      WHERE id_prestamo = $1 RETURNING ${COLUMNAS}`;
    return (await this.base.query<Prestamo>(sql, [idPrestamo, aTexto(fecha)])).rows[0];
  }

  async multasPendientes(idUsuario: number): Promise<Multa[]> {
    const sql = `SELECT m.id_multa AS "idMulta", m.monto
      FROM multas m JOIN prestamos p USING (id_prestamo)
      WHERE p.id_usuario = $1 AND NOT m.pagada ORDER BY m.id_multa`;
    return (await this.base.query<Multa>(sql, [idUsuario])).rows;
  }
}
