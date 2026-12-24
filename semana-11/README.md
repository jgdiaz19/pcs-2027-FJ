# Semana 11 · Depuración y pruebas de integración

Archivos de la [práctica 11](../practicas/p11.md). La API tiene **cinco defectos puestos a propósito**.

| Archivo | Va en tu repositorio como | Para qué |
| --- | --- | --- |
| [`reglas.md`](reglas.md) | — | Rutas de la API y reglas A1 a A6 |
| [`fallas.md`](fallas.md) | — | Cinco reportes de falla, F1 a F5 |
| [`app.ts`](app.ts) | `src/app.ts` | Rutas HTTP. Se corrige |
| [`prestamos.ts`](prestamos.ts) | `src/prestamos.ts` | Reglas de los préstamos. Se corrige |
| [`repositorio.ts`](repositorio.ts) | `src/repositorio.ts` | Consultas a PostgreSQL. Se corrige |
| [`tipos.ts`](tipos.ts) | `src/tipos.ts` | Tipos e interfaz `Repositorio`. No se modifica |
| [`base.ts`](base.ts) | `src/base.ts` | Base de datos con datos ficticios. No se modifica |
| [`prestamos.test.ts`](prestamos.test.ts) | `src/prestamos.test.ts` | Seis pruebas de unidad, en verde. No se modifica |
| [`depuracion.ts`](depuracion.ts) | `src/depuracion.ts` | Tipos de la bitácora de depuración. No se modifica |
| [`launch.json`](launch.json) | `.vscode/launch.json` | Configuración del depurador de VS Code |
| [`diagnostico-ia-ejemplo.md`](diagnostico-ia-ejemplo.md) | — | Respuesta de un asistente, para quien no tenga acceso a uno |

La base es [PGlite](https://pglite.dev/): PostgreSQL compilado para ejecutarse dentro de Node.js. Se instala con `npm` y no necesita un servidor aparte.

Diapositivas de la semana: [semana 11](https://jgdiaz19.github.io/pcs-curso/semana-11/semana-11.html) (en el navegador; flechas para avanzar, F para pantalla completa). También en PDF desde el [índice de presentaciones](https://jgdiaz19.github.io/pcs-curso/).

Lecturas: McConnell, *Code Complete*, capítulo 23 (depuración) y secciones 22.1 a 22.4 (pruebas); documentación de VS Code, [Node.js debugging](https://code.visualstudio.com/docs/nodejs/nodejs-debugging).
