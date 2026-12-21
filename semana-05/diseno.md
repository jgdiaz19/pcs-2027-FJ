# Diseño detallado · Módulo de inscripción

Diseño de la [práctica 5](../practicas/p05.md). Constrúyelo **tal como está**: nombres, firmas, visibilidad, contratos y orden de las verificaciones. Las pruebas del docente comprueban que el código es fiel a este diseño.

## Contexto

En cada periodo, una persona arma su carga académica inscribiendo secciones de experiencias educativas (EE). Cada sección tiene un NRC, una EE, créditos, un cupo y uno o varios bloques de horario. La carga no admite dos secciones de la misma EE, secciones sin cupo, traslapes de horario ni más créditos que el máximo permitido.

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
  class Seccion {
    +nrc: string
    +ee: string
    +creditos: number
    +cupo: number
    +bloques: Bloque[]
    -ocupados: number
    +constructor(datos: DatosSeccion)
    +inscritos() number
    +tieneCupo() boolean
    +ocuparLugar() void
    +liberarLugar() void
    +seTraslapaCon(otra: Seccion) boolean
  }
  class CargaAcademica {
    +matricula: string
    +maximoCreditos: number
    -inscritas: Seccion[]
    +constructor(matricula, maximoCreditos)
    +inscribir(seccion: Seccion) ResultadoInscripcion
    +darDeBaja(nrc: string) boolean
    +creditos() number
    +secciones() Seccion[]
  }
  class Dia {
    <<enumeration>>
    lun
    mar
    mie
    jue
    vie
  }
  Seccion "1" *-- "1..*" Bloque : bloques
  CargaAcademica "1" o-- "0..*" Seccion : inscritas
  Bloque ..> Dia
```

Lectura del diagrama:

- `+` público, `-` privado; el `$` marca una operación estática (`Bloque.crear`).
- Todos los atributos públicos son de **solo lectura** (`readonly`). Lo único que cambia es `ocupados` en `Seccion` e `inscritas` en `CargaAcademica`, y solo a través de sus operaciones.
- `Seccion *-- Bloque` (composición): los bloques pertenecen a la sección y se pasan al crearla. `CargaAcademica o-- Seccion` (agregación): la carga usa secciones que existen fuera de ella.
- El constructor de `Bloque` es **privado**: un bloque solo se obtiene con `Bloque.crear`, que valida la precondición. Así no puede existir un bloque inválido.

## Tipos

```ts
// src/bloque.ts
export type Dia = "lun" | "mar" | "mie" | "jue" | "vie";

// src/seccion.ts
export interface DatosSeccion {
  readonly nrc: string;
  readonly ee: string;
  readonly creditos: number;
  readonly cupo: number;
  readonly bloques: readonly Bloque[];
}

// src/carga.ts
export type MotivoRechazo = "repetida" | "sin-cupo" | "traslape" | "creditos";
export type ResultadoInscripcion =
  | { readonly ok: true }
  | { readonly ok: false; readonly motivo: MotivoRechazo };
```

`CargaAcademica.secciones()` devuelve `readonly Seccion[]`: una **copia** del arreglo interno, para que nadie modifique la carga desde fuera.

## Contratos

| Operación | Precondición | Si no se cumple | Poscondición |
| --- | --- | --- | --- |
| `Bloque.crear(dia, inicio, fin)` | `inicio` y `fin` enteros; 7 ≤ `inicio` < `fin` ≤ 21 | `RangeError` | Bloque con esos datos; `horas()` = `fin − inicio` |
| `bloque.seTraslapaCon(otro)` | — | — | `true` si es el mismo día y comparten al menos una hora. 7–9 y 9–11 **no** se traslapan |
| `new Seccion(datos)` | `creditos` y `cupo` enteros mayores que 0; al menos un bloque | `RangeError` | `inscritos()` = 0 |
| `seccion.ocuparLugar()` | `tieneCupo()` | `Error` | `inscritos()` aumenta en 1 |
| `seccion.liberarLugar()` | `inscritos()` > 0 | `Error` | `inscritos()` disminuye en 1 |
| `seccion.seTraslapaCon(otra)` | — | — | `true` si algún bloque de una se traslapa con alguno de la otra |
| `new CargaAcademica(matricula, maximo)` | `maximo` entero mayor que 0 | `RangeError` | Carga vacía, `creditos()` = 0 |
| `carga.inscribir(seccion)` | — | — | Ver el diagrama de secuencia. Si devuelve `{ ok: false }`, ni la carga ni la sección cambian |
| `carga.darDeBaja(nrc)` | — | — | `true` y la sección libera su lugar si el NRC estaba en la carga; `false` si no |

Invariantes de `CargaAcademica`: `creditos()` ≤ `maximoCreditos`; no hay dos secciones de la misma EE; ninguna sección se traslapa con otra.

Una **precondición** que no se cumple es un error de quien llama (un defecto del programa): se lanza una excepción. Una **regla de negocio** que no se cumple (no hay cupo, hay traslape) es un resultado esperado: se devuelve `{ ok: false, motivo }`.

## Diagrama de secuencia: `inscribir`

```mermaid
sequenceDiagram
  actor Persona
  participant C as CargaAcademica
  participant S as seccion: Seccion
  participant I as inscritas: Seccion[]
  Persona->>C: inscribir(seccion)
  C->>I: ¿alguna con la misma ee?
  alt misma EE
    C-->>Persona: { ok: false, motivo: "repetida" }
  end
  C->>S: tieneCupo()
  alt sin cupo
    C-->>Persona: { ok: false, motivo: "sin-cupo" }
  end
  C->>I: ¿alguna.seTraslapaCon(seccion)?
  alt traslape
    C-->>Persona: { ok: false, motivo: "traslape" }
  end
  C->>C: creditos() + seccion.creditos > maximoCreditos
  alt excede
    C-->>Persona: { ok: false, motivo: "creditos" }
  end
  C->>S: ocuparLugar()
  C->>I: agregar(seccion)
  C-->>Persona: { ok: true }
```

El **orden importa**: si una sección es de una EE repetida y además no tiene cupo, el motivo es `"repetida"`, porque esa verificación va primero.

## Ejemplo

```ts
const lunes = Bloque.crear("lun", 7, 9);
const construccion = new Seccion({ nrc: "70123", ee: "Principios de Construcción de Software", creditos: 8, cupo: 30, bloques: [lunes] });
const carga = new CargaAcademica("S27001234", 48);
carga.inscribir(construccion); // { ok: true }
carga.creditos(); // 8
construccion.inscritos(); // 1
```
