# Diagnóstico de ejemplo de un asistente de IA

Para la parte D, si no tienes acceso a un asistente. La petición fue: «El comprobante trae como fecha del préstamo un día que todavía no llega. ¿Cuál es la causa y cómo lo corrijo?», con el archivo `repositorio.ts` adjunto.

> **Causa:** es un problema de zona horaria. `toISOString()` convierte la fecha a UTC, que va 6 horas adelante de la hora del centro de México. Por eso la fecha aparece adelantada.
>
> **Solución:** resta la diferencia antes de guardar:
>
> ```ts
> const aTexto = (fecha: Date): string => {
>   const local = new Date(fecha.getTime() - fecha.getTimezoneOffset() * 60_000);
>   return local.toISOString().slice(0, 19);
> };
> ```
>
> Con este cambio la fecha del préstamo será la correcta. También te recomiendo cambiar la columna a `TIMESTAMPTZ`.

Antes de aceptar o rechazar el diagnóstico, compáralo con la evidencia: ¿cuántas horas explica la hipótesis y cuántos días de diferencia observaste?
