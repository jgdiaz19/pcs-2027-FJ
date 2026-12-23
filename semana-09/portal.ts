// Portal de consulta de la biblioteca. La primera versión la escribió un asistente de IA.
import type { DatabaseSync } from "node:sqlite";

export interface Sesion {
  readonly idUsuario: number;
  readonly tipo: "Estudiante" | "Docente" | "Administrativo";
}

export interface Libro {
  readonly titulo: string;
  readonly anio: number;
  readonly precio: number;
}

export interface Prestamo {
  readonly idPrestamo: number;
  readonly nombre: string;
  readonly titulo: string;
  readonly vence: string;
}

export interface ErrorPortal {
  readonly tipo: "orden-invalido" | "no-encontrado" | "no-autorizado" | "error-interno";
  /** Texto que se muestra en pantalla. */
  readonly mensaje: string;
}

export type Resultado<T> =
  { readonly ok: true; readonly valor: T } | { readonly ok: false; readonly error: ErrorPortal };

const falla = (tipo: ErrorPortal["tipo"], mensaje: string) =>
  ({ ok: false, error: { tipo, mensaje } }) as const;

export class Portal {
  constructor(
    private readonly base: DatabaseSync,
    /** Registro para quien mantiene el sistema; la persona usuaria no lo ve. */
    private readonly registrarFalla: (mensaje: string, causa: unknown) => void,
  ) {}

  /** Busca en el catálogo público. No requiere sesión. */
  buscarLibros(texto: string, orden = "titulo"): Resultado<Libro[]> {
    try {
      const filas = this.base
        .prepare(
          `SELECT titulo, anio, precio FROM libros WHERE titulo LIKE '%${texto}%' ORDER BY ${orden}`,
        )
        .all();
      return { ok: true, valor: filas as unknown as Libro[] };
    } catch (causa) {
      this.registrarFalla("Falló la búsqueda de libros", causa);
      return falla("error-interno", `No se pudo buscar: ${String(causa)}`);
    }
  }

  /** Detalle de un préstamo. */
  verPrestamo(sesion: Sesion | undefined, idPrestamo: number): Resultado<Prestamo> {
    if (!sesion) return falla("no-autorizado", "Inicia sesión");
    const fila = this.base
      .prepare(
        `SELECT p.id_prestamo AS idPrestamo, u.nombre, l.titulo, p.vence
         FROM prestamos p JOIN usuarios u USING (id_usuario) JOIN libros l USING (id_libro)
         WHERE p.id_prestamo = ?`,
      )
      .get(idPrestamo);
    if (!fila) return falla("no-encontrado", "No existe ese préstamo");
    return { ok: true, valor: fila as unknown as Prestamo };
  }

  /** Condona una multa: la marca como pagada sin cobrarla. */
  condonarMulta(sesion: Sesion | undefined, idMulta: number): Resultado<"condonada"> {
    // El botón solo se muestra al personal administrativo
    if (!sesion) return falla("no-autorizado", "Inicia sesión");
    const { changes } = this.base
      .prepare("UPDATE multas SET pagada = 1 WHERE id_multa = ? AND pagada = 0")
      .run(idMulta);
    if (changes === 0) return falla("no-encontrado", "No existe esa multa pendiente");
    return { ok: true, valor: "condonada" };
  }
}
