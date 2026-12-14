#!/usr/bin/env bash
# Genera el repositorio local del reto de la ruta B (semana 0).
# Uso: bash reto-b.sh   → crea la carpeta reto-b/ junto a este script.
set -euo pipefail
DIR="$(pwd)/reto-b"
if [ -e "$DIR" ]; then echo "Ya existe $DIR. Bórrala si quieres generar el reto de nuevo."; exit 1; fi
mkdir "$DIR" && cd "$DIR"
git init -q -b main
git config user.name "Equipo Reto"; git config user.email "reto@example.com"
c() { GIT_AUTHOR_DATE="2027-02-0$1T10:$2:00" GIT_COMMITTER_DATE="2027-02-0$1T10:$2:00" git commit -qm "$3"; }

cat > precio.mjs <<'JS'
// Calcula el total de una compra con descuento e IVA.
export function total(precios, descuento = 0) {
  const subtotal = precios.reduce((a, p) => a + p, 0);
  const conDescuento = subtotal * (1 - descuento);
  return Math.round(conDescuento * 1.16 * 100) / 100;
}
JS
cat > prueba.mjs <<'JS'
// Prueba mínima sin dependencias: node prueba.mjs (código de salida 0 = pasa).
import { total } from "./precio.mjs";
const casos = [[[100], 0, 116], [[50, 50], 0.1, 104.4], [[], 0, 0], [[10, 20, 30], 0.5, 34.8]];
let fallas = 0;
for (const [precios, d, esperado] of casos) {
  const r = total(precios, d);
  if (r !== esperado) { console.log(`total(${JSON.stringify(precios)}, ${d}) = ${r}, se esperaba ${esperado}`); fallas++; }
}
console.log(fallas ? `${fallas} casos fallan` : "Todas las pruebas pasan");
process.exit(fallas ? 1 : 0);
JS
git add . && c 1 00 "feat: calcular total con descuento e IVA"

for i in $(seq 1 24); do
  m=$(printf '%02d' "$i")
  echo "Cambio $i del catálogo" >> catalogo.md
  if [ "$i" -eq 15 ]; then
    sed -i.bak 's/const subtotal = precios.reduce((a, p) => a + p, 0);/const subtotal = precios.reduce((a, p) => a + p, precios.length ? 0 : 0) + (precios.length > 2 ? 1 : 0);/' precio.mjs && rm -f precio.mjs.bak
  fi
  git add . && c 2 "$m" "docs: actualizar catálogo ($i)"
done

# Rama con historial desordenado para limpiar con rebase interactivo.
git switch -q -c feat/envio
cat > envio.mjs <<'JS'
export function envio(total) {
  return total >= 500 ? 0 : 99;
}
JS
git add envio.mjs && c 3 01 "wip"
echo "// TODO: revisar" >> envio.mjs && git add . && c 3 02 "arreglo"
sed -i.bak '/TODO/d' envio.mjs && rm -f envio.mjs.bak && git add . && c 3 03 "ya quedó"
echo "- Envío gratis desde 500" > envio.md && git add . && c 3 04 "docs"
echo "- Costo base: 99" >> envio.md && git add . && c 3 05 "otra vez docs"
git switch -q main
echo "Listo: $DIR"
echo "Ejecuta: cd reto-b && node prueba.mjs"
