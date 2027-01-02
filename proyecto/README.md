# Proyecto integrador

Propósito: construir en equipo una aplicación pequeña que integre las prácticas del curso: diseño detallado, pruebas, revisión de código, validación de entradas, seguridad, integración continua y uso documentado de la IA.

| Dato | Valor |
| --- | --- |
| Semanas | 12 a 14 |
| Equipos | De 3 o 4 personas del mismo grupo |
| Peso en la calificación | Proyecto 35 % y exposición 10 % |
| Requisito para presentarlo | Mínimo 6 en actividades y en exámenes parciales, y 80 % de asistencia |
| Mínimo aprobatorio | 6 en el proyecto y 6 en la exposición. Con menos de 6 en cualquiera se presenta el examen ordinario |

## Qué se construye

Una aplicación en **TypeScript** con un núcleo de dominio y una API HTTP o una interfaz de línea de comandos. No se pide interfaz gráfica: si el equipo la agrega, no suma puntos. El [catálogo de temas](temas.md) ofrece diez opciones y las condiciones para proponer otra.

### Requisitos mínimos

| # | Requisito | Dónde se comprueba |
| --- | --- | --- |
| 1 | `main` protegida: todo cambio entra por pull request aprobado por otra persona del equipo | Reglas del repositorio y pull requests |
| 2 | Integración continua con TypeScript estricto, ESLint, Prettier y Vitest, más análisis de seguridad con CodeQL | Pestaña **Actions** |
| 3 | Cobertura de líneas de 70 % o más en `src/dominio` | `npm run coverage` |
| 4 | Al menos 3 pruebas de integración en `src/integracion` | `npm test` |
| 5 | Validación de toda entrada externa, errores explícitos y ningún secreto en el repositorio | Código y pruebas |
| 6 | README con propósito, instalación, uso y arquitectura; decisiones de arquitectura (ADR) breves | `README.md` y `docs/adr/` |
| 7 | Análisis de costo de la rutina más costosa, con notación Big O y una medición | `docs/costo.md` |
| 8 | Bitácora de IA: qué se pidió, qué se aceptó, qué se corrigió y cómo se verificó | `docs/bitacora-ia.md` |

### Estructura del repositorio

Los nombres en **negritas** son obligatorios, porque la calificación los busca ahí.

| Ruta | Contenido |
| --- | --- |
| **`src/dominio/`** | Reglas de negocio y sus pruebas de unidad. No importa bases de datos, red ni `express` |
| `src/aplicacion/` | Coordinación de cada operación e interfaces que necesita |
| `src/infraestructura/` | Persistencia y servicios externos |
| `src/api/` o `src/cli/` | Entrada a la aplicación: validación y presentación de resultados |
| **`src/integracion/`** | Pruebas que recorren la aplicación completa |
| **`docs/`** | `historias.md`, `diseno.md`, `adr/`, `bitacora-ia.md`, `costo.md`, `revision-cruzada.md` y `reporte.md` |

El [ejemplo de las bicicletas](ejemplo/README.md) tiene esta estructura y funciona. Sirve para consultarlo; el proyecto se construye con el tema del equipo.

## Entregables

| Entregable | Semana | Peso | Contenido | Plazo |
| --- | --- | --- | --- | --- |
| [Entregable 1](entregable-1.md) | 12 | 20 % | Historias, diseño detallado, tablero y repositorio con CI y una rebanada que funciona | Antes de la sesión 1 de la semana 13 |
| [Entregable 2](entregable-2.md) | 13 | 30 % | Funcionalidad principal con pruebas, PR revisados, análisis de costo y bitácora de IA | Antes de la sesión 1 de la semana 14 |
| [Entregable 3](entregable-3.md) | 14 | 50 % | Producto final, reporte técnico y versión 1.0.0 | Antes de la sesión 2 de la semana 14, igual para todos los equipos |
| Exposición | 14 | Aparte, 10 % | 15 minutos: 10 de exposición con demostración y 5 de preguntas | Sesiones 2 y 3 de la semana 14 |

**Cómo se entrega.** Cada entregable es una etiqueta de Git en `main`: `entrega-1`, `entrega-2` y `entrega-3`. Se califica el contenido de esa etiqueta. En Eminus, **cada integrante** pega su propio enlace, con el repositorio del equipo y su usuario de GitHub:

```text
https://github.com/<dueño>/<repositorio>/commits?author=<tu-usuario>
```

El repositorio es **público** y su nombre, sus documentos y sus commits no llevan nombres completos ni matrículas: en los documentos se usa el usuario de GitHub.

## Cómo se trabaja en clase

Las sesiones son de taller. El docente asesora a cada equipo unos 15 minutos por turno, según el orden que se publica al inicio de la sesión. Para aprovecharla, el equipo lleva abierto su tablero, el pull request en curso y una pregunta escrita.

## Uso de IA

Se permite cualquier herramienta, incluidos los agentes que modifican el repositorio. Las condiciones son cuatro:

1. Todo código generado entra por pull request y lo revisa una persona del equipo que no lo generó.
2. Cada uso que llega al repositorio se registra en la bitácora.
3. No se envían secretos ni datos personales a ninguna herramienta.
4. Cualquier integrante puede explicar cualquier parte del código durante la exposición.

Usar IA no resta puntos. Entregar código que el equipo no puede explicar, o no declarar su uso, sí los resta.

## Calificación

Las [rúbricas](rubricas.md) describen cada criterio, la coevaluación y el ajuste individual.

```text
Proyecto del equipo = 0.20 × E1 + 0.30 × E2 + 0.50 × E3
Proyecto individual = Proyecto del equipo + ajuste individual
```

Ejemplo: con 9 en E1, 8 en E2 y 9 en E3, el equipo obtiene 1.8 + 2.4 + 4.5 = 8.7.

## Plantillas

La carpeta [plantillas/](plantillas/) contiene los documentos de `docs/` con sus secciones. El [entregable 1](entregable-1.md) da los comandos para descargarlos. El verificador `verificar.mjs` revisa en tu computadora si la entrega está completa; no asigna calificación.

## Situaciones del equipo

| Situación | Qué hacer |
| --- | --- |
| Una persona no responde durante 2 días | Avisar al docente con el enlace al tablero. Se redistribuyen sus tareas y se registra en el tablero |
| Desacuerdo sobre una decisión técnica | Escribir las dos opciones en un ADR, con sus consecuencias, y decidir con ese texto. Si persiste, llevarlo a la asesoría |
| El alcance no cabe en el tiempo | Quitar historias «podría» y después «debería». Las «debe» se reducen solo con el visto bueno del docente |
| Una persona deja el equipo | Avisar al docente. El equipo ajusta el alcance y conserva los plazos |
