# Valores de los prototipos que no corresponden a ningún token

Generado por `audit-desvios.mjs` (medición en navegador de los 5 prototipos, 1280px) y `build-desvios.mjs`. Un valor es "sin token" si ningún token de `tokens-claro-oscuro.json` lo produce: colores (±1 por canal), radios (`--r-*`), tamaños de fuente (`text-size-*`) y padding/gap fuera de la escala de 2px de Tailwind (1 unidad = 4px, admite medios).

| prototipo | rutas | nodos (claro) | nodos con algún valor sin token |
|---|---|---|---|
| alumno | 30 | 2617 | 186 |
| docente | 30 | 3491 | 276 |
| preceptor | 30 | 4315 | 232 |
| administrativo | 30 | 6445 | 335 |
| director | 30 | 5650 | 299 |

## Lectura de la lista

- Verificado: las declaraciones de variables CSS de los 5 prototipos son idénticas a `frontend/src/theme/tokens.css` de develop (comparación declaración por declaración, 0 diferencias). Por eso los colores casi no tienen desvíos: lo que se desvía del sistema real no son los tokens sino las medidas, los patrones y los componentes (ver `catalogo-componentes.md`, sección "Desvíos prototipo ↔ componente real").
- Solo dos colores no salen de un token: el contador del segmentado activo (`color-mix(on-accent 22%, transparent)`, `.seg button.active .cnt`) y los controles nativos sin estilo (`input` por defecto del navegador: texto negro y borde gris 118).
- Radios: `50px` es `border-radius:50%` de la perilla del `.theme-toggle` (el real usa `rounded-full`); `11px` (docente, `th`) y `3px` (administrativo, `.ev.hol`) no existen en `--r-*`.
- Padding: `3px` es el relleno de `.seg` (la app real usa `p-1` = 4px); `1px` es el padding por defecto de `<button>` sin reset (`.icon-btn`), `5px` es de `span.n` del director.
- Alturas listadas en la familia `height` son alturas automáticas por contenido (por ejemplo 42.8px de `.tab` = 13px×1.45 + 24px): se listan porque no caen en la escala de 4px, pero la app real fija `min-h-11` (44px) en pestañas y chips.
- Tamaño de fuente `13.3333px` es el default del navegador de `input[type=file]`.


## bg

| valor | modo | apariciones | prototipos | ejemplo |
|---|---|---|---|---|
| `rgba(255, 255, 255, 0.22)` | light | 39 | alumno, docente, preceptor, administrativo, director | alumno#pagos button.active > span.cnt |
| `rgba(18, 18, 27, 0.22)` | dark | 18 | alumno, docente, preceptor, administrativo, director | alumno#pagos button.active > span.cnt |

## color

| valor | modo | apariciones | prototipos | ejemplo |
|---|---|---|---|---|
| `rgba(0, 0, 0, 1)` | light | 6 | alumno, director | alumno#pago-medio-1-con-tarjeta label.opt > input |
| `rgba(84, 84, 84, 1)` | light | 3 | alumno | alumno#pago-medio-1-proximamente label.opt.off > input |

## border

| valor | modo | apariciones | prototipos | ejemplo |
|---|---|---|---|---|
| `rgba(118, 118, 118, 1)` | light | 1 | director | director#simulador-de-cuota div.field > input#sim-m |

## radius

| valor | modo | apariciones | prototipos | ejemplo |
|---|---|---|---|---|
| `50px` | light | 493 | alumno, docente, preceptor, administrativo, director | alumno#inicio button.theme-toggle > span |
| `50px` | dark | 194 | alumno, docente, preceptor, administrativo, director | alumno#inicio button.theme-toggle > span |
| `11px` | light | 27 | docente | docente#comisiones tr > th |
| `11px` | dark | 15 | docente | docente#comisiones tr > th |
| `3px` | light | 2 | administrativo | administrativo#feriados button.cal-cell.hol > span.ev.hol |

## fontSize

| valor | modo | apariciones | prototipos | ejemplo |
|---|---|---|---|---|
| `13.3333px` | light | 9 | alumno, director | alumno#pago-medio-1-con-tarjeta label.opt > input |

## padding

| valor | modo | apariciones | prototipos | ejemplo |
|---|---|---|---|---|
| `1px` | light | 707 | alumno, docente, preceptor, administrativo, director | alumno#inicio div.nav-wrap > button.icon-btn |
| `3px` | light | 276 | alumno, docente, preceptor, administrativo, director | alumno#calendario div.seg-wrap > div.seg |
| `1px` | dark | 252 | alumno, docente, preceptor, administrativo, director | alumno#inicio div.nav-wrap > button.icon-btn |
| `3px` | dark | 180 | alumno, docente, preceptor, administrativo, director | alumno#calendario div.seg-wrap > div.seg |
| `5px` | light | 120 | administrativo, director | administrativo#inicio a.icon-btn.appr-btn > span.n |
| `5px` | dark | 40 | administrativo, director | administrativo#inicio a.icon-btn.appr-btn > span.n |

## height

| valor | modo | apariciones | prototipos | ejemplo |
|---|---|---|---|---|
| `21.4px` | light | 192 | preceptor, administrativo, director | preceptor#alumnos span.thf > button.thsort.on |
| `42.8px` | light | 69 | alumno, docente, preceptor, administrativo, director | alumno#cursos div.tabs > button#tab-cursos-curso.tab.active |
| `21.4px` | dark | 65 | preceptor, administrativo, director | preceptor#alumnos span.thf > button.thsort.on |
| `42.8px` | dark | 14 | alumno, docente | alumno#cursos div.tabs > button#tab-cursos-curso.tab.active |
| `22.3px` | light | 13 | alumno, docente | alumno#pagos label.search > input#pay-q |
| `24.3px` | light | 11 | preceptor, administrativo, director | preceptor#alumnos-docs div.toolbar > button.linkbtn |
| `121px` | light | 7 | docente | docente#calendario div.cal-grid > button.cal-cell.out |
| `110.9px` | light | 7 | docente | docente#calendario div.cal-grid > button.cal-cell.today |
| `121px` | dark | 7 | docente | docente#calendario div.cal-grid > button.cal-cell.out |
| `110.9px` | dark | 7 | docente | docente#calendario div.cal-grid > button.cal-cell.today |
| `22.3px` | dark | 6 | alumno, docente | alumno#pagos label.search > input#pay-q |
| `13px` | light | 6 | alumno | alumno#pago-medio-1-con-tarjeta label.opt > input |
| `21.3px` | light | 1 | director | director#simulador-de-cuota div.field > input#sim-m |
