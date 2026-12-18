# Reglas de mantenimiento

1. **Una pantalla cambia en el app → este repo se actualiza en el mismo ciclo.** El PR de este repo enlaza el PR del app y se abre con la skill `actualizar-diseno-tras-cambio-de-pantalla`.
2. **Tokens salen de `origin/develop`** del app (`git fetch` + `git show origin/develop:frontend/src/theme/tokens.css`), nunca del checkout local. Si `tokens-claro-oscuro.json` cambia, regenerar desvíos y revisar el contrato visual de las pantallas afectadas.
3. **Qué se versiona**: fuentes y salidas de texto pequeñas (HTML de prototipos, `.md`, `.json`, `.mjs`, `.py`). **No se versiona** lo regenerable (PNG de anatomía, `build-*`, `cache-*`, `resultados/`, logs, `node_modules`). Ningún archivo >50 MB (lo valida `npm run validar` y el workflow de CI). Git LFS solo si está disponible y justificado.
4. **Secretos y datos personales**: nunca. Los prototipos usan datos ficticios. `penpot/.env` y credenciales locales quedan fuera.
5. **Archivos generados**: `catalogo-componentes.md` se genera de `componentes.json` (`build-catalog.mjs`), `desvios-tokens.md` de `desvios-tokens.json` (`build-desvios.mjs`), `*.spec.json` y `anatomia/*` por `generate-spec.mjs`/`anatomia.mjs`. Se editan los generadores o sus entradas, no la salida a mano.
6. **Lienzos publicados** se registran en `indice-lienzos.json` (`registrar.mjs`) y ese archivo se commitea.
7. **Rutas**: los scripts resuelven rutas desde su ubicación; variables de entorno opcionales: `PW_NODE_MODULES` (default `./node_modules`), `DEVELOP_WT` (default `./.cache/develop-wt`, copia de `frontend/src/{theme,index.css}` de `origin/develop`), `CHROME_PATH`, `APP_REPO` (checkout del app, para `tokens/tokens-to-penpot.py`).
8. **PRs**: rama `diseno/<tema>`, PR contra `main`, descripción con enlace al PR del app, roles/rutas tocados y resultado de `npm run validar`.
