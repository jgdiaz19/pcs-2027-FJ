import express, { type ErrorRequestHandler, type Express, type Response } from "express";
import { z } from "zod";
import type { Motivo, Resultado, ServicioPrestamos } from "../aplicacion/servicio-prestamos.js";

const CREADO = 201;
const ERROR_INTERNO = 500;

const ESTADO: Record<Motivo, number> = {
  "datos-invalidos": 400,
  "persona-inexistente": 404,
  "bicicleta-inexistente": 404,
  "prestamo-inexistente": 404,
  "persona-suspendida": 409,
  "prestamo-abierto": 409,
  "bicicleta-no-disponible": 409,
};

// La frontera valida todo lo que llega de fuera; hacia adentro solo pasan datos con forma conocida.
const Id = z.int32().positive();
const Peticion = z.strictObject({ idPersona: Id, idBicicleta: Id });
const IdEnRuta = z.string().regex(/^\d+$/).transform(Number).pipe(Id);

function responder(res: Response, resultado: Resultado<unknown>, exito = 200): void {
  if (resultado.ok) res.status(exito).json(resultado.valor);
  else res.status(ESTADO[resultado.motivo]).json({ error: resultado.motivo });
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

export function crearApp(servicio: ServicioPrestamos): Express {
  const app = express();
  app.use(express.json());

  app.post("/prestamos", async (req, res) => {
    const datos = Peticion.safeParse(req.body);
    const resultado: Resultado<unknown> = datos.success
      ? await servicio.prestar(datos.data.idPersona, datos.data.idBicicleta)
      : { ok: false, motivo: "datos-invalidos" };
    responder(res, resultado, CREADO);
  });

  app.post("/prestamos/:id/devolucion", async (req, res) => {
    const id = IdEnRuta.safeParse(req.params.id);
    responder(
      res,
      id.success ? await servicio.devolver(id.data) : { ok: false, motivo: "datos-invalidos" },
    );
  });

  app.get("/bicicletas/uso", async (_req, res) => {
    responder(res, await servicio.uso());
  });

  app.use(manejarError);
  return app;
}
