# Reglas del registro de solicitudes

La biblioteca instalará una **terminal de autoservicio**. Cada vez que una persona aparta ejemplares, la terminal envía un texto JSON y el servicio responde con un comprobante o con un error que la pantalla pueda explicar.

```json
{ "matricula": "S24000001", "ejemplares": ["E-001-2"], "recoger": "2027-04-13" }
```

El texto llega de fuera del programa: puede venir incompleto, con errores de captura o escrito a propósito para causar daño.

| # | Regla | Si no se cumple |
| --- | --- | --- |
| V1 | El texto es JSON válido | `json-invalido` |
| V2 | `matricula` es una `S` mayúscula y 8 dígitos exactos, sin espacios | `datos-invalidos`, campo `matricula` |
| V3 | `ejemplares` es una lista de 1 a 3 códigos con la forma `E-001-2` (tres dígitos, guion, un dígito), sin repetir | `datos-invalidos`, campo `ejemplares` |
| V4 | `recoger` es una fecha **que existe**, con formato `AAAA-MM-DD`, desde hoy y hasta 7 días después, ambos inclusive. Si hoy es 12 de abril, se acepta el 19 y se rechaza el 20 | `datos-invalidos`, campo `recoger` |
| V5 | No hay campos adicionales. Todos los problemas se informan **juntos**, cada uno con su campo y un mensaje no vacío. Si el problema es del mensaje completo (no es un objeto o trae un campo desconocido), el campo es `solicitud` | `datos-invalidos` |
| V6 | Los préstamos abiertos más los ejemplares pedidos no pasan de 3 | `limite`, con `disponibles` |
| V7 | `prestamosAbiertos` devuelve un entero de 0 a 3. Otro valor indica un defecto interno | Aserción: **lanza** un error y no guarda |
| V8 | Si `guardar` lanza `ErrorAlmacen`, nada se confirma: se llama a `registrarFalla` con un mensaje y el error original. Cualquier otro error se deja pasar sin capturarlo | `no-disponible` |

Un error de `datos-invalidos` se devuelve sin consultar préstamos ni guardar nada. Los tipos están en [`tipos.ts`](tipos.ts).
