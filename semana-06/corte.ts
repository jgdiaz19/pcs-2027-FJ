// Corte del mostrador: compara los recibos emitidos con los pagos registrados.
// Las cuatro funciones son correctas. Analiza su costo antes de cambiar alguna (práctica 6, parte E).

export interface Venta {
  producto: string;
  importe: number;
}

/** C1. Folios emitidos que no tienen pago, en el orden en que se emitieron. */
export function foliosSinPago(emitidos: readonly string[], pagados: readonly string[]): string[] {
  return emitidos.filter((folio) => !pagados.includes(folio));
}

/** C2. Cada aparición de un folio después de la primera, en orden. */
export function foliosRepetidos(folios: readonly string[]): string[] {
  return folios.filter((folio, posicion) => folios.indexOf(folio) !== posicion);
}

/** C3. Suma de importes por producto. */
export function ventasPorProducto(ventas: readonly Venta[]): Map<string, number> {
  const totales = new Map<string, number>();
  for (const venta of ventas) {
    totales.set(venta.producto, (totales.get(venta.producto) ?? 0) + venta.importe);
  }
  return totales;
}

/** C4. Venta de mayor importe; en un empate, la que se registró primero. */
export function mayorVenta(ventas: readonly Venta[]): Venta | undefined {
  return ventas.toSorted((una, otra) => otra.importe - una.importe)[0];
}
