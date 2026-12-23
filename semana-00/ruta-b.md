# Semana 0 · Ruta B: entorno, práctica 1 y reto avanzado

**Sesiones 2 y 3 · individual, con opción de monitoría**

Si llegaste aquí, el diagnóstico mostró que ya dominas el flujo básico. Estas dos sesiones adelantan trabajo del curso y amplían tu repertorio de Git con herramientas que se usan en equipos reales.

| Sesión | Actividad |
| --- | --- |
| 2 | Entorno de construcción completo y avance de la [práctica 1](../practicas/p01.md) |
| 3 | Reto avanzado: rebase interactivo, bisect y stash. Alternativa: monitoría de la ruta A |

---

## Sesión 2 · Entorno y práctica 1

1. Instala Node.js LTS y VS Code con las extensiones de ESLint, Prettier y Vitest, como indica la parte A de la [práctica 1](../practicas/p01.md).
2. Configura la autenticación con GitHub por SSH o con GitHub CLI, para no escribir credenciales en cada `push`. El libro de Durán lo explica en «Configurando la conexión SSH con GitHub» (pp. 132–139) y en «GitHub CLI» (p. 314).
3. Avanza la práctica 1 hasta donde llegues. Su fecha de entrega no cambia: la ventaja es que tendrás menos trabajo en la semana 1.

**Al terminar:** tu repositorio `pcs-p01` existe, `npm test` corre y la integración continua de GitHub aparece en verde en al menos un commit.

---

## Sesión 3 · Reto avanzado

Genera el repositorio del reto en una carpeta fuera de tus prácticas:

```bash
curl -O https://raw.githubusercontent.com/jgdiaz19/pcs-2027-FJ/main/semana-00/reto-b.sh
bash reto-b.sh
cd reto-b
node prueba.mjs
```

Las pruebas fallan. El reto tiene tres partes independientes.

### Parte 1 · Encontrar el commit que rompió las pruebas con `git bisect` (30 min)

**Lee:** «Cómo detectar qué commit es el que ha introducido un bug» (p. 276) y «¿Quién ha tocado este fichero?» (p. 279).

El historial tiene 25 commits y todos los mensajes parecen inofensivos. `git bisect` hace una búsqueda binaria: marcas un commit bueno y uno malo, y Git te lleva al punto medio hasta aislar el culpable. Con 25 commits bastan unas cinco pruebas.

1. Haz la búsqueda a mano con `git bisect start`, `git bisect good <hash>` y `git bisect bad`, ejecutando `node prueba.mjs` en cada paso.
2. Repite la búsqueda en automático con `git bisect run node prueba.mjs`.
3. Usa `git show <hash>` para ver el cambio y `git blame precio.mjs` para confirmar qué línea introdujo.
4. Corrige el error en `main` con un commit `fix:` y comprueba que las pruebas pasan.

**Diferencias en el hash.** El script fija las fechas de los commits en la hora local de tu computadora, así que el hash del commit culpable es distinto en cada máquina. Tu hash no tiene que coincidir con el de tu compañero; lo que debe coincidir es el **mensaje** del commit que encuentras.

**Evidencia:** el hash y el mensaje del commit culpable, y una explicación de dos líneas de por qué el error solo aparece con tres o más productos.

### Parte 2 · Limpiar un historial con rebase interactivo (30 min)

**Lee:** «¿Qué es el rebase?» (p. 95), «Los peligros del rebase» (p. 104), «Merge vs Rebase» (p. 105) y «¿Debería alterar el historial de mi proyecto?» (p. 207).

La rama `feat/envio` tiene cinco commits con mensajes como `wip`, `arreglo` y `ya quedó`. Antes de abrir un pull request conviene dejar una historia que cuente qué se hizo.

1. `git switch feat/envio` y luego `git rebase -i main`.
2. Agrupa los commits en dos: `feat: calcular costo de envío` y `docs: documentar política de envío`. Usa `squash` o `fixup` y `reword`.
3. Revisa el resultado con `git log --oneline main..feat/envio`.
4. Explica por qué esta operación es aceptable en una rama propia sin publicar y no en `main` ni en una rama que otras personas ya descargaron.

**Evidencia:** la salida de `git log --oneline main..feat/envio` con dos commits.

### Parte 3 · Interrumpir un trabajo con `git stash` (20 min)

**Lee:** «Guarda tus cambios en un stash» (p. 260), «Aplicando los cambios del stash» (p. 266) y «Crea una rama a partir de un stash» (p. 270).

Situación: estás a medio cambio en `feat/envio` y llega un aviso urgente de corregir algo en `main`.

1. En `feat/envio`, modifica `envio.mjs` para que el envío cueste 79 y **no** hagas commit.
2. Guarda el cambio con `git stash push -m "costo de envío en revisión"`.
3. Cambia a `main`, agrega una línea a `catalogo.md` y haz commit con `fix:`.
4. Regresa a `feat/envio`, revisa `git stash list` y recupera el cambio con `git stash pop`.

**Evidencia:** la salida de `git stash list` antes del `pop` y de `git status` después.

### Entrega del reto

Sube a Eminus, en la actividad «Semana 0 · Reto ruta B», un archivo de texto con las tres evidencias. El reto no se califica: cuenta como participación y prepara temas que vuelven en las semanas 1 y 11.

---

## Alternativa · Monitoría de la ruta A

En lugar del reto puedes acompañar a una pareja de la ruta A durante la sesión 3. Las reglas son pocas:

- Pregunta antes de explicar: «¿Qué te dice `git status`?» suele bastar.
- No tomes el teclado. Quien aprende escribe los comandos.
- Señala la página del libro que corresponde al bloque en el que están.
- Al final, avisa al docente qué temas costaron más trabajo.

Si eliges la monitoría, registra en Eminus a quién acompañaste y qué bloques revisaron juntos.
