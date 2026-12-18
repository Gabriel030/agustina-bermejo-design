# CLAUDE.md — agustina-bermejo-design

Repo de diseño de `Gabriel030/agustina-bermejo-app`. Mapa completo en `README.md`. Dirección de diseño vigente: **B** (tokens de `origin/develop` del app; nunca del checkout local del app, suele estar en una rama vieja).

## Qué leer según la tarea

| Tarea | Leer |
|---|---|
| Implementar/alinear una pantalla del app | `especificacion/plantilla-encargo-implementacion.md`, `especificacion/<rol>/anatomia/<ruta>.1280.anatomia.md`, `<ruta>.spec.json`, `especificacion/catalogo-componentes.md`, `relevamiento/criterio-consistencia.md`, prototipo `prototipos/<rol>/index.html#<ruta>` |
| Cambió una pantalla en el app | skill `actualizar-diseno-tras-cambio-de-pantalla` |
| Tokens / colores / radios | skill `sincronizar-tokens`; `especificacion/tokens-claro-oscuro.json` |
| Lienzos Claude Design | skill `regenerar-lienzos`; `generador-lienzos/README.md`; `indice-lienzos.json` |
| Verificar que lo implementado coincide | `especificacion/visual-contract/README.md` |
| Reglas de negocio por rol | `relevamiento/reglas-y-condicionales.md`, `relevamiento/<rol>.md` |
| Mantenimiento de este repo | `docs/mantenimiento.md` |

## Reglas

- Trabajar con rama + PR contra `main`; no push directo a `main`.
- No modificar un prototipo sin actualizar spec/anatomía/catálogo (ver skill). No usar el MCP de Penpot (solo biblioteca; no es fuente).
- Prohibido versionar: PNG de anatomía, `build-*`, `cache-*`, `resultados/`, logs, secretos, datos reales de alumnos (los datos del prototipo son ficticios: `@mail.com`, `*.demo`).
- Antes de abrir PR: `npm run validar`.
- Primera vez en una máquina: `npm install`.
