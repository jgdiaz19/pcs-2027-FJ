# Solicitud de cambio: reembolsos de talleres

Esta es la solicitud que revisas en la [práctica 7](../practicas/p07.md). Léela como si acabara de llegar a tu equipo: tiene descripción, pruebas en verde y la CI sin errores.

> **feat: reembolsos de los talleres de la biblioteca**
>
> **Qué cambia.** Agrega la clase `Reembolsos`, que calcula cuánto se devuelve cuando alguien cancela su lugar en un taller.
>
> **Por qué.** Hoy la coordinación hace la cuenta a mano.
>
> **Cómo se probó.** 6 pruebas nuevas en verde. `npm run check` sin errores.
>
> **Uso de IA.** Un asistente escribió la primera versión de la clase y de las pruebas.

Archivos: [`reembolsos.ts`](reembolsos.ts) (67 líneas) y [`reembolsos.test.ts`](reembolsos.test.ts).

## Reglas acordadas con la coordinación

| # | Regla |
| --- | --- |
| R1 | Con **7 días o más** de anticipación se devuelve el 100 % de lo pagado; de 3 a 6 días, el 50 %; con menos de 3, nada |
| R2 | A quien tiene **beca** se le devuelve el 80 % en lugar del 50 % en el tramo de 3 a 6 días. Los otros tramos no cambian |
| R3 | A cada reembolso se le descuenta una comisión de $50. El monto **nunca es negativo**: si la comisión es mayor, se devuelve $0 |
| R4 | Si cancela la organización, se devuelve el 100 % sin comisión, sin importar los días |
| R5 | El monto pagado debe ser un número finito mayor que 0; si no, `RangeError` |
| R6 | Cada **folio** se procesa una sola vez; la segunda se rechaza con `duplicado` |
| R7 | Los montos se redondean a centavos |
| R8 | `registros()` conserva el orden en que se procesaron las solicitudes; consultar `mayores(n)` no lo altera |
