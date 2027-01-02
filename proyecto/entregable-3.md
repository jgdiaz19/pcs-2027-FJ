# Entregable 3 · Producto final, reporte y exposición

| Dato | Valor |
| --- | --- |
| Semana | 14 |
| Peso | 50 % del proyecto. La exposición se califica aparte y vale 10 % del curso |
| Entrega | Etiqueta `entrega-3`, versión `v1.0.0` publicada y enlace en Eminus, actividad «PI-E3» |
| Plazo | Antes de la sesión 2 de la semana 14, igual para todos los equipos |
| Evaluación | [Rúbrica del entregable 3](rubricas.md#entregable-3), 12 puntos, y [rúbrica de exposición](rubricas.md#exposición) |

Saberes que se ejercitan:

- **Teórico:** pruebas de integración; criterios de calidad de la construcción.
- **Heurístico:** entrega de una versión; documentación técnica; exposición y defensa del código.
- **Axiológico:** argumentación; responsabilidad; honestidad sobre las limitaciones del producto.

## Contenido

| Archivo o recurso | Qué contiene |
| --- | --- |
| Código | Las historias comprometidas, sin defectos conocidos que impidan la operación principal |
| Pruebas | Cobertura de **70 % o más** en `src/dominio` y **3 pruebas de integración o más**, con al menos un caso de rechazo |
| `README.md` | Instalación y uso comprobados por otro equipo en una copia nueva |
| `docs/reporte.md` | Reporte técnico, de 1 200 a 2 000 palabras |
| `docs/bitacora-ia.md` | Registros al día y la reflexión final del equipo |
| Versión | `v1.0.0` en **Releases**, con sus notas |
| Coevaluación | Individual y confidencial, en Eminus |

## Parte A. Cierre del producto (sesión 1)

1. Congelen el alcance: a partir de la sesión 1 solo se integran correcciones, pruebas y documentación.
2. Otro equipo clona el repositorio y sigue el README sin ayuda. Cada paso que falla o falta se registra como *issue* y se corrige.

   ```bash
   git clone https://github.com/<dueño>/<repositorio>.git prueba
   cd prueba
   npm ci
   npm run check
   npm start
   ```

3. Actualicen `"version": "1.0.0"` en `package.json` por medio de un pull request.

## Parte B. Reporte técnico

Usen la [plantilla](plantillas/docs/reporte.md). El reporte explica decisiones y resultados con enlaces a la evidencia (pull requests, archivos, mediciones); no copia el código. Incluye una sección de limitaciones conocidas: declarar un defecto no resta puntos y ocultarlo sí.

## Parte C. Entrega

```bash
git switch main && git pull
npm run check
node ../verificar.mjs 3
git tag -a entrega-3 -m "Entregable 3"
git push origin entrega-3
```

Después, en GitHub: **Releases → Draft a new release**, etiqueta nueva `v1.0.0` sobre `main`, notas de la versión y **Publish release**. Cada integrante pega su enlace en Eminus, actividad «PI-E3».

## Parte D. Exposición (sesiones 2 y 3)

Cada equipo dispone de 15 minutos. El orden se sortea en la sesión 1.

| Minutos | Parte | Contenido |
| --- | --- | --- |
| 0 a 2 | Problema y alcance | Quién lo usa, qué resuelve y qué quedó fuera |
| 2 a 6 | Demostración en vivo | La operación principal y un caso rechazado por una regla |
| 6 a 9 | Diseño y evidencia | Un diagrama, una decisión con su consecuencia, las pruebas y el análisis de costo |
| 9 a 10 | Uso de IA y limitaciones | Un caso en que se corrigió a la herramienta y qué falta por hacer |
| 10 a 15 | Preguntas | El docente elige la parte del código y a la persona que la explica |

Exponen todas las personas del equipo. Lleven una grabación breve de la demostración, por si falla la red o el equipo de cómputo. El reloj se detiene a los 10 minutos.

## Parte E. Coevaluación

Cada persona llena la [coevaluación](rubricas.md#coevaluación) en Eminus, actividad «PI-Coevaluación», a más tardar el día de la sesión 3. Solo la lee el docente.

## Problemas frecuentes

| Problema | Solución |
| --- | --- |
| `npm ci` falla en la copia nueva | `package-lock.json` no corresponde a `package.json`. Ejecutar `npm install` e integrar el archivo |
| Funciona en una computadora y no en otra | Falta documentar una variable de entorno, o hay una ruta absoluta en el código |
| La demostración depende de datos previos | Agregar un comando que cargue datos ficticios y documentarlo en el README |
| Se encontró un defecto después de la etiqueta y antes del plazo | Corregirlo por pull request y volver a crear la etiqueta |
| Se encontró un defecto después del plazo | Registrarlo como *issue* y mencionarlo en la exposición. Se califica el contenido de `entrega-3` |
