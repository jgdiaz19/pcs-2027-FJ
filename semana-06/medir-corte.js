// Mide las cuatro funciones del corte con entradas que se duplican (práctica 6, parte E).
// Uso, desde la raíz de tu repositorio: node medir-corte.js
// Necesita Node.js 22.18 o posterior, que ejecuta TypeScript sin compilarlo.
import console from "node:console";
import { performance } from "node:perf_hooks";
import { foliosRepetidos, foliosSinPago, mayorVenta, ventasPorProducto } from "./src/corte.ts";

const TAMANOS = [1000, 2000, 4000, 8000, 16000];
const REPETICIONES = 5;
const PRODUCTOS = 40;

function crearDatos(cantidad) {
  const emitidos = Array.from({ length: cantidad }, (_, numero) => `R-${numero}`);
  // Los pagos llegan en orden inverso y falta uno de cada 100.
  const pagados = emitidos.filter((_, numero) => numero % 100 !== 0).reverse();
  const ventas = emitidos.map((_, numero) => ({
    producto: `Producto ${numero % PRODUCTOS}`,
    importe: (numero * 7919) % 10007,
  }));
  return { emitidos, pagados, ventas };
}

/** Mediana de varias repeticiones, en milisegundos. */
function medir(accion) {
  const tiempos = [];
  for (let vuelta = 0; vuelta < REPETICIONES; vuelta++) {
    const inicio = performance.now();
    accion();
    tiempos.push(performance.now() - inicio);
  }
  return tiempos.sort((uno, otro) => uno - otro)[Math.floor(REPETICIONES / 2)];
}

function mostrar(titulo, ejecutar) {
  // Calentamiento: el motor optimiza las funciones que se ejecutan muchas veces.
  const muestra = crearDatos(1000);
  for (let vuelta = 0; vuelta < 30; vuelta++) ejecutar(muestra);

  console.log(`\n${titulo}`);
  let anterior = 0;
  for (const cantidad of TAMANOS) {
    const datos = crearDatos(cantidad);
    const tiempo = medir(() => ejecutar(datos));
    const razon = anterior ? `x${(tiempo / anterior).toFixed(1)}` : "";
    console.log(
      `  n = ${String(cantidad).padStart(6)}  ${tiempo.toFixed(2).padStart(9)} ms  ${razon}`,
    );
    anterior = tiempo;
  }
}

mostrar("C1 foliosSinPago", ({ emitidos, pagados }) => foliosSinPago(emitidos, pagados));
mostrar("C2 foliosRepetidos", ({ emitidos }) => foliosRepetidos(emitidos));
mostrar("C3 ventasPorProducto", ({ ventas }) => ventasPorProducto(ventas));
mostrar("C4 mayorVenta", ({ ventas }) => mayorVenta(ventas));
