// Reglas de los préstamos. No conoce HTTP ni SQL: recibe un Repositorio y un Reloj.
import type { Prestamo, Reloj, Repositorio, Resultado } from "./tipos.js";

const MAXIMO_ABIERTOS = 3;
const DIAS_DE_PRESTAMO = 14;
const MS_POR_DIA = 24 * 60 * 60 * 1000;

const falla = (motivo: Extract<Resultado<never>, { ok: false }>["motivo"]) =>
  ({ ok: false, motivo }) as const;

export class ServicioPrestamos {
  constructor(
    private readonly repositorio: Repositorio,
    private readonly reloj: Reloj,
  ) {}

  async prestar(idUsuario: number, idEjemplar: number): Promise<Resultado<Prestamo>> {
    if (!(await this.repositorio.existeUsuario(idUsuario))) return falla("usuario-inexistente");
    if (!(await this.repositorio.existeEjemplar(idEjemplar))) return falla("ejemplar-inexistente");
    const abiertos = await this.repositorio.contarAbiertos(idUsuario);
    if (abiertos >= MAXIMO_ABIERTOS) return falla("limite");
    const inicio = this.reloj();
    const vence = inicio;
    vence.setUTCDate(vence.getUTCDate() + DIAS_DE_PRESTAMO);
    const prestamo = await this.repositorio.insertar({ idUsuario, idEjemplar, inicio, vence });
    return prestamo ? { ok: true, valor: prestamo } : falla("ejemplar-prestado");
  }

  async devolver(idPrestamo: number): Promise<Resultado<{ diasRetraso: number }>> {
    if (!(await this.repositorio.buscar(idPrestamo))) return falla("prestamo-inexistente");
    const fecha = this.reloj();
    const devuelto = await this.repositorio.registrarDevolucion(idPrestamo, fecha);
    if (!devuelto) return falla("ya-devuelto");
    const retraso = fecha.getTime() - Date.parse(`${devuelto.fechaDevolucion}Z`);
    return { ok: true, valor: { diasRetraso: Math.max(0, Math.ceil(retraso / MS_POR_DIA)) } };
  }

  async abiertosDe(idUsuario: number): Promise<Resultado<Prestamo[]>> {
    if (!(await this.repositorio.existeUsuario(idUsuario))) return falla("usuario-inexistente");
    return { ok: true, valor: await this.repositorio.abiertosDe(idUsuario) };
  }

  async adeudoDe(idUsuario: number): Promise<Resultado<{ adeudo: number }>> {
    if (!(await this.repositorio.existeUsuario(idUsuario))) return falla("usuario-inexistente");
    const multas = await this.repositorio.multasPendientes(idUsuario);
    const adeudo = multas.reduce((suma, multa) => suma + multa.monto, 0);
    return { ok: true, valor: { adeudo } };
  }
}
