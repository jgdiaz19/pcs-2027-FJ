// Base de datos de ejemplo de la práctica 9. No cambies este archivo.
// Usa SQLite en memoria (incluido en Node.js): cada prueba crea la suya y no hay nada que instalar.
// Es un subconjunto del esquema de biblioteca/01-esquema.sql. Las personas y matrículas son ficticias.
import { DatabaseSync } from "node:sqlite";

export function crearBase(): DatabaseSync {
  const base = new DatabaseSync(":memory:");
  base.exec(`
    CREATE TABLE libros (
      id_libro INTEGER PRIMARY KEY, titulo TEXT NOT NULL, anio INTEGER NOT NULL, precio REAL NOT NULL
    );
    CREATE TABLE usuarios (
      id_usuario INTEGER PRIMARY KEY, matricula TEXT, nombre TEXT NOT NULL, tipo_usuario TEXT NOT NULL
    );
    CREATE TABLE prestamos (
      id_prestamo INTEGER PRIMARY KEY, id_usuario INTEGER NOT NULL REFERENCES usuarios (id_usuario),
      id_libro INTEGER NOT NULL REFERENCES libros (id_libro), vence TEXT NOT NULL
    );
    CREATE TABLE multas (
      id_multa INTEGER PRIMARY KEY, id_prestamo INTEGER NOT NULL REFERENCES prestamos (id_prestamo),
      monto REAL NOT NULL, pagada INTEGER NOT NULL DEFAULT 0
    );
    INSERT INTO libros VALUES
      (1, 'Fundamentos de Bases de Datos', 2021, 650),
      (2, 'Sistemas de Bases de Datos', 2020, 780),
      (3, 'Introducción a SQL', 2018, 300),
      (4, 'Refactoring', 2019, 850);
    INSERT INTO usuarios VALUES
      (1, 'S24000001', 'Andrea López', 'Estudiante'),
      (2, 'S24000002', 'Carlos Méndez', 'Estudiante'),
      (6, NULL, 'José Ramírez', 'Administrativo');
    INSERT INTO prestamos VALUES
      (10, 1, 4, '2027-04-26'),
      (11, 2, 1, '2027-04-05');
    INSERT INTO multas VALUES (20, 11, 35, 0);
  `);
  return base;
}
