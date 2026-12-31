# Semana 6 · Técnicas de codificación, rutinas de alta calidad y notación Big O

## Práctica 6

Archivos de inicio de la [práctica 6](../practicas/p06.md). Se descargan con `curl` desde la guía; no los copies a mano.

| Archivo | Va en tu repositorio como | Para qué |
| --- | --- | --- |
| [`mostrador.ts`](mostrador.ts) | `src/mostrador.ts` | Código heredado del mostrador de la biblioteca, con *code smells* |
| [`mostrador.test.ts`](mostrador.test.ts) | `src/mostrador.test.ts` | Red de 5 pruebas incompleta: se completa antes de refactorizar |
| [`eslint.config.js`](eslint.config.js) | `eslint.config.js` | Límites de una rutina de calidad como errores. No se modifica |
| [`corte.ts`](corte.ts) | `src/corte.ts` | Parte E: cuatro rutinas correctas cuyo costo se analiza |
| [`corte.test.ts`](corte.test.ts) | `src/corte.test.ts` | 6 pruebas que deben seguir en verde. No se modifica |
| [`medir-corte.js`](medir-corte.js) | `medir-corte.js` | Mide las cuatro rutinas y calcula la razón al duplicar los datos |

## Taller de la sesión 2: notación Big O

| Archivo | Para qué |
| --- | --- |
| [`costo/circulacion.ts`](costo/circulacion.ts) | Tres rutinas con costos distintos, para predecir, medir y explicar |
| [`costo/medir.js`](costo/medir.js) | `node medir.js` duplica préstamos y libros; `node medir.js 500` deja fijo el catálogo. Mide también `titulosConIndice` cuando la escribes |

Los dos se guardan en una carpeta aparte y se ejecutan con Node.js 22.18 o posterior, sin instalar nada.

## Consulta

Diapositivas de la semana: [semana 6](https://jgdiaz19.github.io/pcs-curso/semana-06/semana-06.html) (en el navegador; flechas para avanzar, F para pantalla completa). También en PDF desde el [índice de presentaciones](https://jgdiaz19.github.io/pcs-curso/).

Lecturas: McConnell, *Code Complete*, capítulo 7 (rutinas de alta calidad); Fowler, *Refactoring*, capítulo 3 (*code smells*); Cormen et al., *Introduction to Algorithms*, capítulos 2 y 3 (análisis y notación), o la [sección 1.4 de Sedgewick y Wayne](https://algs4.cs.princeton.edu/14analysis/), gratis en línea. El [catálogo de refactorizaciones](https://refactoring.com/catalog/) de Fowler se consulta gratis en línea.
