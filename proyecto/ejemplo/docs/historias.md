# Historias de usuario

## Alcance

- **Incluye:** préstamo, devolución, suspensión por retraso y reporte de uso.
- **No incluye:** registro de personas, pagos, mapas ni aplicación móvil.

## Reglas de negocio

| Regla | Descripción                                                                        |
| ----- | ---------------------------------------------------------------------------------- |
| B1    | Una persona tiene como máximo una bicicleta prestada                               |
| B2    | Solo se presta una bicicleta disponible: no prestada y sin mantenimiento pendiente |
| B3    | El préstamo dura 4 horas                                                           |
| B4    | Cada hora iniciada de retraso suspende a la persona un día, con un máximo de 7     |
| B5    | Una persona suspendida no recibe préstamos hasta que termina su suspensión         |

## H1. Prestar una bicicleta

Prioridad: **debe**

Como persona encargada del módulo, quiero registrar el préstamo de una bicicleta, para saber quién la tiene.

- **Dado** que Ana no tiene préstamos y la bicicleta 10 está disponible, **cuando** registro su préstamo, **entonces** queda a su nombre con la hora actual.
- **Dado** que la bicicleta 10 está prestada, **cuando** la pide otra persona, **entonces** la solicitud se rechaza con `bicicleta-no-disponible`.

## H2. Registrar la devolución

Prioridad: **debe**

Como persona encargada del módulo, quiero registrar la devolución, para que la bicicleta quede disponible.

- **Dado** un préstamo de las 10:00, **cuando** se devuelve a las 14:00, **entonces** no hay suspensión.
- **Dado** un préstamo de las 10:00, **cuando** se devuelve a las 14:01, **entonces** la suspensión es de un día.

## H3. Consultar el uso de las bicicletas

Prioridad: **debería**

Como responsable de mantenimiento, quiero saber cuántas veces se prestó cada bicicleta, para programar su revisión.

- **Dado** que la bicicleta 12 no se ha prestado, **cuando** consulto el reporte, **entonces** aparece con 0 préstamos.

> Este ejemplo muestra tres historias. Tu proyecto lleva al menos seis.
