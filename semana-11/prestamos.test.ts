// Pruebas de unidad del servicio con un repositorio falso en memoria. No cambies este archivo.
import { describe, expect, it } from "vitest";
import { ServicioPrestamos } from "./prestamos.js";
import type { Multa, NuevoPrestamo, Prestamo, Repositorio } from "./tipos.js";

const HOY = "2027-05-10T09:00:00";
const texto = (fecha: Date) => fecha.toISOString().slice(0, 19);

class RepositorioFalso implements Repositorio {
  readonly prestamos: Prestamo[] = [];
  multas: Multa[] = [];

  existeUsuario = (id: number) => Promise.resolve(id <= 3);
  existeEjemplar = (id: number) => Promise.resolve(id <= 8);
  contarAbiertos = async (id: number) => (await this.abiertosDe(id)).length;
  abiertosDe = (id: number) =>
    Promise.resolve(
      this.prestamos.filter((p) => p.idUsuario === id && p.fechaDevolucionReal === null),
    );
  insertar = ({ idUsuario, idEjemplar, inicio, vence }: NuevoPrestamo) => {
    const prestamo: Prestamo = {
      idPrestamo: this.prestamos.length + 1,
      idUsuario,
      idEjemplar,
      fechaPrestamo: texto(inicio),
      fechaDevolucion: texto(vence),
      fechaDevolucionReal: null,
    };
    this.prestamos.push(prestamo);
    return Promise.resolve(prestamo);
  };
  buscar = (id: number) => Promise.resolve(this.prestamos.find((p) => p.idPrestamo === id));
  registrarDevolucion = async (id: number, fecha: Date) => {
    const prestamo = await this.buscar(id);
    return prestamo && { ...prestamo, fechaDevolucionReal: texto(fecha) };
  };
  multasPendientes = () => Promise.resolve(this.multas);
}

function preparar(fecha = HOY) {
  const repositorio = new RepositorioFalso();
  const servicio = new ServicioPrestamos(repositorio, () => new Date(`${fecha}Z`));
  return { repositorio, servicio };
}

describe("ServicioPrestamos con un repositorio falso", () => {
  it("presta por 14 días", async () => {
    const r = await preparar().servicio.prestar(1, 5);
    expect(r).toMatchObject({ ok: true, valor: { fechaDevolucion: "2027-05-24T09:00:00" } });
  });
  it("registra a la persona que pidió el ejemplar", async () => {
    const r = await preparar().servicio.prestar(3, 5);
    expect(r).toMatchObject({ ok: true, valor: { idUsuario: 3, idEjemplar: 5 } });
  });
  it("rechaza el cuarto préstamo abierto", async () => {
    const { servicio } = preparar();
    for (const ejemplar of [5, 6, 7]) await servicio.prestar(1, ejemplar);
    expect(await servicio.prestar(1, 8)).toEqual({ ok: false, motivo: "limite" });
  });
  it("rechaza un ejemplar que no existe", async () => {
    const r = await preparar().servicio.prestar(1, 99);
    expect(r).toEqual({ ok: false, motivo: "ejemplar-inexistente" });
  });
  it("devuelve a tiempo sin días de retraso", async () => {
    const { servicio } = preparar();
    await servicio.prestar(1, 5);
    expect(await servicio.devolver(1)).toEqual({ ok: true, valor: { diasRetraso: 0 } });
  });
  it("suma las multas pendientes", async () => {
    const { repositorio, servicio } = preparar();
    repositorio.multas = [
      { idMulta: 1, monto: 30 },
      { idMulta: 2, monto: 20 },
    ];
    expect(await servicio.adeudoDe(1)).toEqual({ ok: true, valor: { adeudo: 50 } });
  });
});
