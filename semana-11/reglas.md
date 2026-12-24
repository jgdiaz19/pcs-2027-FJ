# API de préstamos: rutas y reglas

La API atiende al mostrador y a la terminal de autoservicio. Todas las respuestas son JSON.

| Ruta | Cuerpo | Respuesta correcta |
| --- | --- | --- |
| `POST /prestamos` | `{ "idUsuario": 3, "idEjemplar": 5 }` | `201` con el préstamo |
| `POST /prestamos/:id/devolucion` | — | `200` con `{ "diasRetraso": 0 }` |
| `GET /usuarios/:id/prestamos` | — | `200` con la lista de préstamos abiertos |
| `GET /usuarios/:id/adeudo` | — | `200` con `{ "adeudo": 50 }` |

| # | Regla |
| --- | --- |
| A1 | El préstamo queda a nombre de la persona y con el ejemplar que indica la petición |
| A2 | Cada persona tiene hasta **3 préstamos abiertos**. Los devueltos no cuentan. El cuarto responde `409` con `limite` |
| A3 | El préstamo empieza en el momento de la petición y vence **14 días** después |
| A4 | El adeudo es la suma de las multas pendientes de la persona, como **número** |
| A5 | Un préstamo se devuelve una sola vez. La segunda devolución responde `409` con `ya-devuelto` y conserva la primera fecha |
| A6 | Un ejemplar no puede tener dos préstamos abiertos: responde `409` con `ejemplar-prestado` |

Los errores responden `{ "error": "<motivo>" }`: `400` con `datos-invalidos` si un número no es un entero positivo, `404` si la persona, el ejemplar o el préstamo no existen y `409` si la petición choca con una regla.

## Datos de ejemplo

`crearBase()` prepara siempre los mismos datos ficticios. En las pruebas, «hoy» es el **10 de mayo de 2027 a las 9:00**.

| Persona | `idUsuario` | Situación |
| --- | --- | --- |
| Andrea | 1 | Devolvió sus tres préstamos (1, 2 y 3) |
| Carlos | 2 | Un préstamo abierto (7, ejemplar 4); dos multas pendientes, de $30 y $20, y una pagada |
| Miguel | 3 | Sin préstamos |

Los ejemplares van del 1 al 8. Solo el 4 está prestado.
