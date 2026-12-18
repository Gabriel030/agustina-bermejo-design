# Generador de lienzos de diseño

Genera, desde el prototipo HTML real de cada rol, un lienzo de diseño (tipo `design-canvas`) por "rol · caso de uso", más un lienzo de componentes por rol y un índice general. No publica nada por sí mismo: Node no puede llamar a las herramientas MCP, así que la publicación la hace el orquestador con las herramientas de Artifacts, usando los `batches.json` que deja el generador.

## Estructura

- `gen.mjs`: generador (captura, anatomía, flujos, boards, `canvas.json`, `batches.json`, `manifest.json`).
- `roles/<rol>.mjs`: pantallas (`SCREENS`), áreas y componentes. `AUTO_AREAS` clasifica las rutas nuevas que aparezcan en el prototipo.
- `roles/<rol>.usecases.mjs`: modelo de casos de uso `{id, rol, titulo, descripcion, actores, rutas, flujo, reglas, vecinos}`. Todas las rutas deben quedar asignadas; una pantalla compartida puede estar en varios casos. El generador informa las rutas huérfanas.
- `roles/<rol>.flows.mjs`: diagramas de flujo. Nodos pendientes de dos tipos: `state` (estado no dibujado en el prototipo, ámbar) y `rule` (regla a confirmar con el dueño, violeta). Si la ruta de un nodo pendiente ya existe en el prototipo, el nodo pasa solo a pantalla enlazada.
- `anat.mjs`, `imgs.mjs`, `flowdraw.mjs`, `inpage.mjs`, `interact.mjs`: anatomía, imágenes webp, dibujo de flujos, serialización de estilos y mapa de interacciones.
- `registrar.mjs`: escribe en el registro durable un lienzo ya publicado. `indice.mjs`: genera el HTML del índice general desde el registro.
- `preview.mjs`: capturas locales de boards (`MAXH=2000 node preview.mjs <project> <outDir> <stem...>`).
- Registro durable: `../indice-lienzos.json` con `{indiceGeneral, lienzos: [{rol, caso, titulo, descripcion, slug, url, version, pantallas, archivos, bytes, pendientes, estado, fecha}]}`.

## Flujo completo (orden)

1. Levantar/servir el prototipo del rol (el generador lee `../prototipos/<rol>/index.html`; Chrome se lanza solo). No modificar el prototipo desde acá.
2. Generar:
   - un caso: `node gen.mjs --role alumno --usecase pagar-cuota --out build`
   - varios: `--usecase terminos,pagar-cuota`
   - todos + componentes: `node gen.mjs --role alumno --all-usecases --components --out build`
   Salida: `build/<rol>-<caso>/project/` (lo que se publica), `batches.json`, `manifest.json`, y `build/report.json`.
3. Publicar cada lienzo con `create_from_type` (tipo design-canvas), título "Agustina Bermejo — Alumno · <caso de uso>": el primer lote de `batches.json` crea el artifact (incluye `canvas.json`) y los siguientes se agregan con `publish_files` en modo patch (≤140 archivos y ≤11 MB por lote).
4. Registrar cada lienzo publicado: `node registrar.mjs --role alumno --out build --canvas alumno-pagar-cuota --slug <slug> --url <url> --version <version>`.
5. Generar el índice: `node indice.mjs` (escribe `build-indice/index.html`), publicarlo como página HTML normal; registrar su slug con `node registrar.mjs --indice --slug <slug> --url <url> --version <v>`. Republicar el índice cada vez que cambie el registro.
6. Los resúmenes enlazan al índice y a los casos vecinos con las URLs del registro: conviene correr una segunda pasada de `gen.mjs` (las capturas salen de caché, tarda segundos) y republicar el board `Main.dc.html` cuando ya hay URLs.

## Parámetros de gen.mjs

- `--role <rol>` (default alumno), `--usecase id[,id]`, `--all-usecases`, `--components`
- `--out <dir>`: salida (default `build-<rol>`). `--cache <dir>`: caché de capturas y anatomía compartida entre corridas (default `cache-<rol>`); se invalida con `--force` o cambiando `GEN_VERSION`.
- `--only <regex>`: limita a las pantallas cuyo `k` coincide (para pruebas).
- `--no-anat`: omite la anatomía. `--no-auto`: no autodescubre pantallas nuevas del prototipo.
- `--img data|file`: imágenes embebidas como data URI (default) o archivos `img/*.webp`.
- `--pool <n>`: capturas en paralelo (default 6). `--registry <file>`: registro a leer.

## Páginas de cada lienzo de caso

Resumen (propósito, actores, pantallas, reglas, pendientes, vecinos, enlace al índice) · Flujo · Pantallas (filas con escritorio claro/oscuro y móvil claro/oscuro ampliado ×2) · Anatomía (captura con overlay de medidas y tabla de componentes a la derecha; si la tabla no entra, sigue en boards contiguos) · Interacciones.

## Tope de archivos

Cada lienzo cuenta aproximadamente 7 archivos por pantalla (4 modos, interacciones, 2 de anatomía) más Main, el flujo y `canvas.json`. El tope de 512 archivos por lienzo ya no es problema porque cada caso es su propio lienzo; `manifest.json` informa el total y el generador avisa si alguno pasa de 512.

## Notas de publicación (verificadas)

- Siempre `--img file`: el tipo Design pide no usar data URIs; las imágenes van como `project/img/*.webp` y se publican como archivos normales.
- `publish_files` rechaza symlinks y rutas fuera de la carpeta de la sesión: copiar `build/<rol>-<caso>/project` al scratchpad y publicar por lotes de `batches.json` (`mode: "patch"`, un publish por vez, `base_version` encadenado). Rutas del artifact: `project/<archivo>`.
- Segunda pasada (enlaces a vecinos e índice): regenerar con `gen.mjs` (cache) y republicar solo `canvas.json` y `Main.dc.html` de cada lienzo (los demás archivos no cambian).
- El índice general es un artifact HTML (`indice.mjs`); su URL queda en `indiceGeneral` del registro y los Resumen la enlazan.
- Un lienzo de caso sin diagrama propio no existe más: todos los casos tienen flujo en `roles/<rol>.flows.mjs` (referenciado desde `flujo` del caso).
