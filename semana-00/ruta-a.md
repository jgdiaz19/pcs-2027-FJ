# Semana 0 · Ruta A: taller guiado de Git y GitHub

**Sesiones 2 y 3 · en parejas con computadoras separadas · el docente acompaña en el aula**

El taller recorre en orden lo que pide el diagnóstico. Cada bloque tiene tres partes: una lectura corta del libro de Durán, *Aprendiendo Git*, un ejercicio guiado y un punto de control que debes mostrar a tu pareja antes de avanzar. Las páginas citadas son las del índice del libro. Dónde conseguirlo y la tabla de lecturas por bloque: [material de referencia](../referencias/README.md).

Puedes usar asistentes de IA para **explicar** un mensaje de error o un concepto. No los uses para que escriban los comandos por ti: el diagnóstico de cierre se hace sin ellos.

| Sesión | Bloques | Duración aproximada |
| --- | --- | --- |
| 2 | 1. Modelo de Git · 2. Commits · 3. Deshacer · 4. Ramas y fusión | 90 min |
| Tarea antes de la sesión 3 | 5. Conflictos, y las lecturas de los bloques 6 y 7 | 45 min |
| 3 | 6. Remotos · 7. Fork y pull request · 8. GitHub flow · Diagnóstico de cierre | 100 min |

El resto de cada sesión se dedica a la apertura, la puesta en común y el cierre.

---

## Sesión 2

### Bloque 1 · Modelo de Git (15 min)

**Lee:** «Los tres estados en Git» (p. 16), «¿Qué es una rama?» (p. 18) y «¿Git y GitHub son lo mismo?» (p. 20).

Git guarda instantáneas del proyecto, no diferencias sueltas. Un archivo pasa por tres zonas: el **directorio de trabajo** (lo que editas), el **área de preparación** o *staging* (lo que irá en el siguiente commit) y el **repositorio** (los commits ya guardados). Una rama es un puntero móvil a un commit, y `HEAD` indica en qué rama estás. GitHub es un servicio que aloja repositorios de Git y agrega colaboración: pull requests, revisiones y acciones.

**Ejercicio:**
```bash
git config --global user.name "Tu Nombre"
git config --global user.email "el-correo-de-tu-cuenta@ejemplo.com"
git config --global init.defaultBranch main
git config --global --list
```

**Control:** `git config --global --list` muestra tu nombre, tu correo y `init.defaultbranch=main`.

### Bloque 2 · Commits (25 min)

**Lee:** «¿Cómo añadimos archivos al área de staging?» (p. 40), «¿Qué es un commit?» (p. 45) y «¿Cómo puedo escribir un buen mensaje de commit?» (p. 199).

**Ejercicio:**
```bash
mkdir taller-git && cd taller-git
git init
echo "# Taller de Git" > README.md
git status                 # README.md aparece sin seguimiento
git add README.md
git status                 # ahora está preparado
git commit -m "docs: agregar README"
echo "- Instalar Git" > pendientes.md
git add pendientes.md
git commit -m "docs: agregar lista de pendientes"
git log --oneline
```

Ahora haz tres commits más por tu cuenta, cada uno con un solo cambio y un mensaje en formato `tipo: descripción`. Antes de cada commit usa `git diff` para ver qué cambió y `git diff --staged` para ver qué va a entrar.

**Control:** `git log --oneline` muestra cinco commits con mensajes convencionales y tu pareja entiende qué hizo cada uno solo con leerlos.

### Bloque 3 · Ignorar y deshacer (25 min)

**Lee:** «¿Cómo puedo ignorar archivos?» (p. 56), «¿Cómo puedo deshacer mis cambios?» (p. 53) y «¿Debería alterar el historial de mi proyecto?» (p. 207).

El comando para deshacer depende de la situación:

| Situación | Comando | ¿Reescribe historia? |
| --- | --- | --- |
| Cambio en un archivo que aún no preparas | `git restore archivo` | No |
| Archivo preparado que quieres sacar del staging | `git restore --staged archivo` | No |
| Commit que ya existe y quieres anular | `git revert <hash>` | No: crea un commit inverso |
| Último commit, aún sin publicar, con mensaje incorrecto | `git commit --amend` | Sí: úsalo solo en local |

En un repositorio compartido se usa `git revert`, porque conserva lo que pasó y no rompe el historial de nadie.

**Ejercicio:**
```bash
echo "contraseña=1234" > secretos.txt
echo "secretos.txt" > .gitignore
git status                       # secretos.txt ya no aparece
git add .gitignore && git commit -m "chore: ignorar secretos"

echo "texto de prueba" > temporal.txt
git add temporal.txt && git commit -m "chore: agregar temporal"
git log --oneline -1             # copia el hash
git revert <hash> --no-edit
ls                               # temporal.txt ya no está
git log --oneline -3             # pero ambos commits siguen en la historia
```

**Control:** el historial muestra `chore: agregar temporal` seguido de `Revert "chore: agregar temporal"`, y `secretos.txt` no aparece en `git log --all -- secretos.txt`.

### Bloque 4 · Ramas y fusión (25 min)

**Lee:** «Trabajando con ramas» (p. 71), «Fusionando ramas» (p. 76) y «¿Cómo puedo escribir un buen nombre de rama?» (p. 205).

**Ejercicio:**
```bash
git switch -c feat/lista
echo "- Configurar Git" >> pendientes.md
git commit -am "feat: agregar tarea de configuración"
git switch main
cat pendientes.md                # el cambio no está en main
git merge feat/lista             # fusión rápida (fast-forward)
git branch -d feat/lista
git log --oneline --graph --all
```

**Control:** explica a tu pareja por qué esa fusión no generó un commit de merge.

---

## Tarea antes de la sesión 3

### Bloque 5 · Conflictos (30 min)

**Lee:** «Resolviendo conflictos» (p. 84).

Un conflicto aparece cuando dos ramas cambian las mismas líneas desde un ancestro común. Git marca la zona en disputa y deja que una persona decida:

```text
<<<<<<< HEAD
versión de la rama donde estás
=======
versión de la rama que fusionas
>>>>>>> feat/saludo
```

**Ejercicio:**
```bash
echo "Hola" > saludo.txt
git add saludo.txt && git commit -m "feat: agregar saludo"
git switch -c feat/saludo
echo "Hola desde la rama" > saludo.txt
git commit -am "feat: saludo de la rama"
git switch main
echo "Hola desde main" > saludo.txt
git commit -am "feat: saludo de main"
git merge feat/saludo            # CONFLICT
git status                       # saludo.txt aparece en «both modified»
```

Abre `saludo.txt`, deja ambas líneas y borra las tres marcas. Después:

```bash
git add saludo.txt
git commit --no-edit
git log --oneline --graph
```

Repite el ejercicio con un cambio en otra línea y resuelve el conflicto desde VS Code con los botones *Accept Current*, *Accept Incoming* o *Accept Both*.

**Control:** `git log --graph` muestra el commit de merge con dos padres y el archivo no tiene marcas. Muéstraselo a tu pareja al inicio de la sesión 3; si te quedó una duda, plantéala en ese momento.

### Lecturas de los bloques 6 y 7 (15 min)

Lee las páginas indicadas al inicio de cada bloque, para dedicar la sesión 3 a los ejercicios. Crea también en GitHub el repositorio vacío `taller-git` que usa el bloque 6 y comprueba que puedes iniciar sesión.

---

## Sesión 3

### Bloque 6 · Remotos (25 min)

**Lee:** «Creando un repositorio remoto en GitHub» (p. 109), «¿Cómo enlazar un repositorio local con un repositorio remoto?» (p. 115), «Traer los cambios del repositorio remoto» (p. 117), «Escribiendo en el repositorio remoto» (p. 121) y «Trabajando con ramas en remoto» (p. 124). Si GitHub te pide contraseña, sigue «Configurando la conexión SSH con GitHub» (pp. 132–139).

**Ejercicio:** publica tu repositorio en el `taller-git` público y vacío que creaste en GitHub como tarea:

```bash
git remote add origin https://github.com/<tu-usuario>/taller-git.git
git push -u origin main
git switch -c docs/notas
echo "Notas del taller" > notas.md
git add notas.md && git commit -m "docs: agregar notas"
git push -u origin docs/notas
```

Después edita `README.md` **desde la página de GitHub** en la rama `main` y trae ese cambio:

```bash
git switch main
git pull
```

**Control:** `git log --oneline origin/main` y `git log --oneline main` muestran lo mismo, y GitHub lista dos ramas.

### Bloque 7 · Fork y pull request (30 min)

**Lee:** «¿Cómo hago una Pull Request al proyecto original?» (p. 151), «¿Cómo puedo sincronizar mi fork con el repositorio original?» (p. 160) y «¿Qué debo tener en cuenta para hacer una buena Pull Request?» (p. 209).

**Ejercicio en parejas:**
1. Haz un **fork** del `taller-git` de tu pareja y clónalo.
2. Crea la rama `docs/sugerencia`, agrega una línea a `pendientes.md` y publica la rama en tu fork.
3. En GitHub abre un pull request hacia el repositorio de tu pareja. Escribe un título convencional y una descripción que diga qué cambia y por qué.
4. Tu pareja revisa el PR con «¿Cómo debería revisar una Pull Request?» (p. 227), deja al menos un comentario y lo fusiona.
5. En tu copia local agrega el repositorio original como `upstream` y sincroniza:
   ```bash
   git remote add upstream https://github.com/<usuario-de-tu-pareja>/taller-git.git
   git fetch upstream
   git switch main
   git merge upstream/main
   ```

**Control:** el PR aparece como *Merged* en el repositorio de tu pareja y tu `main` local incluye el commit fusionado.

### Bloque 8 · GitHub flow (5 min)

**Lee después de la sesión:** «GitHub Flow» (p. 177) y «Ship / Show / Ask» (p. 187). El tema se retoma en la semana 1.

El curso usa GitHub flow: `main` siempre funciona, cada cambio vive en una rama corta, entra por pull request y la integración continua lo revisa antes de fusionarse. Es el mismo ciclo de la práctica 1.

**Control:** dibuja con tu pareja el ciclo rama → commits → push → PR → revisión → merge, y señalen en qué paso corre la CI.

### Diagnóstico de cierre (40 min)

Repite la [práctica 0](../practicas/p00.md) en tu repositorio `pcs-p00`, sin IA. Puedes corregir el repositorio que ya tienes o borrarlo y crearlo de nuevo. Ejecuta `bash verificar.sh` y entrega otra vez el enlace en Eminus: cuenta tu última versión.

Si al final de la sesión aún te faltan tareas, termínalas antes de la primera sesión de la semana 1 y avisa al docente para que vuelva a calificar.

## Solución de problemas

El capítulo «Errores comunes en Git y sus soluciones» (p. 299) cubre los tropiezos típicos: commit con mensaje incorrecto (p. 303), error al hacer push (p. 308) y commits en la rama principal que debían ir en otra (p. 309).
