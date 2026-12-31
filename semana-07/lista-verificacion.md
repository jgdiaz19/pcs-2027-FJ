# Lista de verificación para revisar un pull request

Recórrela de arriba hacia abajo: primero lo que más cuesta corregir después. Es la misma lista de las diapositivas de la semana 7 y se usa en la práctica 7 y en el proyecto integrador.

**Antes de leer el código**

- [ ] Entiendo qué cambia y por qué; si la descripción no lo dice, lo pregunto.
- [ ] El tamaño permite revisarlo con atención (hasta 400 líneas). Si no, pido dividirlo.
- [ ] La CI está en verde.

**Funcionalidad**

- [ ] Comparé cada regla o requisito con el código, uno por uno.
- [ ] Probé los límites: justo en el valor, uno antes y uno después; vacío, cero, negativo, `NaN`, repetido.
- [ ] Los casos se combinan bien (dos reglas a la vez).

**Diseño**

- [ ] Cada función o clase tiene un solo propósito y está en el lugar correcto.
- [ ] No modifica datos que no le pertenecen (parámetros, listas internas).
- [ ] No hay más de lo que se pidió.
- [ ] El costo es razonable para el volumen real: ningún método que recorre, copia u ordena está dentro de un ciclo que crece con los datos, o está justificado. Si lo comento, indico el volumen y una medición.

**Pruebas**

- [ ] Las pruebas fallarían si el código estuviera mal.
- [ ] Hay pruebas de los límites y de los errores, además del caso normal.

**Legibilidad**

- [ ] Los nombres dicen qué es cada cosa; no hay números mágicos.
- [ ] Los comentarios explican por qué.
- [ ] Puedo explicar el cambio a otra persona sin ayuda de quien lo escribió.

**Seguridad y dependencias**

- [ ] Las entradas externas se validan; no hay contraseñas ni datos personales.
- [ ] Cada dependencia nueva existe, se necesita y tiene mantenimiento.

**Al terminar**

- [ ] Cada comentario dice qué pasa, con qué entrada y por qué, y lleva su etiqueta de severidad.
- [ ] Señalé al menos un acierto concreto.
- [ ] Escribí un resumen con mi decisión.
