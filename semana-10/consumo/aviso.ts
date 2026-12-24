// Avisos del mostrador. Usa el paquete reglas-biblioteca: aquí no se repite ninguna regla de las multas.
import { calcularMulta, type TipoUsuario } from "reglas-biblioteca";

export interface Devolucion {
  readonly nombre: string;
  readonly usuario: TipoUsuario;
  readonly horas: number;
  readonly mes: number;
}

export function avisoDeMulta({ nombre, usuario, horas, mes }: Devolucion): string {
  const multa = calcularMulta({ usuario, horas, mes });
  if (multa === 0) return `${nombre}: devolución sin multa.`;
  return `${nombre}: multa de $${multa.toFixed(2)}.`;
}
