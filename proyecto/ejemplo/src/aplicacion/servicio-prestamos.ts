import {
  diasDeSuspension,
  evaluarSolicitud,
  finDeSuspension,
  type Prestamo,
  type Rechazo,
} from "../dominio/prestamo.js";
import { usoPorBicicleta, type UsoBicicleta } from "../dominio/uso.js";
import type { Reloj, RepositorioPrestamos } from "./puertos.js";

export type Motivo =
  | Rechazo
  | "datos-invalidos"
  | "persona-inexistente"
  | "bicicleta-inexistente"
  | "prestamo-inexistente";

export type Resultado<T> = { ok: true; valor: T } | { ok: false; motivo: Motivo };

const falla = (motivo: Motivo): { ok: false; motivo: Motivo } => ({ ok: false, motivo });

export class ServicioPrestamos {
  constructor(
    private readonly repositorio: RepositorioPrestamos,
    private readonly reloj: Reloj,
  ) {}

  async prestar(idPersona: number, idBicicleta: number): Promise<Resultado<Prestamo>> {
    const persona = await this.repositorio.situacionPersona(idPersona);
    if (!persona) return falla("persona-inexistente");
    const bicicleta = await this.repositorio.estadoBicicleta(idBicicleta);
    if (!bicicleta) return falla("bicicleta-inexistente");

    const ahora = this.reloj();
    const rechazo = evaluarSolicitud({ ...persona, bicicleta, ahora });
    if (rechazo) return falla(rechazo);
    return { ok: true, valor: await this.repositorio.abrir(idPersona, idBicicleta, ahora) };
  }

  async devolver(idPrestamo: number): Promise<Resultado<{ diasDeSuspension: number }>> {
    const prestamo = await this.repositorio.buscarAbierto(idPrestamo);
    if (!prestamo) return falla("prestamo-inexistente");

    const ahora = this.reloj();
    const dias = diasDeSuspension(prestamo.inicio, ahora);
    const cerrado = await this.repositorio.cerrar(prestamo, ahora, finDeSuspension(ahora, dias));
    return cerrado
      ? { ok: true, valor: { diasDeSuspension: dias } }
      : falla("prestamo-inexistente");
  }

  async uso(): Promise<Resultado<UsoBicicleta[]>> {
    const { bicicletas, prestamos } = await this.repositorio.historial();
    return { ok: true, valor: usoPorBicicleta(bicicletas, prestamos) };
  }
}
