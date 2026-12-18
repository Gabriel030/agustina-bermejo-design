# Plantilla de encargo para implementar una pantalla

Texto estándar para pegarle a un agente que va a implementar una pantalla de la app a partir de un prototipo. Se completan los campos `{{...}}`. El ejemplo completo para Pagos del Alumno está al final.

Rutas base (se ajustan si cambian de lugar):
- DISEÑO = `<raíz de este repo>`
- ESPEC = `DISEÑO/especificacion`
- APP = repo `agustina-bermejo-app` (ramas: `develop`; PR siempre `--base develop`)

---

## Texto del encargo (pegar desde acá)

Vas a implementar la pantalla **{{NOMBRE}}** del rol **{{ROL}}** en la app, de modo que se vea como el prototipo aprobado. El dueño del producto rechazó antes pantallas que "no se parecen a lo que me mostraste": por eso hay un contrato visual medible que tenés que pasar. No alcanza con que compile y pasen los tests.

### 1. Qué leer, en este orden (antes de escribir código)

1. Anatomía de la pantalla (imagen con medidas y tabla de todos los elementos): `ESPEC/{{rol}}/anatomia/{{ruta}}.1280.anatomia.png` y `.md`, y la versión móvil `{{ruta}}.390.anatomia.png` y `.md`. Las capturas sin overlay están al lado (`.claro.png`, `.oscuro.png`).
2. Spec estructurada: `ESPEC/{{rol}}/{{ruta}}.spec.json`: `outline` (árbol de regiones y componentes), `screens["1280-light"].nodes` (cada nodo con medidas y tokens), `responsive` (qué cambia entre 1280 y 390), `states`, `offToken`.
3. Catálogo de componentes: `ESPEC/catalogo-componentes.md` (fuente: `componentes.json`). Es el mapa de cada patrón del prototipo al componente real de la app, con props, variantes, tamaños y medidas, y la lista de los que NO EXISTEN.
4. Tokens: `ESPEC/tokens-claro-oscuro.json`. Para saber qué token produce un valor: `node ESPEC/reverse-token.mjs "rgb(5, 87, 98)"` (también `--dark`, `--radius 8px`, `--space 12px`, `--font-size 13px`).
5. Reglas de consistencia: `DISEÑO/relevamiento/criterio-consistencia.md` (tablas, estados, acciones, botones, pills, encabezado, vacíos).
6. El prototipo vivo: `DISEÑO/prototipos/{{rol}}/index.html#{{ruta}}` (abrilo en el navegador; no lo modifiques).
7. Reglas del repo: `CLAUDE.md` de la app y los docs de `docs/context/` que correspondan (`frontend.md`, `components.md`, `testing.md`, `workflow.md`).

### 2. Qué componentes reales usar

Usá exclusivamente los componentes de la tabla. Están leídos del código de `origin/develop` (commit en `componentes.json`, campo `source.commit`).

{{TABLA: región del prototipo | componente real | archivo | props/variante a usar}}

Si una región figura como **NO EXISTE: hay que crearlo** en el catálogo, no la armes a mano en la pantalla: avisá en el reporte y proponé el componente nuevo en `frontend/src/components/` con una ficha (props, variantes, medidas leídas de la anatomía). Crealo solo si el encargo lo autoriza; si no, frená esa región y reportala.

### 3. Tokens

- Colores, bordes, radios y fuentes vienen de tokens: clases Tailwind del repo (`bg-surface`, `text-ink-soft`, `bg-tone-success-bg`, `rounded-card`, `rounded-control`, `text-size-13`) o variables CSS (`var(--accent)`, `var(--focus-ring)`). Prohibido: colores hex/rgb/oklch literales, radios literales, tamaños de fuente en px arbitrarios cuando existe `text-size-*`.
- Si la anatomía marca `⚠ ... sin token` es un desvío del prototipo: NO copies el valor; usá el token más cercano o el componente real y reportá el desvío (sección 6).
- Los modos claro y oscuro salen de los mismos tokens: no escribas estilos por modo salvo que el componente real ya lo haga.

### 4. Medidas

Las medidas de la anatomía son las del prototipo, en px CSS a 1280 y 390. Donde el componente real impone otra medida (por ejemplo `Button` por defecto mide 32px, el prototipo usa 36px), el catálogo lo lista en "Desvíos del prototipo respecto del componente real". Regla: elegí la variante/tamaño del componente real que más se acerque (el catálogo indica cuál); no sobrescribas con `className` alto, padding o radio para forzar el valor del prototipo si el componente lo cambia. Si querés hacerlo, es un desvío para decidir, no una decisión tuya.

### 5. Cómo correr el contrato visual

Con la app y el backend demo levantados por el dueño del proyecto (no levantes Docker ni backend por tu cuenta si no está pedido):

```
cd ESPEC/visual-contract
APP_PASSWORD=<ver docs/context/test-users.md> node visual-diff.mjs \
  --ref-proto {{rol}} --ref-hash {{ruta}} \
  --app-url http://localhost:5173/{{ruta-app}} --user {{usuario-demo}} \
  --mask "{{selectores de datos dinamicos}}" --name {{rol}}-{{ruta}}
```

El informe queda en `ESPEC/visual-contract/resultados/{{rol}}-{{ruta}}/informe.md` con las imágenes lado a lado. Corrélo por cada estado de la pantalla que el prototipo define (lista en `spec.json > states` y en el panel "Estados de demo"): una corrida por estado, cambiando `--ref-hash` y la URL/datos de la app.

### 6. Criterio de aceptación

La pantalla se da por terminada cuando `visual-diff.mjs` termina con código 0 en las 4 capturas (1280/390 × claro/oscuro) según `ESPEC/visual-contract/README.md`: 0 componentes faltantes, misma cantidad por tipo, mismo orden, 0 desvíos bloqueantes (alto > 4px, radio ≥ 2px, fondo distinto, fuente > 1px), desvíos mayores ≤ 5% de los pares, píxeles distintos ≤ 6% con el texto enmascarado y alto de página dentro del 15%. Además: tests de la pantalla, CI local completo (lo mismo que corre el CI), `npm run lint`, y las reglas del repo (identificadores en inglés, cero comentarios, textos de UI en castellano).

Si no podés correr el contrato (no hay app levantada, falta login), NO lo des por pasado: decilo en el reporte como "no verificado" y entregá igualmente la captura de tu pantalla.

### 7. Qué NO inventar

- No inventes pantallas, secciones, textos, botones, columnas, filtros ni estados que no estén en el prototipo. Si el prototipo y el backend no coinciden (por ejemplo un dato que la API no devuelve), reportalo; no rellenes con datos falsos ni quites el elemento en silencio.
- No inventes componentes, variantes ni props que no existan: leé el archivo del componente. Si falta algo, es un desvío.
- No cambies componentes compartidos (`components/`, `components/ui/`) para que la pantalla se parezca más sin pedirlo: afectan a toda la app.
- No modifiques los prototipos, la carpeta `ESPEC` ni los lienzos publicados.
- No cambies copy: el texto de etiquetas, títulos, avisos y vacíos es el del prototipo (ya está en castellano rioplatense).
- No agregues comentarios ni JSDoc.

### 8. Cómo reportar desvíos con evidencia

Reportá cada diferencia entre lo que pide el prototipo y lo que entregás, una por una, con este formato:

```
Desvío N: <qué difiere, en una línea>
Dónde: <componente real y archivo:línea de tu código>
Prototipo: <valor medido> (anatomía nº X / spec nodo i)
Implementado: <valor medido> (informe.md, sección, fila)
Causa: <el componente real impone X (archivo:línea del componente) | no existe el componente | el dato no llega de la API>
Opciones: <a) cambiar el prototipo, b) extender el componente, c) aceptar>
Imagen: <recorte de resultados/.../<captura>-sbs.png>
```

### 9. Reporte final

1. Resultado del contrato por captura (PASA/NO PASA, con los números del `informe.md`).
2. Lista de desvíos (formato de la sección 8).
3. Componentes usados (con archivo) y componentes nuevos propuestos.
4. Qué no pudiste verificar y por qué.
5. Rama, commits y PR (siempre contra `develop`; aprobación explícita del dueño antes de cada commit y push; el merge lo hace el usuario).

---

## Ejemplo completo: Pagos del Alumno

Variables: `{{NOMBRE}}` = Pagos; `{{ROL}}` = Alumno; `{{rol}}` = alumno; `{{ruta}}` = `pagos` (estados: `pagos-deuda`, `pagos-sin-deuda`, `pagos-anio`, `bloqueado-deuda`, `cuota-1`, `cuota-matricula`, `pago-tarjeta-1`, `pago-transferencia-1`, `notas-credito`); `{{ruta-app}}` = `alumno/pagos`; `{{usuario-demo}}` = `alumno.demo`.

Aviso previo (leído del código, no resuelto): la pantalla real `frontend/src/features/billing/pages/AlumnoPagos.jsx` hoy lista **inscripciones** (columnas Nombre, Tipo, Estado de inscripción, Inscripto desde, Estado de cuenta) dentro de pestañas Cuotas / Mis descuentos, y entra al detalle de cada inscripción. El prototipo `#pagos` lista **cuotas** (Concepto, Vencimiento, Importe, Estado, Ver detalle) de la matrícula con un segmentado Todas/Pendientes/Vencidas/Pagadas y un botón "Mis notas de crédito". Los hooks de datos existentes que podrían alimentar cuotas son `useFacturasDeMatricula`, `useFacturasDeCurso` y `useMyOpenInvoices` (`frontend/src/hooks/useBilling.js`); no está verificado que devuelvan los campos del prototipo (concepto, vencimiento, importe, estado, pagada el). Antes de programar, confirmá con el dueño si Pagos pasa a ser la lista de cuotas (prototipo) o conserva el listado por inscripción (app actual). Esa decisión no es tuya.

### Texto del encargo con los campos completos

Vas a implementar la pantalla **Pagos** del rol **Alumno** en la app, de modo que se vea como el prototipo aprobado (`#pagos`). [Resto igual a la plantilla.] Específicos:

**1. Qué leer**
- `ESPEC/alumno/anatomia/pagos.1280.anatomia.png` / `.md` y `pagos.390.anatomia.png` / `.md`.
- `ESPEC/alumno/pagos.spec.json` (y los de los estados: `pagos-deuda`, `pagos-sin-deuda`, `pagos-anio`, `bloqueado-deuda`, `cuota-1`, `cuota-matricula`, `pago-tarjeta-1`, `pago-transferencia-1`, `notas-credito`).
- `ESPEC/catalogo-componentes.md`, `ESPEC/tokens-claro-oscuro.json`, `DISEÑO/relevamiento/criterio-consistencia.md` secciones 1 (tablas), 2 (segmentado vs pestañas), 3 (acciones por fila), 4 (botones), 5 (pills), 6 (encabezado), 7 (vacíos y avisos).

**2. Componentes reales (de la anatomía de `pagos` a 1280)**

| región del prototipo | componente real | archivo | uso |
|---|---|---|---|
| Barra superior (`.topnav`) | TopNav (lo monta `AlumnoLayout` → `RoleShell`) | `frontend/src/components/TopNav.jsx` | no se toca; la pantalla vive dentro del shell |
| Encabezado (`.ph`: título, descripción) | PageContainer + PageTitle | `frontend/src/components/PageContainer.jsx` | `<PageContainer title="Pagos" description={...}>` |
| Pestañas Cuotas / Mis descuentos (`.tabs`) | Tabs, TabsList variant="line", TabsTrigger | `frontend/src/components/ui/tabs.jsx` | ya usado en `AlumnoPagos.jsx` |
| Segmentado Todas / Pendientes / Vencidas / Pagadas con contador (`.seg`) | KpiSegmentedGroup + KpiFilterChip variant="segmented" | `frontend/src/components/KpiSegmentedGroup.jsx`, `KpiFilterChip.jsx` | desvío conocido: chips de 44px y contador numérico sin píldora; prototipo 30px con píldora |
| Barra de herramientas (`.toolbar`, `.search`) | TableToolbar | `frontend/src/components/table/TableToolbar.jsx` | buscador con lupa; botón "Mis notas de crédito" como hijo (Button variant="outline") |
| Botón "Mis notas de crédito" (`a.btn`) | Button asChild + Link | `frontend/src/components/ui/button.jsx` | `variant="outline" size="lg"` es el más cercano a 36px |
| Tabla con filtros en el encabezado (`table`, `.thf`) | DataTable | `frontend/src/components/table/DataTable.jsx` | columnas con `meta.filterType`; sort por columna; onRowClick para la fila |
| Estado de la cuota (`.pill.success/.warning/.danger/.neutral`) | StatusPill | `frontend/src/components/StatusPill.jsx` | `tone` según estado; desvío: alto natural ~26px vs 24px |
| Pie `Mostrando 1–11 de 11` (`.pager`) | NO EXISTE: hay que crearlo | n/a | hoy hay `Paginador` ("Página X de Y"); reportá, no inventes |
| Tarjeta contenedora (`.card.tcard`) | Card | `frontend/src/components/Card.jsx` | `className="overflow-hidden p-0"` (patrón de `AlumnoPagos.jsx`) |
| Aviso de deuda / revisión en estados (`.notice`) | Notice | `frontend/src/components/Notice.jsx` | desvío conocido: sin borde ni ícono |
| Vacío / error / carga (`carreras-*`, `.empty`, `.sk`) | EmptyState, LoadErrorState, Skeleton | `frontend/src/components/EmptyState.jsx`, `LoadErrorState.jsx`, `Skeleton.jsx` | desvío: EmptyState usa emoji, no tile con ícono lucide |
| Panel "Estados de demo" (`.demo`) | no se implementa | n/a | solo del prototipo |

**3. Tokens**: fondo de fila al pasar el mouse en tabla: la app real usa `bg-accent-soft` (`ui/table.jsx` TableRow) y el prototipo `--row-hover`; no lo sobrescribas, declaralo. Colores de pill: `bg-tone-{tone}-bg text-tone-{tone}-fg`. Texto secundario `text-ink-soft`/`text-ink-faint`. Radios `rounded-card` (12) para tarjeta y `rounded-control` (8) para controles.

**4. Medidas clave a 1280 (de `pagos.1280.anatomia.md`)**: contenedor 1216px dentro de `max-w-[1248px]`; encabezado h1 28px Sora bold; pestañas `min-h-11`; encabezado de tabla 40px; fila de tabla 48px en el prototipo (en la app la fila mide contenido + 16px, el token `--row-h` no se usa: desvío a declarar); píldora 24px alto en el prototipo.

**5. Contrato**

```
cd ESPEC/visual-contract
APP_PASSWORD=<ver docs/context/test-users.md> node visual-diff.mjs \
  --ref-proto alumno --ref-hash pagos \
  --app-url http://localhost:5173/alumno/pagos --user alumno.demo \
  --name alumno-pagos
```

y repetir con `--ref-hash pagos-deuda`, `pagos-sin-deuda`, `pagos-anio` (la app debe llegar a cada estado con los datos demo correspondientes; si el backend demo no puede producir un estado, anotalo como "no verificado").

**6. Aceptación**: la del contrato (código de salida 0 en 4 capturas) + `npm run lint` + tests de `AlumnoPagos*` + CI local.

**7. No inventar**: no agregues filtros de columna que el prototipo no tiene; no cambies "Mis notas de crédito" por otro texto; no muestres paginación si el prototipo no la muestra para esa cantidad de filas; no cambies la ruta `/alumno/pagos`; no toques `Button`, `Notice`, `EmptyState` ni `ui/table.jsx`.

**8. Desvíos que ya se saben (llevalos al reporte con medidas reales de tu informe)**: (a) segmentado: chips 44px y contador sin píldora; (b) pie "Mostrando X–Y de N" sin componente; (c) hover de fila `accent-soft` vs `--row-hover`; (d) fila de 48px del prototipo vs alto por contenido de la app; (e) Notice sin borde ni ícono; (f) pill de 24px vs ~26px; (g) Button 36px del prototipo vs `size="lg"` 36px pero 14px/500 vs 13px/600; (h) punto de quiebre móvil 768px del prototipo vs 1024px de la app.
