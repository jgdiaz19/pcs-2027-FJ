# Reglas de seguridad del portal

La biblioteca quiere publicar un portal de consulta. Un asistente de IA escribió la primera versión: compila, pasa la CI y sus 6 pruebas están en verde. Antes de publicarla hay que auditarla.

| # | Regla |
| --- | --- |
| S1 | El **texto** que se busca es un dato y nunca parte de la consulta SQL. Un título con apóstrofo se encuentra sin error |
| S2 | `orden` solo puede ser `titulo`, `anio` o `precio`. Cualquier otro valor se rechaza con `orden-invalido` |
| S3 | Cada persona ve **solo sus propios préstamos**; el personal administrativo ve todos. Un préstamo ajeno y uno inexistente responden lo mismo: `no-encontrado`, con el mismo mensaje. Sin sesión, `no-autorizado` |
| S4 | Solo el personal **administrativo** condona multas. Los demás reciben `no-autorizado` y la multa no cambia |
| S5 | La clave de firma viene de la variable de entorno `CLAVE_FIRMA`. Si falta o tiene menos de 32 caracteres, `claveDeFirma` **lanza** un error que no incluye el valor recibido |
| S6 | Una falla interna de `buscarLibros` responde `error-interno` con un mensaje que no revela tablas, consultas ni el motor. El detalle se envía a `registrarFalla` |

La sesión que reciben los métodos ya fue comprobada por el servidor: su `idUsuario` y su `tipo` son confiables. El número de préstamo, el número de multa, el texto y el orden los escribe quien usa el portal.

Las personas de [`base.ts`](base.ts) son ficticias: Andrea (usuario 1, préstamo 10), Carlos (usuario 2, préstamo 11, multa 20) y José (usuario 6, administrativo).
