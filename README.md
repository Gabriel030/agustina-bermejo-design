# agustina-bermejo-design

Diseño de [agustina-bermejo-app](https://github.com/Gabriel030/agustina-bermejo-app): prototipos HTML por rol, capa de especificación, contrato visual, lienzos de Claude Design y relevamiento. Dirección vigente: **B** (tokens de `frontend/src/theme/tokens.css` de `origin/develop` del app).

## Mapa de carpetas

| Carpeta | Para qué sirve | ¿Fuente de verdad? |
|---|---|---|
| `prototipos/<rol>/index.html` | Prototipo HTML navegable por rol (alumno, docente, preceptor, administrativo, director, subdirector). `capturas/` son imágenes de apoyo. | **Sí**: referencia visual de cada pantalla |
| `especificacion/` | Capa de especificación: `tokens-claro-oscuro.json`, `componentes.json` + `catalogo-componentes.md`, `<rol>/<ruta>.spec.json` y `<rol>/anatomia/*.{md,json}`, `desvios-tokens.*`, `plantilla-encargo-implementacion.md` | **Sí** (tokens, catálogo y anatomía); los `.spec.json` son derivados pero versionados |
| `mockups/` | Mockups de pantallas sin implementar o en obra (índice en su README) | Referencia hasta que la pantalla pase al prototipo del rol |
| `especificacion/visual-contract/` | `visual-diff.mjs`: compara pantalla implementada vs prototipo (ver su README) | Herramienta; `resultados/` NO se versiona |
| `relevamiento/` | Inventario de pantallas, reglas de negocio por rol (`reglas-y-condicionales.md`), estándares y criterio de consistencia, faltantes | **Sí** (reglas y criterios) |
| `generador-lienzos/` | Generador de lienzos Claude Design desde los prototipos (`gen.mjs`, `roles/<rol>.*.mjs`); ver su README | Herramienta + definiciones de casos de uso/flujos (fuente) |
| `indice-lienzos.json` | Registro durable de lienzos publicados (slug, URL, versión) | **Sí** |
| `seguimiento/` | Tablero de alineación UI (`progreso.mjs`, matrices, decisiones) | Derivado de GitHub + decisiones manuales |
| `audit-ui/` | Auditoría histórica del frontend (catálogos, tablas, botones) | Histórico |
| `tokens/` | `tokens-to-penpot.py` (tokens → Penpot) | Herramienta |
| `penpot/` | docker-compose local de Penpot (solo biblioteca de componentes) | Config |
| `docs/` | Reglas de mantenimiento | — |
| `.claude/skills/` | Skills de mantenimiento (ver abajo) | — |

Fuente de verdad, en orden: **tokens** (`origin/develop` del app → `especificacion/tokens-claro-oscuro.json`), **especificación por rol**, **prototipos**, **relevamiento**. Si prototipo y app discrepan, se decide caso por caso (desvío declarado, ver `especificacion/visual-contract/README.md`).

## Requisitos

Node ≥ 20, Google Chrome (o `CHROME_PATH`), `gh`, Python 3 (solo `tokens/`). Una vez: `npm install` (playwright-core).

## Qué no se versiona y cómo regenerarlo

Repo liviano a propósito (~145 MB de texto, sin archivos >1 MB salvo prototipos). Ignorado en `.gitignore`:

| Ignorado | Tamaño original | Cómo regenerarlo |
|---|---|---|
| `generador-lienzos/build-*`, `cache-*` | ~1,7 GB | `node gen.mjs --role <rol> ...` (skill `regenerar-lienzos`); la caché se rearma sola |
| `especificacion/**/*.png` (anatomía claro/oscuro/overlay) | ~925 MB | `node especificacion/anatomia.mjs --role <rol> --all` |
| `especificacion/visual-contract/resultados/` | ~322 MB | `node especificacion/visual-contract/visual-diff.mjs ...` (por pantalla, bajo demanda) |
| `evidencia/` (capturas intermedias app vs prototipo, 53 MB) | 53 MB | se recaptura con `visual-diff.mjs`; **no hay script que reproduzca el set exacto**, quedó en la carpeta local original |
| `*.log`, `*.bak-*`, `comprobante.pdf`, `node_modules/`, `.cache/` | — | — |
| `penpot/.env`, `penpot/credenciales-locales.txt` | secretos locales | crear `penpot/.env` con `PENPOT_VERSION` y `PENPOT_SECRET_KEY` (ver `docker-compose.yaml`) |

Git LFS no está disponible en la máquina de origen, así que nada pesado se versiona.

## Regenerar

- **Tokens**: skill `sincronizar-tokens` (`node especificacion/extract-tokens.mjs` sobre `origin/develop`).
- **Spec + anatomía de un rol**: `node especificacion/generate-spec.mjs --role <rol> --all` y `node especificacion/anatomia.mjs --role <rol> --all` (`rutas.json` define las rutas por rol); luego `node especificacion/build-catalog.mjs` si cambió `componentes.json`.
- **Lienzos**: skill `regenerar-lienzos`.
- **Contrato visual**: `node especificacion/visual-contract/visual-diff.mjs --ref-proto <rol> --ref-hash <ruta> --app-url <url> ...` (README de la carpeta).
- **Validación del repo**: `npm run validar` (JSON parsean, ningún archivo >50 MB).

## Skills de mantenimiento (`.claude/skills/`)

- `actualizar-diseno-tras-cambio-de-pantalla`: cambió una pantalla en el app → actualizar prototipo, spec, catálogo, contrato y relevamiento; abrir PR aquí.
- `sincronizar-tokens`: traer tokens desde `origin/develop`.
- `regenerar-lienzos`: ejecutar el generador por rol y publicar.

Ver `CLAUDE.md` (índice para sesiones) y `docs/mantenimiento.md` (reglas).
