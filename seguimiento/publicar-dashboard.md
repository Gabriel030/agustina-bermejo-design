# Publicar el dashboard de seguimiento

El dashboard es un artifact privado (no se comparte). Slug: `2d2c5e51-631a-4c0d-acc0-bb256e1cef15`. URL: https://claude.ai/artifact/6aY3UWdUaSgg7pXpRiqHXz

## Refrescar los datos

1. En la carpeta de diseño: `node seguimiento/progreso.mjs` (usa `gh`, sin dependencias). Reescribe `progreso.md`, `progreso.json`, `matriz-pantallas.csv/json`, `historial.jsonl` y `dashboard.html`. Con `--dry` no escribe nada.
2. Cuando se decide una D-Tnn, editar a mano `estado` en `decisiones.json`; cuando se resuelve un desvío de componente, editar `componentes-brecha.json`.
3. Pedirle a Claude: "republicá seguimiento/dashboard.html en el artifact 2d2c5e51-631a-4c0d-acc0-bb256e1cef15" (usa `get_artifact` para la versión vigente y `publish_version` con `base_version`).

## Notas

- `publish_files` rechaza rutas fuera de las carpetas permitidas de la sesión; si se agrega la carpeta con `/add-dir`, se puede publicar `dashboard.html` como `index.html` sin pegar el contenido.
- La página es un solo HTML con los datos embebidos en `<script id="d">`; no hace pedidos externos. Se regenera desde `dashboard.template.html` (marcador `__DATOS__`).
- Mantenerlo privado: no usar compartir ni publicar en la web.
