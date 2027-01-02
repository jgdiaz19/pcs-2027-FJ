import type { PGlite } from "@electric-sql/pglite";
import request from "supertest";
import { beforeEach, describe, expect, it } from "vitest";
import { crearApp } from "../api/app.js";
import { ServicioPrestamos } from "../aplicacion/servicio-prestamos.js";
import { crearBase } from "../infraestructura/base.js";
import { RepositorioPostgres } from "../infraestructura/repositorio-postgres.js";

const ESPERA = 30_000; // la primera carga de PostgreSQL puede tardar
let base: PGlite;
let ahora: Date;

const app = () => crearApp(new ServicioPrestamos(new RepositorioPostgres(base), () => ahora));
const prestar = (idPersona: unknown, idBicicleta: unknown) =>
  request(app()).post("/prestamos").send({ idPersona, idBicicleta });

beforeEach(async () => {
  base = await crearBase();
  ahora = new Date("2027-05-17T10:00:00Z");
}, ESPERA);

describe("API de préstamos", () => {
  it("presta una bicicleta y la registra en la base", async () => {
    const respuesta = await prestar(1, 10);
    expect(respuesta.status).toBe(201);
    const { rows } = await base.query("SELECT id_persona, id_bicicleta FROM prestamos");
    expect(rows).toEqual([{ id_persona: 1, id_bicicleta: 10 }]);
  });

  it("no presta la misma bicicleta a dos personas", async () => {
    await prestar(1, 10);
    const respuesta = await prestar(2, 10);
    expect(respuesta.status).toBe(409);
    expect(respuesta.body).toEqual({ error: "bicicleta-no-disponible" });
  });

  it("una devolución tardía suspende a la persona", async () => {
    await prestar(1, 10);
    ahora = new Date("2027-05-17T15:30:00Z"); // 1 h 30 min de retraso
    const devolucion = await request(app()).post("/prestamos/1/devolucion");
    expect(devolucion.body).toEqual({ diasDeSuspension: 2 });
    const otra = await prestar(1, 11);
    expect(otra.body).toEqual({ error: "persona-suspendida" });
  });

  it("reporta el uso de cada bicicleta con dos consultas", async () => {
    await prestar(1, 10);
    const respuesta = await request(app()).get("/bicicletas/uso");
    expect(respuesta.body).toEqual([
      { idBicicleta: 10, prestamos: 1 },
      { idBicicleta: 11, prestamos: 0 },
      { idBicicleta: 12, prestamos: 0 },
    ]);
  });

  it("rechaza datos que no cumplen la forma esperada", async () => {
    expect((await prestar("1", 10)).status).toBe(400);
    expect((await request(app()).post("/prestamos/1.5/devolucion")).status).toBe(400);
  });
});
