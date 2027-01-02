# Principios de Construcción de Software · febrero – julio 2027

Licenciatura en Ingeniería de Software · Universidad Veracruzana
Mtro. Jorge E. González Díaz · Grupos 401, 402 y 403

Este repositorio reúne las guías de práctica y el calendario del curso. El curso dura 15 semanas, numeradas de 0 a 14: la semana 0 es de [nivelación en Git y GitHub](semana-00/README.md). El contenido, las actividades y las entregas están en **Eminus**.

## Temario

El contenido se organiza en cuatro unidades y el proyecto integrador, a lo largo de 15 semanas numeradas de 0 a 14. El [temario completo](TEMARIO.md) muestra cada tema con su semana, su práctica y el enlace a sus diapositivas cuando ya están publicadas.

| Unidad | Semanas | Temas |
| --- | --- | --- |
| U1 · Fundamentos de la construcción | 0 a 3 | Git y GitHub · concepto de construcción · complejidad y cambio · pruebas y TDD |
| U2 · Diseño en la construcción | 4 y 5 | Diseño en bloques · diseño detallado · examen parcial 1 |
| U3 · Calidad en el código | 6 a 9 | Rutinas de calidad y notación Big O · revisión de código · programación defensiva · seguridad |
| U4 · Construcción de programas | 10 y 11 | Reutilización · depuración e integración · examen parcial 2 |
| Proyecto integrador | 12 a 14 | Arranque · construcción iterativa · cierre y exposición |

Las diapositivas se abren en el navegador desde el [índice de presentaciones](https://jgdiaz19.github.io/pcs-curso/) o desde el temario; cada una se puede descargar en PDF.

## Evaluación y acreditación

| Evidencia | Peso |
| --- | --- |
| Actividades (prácticas y lecturas) | 30 % |
| Exámenes parciales (semanas 5 y 11) | 25 % |
| Proyecto integrador | 35 % |
| Exposición | 10 % |

> **Mínimo de 6 en cada evidencia.** Con mínimo 6 en actividades y en exámenes parciales, además de 80 % de asistencia, tienes derecho a presentar el proyecto integrador y puedes aprobar sin examen ordinario. Con menos de 6 en cualquier evidencia presentas el examen ordinario, aunque el promedio ponderado sea aprobatorio. Ejemplo: 5 en exámenes y 10 en todo lo demás da 8.75 ponderado, y aun así se presenta el ordinario. Si no apruebas el ordinario, sigue el extraordinario y después el título de suficiencia.

## Cómo empezar una práctica

1. Abre [pcs-plantilla](https://github.com/jgdiaz19/pcs-plantilla) y pulsa **Use this template → Create a new repository**.
2. Nombra el repositorio como indica la guía (por ejemplo `pcs-p01`) y déjalo **público**. No uses tu nombre ni tu matrícula en el nombre.
3. Trabaja en una rama, abre un pull request y llena la plantilla, incluida la sección «Uso de IA».
4. Entrega en Eminus solo el enlace a tu pull request.

## Cómo se califican las prácticas

- **Automática (9 de 12 puntos):** pruebas del docente, tipos, linter, formato y la capacidad de tus pruebas para detectar versiones defectuosas del código.
- **Asistida (3 de 12 puntos):** proceso y honestidad (PR, commits, «Uso de IA» y reflexión), propuesto con rúbrica a partir de una copia anónima y revisado por el docente.
- Cualquier calificación puede revisarse a solicitud.

## Material de referencia

Libros y documentación del curso, con dónde conseguirlos y qué leer en cada actividad: [referencias/](referencias/README.md).

## Prácticas

Todas las prácticas trabajan el mismo sistema, la **Biblioteca Universitaria**: [presentación del caso, reglas de negocio, diccionario de datos y esquema](biblioteca/README.md).

| Semana | Práctica | Guía |
| --- | --- | --- |
| 0 | Diagnóstico de Git y GitHub ([semana 0](semana-00/README.md)) | [practicas/p00.md](practicas/p00.md) |
| 1 | Entorno de construcción y primer pull request | [practicas/p01.md](practicas/p01.md) |
| 2 | Reducir la complejidad de un programa heredado y medir el impacto de un cambio ([archivos de inicio](semana-02/README.md)) | [practicas/p02.md](practicas/p02.md) |
| 3 | Kata TDD en parejas | [practicas/p03.md](practicas/p03.md) |
| 4 | Desacoplamiento de un módulo mediante interfaces e inyección de dependencias ([archivos de inicio](semana-04/README.md)) | [practicas/p04.md](practicas/p04.md) |
| 5 | Construcción de un módulo a partir de un diseño detallado ([diseño](semana-05/diseno.md)) | [practicas/p05.md](practicas/p05.md) |
| 6 | Catálogo de code smells, refactorización con pruebas como red y análisis de costo ([archivos de inicio](semana-06/README.md)) | [practicas/p06.md](practicas/p06.md) |
| 7 | Revisión de código: hallazgos, comparación con IA y revisión cruzada ([archivos de inicio](semana-07/README.md)) | [practicas/p07.md](practicas/p07.md) |
| 8 | Programación defensiva: validación, aserciones y manejo de errores ([archivos de inicio](semana-08/README.md)) | [practicas/p08.md](practicas/p08.md) |
| 9 | Seguridad: auditoría y corrección del portal de la biblioteca ([archivos de inicio](semana-09/README.md)) | [practicas/p09.md](practicas/p09.md) |
| 10 | Reutilización: paquete versionado con las reglas de la biblioteca ([archivos de inicio](semana-10/README.md)) | [practicas/p10.md](practicas/p10.md) |
| 11 | Depuración y pruebas de integración de la API de préstamos ([archivos de inicio](semana-11/README.md)) | [practicas/p11.md](practicas/p11.md) |

## Proyecto integrador

Semanas 12 a 14, en equipos de 3 o 4 personas: [guía del proyecto](proyecto/README.md), [catálogo de temas](proyecto/temas.md), [rúbricas](proyecto/rubricas.md) y [ejemplo que funciona](proyecto/ejemplo/README.md).

| Semana | Entregable | Guía |
| --- | --- | --- |
| 12 | Alcance, diseño detallado y repositorio con CI ([semana 12](semana-12/README.md)) | [proyecto/entregable-1.md](proyecto/entregable-1.md) |
| 13 | Funcionalidad principal, revisión cruzada y análisis de costo ([semana 13](semana-13/README.md)) | [proyecto/entregable-2.md](proyecto/entregable-2.md) |
| 14 | Producto final, reporte y exposición ([semana 14](semana-14/README.md)) | [proyecto/entregable-3.md](proyecto/entregable-3.md) |
