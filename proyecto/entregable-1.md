# Entregable 1 · Alcance, diseño y repositorio

| Dato | Valor |
| --- | --- |
| Semana | 12 |
| Peso | 20 % del proyecto |
| Entrega | Etiqueta `entrega-1` en `main` y enlace en Eminus, actividad «PI-E1» |
| Plazo | Antes de la sesión 1 de la semana 13 |
| Evaluación | [Rúbrica del entregable 1](rubricas.md#entregable-1), 12 puntos |

Saberes que se ejercitan:

- **Teórico:** diseño detallado; integración continua; control de versiones.
- **Heurístico:** especificación de requisitos comprobables; construcción a partir de un diseño; configuración de un repositorio colaborativo.
- **Axiológico:** colaboración; responsabilidad; argumentación de las decisiones.

## Contenido

| Archivo o recurso | Qué contiene |
| --- | --- |
| `docs/historias.md` | Alcance, reglas de negocio y **6 historias o más**, cada una con prioridad y criterios de aceptación. Al menos 3 tienen prioridad «debe» |
| `docs/diseno.md` | Diagrama de clases, diagrama de secuencia de la operación principal, contratos y la rutina que se prevé más costosa |
| `docs/adr/` | **2 decisiones o más** |
| Tablero | GitHub Projects, público, con una tarjeta por historia. El enlace va en el README |
| Repositorio | `main` protegida, CI en verde y CodeQL activado |
| Código | Una **rebanada vertical**: la operación principal, con un solo caso, desde la entrada hasta la persistencia, con al menos 1 prueba de unidad y 1 de integración |
| `docs/bitacora-ia.md` | El archivo con sus encabezados. Si ya se usó IA, con los registros |

## Parte A. Equipo, tema e historias (sesión 1)

1. Registra el equipo y tres opciones del [catálogo de temas](temas.md) en la hoja que indica el docente.
2. Escribe las historias con la plantilla. Cada criterio de aceptación usa «Dado…, cuando…, entonces…» con valores concretos.
3. Asigna prioridad: **debe**, **debería** o **podría**. Las historias «debe» forman por sí solas un producto útil.

## Parte B. Repositorio (sesión 1 o 3)

Una persona crea el repositorio; las demás aceptan la invitación.

1. En [pcs-plantilla](https://github.com/jgdiaz19/pcs-plantilla), **Use this template → Create a new repository**, **público**, con el nombre `pcs-proyecto-<tema>`.
2. **Settings → Collaborators → Add people**: agrega a cada integrante.
3. Clona, instala y descarga las plantillas:

   ```bash
   git clone https://github.com/<dueño>/pcs-proyecto-<tema>.git
   cd pcs-proyecto-<tema>
   npm install
   npm install express@5 zod@4 @electric-sql/pglite@0.6
   npm install -D tsx@4 supertest@7 @types/supertest@7 @types/express@5
   npm pkg set scripts.start="tsx src/principal.ts"
   git switch -c docs/inicio
   B=https://raw.githubusercontent.com/jgdiaz19/pcs-2027-FJ/main/proyecto
   for f in historias diseno bitacora-ia costo revision-cruzada reporte adr/0000-plantilla; do
     curl --create-dirs -fo docs/$f.md $B/plantillas/docs/$f.md
   done
   curl -fo README.md $B/plantillas/README.md
   curl -fo ../verificar.mjs $B/verificar.mjs
   git rm -q src/nombres.ts src/nombres.test.ts
   mkdir -p src/dominio src/integracion
   echo "datos/" >> .gitignore
   ```

   Si el proyecto es de línea de comandos, omite `express`, `supertest` y sus tipos.

4. Agrega en `vitest.config.ts`, dentro de `coverage`, el mínimo de cobertura del dominio:

   ```ts
   thresholds: { "src/dominio/**/*.ts": { lines: 70 } },
   ```

   La plantilla de pruebas se quedó sin archivos, así que `npm run check` sale en rojo hasta que exista la primera prueba. Por eso este cambio se integra junto con la rebanada vertical de la parte D.

## Parte C. Diseño y decisiones (sesión 2)

1. Completa `docs/diseno.md`. Los diagramas se escriben en [Mermaid](https://docs.github.com/es/get-started/writing-on-github/working-with-advanced-formatting/creating-diagrams), que GitHub muestra como imagen.
2. Copia `docs/adr/0000-plantilla.md` para cada decisión: `0001-<titulo>.md`, `0002-<titulo>.md`. Borra la plantilla al final.
3. Identifica la rutina que se prevé más costosa y anota qué volumen de datos la haría crecer.

## Parte D. Rebanada vertical, CI y protección de `main` (sesión 3)

1. Construye el caso más simple de la operación principal, de la entrada a la base. El [ejemplo](ejemplo/) muestra el tamaño esperado.
2. `npm run format` y después `npm run check` en verde; `git push -u origin docs/inicio` y abre el pull request.
3. Cuando la CI termine en verde, protege `main` en **Settings → Rulesets → New ruleset → New branch ruleset**:

   | Campo | Valor |
   | --- | --- |
   | Ruleset Name | `proteger-main` |
   | Enforcement status | **Active** |
   | Target branches | **Add target → Include default branch** |
   | Require a pull request before merging | Activado, con **Required approvals: 1** |
   | Dismiss stale pull request approvals when new commits are pushed | Activado |
   | Require status checks to pass | Activado, con la comprobación **`calidad`** |
   | Block force pushes | Activado |

4. Activa CodeQL en **Settings → Advanced Security → CodeQL analysis → Set up → Default → Enable CodeQL**.
5. Otra persona del equipo revisa el pull request con la [lista de verificación](../semana-07/lista-verificacion.md), lo aprueba y lo integra.

## Parte E. Entrega

Cada integrante tiene al menos **un pull request propio integrado** antes de la etiqueta. Después, una persona la publica:

```bash
git switch main
git pull
npm run check
node ../verificar.mjs 1
git tag -a entrega-1 -m "Entregable 1"
git push origin entrega-1
```

Cada integrante pega en Eminus, actividad «PI-E1», su enlace `https://github.com/<dueño>/<repositorio>/commits?author=<tu-usuario>`.

## Problemas frecuentes

| Problema | Solución |
| --- | --- |
| La comprobación `calidad` no aparece al crear la regla | Aparece después de que la CI se ejecuta al menos una vez en el repositorio |
| El menú **Rulesets** no permite activar la regla | El repositorio es privado. En una cuenta gratuita, las reglas se aplican en repositorios públicos |
| `No test files found` | Falta la primera prueba en `src/dominio` o `src/integracion` |
| Prettier marca los archivos de `docs/` | También revisa Markdown. `npm run format` los corrige antes del commit |
| El tablero no se ve desde otra cuenta | En el tablero: **⋯ → Settings → Visibility → Public** |
| La etiqueta quedó en el commit equivocado y el plazo no ha vencido | `git tag -d entrega-1`, `git push origin :refs/tags/entrega-1` y se vuelve a crear |
| `fatal: tag 'entrega-1' already exists` | La creó otra persona del equipo: `git fetch --tags` y `git show entrega-1` para revisarla |
| El diagrama se ve como texto | El bloque debe iniciar con ` ```mermaid ` y no llevar sangría |
