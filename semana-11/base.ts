// Base de datos de la práctica 11. No cambies este archivo.
// Usa PGlite: PostgreSQL compilado para ejecutarse dentro de Node.js, así que no hay nada que instalar aparte.
// Es un subconjunto de biblioteca/01-esquema.sql. Las personas y matrículas son ficticias.
import { PGlite, types } from "@electric-sql/pglite";

const ESQUEMA = `
  CREATE TABLE libros (
    id_libro INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    titulo VARCHAR(180) NOT NULL
  );
  CREATE TABLE ejemplares (
    id_ejemplar INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    id_libro INTEGER NOT NULL REFERENCES libros (id_libro),
    codigo VARCHAR(12) NOT NULL UNIQUE
  );
  CREATE TABLE usuarios (
    id_usuario INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    matricula CHAR(9) UNIQUE CHECK (matricula ~ '^S[0-9]{8}$'),
    nombre VARCHAR(120) NOT NULL,
    tipo_usuario VARCHAR(30) NOT NULL
      CHECK (tipo_usuario IN ('Estudiante', 'Docente', 'Administrativo'))
  );
  CREATE TABLE prestamos (
    id_prestamo INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    id_ejemplar INTEGER NOT NULL REFERENCES ejemplares (id_ejemplar),
    id_usuario INTEGER NOT NULL REFERENCES usuarios (id_usuario),
    fecha_prestamo TIMESTAMP NOT NULL,
    fecha_devolucion TIMESTAMP NOT NULL,
    fecha_devolucion_real TIMESTAMP,
    CHECK (fecha_devolucion >= fecha_prestamo),
    CHECK (fecha_devolucion_real IS NULL OR fecha_devolucion_real >= fecha_prestamo)
  );
  -- Un ejemplar no puede tener dos préstamos abiertos.
  CREATE UNIQUE INDEX prestamo_abierto_por_ejemplar
    ON prestamos (id_ejemplar) WHERE fecha_devolucion_real IS NULL;
  CREATE TABLE multas (
    id_multa INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    id_prestamo INTEGER NOT NULL UNIQUE REFERENCES prestamos (id_prestamo),
    dias_retraso INTEGER NOT NULL CHECK (dias_retraso > 0),
    monto NUMERIC(8,2) NOT NULL CHECK (monto > 0),
    pagada BOOLEAN NOT NULL DEFAULT FALSE
  );
`;

// Andrea (1) devolvió sus tres libros. Carlos (2) tiene un préstamo abierto, dos multas pendientes y una pagada.
// Miguel (3) no ha pedido nada. Los ejemplares 5 a 8 están libres.
const DATOS = `
  TRUNCATE libros, ejemplares, usuarios, prestamos, multas RESTART IDENTITY;
  INSERT INTO libros (titulo) VALUES
    ('Fundamentos de Bases de Datos'), ('Refactoring'), ('Python fluido'), ('Redes de computadoras');
  INSERT INTO ejemplares (id_libro, codigo) VALUES
    (1, 'E-001-1'), (1, 'E-001-2'), (2, 'E-002-1'), (2, 'E-002-2'),
    (3, 'E-003-1'), (3, 'E-003-2'), (4, 'E-004-1'), (4, 'E-004-2');
  INSERT INTO usuarios (matricula, nombre, tipo_usuario) VALUES
    ('S24000001', 'Andrea López', 'Estudiante'),
    ('S24000002', 'Carlos Méndez', 'Estudiante'),
    (NULL, 'Miguel Santos', 'Docente');
  INSERT INTO prestamos
    (id_ejemplar, id_usuario, fecha_prestamo, fecha_devolucion, fecha_devolucion_real) VALUES
    (1, 1, '2027-02-15 10:00', '2027-03-01 10:00', '2027-02-26 12:00'),
    (2, 1, '2027-03-01 10:00', '2027-03-15 10:00', '2027-03-12 09:00'),
    (3, 1, '2027-03-15 10:00', '2027-03-29 10:00', '2027-03-29 08:00'),
    (1, 2, '2027-03-01 10:00', '2027-03-15 10:00', '2027-03-16 08:00'),
    (2, 2, '2027-03-16 10:00', '2027-03-30 10:00', '2027-04-05 09:00'),
    (3, 2, '2027-04-01 10:00', '2027-04-15 10:00', '2027-04-18 18:00'),
    (4, 2, '2027-05-03 09:00', '2027-05-17 09:00', NULL);
  INSERT INTO multas (id_prestamo, dias_retraso, monto, pagada) VALUES
    (4, 1, 2.50, TRUE), (5, 6, 30.00, FALSE), (6, 4, 20.00, FALSE);
`;

/** Crea la base en memoria con sus datos. Tarda alrededor de 2 segundos: créala una vez por archivo de pruebas. */
export async function crearBase(): Promise<PGlite> {
  const base = await PGlite.create({
    // Las fechas sin zona se leen como texto ISO, igual en cualquier computadora.
    parsers: { [types.TIMESTAMP]: (valor: string) => valor.replace(" ", "T") },
  });
  await base.exec(ESQUEMA);
  await base.exec(DATOS);
  return base;
}

/** Deja los datos como al principio. Úsala antes de cada prueba para que ninguna dependa de otra. */
export async function reiniciar(base: PGlite): Promise<void> {
  await base.exec(DATOS);
}
