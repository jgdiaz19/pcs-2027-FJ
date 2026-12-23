# Caso del curso · Biblioteca Universitaria

Todas las prácticas usan el mismo sistema: la biblioteca de una universidad que presta libros, organiza talleres y cobra servicios en su mostrador. Aquí está lo que comparten; las reglas exactas de cada práctica están en su guía. Si una guía y esta página difieren, vale la guía.

No necesitas haber trabajado antes con este caso ni instalar una base de datos para las prácticas 0 a 7.

## Qué hace el sistema

| Módulo | Qué resuelve | Tablas |
| --- | --- | --- |
| **Circulación** | Presta ejemplares, registra devoluciones y cobra multas por retraso | `autores`, `libros`, `ejemplares`, `usuarios`, `prestamos`, `multas` |
| **Talleres** | Ofrece talleres, inscribe personas y devuelve pagos si cancelan | `talleres`, `horarios_taller`, `inscripciones` |
| **Mostrador** | Cobra copias, engargolados y papelería | `servicios`, `recibos`, `detalle_recibo` |

Lo usan tres tipos de persona: **estudiante**, **docente** y **administrativo**.

## Vocabulario

- Un **libro** es el título; un **ejemplar** es cada copia física. Se prestan ejemplares.
- Un préstamo está **abierto** mientras no se devuelve y **vencido** si ya pasó su fecha de devolución.
- El **adeudo** de una persona es la suma de sus multas menos lo que ya pagó.

## Dónde aparece en el curso

| Semana | Práctica | Parte del sistema |
| --- | --- | --- |
| 1 | [P1](../practicas/p01.md) | Validar la matrícula de quien usa la biblioteca |
| 2 | [P2](../practicas/p02.md) | Calcular la multa por retraso |
| 3 | [P3](../practicas/p03.md) | Decidir si una persona está habilitada para pedir préstamos |
| 4 | [P4](../practicas/p04.md) | Prestar y devolver libros |
| 5 | [P5](../practicas/p05.md) | Inscribirse en talleres |
| 6 | [P6](../practicas/p06.md) | Cobrar en el mostrador |
| 7 | [P7](../practicas/p07.md) | Reembolsar talleres cancelados |

Cada práctica empieza con sus propios archivos: no depende de que hayas terminado la anterior. El proyecto integrador (semanas 12 a 14) usa **otro tema**, que elige tu equipo.

## Reglamento 2027

| Regla | Estudiante | Docente | Administrativo |
| --- | --- | --- | --- |
| Plazo del préstamo | 14 días | 14 días | 14 días |
| Préstamos abiertos a la vez | hasta 3 | hasta 3 | hasta 3 |
| Tolerancia sin multa | 2 horas | 2 horas | 2 horas |
| Multa por día o fracción, en el semestre | $5 | $8 | $6 |
| Multa por día o fracción, en julio y diciembre | $3 | $8 | $4 |
| Tope por préstamo | $100 | $160 | $120 |

Quien se retrasa por primera vez en el semestre paga la mitad. La práctica 2 empieza con el reglamento anterior y lo actualiza a este. La práctica 4 usa una versión simplificada.

## Modelo de datos

```mermaid
erDiagram
  autores ||--o{ libros : escribe
  libros ||--o{ ejemplares : tiene
  ejemplares ||--o{ prestamos : "se presta en"
  usuarios ||--o{ prestamos : pide
  prestamos ||--o| multas : genera
  talleres ||--|{ horarios_taller : "se imparte en"
  talleres ||--o{ inscripciones : recibe
  usuarios ||--o{ inscripciones : hace
  usuarios ||--o{ recibos : paga
  recibos ||--|{ detalle_recibo : incluye
  servicios ||--o{ detalle_recibo : "se cobra en"
```

La tabla `libros` no guarda si un libro está disponible: se calcula con sus ejemplares y sus préstamos abiertos. Guardarlo aparte permite que los dos datos se contradigan.

## Cargar la base (opcional)

Con PostgreSQL 14 o posterior, desde esta carpeta:

```bash
createdb biblioteca_universitaria
psql -d biblioteca_universitaria -f 01-esquema.sql -f 02-datos.sql
```

[`01-esquema.sql`](01-esquema.sql) borra y vuelve a crear las tablas, así que puedes repetirlo para empezar de cero. Todas las personas y matrículas de [`02-datos.sql`](02-datos.sql) son ficticias. Para tus consultas, toma el **13 de septiembre de 2026** como la fecha de hoy.

El caso amplía el de la experiencia educativa Base de Datos ([esquema original](https://gist.github.com/jgdiaz19/af0426289725f559646fec9654253a5f)), que tenía cuatro tablas.
