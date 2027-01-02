# Diseño detallado

## Clases

```mermaid
classDiagram
  class ServicioPrestamos {
    -repositorio: RepositorioPrestamos
    -reloj: Reloj
    +prestar(idPersona, idBicicleta) Resultado~Prestamo~
    +devolver(idPrestamo) Resultado
    +uso() Resultado
  }
  class RepositorioPrestamos {
    <<interface>>
    +situacionPersona(idPersona)
    +estadoBicicleta(idBicicleta)
    +abrir(idPersona, idBicicleta, inicio)
    +cerrar(prestamo, devolucion, suspendidaHasta)
  }
  class RepositorioPostgres
  class Prestamo {
    +id: number
    +idPersona: number
    +idBicicleta: number
    +inicio: Date
  }
  ServicioPrestamos --> RepositorioPrestamos
  RepositorioPostgres ..|> RepositorioPrestamos
  ServicioPrestamos ..> Prestamo
```

## Secuencia de la operación principal: prestar

```mermaid
sequenceDiagram
  actor Encargada
  participant API
  participant Servicio as ServicioPrestamos
  participant Dominio as evaluarSolicitud
  participant Repo as RepositorioPrestamos
  Encargada->>API: POST /prestamos
  API->>API: validar la forma de los datos
  API->>Servicio: prestar(1, 10)
  Servicio->>Repo: situacionPersona(1)
  Servicio->>Repo: estadoBicicleta(10)
  Servicio->>Dominio: evaluarSolicitud(...)
  alt autorizada
    Servicio->>Repo: abrir(1, 10, ahora)
    API-->>Encargada: 201 con el préstamo
  else rechazada
    API-->>Encargada: 409 con el motivo
  end
```

## Contratos

| Operación  | Precondiciones                                      | Resultado                                                  | Errores                                                                                                             |
| ---------- | --------------------------------------------------- | ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| `prestar`  | Persona y bicicleta existen; se cumplen B1, B2 y B5 | Préstamo abierto con la hora actual                        | `persona-inexistente`, `bicicleta-inexistente`, `persona-suspendida`, `prestamo-abierto`, `bicicleta-no-disponible` |
| `devolver` | El préstamo existe y está abierto                   | Préstamo cerrado y suspensión según B4, en una transacción | `prestamo-inexistente`                                                                                              |

## Rutina más costosa

`usoPorBicicleta`: recorre todas las bicicletas y todos los préstamos registrados. El número de préstamos crece cada semestre. El análisis está en [costo.md](costo.md).
