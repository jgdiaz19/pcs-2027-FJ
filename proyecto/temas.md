# Temas para el proyecto integrador

Cada tema cabe en tres semanas para un equipo de 3 o 4 personas. Las reglas traen valores concretos para que puedan probarse. El equipo puede ajustar los valores y **agregar** reglas en su propuesta, con el visto bueno del docente.

**Cómo se eligen.** Cada equipo registra tres opciones en orden de preferencia en la sesión 1 de la semana 12. En un mismo grupo no se repite el tema; si dos equipos piden el mismo, se asigna por sorteo.

**Tema propio.** Se acepta si cumple lo siguiente y el docente lo aprueba en la sesión 1:

1. Es distinto de la Biblioteca Universitaria y del ejemplo de las bicicletas.
2. Tiene al menos cuatro reglas de negocio comprobables, una de ellas con un límite numérico y otra que dependa de fechas u horas.
3. Tiene una operación principal que consulta datos, aplica reglas y guarda un cambio.
4. Tiene una consulta o reporte que recorre muchos datos, para el análisis de costo.
5. Usa solo datos ficticios.

## Resumen

| # | Tema | Operación principal | Rutina para el análisis de costo |
| --- | --- | --- | --- |
| 1 | Gestor de tutorías académicas | Agendar una tutoría | Huecos libres comunes de tutor y estudiante |
| 2 | Reservación de laboratorios | Reservar un laboratorio | Detección de traslapes en un periodo |
| 3 | Catálogo de servicio social | Postularse a un proyecto | Coincidencia entre perfiles y proyectos |
| 4 | Inventario de un laboratorio de electrónica | Entregar material | Material por agotarse según su consumo |
| 5 | Turnos de una ventanilla escolar | Solicitar y llamar un turno | Tiempo de espera por trámite |
| 6 | Torneos deportivos entre facultades | Registrar un resultado | Tabla de posiciones |
| 7 | Objetos perdidos del campus | Reclamar un objeto | Coincidencias entre reportes y hallazgos |
| 8 | Inscripción a talleres culturales | Inscribirse a un taller | Talleres sin choque de horario |
| 9 | Pedidos de una cafetería | Registrar un pedido | Productos más vendidos por horario |
| 10 | Reportes de mantenimiento de edificios | Asignar un reporte | Agrupación de reportes repetidos |

## 1. Gestor de tutorías académicas

- **Entidades:** tutor, estudiante, bloque de disponibilidad, tutoría.
- **Reglas:** (T1) una tutoría dura 30 minutos y cae completa dentro de la disponibilidad del tutor; (T2) ni el tutor ni el estudiante tienen otra tutoría a la misma hora; (T3) se cancela sin falta hasta 2 horas antes, y a las 2 horas exactas todavía se permite; (T4) con 3 faltas en el semestre, el estudiante deja de agendar en línea.
- **Costo:** buscar los próximos huecos comunes entre la disponibilidad y las tutorías ya agendadas.

## 2. Reservación de laboratorios

- **Entidades:** laboratorio, persona, reservación, mantenimiento programado.
- **Reglas:** (L1) se reserva de 1 a 3 horas; (L2) dos reservaciones del mismo laboratorio no se traslapan, pero una puede iniciar a la hora en que termina la otra; (L3) el número de asistentes no excede el cupo; (L4) se reserva con al menos 24 horas y como máximo 30 días de anticipación; (L5) no se reserva durante un mantenimiento.
- **Costo:** encontrar todos los traslapes de un semestre al cargar los mantenimientos.

## 3. Catálogo de servicio social

- **Entidades:** dependencia, proyecto, estudiante, postulación.
- **Reglas:** (S1) se requiere al menos 70 % de avance en créditos; (S2) el proyecto tiene cupo disponible; (S3) un estudiante tiene como máximo 3 postulaciones abiertas; (S4) al aceptar una postulación, las demás del mismo estudiante se cierran; (S5) no se reciben postulaciones después de la fecha de cierre.
- **Costo:** ordenar los proyectos por coincidencia con las habilidades de cada estudiante.

## 4. Inventario de un laboratorio de electrónica

- **Entidades:** material, entrega, devolución, persona responsable.
- **Reglas:** (I1) no se entrega más de lo que hay en existencia; (I2) el material consumible no se devuelve y el reutilizable sí; (I3) se entregan como máximo 10 unidades del mismo material por día y persona; (I4) cuando la existencia llega al mínimo o baja de él se genera un aviso, uno solo por material mientras siga abierto.
- **Costo:** calcular el consumo por material a partir de todas las entregas y estimar cuáles se agotan en 7 días.

## 5. Turnos de una ventanilla escolar

- **Entidades:** trámite, turno, ventanilla, atención.
- **Reglas:** (V1) los turnos prioritarios se llaman primero, pero después de 2 prioritarios seguidos se llama uno general si hay alguien en espera; (V2) una persona tiene un solo turno activo; (V3) un turno llamado 3 veces sin respuesta se cancela; (V4) no se dan turnos en los últimos 15 minutos del horario.
- **Costo:** tiempo de espera promedio y máximo por trámite en un semestre.

## 6. Torneos deportivos entre facultades

- **Entidades:** torneo, equipo, jugador, partido.
- **Reglas:** (D1) una victoria da 3 puntos, un empate 1 y una derrota 0; (D2) el desempate es por diferencia de goles, después goles a favor y después resultado entre los equipos; (D3) un jugador pertenece a un solo equipo por torneo; (D4) un equipo tiene de 7 a 15 jugadores; (D5) un resultado se corrige hasta 24 horas después de registrarse.
- **Costo:** calcular la tabla de posiciones a partir de todos los partidos.

## 7. Objetos perdidos del campus

- **Entidades:** hallazgo, reporte de pérdida, reclamación, entrega.
- **Reglas:** (O1) un objeto se guarda 60 días y después pasa a donación; (O2) para reclamar se aciertan al menos 2 de 3 señas registradas; (O3) después de 3 reclamaciones fallidas del mismo objeto, la persona acude en forma presencial; (O4) un objeto entregado no admite otra reclamación.
- **Costo:** comparar cada reporte de pérdida con los hallazgos por categoría, fecha y lugar.

## 8. Inscripción a talleres culturales

- **Entidades:** taller, horario, estudiante, inscripción, lista de espera.
- **Reglas:** (C1) cada estudiante se inscribe a 2 talleres como máximo; (C2) los horarios no se traslapan; (C3) al llenarse el cupo se entra a una lista de espera en orden de llegada; (C4) al liberarse un lugar se ofrece al primero de la lista, que tiene 24 horas para aceptar; (C5) con más de 3 faltas se pierde el lugar.
- **Costo:** mostrar los talleres sin choque con el horario de un estudiante.

## 9. Pedidos de una cafetería

- **Entidades:** producto, ingrediente, pedido, franja de entrega.
- **Reglas:** (F1) no se acepta un pedido si falta algún ingrediente; (F2) cada franja de 10 minutos admite 8 pedidos; (F3) un pedido se cancela mientras no esté en preparación; (F4) la promoción se aplica una vez por pedido y nunca deja un total negativo; (F5) los importes se guardan en centavos, como enteros.
- **Costo:** productos más vendidos por franja en un semestre. No se registran pagos reales.

## 10. Reportes de mantenimiento de edificios

- **Entidades:** edificio, reporte, cuadrilla, asignación.
- **Reglas:** (M1) la prioridad se calcula con el riesgo (1 a 3) y el número de personas afectadas; (M2) un reporte de riesgo 3 se asigna antes de 4 horas; (M3) una cuadrilla atiende como máximo 5 reportes abiertos; (M4) dos reportes del mismo espacio y tipo en menos de 48 horas se agrupan en uno; (M5) un reporte cerrado se reabre hasta 7 días después.
- **Costo:** agrupar los reportes repetidos de un semestre.
