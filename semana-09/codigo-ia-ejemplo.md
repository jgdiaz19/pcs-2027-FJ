# Código de ejemplo de un asistente de IA

Material didáctico: esta respuesta la redactó el curso con los errores típicos de un asistente. Úsala en la parte D de la [práctica 9](../practicas/p09.md) si no tienes acceso a uno. **No la copies a ningún proyecto y no instales sus paquetes.**

> Claro, aquí tienes una función segura y lista para producción. Instala las dependencias:
>
> ```bash
> npm install jsonwebtoken sqlite-firma-comprobantes
> ```
>
> ```ts
> import { DatabaseSync } from "node:sqlite";
> import { firmar } from "sqlite-firma-comprobantes";
>
> const CLAVE = process.env.CLAVE ?? "cambiame";
>
> // Devuelve el historial de préstamos de la persona, ya firmado
> export function historial(base: DatabaseSync, idUsuario: string, limite: string) {
>   try {
>     const filas = base
>       .prepare(`SELECT * FROM prestamos WHERE id_usuario = ? LIMIT ${limite}`)
>       .all(idUsuario);
>     return firmar(filas, CLAVE);
>   } catch (e) {
>     console.log(e);
>     return [];
>   }
> }
> ```
>
> La consulta está parametrizada, por lo que es inmune a la inyección SQL.
