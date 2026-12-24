// API HTTP de los préstamos. Traduce peticiones a llamadas al servicio y resultados a códigos de estado.
import type { PGlite } from "@electric-sql/pglite";
import express, { type ErrorRequestHandler, type Express, type Response } from "express";
import { ServicioPrestamos } from "./prestamos.js";
import { RepositorioPostgres } from "./repositorio.js";
import type { Motivo, Reloj, Resultado } from "./tipos.js";

const CREADO = 201;
const ERROR_INTERNO = 500;

const ESTADO: Record<Motivo, number> = {
  "datos-invalidos": 400,
  "usuario-inexistente": 404,
  "ejemplar-inexistente": 404,
  "prestamo-inexistente": 404,
  "ejemplar-prestado": 409,
  limite: 409,
  "ya-devuelto": 409,
};

function responder(res: Response, resultado: Resultado<unknown>, exito = 200): void {
  if (resultado.ok) res.status(exito).json(resultado.valor);
  else res.status(ESTADO[resultado.motivo]).json({ error: resultado.motivo });
}

const esId = (valor: unknown): valor is number =>
  typeof valor === "number" && Number.isInteger(valor) && valor > 0;

function leerCuerpo(cuerpo: unknown): { idUsuario: number; idEjemplar: number } | undefined {
  if (typeof cuerpo !== "object" || cuerpo === null) return undefined;
  if (!("idUsuario" in cuerpo) || !("idEjemplar" in cuerpo)) return undefined;
  const { idUsuario, idEjemplar } = cuerpo;
  return esId(idUsuario) && esId(idEjemplar) ? { idUsuario, idEjemplar } : undefined;
}

const manejarError: ErrorRequestHandler = (error, _req, res, next) => {
  if (res.headersSent) {
    next(error);
    return;
  }
  // express.json() rechaza un cuerpo que no es JSON con el tipo «entity.parse.failed».
  const tipo: unknown = error instanceof Error && "type" in error ? error.type : undefined;
  if (tipo === "entity.parse.failed") {
    res.status(ESTADO["datos-invalidos"]).json({ error: "datos-invalidos" });
    return;
  }
  console.error(error);
  res.status(ERROR_INTERNO).json({ error: "error-interno" });
};

export function crearApp(base: PGlite, reloj: Reloj = () => new Date()): Express {
  const servicio = new ServicioPrestamos(new RepositorioPostgres(base), reloj);
  const app = express();
  app.use(express.json());

  app.post("/prestamos", async (req, res) => {
    const datos = leerCuerpo(req.body);
    if (!datos) {
      responder(res, { ok: false, motivo: "datos-invalidos" });
      return;
    }
    responder(res, await servicio.prestar(datos.idEjemplar, datos.idUsuario), CREADO);
  });
  app.post("/prestamos/:id/devolucion", async (req, res) => {
    const id = Number(req.params.id);
    responder(
      res,
      esId(id) ? await servicio.devolver(id) : { ok: false, motivo: "datos-invalidos" },
    );
  });
  app.get("/usuarios/:id/prestamos", async (req, res) => {
    const id = Number(req.params.id);
    responder(
      res,
      esId(id) ? await servicio.abiertosDe(id) : { ok: false, motivo: "datos-invalidos" },
    );
  });
  app.get("/usuarios/:id/adeudo", async (req, res) => {
    const id = Number(req.params.id);
    responder(
      res,
      esId(id) ? await servicio.adeudoDe(id) : { ok: false, motivo: "datos-invalidos" },
    );
  });
  app.use(manejarError);
  return app;
}
