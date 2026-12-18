# Resumen de la auditoría de consistencia visual y de componentes

Base: `origin/develop` @ 898067a60 (worktree `scratchpad/wt-audit-ui`). Detalle en `inventory.md`, `tables.md`, `buttons-and-actions.md`, `forms-filters-modals.md`, `components-catalog.md`. Scripts reproducibles en `audit-ui/tools/`.

## Hallazgos con números

- **Pantallas**: 175 entradas de ruta en 20 `routes.jsx` (4 son `Navigate` puros) = 171 pantallas, **139 archivos de página distintos** (no 166; varias rutas/roles comparten archivo).
- **Tablas**: el supuesto «31 tablas, cada una a su manera» está desactualizado. **63 archivos usan `DataTable`** (TanStack, 66 instancias); quedan **24 tablas artesanales** (23 con `ui/table` + 1 `<table>` crudo en `DocenteTomarAsistencia.jsx:419`). `ChangesTable` (19 archivos) no es una tabla de datos.
- **Botones**: 1091 `<Button` en 413 archivos; 24 `<button>` crudos en 17 archivos; 12 variantes y 10 tamaños definidos. `outline` 508, `primary` 241, `ghost` 142, `default` implícito 71.
- **Diálogos**: 80 archivos `*Dialog/*Modal/*Sheet`; 5 cascarones de confirmación/motivo; 2 `window.confirm` nativos.
- **Formularios**: 11 envoltorios de campo locales; `<label>` crudo 146 usos vs `<Label>` 137; `useForm` en solo 7 archivos; 43 `type="date"` sin componente compartido.
- **Formateo**: `formatMoney` definido dos veces con resultado distinto para `null` (`lib/utils.js:26` devuelve `''`, `lib/billing.js:141` devuelve `'-'`); `formatDate` en 2 sitios; 3 formatos de fecha (`dd/mm/yyyy` por split, `d MMM yyyy`, `dd/mm/yyyy` por `toLocaleDateString`).

## Las 10 inconsistencias más visibles

1. **Dos botones primarios**: `variant="primary"` (241, convención de `docs/context/frontend.md:33`) vs `default` implícito (71) con relleno y hover distintos (`ui/button.jsx`).
2. **24 tablas artesanales** con encabezados que pisan el estilo base de 5 maneras (`text-size-11/12/13/14`, `py-1/py-2`, `tracking-wider/widest`): `GraduationDebtCard.jsx:56`, `FinancieroTab.jsx:120`, `BillingModePanel.jsx:42`, `FeatureChangeDialog.jsx:31`, `EquivalenceComparisonTable.jsx:57`.
3. **`GradeGridTable` replica el modo `compact` de `DataTable`** con su propio `useReactTable` (`GradeGridTable.jsx:200`).
4. **Paginado en tres lugares**: `pageSize` interno de `DataTable` (6 de 63), `Paginador` externo (19 archivos de DataTable + 20 páginas), `slice` manual (`AlumnoPagoDetalle.jsx:185`).
5. **`<Skeleton rows={n}/>` (17 usos) pasa una prop que `Skeleton.jsx:5` no tiene**: el estado de carga queda como una caja sin alto definido (no verificado en navegador).
6. **`ConfirmActionDialog` vs `ModalMotivo`**: `AlertDialog` vs `Dialog`, props en inglés vs castellano, `confirmVariant='destructive'` vs `confirmarVariant='primary'`, `pending` vs `confirmando`, export default vs nombrado.
7. **Dos `formatMoney` y tres formatos de fecha** (ver arriba); cada `cell:` de cada tabla elige el suyo.
8. **Dos `Select`** (`ui/select` 31 archivos, `ui/native-select` 41) y dos `Card` (`components/Card.jsx` 270, `ui/card.jsx` solo DesignCatalog).
9. **Botón primario de pantalla sin lugar fijo**: `PageContainer action=` en 8 usos de 137; 27 páginas usan `StickyActionBar`; 15 `<h1>` y 152 `<h2>` a mano.
10. **Destructivo con tres apariencias**: `destructive` tintado (28), `ghost-destructive` (6), `outline`+`text-danger` a mano (6, p. ej. `TabMesasDeExamen.jsx:275`); más 24 `<button>` crudos, 4 chips seleccionables distintos (`ChoiceChip`, `KpiFilterChip`, `MonthPicker`, `InvoiceCoverageList`).

## Propuesta: 12 componentes núcleo a estandarizar primero (orden de prioridad)

| # | Componente | Variante canónica sugerida | Por qué primero |
|---|---|---|---|
| 1 | `Button` | `primary` para la acción principal, `outline` secundaria, `destructive` solo para destructivas; retirar o fusionar `default`; prohibir `<button>` crudo salvo chips | 1091 usos; mayor impacto visual |
| 2 | `DataTable` | La actual, + modo `plain` (mini-tabla sin orden/filtro) + paginado de servidor integrado + `meta.type: money|date` | absorbe las 24 artesanales |
| 3 | `formatMoney` / `formatDate` | Un solo módulo `lib/format`; `''` vs `'-'` unificado (propongo `'-'`); fecha `dd/mm/yyyy` | afecta todas las tablas |
| 4 | `PageContainer` | Con `action` obligatorio para el botón primario de la pantalla, 1248 px | 121 páginas |
| 5 | `ConfirmDialog` único | `ConfirmActionDialog` con `reason` opcional (absorbe `ModalMotivo`, `ModalAprobacion`, `TypedConfirmDialog`), props en inglés | 5 variantes → 1 |
| 6 | `FormField` | `label + control + hint + error` con ids/aria automáticos y `Label` de `ui/label` | reemplaza 11 locales y 146 `<label>` |
| 7 | `Skeleton` | `className` + prop `rows` real (o eliminar `rows`) | bug visible |
| 8 | `EmptyState` / `LoadErrorState` | Tal cual, usados siempre a través de `DataTable`/`QueryState` | ya adoptados (74/68 páginas) |
| 9 | `Select` | Un solo select (Radix `ui/select`) | 72 archivos entre dos |
| 10 | `FilterBar` | `Buscador` + selects + `ChoiceChip`/`KpiFilterChip` en un contenedor común | hoy cada pantalla arma el suyo |
| 11 | `StatusPill` | Tal cual; mapas de estado de dominio en un archivo por feature | 214 importadores, estable |
| 12 | `ResponsiveDialog` (Dialog en escritorio / Sheet en móvil) | Generalizar `ResponsiveFormDialog` y `SubjectDetailSheet` | 80 archivos de overlays |

## Qué no se pudo cubrir

- **Capturas de pantalla (`audit-ui/screens/`)**: no se hicieron. El worktree de `develop` no tiene `node_modules` y el de la carpeta principal no sirve (faltan dependencias que `develop` ya pide: `@rolldown/plugin-babel` impide arrancar `vite`); un `npm ci` con el equipo bajo carga alta (load average 74 a 256) y el tope de 120k tokens no lo justificaban. Receta: `npm ci` en `frontend/` del worktree, `VITE_ENABLE_MSW=true npx vite --port 5199`, abrir `/<rol>/inicio?role=<rol>` (roles en `src/mocks/mockRoles.js`).
- Sin ejecutar la UI: las columnas de orden/filtro/paginado de las 24 tablas artesanales salen de grep, no de uso real; la lista «rol por pantalla» sale del campo `roles` del router (no de `screenPermissions.json`); el conteo de `DataTable` por archivo es regex, no ejecución.
