import { PGlite } from "@electric-sql/pglite";

const ESQUEMA = `
  CREATE TABLE IF NOT EXISTS personas (
    id INTEGER PRIMARY KEY,
    suspendida_hasta TIMESTAMPTZ
  );
  CREATE TABLE IF NOT EXISTS bicicletas (
    id INTEGER PRIMARY KEY,
    en_mantenimiento BOOLEAN NOT NULL DEFAULT false
  );
  CREATE TABLE IF NOT EXISTS prestamos (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    id_persona INTEGER NOT NULL REFERENCES personas,
    id_bicicleta INTEGER NOT NULL REFERENCES bicicletas,
    inicio TIMESTAMPTZ NOT NULL,
    devolucion TIMESTAMPTZ
  );
  -- B1 y B2 también se cumplen si llegan dos peticiones al mismo tiempo.
  CREATE UNIQUE INDEX IF NOT EXISTS una_por_persona ON prestamos (id_persona) WHERE devolucion IS NULL;
  CREATE UNIQUE INDEX IF NOT EXISTS una_por_bicicleta ON prestamos (id_bicicleta) WHERE devolucion IS NULL;
`;

const DATOS = `
  INSERT INTO personas (id) VALUES (1), (2), (3) ON CONFLICT DO NOTHING;
  INSERT INTO bicicletas (id, en_mantenimiento) VALUES (10, false), (11, false), (12, true)
  ON CONFLICT DO NOTHING;
`;

/** Sin carpeta, la base vive en memoria: es lo que usan las pruebas. Los datos son ficticios. */
export async function crearBase(carpeta?: string): Promise<PGlite> {
  const base = await PGlite.create(carpeta ?? "memory://");
  await base.exec(ESQUEMA);
  await base.exec(DATOS);
  return base;
}
