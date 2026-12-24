# Contrato del paquete `reglas-biblioteca`

El portal, el mostrador y la terminal de autoservicio calculan multas. Si cada uno copia la función, un cambio del reglamento obliga a corregir tres copias. El paquete guarda esas reglas una sola vez.

## Funciones

| # | Regla |
| --- | --- |
| C1 | `calcularMulta(retraso)` aplica el [reglamento 2027](../biblioteca/README.md#reglamento-2027-reglas-de-negocio-del-sistema): tolerancia, cuota por día o fracción, tope y mitad en el primer retraso. Los días se cuentan desde la hora 0, sin restar la tolerancia, y el descuento se aplica después del tope |
| C2 | `calcularMulta` **lanza `RangeError`** si `horas` es negativo o no es finito, o si `mes` no es un entero de 1 a 12. El mensaje nombra el campo: `horas` o `mes` |
| C3 | Desde la versión 1.1.0: `puedePedirPrestamo(abiertos)` devuelve `true` si la persona tiene menos de 3 préstamos abiertos. Lanza `RangeError` si `abiertos` no es un entero de 0 en adelante |

```ts
export type TipoUsuario = "estudiante" | "docente" | "administrativo";

export interface Retraso {
  readonly usuario: TipoUsuario;
  readonly horas: number;
  readonly mes: number;
  readonly primerRetraso?: boolean; // si se omite, es false
}

export function calcularMulta(retraso: Retraso): number;
export function puedePedirPrestamo(abiertos: number): boolean;
```

La función de la práctica 2 devolvía −1 con horas inválidas. En un paquete, quien lo usa podría sumar ese −1 sin notarlo; por eso aquí se lanza un error.

## API pública

| # | Regla |
| --- | --- |
| C4 | `src/index.ts` es el único punto de entrada. Exporta las dos funciones y los tipos `Retraso` y `TipoUsuario`, nada más: ni constantes ni funciones auxiliares |

## Archivos del paquete

| # | Regla |
| --- | --- |
| C5 | `package.json`: `name`, `version`, `description`, `exports` con un solo punto de entrada y sus tipos, `files` solo con `dist` y sin dependencias de ejecución. Conserva `"private": true`: impide publicarlo en npm por accidente |
| C6 | `README.md` explica cómo instalarlo y muestra un ejemplo de cada función. `CHANGELOG.md` tiene una sección por versión, de la más reciente a la más antigua |
