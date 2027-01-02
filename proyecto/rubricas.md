# Rúbricas del proyecto integrador

Cada entregable se califica con cuatro criterios de 0 a 3 puntos. Calificación = puntos ÷ 12 × 10. La calificación es del equipo; el [ajuste individual](#ajuste-individual) se aplica al final.

**Cómo se califica.** Un programa comprueba lo que se puede medir en la etiqueta: archivos, tipos, linter, formato, cobertura, pruebas y pull requests. Un asistente de IA propone el puntaje de los criterios que exigen lectura, a partir de una copia sin nombres ni usuarios. El docente revisa y decide. Cualquier calificación puede revisarse a solicitud.

## Entregable 1

| Criterio | 3 Sobresaliente | 2 Suficiente | 1 Insuficiente | 0 No presenta |
| --- | --- | --- | --- | --- |
| Requisitos y alcance | 6 historias o más, independientes y con valor para quien usa el sistema; criterios de aceptación con valores concretos, incluidos límites y rechazos; lo que queda fuera es explícito | 6 historias o más, pero algunos criterios no se pueden comprobar | Menos de 6 historias o sin criterios de aceptación | Sin historias |
| Diseño detallado | Clases, secuencia y contratos coherentes con las reglas; dominio sin dependencias técnicas; 2 ADR o más con alternativas y consecuencias | Diagramas y ADR completos, con alguna incoherencia entre ellos o con las reglas | Falta un diagrama o hay menos de 2 ADR | Sin diseño |
| Repositorio y rebanada vertical | `npm run check` sin errores ni advertencias, CodeQL activo, `main` protegida y una rebanada con prueba de unidad y de integración | La rebanada funciona, pero hay advertencias o falta una de las protecciones | La CI falla o no hay rebanada | Sin repositorio con CI |
| Proceso y honestidad | Cada integrante tiene un PR integrado y aprobado por otra persona; revisiones con comentarios concretos; tablero al día; uso de IA declarado | PR completos, con revisiones sin comentarios o contribuciones muy desiguales | PR integrados sin revisión | Cambios directos en `main` o IA no declarada |

## Entregable 2

| Criterio | 3 Sobresaliente | 2 Suficiente | 1 Insuficiente | 0 No presenta |
| --- | --- | --- | --- | --- |
| Funcionalidad | Todas las historias «debe» cumplen sus criterios de aceptación, con sus límites y rechazos | La operación principal está completa y falta alguna historia «debe» | La operación principal está incompleta | No ejecuta |
| Calidad y estándares | `npm run check` sin errores ni advertencias; responsabilidades separadas; entradas validadas; análisis de costo con Big O, 3 mediciones y una decisión fundamentada | Advertencias menores, o análisis de costo sin relación entre la medición y la decisión | Errores, o sin análisis de costo | No compila |
| Verificación | Cobertura del dominio de 70 % o más y 2 pruebas de integración o más, con aserciones sobre límites y rechazos | Cumple las cantidades, pero las pruebas cubren solo casos normales | Cobertura de 40 % a 69 % o sin pruebas de integración | Cobertura menor de 40 % |
| Proceso y honestidad | 2 PR o más por integrante, aprobados por otra persona y de tamaño revisable; revisión cruzada con 3 comentarios fundamentados y respuesta a los recibidos; bitácora de IA con verificación específica | PR y revisión completos, con comentarios o registros genéricos | Falta la revisión cruzada o la bitácora | Sin PR o IA no declarada |

## Entregable 3

| Criterio | 3 Sobresaliente | 2 Suficiente | 1 Insuficiente | 0 No presenta |
| --- | --- | --- | --- | --- |
| Funcionalidad | El producto cumple el alcance comprometido y se instala desde una copia nueva con solo el README; versión `v1.0.0` publicada | Cumple las historias «debe», con defectos menores declarados | La operación principal falla en algún caso previsto | No ejecuta |
| Calidad y estándares | `npm run check` y CodeQL sin errores ni advertencias; validación y errores explícitos en todas las entradas; sin secretos | Advertencias menores o alguna entrada sin validar | Errores, o alertas de seguridad sin atender | No compila |
| Verificación | Cobertura del dominio de 70 % o más y 3 pruebas de integración o más, con al menos un rechazo; las pruebas comprueban las reglas del tema | Cumple las cantidades, con reglas sin comprobar | Cobertura de 40 % a 69 % o menos de 3 pruebas de integración | Cobertura menor de 40 % |
| Reporte y honestidad | Reporte completo, bien escrito y con enlaces a la evidencia; limitaciones declaradas; bitácora de IA completa, con una reflexión apoyada en registros concretos | Reporte completo con afirmaciones sin evidencia, o reflexión general | Reporte incompleto o con errores frecuentes de redacción | Sin reporte o IA no declarada |

## Exposición

La califica el docente durante las sesiones 2 y 3 de la semana 14. Los dos primeros criterios son del equipo y los dos últimos, individuales. Calificación = puntos ÷ 12 × 10.

| Criterio | 3 Sobresaliente | 2 Suficiente | 1 Insuficiente | 0 No presenta |
| --- | --- | --- | --- | --- |
| Contenido y demostración (equipo) | Completo: problema, demostración de un caso aceptado y uno rechazado, diseño, costo, IA y limitaciones | Falta un elemento, o la demostración se apoya en la grabación | Faltan dos o más elementos | No expone |
| Organización y tiempo (equipo) | Secuencia clara, participan todas las personas y termina en 10 minutos | Se excede o termina antes por hasta 2 minutos | Participación muy desigual o sin concluir | No expone |
| Claridad y fluidez (individual) | Explica con precisión, sin leer, y con los términos del curso | Explica con claridad, con apoyo frecuente en la lectura | Lectura continua o explicación confusa | No participa |
| Defensa del código (individual) | Ubica y explica el código que se le señala, justifica la decisión y prevé el efecto de un cambio | Explica qué hace el código, sin justificar la decisión | Explica solo la parte que escribió | No puede explicarlo |

## Coevaluación

Cada persona califica a las demás, no a sí misma, de 0 a 3 en cada criterio. Es confidencial.

| Criterio | 3 | 2 | 1 | 0 |
| --- | --- | --- | --- | --- |
| Cumplimiento | Terminó lo acordado en la fecha | Terminó con retrasos que avisó | Retrasos sin aviso | No cumplió |
| Calidad del trabajo | Integró su trabajo casi sin correcciones de fondo | Requirió algunas correcciones | Otras personas lo rehicieron | No aportó |
| Revisión y ayuda | Revisó a tiempo y con comentarios útiles | Revisó con comentarios generales | Aprobó sin leer | No revisó |
| Comunicación y respeto | Informó avances, escuchó y argumentó con respeto | Comunicación irregular | Difícil de contactar | Impidió el trabajo |

Cada puntaje de 0 o 1 lleva una frase con un hecho concreto, por ejemplo «su tarea #14 se reasignó el jueves».

## Ajuste individual

El docente compara el promedio de la coevaluación (de 0 a 12) con las contribuciones en Git (pull requests, revisiones y commits) y con la defensa del código.

| Evidencia | Ajuste a la calificación del proyecto |
| --- | --- |
| Promedio de 8 o más y PR integrados en los tres entregables | 0 |
| Promedio de 5 a 7.9, o sin PR integrado en un entregable | −1 |
| Promedio menor de 5, o sin PR integrado en dos entregables | −2 |
| Sin contribuciones, o no puede explicar ninguna parte del código | Se califica por separado, según lo que pueda demostrar |

Una coevaluación baja que no coincide con las contribuciones no se aplica de manera automática: el docente conversa antes con el equipo. El número de commits o de líneas no se usa como medida de calidad.
