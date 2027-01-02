// Reporte de uso: préstamos por bicicleta. Con b bicicletas y p préstamos cuesta O(b + p).
export interface UsoBicicleta {
  idBicicleta: number;
  prestamos: number;
}

export function usoPorBicicleta(
  bicicletas: readonly number[],
  prestamos: readonly { idBicicleta: number }[],
): UsoBicicleta[] {
  const conteo = new Map<number, number>();
  for (const { idBicicleta } of prestamos) {
    conteo.set(idBicicleta, (conteo.get(idBicicleta) ?? 0) + 1);
  }
  return bicicletas.map((id) => ({ idBicicleta: id, prestamos: conteo.get(id) ?? 0 }));
}
