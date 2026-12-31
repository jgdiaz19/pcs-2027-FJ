// Mide las rutinas de circulacion.ts con entradas que se duplican.
//   node medir.js          crecen los préstamos y los libros
//   node medir.js 500      crecen los préstamos; el catálogo se queda en 500 libros
// Necesita Node.js 22.18 o posterior, que ejecuta TypeScript sin compilarlo.
import * as rutinas from "./circulacion.ts";

const TAMANOS = [1000, 2000, 4000, 8000, 16000];
const REPETICIONES = 5;
const catalogoFijo = Number(process.argv[2] ?? 0);

function crearDatos(n) {
  const cuantosLibros = catalogoFijo || n;
  const libros = Array.from({ length: cuantosLibros }, (_, id) => ({ id, titulo: `Libro ${id}` }));
  // Cada préstamo busca un libro distinto: algunos están al principio del catálogo y otros al final.
  const prestamos = Array.from({ length: n }, (_, i) => ({
    folio: `P-${i}`,
    idLibro: cuantosLibros - 1 - (i % cuantosLibros),
    idUsuario: i % 400,
  }));
  return { prestamos, libros };
}

/** Mediana de varias repeticiones, en milisegundos: una pausa del sistema no altera el resultado. */
function medir(accion) {
  const tiempos = [];
  for (let i = 0; i < REPETICIONES; i++) {
    const inicio = performance.now();
    accion();
    tiempos.push(performance.now() - inicio);
  }
  return tiempos.sort((a, b) => a - b)[Math.floor(REPETICIONES / 2)];
}

function mostrar(titulo, ejecutar) {
  // Calentamiento: el motor optimiza las funciones que se ejecutan muchas veces.
  const muestra = crearDatos(1000);
  for (let i = 0; i < 30; i++) ejecutar(muestra);

  console.log(`\n${titulo}`);
  let anterior;
  for (const n of TAMANOS) {
    const datos = crearDatos(n);
    const tiempo = medir(() => ejecutar(datos));
    const razon = anterior ? `x${(tiempo / anterior).toFixed(1)}` : "";
    console.log(`  n = ${String(n).padStart(6)}  ${tiempo.toFixed(2).padStart(9)} ms  ${razon}`);
    anterior = tiempo;
  }
}

mostrar("titulosPrestados", ({ prestamos, libros }) => rutinas.titulosPrestados(prestamos, libros));
if (rutinas.titulosConIndice) {
  mostrar("titulosConIndice", ({ prestamos, libros }) =>
    rutinas.titulosConIndice(prestamos, libros),
  );
}
mostrar("contarParejas", ({ prestamos }) => rutinas.contarParejas(prestamos));

console.log("\nbuscarLibro (vueltas al buscar un libro que no está)");
for (const n of TAMANOS) {
  const { vueltas } = rutinas.buscarLibro(crearDatos(n).libros, n);
  console.log(`  n = ${String(n).padStart(6)}  ${String(vueltas).padStart(9)}`);
}
