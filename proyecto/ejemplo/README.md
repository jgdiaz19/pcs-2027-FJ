# Préstamo de bicicletas del campus

Ejemplo del [proyecto integrador](../README.md). Es una **versión inicial que funciona**, con el tamaño de un primer entregable: muestra la estructura de carpetas y documentos que se pide. El tema no está en la lista de temas disponibles.

## Propósito

Registrar el préstamo y la devolución de las bicicletas del campus, y aplicar las suspensiones por retraso. Lo usa la persona encargada del módulo de bicicletas.

## Instalación y uso

Requiere Node.js 24.

```bash
npm ci
npm run check     # tipos, linter, formato, pruebas y cobertura
npm start         # API en http://localhost:3000
```

```bash
curl -X POST localhost:3000/prestamos -H "content-type: application/json" \
  -d '{"idPersona":1,"idBicicleta":10}'
```

| Ruta                             | Respuesta correcta                    | Errores             |
| -------------------------------- | ------------------------------------- | ------------------- |
| `POST /prestamos`                | `201` con el préstamo                 | `400`, `404`, `409` |
| `POST /prestamos/:id/devolucion` | `200` con los días de suspensión      | `400`, `404`        |
| `GET /bicicletas/uso`            | `200` con los préstamos por bicicleta |                     |

## Arquitectura

| Carpeta               | Responsabilidad                                             | Depende de              |
| --------------------- | ----------------------------------------------------------- | ----------------------- |
| `src/dominio`         | Reglas B1 a B5 y reporte de uso                             | Nada                    |
| `src/aplicacion`      | Coordina cada operación; define la interfaz del repositorio | `dominio`               |
| `src/infraestructura` | Guarda los datos en PostgreSQL (PGlite)                     | `aplicacion`, `dominio` |
| `src/api`             | Valida las peticiones y traduce los resultados a HTTP       | `aplicacion`            |
| `src/integracion`     | Pruebas que recorren la API y la base                       | Todas                   |

Documentos: [historias de usuario](docs/historias.md), [diseño detallado](docs/diseno.md), [decisiones de arquitectura](docs/adr/), [análisis de costo](docs/costo.md) y [bitácora de IA](docs/bitacora-ia.md).

## Tablero

En tu proyecto va aquí el enlace al tablero de GitHub Projects del equipo, por ejemplo `https://github.com/users/<usuario>/projects/1`.
