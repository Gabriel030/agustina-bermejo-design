# Catálogo de componentes con uso real

Fuente: `origin/develop` @ 898067a60. Generado con `audit-ui/tools/catalog.py`: por cada `.jsx` de `src/components/**` cuenta los archivos no-test que lo importan por alias `@/components/...` (o `./Nombre` dentro de su carpeta). «Páginas» = cuántas de las 139 páginas de `inventory.md` lo importan **directamente** (las que lo usan vía un componente de dominio no suman). «Features» = cuántas de las 22 carpetas de `features/` lo importan.

Totales: 98 componentes `.jsx` no-test en `src/components` (55 en la raíz, 27 archivos no-test en `ui/` entre `.jsx` y `.js`). Los gráficos se importan por `@/components/charts` (índice), por eso sus filas internas muestran 1.

| Componente | Importadores (archivos) | Páginas | Features | LOC | Qué es |
|---|---|---|---|---|---|
| `components/ui/button.jsx` | 414 | 103 | 22 | 91 | Botón (12 variantes, 10 tamaños, `loading`, `asChild`) |
| `components/Card.jsx` | 270 | 118 | 19 | 16 | Superficie base |
| `components/StatusPill.jsx` | 214 | 70 | 21 | 45 | Estado con tono semántico |
| `components/Skeleton.jsx` | 199 | 86 | 21 | 8 | Carga (shimmer); solo acepta `className` |
| `components/EmptyState.jsx` | 175 | 74 | 20 | 15 | Vacío con ícono/título/acción |
| `components/PageContainer.jsx` | 137 | 121 | 20 | 34 | Envoltorio de pantalla + cabecera |
| `components/LoadErrorState.jsx` | 120 | 68 | 20 | 40 | Error de carga + reintentar + 404 |
| `components/ui/input.jsx` | 108 | 36 | 17 | 23 | Texto |
| `components/Notice.jsx` | 107 | 31 | 17 | 19 | Aviso en línea |
| `components/ui/dialog.jsx` | 65 | 7 | 14 | 154 | Diálogo |
| `components/ui/label.jsx` | 65 | 14 | 13 | 24 | Etiqueta |
| `components/table/DataTable.jsx` | 63 | 23 | 17 | 513 | Tabla TanStack con estados/orden/filtros/cards |
| `components/ui/tabs.jsx` | 47 | 36 | 15 | 86 | Pestañas |
| `components/ui/textarea.jsx` | 45 | 11 | 13 | 21 | Texto largo |
| `components/ui/native-select.jsx` | 40 | 11 | 14 | 58 | Select nativo |
| `components/ConfirmActionDialog.jsx` | 37 | 11 | 12 | 57 | Confirmación (AlertDialog) |
| `components/Paginador.jsx` | 32 | 20 | 14 | 30 | Paginación ← N de M → |
| `components/ui/select.jsx` | 31 | 10 | 9 | 183 | Select Radix |
| `components/Stepper.jsx` | 30 | 15 | 11 | 100 | Pasos de wizard |
| `components/charts/InfoTip.jsx` | 29 | 6 | 6 | 24 | Tooltip de ayuda (botón crudo) |
| `components/ui/table.jsx` | 28 | 5 | 9 | 145 | Primitivo de tabla |
| `components/StickyActionBar.jsx` | 27 | 13 | 12 | 190 | Barra de acciones pegada |
| `components/ui/sheet.jsx` | 27 | 2 | 9 | 137 | Panel lateral/inferior |
| `components/ui/tooltip.jsx` | 27 | 7 | 9 | 55 | Tooltip |
| `components/StatCard.jsx` | 26 | 11 | 13 | 17 | KPI |
| `components/ModalMotivo.jsx` | 24 | 15 | 8 | 79 | Pide motivo (Dialog), props en castellano |
| `components/ProgressBar.jsx` | 23 | 5 | 12 | 40 | Barra de avance |
| `components/ui/checkbox.jsx` | 21 | 5 | 9 | 31 | Casilla |
| `components/ChangesTable.jsx` | 19 | 3 | 9 | 37 | Grilla Hoy/Nuevo/Diferencia (no es tabla de datos) |
| `components/ChoiceChip.jsx` | 17 | 7 | 7 | 57 | Chip seleccionable |
| `components/ui/popover.jsx` | 16 | 3 | 8 | 90 | Popover |
| `components/Buscador.jsx` | 14 | 8 | 9 | 18 | Campo de búsqueda |
| `components/TabCount.jsx` | 13 | 13 | 7 | 18 | Contador de pestaña |
| `components/ui/radio-group.jsx` | 13 | 1 | 7 | 42 | Radio |
| `components/ui/switch.jsx` | 13 | 3 | 6 | 27 | Interruptor |
| `components/KpiFilterChip.jsx` | 11 | 6 | 7 | 67 | KPI clicable = filtro |
| `components/ui/dropdown-menu.jsx` | 11 | 2 | 7 | 258 | Menú de acciones |
| `components/PageTitle.jsx` | 10 | 6 | 6 | 10 | h1 por token |
| `components/Breadcrumb.jsx` | 9 | 8 | 5 | 75 | Migas |
| `components/AuthCardTitle.jsx` | 8 | 8 | 1 | 12 | Título de tarjeta pública |
| `components/KpiSegmentedGroup.jsx` | 8 | 6 | 6 | 25 | Grupo de KpiFilterChip |
| `components/charts/CartesianChart.jsx` | 6 | 0 | 0 | 209 | Base de gráficos |
| `components/director/UnavailableRequestState.jsx` | 6 | 6 | 4 | 33 | Estado de trámite no disponible |
| `components/ui/collapsible.jsx` | 6 | 0 | 5 | 32 | Colapsable |
| `components/DocumentField.jsx` | 5 | 1 | 3 | 40 | Campo de documento |
| `components/InstitutionBrand.jsx` | 5 | 0 | 0 | 47 | Marca (shell/layout) |
| `components/Stagger.jsx` | 5 | 2 | 3 | 21 | Entrada escalonada |
| `components/BackLink.jsx` | 4 | 1 | 2 | 14 | Volver |
| `components/BandejaTramites.jsx` | 4 | 4 | 3 | 184 | Bandeja de trámites |
| `components/CohortCode.jsx` | 4 | 2 | 3 | 37 | Código de cohorte |
| `components/PreceptorMultiSelect.jsx` | 4 | 1 | 1 | 239 | Selector múltiple de preceptores |
| `components/RepeaterMark.jsx` | 4 | 0 | 2 | 15 | Marca de recursante |
| `components/table/ColumnFilter.jsx` | 4 | 1 | 3 | 84 | Filtro Excel de columna |
| `components/ui/command.jsx` | 4 | 1 | 4 | 154 | Combobox |
| `components/ui/password-input.jsx` | 4 | 3 | 1 | 41 | Contraseña |
| `components/ui/toggle-group.jsx` | 4 | 1 | 3 | 80 | Segmentado |
| `components/OtherCohortMark.jsx` | 3 | 0 | 2 | 19 | Marca de otra cohorte |
| `components/RoleSwitcher.jsx` | 3 | 0 | 0 | 109 | Cambiar rol (shell/layout) |
| `components/SectionCode.jsx` | 3 | 0 | 2 | 11 | Código de comisión |
| `components/ThemeToggle.jsx` | 3 | 0 | 0 | 36 | Claro/oscuro (shell/layout) |
| `components/TopNavMenu.jsx` | 3 | 0 | 1 | 153 |  (shell/layout) |
| `components/director/ModalAprobacion.jsx` | 3 | 3 | 3 | 43 | Aprobar con nota (Dialog) |
| `components/offline/OfflineAwareButton.jsx` | 3 | 0 | 3 | 21 | Botón que requiere conexión |
| `components/offline/StaleStamp.jsx` | 3 | 1 | 3 | 29 | Sello de dato desactualizado |
| `components/ui/toggle.jsx` | 3 | 0 | 1 | 44 | Toggle |
| `components/ChangeSectionSheet.jsx` | 2 | 0 | 2 | 270 | Sheet de cambio de comisión |
| `components/ErrorBoundary.jsx` | 2 | 0 | 0 | 24 | Error boundary (shell/layout) |
| `components/ErrorFallback.jsx` | 2 | 0 | 0 | 57 | Fallback de error (shell/layout) |
| `components/HeroSlider.jsx` | 2 | 0 | 2 | 265 | Carrusel (shell/layout) |
| `components/PopoverMark.jsx` | 2 | 0 | 0 | 45 | Base de marcas |
| `components/ReceiptDropzone.jsx` | 2 | 0 | 1 | 79 | Zona de carga |
| `components/StablePageHeight.jsx` | 2 | 0 | 1 | 27 | Altura estable |
| `components/alumno/AnioGroupHeaderRow.jsx` | 2 | 0 | 2 | 12 | Fila de agrupación por año |
| `components/billing/BankTransferReceiptFields.jsx` | 2 | 0 | 2 | 102 | Campos de comprobante |
| `components/charts/ChartDataTable.jsx` | 2 | 0 | 0 | 45 | Tabla accesible de gráfico |
| `components/charts/ChartFrame.jsx` | 2 | 0 | 0 | 105 | Marco de gráfico |
| `components/MobileDrawerLevel.jsx` | 1 | 0 | 0 | 87 |  (shell/layout) |
| `components/MobileMenu.jsx` | 1 | 0 | 0 | 183 | Menú móvil (shell/layout) |
| `components/NavGroups.jsx` | 1 | 0 | 0 | 59 |  (shell/layout) |
| `components/RoleSync.jsx` | 1 | 0 | 0 | 26 | Sincroniza rol (shell/layout) |
| `components/SectionTargetPicker.jsx` | 1 | 0 | 0 | 77 |  |
| `components/Sidebar.jsx` | 1 | 0 | 0 | 89 | Nav lateral (histórico) (shell/layout) |
| `components/SkipToContent.jsx` | 1 | 0 | 0 | 11 | Salto a contenido (shell/layout) |
| `components/TopHeader.jsx` | 1 | 0 | 0 | 74 | Cabecera (shell/layout) |
| `components/TopNav.jsx` | 1 | 0 | 0 | 149 | Menú superior (shell/layout) |
| `components/TopNavGridPanel.jsx` | 1 | 0 | 0 | 96 |  (shell/layout) |
| `components/VersionLabel.jsx` | 1 | 0 | 0 | 16 | Versión (shell/layout) |
| `components/charts/ComposedTrendChart.jsx` | 1 | 0 | 0 | 6 |  |
| `components/charts/StackedAreaChart.jsx` | 1 | 0 | 0 | 6 |  |
| `components/charts/StackedBarChart.jsx` | 1 | 0 | 0 | 6 |  |
| `components/charts/TrendBarChart.jsx` | 1 | 0 | 0 | 6 |  |
| `components/charts/TrendLineChart.jsx` | 1 | 0 | 0 | 6 |  |
| `components/offline/RequiresConnection.jsx` | 1 | 0 | 1 | 16 | Envoltorio sin conexión |
| `components/ui/alert-dialog.jsx` | 1 | 0 | 0 | 133 | AlertDialog (solo vía ConfirmActionDialog) |
| `components/ui/badge.jsx` | 1 | 0 | 0 | 70 | Badge (sin uso real, solo DesignCatalog) |
| `components/ui/card.jsx` | 1 | 0 | 0 | 115 | Card shadcn (sin uso real, solo DesignCatalog) |
| `components/ui/toaster.jsx` | 1 | 0 | 0 | 138 | Toasts |
| `components/PublicTopBar.jsx` | 0 | 0 | 0 | 45 | Barra pública (vía PublicLayout) (shell/layout) |

## Hallazgos del catálogo

**Núcleo realmente transversal (>100 importadores)**: `ui/button` 414, `Card` 270, `StatusPill` 214, `Skeleton` 199, `EmptyState` 175, `PageContainer` 137, `LoadErrorState` 120, `ui/input` 108. Son los candidatos obvios a «biblioteca base».

**Sin uso de producción o casi**
- `ui/card` y `ui/badge`: solo los importa `pages/DesignCatalog.jsx` (`docs/context/components.md` ya los marca «sin uso»); `ui/card` coexiste con `components/Card.jsx` (270 importadores): **dos componentes `Card`**.
- `components/charts`: `TrendBarChart`, `StackedBarChart`, `TrendLineChart`, `StackedAreaChart`, `GoalLine`, `ChartFrame` y `ChartDataTable` no se importan por nombre desde `features/`, `pages/` ni `layouts/` (0 coincidencias con `grep -rlw`); `ComposedTrendChart` se usa en 1 archivo (`features/billing/dashboard/MetricPanel.jsx`). `InfoTip` se usa en 28 (fuera de gráficos).
- `ui/alert-dialog` (1), `ui/collapsible` (6, 0 páginas), `ui/toggle` (3), `ui/command` (4).
- `PublicTopBar` aparece con 0 importadores por alias porque `layouts/PublicLayout.jsx` lo importa por ruta relativa; igual `Sidebar`, `TopNav`, `MobileMenu`, `TopHeader`, `NavGroups`, `RoleSync`, `VersionLabel`, `SkipToContent` solo los usa el shell (`layouts/RoleShell.jsx`). `Sidebar` es «resto histórico» según `components.md`.

**Casi duplicados**
| Grupo | Miembros | Diferencia |
|---|---|---|
| Confirmación / motivo | `ConfirmActionDialog` (37) · `ModalMotivo` (24) · `ModalAprobacion` (3) · `ModalSolicitarModificacion` (1) · `TypedConfirmDialog` (2) | Ver `forms-filters-modals.md` §4 |
| Superficie | `components/Card.jsx` · `components/ui/card.jsx` | misma función, dos archivos |
| Chips seleccionables | `ChoiceChip` · `KpiFilterChip` · `KpiSegmentedGroup` · botones de `MonthPicker`/`InvoiceCoverageList` | todos `aria-pressed` |
| Selects | `ui/select` (31) · `ui/native-select` (41) | Radix vs nativo |
| Estados vacíos/carga | `EmptyState`, `LoadErrorState`, `Skeleton` (+ `Skeleton rows` inexistente) | |
| Tablas | `DataTable` · `ui/table` armado a mano (23) · `ChangesTable` · `ChartDataTable` | ver `tables.md` |
| Filtros Excel | `table/ColumnFilter` · `evaluation/AnioColumnFilter` · `evaluation/EstadoColumnFilter` | |
| Píldoras de estado de dominio | `EquivalenceStatusPill`, `PlanStatusPill`, `ClosureStatusPill`, `ExceptionStatusPill`, `WaveStatusPill`, `WaitlistVerdictPill`, `HolidayTypePill`, `EstadoSolicitudBadge`, `billing/discounts/StatusPills.jsx` | son mapeos sobre `StatusPill`: bien, pero cada feature define el suyo (9 archivos) |
| Envoltorio de campo | 11 `Field`/`FormField`/`TextField` locales | `forms-filters-modals.md` §3 |
| KPI | `StatCard` (26) · `KpiFilterChip` (11) · `billing/dashboard/KpiBlocks.jsx` · `workspace/StudentHomeKpis.jsx` | |
