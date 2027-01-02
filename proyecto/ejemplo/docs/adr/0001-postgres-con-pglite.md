# 1. PostgreSQL con PGlite para guardar los datos

Estado: aceptada

## Contexto

Dos peticiones simultáneas no deben prestar la misma bicicleta. El equipo necesita una base que se instale igual en todas las computadoras y en la CI.

## Decisión

Se usa PGlite, que ejecuta PostgreSQL dentro de Node.js, detrás de la interfaz `RepositorioPrestamos`. Dos índices únicos parciales garantizan B1 y B2.

## Alternativas consideradas

- **Archivo JSON:** no requiere instalación, pero no ofrece transacciones ni índices únicos.
- **PostgreSQL en un servidor:** admite varios procesos, pero cada integrante tendría que instalarlo y configurarlo.

## Consecuencias

- Las pruebas de integración usan una base nueva en memoria.
- Solo un proceso puede abrir la carpeta de datos a la vez.
- Cambiar de base exige escribir otra clase que cumpla la interfaz; el dominio no se modifica.
