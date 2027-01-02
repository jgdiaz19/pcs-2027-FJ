import type { PGlite } from "@electric-sql/pglite";
import type { RepositorioPrestamos } from "../aplicacion/puertos.js";
import type { EstadoBicicleta, Prestamo } from "../dominio/prestamo.js";

const COLUMNAS = `id, id_persona AS "idPersona", id_bicicleta AS "idBicicleta", inicio`;

export class RepositorioPostgres implements RepositorioPrestamos {
  constructor(private readonly base: PGlite) {}

  async estadoBicicleta(idBicicleta: number): Promise<EstadoBicicleta | undefined> {
    const { rows } = await this.base.query<{ estado: EstadoBicicleta }>(
      `SELECT CASE
         WHEN b.en_mantenimiento THEN 'mantenimiento'
         WHEN EXISTS (SELECT 1 FROM prestamos p WHERE p.id_bicicleta = b.id AND p.devolucion IS NULL)
           THEN 'prestada'
         ELSE 'disponible' END AS estado
       FROM bicicletas b WHERE b.id = $1`,
      [idBicicleta],
    );
    return rows[0]?.estado;
  }

  async situacionPersona(
    idPersona: number,
  ): Promise<{ prestamosAbiertos: number; suspendidaHasta: Date | null } | undefined> {
    const { rows } = await this.base.query<{
      prestamosAbiertos: number;
      suspendidaHasta: Date | null;
    }>(
      `SELECT suspendida_hasta AS "suspendidaHasta",
         (SELECT count(*)::int FROM prestamos p WHERE p.id_persona = u.id AND p.devolucion IS NULL)
           AS "prestamosAbiertos"
       FROM personas u WHERE u.id = $1`,
      [idPersona],
    );
    return rows[0];
  }

  async abrir(idPersona: number, idBicicleta: number, inicio: Date): Promise<Prestamo> {
    const { rows } = await this.base.query<Prestamo>(
      `INSERT INTO prestamos (id_persona, id_bicicleta, inicio) VALUES ($1, $2, $3) RETURNING ${COLUMNAS}`,
      [idPersona, idBicicleta, inicio],
    );
    const [prestamo] = rows;
    if (!prestamo) throw new Error("INSERT no devolvió el préstamo");
    return prestamo;
  }

  async buscarAbierto(idPrestamo: number): Promise<Prestamo | undefined> {
    const { rows } = await this.base.query<Prestamo>(
      `SELECT ${COLUMNAS} FROM prestamos WHERE id = $1 AND devolucion IS NULL`,
      [idPrestamo],
    );
    return rows[0];
  }

  async historial(): Promise<{ bicicletas: number[]; prestamos: { idBicicleta: number }[] }> {
    const bicicletas = await this.base.query<{ id: number }>(
      "SELECT id FROM bicicletas ORDER BY id",
    );
    const prestamos = await this.base.query<{ idBicicleta: number }>(
      `SELECT id_bicicleta AS "idBicicleta" FROM prestamos`,
    );
    return { bicicletas: bicicletas.rows.map((b) => b.id), prestamos: prestamos.rows };
  }

  async cerrar(
    prestamo: Prestamo,
    devolucion: Date,
    suspendidaHasta: Date | null,
  ): Promise<boolean> {
    return this.base.transaction(async (tx) => {
      const { rows } = await tx.query(
        `UPDATE prestamos SET devolucion = $2 WHERE id = $1 AND devolucion IS NULL RETURNING id`,
        [prestamo.id, devolucion],
      );
      if (rows.length === 0) return false;
      await tx.query(`UPDATE personas SET suspendida_hasta = $2 WHERE id = $1`, [
        prestamo.idPersona,
        suspendidaHasta,
      ]);
      return true;
    });
  }
}
