// Código heredado: préstamos de la biblioteca universitaria.
// Funciona y está en uso, pero no tiene pruebas: lee y escribe archivos, usa el reloj
// del sistema y "envía" los avisos con console.log. Nadie se atreve a cambiarlo.
import { appendFileSync, readFileSync, writeFileSync } from "node:fs";

interface LibroGuardado {
  isbn: string;
  titulo: string;
  ejemplares: number;
}

interface PrestamoGuardado {
  matricula: string;
  isbn: string;
  inicio: string;
  vence: string;
}

function leerPrestamos(): PrestamoGuardado[] {
  return JSON.parse(readFileSync("datos/prestamos.json", "utf8")) as PrestamoGuardado[];
}

export function prestar(matricula: string, isbn: string): string {
  const libros = JSON.parse(readFileSync("datos/libros.json", "utf8")) as LibroGuardado[];
  const prestamos = leerPrestamos();
  const libro = libros.find((l) => l.isbn === isbn);
  if (!libro) return "libro-inexistente";
  if (prestamos.filter((p) => p.matricula === matricula).length >= 3) return "limite";
  if (prestamos.filter((p) => p.isbn === isbn).length >= libro.ejemplares) return "sin-ejemplares";
  const hoy = new Date();
  const vence = new Date(hoy.getTime() + 14 * 24 * 60 * 60 * 1000);
  prestamos.push({ matricula, isbn, inicio: hoy.toISOString(), vence: vence.toISOString() });
  writeFileSync("datos/prestamos.json", JSON.stringify(prestamos, null, 2));
  appendFileSync("datos/bitacora.log", `${hoy.toISOString()} PRESTAMO ${matricula} ${isbn}\n`);
  console.log(
    `Para ${matricula}@estudiantes.uv.mx: préstamo de «${libro.titulo}». ` +
      `Devuélvelo a más tardar el ${vence.toISOString().slice(0, 10)}.`,
  );
  return "ok";
}

export function devolver(matricula: string, isbn: string): number {
  const prestamos = leerPrestamos();
  const i = prestamos.findIndex((p) => p.matricula === matricula && p.isbn === isbn);
  if (i < 0) return -1;
  const p = prestamos[i];
  if (p === undefined) return -1;
  const hoy = new Date();
  const retraso = hoy.getTime() - new Date(p.vence).getTime();
  let multa = 0;
  if (retraso > 2 * 60 * 60 * 1000) {
    multa = Math.ceil(retraso / (24 * 60 * 60 * 1000)) * 5;
    if (multa > 100) multa = 100;
  }
  prestamos.splice(i, 1);
  writeFileSync("datos/prestamos.json", JSON.stringify(prestamos, null, 2));
  appendFileSync(
    "datos/bitacora.log",
    `${hoy.toISOString()} DEVOLUCION ${matricula} ${isbn} ${String(multa)}\n`,
  );
  if (multa > 0) {
    console.log(
      `Para ${matricula}@estudiantes.uv.mx: devolviste con retraso; tu multa es de $${String(multa)}.`,
    );
  }
  return multa;
}
