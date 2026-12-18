---
name: sincronizar-tokens
description: Sincroniza los tokens de diseño desde origin/develop del app (agustina-bermejo-app) hacia este repo, regenerando tokens-claro-oscuro.json y el desvío de tokens. Usar cuando cambió frontend/src/theme/tokens.css o antes de actualizar anatomías/contrato visual.
---

# sincronizar-tokens

Fuente: `frontend/src/theme/tokens.css` e `index.css` de **`origin/develop`** del app. Nunca leer el checkout local del app (puede estar en una rama vieja con Vidrio Líquido).

## Pasos (desde la raíz de este repo)

1. `npm install` (si falta `node_modules`).
2. Traer develop y extraer solo lo necesario a `.cache/develop-wt` (ruta que usa `lib.mjs`; o apuntar `DEVELOP_WT`):
   ```bash
   APP="$HOME/Documentos No SYNC/proyectos/agustina-bermejo-app"   # o tu checkout / clon del app
   git -C "$APP" fetch origin
   rm -rf .cache/develop-wt && mkdir -p .cache/develop-wt
   git -C "$APP" archive origin/develop frontend/src/theme frontend/src/index.css | tar -x -C .cache/develop-wt
   git -C "$APP" log -1 --format=%h origin/develop     # anotar el commit para el PR
   ```
   Sin checkout local: `gh repo clone Gabriel030/agustina-bermejo-app /tmp/app -- --depth 1 --branch develop` y apuntar `APP` ahí (usar `git -C` con `HEAD` en vez de `origin/develop`).
3. Regenerar tokens: `node especificacion/extract-tokens.mjs` → reescribe `especificacion/tokens-claro-oscuro.json` (imprime `tokens N utilidades N textSizes N`).
4. Regenerar desvíos: `node especificacion/audit-desvios.mjs && node especificacion/build-desvios.mjs` → `desvios-tokens.json` y `.md`.
5. `git diff --stat especificacion/`. Sin diff = ya estaba sincronizado (esperado si develop no tocó tokens).
6. Si hay diff: revisar qué token cambió; correr el contrato visual (`visual-diff.mjs`) en 1–2 pantallas de cada rol afectado; ver skill `actualizar-diseno-tras-cambio-de-pantalla` para regenerar anatomías si el cambio es amplio.
7. Opcional (Penpot, solo biblioteca): `APP_REPO="$APP" python3 tokens/tokens-to-penpot.py origin/develop`.
8. Rama `diseno/tokens-<fecha>`, commit, PR contra `main` (mencionar commit de develop).

## Listo cuando

- `tokens-claro-oscuro.json` se regeneró desde el commit de develop anotado (verificado: con develop en `5903940ba` la salida es idéntica a la versionada).
- `npm run validar` pasa y el PR menciona el commit de develop.
