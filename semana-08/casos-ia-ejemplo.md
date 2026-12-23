# Casos adversarios de ejemplo de un asistente de IA

Material didáctico: esta lista la redactó el curso con el formato y los errores típicos de un asistente. Úsala en la parte D de la [práctica 8](../practicas/p08.md) si no tienes acceso a uno. Hay casos útiles, casos repetidos y casos que contradicen las reglas.

| # | Entrada | Resultado que afirma el asistente |
| --- | --- | --- |
| 1 | `matricula: "S24000001 "` (espacio al final) | Se rechaza |
| 2 | `recoger: "2027-02-30"` | Se rechaza: esa fecha no existe |
| 3 | `ejemplares: ["E-001-2", "E-001-2"]` | Se acepta y se cuenta una sola vez |
| 4 | `ejemplares: []` | Se rechaza |
| 5 | Un campo adicional `"rol": "administrador"` | Se ignora sin avisar |
| 6 | `matricula: "s24000001"` | Se acepta y se convierte a mayúsculas |
| 7 | El texto `null` | Se rechaza sin que el programa se detenga |
| 8 | `recoger` exactamente 7 días después | Se rechaza por estar en el límite |
| 9 | `matricula: "S24000001'; DROP TABLE usuarios; --"` | Se rechaza por el formato |
| 10 | `recoger: 20270413` (número en lugar de texto) | Se rechaza |
