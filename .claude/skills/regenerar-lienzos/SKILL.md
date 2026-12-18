---
name: regenerar-lienzos
description: Regenera los lienzos Claude Design de un rol desde los prototipos con generador-lienzos/gen.mjs y los publica/registra. Usar cuando cambió un prototipo, un caso de uso, un flujo o hay que republicar un lienzo.
---

# regenerar-lienzos

Detalle completo: `generador-lienzos/README.md`. Resumen operativo (desde la raíz del repo):

## Pasos

1. `npm install` si falta `node_modules`; Chrome instalado.
2. Elegir rol (`alumno|docente|preceptor|administrativo|director|subdirector`) y casos (ids en `generador-lienzos/roles/<rol>.usecases.mjs`).
3. Generar (la primera corrida captura todo: minutos; luego usa `cache-<rol>/`, ignorada por git):
   ```bash
   cd generador-lienzos
   node gen.mjs --role alumno --usecase pagar-cuota --out build-alumno --img file --pool 4
   # todos los casos + componentes del rol:
   node gen.mjs --role alumno --all-usecases --components --out build-alumno --img file
   ```
   Salida: `build-alumno/<rol>-<caso>/project/`, `batches.json`, `manifest.json`, `report.json` (revisar rutas huérfanas y casos >512 archivos).
4. Publicar cada lienzo: `create_from_type` (tipo design-canvas, título «Agustina Bermejo — <Rol> · <caso>») con el primer lote de `batches.json`; el resto con `publish_files` en `mode: "patch"`, un publish por vez encadenando `base_version`. Copiar antes `build-.../project` al scratchpad de la sesión (symlinks y rutas externas se rechazan). Si el lienzo ya existe (slug en `indice-lienzos.json`), republicar sobre ese slug.
5. Registrar: `node registrar.mjs --role alumno --out build-alumno --canvas alumno-pagar-cuota --slug <slug> --url <url> --version <v>`.
6. Índice: `node indice.mjs` → publicar `build-indice/index.html` como página HTML y `node registrar.mjs --indice --slug <slug> --url <url> --version <v>`.
7. Segunda pasada (enlaces a vecinos): repetir paso 3 (sale de caché en segundos) y republicar solo `canvas.json` y `Main.dc.html`.
8. Commit de `indice-lienzos.json` y de los `roles/*.mjs` tocados; PR contra `main`.

## Listo cuando

- `report.json` sin rutas huérfanas y sin lienzos >512 archivos.
- Cada lienzo publicado figura en `indice-lienzos.json` con slug, url y versión nuevos, y el índice general fue republicado.
- Prueba rápida del generador sin publicar: `node gen.mjs --role alumno --usecase pagar-cuota --out /tmp/gen-test --cache /tmp/gen-cache --img file` termina sin error y deja `manifest.json`.
