# Formato de anatomía por pantalla

Cada pantalla de un prototipo se entrega con un artboard de anatomía: la misma captura con un overlay de medidas y, al lado, la tabla de todos los elementos. Lo produce `anatomia.mjs` (usa el mismo extractor que `generate-spec.mjs`, así que las cifras del spec.json, de la imagen y de la tabla son las mismas).

## Archivos (por ruta `<r>` y viewport `<vw>` = 1280 | 390)

Carpeta: `especificacion/<rol>/anatomia/`

| archivo | contenido |
|---|---|
| `<r>.<vw>.claro.png` | pantalla sin overlay, modo claro, escala 1x, página completa |
| `<r>.<vw>.oscuro.png` | pantalla sin overlay, modo oscuro, escala 1x |
| `<r>.<vw>.anatomia.png` | misma pantalla clara con el overlay, escala 2x (el doble de píxeles por lado para que las cotas se lean; mismas proporciones que `claro.png`) |
| `<r>.<vw>.anatomia.json` | datos: `{role, route, viewport, mode, doc{w,h}, files, items[]}` |
| `<r>.<vw>.anatomia.md` | tabla legible `nº | componente real | medidas | tipografía | tokens | ×n | etiquetas` |

El oscuro no tiene anatomía propia: hereda las mismas medidas (lo verifica `<r>.spec.json`, que guarda por nodo los tokens de color de los 4 modos).

Orden en la página de pantallas por cada fila: `[pantalla | anatomía]` escritorio, `[pantalla | anatomía]` móvil, más los 4 modos (`claro`/`oscuro` × 1280/390) de la pantalla.

## Overlay (capa absoluta, no altera el layout)

Un único `div#__anat` con `position:absolute; contain:strict; pointer-events:none` del tamaño exacto del documento, insertado después de medir y capturar. No cambia ninguna medida (se mide antes de insertarlo).

| marca | significa |
|---|---|
| contorno magenta sólido | componente (clase del prototipo con equivalente en `componentes.json`) |
| contorno azul | botón |
| contorno verde | campo (input / select / textarea) |
| contorno violeta | ícono (svg) |
| contorno cian punteado | celda / fila de tabla |
| contorno gris discontinuo | caja sin componente real identificado |
| contorno gris punteado fino | texto o contenedor de layout |
| relleno verde translúcido + chip verde | padding (valor en px por lado; sin chips dentro de celdas) |
| relleno naranja + chip naranja | gap entre hijos (px) |
| chip blanco `W×H` en la esquina inferior derecha | tamaño de botones, campos, íconos, celdas, cajas con ancho ≥ 44 y alto ≥ 18 |
| cota con tick y chip blanco sobre el borde superior / a la izquierda | ancho / alto de componentes y cajas grandes (≥ 90×26) |
| círculo numerado en la esquina superior izquierda | número de llamada = columna `nº` de la tabla |

## Tabla

Una fila por **grupo** de elementos: se agrupan los que tienen la misma firma (componente, tipo, ancho×alto redondeado, padding, gap, radio, tamaño y peso de fuente, tokens y clases). Cada instancia lleva el mismo número en el overlay; la columna `×n` dice cuántas son. Los textos distintos de un mismo grupo aparecen (hasta 4) en `etiquetas`.

Columnas:
1. `nº`: número de llamada.
2. `componente real`: nombre y archivo del componente de la app (de `componentes.json`), con la clase del prototipo y las props inferidas (`variant`, `size`, `tone`, estados). `[NO EXISTE]` si hay que crearlo; si el elemento no tiene equivalente identificado dice "Contenedor con caja (sin componente real identificado)" o el fallback por tipo (Input, Button, Ícono lucide-react, TableCell).
3. `medidas`: `ancho×alto · pad (uno o cuatro valores t r b l) · gap (fila/columna) · radio · borde`, en px CSS medidos con `getBoundingClientRect` y `getComputedStyle`.
4. `tipografía`: `familia tamaño/interlineado peso` (+ transform, letter-spacing) solo para elementos con texto propio.
5. `tokens de color/borde`: token que produce cada valor (`bg`, `color`, `border`, `radius`, `fontSize`), hasta 2 equivalentes con su utilidad Tailwind entre paréntesis; `⚠ <prop> <valor> sin token` marca un valor que no corresponde a ningún token del repo (desvío del prototipo).
6. `×n` y `etiquetas`.

## Cobertura

Se incluyen todos los elementos visibles del DOM que sean: componente, botón, campo, ícono, celda/fila, caja con fondo/borde/sombra, texto con nodo propio, o contenedor flex/grid con gap o padding. Quedan fuera los `div` sin caja ni texto ni gap/padding, `sr-only`, y lo que está oculto (`display:none`, `details` cerrados). No verificado: estados que solo aparecen tras interacción (hover, diálogos, menús abiertos): solo se captura lo que está en el DOM al cargar la ruta.
