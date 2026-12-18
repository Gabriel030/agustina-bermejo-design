# Tablas del frontend

Fuente: `origin/develop` @ 898067a60, `frontend/src`. Conteos con grep sobre `*.jsx` sin tests.

## 0. Cuántas «tablas» hay realmente

| Medida | Comando | Resultado |
|---|---|---|
| Archivos que importan el primitivo `components/ui/table` | `grep -rlE "components/ui/table'" src --include=*.jsx` (sin tests) | **28** (esto es lo más cercano a las «31 tablas» del pedido) |
| Archivos que usan `<DataTable>` compartido (TanStack v8) | `grep -rl "components/table/DataTable'"` | **63 archivos / 66 instancias `<DataTable`** |
| Tabla con `<table>` crudo fuera del primitivo | `grep -rn "<table" src --include=*.jsx` | **1** (`features/attendance/pages/DocenteTomarAsistencia.jsx:419`) |
| Usos de `<ChangesTable>` | `grep -rl "components/ChangesTable'"` | 19 archivos; **no es una tabla de datos**: es una grilla CSS de 4 columnas Hoy/Nuevo/Diferencia (`components/ChangesTable.jsx:6-15`, convención «pantallas de cambio») |

Conclusión: el supuesto «31 tablas armadas cada una a su manera» está desactualizado. Hoy hay **un patrón mayoritario** (`DataTable`, 63 archivos) y un grupo residual de **24 tablas artesanales** (23 con `ui/table` + 1 `<table>` crudo). Los otros 5 importadores de `ui/table` son: el propio `DataTable` (`components/table/DataTable.jsx`), `charts/ChartDataTable.jsx:?` (tabla accesible de gráficos), `help/components/HelpMarkdown.jsx`, `identity/legal/legalContent.jsx` (renderizadores de markdown/legal) y `pages/DesignCatalog.jsx`.

## 1. Patrón compartido: `DataTable` (`components/table/DataTable.jsx`, 512 líneas)

- Motor: `useReactTable` con `getSortedRowModel`, `getFilteredRowModel`, `getFacetedRowModel`, `getExpandedRowModel` y, solo si se pasa `pageSize`, `getPaginationRowModel` (`DataTable.jsx:325-345`).
- Paginado: `pageSize` opcional → `Paginador` (`DataTable.jsx:377-381`); sin `pageSize` no pagina. Los listados con paginación de servidor dibujan su propio `Paginador` fuera del `DataTable`.
- Orden: botón por encabezado con `SortIcon` (ChevronUp/Down/ChevronsUpDown); `enableSorting:false` por columna. El botón de orden es un `<button>` crudo (`DataTable.jsx:119`, ver `buttons-and-actions.md`).
- Filtros: estilo Excel por columna con `meta.filterable` (`ColumnFilter`); no se dibuja con una sola opción.
- Carga: `isLoading` → 4 `Skeleton h-12` (`DataTable.jsx:349-353`). Error: `isError` + `onRetry` → `EmptyState` con «Reintentar» (`:358-368`). Vacío: prop `emptyState` o `EmptyState title="Sin resultados"` (`:371-373`); sin filas tras filtrar: «Ningún resultado con estos filtros» + «Limpiar filtros» (`:386-398`).
- Móvil: `mobileLayout='cards'` por defecto (bajo 768 px; tarjetas con `rounded-control border border-border bg-surface p-4`, `:227`); `table` lo deja como tabla. Modo `compact` (columna sticky, `h-[46px]`).
- Encabezado/fila: delega en `TableHead`/`TableRow` de `ui/table` (`h-10 px-2 text-left font-bold tracking-wide text-ink-faint uppercase`, fila `border-b hover:bg-accent-soft`; `ui/table.jsx:48,85,100`), `meta.align==='right'` → `text-right` (`:108`).
- Montos y fechas: **no formatea**; cada `cell` de cada consumidor llama a su función (ver sección 4).

### Consumidores de `DataTable` (63 archivos)

Columnas: nº de `<DataTable`, `pageSize`, filtros Excel (`meta.filterable`), `isLoading` pasado, `emptyState` propio, `isError` pasado, interacción de fila, nº de columnas con `align:'right'`, formateadores de fecha usados en el archivo. Generado por `audit-ui/tools/gen_tables.py` (regex sobre el archivo, no ejecución).

Totales: `pageSize` en 6 de 63 (5 con una constante `PAGE_SIZE` y 1 `SUBJECTS_PAGE_SIZE`); `Paginador` externo en 19; filtros Excel en 23; `isLoading` en 42; `isError` en 37; `emptyState` propio en 62; `onRowClick` en 17; `renderExpanded` en 9; `caption` en 7; `mobileLayout` explícito en 3 (`cards` 2, `table` 1).

| Archivo:línea | #DT | pageSize | Filtro Excel | isLoading | emptyState | isError | Fila | Cols `right` | Fechas |
|---|---|---|---|---|---|---|---|---|---|
| `academic-structure/components/CoverageTargetsTable.jsx:132` | 1 | - | - | sí | sí | - |  | - | - |
| `academic-structure/components/PreceptorReplacementsPanel.jsx:201` | 1 | - | - | - | sí | - |  | - | - |
| `academic-structure/components/plan-versions/PlanVersionsTable.jsx:83` | 1 | - | - | - | sí | - |  | - | - |
| `academic-structure/pages/AdministrativoSubjects.jsx:142` | 1 | SUBJECTS_PAGE_SIZE | sí | sí | sí | - | click | 1 | - |
| `academic-structure/pages/DirectorOfertaCicloDetalle.jsx:293` | 1 | - | sí | sí | sí | sí |  | 1 | formatearFecha |
| `academic-structure/pages/DirectorOfertaPorAprobar.jsx:80` | 1 | - | sí | sí | sí | sí | click | 1 | formatearFecha |
| `academic-structure/pages/PreceptorPeriodos.jsx:129` | 1 | - | sí | sí | sí | sí |  | 1 | - |
| `announcements/components/RosterSegmento.jsx:92` | 1 | - + Paginador servidor | - | - | sí | - |  | - | - |
| `announcements/components/TablaAvisos.jsx:85` | 1 | - | - | sí | sí | sí |  expandible | - | - |
| `announcements/pages/StaffAnnouncementReaders.jsx:133` | 1 | PAGE_SIZE | - | - | sí | - |  | - | formatearFechaHora |
| `announcements/pages/StaffSectionAnnouncements.jsx:127` | 1 | - | - | - | sí | - | click | - | - |
| `attendance/components/FaltasDeMateria.jsx:124` | 1 | - | - | - | sí | - |  | - | - |
| `attendance/components/MisPedidosDeAsistencia.jsx:144` | 1 | PAGE_SIZE | sí | sí | sí | sí |  expandible | - | formatDate |
| `attendance/components/TabAlumnos.jsx:207` | 1 | - | - | - | sí | - |  | - | - |
| `attendance/pages/AttendanceRiskListPage.jsx:222` | 1 | - + Paginador servidor | - | sí | sí | sí |  | - | - |
| `audit/pages/AuditLogPage.jsx:151` | 1 | - + Paginador servidor | - | - | sí | - | click | - | formatDate |
| `backups/components/BackupTiersTable.jsx:76` | 1 | - | - | - | sí | - |  | 2 | - |
| `billing/authorization/AuthorizationInboxPage.jsx:158` | 1 | - + Paginador servidor | - | sí | sí | sí | click | - | - |
| `billing/credit-notes/MyCreditNotesPage.jsx:61` | 1 | - | - | sí | sí | sí |  | 1 | formatDate |
| `billing/credit-notes/StudentCreditNotesSection.jsx:129` | 1 | - | sí | sí | sí | sí |  expandible | 1 | formatDate |
| `billing/discounts/DefinitionsSection.jsx:69` | 1 | - | - | sí | sí | sí | click | - | - |
| `billing/discounts/GrantedDiscountsTab.jsx:108` | 1 | - + Paginador servidor | - | sí | sí | sí |  | 1 | - |
| `billing/discounts/LostBenefitsSection.jsx:99` | 1 | - + Paginador servidor | - | sí | sí | sí |  | 2 | - |
| `billing/discounts/StudentDiscountsSection.jsx:39` | 1 | - | - | sí | sí | sí |  expandible | - | - |
| `billing/monthly-run/MonthlyRunHistoryTable.jsx:56` | 1 | - | sí | sí | sí | sí | click | 2 | formatDateTime, formatPeriod |
| `billing/monthly-run/MonthlyRunItemsTable.jsx:143` | 1 | - | sí | sí | sí | sí |  expandible | 1 | formatDateTime |
| `billing/payment-methods/PaymentMethodsAuditTab.jsx:57` | 1 | PAGE_SIZE | sí | sí | sí | sí |  | - | formatDateTime |
| `billing/payment-reversals/StudentPaymentsCard.jsx:119` | 1 | - | sí | sí | sí | sí |  | 2 | formatDate |
| `billing/refunds/RefundsSection.jsx:107` | 1 | - | sí | sí | sí | sí |  expandible | 1 | formatDate |
| `billing/reminders/ContactListTab.jsx:201` | 1 | - + Paginador servidor | sí | sí | sí | sí |  | 2 | formatDate |
| `billing/reminders/ExceptionsTable.jsx:94` | 1 | - | sí | - | sí | - |  | 1 | formatDate |
| `billing/reminders/SimulatedMailsPage.jsx:146` | 1 | - + Paginador servidor | sí | sí | sí | sí |  | - | formatDate |
| `billing/reminders/VersionHistory.jsx:48` | 1 | - | sí | sí | sí | sí |  | - | formatDate |
| `billing/runs/NightlyRunsTab.jsx:183` | 1 | - | sí | - | sí | - |  expandible | - | formatDate |
| `billing/runs/StepItemsTable.jsx:51` | 1 | - | sí | sí | sí | sí |  | - | - |
| `broadcasts/pages/BroadcastDetailPage.jsx:122` | 1 | - + Paginador servidor | - | sí | sí | sí |  | - | formatDateTime |
| `broadcasts/pages/BroadcastListPage.jsx:86` | 1 | - + Paginador servidor | - | sí | sí | sí | click | - | formatDateTime |
| `crm/pages/Interesados.jsx:185` | 1 | - + Paginador servidor | - | sí | sí | sí | click | - | - |
| `data-import/components/ImportReviewStep.jsx:140` | 1 | PAGE_SIZE | sí | sí | sí | sí |  | 1 | - |
| `data-import/pages/DataImportListPage.jsx:67` | 1 | - + Paginador servidor | sí | sí | sí | sí | click | - | formatDate |
| `enrollment/components/CourseSubjectPanel.jsx:125` | 2 | - | - | - | sí | - |  | 1 | - |
| `enrollment/components/TabMisSolicitudes.jsx:102` | 1 | - | - | - | sí | - |  | - | - |
| `enrollment/pages/ListaDeEsperaDetalle.jsx:121` | 1 | - + Paginador servidor | - | - | sí | - |  | - | formatDateTime, formatearFecha |
| `enrollment/pages/ListasDeEspera.jsx:173` | 1 | - + Paginador servidor | - | sí | sí | sí | click | - | formatearFecha |
| `enrollment/pages/SolicitudesDeIngreso.jsx:225` | 2 | - + Paginador servidor | - | sí | sí | sí | click | - | formatearFecha |
| `evaluation/components/ClosureSheetTable.jsx:13` | 1 | - | - | - | sí | - |  | - | - |
| `evaluation/components/ExamCertificatesTable.jsx:113` | 1 | - | - | - | sí | - |  | - | formatearFechaCorta |
| `evaluation/pages/ClosureListPage.jsx:130` | 1 | - + Paginador servidor | - | sí | sí | - | click | - | - |
| `graduation/certificate-exceptions/components/ExceptionsTable.jsx:69` | 1 | - | - | sí | sí | sí | click | - | - |
| `graduation/certificates/components/EligibleGraduatesTable.jsx:94` | 1 | - | - | sí | sí | sí |  | - | formatearFecha |
| `graduation/certificates/components/ImportedReviewTable.jsx:132` | 1 | - | - | sí | sí | sí |  | - | - |
| `graduation/certificates/components/IssuedCertificatesTable.jsx:276` | 1 | - + Paginador servidor | - | sí | sí | sí |  | - | formatearFecha |
| `graduation/certificates/pages/StaffRegularCertificates.jsx:249` | 2 | - | sí | sí | sí | sí |  expandible | - | formatearFecha |
| `identity/pages/tabs/AcademicoTab.jsx:302` | 1 | - | sí | sí | sí | - |  expandible | 4 | - |
| `identity/pages/tabs/EvaluacionTab.jsx:75` | 1 | - | - | sí | sí | sí |  | 2 | - |
| `informative-sessions/components/SessionsList.jsx:91` | 1 | - | - | - | default | - | click | - | - |
| `notifications/invitation-waves/components/RecipientsTable.jsx:58` | 1 | - | - | sí | sí | sí |  | - | - |
| `notifications/invitation-waves/pages/InvitationWaveListPage.jsx:85` | 1 | - + Paginador servidor | - | sí | sí | sí | click | - | - |
| `platform/components/FeatureChangesHistory.jsx:115` | 1 | - + Paginador servidor | - | - | sí | - |  | - | formatDateTime |
| `workspace/components/StudentCurrentSubjects.jsx:102` | 1 | - | - | - | sí | - |  | - | - |
| `workspace/pages/AlumnoMateriaDetalle.jsx:200` | 1 | - | - | - | sí | - |  | 1 | - |
| `workspace/pages/DocenteMisComisiones.jsx:149` | 1 | PAGE_SIZE | sí | sí | sí | - |  | - | - |
| `workspace/pages/StaffSectionRoster.jsx:226` | 1 | - | sí | - | sí | - | click | 1 | - |

## 2. Tablas artesanales con `ui/table` (23) + `<table>` crudo (1)

Todas componen `Table/TableHeader/TableRow/TableHead/TableBody/TableCell` a mano. Encabezado y fila: salvo que se indique, usan el estilo por defecto del primitivo (`ui/table.jsx:48,85,100`). «Overrides» = `TableHead className` con tamaño/tracking/padding propios que pisan el estilo base.

| # | Archivo:línea | Paginado | Orden | Filtros | Vacío / carga / error | Montos | Fechas | Encabezado y fila |
|---|---|---|---|---|---|---|---|---|
| 1 | `features/billing/annual-upfront/terms/AnnualTermsAdminPage.jsx:97` | no | fijo por `versionNumber` desc (`:145`), sin UI | no | Skeleton (`:137`) / `LoadErrorState` (`:151`) / sin vacío | - | `formatDateTime` de `@/lib/billing` | base; col. acción `text-right` |
| 2 | `features/billing/authorization/DetailBlocks.jsx:20,66` | no | no | no | sin estados (datos del padre) | `formatMoney` de `@/lib/billing`; celda `text-right font-semibold tabular-nums text-ink` | - | `style={{minWidth:520}}`; fila `hover:bg-transparent` |
| 3 | `features/billing/dashboard/FinancialDashboardPage.jsx:115` | servidor: `Paginador` (`:190`, `DEBTORS_PAGE_SIZE`) | `NativeSelect` externo `sortBy` (`:160-178`), no por encabezado | `Select` de rango | `EmptyState` (`:111`) / Skeleton h-12 (`:90`) / `isError` | `formatMoney` de `@/lib/utils`; `text-right font-semibold text-danger` | - | `pl-4`/`pr-4` en extremos |
| 4 | `features/billing/debt-block/DebtBlockExceptionsSection.jsx:83` | no | no | no | `EmptyState` (`:175`) / `<Skeleton rows={2}/>` (`:172`) / `LoadErrorState bare` | - | `formatearFechaCorta` de `@/lib/avisos` | `aria-label` en la tabla |
| 5 | `features/billing/fee-simulator/FeeDiscountsTable.jsx:33` | no | no | no | sin estados | `formatMoney`+`moneyValue` de `@/lib/utils`; `tabular-nums text-right` | - | `table-fixed`, `scope="col"`, `w-[42%]` |
| 6 | `features/billing/monthly-run/DraftInvoicesPage.jsx:185` | no | no | no | `EmptyState` (`:164`) / Skeleton (`:158`) / `LoadErrorState` (`:160`) | `formatMoney` de `@/lib/billing`; `text-right tabular-nums` | - | `w-10 pl-4`, `pr-4 text-right` |
| 7 | `features/billing/pages/AdministrativoFacturacion.jsx:109` | no | no | filtros fuera de la tabla | `EmptyState` (`:467,571`) / Skeleton (`:395,411,462`) / `LoadErrorState` (`:566`) | `formatMoney` de `@/lib/utils`; `text-right` | `formatDate` | `min-w-[760px]`; fila `cursor-pointer onClick` |
| 8 | `features/billing/pages/AlumnoPagoDetalle.jsx:54` | cliente: `PAGE_SIZE=10` + `slice` (`:30,185-186`) | `sort` manual (`:175`) | no | `EmptyState` (`:50`) / Skeleton (`:196`) | `text-right` (formato por función propia) | `formatDate` | `min-w-[760px]`; fila `cursor-pointer` condicional |
| 9 | `features/billing/pages/AlumnoPagos.jsx:153` | no | no | filtro externo | texto en línea / Skeleton (`:125`) / `LoadErrorState bare` (`:134`) | - | `formatDate` de `@/lib/billing` | `pl-5` / `pr-5` en extremos |
| 10 | `features/billing/pricing/PriceDetailPage.jsx:59` | no | no | no | Skeleton (`:56`) / `LoadErrorState bare` (`:114`) / sin vacío | `formatMoney` de `@/lib/billing`; `tabular-nums` | `formatDate` | base |
| 11 | `features/evaluation/components/GradeGridTable.jsx:200` | no (sin paginado) | `getSortedRowModel` propio (`:167-170`) | `ColumnFilter` (`:229,243`) | texto en línea / sin Skeleton / sin error | - | - | **Réplica de `DataTable compact`**: `w-max min-w-full border-separate`, `bg-dialog-bg` (`:200-201`); su propio `useReactTable` |
| 12 | `features/evaluation/components/TabNotas.jsx:89` | `Paginador` cliente (`:201`) | `SortableColumnHeader` de dominio (`:94`) | `AnioColumnFilter`, `EstadoColumnFilter` de dominio | `EmptyState` (`:139`) / Skeleton (`:124`) / `LoadErrorState bare` (`:133`) | - | - | `min-w-[640px]`; fila `opacity-60` si bloqueada (`:154`) |
| 13 | `features/graduation/components/GraduationDebtCard.jsx:56` | no | no | no | texto en línea / Skeleton (`:22`) / `isError` | `formatMoney` de `@/lib/billing`; `px-2.5 py-2.5 text-right tabular-nums` | `formatDate`, `formatPeriod` | **overrides**: `border-collapse text-size-13-5`, encabezado `px-2.5 py-2 text-size-11 uppercase tracking-wider` (3 overrides) |
| 14 | `features/identity/components/NotificationMatrix.jsx:173` | no | no | no | Skeleton (`:147`) / `LoadErrorState bare` (`:140`) | - | - | matriz de `Switch`; `text-center` |
| 15 | `features/identity/pages/EmailChangeComparisonTable.jsx:7` | no | no | no | - | - | - | **overrides**: `table-fixed text-left text-size-13`, `h-auto px-2.5 py-2 text-size-12` |
| 16 | `features/identity/pages/tabs/FinancieroTab.jsx:120` | no | no (el `sort` de `:212` ordena opciones de un `Select`) | no | `EmptyState` (`:117`) / `<Skeleton rows/>` (`:113,253`) / `LoadErrorState` | - | - | **overrides**: `min-w-[480px] text-left text-size-13`, encabezado `py-2 pr-3 font-bold`; fila `text-size-11 uppercase tracking-widest text-ink-faint` (encabezado dibujado como `TableRow`) |
| 17 | `features/institution/whatsapp/WhatsAppTemplatesPanel.jsx:71` | no | no | no | `EmptyState` (`:50`) / `isLoading` / `LoadErrorState bare` (`:45`) | - | `formatDate` | `table-fixed` |
| 18 | `features/permissions/components/ReviewChangesDialog.jsx:44` | no | no | no | texto en línea | - | - | `text-size-13`; fila `align-top` |
| 19 | `features/platform/components/BillingModePanel.jsx:42` | no | no | no | - | - | - | **overrides**: `w-full text-left text-sm`, `py-1 pr-2`, fila encabezado `text-xs text-ink-faint` |
| 20 | `features/platform/components/FeatureChangeDialog.jsx:31` | no | no | no | `isLoading`/`isError` | - | - | **overrides** (5): `text-left text-size-14`, `py-1 pr-2 font-semibold`, fila `text-size-12 text-ink-faint` |
| 21 | `features/workspace/components/EquivalenceComparisonTable.jsx:57` | no | no | no | - | - | `formatDecimal`/`formatPercent` de `@/lib/formatNumber` | **overrides** (5): `table-fixed text-size-12 md:text-size-13`, `px-1.5 md:px-2` |
| 22 | `features/workspace/components/EquivalencesSection.jsx:100` | no | no | no | `EmptyState` (`:215,234`) / Skeleton (`:209`) / `LoadErrorState bare distinguishForbidden` | - | `formatDate`, `formatDateTime` | `table-fixed min-w-[720px]` |
| 23 | `features/workspace/components/TabPlanDeEstudio.jsx:239` | no | no | no | `EmptyState` (`:146,193`) / Skeleton (`:186`) / `LoadErrorState bare` | - | - | `table-fixed min-w-[720px]`; `text-right tabular-nums` |
| 24 | `features/attendance/pages/DocenteTomarAsistencia.jsx:419` | no | no | `Buscador` de la pantalla (sin verificar) | `EmptyState` (`:397`) / Skeleton (`:395`) / `LoadErrorState` | - | `formatDate` | `<table>` **crudo** `border-separate border-spacing-0 text-size-12` con `rowSpan/colSpan` (excepción documentada en components.md para la grilla de asistencia) |

Notas: «sin estados» = el componente recibe datos ya resueltos del padre. Las columnas de orden/filtro sobre estas 24 son por grep de `sort`, `Paginador`, `ColumnFilter`, `slice`; no se ejecutó la UI.

## 3. Otros importadores de `ui/table`

- `components/charts/ChartDataTable.jsx:7` — tabla accesible «Ver como tabla» de cada gráfico; `text-right tabular-nums`.
- `features/help/components/HelpMarkdown.jsx`, `features/identity/legal/legalContent.jsx` — tablas dentro de contenido markdown/legal.
- `pages/DesignCatalog.jsx` — muestra del primitivo.

## 4. Formateo de montos y fechas (inconsistencias que afectan a las tablas)

Definiciones (grep `export function format…`):

| Función | Definiciones | Comportamiento |
|---|---|---|
| `formatMoney` | `lib/utils.js:26` y `lib/billing.js:141` | `utils`: `Intl.NumberFormat('es-AR', currency)`, devuelve `''` si `null`. `billing`: delega en `formatMoneyOrEmpty` y devuelve `'-'` si vacío. **Mismo nombre, dos resultados para null.** 72 archivos / 234 usos. |
| `formatDate` | `lib/billing.js:83` y `features/academic-structure/lib/classroomAvailability.js:34` | `billing`: parte el string ISO y arma `dd/mm/yyyy`. 77 archivos / 223 usos. |
| `formatDateTime` | `lib/billing.js:89` y `features/graduation/certificate-exceptions/lib/certificateExceptions.js:40` | 19 archivos / 49 usos. |
| `formatPeriod` | `lib/billing.js:70` y `features/billing/monthly-run/monthlyRunLabels.js:55` | |
| Fechas con otro formato | `lib/comisiones.js:55` `formatearFecha` (`d MMM yyyy`, 46 archivos/136 usos), `lib/avisos.js:54` `formatearFechaCorta` (`dd/mm/yyyy` vía `toLocaleDateString`, 10 archivos/33 usos), `lib/avisos.js:42` `formatearFechaHora` | |
| Formateo suelto | `toLocaleDateString` 11 archivos, `Intl.DateTimeFormat` 19, `Intl.NumberFormat` 6, `toLocaleString` 18 | fuera de las funciones anteriores |

Alineación de montos: unas tablas usan `text-right tabular-nums` (#2, #5, #6, #23), otras solo `text-right` (#7, #8), y en `DataTable` es `meta.align:'right'` (21 archivos). `font-mono` está prohibido para montos (guarda `restyle-guards.test.js`).

## 5. Familias y patrón candidato

| Familia | Tablas | Rasgo | Destino sugerido |
|---|---|---|---|
| **A. `DataTable` (listado con orden/filtro/estados)** | 63 archivos | TanStack, estados cargando/vacío/error integrados, cards en móvil | **Patrón único candidato.** |
| **B. Listado artesanal que debería ser A** | #3, #4, #6, #7, #8, #9, #10, #12, #16, #17, #22, #23 (12) | `Table` + Skeleton/EmptyState/LoadErrorState/Paginador armados a mano; orden y paginado propios | Migrar a `DataTable` (agregando paginado de servidor y `compact` donde falte). |
| **C. Matriz/grilla especializada** | #11 GradeGridTable, #24 asistencia, #14 NotificationMatrix | celdas editables, sticky, rowSpan; no es listado | Mantener, pero #11 debería consumir el modo `compact` de `DataTable` y no replicarlo. |
| **D. Mini-tabla de detalle/comparación (sin estados)** | #1, #2, #5, #13, #15, #18, #19, #20, #21 (9) | pocas filas, datos del padre, encabezados con overrides distintos | Extraer un `SimpleTable`/`KeyValueTable` con encabezado único (hoy: 5 combinaciones de `text-size-11/12/13/14`, `py-1/py-2`, `uppercase tracking-*`). |
| **E. Contenido ajeno** | ChartDataTable, HelpMarkdown, legalContent, ChangesTable | no son tablas de datos de negocio | Fuera del alcance. |

**Candidata a patrón único: `components/table/DataTable.jsx`**, ya adoptada por 63 archivos. Lo que le falta para absorber B y D: (1) modo `plain` sin ordenamiento/filtros para mini-tablas, (2) paginado de servidor integrado (hoy 19 archivos dibujan `Paginador` por fuera), (3) formateadores de monto/fecha únicos con `meta.type: 'money'|'date'` para no repetir `cell:` en cada consumidor, (4) un único `formatMoney`.

Hallazgo de bug asociado: `<Skeleton rows={n}/>` se usa 17 veces (`grep -rn "Skeleton rows"`, p. ej. `features/identity/pages/tabs/FinancieroTab.jsx:113`, `features/billing/debt-block/DebtBlockExceptionsSection.jsx:172`) pero `components/Skeleton.jsx:5` solo acepta `className`; la prop `rows` se ignora y renderiza una sola caja sin alto explícito (no verificado en navegador).
