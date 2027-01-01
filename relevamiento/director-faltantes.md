# Faltantes del prototipo del Director — relevamiento contra el código real

Fecha: 2026-12-14. Solo lectura: no se tocó el repo de la app, los prototipos ni los lienzos.

## 0. Método y alcance

- Código leído: `origin/develop` @ `1945c3823e4d592ce452c43c4ceb6e75063db4f6` ("feat(crm): pantalla de contactos del CRM (#2128)"), en el worktree `/private/tmp/claude-501/s/767854436401/scratchpad/develop-wt` (`git fetch origin` hecho; HEAD desacoplada en ese commit).
- Prototipo comparado: `prototipos/director/index.html` (3036 líneas), tabla de rutas hash en `:2855-2866` y menú en `:2028-2046`.
- Inventario y capturas: `relevamiento/inventario-pantallas.json` (106 entradas: director 44, administrativo 36, preceptor 15, alumno 7, docente 4; **no hay entradas ni capturas de Subdirector**) y `relevamiento/capturas/director/` (44 PNG, tomadas antes de #2128).
- Notación de evidencia: `FE` = `frontend/src`, `BE` = `backend/src/main/java/com/red_escuela/backend`, `MIG` = `backend/src/main/resources/db/migration`. Todo es `archivo:línea` salvo que diga "no verificado".
- **Límite importante**: la grilla de permisos vive en la base (tablas `permission` / `role_permission`) y el Director la puede editar desde "Roles y permisos". Reconstruí los permisos por defecto leyendo las migraciones (V285 + inserciones posteriores + V431 + V515 + V546) con un script; **no lo contrasté contra una base real** (no hay Postgres local). Lo marco como "por migraciones".
- No se corrió la app ni se vieron pantallas del código nuevo (#2128, Reportes): lo que digo de ellas es por lectura de código, no por captura.

---

## 1. Lo que dijo el dueño vs. lo que existe en el código (resumen)

| Afirmación del dueño | Veredicto | Qué hay realmente |
|---|---|---|
| (a) "TODOS los reportes financieros que ve el Director" faltan | **Parcial, y el concepto no coincide.** El prototipo ya tiene un "Financiero" (simplificado). En el código real los "reportes financieros" son **un solo tablero** (`/director/financiero`, 8 paneles + deudores en las pestañas Cobranza y Emisión, más la pestaña **Proyección** que entregó E3 F6), **sin exportación**. La pantalla llamada "Reportes" es **académica** (26 reportes, 1 disponible) y **no tiene nada financiero**. No existe en el código un reporte de morosidad exportable ni de ingresos por período más allá del tablero; la proyección de ingresos vive como pestaña del tablero (no es exportable). | §3 |
| (b) Backups "con muchas configuraciones" | **No existe en la app.** La pantalla de Backups del código es **solo lectura** (estado, último backup por nivel, prueba de restauración, disco, alertas, guía de restauración). Toda la configuración (cron, retención, destino, cifrado) se hace por **variables de entorno en el servidor**. El prototipo **inventó** un botón "Hacer backup ahora" y "Próximo programado" que el código no tiene. | §4 |
| (c) Creación de CARRERAS por el Director | **El Director no crea carreras en la UI.** Las crea el **Administrativo** (`/administrativo/gestion-academica/carreras/nueva`); el Director solo ve el catálogo (Oferta académica) y aprueba materias y ciclos. | §5 |
| (d) Creación de MATERIAS por el Director | **El Director no crea materias en la UI.** Las crea el Administrativo (wizard de 4 pasos) y las envía a aprobación; el Director las aprueba/rechaza en "Gestión académica" (que para él es "Banco de materias", solo revisión). El prototipo le da al Director un "Nueva materia" que el código no tiene. | §5 |
| "El % máximo de inasistencias se define en una pantalla de configuración del Director" | **No es así hoy.** Se define **por comisión** (no global, no por materia) al **crear la comisión** dentro del alta de ciclo (rol Preceptor). "Ajustes del instituto" del código tiene solo 3 campos y ninguno es el %. El prototipo agregó un campo "Máximo de inasistencias permitido" en Ajustes que el código no tiene (y dice "cada materia puede tener su propio máximo", lo cual tampoco es exacto: es por comisión). Sería **feature futura**. | §6.2 |
| "Umbral de deuda configurable (cantidad de cuotas impagas)" | **Existe, con otro nombre y más matices**: "documentos vencidos permitidos" (0–120), por contexto (anotarse a materias / rendir finales), con tipos de documento que cuentan, regla propia por materia y habilitaciones por alumno. Solo rige con facturación en modo FULL. | §6.3 |
| "La tarjeta (Mercado Pago) se encenderá en producción por configuración" | **Es correcto y hay varias capas** de "encendido": flag de plataforma `PAYMENT_METHOD_GATEWAY` (lo maneja el dueño de la plataforma), toggle del Director en "Medios de pago", `mp_enabled` en la config de pasarela (sin UI) y credenciales `MP_ACCESS_TOKEN`/`MP_WEBHOOK_SECRET` por entorno. | §6.4 |

---

## 2. Pantallas del menú real del Director que el prototipo NO tiene

Menú real del Director: `FE/routes/roleMenu.js:128-175` (agrupado en `:276-321`). Hoy son 46 entradas (45 visibles + "Corridas de facturación" oculta, `:15`). El inventario (44) quedó atrás por dos entradas nuevas. El prototipo cubre las 44 y **faltan 2 de menú + 1 ruta suelta**:

| # | Pantalla | Ruta real | Qué muestra / configura | Otro rol con acceso | Estados no felices | Evidencia |
|---|---|---|---|---|---|---|
| 1 | **Reportes** (catálogo) | `/director/reportes` | Catálogo de 26 reportes **académicos** en 4 categorías (Alumnos 10, Estadísticas 9, Inasistencias 3, Situación académica 3). Solo **1 está disponible** (Matriz de estados); los otros 25 salen "Próximamente". Descripción: "Elegí un reporte y exportalo en PDF o planilla". | Administrativo, Subdirector (hereda) | 403 "No tenés permiso para ver los reportes", error con Reintentar, loading con skeletons | `FE/features/reports/routes.jsx:10-17`; `FE/features/reports/pages/ReportCatalogPage.jsx:21-27,35-44,55`; `BE/reports/domain/ReportType.java:7-32` (solo `STATUS_MATRIX` con `available=true`, `:15`); `FE/features/reports/lib/reportCatalog.js:3-9` |
| 2 | **Matriz de estados por materia** | `/director/reportes/matriz-de-estados` | Reporte por **plan de estudios**: filas = alumnos, columnas = materias; celda con estado (Aprobada, Final pendiente, Recursa, Cursando, Aprobación pendiente, Sin cursar). Filtros: carrera, plan, cohorte, año de ingreso, buscar alumno, estado en una materia, orden (apellido / avance), tildes "Materias restantes", "Finales pendientes", "Recursantes". Exporta **PDF con membrete** (logo, filtros, fecha, firmas) o **planilla .xlsx**. Backend exige `planId`, página de 50. | Administrativo, Subdirector (hereda) | exportación con estado "Generando…" y error; permisos separados `reports.read_status_matrix` y `reports.export` | `FE/features/reports/routes.jsx:11-16`; `FE/features/reports/components/StatusMatrixFilters.jsx:12-14,49-129`; `FE/features/reports/lib/statusMatrix.js:6-11,20-21,26-29`; `BE/reports/controller/StatusMatrixController.java:32-62` |
| 2b | **Firmantes de reportes** (diálogo dentro de Reportes) | diálogo en la matriz | "Primer firmante" y "Segundo firmante" que salen en el PDF exportado. **Solo el Director puede configurarlos** (`reports.configure_signatories`; el Administrativo lo ve en solo lectura). | solo lectura para Administrativo | firmante duplicado / no disponible (excepciones del backend) | `FE/features/reports/components/ReportSignatoriesForm.jsx:24,31`; `BE/reports/controller/ReportSignatoryController.java` (GET/PUT `/reports/{type}/signatories`); `BE/reports/exception/ReportSignatoriesDuplicatedException.java`; permiso solo-Director por migraciones |
| 3 | **Contactos (CRM)** — nuevo, #2128 | `/director/crm/contactos` | Tabla "lo último que se habló con cada interesado": Interesado, Tipo, Qué se habló, Atendió, Fecha; abre al interesado. Vacíos: "Todavía no hay contactos" / "Ningún contacto coincide". | Administrativo, Preceptor, Subdirector (CRM_ROLES) | vacío, sin resultados | `FE/routes/roleMenu.js:32,135`; `FE/features/crm/routes.jsx:21`; `FE/features/crm/pages/Contactos.jsx:47-82,121-131` |
| 4 | **Años lectivos** (config de cobro por carrera) | `/director/financiero/anios-lectivos` (link al pie de Financiero: "Configurar el cobro de los años lectivos por carrera") | Por carrera: cantidad de matrículas (1 o 2 por año), mes de la matrícula (y de la segunda), meses de anticipación a la inscripción, apertura de la matrícula anticipada, días de vencimiento fuera de ventana, "Alumnos en pausa pagan", **bloquea inscripción a materias / a mesas / pedido de certificados**, "Quienes solo rinden finales pagan matrícula". Muestra cronograma (genera matrícula anticipada, emisión regular entre el 1 y 5, abre inscripción, vence matrícula, se anula sola la anticipada impaga). Paso de confirmación con diff. Requiere módulo de facturación. | solo Director (también aparece como pestaña "Años lectivos" en el detalle de carrera del Administrativo si hay facturación) | módulo de facturación apagado → no existe | `FE/features/academic-structure/routes.jsx:42`; `FE/features/billing/dashboard/FinancialDashboardPage.jsx:325-329`; `FE/features/academic-structure/lib/billingConfigForm.js:3-15,64-68`; `FE/features/academic-structure/lib/aniosLectivos.js` / `billingConfigForm.js:88-97`; `FE/features/academic-structure/pages/CarreraDetalle.jsx:476` |

Observaciones de nomenclatura del prototipo (no son faltantes pero conviene alinear): el prototipo usa `#alumnos-en-riesgo`, `#esquemas-de-evaluacion`, `#roles-y-permisos`; las rutas reales son `asistencia/en-riesgo`, `esquemas-evaluacion`, `permisos` (`FE/routes/roleMenu.js:7,148,46`).

### 2.1 Subflujos reales del Director que el prototipo no modela (o modela distinto)

Rutas con `roles: ['director', ...]` y sin equivalente en el prototipo (el prototipo solo tiene pantallas de lista + diálogos simples):

| Subflujo | Ruta real | Evidencia |
|---|---|---|
| Alta de período académico y edición (año, tipo, descripción, inicio/fin de cursada, **inicio/fin de inscripción obligatorios**) y acciones abrir/cerrar/restablecer ventana de inscripción | `periodos/nuevo`, `periodos/:termId/editar` | `FE/features/academic-structure/routes.jsx:49-51`; `FE/features/academic-structure/pages/PreceptorPeriodoForm.jsx:155-205`; `BE/academicstructure/controller/TermController.java:65-116` |
| Detalle de legajo de personal / de alumno, alta de alumno, inscribir a un alumno | `personal/:id`, `alumnos/nuevo`, `alumnos/:id`, `alumnos/:id/inscribir` | `FE/features/identity/routes.jsx:37-40`; `FE/features/enrollment/routes.jsx:37-38` |
| Descuentos: alta de descuento/promoción, detalle; otorgar descuento a un alumno | `descuentos/nuevo`, `descuentos/promociones/nueva`, `descuentos/:id`, `alumnos/:id/descuentos/nuevo` | `FE/features/billing/routes.jsx:60-64` |
| Precios: detalle y **nueva versión** de precio | `precios/:priceId`, `precios/:priceId/nueva-version` | `FE/features/billing/routes.jsx:65-67` |
| Facturación: cargar comprobante, **nota de crédito**, **reembolso** | `facturacion/alumnos/:id/cargar-comprobante`, `facturacion/cuotas/:id/nota-de-credito`, `alumnos/:id/reembolsos/nuevo` | `FE/features/billing/routes.jsx:57-59` |
| Emisión mensual: **borradores** de una corrida | `emision-mensual/:runId/borradores` | `FE/features/billing/routes.jsx:70` |
| Recordatorios: **mails simulados** | `recordatorios-de-pago/mails-simulados` | `FE/features/billing/routes.jsx:72` |
| Aprobaciones (6 bandejas, cada una con detalle): oferta/ciclos, excepciones, **excepciones por reclamo**, configuración de evaluación, notas por publicar, egresos, facturación | `aprobaciones/{oferta-academica,excepciones,excepciones-por-reclamo,configuracion-evaluacion,notas-por-publicar,egresos,facturacion}` (+ `/:id`) | `FE/features/workspace/pages/DirectorAprobaciones.jsx:96-124`; rutas en `academic-structure/routes.jsx:29-30`, `enrollment/routes.jsx:50-51`, `graduation/routes.jsx:23-26`, `evaluation/routes.jsx:34-35`, `billing/routes.jsx:76-77` |
| Importación inicial: nueva, detalle, **deshacer** | `importacion-inicial/nueva`, `/:id`, `/:id/deshacer` | `FE/features/data-import/routes.jsx:12-15` |
| Comunicaciones: nueva (wizard) y detalle; Invitaciones: nueva, detalle, **vista previa** | `comunicaciones/nuevo`, `comunicaciones/:id`, `invitaciones/nueva`, `/:id`, `/:id/vista-previa` | `FE/features/notifications/routes.jsx:15-19`; `FE/features/broadcasts/routes.jsx:10-11` |
| Mesas de examen: **nuevo llamado**; cierre de comisión (hoja de cierre); **revisar configuración** de evaluación; **notas** de una comisión | `mesas-de-examen/nuevo`, `cierre-de-comision/:sectionId`, `revisar-configuracion/:sectionId`, `oferta-academica/ciclos/:cycleId/comisiones/:sectionId/notas` | `FE/features/evaluation/routes.jsx:21,24,29,33,37` |
| Oferta académica: detalle de carrera/curso, **calendario**, inscriptos de una comisión, **avisos** de una comisión | `oferta-academica/carreras/:id`, `/cursos/:id`, `/calendario`, `.../comisiones/:id/inscriptos`, `.../avisos` | `FE/features/academic-structure/routes.jsx:44-47`; `FE/features/workspace/routes.jsx:26`; `FE/features/announcements/routes.jsx:16-17` |
| CRM: **detalle de presupuesto** (movimientos) | `crm/presupuesto/:budgetId` | `FE/features/crm/routes.jsx:23` |

---

## 3. Reportes financieros — qué existe de verdad

### 3.1 Pantalla "Financiero" real (`/director/financiero`, también Administrativo/Subdirector)

Evidencia base: `FE/features/billing/dashboard/FinancialDashboardPage.jsx`. Requiere módulo de facturación (`FE/routes/moduleGating.js:5-11`; backend `@RequiresModule(BILLING)` en `BE/billing/controller/FinancialDashboardController.java:16`, `BE/billing/reporting/controller/BillingMetricsController.java:27`).

**Controles superiores** (`:236-292`):
- Selector de **mes** (de la primera facturación hasta el mes actual, `:238-245`).
- Selector de **moneda** (solo si hay más de una, `:246-260`).
- Popover **Filtros** (`:261-290`): **Período** (últimos 6 / 12 / 24 meses, año en curso; por defecto 12 — `dashboardMetrics.js:124-131`), **Tipo de factura** (todos + tipos de `FEE_TYPE_LABELS`), **Oferta** (todas / una carrera / un curso, con buscador `OfferCombobox`). Chip de alcance removible y aviso "Rango ampliado para incluir <mes>" (`:296,300-304`).

**KPIs del mes** (`KpiBlocks.jsx:95,106,116`): Pago a término, Facturas emitidas, Recargos (monto + cantidad de notas de débito + comparación con el mes anterior; "Sin dato previo" si no hay).
**KPIs "Hoy"** (`KpiBlocks.jsx:147,152,158`): Deuda total, Alumnos con deuda vencida (de N), Alumnos al día.

**Pestaña Cobranza** (`financialPanels.js:67-70,72-169`):
1. **Pago a término**: % de facturas del mes pagadas hasta su vencimiento; tabla: facturas del mes, atraso promedio, cobrado en el mes; con línea de meta.
2. **Avisos de cobranza**: enviados / suprimidos / diferidos / fallidos + "% de alumnos que pagó dentro de 72 h"; desglose por canal (Mail / En la app), por tipo de aviso (8 tipos), motivo de supresión, motivo de diferimiento. Endpoint propio `/notification-metrics`.
3. **Deuda vencida por antigüedad**: saldo al cierre de cada mes en tramos 1–30, 31–60, 61–90, más de 90 días, total y alumnos con deuda; link "Ver en Cobranza" (`facturacion?tab=para-contactar`).
4. **Comprobantes de transferencia**: subidos / aprobados / aplicados a deuda anterior / rechazados, días hábiles de revisión, revisados fuera de plazo.

**Pestaña Emisión** (`financialPanels.js:170-242`):
5. **Emisión mensual**: facturas emitidas por tipo y monto; "En $0 por beca 100 %".
6. **Becas y descuentos**: monto resignado por tipo (Becas, Promociones, Pago anual, Ingreso por cohorte, Descuento individual, Marketing) y % sobre el bruto.
7. **Vencidas detectadas**: cantidad y saldo pendiente.
8. **Recargos por mora**: notas de débito emitidas/anuladas, monto, emitidas tarde, monto anulado.

Cada panel viene del endpoint `GET /billing/metrics/{panel}?from&to&currency&programId&courseId&invoiceType` (`BE/billing/reporting/controller/BillingMetricsController.java:46-57`), tiene vista gráfico + "Ver como tabla" y mensaje "Disponible cuando esté …" si falta el dato (`financialPanels.js` campo `unavailableText`).

**Tabla de deudores (solo Director)** (`FinancialDashboardPage.jsx:81-193,331`): "Alumnos con deuda vencida · todas las monedas"; columnas Alumno (link al legajo), DNI, Inscripción, Deuda, Vencida hace; orden por Antigüedad de deuda o Monto de deuda; paginada de a 25 (`useFinancialDashboard.js:11-20`); estados vacío ("Sin alumnos con deuda vencida"), error con Reintentar, loading. Permiso `billing.read_debtors` (solo Director por migraciones).

### 3.2 Otras vistas financieras reales (todas ya en el prototipo salvo lo indicado)

- Facturación con pestañas "Estado de cuenta / Comprobantes / Para contactar" (`FE/features/billing/pages/AdministrativoFacturacion.jsx:729-737`) — "Para contactar" es la lista de morosos accionable.
- Emisión mensual + borradores, Corridas de facturación (oculta del menú), Recordatorios de pago (pestañas Carreras / Cursos con pago mensual / General, y Ajustes/Historial por regla — `FE/features/billing/reminders/ReminderSettingsPage.jsx:228-230,251-252`).

### 3.3 Qué NO existe en el código (puede ser feature futura)

- **Ningún reporte financiero exportable** (PDF/Excel) ni de morosidad ni de ingresos (la proyección de ingresos existe en pantalla, pestaña Proyección del Financiero, pero no se exporta). Los únicos exports del backend son asistencia, libro de actas, listados de alumnos/prospectos, cierres, calendario y la matriz de estados (`BE/**/controller` con "export": AttendanceController, ClassBookController, StudentController, ProspectStaffController, CommissionClosureController, MeCalendarFeedController, StatusMatrixController). Ninguno es de billing.
- **Campañas de cobranza** (Épica 12): la spec del dashboard dice que el "informe de morosos" no es un export sino la creación de una Campaña (Obsidian: `Roadmap frontend/Épica 8 …/Fase 4 - Dashboard financiero del Director/Spec funcional - Dashboard financiero del Director.md`, líneas ~22 y ~177). **No hay código de campañas** (grep de "campaign/campaña" en `FE/src` y `BE` sin resultados).
- **Proyecciones / pronóstico de ingresos**: existen desde E3 F6 como pestaña **Proyección** del Financiero (`GET /billing/forecast`, historial de fotos en `/billing/forecast/snapshots`; PRs del app #2614, #2626, #2703, #2892). Sin exportación a PDF/Excel.
- Los 25 reportes "Próximamente" del catálogo (`ReportType.java:7-32`) son todos académicos; ninguno financiero.

### 3.4 El "Financiero" del prototipo vs el real

Prototipo `vFinance` (`prototipos/director/index.html:2620-2640`): 4-5 KPIs, selector de mes (3 valores), pestañas Cobranza/Emisión con **una tabla por oferta** (Facturado, Cobrado, Pago a término, Deuda vencida) y una tabla de emisión por mes. **Diferencias**: no tiene los 8 paneles con gráficos/tabla, ni el filtro de Período/Tipo de factura/Oferta/Moneda, ni los KPIs "Hoy" reales, ni la tabla de deudores paginada, ni el link a Años lectivos. "Facturado" y "Cobrado" por oferta **no son paneles que existan** en el código (no los encontré); son invención del prototipo. Estado: "no verificado" si el backend los expone en otro endpoint.

---

## 4. Backups — qué existe de verdad

### 4.1 Pantalla (`/director/backups`; también `platform_admin` con más detalle)

Es **solo lectura**: un `GET /backups/status` (`FE/features/backups/hooks/useBackupStatus.js:4-9`; `BE/platform/controller/BackupStatusController.java:21-27`). **No hay ningún endpoint de escritura** en el controlador. Visibilidad: Director (permiso `platform.read_backup_status`, `FE/routes/screenPermissions.json:35-41`, `MIG/V529__permission_platform_backup_status_and_payment_methods.sql:1-9`) y Platform admin. Subdirector y Administrativo **no** (byRole solo director).

Contenido (`FE/features/backups/pages/BackupsPage.jsx:19-60`):
- **Tarjeta de resumen** con 4 estados: `OK` ("Todo en orden: el último backup terminó hace X h"), `ATTENTION` ("Atención: hace X h que no hay un backup completo… podrías perder hasta Y h"), `STALE` ("Sin noticias: el estado no se actualiza desde el …"), `NOT_CONFIGURED` ("Sin configurar: los backups todavía no están activos en el servidor", con vacío "Todavía no hay backups") — `FE/features/backups/lib/backupFormat.js:63-86`; los 3 no-OK dicen "Avisá a soporte técnico" (`BackupSummaryCard.jsx:24`).
- **3 KPIs** (`BackupKeyFacts.jsx:13-37`): Último backup completo (hace X h), Pérdida posible hoy vs objetivo (RPO, por defecto 4 h, "Supera el objetivo"), Fallos seguidos.
- Pestañas **Detalle / Qué se respalda / Cómo restaurar** (`BackupsPage.jsx:41-44`):
  - Detalle: tabla "Último backup por nivel" con columnas Nivel, Fecha y hora, Tamaño (base + archivos), Verificación (Verificada / Dañada / Sin verificar), Se conservan (`BackupTiersTable.jsx:7-66`); niveles: Del día, Diaria, Semanal, Trimestral, Previa a actualización (`backupFormat.js:39-45`). Tarjeta **Prueba de restauración** (Aprobada/Fallida, "se prueba una vez por semana", motivo de falla: checksum, restore, conteos, versión de esquema — `BackupRestoreAndDisk.jsx:8-29`, `backupLabels.js:12-17`) y tarjeta **Disco** (% libre, usado/total, "Bajo" <15 %, "Crítico" <5 % — `backupFormat.js:88-97`; la ruta del disco solo la ve Platform admin, `BackupRestoreAndDisk.jsx:59`). **Alertas de los últimos 30 días** con 8 códigos (backup fallido, desactualizado, dañado, prueba de restauración fallida, disco bajo/crítico, **cifrado desactivado**, sin archivos para respaldar — `backupLabels.js:1-10`; ventana de 30 d en `BE/platform/domain/BackupStatusAssessor.java:10`) y un recordatorio si pasaron más de 14 días sin prueba (`backupFormat.js:99-106`).
  - Qué se respalda: Entra = todas las tablas, certificados emitidos, archivos subidos; No entra = configuración del servidor y claves; cuántas copias se conservan por nivel (`BackupWhatIsBackedUp.jsx:5-10,25-28,45-53`).
  - Cómo restaurar: guía con comandos `docker compose …` que ejecuta "la persona técnica en el servidor" (`FE/features/backups/lib/restoreSteps.js:1-50`): **la restauración no se hace desde la app**.

### 4.2 Dónde está "toda la configuración" (no en la app)

Variables de entorno del servidor (`deploy/.env.example:375-418`, `docs/deploy/backup-and-restore.md:8-20`):

| Configuración | Variable (valor por defecto) |
|---|---|
| Programación (cron) | `BACKUP_SCHEDULE` (`0 */4 * * *`, cada 4 h), `BACKUP_TZ` (America/Argentina/Buenos_Aires), `BACKUP_RUN_ON_START` |
| Retención | `BACKUP_KEEP_DAILY` (7), `BACKUP_KEEP_WEEKLY` (4), `BACKUP_KEEP_QUARTERLY` (0 = sin vencimiento); además "del día" = todas las corridas del día en curso; las "previas a release" quedan fuera de la rotación y se borran a mano |
| Destino | `BACKUP_DIR` (disco local distinto del de Postgres); **copia opcional a S3 compatible**: `BACKUP_S3_BUCKET/PREFIX/ENDPOINT/REGION/PROVIDER/ACCESS_KEY_ID/SECRET_ACCESS_KEY` |
| Cifrado | `age`: `BACKUP_AGE_RECIPIENT` (clave pública); la privada vive con 2 custodios y **no está en el servidor** (`backup-and-restore.md:40-46`) |
| Objetivo de pérdida (RPO) | `BACKUP_TARGET_RPO_HOURS` (4), leído por el backend (`backend/src/main/resources/application.properties:295-296`); `BACKUP_MAX_AGE_HOURS` (5) |
| Vigía de frescura | `BACKUP_FRESHNESS_SCHEDULE` (`30 9 * * *`) |
| Prueba de restauración automática | `BACKUP_RESTORE_TEST_SCHEDULE` (domingo 05:00): con cifrado solo verifica integridad (checksums), no escribe PASSED/FAILED (`backup-and-restore.md:163-168`) |
| Otros | `BACKUP_ALLOW_EMPTY_DATA`, `BACKUP_ORPHAN_HOURS` (6), `BACKUP_HEARTBEAT_URL`, `BACKUP_STATUS_FILE` |
| Backup manual / pre-release | por consola: `backup.sh`, `pre-release.sh <versión>` (`backup-and-restore.md:58-80`) |

**Conclusión (b)**: lo que el dueño llama "muchas configuraciones" **no existe como pantalla**; sería una feature nueva grande (editar cron/retención/S3/cifrado desde la app implica un backend de escritura, secretos y un cambio de arquitectura porque hoy el servicio de backup lee env). Pregunta abierta al dueño (§9).

### 4.3 Prototipo vs real

Prototipo `vBackups` (`prototipos/director/index.html:2366-2395`): historial con niveles **"Base de datos / Archivos / Completo"**, duración, tamaño en MB, "Se conserva 12 meses", KPI "Próximo programado 15/12/2026 03:00", botón **"Hacer backup ahora"** (`:2849`, `bk-now`), estado "en curso" y "sin configurar". **No coincide con el código**: los niveles reales son Del día/Diaria/Semanal/Trimestral/Previa a actualización; no hay "Hacer backup ahora" (no hay endpoint); no hay "Próximo programado" en la respuesta (`BE/platform/dto/BackupStatusResponse.java` — campos: estado, resumen, `generatedAt`, tiers, `lastRestoreTest`, disco, alertas); faltan: Pérdida posible vs objetivo, Fallos seguidos, Verificación por copia, Prueba de restauración, Disco, Alertas 30 d, guía de restauración técnica. El estado `en-curso` no existe en `BackupState` (solo OK/ATTENTION/STALE/NOT_CONFIGURED — `BackupStatusAssessor.java:17-40`).

---

## 5. Creación y edición académica — quién y cómo

### 5.1 Reparto de roles (clave para el prototipo)

| Acción | Quién la hace en la UI | Evidencia (ruta/permiso) |
|---|---|---|
| Crear/editar **carrera**, plan, materias del plan, correlativas, electivas | **Administrativo** (permiso `academicstructure.manage_programs`) | rutas `gestion-academica/carreras/nueva|:id|:id/editar` con `roles: ['administrativo']` en `FE/features/academic-structure/routes.jsx:34-36`; `BE/academicstructure/controller/ProgramController.java:47,53`; `CurriculumPlanController.java:69,80,105`; `ProgramSubjectController.java:38,44,75,94`; `ElectiveGroupController.java:34-68` |
| Crear/editar **curso** y módulos | **Administrativo** (`manage_courses`) | `…/routes.jsx:37-39`; `CourseController.java:80-86`; `CourseSubjectController.java:33-39` |
| Crear/editar **materia** y enviarla a aprobación | **Administrativo** (`manage_subjects`) | `…/routes.jsx:31-33`; `BE/academicstructure/controller/SubjectController.java:36-48` |
| **Aprobar/rechazar materia** | **Director** (`review_subject`, solo-Director por migraciones) | `…/routes.jsx:41` (`DirectorSubjectReview`); `SubjectController.java:53-60` |
| Crear **ciclo** + comisiones, enviarlo a aprobación | **Preceptor** (ruta); permiso también del Administrativo pero **sin ruta** | `…/routes.jsx:48` (`nuevo-ciclo`, `roles: ['preceptor']`); `FE/features/academic-structure/pages/PreceptorOfertaAcademica.jsx:138` (`basePath !== '/director'` oculta el botón); `AcademicOfferingCycleController.java:84,107,114` |
| **Aprobar/rechazar ciclo** | **Director** (`review_offering_cycle`) | `…/routes.jsx:29-30`; `AcademicOfferingCycleController.java:121,128` |
| Períodos, ventanas de inscripción | Preceptor, Administrativo, **Director** | `…/routes.jsx:49-51`; `TermController.java:65-116` |
| **Feriados** | Administrativo, Subdirector y, desde E62 (DC-89, app#2633), el Director; ya está en el prototipo del Director (`#feriados`) | `…/routes.jsx:40`; `HolidayController.java:45-60` |
| Activar/desactivar carrera, publicar en catálogo | Administrativo (permisos "sensibles") | `ProgramController.java:60,67,81` |
| Aulas, rangos de turnos, cohortes, preceptores responsables | Preceptor/Administrativo según permiso | `ClassroomController.java:55`; `ShiftRangeController.java:35`; `ProgramCohortController.java:43-62` |

> Nota: el Director tiene **todos los permisos por defecto** (V515 le siembra cada fila de `permission`: `MIG/V515__director_permission_grid_seed.sql:12-15`), así que **el API le permite crear carreras/materias**; pero **la UI del Director no tiene esas rutas**. Si el dueño quiere que el Director las cree, hay que **agregar rutas Director** (o permitir `roles: ['administrativo','director']`) — hoy es una decisión de producto no tomada.

### 5.2 Carrera — campos y validaciones (wizard de 2 pasos "Datos básicos" → "Contenido académico")

`FE/features/academic-structure/pages/CarreraWizard.jsx:22-25,91-260`; validaciones `FE/features/academic-structure/lib/offeringForm.js:20-41`:
- Paso 1: **Nombre** (obligatorio); **Duración en años** (entero 1–10, obligatoria); **Nivel** (Sin especificar / Pregrado / De grado / Posgrado / Extensión / Diplomatura, `:27-34`); **Modalidad** (`TEACHING_MODE_OPTIONS`).
- Paso 2: **Créditos requeridos** (obligatorio, entero ≥ 0), **Cuota mensual** (obligatoria, > 0), **Matrícula** (obligatoria, > 0), **Horas requeridas** (opcional, entero ≥ 0), **Perfil del egresado** (texto), **Requisitos de admisión** (texto). Moneda fija ARS (`:161-162`).
- Al crear navega a `/administrativo/gestion-academica/carreras/:id` (`:169`). Guard de cambios sin guardar (`:282`). Error de guardado inline.
- Detalle de carrera (pestañas **Plan de estudios / Versiones / Años lectivos / Cohortes**, `CarreraDetalle.jsx:474-477`): materias del plan con correlativas, quitar/volver a agregar; acciones "Desactivar carrera" y "Retirar del catálogo" (`:630,640`); plan vacío tiene estado propio (`:568`).
- **Cohortes con facturación apagada** (app, E7): «Nueva cohorte» abre un panel lateral con Ciclo lectivo, Semestre de ingreso, fechas de admisión y cursada y Responsable opcional, sin datos de dinero; sin ciclos cargados ofrece «Ir a ciclos lectivos»; el conflicto «ya existe» y los errores por campo se muestran dentro del panel. Con facturación completa el mismo panel rotula el selector «Cobro» y suma el descuento de ingreso. En modo espejo no hay alta. El acceso «Nueva cohorte» del inicio de Gestión académica sigue apareciendo solo con facturación completa.
- **Versiones del plan**: crear versión (Nombre obligatorio, **Inicio de vigencia** obligatorio, "Copiar de"; nace como borrador), activar, vencer (`components/plan-versions/CreatePlanVersionDialog.jsx:23-24,53-78`; `CurriculumPlanController.java:85-93`). **Títulos intermedios** del plan: alta/edición/baja (`CurriculumPlanIntermediateTitleController.java:41-64`, permiso que tiene Director y **Subdirector**, no Administrativo — `MIG/V571…sql:39`).

### 5.3 Materia — wizard de 4 pasos

`FE/features/academic-structure/pages/AdministrativoSubjectWizard.jsx:41-44`: **Identificación → Detalle programático → Dictado y evaluación → Aprobación**.
- Campos: **Código** (obligatorio, máx. 4 caracteres; se bloquea una vez aprobada la materia, `:228-243`), **Nombre** (obligatorio), **Horas semanales teóricas** (al menos un tipo de horas obligatorio) y **prácticas**, **Descripción**, **Tipo de materia** (`periodType`, obligatorio — `PERIOD_TYPE_OPTIONS`), **Modalidad de calificación** (obligatoria: Numérica / Aprobado-Desaprobado, `DirectorSubjectReview.jsx:19-22`), **Intentos máximos de examen final** (vacío = un solo intento regular, `:333`), **Esquema de evaluación** (obligatorio y válido para poder enviar, `:181`), y **Bloqueo por deuda** propio de la materia (§6.3).
- Estados: `DRAFT → PENDING_APPROVAL → ACTIVE | REJECTED`, más `INACTIVE` (`BE/academicstructure/entity/SubjectStatus.java:3-9`). Se edita solo en DRAFT/REJECTED (`Subject.java:79-87`); no se puede cambiar el código si ya no es borrador.
- Revisión del Director (`DirectorSubjectReview.jsx`): lista "Pendientes de aprobación" con buscador por nombre/código, fila con código, nombre, modalidad, resumen de evaluación y descripción, botones **Rechazar** (modal con **motivo obligatorio**, `:160-166`) y **Aprobar**; vacío "Sin materias pendientes"; error "Error al cargar materias"; toasts de éxito/falla.
- Banco de materias del Administrativo (`AdministrativoSubjects.jsx:457-518`): pestañas **Banco de materias / Carreras / Cursos / Oferta académica** con columnas Código, Nombre, Horas, Calificación, Estado.

### 5.4 Correlativas y co-requisitos

`FE/features/academic-structure/pages/PanelCorrelativas.jsx`: agregar correlativa eligiendo materia del plan + **Condición** (Aprobada / Cursada regular o aprobada, `:23-24`) + (campo numérico "Ej. 4", probablemente año/ciclo — no verificado qué mide); agregar co-requisito; quitar. Errores: correlativa circular (`CIRCULAR_PREREQUISITE`, `:34`), duplicada, inválida (`BE/academicstructure/exception/CircularPrerequisiteException.java`, `PrerequisiteAlreadyExistsException.java`, `InvalidPrerequisiteException.java`); no se puede desactivar una materia que es correlativa de una activa (`SubjectIsPrerequisiteOfActiveSubjectException.java`). Endpoints `ProgramSubjectController.java:73-106`.

### 5.5 Ciclo y comisiones (aprobación DRAFT → PENDING_APPROVAL → APPROVED / REJECTED)

- Estados: `DRAFT, PENDING_APPROVAL, APPROVED, REJECTED, CLOSED` (`BE/academicstructure/entity/AcademicOfferingCycleStatus.java:3-9`). Editable solo en DRAFT/REJECTED (`AcademicOfferingCycle.java:55-57`); enviar → PENDING_APPROVAL (`:71-76`); el Director aprueba (guarda quién y cuándo) o rechaza con motivo (`:79-93`); aprobado = abierto a inscripción (`:63-65`); decisiones con clave de idempotencia (`:104-120`).
- Wizard **"Alta de ciclo académico"** de 3 pasos **Período → Comisiones → Resumen** (`PreceptorNuevoCiclo.jsx:36-40,709`), botón final "Enviar a aprobación" (`:638`). Error "alreadyInProgress" si ya hay un ciclo en curso (`:286`).
- **Comisión** (`PreceptorNuevoCiclo.jsx:312-460`): Nombre/turno, **Cupo** (≥ 1 y **no mayor a la capacidad del aula**, `:331-334`), **Docente titular**, **Día**, **Horario inicio/fin** (fin > inicio, `:328-330`), **Aula**, **Régimen de asistencia** (`AttendanceRegimeField`: "Sin límite" o un % de 0–100; 0 % = "cualquier inasistencia injustificada deja libre"; 100 % = nunca libre; ejemplo en 40 clases — `FE/features/academic-structure/attendanceRegime.js:11-48`). No se puede abrir comisiones de una materia en DRAFT (`:362`, `SubjectNotOpenableForSectionsException`).
- Revisión del Director (`DirectorOfertaCicloDetalle.jsx`): tabla de comisiones con pill **"Cruce"** (conflicto de horario/aula, `:49,114-127`), aviso "Hay N cruces para revisar antes de aprobar"; **aviso de "no está listo"** si hay comisiones sin preceptor (`:132-165`); botones **Aprobar ciclo** (con confirmación "¿Aprobar el ciclo?") y **Rechazar** (modal con motivo; "Preceptoría recibe este motivo para corregir y volver a enviar", `:308-336`). Estados de error: falla de conflictos con Reintentar (`:284-287`), ciclo ya decidido (`:278`).
- Cambios de horario de una comisión ya aprobada: **pedido de modificación** (Preceptor/Administrativo) y aprobación por el Director (panel `SectionScheduleApprovalsPanel` en Aprobaciones, `DirectorAprobaciones.jsx:132`; `AcademicOfferingCycleController.java:148-164`).
- Prototipo: tiene `newcycle` en Oferta académica ("Iniciar alta de ciclo", `index.html:1858-1865`) y una pantalla de aprobaciones con tipos `oferta` y `horarios`; pero el Director **no puede crear ciclos** en el código (§5.1).

### 5.6 Prototipo vs real en lo académico

- Prototipo `FORMS.newsubject` (`index.html:2691`): diálogo de 3 campos (Nombre, Carrera, Carga horaria 10–999) y alta inmediata. Real: wizard de 4 pasos, circuito de aprobación y no es del Director.
- Prototipo no tiene: alta de carrera, plan de estudios/versiones, correlativas, cohortes, años lectivos, esquema por materia con evaluación ni bloqueo por deuda por materia editable.

---

## 6. Configuración del instituto — dónde vive cada valor

### 6.1 Resumen

| Tema | Dónde se configura hoy | Rol | Evidencia |
|---|---|---|---|
| Plazo para justificar inasistencias (0–60 días hábiles) | Ajustes del instituto | Director | `FE/features/institution/institutionSettings.js:3-13`; `BE/identity/dto/AcademicSettingsRequest.java:8` |
| Plazo para configurar la evaluación (1–120 días corridos) | Ajustes del instituto | Director | `institutionSettings.js:14-23`; `AcademicSettingsRequest.java:9` |
| Avisos no urgentes por email (on/off) | Ajustes del instituto | Director | `institutionSettings.js:24-32` |
| **Vigencia de "aprobación pendiente" (1–20 años)** | **Solo API; la pantalla lo arrastra sin mostrarlo** | — | `AcademicSettingsRequest.java:10` (rango); `institutionSettings.js:44,68` (se envía pero no hay campo en `SETTING_FIELDS`) |
| % máximo de inasistencias | **Por comisión**, al crearla | Preceptor (alta de ciclo) | §6.2 |
| Umbral de deuda para bloquear | Bloqueo por deuda (+ por materia) | Director (regla general y por materia) | §6.3 |
| Medios de pago, avisos de facturación | Medios de pago | Director edita; Administrativo solo lectura | §6.4 |
| Modo de facturación (OFF / MIRROR / FULL), facturación fiscal, analytics, billing externo, medios de pago habilitados | **Plataforma** | `platform_admin` (no Director) | `BE/shared/module/BillingMode.java:3-6`; `BE/platform/model/FeatureCode.java:7-14`; `BE/platform/controller/PlatformFeatureController.java:50-71`; `application.properties:258` (`platform.provisioning.initial-billing-mode=OFF`) |
| Recargos por mora (días de gracia, tasa diaria %, suspensión por días y por cantidad de documentos, bloquear inscripciones nuevas con vencidas, vencimiento de la nota de débito, congelar recargos en baja, protección de comprobante pendiente 10 días hábiles, cobro de recargos on/off, vigente desde) | **Solo API, sin pantalla** | Director (`billing.set_late_payment_settings`, fijo al Director) | `BE/billing/controller/LatePaymentSettingsController.java:30-40`; `BE/billing/dto/CreateLatePaymentSettingsRequest.java:10-16`; `BE/billing/configuration/domain/LatePaymentTerms.java:14-17,30`; grep de `dailyLateFee|gracePeriodDays|suspensionAfter` en `frontend/src` sin resultados |
| Datos bancarios de cobro (alias, CBU, titular), QR, `mpEnabled` | **Solo API, sin pantalla** (la app solo lee para el alumno) | Director (`billing.manage_payment_gateway`, fijo) | `BE/billing/dto/UpdatePaymentGatewayConfigRequest.java:6-10`; `BE/billing/controller/PaymentGatewayConfigController.java:54-69`; lectura en `FE/hooks/useBilling.js:92-93` |
| Ventanas de inscripción | Por **período** (Períodos) y por **año lectivo/cohorte** (Años lectivos) | Director/Administrativo/Preceptor | §5.1, §2 #4 |
| Plantillas de cobro anual, opciones de plan de pago, promociones, versiones de precio, términos del pago anual | Precios / Descuentos / Términos del pago anual / Años lectivos | Director (varios permisos "fijos al Director") | `MIG/V431…sql:1-12`; `FE/features/billing/routes.jsx:65-67,74-75` |
| WhatsApp por API (encender/apagar, tope diario, plantillas aprobadas, historial) | WhatsApp | Director (lectura también Administrativo si se delega) | `FE/features/institution/whatsapp/WhatsAppApiPage.jsx:67-68,81`; `BE/platform/controller/WhatsAppApiSettingsController.java`; permisos `platform.change_whatsapp_settings` etc. |
| Alta de usuarios de staff y roles | Personal; Roles y permisos | Director crea **Administrativo y Subdirector**; Administrativo/Subdirector crean **Docente y Preceptor** | `FE/features/identity/staffRoles.js:9-13`; `BE/identity/specialist/StaffRoleAssignmentPolicy.java:20-21` |
| Grilla de permisos por rol | Roles y permisos | **Solo el Director edita** (`manage_permission_grid` fijo); Subdirector la ve en solo lectura | `FE/features/permissions/pages/PermissionsPage.jsx:134,300`; `BE/identity/controller/PermissionController.java:33-46`; `MIG/V534…sql:11` |

El prototipo agregó a Ajustes (`index.html:2221-2237`) campos que **no existen** en el código: "Máximo de inasistencias permitido", "Resumen semanal a Dirección", "Hora de envío de avisos", "Día de vencimiento de la cuota", "Recargo por mora (0–30 %)". No encontré equivalentes en la API de ajustes (`AcademicSettingsRequest`); el recargo y el vencimiento viven (si existen) en la configuración de facturación versionada. **No verificado** dónde se define el "día de vencimiento de la cuota" en el código.

### 6.2 % máximo de inasistencias — el detalle

- Es un atributo **de cada comisión** (`SubjectSection`/`CourseSubjectSection.maxAbsenceRate`): `BE/academicstructure/service/CycleSectionAbsenceLimitAssigner.java:11-17`; se recibe en `CreateCycleSectionRequest.maxAbsencePercent` (opcional, `…dto/CreateCycleSectionRequest.java:19`) y en `UpdateSectionRequest.maxAbsencePercent` (`…dto/UpdateSectionRequest.java:10`). Opcional: sin valor = "Sin límite".
- UI: solo en el alta de comisión del wizard de ciclo (`PreceptorNuevoCiclo.jsx:~345,~452`, `AttendanceRegimeField`). `FE` no tiene otro uso de `AttendanceRegimeField` (grep).
- No existe un valor global ni por materia en `application.properties` (grep "absence|inasist" sin resultados) ni en `AcademicSettingsRequest`.
- Lo consumen "Alumnos en riesgo" y el cierre de comisión ("libre por inasistencias"): `BE/attendance/api/SectionFreeByAbsencesFinder.java`, `BE/attendance/specialist/AttendanceRiskCalculator.java`.
- Para cumplir lo que dice el dueño habría que **definir** si el valor de Ajustes es un **default** que hereda cada comisión nueva (cambio de backend + UI) o un valor único. Es **feature futura**.

### 6.3 Umbral de deuda para el bloqueo (equivale a "cantidad de cuotas impagas")

Pantalla `/director/bloqueo-por-deuda` (solo Director, `FE/features/billing/routes.jsx:74`; lectura `billing.read_debt_block_rules`, edición `billing.change_debt_block_rules`, fijos al Director):
- **Dos contextos**: "Anotarse a materias" y "Rendir finales" (`debt-block/debtBlockLabels.js:1-4`).
- Por contexto: **switch** "Bloquear la inscripción cuando hay documentos vencidos"; **"Documentos vencidos permitidos"** entero **0–120** (`DebtBlockRulesPage.jsx:26,36-43`; 0 = hay que estar al día; "con exactamente el tope se permite; con más, se rechaza", `:103`); **"Qué documentos cuentan"**: todo vencido, o solo algunos de 8 tipos (cuotas mensuales, pago anual anticipado, matrícula, derecho de examen, materia recursada, emisión de título, otros cargos administrativos, recargos por mora — `debtBlockLabels.js:8-17`).
- Flujo: editar → "Revisar cambios" → tabla de cambios + **motivo obligatorio** (máx. 500) que queda en auditoría → "Guardar regla" (`:143-181,212-224`).
- Aviso warning cuando la facturación no está en FULL: "estas reglas se guardan pero hoy no bloquean ninguna inscripción" (`:231-235`); el PUT exige `minMode = FULL` (`BE/billing/debtblock/controller/DebtBlockController.java:62-64`).
- **Regla propia por materia**: en el wizard de materia, para cada contexto "Usar la regla general / Bloquear con su propio tope / Nunca bloquear" con tope 0–120; **solo Dirección puede cambiarlo** (`FE/features/academic-structure/components/SubjectDebtBlockFields.jsx:5-14,29-44,52-62`; `BE/academicstructure/exception/SubjectDebtBlockChangeForbiddenException.java`).
- **Habilitaciones por alumno** (excepciones): otorgar/revocar desde el legajo del alumno (pestaña Financiero), con motivo; un delegado crea una solicitud que el Director aprueba (HTTP 202); **si la otorgó el Director o Subdirector, solo ellos pueden revocarla** (`BE/billing/debtblock/controller/DebtBlockController.java:69-95`; `DebtBlockExceptionManager.java:92`; `FE/features/billing/debt-block/DebtBlockExceptionsSection.jsx:168-215`).
- Además, en Años lectivos hay flags por carrera "Bloquea inscripción a materias / mesas / pedido de certificados" (§2 #4) y en mora el parámetro `suspensionAfterInvoiceCount` (API sin pantalla, §6.1).
- Prototipo `vDebt` (`index.html:2256-2280`): ya tiene las dos tarjetas; **difiere** en: tope máximo 12 (real 120), solo 3 tipos de documento (real 8), tabla "Reglas por materia" **solo de lectura** con edición simulada por toast ("En el prototipo no hay edición por materia"). No tiene la rama "Nunca bloquear" ni el flujo de habilitaciones por alumno.

### 6.4 Mercado Pago / "tarjeta" — capas de encendido

1. **Plataforma**: feature `PAYMENT_METHOD_GATEWAY` encendida por el dueño de la plataforma (`BE/platform/model/PaymentMethodCode.java:8-10`; `FeatureCode.java:10`; `PlatformInstituteController.java:62`). Si no está, "Pasarela online" muestra pill "No habilitado" con la ayuda "Lo habilita el dueño de la plataforma" (`FE/features/billing/payment-methods/PaymentMethodsTab.jsx:6,11-34`).
2. **Instituto (Director)**: toggle en `/director/medios-de-pago` (efectivo, transferencia, pasarela online, y el interruptor general "Avisos de facturación"); cada cambio abre diálogo con diff y motivo (5–500 caracteres — `paymentMethods.js:4-5`), con control de versión (error 409 `STALE_INSTITUTE_SETTING_VERSION`) y regla **"no se puede desactivar el último medio digital mientras haya cobros online abiertos"** (`LAST_DIGITAL_PAYMENT_METHOD_REQUIRED`, `paymentMethods.js:54-76`). Pestaña **Auditoría** solo para el Director. El Administrativo ve la pantalla en solo lectura ("Los cambios los hace el director", `PaymentMethodsTab.jsx:46-50`). Efectivo no es "digital" (`PaymentMethodCode.java:8`).
3. **Efectivo**: la pasarela solo cuenta si `billingMode == FULL && platformEnabled && instituteEnabled` (`BE/platform/api/PaymentMethodAvailability.java:36-39`).
4. `mp_enabled` en la config de pasarela (`UpdatePaymentGatewayConfigRequest.mpEnabled`) lo usa el flujo del alumno para mostrar/ocultar "pagar online" (`FE/features/billing/pages/AlumnoPagarOnline.jsx:17`, `AlumnoPagarSeleccion.jsx:67`); **no hay pantalla para editarlo**. No verificado cómo se relaciona con el toggle del punto 2 (dos flags aparentemente solapados).
5. **Credenciales por entorno**: `MP_ACCESS_TOKEN`, `MP_WEBHOOK_SECRET`, timeouts (`application.properties:188-195`).

Prototipo `vPay` (`index.html:2282-2300`): switch "Pasarela online" **deshabilitado** con la razón "Falta conectar la cuenta de Mercado Pago. Pídele a soporte…". Es consistente con el código en espíritu (capa 1), pero el motivo real que ve el Director es "No habilitado… Lo habilita el dueño de la plataforma".

---

## 7. SUBDIRECTOR — pantallas y diferencias

**Fuente: código (no hay inventario ni capturas del Subdirector; no hay cuenta de demo).** Todo lo siguiente es "por código", salvo lo marcado "por migraciones" (permisos por defecto) o "no verificado".

### 7.1 Cómo se arma el rol

- El Subdirector **hereda todos los permisos del Administrativo**: `BE/shared/permission/RoleInheritance.java:11-12`; en el router hereda todas las rutas del Administrativo salvo las marcadas `excludeSubdirector` (`FE/routes/featureRoutes.jsx:49-55`).
- Menú: `FE/routes/roleMenu.js:127` → menú del Administrativo **menos "Emitir por excepción" y "Preceptores", más "Roles y permisos"**. Agrupación: `roleMenu.js:224-237`. Hoy son **37 entradas (36 visibles + "Corridas de facturación" oculta)**: 38 del Administrativo − 2 + 1. El "35" del orquestador sale del inventario (36 del Administrativo capturadas, sin "Contactos" ni "Reportes") − 2 + 1 = 35; con #2128 y Reportes son 37. Test que lo fija: `FE/routes/subdirectorRole.test.jsx:35-60`.
- Layout `SubdirectorLayout` = `RoleShell titulo="Subdirector"` con `topNav="wide"` (`FE/layouts/SubdirectorLayout.jsx:8-11`). Si un Subdirector abre un link `/administrativo/...` lo redirige al mismo path bajo `/subdirector` (`subdirectorRole.test.jsx:75-83`).

### 7.2 Lista de pantallas del Subdirector (rutas `/subdirector/<slug>`)

Inicio (propio: `SubdirectorInicio`, `FE/features/workspace/routes.jsx:21-22`, `StaffHome.jsx:14-15`, distinto del inicio del Administrativo) · alumnos · personal · solicitudes-de-ingreso · inscripciones/listas-de-espera · crm/resumen · crm/tablero · crm/interesados · crm/mis-tareas · crm/contactos · crm/presupuesto · mesas-de-examen · cierres-de-comision · facturacion · simulador-de-cuota · descuentos · precios · recordatorios-de-pago · medios-de-pago · corridas-de-facturacion (oculta) · emision-mensual · aprobaciones · egresos-por-verificar · egresos · plantilla-de-certificados · firmantes · financiero · constancias · reportes (+ matriz-de-estados) · solicitudes-de-asistencia · asistencia/en-riesgo · gestion-academica · periodos · feriados · comunicaciones · invitaciones · **permisos** (agregada). Subpantallas heredadas: detalle de personal/alumno, alta de alumno, borradores de emisión, etc. (rutas `roles: ['administrativo',…]` de §2.1).

### 7.3 Qué difiere

| Aspecto | Director | Administrativo | Subdirector | Evidencia |
|---|---|---|---|---|
| Menú | 46 entradas, incluye Ajustes, WhatsApp, Importación, Auditoría, Backups, Bloqueo por deuda, Términos pago anual, Esquemas, Oferta académica, Reuniones informativas | 38 | 37: como Administrativo sin Emitir por excepción ni Preceptores, + Roles y permisos | `roleMenu.js:50-89,127,128-175` |
| Roles y permisos | Lee y **edita** la grilla | No la ve | **Solo lectura** (ve la pantalla, no puede guardar: 403 "No se guardó nada") | `permissions/routes.jsx:7`; `PermissionsPage.jsx:134,300`; `PermissionController.java:33-46`; `MIG/V534…sql:11` (solo `read_permission_grid`) |
| Ajustes del instituto, Auditoría, Backups, WhatsApp, Importación inicial, Bloqueo por deuda, Términos pago anual, Esquemas de evaluación, Reuniones informativas, Oferta académica | Sí | No | **No** (rutas solo `director`) | `institution/routes.jsx:9-10`, `audit/routes.jsx:8`, `backups/routes.jsx:8`, `data-import/routes.jsx:12-15`, `billing/routes.jsx:74-75`, `evaluation/routes.jsx:32`, `informative-sessions/routes.jsx:11`, `academic-structure/routes.jsx:44-47` |
| Aprobaciones | Bandejas: egresos, excepciones, config. evaluación, oferta, notas, facturación | Bandeja de facturación (`aprobaciones`, `billing.read_authorization_requests`) | Igual que Administrativo **+ "Notas por publicar"** (puede autorizar o devolver las notas que envían los docentes) | `billing/routes.jsx:78-79`; `screenPermissions.json:13-22`; `evaluation/routes.jsx:36`; `MIG/V552…sql:6`; notificación al Subdirector `BE/notification/domain/NotificationTopic.java:21` |
| Aprobar materias y ciclos, config. de evaluación, egresos, excepciones | Sí | No | **No** (permisos solo-Director por migraciones: `review_subject`, `review_offering_cycle`, `graduation.approve_request`, `certificate.exceptions_approve`, etc.) | por migraciones; "no verificado" contra DB real |
| Operaciones de dinero (nota de crédito, anulación, reembolso, habilitación de deuda) | Se aplican **directo** | Crean una **solicitud que el Director aprueba** | Se tratan **como Director** (`requestedByDirector = Director o Subdirector` → sin aprobación) | `BE/billing/payment/operation/IssueRefundCommand.java:13-15`; `BE/billing/note/domain/IssueCreditNoteCommand.java:13-16`; `BE/billing/payment/service/RefundOperationRunner.java:44`; `BillingActorResolver.java:28`. Pero ojo: permisos "fijos al Director" (correr facturación, emitir mensuales a mano, plantillas de cobro, promociones, mora, pasarela, términos anuales, revocar aprobación de pago, decidir solicitudes, topes de presupuesto CRM) **no se le pueden delegar** (`MIG/V431…sql:1-12`; `docs/release/permission-modes-runbook.md:166`) |
| Habilitaciones por deuda | Otorga y revoca todas | Otorga (o pide); no puede revocar las del Director | Revoca las otorgadas por Director/Subdirector | `DebtBlockExceptionManager.java:92` |
| Emitir constancia por excepción (deuda) | Sí | Sí | **No** salvo delegación por grilla | `graduation/routes.jsx:29` (`excludeSubdirector`); `BE/graduation/debtexception/controller/package-info.java:2` |
| Preceptores (cobertura) | Sí | Sí | **No** | `academic-structure/routes.jsx:43` (`excludeSubdirector`) |
| Alta de personal | Crea **Administrativo y Subdirector** | Crea Docente y Preceptor | Crea Docente y Preceptor (nunca Subdirector/Director) | `staffRoles.js:9-13`; `StaffRoleAssignmentPolicy.java:20-21`; `subdirectorRole.test.jsx:103-121` |
| Títulos intermedios del plan | Sí | No | **Sí** (permiso propio) | `MIG/V571…sql:39`; `CurriculumPlanIntermediateTitleController.java:41-64` |
| Reportes | Sí (+ configura firmantes) | Sí (firmantes solo lectura) | Sí (hereda) | `reports/routes.jsx:10-17` |
| Gestión académica | Revisión de materias | Creación de carreras/cursos/materias | Igual que Administrativo (crea) | `academic-structure/routes.jsx:31-41` |
| Inicio | `DirectorInicio` | `AdministrativoInicio` | `SubdirectorInicio` (reusa `useAdministrativeHomeCards('subdirector')`) | `workspace/routes.jsx:20-22`; `StaffHome.jsx:14-15` |

**Qué se sabe por qué fuente**
- Por código (lectura de rutas, menú, tests): menú, rutas heredadas/excluidas, Roles y permisos (solo lectura), "Notas por publicar", autoaprobación de dinero, alta de personal.
- Por migraciones (default, editable en la grilla): qué permisos tiene el Subdirector (hereda Administrativo + `read_permission_grid` V534, `authorize_grade_publication` V552, `manage_intermediate_titles` V571). La grilla es editable, por lo que **en producción puede diferir**.
- Por captura: **nada** (no hay capturas del Subdirector).
- No verificado: cómo se ve `SubdirectorInicio` en datos reales (tarjetas exactas); el comportamiento 403 de cada acción de solo-Director para el Subdirector (se asume por permisos, sin ejecutar); si "Notas por publicar" del Subdirector depende de que el módulo de notas esté "enabled" (`DirectorAprobaciones.jsx:85` muestra el contador solo si `gradesQuery.data.enabled`).

---

## 8. Tabla final: Faltantes del prototipo del Director

Complejidad: **S** = pantalla/lista o diálogo con datos fijos (≈ medio día de diseño); **M** = pantalla con filtros/estados o wizard corto; **L** = wizard multi-paso, varios roles o varias subpantallas con reglas.

| # | Pantalla / flujo faltante | Por qué importa | Existe en el código | Compl. | Datos de ejemplo necesarios | Flujos puntuales asociados |
|---|---|---|---|---|---|---|
| 1 | **Reportes** (catálogo) | El dueño lo llama "reportes"; hoy el menú real tiene esta entrada y el prototipo no. Honestidad: solo 1 de 26 está disponible | Sí (`/director/reportes`) | S | 4 categorías, 26 reportes con 1 "Disponible" y 25 "Próximamente" (nombres de `ReportType.java:7-32`) | "Elegir un reporte y exportarlo en PDF o planilla" |
| 2 | **Matriz de estados por materia** + exportar + firmantes | Es el único reporte real con exportación; el Director es el único que configura firmantes | Sí | L | 1 carrera con 2 planes, ~12 alumnos × ~10 materias con los 6 estados, cohortes y año de ingreso; 2 firmantes disponibles | "Ver qué alumnos tienen finales pendientes de la carrera X y exportarlos a PDF/planilla"; "Cambiar quién firma los reportes" |
| 3 | **Financiero completo** (reemplazar el simplificado): 3 KPIs del mes + 3 KPIs "Hoy", pestañas Cobranza/Emisión con 8 paneles (gráfico + tabla), filtros Mes/Moneda/Período/Tipo de factura/Oferta, tabla de deudores, link a Años lectivos | Es lo que el dueño llama "reportes financieros que ve el Director" | Sí | L | 12 meses de series por panel (pago a término %, avisos por canal/tipo/72 h, deuda por 4 tramos, comprobantes, emisión por tipo, descuentos por 6 tipos, vencidas, recargos), 2 monedas, 3-4 ofertas, ≥10 deudores con antigüedad y monto | "Ver la morosidad del mes"; "Ver cuánto se cobró a término"; "Filtrar por carrera"; "Ver quién debe más y abrir su legajo" |
| 4 | **Exportaciones/morosidad exportable/campañas de cobranza** (la proyección ya existe como pestaña del Financiero) | El dueño pide "todos los reportes financieros"; en el código **no existen** (salvo la proyección en pantalla) | **No** (feature futura; spec de campañas Épica 12 sin código) | — (definir) | — | Decidir alcance antes de diseñar (§9 P1) |
| 5 | **Años lectivos** (config de cobro por carrera) | Es configuración financiera por carrera propia del Director | Sí | M | 2-3 carreras; plantilla con 1 y 2 matrículas; cronograma de 5 hitos; diff de cambios | "Configurar el cobro de matrícula de una carrera" |
| 6 | **Backups** — corregir el prototipo a lo real: KPIs (último completo, pérdida posible vs objetivo, fallos seguidos), tabla por nivel (Del día/Diaria/Semanal/Trimestral/Pre-release) con Verificación, prueba de restauración semanal, disco con umbrales, alertas 30 d, "Qué se respalda", "Cómo restaurar" (técnico); estados OK/ATENCIÓN/SIN NOTICIAS/SIN CONFIGURAR; **quitar "Hacer backup ahora"** | El prototipo hoy contradice el código | Sí (solo lectura) | M | 5 filas de niveles con tamaños, 1 dañada y 1 sin verificar; 1 prueba aprobada y 1 fallida; disco al 8 % y 3 %; 3 alertas | "Revisar si anoche hubo backup"; "Saber qué hacer si hay que restaurar" |
| 7 | **Backups configurables** (cron, retención, destino S3, cifrado, backup manual, restauración) | Pedido explícito del dueño ("muchas configuraciones") | **No** (hoy es solo env del servidor; ver §4.2) | L | Requiere diseño nuevo: programación, retención diaria/semanal/trimestral, destino local/S3, estado del cifrado, historial | "Configurar un backup" — **definir con el dueño si es feature nueva** (§9 P2) |
| 8 | **Carrera: alta, edición, detalle** (2 pasos + detalle con 4 pestañas) | Pedido del dueño; hoy la hace el Administrativo | Sí (rol Administrativo; Director no) | L | Carrera tipo "Licenciatura en Enfermería", 3 años, nivel, modalidad, 180 créditos, cuota $48.000, matrícula $95.000, perfil y admisión; plan con 12 materias | "Crear una carrera nueva con materias y correlativas" |
| 9 | **Plan de estudios y versiones**, **títulos intermedios** | Sin esto la carrera no tiene materias | Sí | M | 2 versiones (una vigente, una borrador), 1 título intermedio | "Crear una nueva versión del plan y activarla" |
| 10 | **Materia: alta (wizard 4 pasos) y revisión del Director** (aprobar/rechazar con motivo) | Pedido del dueño; el prototipo muestra un alta de 3 campos que no existe | Sí (alta: Administrativo; revisión: Director) | L | 5 materias en estados DRAFT/PENDING/ACTIVE/REJECTED; 1 con evaluación numérica y otra aprobado/desaprobado; 1 con regla de deuda propia | "Aprobar una materia nueva"; "Rechazar una materia con motivo" |
| 11 | **Correlativas y co-requisitos** | Reglas de integridad del plan | Sí | M | Materia con 2 correlativas (aprobada / cursada regular), 1 co-requisito, intento de ciclo circular | "Cargar las correlativas de una materia" |
| 12 | **Ciclo: alta (3 pasos) y aprobación del Director** (cruces, sin preceptor, aprobar con confirmación, rechazar con motivo) | Flujo DRAFT→PENDING→APPROVED/REJECTED que el dueño mencionó | Sí (alta: Preceptor; aprobación: Director). El Director no crea | L | Ciclo con 6 comisiones; 2 cruces de aula/horario; 1 comisión sin preceptor; 1 rechazo con motivo | "Aprobar el ciclo 2027"; "Rechazar un ciclo por cruces" |
| 13 | **Comisión: cupo, horario, aula, docente, % máximo de inasistencias** | Aquí se define hoy el % de inasistencias | Sí | M | Aulas con capacidad, docentes, régimen "Sin límite"/25 %/0 %/100 % | "Crear comisiones con 25 % de inasistencias" |
| 14 | **Períodos: alta/edición con ventana de inscripción** y abrir/cerrar/restablecer | "Ventanas de inscripción" mencionadas | Sí (existe lista; falta formulario real) | M | Período 2027 1.er cuatrimestre con inscripción obligatoria; ventana abierta/cerrada/override | "Abrir la inscripción del primer cuatrimestre" |
| 15 | **Ajustes del instituto — alinear**: dejar solo 3 campos reales o decidir cuáles son features nuevas | El prototipo agrega 5 campos inexistentes | Parcial (3 campos) | S | Los 3 valores reales; opcional: vigencia de aprobación pendiente (1–20 años, hoy oculto) | "Cambiar el plazo de justificación" |
| 16 | **% máximo de inasistencias en Ajustes** | Afirmación del dueño | **No** (hoy por comisión) | M | Decisión: default global heredado por comisiones nuevas | "Definir el máximo de inasistencias" — ver §9 P3 |
| 17 | **Bloqueo por deuda — alinear**: tope 0–120, 8 tipos de documento, regla por materia editable, habilitaciones por alumno, "Nunca bloquear" | El dueño dice "cantidad de cuotas impagas" | Sí | M | Reglas por contexto; 3 materias (general / propio / nunca); 2 habilitaciones vigentes | "Subir el tope de cuotas impagas a 2" |
| 18 | **Recargos por mora** (días de gracia, tasa diaria, suspensión, etc.) | El prototipo lo muestra como "Recargo 0–30 %" en Ajustes | **Solo API, sin pantalla** | M (si se diseña) | Gracia 5 d, tasa diaria 0,1 %, suspensión a 30 d / 3 documentos | "Configurar recargos" — ver §9 P4 |
| 19 | **Medios de pago — alinear motivo y reglas**: "No habilitado… lo habilita el dueño", diálogo con motivo 5–500, error de último medio digital, conflicto de versión; datos bancarios/QR (sin pantalla real) | Mercado Pago "se enciende por configuración" | Sí (toggles); datos bancarios solo API | M | Estados: gateway no habilitado en plataforma; gateway activo con cobros online abiertos | "Encender Mercado Pago en producción" |
| 20 | **Contactos (CRM)** | Entrada nueva del menú | Sí | S | 8-10 contactos (llamada/mensaje/visita) con interesado, atendió, fecha | "Ver lo último que se habló con cada interesado" |
| 21 | **Subflujos de facturación**: nota de crédito, reembolso, cargar comprobante, nueva versión de precio, descuento a un alumno, borradores de emisión, mails simulados | Flujos puntuales de dinero que el Director ejecuta | Sí | L (en conjunto) | Cuota pagada para anular; alumno con saldo a favor; precio con versión programada | "Emitir una nota de crédito"; "Reembolsar a un alumno"; "Programar un aumento de precio" |
| 22 | **Aprobaciones — bandejas faltantes**: excepciones por reclamo, notas por publicar (con "enabled"), modificaciones de horario, config de evaluación (revisar-configuracion) | El prototipo tiene 6 tipos pero no todos los del código | Sí | M | 1-2 ítems por bandeja | "Aprobar notas por publicar" |
| 23 | **Alta de personal — corregir roles** (Director solo crea Administrativo y Subdirector) y **Roles y permisos** con 3 códigos de error (grilla, módulos sensibles, motivo) | El prototipo deja crear Docente/Preceptor al Director | Sí | S | Un Subdirector nuevo; cambio de permiso sensible con motivo | "Dar de alta un Subdirector" |
| 24 | **Subdirector**: pantalla de Roles y permisos solo lectura, menú reducido, "Notas por publicar", inicio propio | Rol sin prototipo ni cuenta demo | Sí (código) | M | Cuenta demo Subdirector (no existe) | "Subdirector autoriza notas"; "Subdirector ve permisos sin editar" |
| 25 | **Importación inicial: nueva/detalle/deshacer** con 12 estados de lote y contadores por estado de fila | El prototipo tiene lista y detalle, falta rollback y estados | Sí | M | Lotes en Borrador, Revisando, Listo, Con errores, Importando, Importado, Cerrada, Deshecha | "Deshacer una importación" |

---

## 9. Preguntas abiertas para el dueño

1. **"Reportes financieros"**: ¿se refiere al tablero **Financiero** (existe) o a **reportes exportables** (morosidad por período, ingresos)? Esos **no existen**; la proyección ya está como pestaña del Financiero, sin exportar. ¿Y las **campañas de cobranza** de la spec (Épica 12)? Hay que definir alcance antes de diseñar.
2. **Backups**: hoy la pantalla es solo lectura y todo se configura por variables de entorno en el servidor. ¿Quiere **configurar desde la app** (horario, retención, destino S3, cifrado) o **ver el estado** y que soporte configure? ¿Quiere un botón "Backup ahora" (no existe) y **restauración desde la app** (hoy es manual por consola)?
3. **% máximo de inasistencias**: hoy es **por comisión** al crearla (rol Preceptor). ¿Quiere un **valor global del instituto** en Ajustes que cada comisión nueva herede (modificable luego), uno **por materia**, o mantener por comisión?
4. **Recargos por mora y datos bancarios de cobro** (alias/CBU/QR): existen solo por API, sin pantalla. ¿Se diseñan pantallas para el Director? El prototipo ya insinúa "Recargo por mora" en Ajustes.
5. **Carreras y materias**: hoy las crea el **Administrativo**; el Director aprueba materias y ciclos. ¿El Director también debe poder **crearlas** (rol compartido) o solo aprobar? Define si se agregan rutas del Director.
6. **Umbral de deuda**: el código lo mide en **documentos vencidos** (de 8 tipos), no solo "cuotas impagas". ¿Alcanza con "cuotas mensuales" como valor por defecto y exponer el resto como avanzado?
7. **Mercado Pago**: hay 4 capas de encendido (flag de plataforma, toggle del Director, `mp_enabled`, credenciales). ¿Qué ve el Director cuando la plataforma no lo habilitó? ¿Se muestra "Pedile a soporte" o "No habilitado"?
8. **Subdirector**: ¿se dibuja un prototipo y se crea cuenta demo? Hoy son 37 pantallas heredadas más Roles y permisos solo lectura; "Notas por publicar" requiere el módulo de notas habilitado.
9. **Cuenta de demo del Director en producción**: ¿los backups, medios de pago y Años lectivos deben verse "vacíos / no configurados" o con datos de ejemplo? (Capturas actuales: Backups "Sin configurar", Financiero casi vacío.)

## 10. Cosas que no pude verificar

- Permisos efectivos reales (grilla en DB) — reconstruidos por migraciones.
- Qué mide el campo numérico de la correlativa ("Ej. 4") — `PanelCorrelativas.jsx:~178` lo pide, no leí el request.
- Dónde se define el "día de vencimiento de la cuota" y si existe "resumen semanal a Dirección" / "hora de envío de avisos" (el prototipo los muestra; no los encontré en la API de ajustes).
- Relación entre el toggle de pasarela del Director y `mp_enabled`.
- Que "Facturado/Cobrado por oferta" del Financiero del prototipo exista en algún endpoint.
- Cómo se ven en pantalla Reportes, Matriz de estados, Contactos y Años lectivos (sin capturas; solo código).
- Comportamiento visual del Subdirector (no hay capturas ni cuenta de demo).

## Decisiones de Gabriel tras este informe (2026-12-14)

- **Backups:** se dibuja como está hoy (solo estado de lectura). El prototipo del Director debe quitar "Hacer backup ahora" y la configuración inventada.
- **% máximo de inasistencias:** se mantiene por comisión (se fija al crear la comisión en el alta de ciclo). "Ajustes del instituto" queda con los 3 campos reales.
- **Carreras y materias:** el Director también debe poder crearlas. Es una feature nueva: el API ya se lo permite pero la UI no tiene esas rutas; hay que dibujar los wizards (carrera de 2 pasos, materia de 4) también para el Director.
- **Umbral de deuda:** como el código: documentos vencidos permitidos (0 a 120), por contexto (anotarse o rendir) y con 8 tipos de documento.

## Estado de dibujo en el prototipo (15-dic-2026)

Prototipo: `prototipos/director/index.html`. Cada faltante dibujado con su ruta (todas con estados vacío, error, sin permiso y validaciones donde aplica).

| Faltante | Ruta en el prototipo |
|---|---|
| Reportes (catálogo, 1 disponible) | `#reportes` |
| Matriz de estados + exportar PDF/planilla + firmantes | `#reportes-matriz-de-estados` (`-sin-exportacion`, `-exportacion-error`) |
| Contactos (CRM) | `#crm-contactos` |
| Años lectivos | `#anios-lectivos` (`-sin-modulo`) |
| Financiero real (8 paneles, filtros, deudores) | `#financiero` (`-vacio`, `-sin-modulo`, `#financiero-deudores-error`) |
| Alta de carrera (2 pasos) y materia (4 pasos) | `#carrera-nueva`, `#materia-nueva` (marcadas "no existe aún en la UI real: el API ya lo permite") |
| Período con ventana de inscripción y feriados | `#periodo-nuevo`, `#periodo-nuevo-sin-feriados`, `#periodo-editar-N` |
| Plan, versiones, correlativas, cohortes | `#oferta-c1` (pestañas) |
| Aprobaciones nuevas (materias, reclamos, notas) y revisión de ciclo con rechazo y motivo | `#aprobaciones-materias`, `-reclamos`, `-notas`, `#ciclo-12`, `#ciclo-12-error` |
| Nota de crédito, reembolso, cargar comprobante | `#nota-de-credito-7-1`, `#reembolso-7`, `#cargar-comprobante-7` |
| Precios y descuentos (detalle, nueva versión, otorgar) | `#precio-1`, `#precio-1-nueva-version`, `#descuento-1`, `#otorgar-descuento-7` |
| Borradores de emisión y mails simulados | `#emision-borradores`, `#recordatorios-mails-simulados` |
| Bloqueo por deuda (0-120, 8 tipos, por materia, habilitaciones) | `#bloqueo-por-deuda` (`-espejo`) |
| Medios de pago con Mercado Pago en 4 capas | `#medios-de-pago` (`-sin-plataforma`, `-conflicto`) |
| Backups solo lectura | `#backups` (`-atencion`, `-sin-noticias`, `-sin-configurar`) |
| Importación inicial con deshacer | `#importacion-inicial`, `#importacion-1-deshacer`, `-facturacion-activa` |
| Ajustes del instituto (3 campos reales) | `#ajustes-del-instituto` |

Quitado por inventado: "Hacer backup ahora" y el estado "en curso", los 5 campos inventados de Ajustes, el alta de ciclo del Director, la configuración de backups.

Reglas a confirmar (sin evidencia, marcadas en el panel de demo): cronograma de Años lectivos, aviso de anticipación, topes de la matriz, copy del bloqueo con facturación en espejo.

## Legajo de personal: sección «Comisiones» (app, PR Gabriel030/agustina-bermejo-app#3188)

La ficha está prototipada en el rol administrativo (`#personal-N`). En la app, la sección «Comisiones» reemplaza el cartel «Disponible en la Épica 10»:

- Mismo patrón que «Mis comisiones» del docente: pestañas en línea «En curso» e «Historial» con contador y `DataTable`.
- Columnas «Comisión» (título en negrita; debajo, código y rol) y «Tipo».
- Sin comisiones en una pestaña: estado vacío de la tabla. Carga: skeleton de la tabla. Error: «Reintentar».
- La ven quienes ya pueden abrir el legajo (`identity.read_staff`).
- Ubicación: después de «Domicilio» y antes de «Acciones».
