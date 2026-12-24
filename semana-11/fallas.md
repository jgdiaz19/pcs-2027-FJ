# Reportes de falla

Los escribió el personal del mostrador durante la primera semana de uso. Describen lo que se **observó**, no la causa. Las seis pruebas de unidad están en verde.

| # | Qué pasó | Cómo repetirlo |
| --- | --- | --- |
| F1 | «Miguel pidió el ejemplar 5 y el sistema dice que la persona no existe. Con otros números, el préstamo quedó a nombre de alguien más» | `POST /prestamos` con `idUsuario` 3 e `idEjemplar` 5 |
| F2 | «Andrea ya devolvió todo y el sistema le dice que llegó al límite» | `POST /prestamos` con `idUsuario` 1 e `idEjemplar` 5 |
| F3 | «El comprobante trae como fecha del préstamo un día que todavía no llega» | Cualquier préstamo: revisar `fechaPrestamo` |
| F4 | «El adeudo de Carlos aparece como `030.0020.00`» | `GET /usuarios/2/adeudo` |
| F5 | «Se registró dos veces la devolución de Carlos y la fecha cambió» | `POST /prestamos/7/devolucion`, dos veces |

Atiéndelas en orden: F1 impide observar F2 y F3.
