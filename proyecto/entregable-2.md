# Entregable 2 · Funcionalidad principal

| Dato | Valor |
| --- | --- |
| Semana | 13 |
| Peso | 30 % del proyecto |
| Entrega | Etiqueta `entrega-2` en `main` y enlace en Eminus, actividad «PI-E2» |
| Plazo | Antes de la sesión 1 de la semana 14 |
| Evaluación | [Rúbrica del entregable 2](rubricas.md#entregable-2), 12 puntos |

Saberes que se ejercitan:

- **Teórico:** construcción iterativa; integración continua; notación Big O.
- **Heurístico:** pruebas de unidad e integración; revisión de código; medición de una rutina.
- **Axiológico:** disposición a recibir y dar crítica; tolerancia; responsabilidad con los acuerdos del equipo.

## Contenido

| Archivo o recurso | Qué contiene |
| --- | --- |
| Código | Todas las historias con prioridad «debe» en `main`, con sus criterios de aceptación probados |
| Pruebas | Cobertura de **70 % o más** en `src/dominio` y **2 pruebas de integración o más** |
| Pull requests | Al menos **2 integrados por integrante** desde `entrega-1`, cada uno aprobado por otra persona |
| `docs/costo.md` | Costo en notación Big O, medición con al menos 3 tamaños y decisión |
| `docs/bitacora-ia.md` | Al menos **un registro por integrante**. Quien no usó IA escribe «Ninguno» y cómo resolvió la tarea |
| `docs/revision-cruzada.md` | Revisión hecha a otro equipo y respuesta a los hallazgos recibidos |
| Tablero | Al día: las historias terminadas están en «Hecho» |

## Parte A. Plan del incremento (sesión 1)

1. Divide cada historia «debe» en tareas que se integren en un día o menos.
2. Cada persona tiene **una** tarea en curso. Antes de empezar otra, revisa los pull requests que esperan.
3. Acuerden la definición de terminado:

   - [ ] Cumple los criterios de aceptación y cada uno tiene su prueba.
   - [ ] `npm run check` y CodeQL en verde.
   - [ ] Una persona distinta de quien lo escribió lo aprobó.
   - [ ] La bitácora de IA y el tablero están al día.

## Parte B. Ciclo de cada tarea (toda la semana)

```bash
git switch main && git pull
git switch -c feat/<tarea>
# prueba en rojo, código mínimo, refactorización
npm run check
git push -u origin feat/<tarea>
```

Abre el pull request con `Closes #<número>`, pide la revisión a otra persona y responde cada comentario. La persona que revisa usa la [lista de verificación](../semana-07/lista-verificacion.md).

## Parte C. Análisis de costo (sesión 2)

1. En `docs/costo.md`, indica qué representa `n` y cuenta la operación que más se repite en el peor caso.
2. Mide con 3 tamaños, cada uno el doble del anterior, y usa la mediana de varias ejecuciones. El [ejemplo](ejemplo/docs/costo.md) muestra el formato.
3. Decide: conservar la rutina o cambiarla. Ambas respuestas son válidas si se apoyan en el volumen esperado y en la medición.

## Parte D. Revisión cruzada entre equipos (sesión 3)

El docente asigna a cada equipo otro repositorio.

1. El equipo revisado indica un pull request de **400 líneas o menos**, abierto o integrado en la semana.
2. El equipo revisor deja **al menos 3 comentarios** en ese pull request. Cada uno lleva su etiqueta (`bloqueante`, `sugerencia`, `pregunta` o `acierto`), la entrada que provoca el problema y la razón.
3. El equipo revisado responde cada comentario: corrige, o explica por qué no.
4. Los dos registran el resultado en `docs/revision-cruzada.md`.

La rúbrica califica la revisión que el equipo hizo y la respuesta que dio. Los defectos que otro equipo encuentre no restan puntos.

## Parte E. Entrega

```bash
git switch main && git pull
npm run check
node ../verificar.mjs 2
git tag -a entrega-2 -m "Entregable 2"
git push origin entrega-2
```

Cada integrante pega su enlace en Eminus, actividad «PI-E2».

## Problemas frecuentes

| Problema | Solución |
| --- | --- |
| Un pull request lleva más de un día abierto | Dividirlo, o pedir la revisión a otra persona en el momento |
| Conflictos en el mismo archivo en cada integración | Dos tareas modifican la misma responsabilidad. Separar el archivo o hacer las tareas en orden |
| La cobertura es alta y un error pasó | La línea se ejecutó sin que una aserción revisara su resultado. Agregar la prueba del caso |
| La CI pasa en la rama y falla en `main` | La rama no tenía los últimos cambios. `git switch <rama>`, `git merge main` y volver a probar |
| La medición da 0 ms | El tamaño es pequeño. Duplicarlo hasta que la mediana supere unos milisegundos |
