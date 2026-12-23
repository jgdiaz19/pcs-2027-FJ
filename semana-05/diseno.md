# Diseño detallado · Módulo de inscripción

Diseño de la [práctica 5](../practicas/p05.md). Constrúyelo **tal como está**: nombres, firmas, visibilidad, contratos y orden de las verificaciones. Las pruebas del docente comprueban que el código es fiel a este diseño.

## Contexto

La biblioteca universitaria (el [caso del curso](../biblioteca/README.md)) ofrece talleres cada semestre y cada persona arma su agenda inscribiéndose en ellos. Cada taller tiene una clave, un tema, horas, un cupo y uno o varios bloques de horario. La agenda no admite dos talleres del mismo tema, talleres sin cupo, traslapes de horario ni más horas que el máximo permitido.

## Diagrama de clases

```mermaid
classDiagram
  direction LR
  class Bloque {
    +dia: Dia
    +inicio: number
    +fin: number
    -constructor(dia, inicio, fin)
    +crear(dia, inicio, fin) Bloque$
    +seTraslapaCon(otro: Bloque) boolean
    +horas() number
  }
  class Taller {
    +clave: string
    +tema: string
    +horas: number
    +cupo: number
    +bloques: Bloque[]
    -ocupados: number
    +constructor(datos: DatosTaller)
    +inscritos() number
    +tieneCupo() boolean
    +ocuparLugar() void
    +liberarLugar() void
    +seTraslapaCon(otro: Taller) boolean
  }
  class AgendaTalleres {
    +matricula: string
    +maximoHoras: number
    -elegidos: Taller[]
    +constructor(matricula, maximoHoras)
    +inscribir(taller: Taller) ResultadoInscripcion
    +darDeBaja(clave: string) boolean
    +horas() number
    +talleres() Taller[]
  }
  class Dia {
    <<enumeration>>
    lun
    mar
    mie
    jue
    vie
  }
  Taller "1" *-- "1..*" Bloque : bloques
  AgendaTalleres "1" o-- "0..*" Taller : elegidos
  Bloque ..> Dia
```

Lectura del diagrama:

- `+` público, `-` privado; el `$` marca una operación estática (`Bloque.crear`).
- Todos los atributos públicos son de **solo lectura** (`readonly`). Lo único que cambia es `ocupados` en `Taller` y `elegidos` en `AgendaTalleres`, y solo a través de sus operaciones.
- `Taller *-- Bloque` (composición): los bloques pertenecen al taller y se pasan al crearlo. `AgendaTalleres o-- Taller` (agregación): la agenda usa talleres que existen fuera de ella.
- El constructor de `Bloque` es **privado**: un bloque solo se obtiene con `Bloque.crear`, que valida la precondición. Así no puede existir un bloque inválido.

## Tipos

```ts
// src/bloque.ts
export type Dia = "lun" | "mar" | "mie" | "jue" | "vie";

// src/taller.ts
export interface DatosTaller {
  readonly clave: string;
  readonly tema: string;
  readonly horas: number;
  readonly cupo: number;
  readonly bloques: readonly Bloque[];
}

// src/agenda.ts
export type MotivoRechazo = "repetido" | "sin-cupo" | "traslape" | "horas";
export type ResultadoInscripcion =
  | { readonly ok: true }
  | { readonly ok: false; readonly motivo: MotivoRechazo };
```

`AgendaTalleres.talleres()` devuelve `readonly Taller[]`: una **copia** del arreglo interno, para que nadie modifique la agenda desde fuera.

## Contratos

| Operación | Precondición | Si no se cumple | Poscondición |
| --- | --- | --- | --- |
| `Bloque.crear(dia, inicio, fin)` | `inicio` y `fin` enteros; 7 ≤ `inicio` < `fin` ≤ 21 | `RangeError` | Bloque con esos datos; `horas()` = `fin − inicio` |
| `bloque.seTraslapaCon(otro)` | — | — | `true` si es el mismo día y comparten al menos una hora. 7–9 y 9–11 **no** se traslapan |
| `new Taller(datos)` | `horas` y `cupo` enteros mayores que 0; al menos un bloque | `RangeError` | `inscritos()` = 0 |
| `taller.ocuparLugar()` | `tieneCupo()` | `Error` | `inscritos()` aumenta en 1 |
| `taller.liberarLugar()` | `inscritos()` > 0 | `Error` | `inscritos()` disminuye en 1 |
| `taller.seTraslapaCon(otro)` | — | — | `true` si algún bloque de uno se traslapa con alguno del otro |
| `new AgendaTalleres(matricula, maximo)` | `maximo` entero mayor que 0 | `RangeError` | Agenda vacía, `horas()` = 0 |
| `agenda.inscribir(taller)` | — | — | Ver el diagrama de secuencia. Si devuelve `{ ok: false }`, ni la agenda ni el taller cambian |
| `agenda.darDeBaja(clave)` | — | — | `true` y el taller libera su lugar si la clave estaba en la agenda; `false` si no |

Invariantes de `AgendaTalleres`: `horas()` ≤ `maximoHoras`; no hay dos talleres del mismo tema; ningún taller se traslapa con otro.

Una **precondición** que no se cumple es un error de quien llama (un defecto del programa): se lanza una excepción. Una **regla de negocio** que no se cumple (no hay cupo, hay traslape) es un resultado esperado: se devuelve `{ ok: false, motivo }`.

## Diagrama de secuencia: `inscribir`

```mermaid
sequenceDiagram
  actor Persona
  participant C as AgendaTalleres
  participant S as taller: Taller
  participant I as elegidos: Taller[]
  Persona->>C: inscribir(taller)
  C->>I: ¿alguno con el mismo tema?
  alt mismo tema
    C-->>Persona: { ok: false, motivo: "repetido" }
  end
  C->>S: tieneCupo()
  alt sin cupo
    C-->>Persona: { ok: false, motivo: "sin-cupo" }
  end
  C->>I: ¿alguno.seTraslapaCon(taller)?
  alt traslape
    C-->>Persona: { ok: false, motivo: "traslape" }
  end
  C->>C: horas() + taller.horas > maximoHoras
  alt excede
    C-->>Persona: { ok: false, motivo: "horas" }
  end
  C->>S: ocuparLugar()
  C->>I: agregar(taller)
  C-->>Persona: { ok: true }
```

El **orden importa**: si un taller es de un tema repetido y además no tiene cupo, el motivo es `"repetido"`, porque esa verificación va primero.

## Ejemplo

```ts
const lunes = Bloque.crear("lun", 7, 9);
const citas = new Taller({ clave: "T-01", tema: "Citas y referencias", horas: 8, cupo: 30, bloques: [lunes] });
const agenda = new AgendaTalleres("S27001234", 20);
agenda.inscribir(citas); // { ok: true }
agenda.horas(); // 8
citas.inscritos(); // 1
```
