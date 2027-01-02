import { expect, it } from "vitest";
import { usoPorBicicleta } from "./uso.js";

it("cuenta los préstamos de cada bicicleta, también de las que no se usaron", () => {
  const prestamos = [{ idBicicleta: 10 }, { idBicicleta: 11 }, { idBicicleta: 10 }];
  expect(usoPorBicicleta([10, 11, 12], prestamos)).toEqual([
    { idBicicleta: 10, prestamos: 2 },
    { idBicicleta: 11, prestamos: 1 },
    { idBicicleta: 12, prestamos: 0 },
  ]);
});
