// Revisa si un entregable del proyecto integrador está completo. No asigna calificación.
// Uso, desde la carpeta del repositorio del equipo: node ../verificar.mjs 1    (o 2, o 3)
// El calificador del curso ejecuta estas mismas revisiones sobre la etiqueta de la entrega.
import { spawnSync } from "node:child_process";
import { existsSync, mkdtempSync, readdirSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

export const MINIMOS = {
  historias: 6,
  historiasDebe: 3,
  adr: 2,
  cobertura: 70,
  integracion: { 1: 1, 2: 2, 3: 3 },
  palabrasReporte: 1200,
  palabrasReflexion: 150,
};

const leer = (dir, ruta) =>
  existsSync(join(dir, ruta)) ? readFileSync(join(dir, ruta), "utf8") : null;
const sinComentarios = (t) => (t ?? "").replace(/<!--[\s\S]*?-->/g, "");
const pendiente = (t) => /COMPLETAR/.test(sinComentarios(t));
const palabras = (t) =>
  sinComentarios(t)
    .split(/\s+/)
    .filter((p) => /[\p{L}\d]/u.test(p)).length;

function listar(dir, ruta) {
  const base = join(dir, ruta);
  if (!existsSync(base)) return [];
  return readdirSync(base, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? listar(dir, `${ruta}/${e.name}`) : [`${ruta}/${e.name}`],
  );
}

/** Texto bajo un encabezado «## titulo», hasta el siguiente encabezado del mismo nivel. */
function seccion(texto, titulo) {
  const partes = sinComentarios(texto).split(/^## /m);
  return (
    partes.find((p) => p.toLowerCase().startsWith(titulo.toLowerCase()))?.slice(titulo.length) ?? ""
  );
}

/** Filas de datos de las tablas de Markdown, sin encabezados ni celdas vacías. */
function filas(texto) {
  return sinComentarios(texto)
    .split(/^\|[ :|-]+\|\s*$/m)
    .slice(1)
    .flatMap((bloque) =>
      bloque
        .trimStart()
        .split(/\n(?!\|)/)[0]
        .split("\n"),
    )
    .filter((l) => l.startsWith("|") && /[\p{L}\d]/u.test(l) && !/COMPLETAR/.test(l));
}

function revisarHistorias(dir) {
  const texto = sinComentarios(leer(dir, "docs/historias.md"));
  const historias = texto
    .split(/^## (?=H\d+)/m)
    .slice(1)
    .map((h) => h.split(/^## /m)[0]);
  const buenas = historias.filter(
    (h) => /\bdado\b[\s\S]*\bcuando\b[\s\S]*\bentonces\b/i.test(h) && !/COMPLETAR/.test(h),
  );
  const debe = buenas.filter((h) => /prioridad:?\**:?\s*\**debe\b(?!r)/i.test(h));
  return [
    {
      texto: `docs/historias.md: ${MINIMOS.historias} historias con criterios «Dado, cuando, entonces»`,
      ok: buenas.length >= MINIMOS.historias,
      detalle: `${buenas.length} completas de ${historias.length}`,
    },
    {
      texto: `docs/historias.md: ${MINIMOS.historiasDebe} historias con prioridad «debe»`,
      ok: debe.length >= MINIMOS.historiasDebe,
      detalle: `${debe.length}`,
    },
    {
      texto: "docs/historias.md: alcance con lo que no se incluye",
      ok: /no incluye:?\**:?\s*\S/i.test(texto) && !/COMPLETAR/.test(seccion(texto, "Alcance")),
      detalle: "",
    },
  ];
}

function revisarDiseno(dir) {
  const t = leer(dir, "docs/diseno.md") ?? "";
  const adr = listar(dir, "docs/adr").filter(
    (f) => /\/\d{4}-.+\.md$/.test(f) && !/\/0000-/.test(f),
  );
  const completos = adr.filter((f) => {
    const a = leer(dir, f);
    return (
      ["Contexto", "Decisión", "Consecuencias"].every((s) => seccion(a, s).trim()) && !pendiente(a)
    );
  });
  return [
    {
      texto: "docs/diseno.md: diagrama de clases y de secuencia, sin partes pendientes",
      ok: /classDiagram/.test(t) && /sequenceDiagram/.test(t) && !pendiente(t),
      detalle: pendiente(t) ? "contiene COMPLETAR" : "",
    },
    {
      texto: `docs/adr/: ${MINIMOS.adr} decisiones con contexto, decisión y consecuencias`,
      ok: completos.length >= MINIMOS.adr,
      detalle: `${completos.length} completas de ${adr.length}`,
    },
  ];
}

function revisarRepositorio(dir) {
  const readme = leer(dir, "README.md") ?? "";
  const flujos = listar(dir, ".github/workflows")
    .map((f) => leer(dir, f))
    .join("\n");
  const prohibidos = listar(dir, "src/dominio")
    .filter((f) => f.endsWith(".ts") && !f.endsWith(".test.ts"))
    .filter((f) =>
      [...leer(dir, f).matchAll(/(?:from|import|import\(|require\()\s*["']([^"']+)["']/g)].some(
        ([, m]) => !m.startsWith(".") || /infraestructura|\/api|\/cli|aplicacion/.test(m),
      ),
    );
  const fuentes = listar(dir, "src").filter((f) => f.endsWith(".ts"));
  const rastreados =
    spawnSync("git", ["ls-files"], { cwd: dir, encoding: "utf8" }).stdout?.split("\n") ?? [];
  const secretos = [
    ...rastreados.filter((f) => /(^|\/)\.env(\.(?!example|ejemplo)|$)/.test(f)),
    ...fuentes.filter((f) =>
      /ghp_\w{20}|github_pat_\w{20}|AKIA[A-Z\d]{16}|sk-[\w-]{20}|-----BEGIN [A-Z ]*PRIVATE KEY/.test(
        leer(dir, f),
      ),
    ),
  ];
  return [
    {
      texto: "README.md: completo y con enlace al tablero",
      ok:
        readme !== "" &&
        !pendiente(readme) &&
        /github\.com\/(users|orgs)\/[\w-]+\/projects\/\d+/.test(readme),
      detalle: pendiente(readme) ? "contiene COMPLETAR" : "",
    },
    {
      texto: ".github/workflows: la CI revisa tipos, linter, formato y pruebas",
      ok:
        /npm run check\b/.test(flujos) ||
        ["typecheck|tsc", "lint", "format|prettier", "coverage|test|vitest"].every((p) =>
          new RegExp(p).test(flujos),
        ),
      detalle: "",
    },
    {
      texto: "src/dominio: hay reglas y no importa bases de datos, red ni otras capas",
      ok: fuentes.some((f) => f.startsWith("src/dominio/")) && prohibidos.length === 0,
      detalle: prohibidos.join(", "),
    },
    {
      texto: "Sin archivos .env ni claves en el repositorio",
      ok: secretos.length === 0,
      detalle: secretos.join(", "),
    },
  ];
}

function revisarAvance(dir) {
  const costo = leer(dir, "docs/costo.md") ?? "";
  const mediciones = filas(seccion(costo, "Medición")).filter(
    (f) => (f.match(/\d+/g) ?? []).length >= 2,
  );
  const cruzada = leer(dir, "docs/revision-cruzada.md") ?? "";
  const hechas = filas(seccion(cruzada, "Revisión que hizo nuestro equipo"));
  const bitacora = filas(leer(dir, "docs/bitacora-ia.md"));
  return [
    {
      texto: "docs/costo.md: notación Big O, 3 mediciones y decisión",
      ok: /\bO\([^)]+\)/.test(costo) && mediciones.length >= 3 && !pendiente(costo),
      detalle: `${mediciones.length} mediciones`,
    },
    {
      texto: "docs/bitacora-ia.md: registros del equipo",
      ok: bitacora.length >= 1,
      detalle: `${bitacora.length} registros`,
    },
    {
      texto: "docs/revision-cruzada.md: 3 comentarios hechos y respuesta a los recibidos",
      ok:
        hechas.length >= 3 &&
        filas(seccion(cruzada, "Revisión que recibimos")).length >= 1 &&
        !pendiente(cruzada),
      detalle: `${hechas.length} comentarios`,
    },
  ];
}

function revisarCierre(dir) {
  const reporte = leer(dir, "docs/reporte.md");
  const reflexion = seccion(leer(dir, "docs/bitacora-ia.md"), "Reflexión final");
  let version = "";
  try {
    version = JSON.parse(leer(dir, "package.json")).version;
  } catch {
    /* se informa como faltante */
  }
  return [
    {
      texto: `docs/reporte.md: completo, de ${MINIMOS.palabrasReporte} palabras o más`,
      ok: reporte !== null && !pendiente(reporte) && palabras(reporte) >= MINIMOS.palabrasReporte,
      detalle: `${palabras(reporte)} palabras${pendiente(reporte) ? ", contiene COMPLETAR" : ""}`,
    },
    {
      texto: `docs/bitacora-ia.md: reflexión final de ${MINIMOS.palabrasReflexion} palabras o más`,
      ok: palabras(reflexion) >= MINIMOS.palabrasReflexion,
      detalle: `${palabras(reflexion)} palabras`,
    },
    {
      texto: "package.json: versión 1.0.0 o posterior",
      ok: /^[1-9]\d*\.\d+\.\d+/.test(version),
      detalle: version,
    },
  ];
}

/** Revisiones de archivos del entregable n. No ejecuta código del repositorio. */
export function revisarArchivos(dir, n) {
  return {
    requisitos: revisarHistorias(dir),
    diseno: revisarDiseno(dir),
    repositorio: revisarRepositorio(dir),
    avance: n >= 2 ? revisarAvance(dir) : [],
    cierre: n >= 3 ? revisarCierre(dir) : [],
  };
}

/** Ejecuta las pruebas del repositorio y mide la cobertura de líneas de src/dominio. */
export function medirPruebas(dir, { env = process.env, timeout = 180_000 } = {}) {
  const tmp = mkdtempSync(join(tmpdir(), "proyecto-"));
  const json = join(tmp, "pruebas.json");
  spawnSync(
    process.execPath,
    [
      join(dir, "node_modules/vitest/vitest.mjs"),
      "run",
      "--reporter=json",
      `--outputFile=${json}`,
      "--coverage.enabled",
      "--coverage.provider=v8",
      "--coverage.reporter=json-summary",
      "--coverage.include=src/**/*.ts",
      "--coverage.reportOnFailure",
      `--coverage.reportsDirectory=${join(tmp, "cobertura")}`,
    ],
    { cwd: dir, env, timeout, encoding: "utf8" },
  );
  const resultado = { pasan: 0, fallan: 0, integracion: 0, cobertura: 0, error: !existsSync(json) };
  const normal = (ruta) => ruta.replaceAll("\\", "/");
  if (!resultado.error) {
    const j = JSON.parse(readFileSync(json, "utf8"));
    resultado.pasan = j.numPassedTests;
    resultado.fallan =
      j.numFailedTests +
      j.testResults.filter((t) => t.status === "failed" && t.assertionResults.length === 0).length;
    resultado.integracion = j.testResults
      .filter((t) => normal(t.name).includes("/src/integracion/"))
      .flatMap((t) => t.assertionResults)
      .filter((a) => a.status === "passed").length;
  }
  const resumen = join(tmp, "cobertura", "coverage-summary.json");
  if (existsSync(resumen)) {
    const lineas = Object.entries(JSON.parse(readFileSync(resumen, "utf8")))
      .filter(([f]) => normal(f).includes("/src/dominio/"))
      .map(([, v]) => v.lines);
    const total = lineas.reduce((s, l) => s + l.total, 0);
    resultado.cobertura = total
      ? Math.round((lineas.reduce((s, l) => s + l.covered, 0) / total) * 1000) / 10
      : 0;
  }
  rmSync(tmp, { recursive: true, force: true });
  return resultado;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const n = Number(process.argv[2]);
  if (![1, 2, 3].includes(n)) {
    console.error("Uso: node ../verificar.mjs <1, 2 o 3>");
    process.exit(2);
  }
  const dir = process.cwd();
  const grupos = revisarArchivos(dir, n);
  const p = medirPruebas(dir);
  const minimo = MINIMOS.integracion[n];
  const pruebas = [
    {
      texto: "Todas las pruebas pasan",
      ok: !p.error && p.fallan === 0 && p.pasan > 0,
      detalle: p.error
        ? "Vitest no se pudo ejecutar: ¿falta npm install?"
        : `${p.pasan} pasan, ${p.fallan} fallan`,
    },
    {
      texto: `src/integracion: ${minimo} prueba(s) de integración o más`,
      ok: p.integracion >= minimo,
      detalle: `${p.integracion}`,
    },
    {
      texto: `src/dominio: cobertura de líneas de ${MINIMOS.cobertura} % o más`,
      ok: p.cobertura >= MINIMOS.cobertura,
      detalle: `${p.cobertura} %`,
    },
  ];
  const lista = [...Object.values(grupos).flat(), ...pruebas];
  for (const r of lista)
    console.log(`${r.ok ? "✓" : "✗"} ${r.texto}${r.detalle ? ` (${r.detalle})` : ""}`);
  const faltan = lista.filter((r) => !r.ok).length;
  console.log(
    faltan
      ? `\nFaltan ${faltan} de ${lista.length} revisiones.`
      : `\nCompleto: ${lista.length} de ${lista.length} revisiones.`,
  );
  console.log("Los pull requests, la protección de main y la redacción se revisan aparte.");
  process.exitCode = faltan ? 1 : 0;
}
