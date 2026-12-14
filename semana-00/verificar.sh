#!/usr/bin/env bash
# Diagnóstico de Git y GitHub · Semana 0 · Principios de Construcción de Software (LIS UV)
# Uso: guarda este archivo dentro de tu repositorio pcs-p00 y ejecuta:  bash verificar.sh
# Solo lee tu repositorio: no modifica archivos ni commits.
# Con --json imprime el resultado en formato JSON (lo usa la calificación del curso).

JSON=0; [ "$1" = "--json" ] && JSON=1
if ! git rev-parse --is-inside-work-tree >/dev/null 2>&1; then
  echo "Esta carpeta no es un repositorio de Git. Entra a la carpeta de pcs-p00 y vuelve a ejecutar el script."; exit 1
fi
git fetch --quiet --prune origin 2>/dev/null

MAIN="origin/main"; git rev-parse --verify -q "$MAIN" >/dev/null || MAIN="main"
CONV='^(feat|fix|docs|test|refactor|chore|style|perf|ci|build)(\([a-z0-9-]+\))?!?: .+'
puntos=0; resultados=()

registra() { # $1 número, $2 ok(1/0), $3 descripción, $4 pista
  if [ "$2" = 1 ]; then puntos=$((puntos+1)); resultados+=("$1|1|$3|"); else resultados+=("$1|0|$3|$4"); fi
}

# 1. Repositorio publicado en GitHub y main sincronizada
url=$(git config --get remote.origin.url)
ok=0
if [[ "$url" == *github.com* ]] && git rev-parse --verify -q origin/main >/dev/null; then
  if git rev-parse --verify -q main >/dev/null; then
    [ "$(git rev-parse main)" = "$(git rev-parse origin/main)" ] && ok=1
  else ok=1; fi
fi
registra 1 $ok "Repositorio en GitHub con la rama main publicada y al día" "Agrega el remoto con git remote add origin <url> y publica con git push -u origin main."

# 2. ficha.md en main, agregada con un commit convencional
ok=0
if git cat-file -e "$MAIN:ficha.md" 2>/dev/null && git show "$MAIN:ficha.md" | grep -q '^## Lenguajes'; then
  primer=$(git log "$MAIN" --diff-filter=A --format=%s -- ficha.md | tail -1)
  [[ "$primer" =~ $CONV ]] && ok=1
fi
registra 2 $ok "ficha.md con la sección «## Lenguajes», agregada con un commit convencional" "Revisa el nombre del archivo, el encabezado y que el mensaje siga el formato «docs: ...»."

# 3. .gitignore ignora secretos.txt y verificar.sh, y nunca se versionaron
ok=0
if git cat-file -e "$MAIN:.gitignore" 2>/dev/null; then
  gi=$(git show "$MAIN:.gitignore")
  if grep -qx 'secretos.txt' <<<"$gi" && grep -qx 'verificar.sh' <<<"$gi"; then
    [ -z "$(git log --all --format=%H -- secretos.txt verificar.sh)" ] && ok=1
  fi
fi
registra 3 $ok ".gitignore ignora secretos.txt y verificar.sh, y ninguno aparece en el historial" "Cada nombre va en su propia línea. Si ya hiciste commit de uno, pide ayuda: hay que sacarlo del historial."

# 4. temporal.txt agregado y luego revertido con git revert
ok=0
if [ -n "$(git log "$MAIN" --format=%H --grep='^chore: agregar temporal' )" ] \
   && [ -n "$(git log "$MAIN" --format=%H --grep='^Revert "chore: agregar temporal"')" ] \
   && ! git cat-file -e "$MAIN:temporal.txt" 2>/dev/null; then ok=1; fi
registra 4 $ok "temporal.txt agregado con «chore: agregar temporal» y deshecho con git revert" "Usa git revert <hash> sobre ese commit; no borres el archivo a mano."

# 5. Rama feat/saludo publicada
ok=0; git rev-parse --verify -q origin/feat/saludo >/dev/null && ok=1
registra 5 $ok "Rama feat/saludo publicada en GitHub" "Crea la rama con git switch -c feat/saludo y publícala con git push -u origin feat/saludo."

# 6. Conflicto resuelto con un merge de feat/saludo en main
ok=0
if git rev-parse --verify -q origin/feat/saludo >/dev/null; then
  merge=$(git log "$MAIN" --merges --format=%H | while read -r h; do
    git merge-base --is-ancestor "$(git rev-parse "$h^2")" origin/feat/saludo 2>/dev/null && echo "$h" && break; done)
  if [ -n "$merge" ] && git cat-file -e "$MAIN:saludo.txt" 2>/dev/null; then
    s=$(git show "$MAIN:saludo.txt")
    if grep -q 'Hola desde main' <<<"$s" && grep -q 'Hola desde la rama' <<<"$s" && ! grep -qE '^(<<<<<<<|=======|>>>>>>>)' <<<"$s"; then ok=1; fi
  fi
fi
registra 6 $ok "Conflicto en saludo.txt resuelto en un merge de feat/saludo hacia main" "El archivo final debe conservar ambas líneas y no tener marcas <<<<<<< ======= >>>>>>>."

# 7. Pull request abierto desde docs/readme
ok=0
if rama=$(git rev-parse --verify -q origin/docs/readme); then
  git ls-remote origin 'refs/pull/*/head' 2>/dev/null | grep -q "^$rama" && ok=1
fi
registra 7 $ok "Pull request abierto en GitHub desde la rama docs/readme" "Publica docs/readme y abre el PR hacia main desde GitHub. Si hiciste más commits después, súbelos."

# 8. Historial de main con mensajes convencionales
ok=1
while read -r msg; do
  [[ "$msg" =~ $CONV || "$msg" == Merge* || "$msg" == Revert* ]] || ok=0
done < <(git log "$MAIN" --format=%s)
[ -z "$(git log "$MAIN" --format=%s)" ] && ok=0
registra 8 $ok "Todos los commits de main siguen Conventional Commits (los merge y revert se aceptan)" "Revisa git log --oneline. Para el último commit puedes usar git commit --amend antes de publicarlo."

ruta="A"; [ "$puntos" -ge 7 ] && ruta="B"
if [ "$JSON" = 1 ]; then
  printf '{"puntos":%d,"total":8,"ruta":"%s","tareas":[' "$puntos" "$ruta"
  sep=""; for r in "${resultados[@]}"; do IFS='|' read -r n o d p <<<"$r"; printf '%s{"n":%s,"ok":%s}' "$sep" "$n" "$([ "$o" = 1 ] && echo true || echo false)"; sep=","; done
  echo ']}'
else
  echo; echo "Diagnóstico de Git y GitHub · semana 0"; echo
  for r in "${resultados[@]}"; do
    IFS='|' read -r n o d p <<<"$r"
    if [ "$o" = 1 ]; then echo "  [✔] $n. $d"; else echo "  [✘] $n. $d"; echo "        → $p"; fi
  done
  echo; echo "Resultado: $puntos de 8 · Ruta $ruta"
  [ "$ruta" = B ] && echo "Dominas lo esencial: en las sesiones 2 y 3 sigues la ruta B." || echo "En las sesiones 2 y 3 sigues la ruta A (taller guiado). Al final repetirás este diagnóstico."
fi
