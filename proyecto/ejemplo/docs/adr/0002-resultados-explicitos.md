# 2. Los rechazos se devuelven como resultado

Estado: aceptada

## Contexto

Un rechazo por regla de negocio es un caso previsto. La API debe traducir cada motivo a un estado HTTP.

## Decisión

El servicio devuelve `{ ok: true, valor }` o `{ ok: false, motivo }`. Las excepciones se reservan para fallas que no se esperan, como una base de datos no disponible.

## Alternativas consideradas

- **Una excepción por motivo:** el compilador no avisa si falta atender alguna.

## Consecuencias

- `Record<Motivo, number>` obliga a asignar un estado HTTP a cada motivo nuevo: si falta, `tsc` marca el error.
- Quien llama al servicio revisa `ok` antes de usar el valor.
