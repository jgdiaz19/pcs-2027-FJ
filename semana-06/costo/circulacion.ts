// Taller de costo de la semana 6: tres rutinas correctas con costos distintos.
// Se ejecuta con «node medir.js» en esta misma carpeta; no necesita instalar nada.

export interface Libro {
  id: number;
  titulo: string;
}

export interface Prestamo {
  folio: string;
  idLibro: number;
  idUsuario: number;
}

/** Título de cada préstamo, en el mismo orden. */
export function titulosPrestados(
  prestamos: readonly Prestamo[],
  libros: readonly Libro[],
): string[] {
  const titulos: string[] = [];
  for (const prestamo of prestamos) {
    const libro = libros.find((candidato) => candidato.id === prestamo.idLibro);
    titulos.push(libro?.titulo ?? "sin título");
  }
  return titulos;
}

/** Cuántas parejas de préstamos pertenecen a la misma persona. */
export function contarParejas(prestamos: readonly Prestamo[]): number {
  let parejas = 0;
  for (const [posicion, uno] of prestamos.entries()) {
    for (let otra = posicion + 1; otra < prestamos.length; otra++) {
      if (prestamos[otra]?.idUsuario === uno.idUsuario) parejas++;
    }
  }
  return parejas;
}

/** Busca un libro en un catálogo ordenado por id. Devuelve su posición (-1 si no está) y las vueltas que dio. */
export function buscarLibro(
  libros: readonly Libro[],
  id: number,
): { posicion: number; vueltas: number } {
  let inicio = 0;
  let fin = libros.length - 1;
  let vueltas = 0;
  while (inicio <= fin) {
    vueltas++;
    const medio = Math.floor((inicio + fin) / 2);
    const actual = libros[medio]?.id ?? id;
    if (actual === id) return { posicion: medio, vueltas };
    if (actual < id) inicio = medio + 1;
    else fin = medio - 1;
  }
  return { posicion: -1, vueltas };
}
