---
name: actualizar-diseno-tras-cambio-de-pantalla
description: Cuando una pantalla del app (agustina-bermejo-app) cambió en un PR, actualiza en este repo el prototipo del rol, la especificación y anatomía, el catálogo de componentes, el contrato visual, el relevamiento y los lienzos, y abre el PR de diseño. Usar al tocar una pantalla del app.
---

# actualizar-diseno-tras-cambio-de-pantalla

Entrada: PR del app (`Gabriel030/agustina-bermejo-app#N`), rol y ruta(s) afectadas (`gh pr diff N --repo Gabriel030/agustina-bermejo-app --name-only` para ver qué páginas/componentes cambiaron).

## Pasos (raíz de este repo; rama `diseno/<rol>-<ruta>`)

1. `git switch -c diseno/<rol>-<ruta>`; `npm install` si falta.
2. Tokens: si el PR toca `frontend/src/theme/tokens.css` → skill `sincronizar-tokens` primero.
3. **Prototipo**: editar `prototipos/<rol>/index.html` (ruta `#<ruta>`) para reflejar la pantalla del app. Usar componentes/patrones del catálogo y `relevamiento/criterio-consistencia.md`. Si el prototipo ya es el diseño aprobado y el app es el que debe alinearse, **no** tocar el prototipo: reportar desvío.
4. **Especificación y anatomía** de la ruta:
   ```bash
   node especificacion/generate-spec.mjs --role <rol> --routes <ruta>
   node especificacion/anatomia.mjs --role <rol> --routes <ruta>
   ```
   (Reescriben `<rol>/<ruta>.spec.json` y `<rol>/anatomia/<ruta>.*`; los PNG quedan ignorados por git.) Ruta nueva: agregarla a `especificacion/rutas.json` y, si no se descubre sola, al `SCREENS` de `generador-lienzos/roles/<rol>.mjs`.
5. **Catálogo**: si el PR agrega/cambia un componente, actualizar `especificacion/componentes.json` (`protoSelectors`, `file`, props, `source.commit` = commit de develop) y correr `node especificacion/build-catalog.mjs`. Recalcular desvíos: `node especificacion/audit-desvios.mjs && node especificacion/build-desvios.mjs`.
6. **Contrato visual** (opcional si hay app local levantada; si no, validar la herramienta entre prototipos):
   ```bash
   APP_PASSWORD=... node especificacion/visual-contract/visual-diff.mjs --ref-proto <rol> --ref-hash <ruta> --app-url http://localhost:5173/<ruta-app> --user <demo> --name <rol>-<ruta>
   ```
   Exit 0 = pasa; 1 = no pasa (desvíos en `resultados/<name>/informe.md`, ignorada por git; pegar el resumen en el PR).
7. **Relevamiento**: actualizar `relevamiento/<rol>.md`, `inventario-pantallas.json` (ruta nueva/renombrada/eliminada) y `reglas-y-condicionales.md` si cambió una regla de negocio. Si queda algo sin definir, `relevamiento/faltantes-prototipo-<rol>.md`.
8. **Lienzos**: si el rol tiene lienzos publicados (`indice-lienzos.json`), actualizar `generador-lienzos/roles/<rol>.*.mjs` si hace falta y seguir skill `regenerar-lienzos` para ese caso.
9. `npm run validar`; commit; `git push -u origin HEAD`; `gh pr create --repo Gabriel030/agustina-bermejo-design --base main` con: enlace al PR del app, rol/rutas, qué archivos se regeneraron, resultado del contrato visual.

## Listo cuando

- Prototipo, `<ruta>.spec.json`, anatomía `.md/.json`, catálogo y relevamiento reflejan el PR del app (`git diff --stat` muestra solo esos).
- `npm run validar` pasa y no hay PNG ni salidas ignoradas en el commit.
- El PR de diseño enlaza el PR del app y declara los desvíos.
