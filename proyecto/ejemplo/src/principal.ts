// Único lugar donde se eligen las piezas concretas: base en disco, reloj del sistema y puerto.
import { crearApp } from "./api/app.js";
import { ServicioPrestamos } from "./aplicacion/servicio-prestamos.js";
import { crearBase } from "./infraestructura/base.js";
import { RepositorioPostgres } from "./infraestructura/repositorio-postgres.js";

const puerto = Number(process.env.PORT ?? 3000);
const base = await crearBase(process.env.CARPETA_DATOS ?? "./datos");
const servicio = new ServicioPrestamos(new RepositorioPostgres(base), () => new Date());

crearApp(servicio).listen(puerto, () => {
  console.log(`API en http://localhost:${String(puerto)}`);
});
