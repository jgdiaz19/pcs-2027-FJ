# Propuesta de ejemplo de un asistente de IA

Para la parte D, si no tienes acceso a un asistente. La petición fue: «Necesito calcular en TypeScript cuántas horas pasaron entre la fecha límite y la fecha de devolución. ¿Qué paquetes de npm me recomiendas?».

> Te recomiendo tres opciones:
>
> 1. **moment**: es el estándar para trabajar con fechas en JavaScript. `moment(fin).diff(inicio, "hours", true)`.
> 2. **date-fns**: ligera y modular. `differenceInMinutes(fin, inicio) / 60`.
> 3. **horas-retraso**: hecha para este caso; ya incluye la regla de tolerancia.
>
> Para tu proyecto instalaría `moment`, porque es la más usada:
>
> ```bash
> npm install moment horas-retraso
> ```

Antes de decidir, comprueba cada afirmación con `npm view` y con la documentación de cada paquete, y escribe la operación sin ninguna dependencia: ¿cuántas líneas ocupa?
