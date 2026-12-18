# Inventario de pantallas

Fuente: `frontend/src/features/*/routes.jsx` en `origin/develop` (898067a60). Generado con `audit-ui/tools/inventory.py` (parsea cada entrada `{ roles, path, element }` y resuelve el `lazyPage(import(...))`).

- Entradas de ruta: **175** (`grep -c "path:" features/*/routes.jsx`), de las cuales 4 son `<Navigate>` puros (sin pantalla). Pantallas con ruta: **171**; archivos de página distintos: **139** (varias rutas/roles reutilizan el mismo archivo).
- Por tipo: public=13, shared=11, role=151. Features con `routes.jsx`: 20 (de 22 carpetas en `features/`: `news` y `people-search` no tienen rutas propias).
- Rol: sale del campo `roles` de la ruta. `ROLE_ROUTES` aplica `withSubdirectorInheritance` (`routes/featureRoutes.jsx:46-50`): toda ruta con `administrativo` suma `subdirector` salvo `excludeSubdirector`. Los permisos finos viven en `routes/screenPermissions.json`. Rutas `public` no requieren sesión; `shared` requieren sesión de cualquier rol.
- Columna «Compartidos»: imports directos del archivo de página desde `@/components/*` (sin `ui/`). «UI»: imports directos de `@/components/ui/*`. No incluye lo que traen los componentes de dominio del feature (importación transitiva).

## Resumen por feature

| Feature | Rutas | Páginas distintas | Roles que aparecen |
|---|---|---|---|
| academic-structure | 23 | 21 | administrativo, director, preceptor |
| announcements | 5 | 5 | director, docente, preceptor |
| attendance | 3 | 3 | administrativo, director, docente, preceptor |
| audit | 2 | 1 | director, platform_admin |
| backups | 2 | 1 | director, platform_admin |
| billing | 37 | 25 | administrativo, alumno, director |
| broadcasts | 2 | 2 | administrativo, director |
| crm | 2 | 2 | público/compartido |
| data-import | 4 | 4 | director |
| enrollment | 22 | 20 | administrativo, alumno, director, preceptor |
| evaluation | 18 | 9 | administrativo, director, docente, preceptor |
| graduation | 14 | 13 | administrativo, alumno, director |
| help | 1 | 1 | público/compartido |
| identity | 18 | 15 | administrativo, alumno, director, preceptor |
| informative-sessions | 1 | 1 | director, preceptor |
| institution | 2 | 2 | director |
| notifications | 5 | 5 | administrativo, director |
| permissions | 1 | 1 | director, subdirector |
| platform | 3 | 2 | platform_admin |
| workspace | 10 | 6 | administrativo, alumno, director, docente, preceptor, subdirector |

## academic-structure

| Tipo | Roles | Ruta | Módulo | Ruta en router | Archivo de página (LOC) | Compartidos (`components/`) | UI (`components/ui/`) |
|---|---|---|---|---|---|---|---|
| role | director | `aprobaciones/oferta-academica` | - | `academic-structure/routes.jsx:29` | `academic-structure/pages/DirectorOfertaPorAprobar.jsx` (102) | Card, EmptyState, PageContainer, table/DataTable | - |
| role | director | `aprobaciones/oferta-academica/:id` | - | `academic-structure/routes.jsx:30` | `academic-structure/pages/DirectorOfertaCicloDetalle.jsx` (341) | Card, EmptyState, ModalMotivo, PageContainer, Skeleton, StatusPill, StickyActionBar, director/UnavailableRequestState, table/DataTable | button, toast-store |
| role | administrativo | `gestion-academica` | - | `academic-structure/routes.jsx:31` | `academic-structure/pages/AdministrativoSubjects.jsx` (561) | Card, ConfirmActionDialog, EmptyState, LoadErrorState, PageContainer, Skeleton, StatusPill, table/DataTable | button, input, tabs, toast-store |
| role | administrativo | `gestion-academica/nueva` | - | `academic-structure/routes.jsx:32` | `academic-structure/pages/AdministrativoSubjectWizard.jsx` (711) | Card, ChoiceChip, EmptyState, PageContainer, Skeleton, Stepper | button, input, select, textarea, toast-store |
| role | administrativo | `gestion-academica/:id` | - | `academic-structure/routes.jsx:33` | `academic-structure/pages/AdministrativoSubjectWizard.jsx` (711) | Card, ChoiceChip, EmptyState, PageContainer, Skeleton, Stepper | button, input, select, textarea, toast-store |
| role | administrativo | `gestion-academica/carreras/nueva` | - | `academic-structure/routes.jsx:34` | `academic-structure/pages/CarreraWizard.jsx` (313) | Card, PageContainer, Stepper | button, input, textarea, toast-store |
| role | administrativo | `gestion-academica/carreras/:id` | - | `academic-structure/routes.jsx:35` | `academic-structure/pages/CarreraDetalle.jsx` (649) | Card, ConfirmActionDialog, EmptyState, LoadErrorState, Notice, PageContainer, Skeleton, StatusPill | button, native-select, tabs, toast-store |
| role | administrativo | `gestion-academica/carreras/:id/editar` | - | `academic-structure/routes.jsx:36` | `academic-structure/pages/CarreraEditarDatos.jsx` (215) | Card, LoadErrorState, PageContainer, Skeleton | button, input, textarea, toast-store |
| role | administrativo | `gestion-academica/cursos/nueva` | - | `academic-structure/routes.jsx:37` | `academic-structure/pages/CursoWizard.jsx` (331) | Card, LoadErrorState, PageContainer, PreceptorMultiSelect, Stepper | button, input, toast-store |
| role | administrativo | `gestion-academica/cursos/:id` | - | `academic-structure/routes.jsx:38` | `academic-structure/pages/CursoDetalle.jsx` (303) | Card, ConfirmActionDialog, EmptyState, LoadErrorState, PageContainer, Skeleton, StatusPill | button, toast-store |
| role | administrativo | `gestion-academica/cursos/:id/editar` | - | `academic-structure/routes.jsx:39` | `academic-structure/pages/CursoEditarDatos.jsx` (239) | Card, LoadErrorState, PageContainer, Skeleton | button, input, toast-store |
| role | administrativo | `feriados` | - | `academic-structure/routes.jsx:40` | `academic-structure/pages/AdministrativoHolidays.jsx` (237) | Card, EmptyState, Notice, PageContainer | button, sheet, tabs, toast-store |
| role | director | `gestion-academica` | - | `academic-structure/routes.jsx:41` | `academic-structure/pages/DirectorSubjectReview.jsx` (170) | Card, EmptyState, ModalMotivo, PageContainer, Skeleton, StatusPill | button, input, toast-store |
| role | director | `financiero/anios-lectivos` | billing | `academic-structure/routes.jsx:42` | `academic-structure/pages/DirectorAniosLectivos.jsx` (40) | LoadErrorState, PageContainer, Skeleton | native-select |
| role | director, administrativo | `preceptores` | - | `academic-structure/routes.jsx:43` | `academic-structure/pages/PreceptorCoverage.jsx` (196) | EmptyState, PageContainer, Paginador, StickyActionBar | button, tabs, toast-store |
| role | preceptor, director | `oferta-academica` | - | `academic-structure/routes.jsx:44` | `academic-structure/pages/PreceptorOfertaAcademica.jsx` (198) | Card, EmptyState, LoadErrorState, PageContainer, Skeleton, StatusPill | button, input, tabs |
| role | preceptor, director | `oferta-academica/carreras/:programaId` | - | `academic-structure/routes.jsx:45` | `academic-structure/pages/PreceptorDetalleCarrera.jsx` (287) | Card, ChoiceChip, EmptyState, LoadErrorState, PageContainer, Skeleton, StatusPill | button |
| role | preceptor, director | `oferta-academica/cursos/:cursoId` | - | `academic-structure/routes.jsx:46` | `academic-structure/pages/PreceptorDetalleCurso.jsx` (253) | Card, EmptyState, LoadErrorState, PageContainer, Skeleton, StatusPill | button |
| role | preceptor, director | `oferta-academica/calendario` | - | `academic-structure/routes.jsx:47` | `academic-structure/pages/PreceptorCalendario.jsx` (159) | Card, ChoiceChip, EmptyState, PageContainer | input, native-select |
| role | preceptor | `oferta-academica/nuevo-ciclo` | - | `academic-structure/routes.jsx:48` | `academic-structure/pages/PreceptorNuevoCiclo.jsx` (718) | Card, ChoiceChip, EmptyState, LoadErrorState, Notice, PageContainer, Skeleton, Stepper | button, input, native-select |
| role | preceptor, administrativo, director | `periodos` | - | `academic-structure/routes.jsx:49` | `academic-structure/pages/PreceptorPeriodos.jsx` (151) | Card, EmptyState, PageContainer, StatusPill, table/DataTable | button |
| role | preceptor, administrativo, director | `periodos/nuevo` | - | `academic-structure/routes.jsx:50` | `academic-structure/pages/PreceptorPeriodoForm.jsx` (250) | Card, EmptyState, LoadErrorState, Notice, PageContainer, Skeleton | button, input, label, select, toast-store |
| role | preceptor, administrativo, director | `periodos/:termId/editar` | - | `academic-structure/routes.jsx:51` | `academic-structure/pages/PreceptorPeriodoForm.jsx` (250) | Card, EmptyState, LoadErrorState, Notice, PageContainer, Skeleton | button, input, label, select, toast-store |

## announcements

| Tipo | Roles | Ruta | Módulo | Ruta en router | Archivo de página (LOC) | Compartidos (`components/`) | UI (`components/ui/`) |
|---|---|---|---|---|---|---|---|
| role | docente | `mis-comisiones/:sectionId` | - | `announcements/routes.jsx:13` | `announcements/pages/DocenteComisionDetalle.jsx` (171) | Card, EmptyState, PageContainer, Skeleton, StatusPill | button, tabs |
| role | docente | `mis-comisiones/:sectionId/avisos/nuevo` | - | `announcements/routes.jsx:14` | `announcements/pages/AvisoWizard.jsx` (231) | Card, EmptyState, PageContainer, StatusPill, Stepper | button, dialog, toast-store |
| role | docente | `mis-comisiones/:sectionId/avisos/:avisoId/editar` | - | `announcements/routes.jsx:15` | `announcements/pages/AvisoEditar.jsx` (257) | Card, EmptyState, LoadErrorState, PageContainer, Skeleton, StatusPill | button, checkbox, dialog, input, label, toast-store |
| role | preceptor, director | `oferta-academica/ciclos/:cycleId/comisiones/:sectionId/avisos` | - | `announcements/routes.jsx:16` | `announcements/pages/StaffSectionAnnouncements.jsx` (141) | Breadcrumb, Card, EmptyState, LoadErrorState, PageContainer, PageTitle, ProgressBar, Skeleton, StatusPill, charts, table/DataTable | - |
| role | preceptor, director | `oferta-academica/ciclos/:cycleId/comisiones/:sectionId/avisos/:announcementId` | - | `announcements/routes.jsx:17` | `announcements/pages/StaffAnnouncementReaders.jsx` (154) | Breadcrumb, Buscador, Card, EmptyState, LoadErrorState, PageContainer, PageTitle, Skeleton, TabCount, table/DataTable | tabs |

## attendance

| Tipo | Roles | Ruta | Módulo | Ruta en router | Archivo de página (LOC) | Compartidos (`components/`) | UI (`components/ui/`) |
|---|---|---|---|---|---|---|---|
| role | docente | `tomar-asistencia` | - | `attendance/routes.jsx:10` | `attendance/pages/DocenteTomarAsistencia.jsx` (944) | Card, EmptyState, LoadErrorState, PageContainer, Skeleton, StatCard, StatusPill, TabCount | button, dialog, dropdown-menu, input, label, select, tabs, textarea |
| role | preceptor, administrativo, director | `solicitudes-de-asistencia` | - | `attendance/routes.jsx:11` | `attendance/pages/SolicitudesAsistencia.jsx` (454) | Card, ChoiceChip, EmptyState, LoadErrorState, ModalMotivo, PageContainer, Skeleton, StatusPill, TabCount | button, tabs, toast-store |
| role | preceptor, administrativo, director | `asistencia/en-riesgo` | - | `attendance/routes.jsx:12` | `attendance/pages/AttendanceRiskListPage.jsx` (255) | Card, EmptyState, KpiFilterChip, KpiSegmentedGroup, Notice, PageContainer, Paginador, charts/InfoTip, table/DataTable | button, native-select |

## audit

| Tipo | Roles | Ruta | Módulo | Ruta en router | Archivo de página (LOC) | Compartidos (`components/`) | UI (`components/ui/`) |
|---|---|---|---|---|---|---|---|
| role | director | `auditoria` | - | `audit/routes.jsx:8` | `audit/pages/AuditLogPage.jsx` (174) | Card, EmptyState, LoadErrorState, PageContainer, Paginador, Skeleton, StatusPill, table/DataTable | button |
| role | platform_admin | `auditoria` | - | `audit/routes.jsx:9` | `audit/pages/AuditLogPage.jsx` (174) | Card, EmptyState, LoadErrorState, PageContainer, Paginador, Skeleton, StatusPill, table/DataTable | button |

## backups

| Tipo | Roles | Ruta | Módulo | Ruta en router | Archivo de página (LOC) | Compartidos (`components/`) | UI (`components/ui/`) |
|---|---|---|---|---|---|---|---|
| role | director | `backups` | - | `backups/routes.jsx:8` | `backups/pages/BackupsPage.jsx` (80) | Card, EmptyState, LoadErrorState, PageContainer | tabs |
| role | platform_admin | `backups` | - | `backups/routes.jsx:9` | `backups/pages/BackupsPage.jsx` (80) | Card, EmptyState, LoadErrorState, PageContainer | tabs |

## billing

| Tipo | Roles | Ruta | Módulo | Ruta en router | Archivo de página (LOC) | Compartidos (`components/`) | UI (`components/ui/`) |
|---|---|---|---|---|---|---|---|
| shared | - | `/terminos-pago-anual` | - | `billing/routes.jsx:42` | `billing/annual-upfront/terms/AnnualTermsPage.jsx` (66) | Card, LoadErrorState, PageContainer, Skeleton, StatusPill | button |
| shared | - | `/terminos-pago-anual/:versionNumber` | - | `billing/routes.jsx:43` | `billing/annual-upfront/terms/AnnualTermsPage.jsx` (66) | Card, LoadErrorState, PageContainer, Skeleton, StatusPill | button |
| role | alumno | `pagos` | - | `billing/routes.jsx:46` | `src/components/offline/RequiresConnection.jsx` (16) | EmptyState | - |
| role | alumno | `pagos/estado` | - | `billing/routes.jsx:47` | `src/components/offline/RequiresConnection.jsx` (16) | EmptyState | - |
| role | alumno | `pagos/notas-de-credito` | - | `billing/routes.jsx:48` | `src/components/offline/RequiresConnection.jsx` (16) | EmptyState | - |
| role | alumno | `pagos/curso/:enrollmentId` | - | `billing/routes.jsx:49` | `src/components/offline/RequiresConnection.jsx` (16) | EmptyState | - |
| role | alumno | `pagos/carrera/:enrollmentId` | - | `billing/routes.jsx:50` | `src/components/offline/RequiresConnection.jsx` (16) | EmptyState | - |
| role | alumno | `pagos/carrera/:enrollmentId/matricula-anticipada` | - | `billing/routes.jsx:51` | `src/components/offline/RequiresConnection.jsx` (16) | EmptyState | - |
| role | alumno | `pagos/:invoiceId/seleccion` | - | `billing/routes.jsx:52` | `src/components/offline/RequiresConnection.jsx` (16) | EmptyState | - |
| role | alumno | `pagos/:invoiceId/transferencia` | - | `billing/routes.jsx:53` | `src/components/offline/RequiresConnection.jsx` (16) | EmptyState | - |
| role | alumno | `pagos/:invoiceId/online` | - | `billing/routes.jsx:54` | `src/components/offline/RequiresConnection.jsx` (16) | EmptyState | - |
| role | administrativo, director | `facturacion` | - | `billing/routes.jsx:55` | `billing/pages/AdministrativoFacturacion.jsx` (755) | Card, ConfirmActionDialog, EmptyState, LoadErrorState, ModalMotivo, PageContainer, Skeleton, StatusPill, TabCount | button, input, table, tabs, toast-store, tooltip |
| role | administrativo, director | `simulador-de-cuota` | - | `billing/routes.jsx:56` | `billing/fee-simulator/FeeSimulatorPage.jsx` (120) | Card, EmptyState, LoadErrorState, PageContainer, Skeleton | button, native-select |
| role | administrativo, director | `facturacion/alumnos/:studentId/cargar-comprobante` | - | `billing/routes.jsx:57` | `billing/pages/AdministrativoCargarComprobante.jsx` (365) | Breadcrumb, Card, EmptyState, PageContainer, Skeleton, StatusPill, Stepper, StickyActionBar | button, tooltip |
| role | administrativo, director | `facturacion/cuotas/:invoiceId/nota-de-credito` | - | `billing/routes.jsx:58` | `billing/credit-notes/CreateCreditNotePage.jsx` (368) | Card, EmptyState, LoadErrorState, PageContainer, Skeleton, Stepper, StickyActionBar, charts/InfoTip | button, input, label, textarea, toast-store |
| role | administrativo, director | `alumnos/:id/reembolsos/nuevo` | - | `billing/routes.jsx:59` | `billing/refunds/RequestRefundPage.jsx` (321) | Card, ConfirmActionDialog, PageContainer, Skeleton, StickyActionBar | button, input, label, toast-store |
| role | administrativo, director | `alumnos/:id/descuentos/nuevo` | - | `billing/routes.jsx:60` | `billing/discounts/GrantDiscountPage.jsx` (268) | Card, PageContainer, Skeleton | button, input, textarea, toast-store |
| role | administrativo, director | `descuentos` | - | `billing/routes.jsx:61` | `billing/discounts/DiscountsPage.jsx` (114) | PageContainer | tabs |
| role | administrativo, director | `descuentos/nuevo` | - | `billing/routes.jsx:62` | `billing/discounts/DiscountDefinitionFormPage.jsx` (316) | Card, PageContainer | button, input, toast-store |
| role | administrativo, director | `descuentos/promociones/nueva` | - | `billing/routes.jsx:63` | `billing/discounts/DiscountDefinitionFormPage.jsx` (316) | Card, PageContainer | button, input, toast-store |
| role | administrativo, director | `descuentos/:id` | - | `billing/routes.jsx:64` | `billing/discounts/DiscountDefinitionDetailPage.jsx` (149) | Card, PageContainer, Skeleton | button, input, label |
| role | administrativo, director | `precios` | - | `billing/routes.jsx:65` | `billing/pricing/PricesPage.jsx` (156) | Buscador, Card, EmptyState, LoadErrorState, PageContainer, Skeleton, StatCard, StatusPill | button |
| role | administrativo, director | `precios/:priceId` | - | `billing/routes.jsx:66` | `billing/pricing/PriceDetailPage.jsx` (219) | Card, LoadErrorState, ModalMotivo, PageContainer, Skeleton, StatusPill | button, table, toast-store |
| role | administrativo, director | `precios/:priceId/nueva-version` | - | `billing/routes.jsx:67` | `billing/pricing/NewPriceVersionPage.jsx` (305) | Card, LoadErrorState, PageContainer, Skeleton, charts/InfoTip | button, input, label, select, textarea, toast-store |
| role | administrativo, director | `corridas-de-facturacion` | - | `billing/routes.jsx:68` | `billing/runs/BillingRunsPage.jsx` (27) | PageContainer, TabCount | tabs |
| role | administrativo, director | `emision-mensual` | - | `billing/routes.jsx:69` | `billing/monthly-run/MonthlyRunPage.jsx` (132) | Card, EmptyState, PageContainer, Skeleton, TabCount | button, tabs |
| role | administrativo, director | `emision-mensual/:runId/borradores` | - | `billing/routes.jsx:70` | `billing/monthly-run/DraftInvoicesPage.jsx` (295) | Card, ConfirmActionDialog, EmptyState, LoadErrorState, ModalMotivo, PageContainer, Skeleton, StatusPill, StickyActionBar | button, checkbox, table, toast-store |
| role | administrativo, director | `recordatorios-de-pago` | - | `billing/routes.jsx:71` | `billing/reminders/ReminderSettingsPage.jsx` (337) | Card, EmptyState, PageContainer, Skeleton, StatusPill, Stepper, StickyActionBar | button, tabs, toast-store |
| role | administrativo, director | `recordatorios-de-pago/mails-simulados` | - | `billing/routes.jsx:72` | `billing/reminders/SimulatedMailsPage.jsx` (174) | Card, EmptyState, PageContainer, Paginador, StatusPill, table/DataTable | button, popover, sheet |
| role | administrativo, director | `medios-de-pago` | - | `billing/routes.jsx:73` | `billing/payment-methods/PaymentMethodsPage.jsx` (68) | Card, LoadErrorState, PageContainer, Skeleton | tabs |
| role | director | `bloqueo-por-deuda` | - | `billing/routes.jsx:74` | `billing/debt-block/DebtBlockRulesPage.jsx` (261) | Card, ChangesTable, LoadErrorState, Notice, PageContainer, Skeleton, StatusPill, Stepper | button, checkbox, input, label, radio-group, switch, textarea, toast-store |
| role | director | `terminos-del-pago-anual` | - | `billing/routes.jsx:75` | `billing/annual-upfront/terms/AnnualTermsAdminPage.jsx` (162) | Card, ConfirmActionDialog, LoadErrorState, PageContainer, Skeleton, StatusPill | button, table, tabs, textarea, toast-store |
| role | director | `aprobaciones/facturacion` | - | `billing/routes.jsx:76` | `billing/authorization/AuthorizationInboxPage.jsx` (186) | Buscador, Card, EmptyState, PageContainer, Paginador, StatCard, charts/InfoTip, table/DataTable | tabs |
| role | director | `aprobaciones/facturacion/:id` | - | `billing/routes.jsx:77` | `billing/authorization/AuthorizationRequestDetailPage.jsx` (316) | Card, ModalMotivo, PageContainer, Skeleton, StatusPill, StickyActionBar | button, label, textarea, toast-store |
| role | administrativo | `aprobaciones` | - | `billing/routes.jsx:78` | `billing/authorization/AuthorizationInboxPage.jsx` (186) | Buscador, Card, EmptyState, PageContainer, Paginador, StatCard, charts/InfoTip, table/DataTable | tabs |
| role | administrativo | `aprobaciones/:id` | - | `billing/routes.jsx:79` | `billing/authorization/AuthorizationRequestDetailPage.jsx` (316) | Card, ModalMotivo, PageContainer, Skeleton, StatusPill, StickyActionBar | button, label, textarea, toast-store |
| role | administrativo, director | `financiero` | - | `billing/routes.jsx:80` | `billing/dashboard/FinancialDashboardPage.jsx` (335) | Card, EmptyState, PageContainer, Paginador, Skeleton, StatusPill | button, label, native-select, popover, select, table, tabs, toast-store, toggle-group |

## broadcasts

| Tipo | Roles | Ruta | Módulo | Ruta en router | Archivo de página (LOC) | Compartidos (`components/`) | UI (`components/ui/`) |
|---|---|---|---|---|---|---|---|
| role | director, administrativo | `comunicaciones` | - | `broadcasts/routes.jsx:10` | `broadcasts/pages/BroadcastListPage.jsx` (109) | Card, ChoiceChip, EmptyState, PageContainer, Paginador, StatusPill, table/DataTable | button |
| role | director, administrativo | `comunicaciones/:broadcastId` | - | `broadcasts/routes.jsx:11` | `broadcasts/pages/BroadcastDetailPage.jsx` (153) | Card, EmptyState, LoadErrorState, ModalMotivo, PageContainer, Paginador, ProgressBar, Skeleton, StatCard, StatusPill, table/DataTable | button, toast-store |

## crm

| Tipo | Roles | Ruta | Módulo | Ruta en router | Archivo de página (LOC) | Compartidos (`components/`) | UI (`components/ui/`) |
|---|---|---|---|---|---|---|---|
| role | - | `crm/interesados` | - | `crm/routes.jsx:12` | `crm/pages/Interesados.jsx` (225) | Buscador, Card, EmptyState, LoadErrorState, PageContainer, Paginador, StatusPill, table/DataTable | button, label, native-select |
| role | - | `crm/mis-tareas` | - | `crm/routes.jsx:13` | `crm/pages/MisTareas.jsx` (121) | Card, EmptyState, LoadErrorState, PageContainer, Paginador, Skeleton, StatusPill | button, checkbox, toast-store |

## data-import

| Tipo | Roles | Ruta | Módulo | Ruta en router | Archivo de página (LOC) | Compartidos (`components/`) | UI (`components/ui/`) |
|---|---|---|---|---|---|---|---|
| role | director | `importacion-inicial` | - | `data-import/routes.jsx:12` | `data-import/pages/DataImportListPage.jsx` (83) | EmptyState, PageContainer, Paginador, StatusPill, table/DataTable | button |
| role | director | `importacion-inicial/nueva` | - | `data-import/routes.jsx:13` | `data-import/pages/DataImportNewPage.jsx` (56) | Card, PageContainer | button, input, toast-store |
| role | director | `importacion-inicial/:id` | - | `data-import/routes.jsx:14` | `data-import/pages/DataImportDetailPage.jsx` (72) | LoadErrorState, PageContainer, Skeleton, StatusPill, Stepper | - |
| role | director | `importacion-inicial/:id/deshacer` | - | `data-import/routes.jsx:15` | `data-import/pages/DataImportRollbackPage.jsx` (146) | Card, LoadErrorState, Notice, PageContainer, Skeleton, StickyActionBar | button, toast-store |

## enrollment

| Tipo | Roles | Ruta | Módulo | Ruta en router | Archivo de página (LOC) | Compartidos (`components/`) | UI (`components/ui/`) |
|---|---|---|---|---|---|---|---|
| shared | - | `/catalogo` | - | `enrollment/routes.jsx:28` | `enrollment/pages/Catalogo.jsx` (67) | Breadcrumb, PageContainer | button |
| shared | - | `/catalogo/carreras/:id` | - | `enrollment/routes.jsx:29` | `enrollment/pages/DetalleCarrera.jsx` (137) | Card | - |
| shared | - | `/catalogo/carreras/:id/inscribirme` | - | `enrollment/routes.jsx:30` | `enrollment/pages/InscripcionCarrera.jsx` (36) | - | - |
| shared | - | `/catalogo/cursos/:id` | - | `enrollment/routes.jsx:31` | `enrollment/pages/DetalleCurso.jsx` (123) | Card | - |
| shared | - | `/catalogo/cursos/:id/inscribirme` | - | `enrollment/routes.jsx:32` | `enrollment/pages/InscripcionCurso.jsx` (29) | - | - |
| shared | - | `/mis-solicitudes` | - | `enrollment/routes.jsx:33` | (redirect `Navigate`) | - | - |
| shared | - | `/mis-solicitudes/:id` | - | `enrollment/routes.jsx:34` | `enrollment/pages/DetalleSolicitud.jsx` (323) | Card, LoadErrorState, Notice, PageContainer, Skeleton, StatusPill, Stepper | button, dialog |
| role | preceptor, administrativo, director | `alumnos` | - | `enrollment/routes.jsx:37` | `identity/pages/PadronAlumnos.jsx` (362) | Card, CohortCode, EmptyState, KpiFilterChip, KpiSegmentedGroup, LoadErrorState, PageContainer, Paginador, Skeleton, StatusPill | button, input, native-select |
| role | preceptor, administrativo, director | `alumnos/:id/inscribir` | - | `enrollment/routes.jsx:38` | `enrollment/pages/InscribirAlumno.jsx` (442) | Card, ChangesTable, EmptyState, LoadErrorState, Notice, PageContainer, Skeleton, StatusPill | button, input, tabs |
| role | preceptor, administrativo | `solicitudes-de-ingreso` | - | `enrollment/routes.jsx:39` | `enrollment/pages/SolicitudesDeIngreso.jsx` (397) | Buscador, Card, EmptyState, KpiFilterChip, KpiSegmentedGroup, LoadErrorState, PageContainer, Paginador, StatusPill, TabCount, table/ColumnFilter, table/DataTable | button, tabs, tooltip |
| role | preceptor, administrativo | `solicitudes-de-ingreso/:id` | - | `enrollment/routes.jsx:40` | `enrollment/pages/SolicitudDeIngresoDetalle.jsx` (501) | Card, ConfirmActionDialog, LoadErrorState, ModalMotivo, Notice, PageContainer, Skeleton, StatusPill, StickyActionBar, director/UnavailableRequestState | button, checkbox, label, toast-store |
| role | preceptor, administrativo, director | `inscripciones/listas-de-espera` | - | `enrollment/routes.jsx:41` | `enrollment/pages/ListasDeEspera.jsx` (205) | Breadcrumb, Card, EmptyState, PageContainer, Paginador, StatusPill, table/DataTable | button, select |
| role | preceptor, administrativo, director | `inscripciones/listas-de-espera/:kind/:id` | - | `enrollment/routes.jsx:42` | `enrollment/pages/ListaDeEsperaDetalle.jsx` (269) | Breadcrumb, Card, EmptyState, LoadErrorState, Notice, PageContainer, Paginador, Skeleton, StatCard, StatusPill, table/DataTable | tabs |
| role | preceptor, administrativo, director | `listas-de-espera` | - | `enrollment/routes.jsx:43` | (redirect `Navigate`) | - | - |
| role | preceptor, administrativo, director | `listas-de-espera/:kind/:id` | - | `enrollment/routes.jsx:44` | `enrollment/components/LegacyWaitlistDetailRedirect.jsx` (7) | - | - |
| role | alumno | `mis-cursos` | - | `enrollment/routes.jsx:45` | `enrollment/pages/AlumnoMisCursos.jsx` (131) | Card, EmptyState, LoadErrorState, PageContainer, ProgressBar, Skeleton, StatusPill, TabCount | button, tabs |
| role | alumno | `mis-cursos/:id` | - | `enrollment/routes.jsx:46` | `enrollment/pages/StudentCourseDetail.jsx` (98) | Card, EmptyState, LoadErrorState, PageContainer, Skeleton, StatusPill | - |
| role | alumno | `reuniones-informativas` | - | `enrollment/routes.jsx:47` | `enrollment/pages/ReunionesInformativas.jsx` (40) | Card, EmptyState, LoadErrorState, PageContainer, Skeleton | - |
| role | alumno | `mis-carreras` | - | `enrollment/routes.jsx:48` | `workspace/pages/AlumnoMisCarreras.jsx` (221) | Card, CohortCode, EmptyState, LoadErrorState, PageContainer, ProgressBar, Skeleton, Stagger, StatCard, StatusPill | button, select, tabs |
| role | alumno | `mis-carreras/materias/:id` | - | `enrollment/routes.jsx:49` | `workspace/pages/AlumnoMateriaDetalle.jsx` (238) | Card, ConfirmActionDialog, EmptyState, LoadErrorState, Notice, PageContainer, Skeleton, StatusPill, table/DataTable | button |
| role | director | `aprobaciones/excepciones` | - | `enrollment/routes.jsx:50` | `enrollment/pages/DirectorAprobacionesExcepciones.jsx` (56) | BandejaTramites, PageContainer, StatusPill | - |
| role | director | `aprobaciones/excepciones/:id` | - | `enrollment/routes.jsx:51` | `enrollment/pages/DirectorExcepcionDetalle.jsx` (154) | Card, ModalMotivo, PageContainer, Skeleton, StatusPill, director/ModalAprobacion, director/UnavailableRequestState | button, toast-store |

## evaluation

| Tipo | Roles | Ruta | Módulo | Ruta en router | Archivo de página (LOC) | Compartidos (`components/`) | UI (`components/ui/`) |
|---|---|---|---|---|---|---|---|
| role | preceptor | `mesas-de-examen` | - | `evaluation/routes.jsx:17` | `evaluation/pages/PreceptorMesaExamen.jsx` (425) | Card, EmptyState, LoadErrorState, PageContainer, Skeleton, StatCard, StatusPill | button, command, dialog, popover, select, tabs, toast-store |
| role | administrativo | `mesas-de-examen` | - | `evaluation/routes.jsx:18` | `evaluation/pages/PreceptorMesaExamen.jsx` (425) | Card, EmptyState, LoadErrorState, PageContainer, Skeleton, StatCard, StatusPill | button, command, dialog, popover, select, tabs, toast-store |
| role | docente | `mesas-de-examen` | - | `evaluation/routes.jsx:19` | `evaluation/pages/PreceptorMesaExamen.jsx` (425) | Card, EmptyState, LoadErrorState, PageContainer, Skeleton, StatCard, StatusPill | button, command, dialog, popover, select, tabs, toast-store |
| role | director | `mesas-de-examen` | - | `evaluation/routes.jsx:20` | `evaluation/pages/PreceptorMesaExamen.jsx` (425) | Card, EmptyState, LoadErrorState, PageContainer, Skeleton, StatCard, StatusPill | button, command, dialog, popover, select, tabs, toast-store |
| role | preceptor | `mesas-de-examen/nuevo` | - | `evaluation/routes.jsx:21` | `evaluation/pages/NuevoLlamadoMesa.jsx` (171) | Card, EmptyState, LoadErrorState, PageContainer, Skeleton, Stepper, StickyActionBar | button |
| role | administrativo | `mesas-de-examen/nuevo` | - | `evaluation/routes.jsx:22` | `evaluation/pages/NuevoLlamadoMesa.jsx` (171) | Card, EmptyState, LoadErrorState, PageContainer, Skeleton, Stepper, StickyActionBar | button |
| role | director | `mesas-de-examen/nuevo` | - | `evaluation/routes.jsx:23` | `evaluation/pages/NuevoLlamadoMesa.jsx` (171) | Card, EmptyState, LoadErrorState, PageContainer, Skeleton, Stepper, StickyActionBar | button |
| role | docente | `mesas-de-examen/nuevo` | - | `evaluation/routes.jsx:24` | `evaluation/pages/NuevoLlamadoMesa.jsx` (171) | Card, EmptyState, LoadErrorState, PageContainer, Skeleton, Stepper, StickyActionBar | button |
| role | docente | `mis-comisiones/:sectionId/cierre` | - | `evaluation/routes.jsx:25` | `evaluation/pages/DocenteClosureSheet.jsx` (154) | Card, ConfirmActionDialog, LoadErrorState, Notice, PageContainer, Skeleton, StatusPill | button, toast-store |
| role | preceptor | `cierre-de-comision/:sectionId` | - | `evaluation/routes.jsx:26` | `evaluation/pages/StaffClosureSheet.jsx` (180) | BackLink, Card, LoadErrorState, Notice, PageContainer, PageTitle, Skeleton, StatusPill | toast-store |
| role | administrativo | `cierre-de-comision/:sectionId` | - | `evaluation/routes.jsx:27` | `evaluation/pages/StaffClosureSheet.jsx` (180) | BackLink, Card, LoadErrorState, Notice, PageContainer, PageTitle, Skeleton, StatusPill | toast-store |
| role | director | `cierre-de-comision/:sectionId` | - | `evaluation/routes.jsx:28` | `evaluation/pages/StaffClosureSheet.jsx` (180) | BackLink, Card, LoadErrorState, Notice, PageContainer, PageTitle, Skeleton, StatusPill | toast-store |
| role | administrativo | `cierres-de-comision` | - | `evaluation/routes.jsx:29` | `evaluation/pages/ClosureListPage.jsx` (152) | Buscador, Card, EmptyState, KpiFilterChip, KpiSegmentedGroup, LoadErrorState, PageContainer, Paginador, charts/InfoTip, table/DataTable | button, native-select |
| role | director | `cierres-de-comision` | - | `evaluation/routes.jsx:30` | `evaluation/pages/ClosureListPage.jsx` (152) | Buscador, Card, EmptyState, KpiFilterChip, KpiSegmentedGroup, LoadErrorState, PageContainer, Paginador, charts/InfoTip, table/DataTable | button, native-select |
| role | director | `esquemas-evaluacion` | - | `evaluation/routes.jsx:31` | `evaluation/pages/DirectorEsquemasEvaluacion.jsx` (174) | Card, EmptyState, LoadErrorState, PageContainer, Skeleton, StatusPill | button, input |
| role | director | `revisar-configuracion/:sectionId` | - | `evaluation/routes.jsx:32` | `evaluation/pages/DirectorRevisarConfiguracion.jsx` (264) | Card, ModalMotivo, PageContainer, Skeleton, StatusPill, director/ModalAprobacion, director/UnavailableRequestState | button, input, toast-store |
| role | director | `aprobaciones/configuracion-evaluacion` | - | `evaluation/routes.jsx:33` | `evaluation/pages/DirectorAprobacionesConfigEvaluacion.jsx` (66) | BandejaTramites, PageContainer, StatusPill | - |
| role | director | `oferta-academica/ciclos/:cycleId/comisiones/:sectionId/notas` | - | `evaluation/routes.jsx:34` | `evaluation/pages/DirectorSectionGrades.jsx` (33) | Breadcrumb, PageContainer | - |

## graduation

| Tipo | Roles | Ruta | Módulo | Ruta en router | Archivo de página (LOC) | Compartidos (`components/`) | UI (`components/ui/`) |
|---|---|---|---|---|---|---|---|
| public | - | `/verificar/:code` | - | `graduation/routes.jsx:19` | `graduation/certificates/pages/VerifyCertificate.jsx` (178) | Card, Skeleton | button |
| role | alumno | `mis-certificados` | - | `graduation/routes.jsx:22` | `graduation/certificates/pages/MyCertificates.jsx` (180) | Card, EmptyState, LoadErrorState, PageContainer, Skeleton, StatusPill | button, dialog |
| role | director | `aprobaciones/egresos` | - | `graduation/routes.jsx:23` | `graduation/pages/DirectorAprobacionesEgresos.jsx` (53) | BandejaTramites, PageContainer, StatusPill | - |
| role | director | `aprobaciones/egresos/:id` | - | `graduation/routes.jsx:24` | `graduation/pages/DirectorEgresoDetalle.jsx` (221) | Card, ModalMotivo, PageContainer, Skeleton, StatCard, StatusPill, director/ModalAprobacion, director/UnavailableRequestState | button, toast-store |
| role | director | `aprobaciones/excepciones-por-reclamo` | - | `graduation/routes.jsx:25` | `graduation/certificate-exceptions/pages/DirectorCertificateExceptions.jsx` (98) | Card, EmptyState, PageContainer, Skeleton, TabCount | button, tabs |
| role | director | `aprobaciones/excepciones-por-reclamo/:id` | - | `graduation/routes.jsx:26` | `graduation/certificate-exceptions/pages/CertificateExceptionDetail.jsx` (202) | Card, ConfirmActionDialog, EmptyState, Notice, PageContainer, Skeleton | button, toast-store |
| role | administrativo, director | `constancias` | - | `graduation/routes.jsx:27` | `graduation/certificates/pages/StaffRegularCertificates.jsx` (442) | Card, EmptyState, ModalMotivo, PageContainer, StatusPill, TabCount, table/DataTable | button, dropdown-menu, tabs, toast-store |
| role | administrativo | `constancias/excepciones/:id` | - | `graduation/routes.jsx:28` | `graduation/certificate-exceptions/pages/CertificateExceptionDetail.jsx` (202) | Card, ConfirmActionDialog, EmptyState, Notice, PageContainer, Skeleton | button, toast-store |
| role | administrativo, director | `constancias-por-excepcion` | - | `graduation/routes.jsx:29` | `graduation/debt-exceptions/pages/EmitDebtException.jsx` (212) | Card, ChoiceChip, Notice, PageContainer | button, input, label, select, textarea, toast-store |
| role | administrativo, director | `egresos` | - | `graduation/routes.jsx:30` | `graduation/certificates/pages/StaffGraduationCertificates.jsx` (215) | Card, PageContainer, Paginador, TabCount | button, input, tabs |
| role | administrativo, director | `plantilla-de-certificados` | - | `graduation/routes.jsx:31` | `graduation/certificates/pages/CertificateTemplateEditor.jsx` (64) | PageContainer | label, native-select, tabs |
| role | administrativo, director | `firmantes` | - | `graduation/routes.jsx:32` | `graduation/signatories/pages/CertificateSignatories.jsx` (124) | Card, EmptyState, LoadErrorState, Notice, PageContainer, Skeleton | button |
| role | administrativo | `egresos-por-verificar` | - | `graduation/routes.jsx:33` | `graduation/pages/AdministrativoEgresosPorVerificar.jsx` (69) | BandejaTramites, PageContainer, StatusPill | - |
| role | administrativo | `egresos-por-verificar/:id` | - | `graduation/routes.jsx:34` | `graduation/pages/AdministrativoEgresoDetalle.jsx` (207) | Card, ModalMotivo, Notice, PageContainer, Skeleton, StatusPill, director/UnavailableRequestState | button, toast-store |

## help

| Tipo | Roles | Ruta | Módulo | Ruta en router | Archivo de página (LOC) | Compartidos (`components/`) | UI (`components/ui/`) |
|---|---|---|---|---|---|---|---|
| shared | - | `/ayuda` | - | `help/routes.jsx:6` | `help/pages/HelpPage.jsx` (164) | Buscador, EmptyState, LoadErrorState, PageContainer, Skeleton | button, switch |

## identity

| Tipo | Roles | Ruta | Módulo | Ruta en router | Archivo de página (LOC) | Compartidos (`components/`) | UI (`components/ui/`) |
|---|---|---|---|---|---|---|---|
| public | - | `/login` | - | `identity/routes.jsx:22` | `identity/pages/Login.jsx` (217) | AuthCardTitle, Card, Notice | button, input, password-input |
| public | - | `/registrarse` | - | `identity/routes.jsx:23` | `identity/pages/Registrarse.jsx` (302) | AuthCardTitle, Card, Notice | button, input, password-input |
| public | - | `/olvide-mi-contrasena` | - | `identity/routes.jsx:24` | `identity/pages/ForgotPassword.jsx` (267) | AuthCardTitle, Card, Notice | button, input, password-input |
| public | - | `/activar` | - | `identity/routes.jsx:25` | `identity/pages/ActivateAccount.jsx` (386) | AuthCardTitle, Card, Notice, Skeleton | button |
| public | - | `/verificar-email` | - | `identity/routes.jsx:26` | `identity/pages/VerificacionEmail.jsx` (83) | AuthCardTitle, Card | - |
| public | - | `/revisar-cambio-email` | - | `identity/routes.jsx:27` | `identity/pages/ReviewEmailChangePage.jsx` (303) | AuthCardTitle, Card, Skeleton | button |
| public | - | `/cancelar-cambio-email` | - | `identity/routes.jsx:28` | `identity/pages/ReviewEmailChangePage.jsx` (303) | AuthCardTitle, Card, Skeleton | button |
| public | - | `/baja` | - | `identity/routes.jsx:29` | `identity/pages/BajaComunicaciones.jsx` (101) | AuthCardTitle, Card, Notice | button |
| public | - | `/no-autorizado` | - | `identity/routes.jsx:30` | `src/pages/NoAutorizado.jsx` (18) | Card | button |
| public | - | `/legal/terminos` | - | `identity/routes.jsx:31` | `identity/legal/LegalDocumentPage.jsx` (62) | Card, StatusPill | - |
| public | - | `/legal/privacidad` | - | `identity/routes.jsx:32` | `identity/legal/LegalDocumentPage.jsx` (62) | Card, StatusPill | - |
| public | - | `/confirmar-responsable` | - | `identity/routes.jsx:33` | `identity/pages/ConfirmarResponsable.jsx` (69) | AuthCardTitle, Card | - |
| shared | - | `/perfil` | - | `identity/routes.jsx:35` | `identity/pages/MiPerfil.jsx` (663) | Card, DocumentField, LoadErrorState, Notice, PageContainer, Skeleton, StatusPill | button, input, select, tabs, toast-store |
| role | administrativo, director | `personal` | - | `identity/routes.jsx:37` | `identity/pages/GestionPersonal.jsx` (201) | Card, KpiFilterChip, KpiSegmentedGroup, LoadErrorState, PageContainer, Skeleton | button, input, toast-store |
| role | administrativo, director | `personal/:id` | - | `identity/routes.jsx:38` | `identity/pages/LegajoPersonal.jsx` (279) | Card, LoadErrorState, Notice, PageContainer, Skeleton, StatusPill | button, input, toast-store |
| role | preceptor, administrativo, director | `alumnos/:id` | - | `identity/routes.jsx:39` | `identity/pages/LegajoAlumno.jsx` (230) | Card, LoadErrorState, ModalMotivo, PageContainer, Skeleton, StatusPill | button, tabs, toast-store |
| role | preceptor, administrativo, director | `alumnos/nuevo` | - | `identity/routes.jsx:40` | `identity/pages/NuevoAlumno.jsx` (291) | Card, Notice, PageContainer, Stepper | button, toast-store |
| role | alumno | `opciones` | - | `identity/routes.jsx:41` | (redirect `Navigate`) | - | - |

## informative-sessions

| Tipo | Roles | Ruta | Módulo | Ruta en router | Archivo de página (LOC) | Compartidos (`components/`) | UI (`components/ui/`) |
|---|---|---|---|---|---|---|---|
| role | preceptor, director | `reuniones-informativas` | - | `informative-sessions/routes.jsx:11` | `informative-sessions/pages/InformativeSessionsManagement.jsx` (123) | Card, EmptyState, LoadErrorState, PageContainer, Skeleton | button, tabs |

## institution

| Tipo | Roles | Ruta | Módulo | Ruta en router | Archivo de página (LOC) | Compartidos (`components/`) | UI (`components/ui/`) |
|---|---|---|---|---|---|---|---|
| role | director | `ajustes-del-instituto` | - | `institution/routes.jsx:9` | `institution/pages/DirectorInstitutionSettings.jsx` (311) | Card, ChangesTable, LoadErrorState, Notice, PageContainer, Skeleton, StatusPill, Stepper, StickyActionBar, charts/InfoTip | button, input, switch, toast-store |
| role | director | `whatsapp` | - | `institution/routes.jsx:10` | `institution/whatsapp/WhatsAppApiPage.jsx` (109) | Card, EmptyState, LoadErrorState, PageContainer, Skeleton, TabCount | tabs, tooltip |

## notifications

| Tipo | Roles | Ruta | Módulo | Ruta en router | Archivo de página (LOC) | Compartidos (`components/`) | UI (`components/ui/`) |
|---|---|---|---|---|---|---|---|
| role | administrativo, director | `comunicaciones/nuevo` | - | `notifications/routes.jsx:15` | `broadcasts/pages/BroadcastWizard.jsx` (237) | Card, Notice, PageContainer, PageTitle, Stepper | button, dialog, toast-store |
| role | - | `invitaciones` | - | `notifications/routes.jsx:16` | `notifications/invitation-waves/pages/InvitationWaveListPage.jsx` (120) | Card, EmptyState, PageContainer, Paginador, table/DataTable | button |
| role | - | `invitaciones/nueva` | - | `notifications/routes.jsx:17` | `notifications/invitation-waves/pages/InvitationWaveCreatePage.jsx` (83) | LoadErrorState, PageContainer, Skeleton | button |
| role | - | `invitaciones/:waveId` | - | `notifications/routes.jsx:18` | `notifications/invitation-waves/pages/InvitationWaveDetailPage.jsx` (196) | Card, EmptyState, KpiFilterChip, KpiSegmentedGroup, LoadErrorState, PageContainer, PageTitle, Paginador, Skeleton | - |
| role | - | `invitaciones/:waveId/vista-previa` | - | `notifications/routes.jsx:19` | `notifications/invitation-waves/pages/InvitationWavePreviewPage.jsx` (182) | Card, EmptyState, LoadErrorState, Notice, PageContainer, Paginador, Skeleton, StatCard, StatusPill, StickyActionBar | button, tabs |

## permissions

| Tipo | Roles | Ruta | Módulo | Ruta en router | Archivo de página (LOC) | Compartidos (`components/`) | UI (`components/ui/`) |
|---|---|---|---|---|---|---|---|
| role | director, subdirector | `permisos` | - | `permissions/routes.jsx:7` | `permissions/pages/PermissionsPage.jsx` (305) | Card, EmptyState, LoadErrorState, Notice, PageContainer, Skeleton, StatusPill | button, tabs, toast-store, tooltip |

## platform

| Tipo | Roles | Ruta | Módulo | Ruta en router | Archivo de página (LOC) | Compartidos (`components/`) | UI (`components/ui/`) |
|---|---|---|---|---|---|---|---|
| role | platform_admin | `inicio` | - | `platform/routes.jsx:10` | (redirect `Navigate`) | - | - |
| role | platform_admin | `modulos` | - | `platform/routes.jsx:11` | `platform/pages/ModulosPlataforma.jsx` (100) | Card, EmptyState, LoadErrorState, PageContainer, Skeleton | - |
| role | platform_admin | `primer-director` | - | `platform/routes.jsx:12` | `platform/pages/PrimerDirector.jsx` (156) | PageContainer, StatusPill | - |

## workspace

| Tipo | Roles | Ruta | Módulo | Ruta en router | Archivo de página (LOC) | Compartidos (`components/`) | UI (`components/ui/`) |
|---|---|---|---|---|---|---|---|
| role | alumno | `inicio` | - | `workspace/routes.jsx:18` | `workspace/pages/AlumnoInicio.jsx` (311) | Card, EmptyState, LoadErrorState, Notice, PageContainer, Skeleton, StatusPill, offline/StaleStamp | button, tooltip |
| role | alumno | `calendario` | - | `workspace/routes.jsx:19` | `workspace/pages/AlumnoCalendario.jsx` (158) | Card, PageContainer | button |
| role | director | `inicio` | - | `workspace/routes.jsx:20` | `workspace/pages/StaffHome.jsx` (25) | - | - |
| role | administrativo | `inicio` | - | `workspace/routes.jsx:21` | `workspace/pages/StaffHome.jsx` (25) | - | - |
| role | subdirector | `inicio` | - | `workspace/routes.jsx:22` | `workspace/pages/StaffHome.jsx` (25) | - | - |
| role | preceptor | `inicio` | - | `workspace/routes.jsx:23` | `workspace/pages/StaffHome.jsx` (25) | - | - |
| role | docente | `inicio` | - | `workspace/routes.jsx:24` | `workspace/pages/StaffHome.jsx` (25) | - | - |
| role | docente | `mis-comisiones` | - | `workspace/routes.jsx:25` | `workspace/pages/DocenteMisComisiones.jsx` (244) | Card, EmptyState, PageContainer, StatusPill, TabCount, table/DataTable | button, input, tabs |
| role | preceptor, director | `oferta-academica/ciclos/:cycleId/comisiones/:sectionId/inscriptos` | - | `workspace/routes.jsx:26` | `workspace/pages/StaffSectionRoster.jsx` (243) | Breadcrumb, Buscador, Card, EmptyState, PageContainer, PageTitle, ProgressBar, Skeleton, Stagger, StatCard, StatusPill, table/DataTable | button, tooltip |
| role | director | `aprobaciones` | - | `workspace/routes.jsx:27` | `workspace/pages/DirectorAprobaciones.jsx` (205) | Card, EmptyState, PageContainer, Skeleton, StatCard | - |
