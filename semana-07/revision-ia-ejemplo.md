# Revisión de ejemplo de un asistente de IA

Material didáctico: esta revisión la redactó el curso con el formato y los errores típicos de un asistente. Úsala en la parte C de la [práctica 7](../practicas/p07.md) si no tienes acceso a uno. Contiene aciertos y falsos positivos, y **omite defectos que sí existen**.

| # | Línea | Severidad que propone | Comentario |
| --- | --- | --- | --- |
| 1 | 24 | Crítica | La condición `diasAntes > 7` excluye el caso de exactamente 7 días. Debería ser `>= 7`. |
| 2 | 26 | Crítica | Si `diasAntes` es negativo, la función lanza una excepción no controlada. |
| 3 | 44 | Alta | `monto - COMISION` puede producir valores negativos cuando el pago es pequeño. Usa `Math.max(0, …)`. |
| 4 | 46 | Crítica | Usar `number` para dinero es un error grave. Integra una biblioteca de precisión arbitraria antes de fusionar. |
| 5 | 55 | Alta | `reduce` lanza `TypeError` si la lista está vacía. Agrega una validación previa. |
| 6 | 60 | Media | La copia `[...this.lista]` es innecesaria y afecta el rendimiento. Devuelve `this.lista` directamente. |
| 7 | 64 | Baja | El parámetro `n` podría llamarse `cantidad`. |

> **Resumen del asistente:** «El código está bien estructurado. Tras corregir los puntos anteriores, está listo para fusionarse».
