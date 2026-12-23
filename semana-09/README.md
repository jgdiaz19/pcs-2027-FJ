# Semana 9 · Construcción segura

Archivos de la [práctica 9](../practicas/p09.md). El código tiene **vulnerabilidades puestas a propósito**: úsalo solo en tu repositorio de práctica.

| Archivo | Va en tu repositorio como | Para qué |
| --- | --- | --- |
| [`reglas.md`](reglas.md) | — | Reglas de seguridad S1 a S6 |
| [`base.ts`](base.ts) | `src/base.ts` | Base de datos en memoria con datos ficticios. No se modifica |
| [`portal.ts`](portal.ts) | `src/portal.ts` | El portal que vas a auditar y corregir |
| [`config.ts`](config.ts) | `src/config.ts` | Lectura de la clave de firma. También se corrige |
| [`portal.test.ts`](portal.test.ts) | `src/portal.test.ts` | Las 6 pruebas con las que empiezas |
| [`vulnerabilidad.ts`](vulnerabilidad.ts) | `src/vulnerabilidad.ts` | Tipos para registrar la auditoría. No se modifica |
| [`eslint.seguridad.config.js`](eslint.seguridad.config.js) | `eslint.seguridad.config.js` | Análisis estático de la parte B |
| [`codigo-ia-ejemplo.md`](codigo-ia-ejemplo.md) | — | Respuesta de un asistente, para quien no tenga acceso a uno |

Diapositivas de la semana: [semana 9](https://jgdiaz19.github.io/pcs-curso/semana-09/semana-09.html) (en el navegador; flechas para avanzar, F para pantalla completa). También en PDF desde el [índice de presentaciones](https://jgdiaz19.github.io/pcs-curso/).

Lecturas: OWASP, [Top 10:2025](https://top10.owasp.org/2025/) (introducción, A01, A05 y A10); OWASP Cheat Sheet Series, [SQL Injection Prevention](https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html) y [Authorization](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html).
