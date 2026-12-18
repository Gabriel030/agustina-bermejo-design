# Registro de tareas de alineación (maestro)

Este es el registro **vivo**: cada hallazgo del relevamiento que implica cambiar una pantalla o un componente del frontend. Se actualiza a medida que se releva más (se agregan filas, no se reescribe la historia).

- **Origen:** los hallazgos con ID (A/D/P/X) están detallados en `alumno.md`, `docente.md`, `preceptor.md` y `administrativo-director.md`. Las decisiones están en `estandares.md`.
- **Estado de decisión:** `Decidido` = Gabriel lo cerró (2026-12-14) o ya es estándar vigente en `develop`. `Pendiente` = falta decisión o verificar en código.
- **Evidencia:** `Captura` = visto en pantalla; `Código` = verificado leyendo `develop`. Lo que dice solo `Captura` aún hay que confirmarlo en el código antes de tocarlo.
- **Nada de esto está implementado.** Son tareas para ejecutar por PR contra `develop` (rama propia, CI local antes del PR, aprobación antes de commit y push).

## Tareas

| Tarea | Qué alinear | Hallazgos | Roles / pantallas | Decisión | Evidencia | Prioridad |
|---|---|---|---|---|---|---|
| T01 | Banner "Aceptá los términos": solo en Inicio, "Más tarde" dura toda la sesión, pendiente en campana y Mi perfil | A6, D7, P13 | Todos los roles, todas las pantallas | Decidido (confirmar requisito legal) | Captura | Alta |
| T02 | Un solo dueño del encabezado: `PageHeader` con miga, título, descripción y una acción. `RoleShell` deja de pintar la miga. Título = texto del menú | A1, A2, A3, P1, P2, D6 | Todas; Pagos sin `h1`, Listas de espera con orden invertido | Decidido (regla de miga provisoria) | Captura + `RoleShell.jsx`/`PageContainer.jsx` | Alta |
| T03 | `EmptyState` con ícono lucide y 3 variantes (inicial, sin resultados por filtro, sin permiso). Alto según contenido | A4, A5, P11 | Mis cursos, Reuniones, Certificados, Inicio, Resumen CRM, Tablero | Decidido | Captura + `EmptyState.jsx` | Alta |
| T04 | Kit de filtros de tabla: filtros siempre en cabecera de columna; toolbar = buscador + resumen + acciones; un solo "Limpiar"; ninguna tabla abre filtrada sin avisar | P5, P6, X3, D3 | Auditoría, Alumnos en riesgo, Listas de espera, Padrón, Mis tareas, Mis comisiones | Decidido | Captura | Alta |
| T05 | Paginación estándar 25 (10 si la fila es alta) con "X–Y de N", dentro de la tabla. Confirmar por listado si crece | P3, D3, tablas.md (39 candidatas) | Ver lista de 15 candidatas en `tablas.md` | Decidido (verificar cada listado) | Código (heurística débil) | Media |
| T06 | Listados de personas del staff a `DataTable` (columna identidad nombre+mail, `mobileLayout="cards"`) | P3, X2 | Padrón de alumnos, Personal | Decidido | Captura | Media |
| T07 | Pills: rol/tipo neutro (color solo para estado); alertas accionables visibles (columna Estado + Alertas) | X4, P4 | Auditoría (rol Docente con ⚠), Padrón | Decidido | Captura | Media |
| T08 | Pestañas `TabsList variant="line"`, `KpiSegmentedGroup` para estado, chips para filtros combinables. Doble nivel: selector de ámbito | A10, P7, X13, D6 | Calendario, Oferta académica, Solicitudes, Recordatorios, Mis carreras, Mesas de examen | Parcial (doble nivel pendiente) | Captura + `frontend.md` de `develop` | Media |
| T09 | `StatCard` único: ícono en posición fija, grilla que reparte el ancho (1/2/4 col), carga y error | D1, X9, X11, A12 | Inicio (docente, alumno), Gestión académica, Precios, Financiero, Mis carreras | Pendiente (definir ícono y clic) | Captura | Media |
| T10 | `InfoTip` único (retirar `PopoverMark`, abre por click) para explicar; `Notice` para condiciones permanentes (solo lectura, no es alumno regular) | A7, X7, X15, P9 | Mis carreras, Roles y permisos, Plantilla de certificados, Presupuesto | Decidido | Captura + conteos de `tablas.md` | Media |
| T11 | `Buscador` único con 3 usos (global, en listado, pantalla de búsqueda); Facturación con estado inicial de ayuda | A9, X12, X14 | Pagos, Precios, Facturación | Pendiente | Captura | Baja |
| T12 | Calendario: un componente con 2 modos (consulta / edición); tooltip en eventos truncados | A11, X8 | Calendario (alumno), Feriados | Pendiente | Captura | Baja |
| T13 | Acciones por fila: principal = fila clickeable; hasta 2 secundarias en columna de acciones; 3 o más en menú. Destructiva `ghost-destructive` con confirmación que nombra el objeto | D4, X16 | Mis comisiones, Recordatorios de pago | Pendiente (regla propuesta) | Captura | Media |
| T14 | Jerarquía de botones: una acción primaria por vista; no repetir la misma acción | X10 | Gestión académica | Pendiente | Captura | Baja |
| T15 | Nada deshabilitado sin explicar (tooltip o aviso único); verificar por qué `Aprobar` y el selector de mes parecen apagados | P8, P9, X17 | Solicitudes de asistencia, Presupuesto, Financiero | Pendiente | Captura (verificar estado real) | Media |
| T16 | Barra superior: el buscador tapa ítems a 1280 px (44 entradas en Director). Decidir cómo escala el `TopNav` | X1 | Administrativo, Director | Pendiente (decisión de navegación) | Captura | Alta |
| T17 | Formularios: tabla a ancho completo + formulario en Sheet/diálogo; chips de formulario distintos de los filtros | X5, X6 | Esquemas de evaluación | Pendiente (falta el patrón de formulario) | Captura | Media |
| T18 | Un solo estilo de cabecera de tabla (gris vs blanca) | X18 | Descuentos, Períodos | Pendiente | Captura | Baja |
| T19 | Microcopy: "Al día: sin tomar", instrucción repetida 3 veces, título singular vs plural | D2, D5, D6 | Inicio docente, Tomar asistencia, Mesas de examen | Pendiente | Captura | Baja |
| T20 | Vista previa del PDF de la plantilla de certificados rota | X15 | Plantilla de certificados | Pendiente (¿bug o dato de seed?) | Captura | A verificar |

## Verificación contra el código y plan de ejecución (2026-12-14)

**Base:** `origin/develop` @ `b791add3b` (worktree `develop-wt`, carpeta `frontend/src`; todas las rutas de abajo son relativas a `frontend/src`). **Solo lectura:** no corrí la app ni los tests. "Código" = leí el archivo o corrí un script Node que recorre `frontend/src` (scripts en `/private/tmp/claude-501/s/767854436401/scratchpad/scripts/`, efímeros; reproducen los conteos de `tablas.md`: 67 `DataTable`, 6 `pageSize`, 4 `pagination`, 18 con `Paginador`, 39 sin rastro). Lo que depende de cómo se **ve** a 1280 px no lo pude comprobar y lo digo en cada tarea.

**Unidad de conteo.** Salvo que diga "pantallas", los números son **archivos** `.jsx` de producción (sin tests), no pantallas. Un archivo puede servir varias pantallas (`PreceptorMesaExamen.jsx` es "Mesas de examen" de 4 roles; `RoleHome.jsx` es el Inicio de 5 roles) y una pantalla puede tener varios archivos. "Pares ruta×rol" cuenta cada ruta una vez por cada rol que la ve (Subdirector hereda las de Administrativo salvo `excludeSubdirector`, `routes/featureRoutes.jsx:50-57`).

**Reglas ya vigentes en `develop` que acotan estas tareas:**
- ESLint bloquea `<button>/<table>/<input>/<select>` crudos (`local/no-raw-elements`, `guard/no-raw-button`, `frontend/eslint.config.js`), una feature solo importa de otra por su `index.js`, y `components/` no importa de `features/`.
- `docs/context/frontend.md:359` (develop) ya fija el estándar de listados: filtros en la cabecera de columna, arriba solo buscador + "N filtros activos / Limpiar todos" + acción primaria (`TableToolbar`), y "nunca `ui/table` directa para una tabla de datos". Lo que falta es adopción, no norma.
- Tamaños: **S** = 1 PR de hasta ~5 archivos y 1 suite; **M** = 6–20 archivos o componente compartido nuevo; **L** = más de 20 archivos, comportamiento nuevo con servidor o requiere patrón de diseño que no existe.

### Resumen de verificación

| Tarea | Veredicto | Tamaño | Depende de | PR |
|---|---|---|---|---|
| T01 | **Parcial.** El banner está en todas las pantallas (cierto), pero "Más tarde" ya dura mientras no se recargue y Mi perfil ya muestra el pendiente. Falta persistir y la campana | M | decisión D-T01 | PR-9 |
| T02 | **Confirmada**, con correcciones: 3 páginas con la miga después del título (no 1) y 11 títulos que difieren del menú | S + M (+ L opcional) | decisión D-T02 (para la parte M) | PR-3, PR-12 |
| T03 | **Confirmada y más grande de lo registrado:** 309 usos en 179 archivos; 118 con emoji (34 emojis distintos, no 7) y 28 con ícono lucide armado a mano | M + 5 migraciones S/M | decisión D-T03 | PR-6 … PR-11 |
| T04 | **Confirmada.** `TableToolbar` está en 4 archivos (todos CRM); 22 archivos arman controles de filtro a mano | L (por pantalla) | T03 (vacíos), decisión D-T04 | PR-17 … PR-20 |
| T05 | **Parcial.** De las 15 candidatas, 13 ya paginan o son listas acotadas; solo 2 son candidatas reales. El Padrón ya pagina de a 25 | M | T04 (footer de `DataTable`) | PR-16 |
| T06 | **Confirmada.** Personal (`/staff`) no pagina en el servidor; Padrón (`/students`) pagina sin orden | L | T05 | PR-21, PR-22 |
| T07 | **Confirmada.** La causa del ⚠ en "Docente" es el ícono automático de `StatusPill tone="warning"` | S (+ parte en Padrón tras T06) | T06 (solo Alertas) | PR-2 |
| T08 | **Confirmada y acotada:** solo 1 `TabsList` sin `variant="line"`; triggers `flex-1` en 9 archivos; doble nivel en 4 pantallas | S + M | decisión D-T08 (doble nivel) | PR-5 |
| T09 | **Parcial.** `StatCard` existe (28 archivos) pero sin ícono/carga/error. X11 no se sostiene para Financiero; Precios sí | M | decisión D-T09 | PR-13 |
| T10 | **Parcial.** `InfoTip` ya abre por click; `PopoverMark` tiene 2 consumidores; X7 no es un desvío de componente | M | — | PR-14 |
| T11 | **Parcial.** Precios usa el `Buscador` compartido (no un tercero); hay 3 implementaciones reales de buscador | M | T04 | PR-23 |
| T12 | **Confirmada y subestimada:** hay 3 grillas de mes, no 2; A11 ya está mitigado con `aria-label` + detalle al click | L | decisión D-T12 | PR-26 |
| T13 | **Confirmada** (D4, X16) | M | decisión D-T13 | PR-24 |
| T14 | **Confirmada** (X10) y absorbe P8 | S | — | PR-4 |
| T15 | **Parcial.** P8 es **falso** (Aprobar no está deshabilitado: es `variant="secondary"`). P9 y X17 son deshabilitados reales | S | T14, T10 | PR-4, PR-15 |
| T16 | **Causa probable en código** (props de layout); falta confirmarla renderizando a 1280 px | S si se confirma | decisión D-T16 | PR-1 |
| T17 | **Confirmada** (y es una grilla armada a mano, no una tabla) | L | patrón de formulario inexistente | bloqueada |
| T18 | **No aplica tal como está escrita:** Descuentos y Períodos tienen el mismo markup. Existe otra divergencia real (`compact`) | S | — | PR-25 |
| T19 | **Confirmada** | S | — | PR-4 |
| T20 | **Causa probable hallada:** la CSP (`frame-src`) bloquea los `iframe` con `blob:`; no es dato de seed | S | decisión D-T20 (seguridad) | PR-1 |

Ninguna tarea resultó totalmente falsa. Hallazgos o partes que **no se sostienen**: T01 "se repite y no se puede descartar" (sí se descarta mientras no se recargue), T05 la lista de 15 como "sin paginar" (13 ya resueltas o acotadas), T09/X11 en Financiero, T11/X12 "Precios tercer estilo", T15/P8 (Aprobar no está deshabilitado), T18/X18 (el par citado), T10/X7 como desvío de componente.

### Orden de PR recomendado

Cada PR sale de `develop`, es independiente (no necesita otro PR mergeado, salvo donde dice "después de"), corre `npm run lint && npm run build:check && npm run test` en `frontend/` y suma la suite afectada que se indica en cada tarea. Orden por riesgo/valor, no por número de tarea:

| PR | Contenido | Tamaño | Después de |
|---|---|---|---|
| PR-1 | T20 (CSP `frame-src blob:`) y, si D-T16 se confirma renderizando, T16 (`topNav="wide"` en Administrativo y Director). Son dos PR separados si la CSP necesita aprobación aparte | S + S | — |
| PR-2 | T07 parte 1 (pills de rol neutras en Auditoría) | S | — |
| PR-3 | T02a: `RoleShell` no pinta miga de 1 nivel; `Pagos` con `h1`; 3 páginas con la miga en orden | S | — |
| PR-4 | T14 + T15 (Aprobar con variante primaria, "Nueva materia" una sola vez) + T19 (3 textos) | S | — |
| PR-5 | T08a: pestañas (`DocenteMisComisiones` a `line`, quitar `flex-1` en 9 archivos) | S | — |
| PR-6 | T03a: `EmptyState` nuevo (ícono lucide + 3 variantes) + `DesignCatalog` + `DataTable`/`LoadErrorState`/`ErrorFallback`/`ChartFrame` | M | D-T03 |
| PR-7 … PR-11 | T03b: migrar los 179 archivos por feature (5 PR de ~35 archivos) | S–M c/u | PR-6 |
| PR-9 | T01 (banner solo en Inicio + persistencia) | M | D-T01 |
| PR-12 | T02b: 11 títulos = texto del menú | M | PR-3, D-T02 |
| PR-13 | T09 `StatCard` único | M | D-T09 |
| PR-14 | T10 `InfoTip` único + `ReadOnlyNotice` | M | — |
| PR-16 | T05 `Paginador`/`DataTable` con "Mostrando X–Y de N" + tamaño 25 | M | — |
| PR-17 … PR-20 | T04: Mis tareas, Alumnos en riesgo, Listas de espera, Auditoría (uno por PR) | S, M, M, L | PR-6, PR-16 |
| PR-21, PR-22 | T06: Personal; después Padrón (+ T07 parte 2) | M, L | PR-16 |
| PR-23 | T11 `Buscador` único | M | PR-17 |
| PR-24 | T13 acciones por fila | M | D-T13 |
| PR-25 | T18 cabecera de tabla | S | — |
| PR-26 | T12 calendario | L | D-T12 |
| — | T17 formularios | L | bloqueada: falta el patrón |

(La numeración salta a propósito donde un bloque ocupa varios números: PR-7…11 son la migración de T03b, PR-17…20 las cuatro pantallas de T04.)

---

### T01 — Banner de términos

**Estado: parcial.**
**Evidencia (código):**
- `layouts/RoleShell.jsx:96` monta `<LegalNoticeBanner />` en el layout de **los 7 roles**: aparece en todas las pantallas con documentos pendientes. A6/D7/P13 son ciertos en eso.
- `features/identity/legal/LegalNoticeBanner.jsx:13` guarda "Más tarde" en `useState`. Como `RoleShell` es el elemento de la ruta padre (`routes/AppRouter.jsx:131-141`), no se desmonta al navegar dentro del rol: **el descarte ya dura hasta recargar o cambiar de rol**. Las capturas se sacaron una por carga completa, así que "se repite en cada pantalla" es en parte un artefacto del método (inferido leyendo; no lo probé en el navegador). Lo que sí falta: no persiste en recargas ni al cambiar de rol (el único `sessionStorage` del frontend es `lib/chunkLoadError.js:21`). Test que lo cubre hoy: `features/identity/legal/legal.test.jsx:108` (`canBeDismissedForTheSession`).
- Mi perfil **ya** muestra el pendiente con plazo: `LegalAcceptancesTab.jsx:46` (pill "Pendiente de aceptar") y `:58` ("Tenés tiempo hasta el …"), en la pestaña "Mis aceptaciones" (`features/identity/pages/MiPerfil.jsx:639`).
- La campana **no** lo muestra: `features/notifications/components/NotificationBell.jsx` solo lista notificaciones del backend (`useMisNotificaciones`) y no hay ítem legal.
- Platform admin: su `inicio` es un redirect (`features/platform/routes.jsx:10`), así que "solo en Inicio" nunca se lo mostraría.

**Archivos a tocar:** `layouts/RoleShell.jsx` (quitar import y línea 96), `features/workspace/pages/RoleHome.jsx` (montarlo sobre el saludo; sirve a docente, preceptor, administrativo, subdirector y director) y `features/workspace/pages/AlumnoInicio.jsx` (junto a `PageContainer`, ~l.197), `features/identity/legal/LegalNoticeBanner.jsx` (persistir). Alcance: 1 componente, 2 archivos de Inicio = 6 pantallas de Inicio; deja de mostrarse en el resto de las pantallas de los 7 roles.
**Criterios de aceptación:**
1. Con documentos pendientes, el banner aparece solo en el Inicio de alumno, docente, preceptor, administrativo, subdirector y director; en ninguna otra pantalla.
2. "Más tarde" lo oculta y sigue oculto tras recargar la página y tras cambiar de rol, hasta cerrar sesión.
3. Mi perfil > Mis aceptaciones sigue mostrando "Pendiente de aceptar" y el plazo (ya existe; no debe romperse).
4. Con `guardianConfirmationRequired` o sin documentos pendientes sigue sin aparecer; con `gracePeriodExpired` sigue siendo no bloqueante.
5. Tests: remonte del componente mantiene el descarte; el banner no está en `RoleShell` (ajustar `layouts/RoleShell.test.jsx` si lo asserta).
**Tamaño M · Depende de:** D-T01 · **Suites:** `legal.test.jsx`, `layouts/RoleShell*.test.jsx`, `features/workspace/pages/StaffHome.test.jsx`, `AlumnoInicio*.test.jsx`, `MiPerfil` (tests de la pestaña legal).
**Decisión pendiente D-T01 (Gabriel):**
- (a) ¿Hay requisito legal de bloqueo (aceptar para seguir)? Hoy el backend/UX no bloquea. Si lo hay, "solo en Inicio" no alcanza y hace falta un diálogo al iniciar sesión.
- (b) ¿La campana debe mostrar el pendiente? Opciones: **1)** no tocarla (Mi perfil ya lo muestra) **2)** ítem sintetizado en el cliente, sin backend **3)** notificación real desde el backend (otro PR, otro equipo de cambio).
- (c) Platform admin: ¿sin banner (no tiene Inicio) o banner en "Primer director"?
- Mi recomendación: sin bloqueo (según lo que hay), persistir el descarte en `sessionStorage` con clave por usuario y limpiarlo en `logout`, campana opción 1 por ahora, y platform admin sin banner. Si hay requisito legal, esta tarea cambia de naturaleza y conviene abrir una spec.

### T02 — Un solo dueño del encabezado

**Estado: confirmada, con correcciones.**
**Evidencia (código):**
- **A1.** `RoleShell.jsx:117-121` pinta la miga siempre que `useBreadcrumb()` devuelve algo, sin mínimo de niveles. Hay **107 pares ruta×rol** con miga declarada de 1 nivel (`trail: [['X']]`) más dos casos que arma el hook (`hooks/useBreadcrumb.jsx:140` Pagos y `:257` Mis carreras/Materias). De los 57 grupos de ruta con entrada de menú y miga de 1 nivel, **en 35 la miga y el `h1` son textualmente iguales**; en 22 difieren o el título es dinámico. Los 11 con título literal distinto del menú: Padrón de alumnos (menú "Alumnos"), Gestión de personal ("Personal"), Mesa de examen ("Mesas de examen", 4 roles; `evaluation/pages/PreceptorMesaExamen.jsx:383`), Períodos lectivos ("Períodos"), Descuentos y promociones ("Descuentos"), Plantillas de certificados ("Plantilla de certificados"), WhatsApp por API ("WhatsApp"), Banco de materias (Director, menú "Gestión académica"), y los de título dinámico (Alumnos en riesgo, Roles y permisos, Aprobaciones).
- **A2.** `features/billing/pages/AlumnoPagos.jsx:96` es `<PageContainer>` sin `title` y no hay `<h1>` en el archivo ni en las sub-pantallas de pago que usa; el menú dice "Pagos" (`routes/roleMenu.js:94`) y la miga "Mis pagos" (`useBreadcrumb.jsx:140`). Además hay 4 `<h1>` a mano sin `PageTitle` en las pantallas de pago (`AlumnoPagarTransferencia.jsx:360`, `AlumnoPagarOnline.jsx:83`, `AlumnoPagarSeleccion.jsx:82`, `AlumnoPagoDetalle.jsx:191`); en total 15 archivos con `<h1` suelto.
- **A3.** El Inicio de alumno no usa `title`: su `h1` es el nombre del alumno dentro de `workspace/components/StudentHomeIdentity.jsx:33`; el de staff tiene su `h1` propio en `RoleHome.jsx`. Los Inicios son una excepción de hecho.
- **P1 (corregida).** El orden invertido no es solo de Listas de espera. La miga queda **después del título** dentro de `PageContainer` en 3 páginas: `enrollment/pages/ListasDeEspera.jsx:121-125`, `evaluation/pages/DirectorSectionGrades.jsx:27-28`, `billing/pages/AdministrativoCargarComprobante.jsx:358-359`. Otras 3 la ponen antes (`StaffSectionRoster.jsx:155`, `StaffAnnouncementReaders.jsx:76`, `StaffSectionAnnouncements.jsx:109`). `Catalogo.jsx:22,48` y `ListaDeEsperaDetalle.jsx:223` no los revisé. Son rutas `PAGE_TRAIL` (el shell no pinta miga y la pinta la página).
- **P2.** Las migas de CRM son de 2 niveles con "CRM" sin enlace (`crm/resumen` etc. en `features/crm/routes.jsx`).
- 143 archivos usan `PageContainer`; 53 tienen al menos un `PageContainer` sin `title` y en 28 ninguno lo tiene (detalles, wizards y estados de carga; no todos son defecto).

**Archivos a tocar (por PR):**
- **PR-3 (T02a):** `layouts/RoleShell.jsx:117` (mostrar solo si hay 2 o más niveles), `billing/pages/AlumnoPagos.jsx:96` (`title`), `ListasDeEspera.jsx`, `DirectorSectionGrades.jsx`, `AdministrativoCargarComprobante.jsx` (miga antes del título: mover a un `breadcrumb` de `PageContainer` o a un `div` previo). Verificar de paso `Catalogo.jsx` y `ListaDeEsperaDetalle.jsx`.
- **PR-12 (T02b):** los 11 títulos (cada pantalla) y sus tests que buscan el texto viejo; si "Mis pagos" pasa a "Pagos", también `hooks/useBreadcrumb.jsx:135-166`, `billing/routes.jsx:47-54` y `routes/breadcrumbTrails.test.jsx:57`.
- **PR-opcional (T02c, L):** que `PageContainer` pinte la miga (vía contexto que llena `RoleShell`) y retirar las 8 migas a mano. Toca `components/PageContainer.jsx` (hoy no pinta miga) y 143 archivos de pantalla solo si se quiere un `title` obligatorio.
**Criterios de aceptación (T02a):**
1. En una pantalla con miga de 1 nivel (p. ej. Mis cursos) no hay `<nav aria-label="Ruta de navegación">`; el `h1` es lo primero. En una de 2+ niveles (p. ej. `/alumno/pagos/estado`) la miga sigue arriba del `h1`.
2. `/alumno/pagos` tiene un `h1` (texto según D-T02) y `useFocusHeadingOnNavigation` (`RoleShell.jsx:22-50`) le da foco.
3. En Listas de espera, Notas de la comisión (Director) y Cargar comprobante, el orden en el DOM y en pantalla es miga, título, descripción.
4. `breadcrumbTrails.test.jsx` sigue pasando sin cambios de expectativa para rutas de 2+ niveles.
**Tamaño S (T02a) / M (T02b) / L (T02c) · Depende de:** D-T02 solo para T02b · **Suites:** `layouts/RoleShell*.test.jsx`, `components/Breadcrumb.test.jsx`, `components/PageContainer.test.jsx`, `routes/breadcrumbTrails.test.jsx`, `features/enrollment/pages/ListasDeEspera.test.jsx`, `features/billing/pages/*Pagos*` y los tests de cada pantalla renombrada.
**Decisión pendiente D-T02:**
- (a) "Título = texto del menú" deja 11 desacuerdos. Opciones: **1)** gana el menú (se renombran los títulos y el matiz pasa a `description`; p. ej. "Padrón de alumnos" pasa a "Alumnos" + descripción) **2)** gana el título (se renombran 11 ítems de menú) **3)** caso por caso. Recomiendo **1**: el menú es lo que el usuario acaba de hacer clic, y la regla queda simple de explicar.
- (b) Pagos: ¿"Pagos" (menú) o "Mis pagos" (miga y lenguaje de alumno)? Recomiendo "Pagos" para respetar la regla; las migas de sub-pantallas pasan a "Pagos".
- (c) ¿Se quiere el "único dueño" literal (T02c)? Recomiendo **no por ahora**: con T02a la miga ya aparece solo cuando aporta y siempre arriba; T02c es L y no cambia lo que ve el usuario.

### T03 — `EmptyState` con ícono lucide y 3 variantes

**Estado: confirmada, alcance mayor.**
**Evidencia (script sobre `<EmptyState` con análisis de llaves, no regex simple):**
- `components/EmptyState.jsx:5-13`: `icon` se renderiza como texto (`<span className="text-2xl">`), el comentario dice "emoji a propósito"; el contenedor es `flex-1 … py-8` **sin alto mínimo**, por eso su alto depende del padre.
- **309 usos en 179 archivos**: 163 sin ícono, 118 con emoji (71 archivos, **34 emojis distintos**, el más repetido ⚠️ 17 y 🔒 13), 28 con un ícono lucide armado a mano en el sitio (con tamaños distintos: `size-6`, `size-8`, `mx-auto`; p. ej. `attendance/pages/AttendanceRiskListPage.jsx:33,49,71,235`).
- **A4:** `enrollment/pages/AlumnoMisCursos.jsx:105` y `ReunionesInformativas.jsx:26` envuelven el vacío en `<Card className="flex flex-1 flex-col p-12">` y el `flex-1` de `EmptyState` lo estira a todo el alto; `graduation/certificates/pages/MyCertificates.jsx:133` usa `<Card className="p-4">`. **A5:** emoji en `AlumnoInicio.jsx:264` (🔔) y `MyCertificates.jsx:135` (🎓). **P11:** `crm/pages/Resumen.jsx:130-165` pasa `emptyTitle` a `ChartFrame`, que dibuja `EmptyState` sin ícono (`components/charts/ChartFrame.jsx:73,84,85`); Interesados/Presupuesto/Mis tareas usan emoji (`Interesados.jsx:162`, `Presupuesto.jsx:206`, `MisTareas.jsx:188`).
- El "sin resultados por filtro" ya existe en 2 lugares con textos distintos: `DataTable.jsx:505-516` ("Ningún resultado con estos filtros") y a mano en Auditoría, Mis tareas, etc. El "sin permiso" existe como `LoadErrorState` con `distinguishForbidden` (emoji 🔒/⚠️ en `LoadErrorState.jsx:20`).

**Archivos a tocar:** `components/EmptyState.jsx` (+ test nuevo: hoy no existe `EmptyState.test.jsx`), `pages/DesignCatalog.jsx`, `components/table/DataTable.jsx` (6 usos), `components/LoadErrorState.jsx`, `components/ErrorFallback.jsx`, `components/charts/ChartFrame.jsx`, y 179 archivos de pantalla repartidos en 5 PR por feature. **Alcance:** 309 usos; por pantalla no lo conté.
**Criterios de aceptación:**
1. `EmptyState` acepta un componente lucide (`icon={Inbox}`) y no un emoji; sin `icon`, cada variante pone el suyo por defecto (así las 163 sin ícono lo ganan sin tocarlas).
2. Variantes `initial` (con CTA opcional), `filtered` (acción "Limpiar filtros", sin crear) y `forbidden` (sin acción), con ícono y tono propios.
3. Alto: el componente no se estira por sí mismo (se quita `flex-1`); Mis cursos, Reuniones y Certificados muestran el vacío con la misma altura.
4. Cero emoji como `icon` en `src` (se puede cerrar con un test que haga grep de `icon="` con caracteres no ASCII, o una regla ESLint).
5. `/dev/catalog` muestra las 3 variantes.
**Tamaño M (PR-6) + 5 migraciones S/M · Depende de:** D-T03 · **Suites:** nuevas de `EmptyState`, `DataTable.test.jsx`, `DataTable.server.test.jsx`, `LoadErrorState.test.jsx`, y los tests de las pantallas migradas (muchos buscan el texto del título, no el emoji).
**Decisión pendiente D-T03:** ¿qué ícono representa cada caso? Hoy hay 34 emojis; propongo un set corto: `Inbox` (vacío inicial), `SearchX` (sin resultados), `Lock` (sin permiso), `TriangleAlert` (error), más ícono propio solo donde el dominio lo pide (calendario, personas). Opciones: **1)** set corto fijo por variante, `icon` como excepción **2)** un ícono por pantalla como hoy (34 casos). Recomiendo **1**.

### T04 — Kit de filtros de tabla

**Estado: confirmada.**
**Evidencia (código):**
- `TableToolbar` solo se importa en 4 archivos, todos CRM (`Interesados`, `MisTareas`, `Presupuesto`, `PresupuestoDetalle`). Filtros por columna (`meta.filterable`) en 31 archivos. Controles de filtro armados a mano junto a una tabla/lista: 22 archivos (lista en el script `filt.mjs`; son candidatas, no todas son un defecto: algunos selects son campos de formulario).
- **X3 Auditoría:** `features/audit/components/AuditFilters.jsx:47-48` usa `ColumnFilter` (los embudos) **fuera** de una tabla, `:49-59` un `NativeSelect` de entidad, `:60-68` un `Input` de ID **deshabilitado** hasta elegir entidad, `:69-76` actor, `:78-80` dos `<Input type="date">` nativos. Dos "Limpiar filtros": `AuditFilters.jsx:83` y el botón del vacío `AuditLogPage.jsx:139`. La `DataTable` de la página (`AuditLogPage.jsx:151`) no tiene filtros de columna y la paginación va afuera (`:162`).
- **Alumnos en riesgo:** `attendance/pages/AttendanceRiskListPage.jsx:177-216` dos `NativeSelect` (carrera, período) + `KpiSegmentedGroup` de estado (`:127`), "Limpiar filtros" en `:241`.
- **Listas de espera:** `enrollment/pages/ListasDeEspera.jsx:98-102` estado local de `kind`, `expiringSoon`, `withFreeSeat`, `Select` en `:128`.
- **Padrón:** `identity/pages/PadronAlumnos.jsx:309-322` `NativeSelect` de cohorte + toggle de documentación; el filtro vive en la URL (`searchParams`), no en la tabla.
- **P6 / "abre filtrada":** `crm/lib/prospectGrid.js:21` define `TASK_GRID_DEFAULTS = { dueDate: ['OVERDUE'] }` y `MisTareas.jsx:107` lo aplica. Es la **única** tabla con filtro por defecto (grep de `GRID_DEFAULTS`). El resumen sí avisa "1 filtro activo · Limpiar todos" (`components/table/FilterSummary.jsx:6-9`) pero no dice cuál, y el vacío (`MisTareas.jsx:185`) repite "Limpiar todos los filtros": confirmado el doble "Limpiar".
- **D3 Mis comisiones:** `workspace/pages/DocenteMisComisiones.jsx:134-142` buscador a mano (no `TableToolbar`) y `:143-147` una `StatusPill` ámbar "N requieren tu atención" que no es interactiva (es un aviso, no un filtro). La tabla tiene filtros de columna (`:41,78,119`).
- **Soporte técnico:** en modo `manual` las opciones de un filtro `select` salen de la prop `facets` (`components/table/columnFilterConfig.js:11-14`); para Auditoría hay que pasarle `facets` estáticos (acciones, roles) y el rango de fechas con `filterType: 'range'`, `rangeKind: 'date'`. **No verifiqué** que `ColumnFilter` tolere opciones sin `count`.

**Archivos a tocar (un PR por pantalla):** Mis tareas: `crm/lib/prospectGrid.js`, `crm/pages/MisTareas.jsx`, `components/table/FilterSummary.jsx`. Alumnos en riesgo: `AttendanceRiskListPage.jsx` + `attendance/lib/attendanceRiskList.js`. Listas de espera: `ListasDeEspera.jsx`. Auditoría: `audit/pages/AuditLogPage.jsx`, `audit/components/AuditFilters.jsx` (se elimina), `audit/lib/auditFilters.js`. Padrón: dentro de T06. Mis comisiones: `DocenteMisComisiones.jsx`.
**Criterios de aceptación:**
1. En cada una de esas pantallas, la barra superior contiene solo buscador, "N filtros activos / Limpiar todos" y acciones; ningún `NativeSelect`, `Select`, `ChoiceChip` ni `<input type="date">` de filtro fuera de la cabecera de columna.
2. Hay un único "Limpiar": el del resumen. El vacío "sin resultados" usa la variante `filtered` de T03 con su acción y el resumen no se duplica (o se oculta cuando el vacío ya ofrece limpiar).
3. Ninguna tabla abre filtrada sin decirlo: si queda un filtro por defecto, el resumen nombra el filtro (p. ej. "Vencimiento: vencidas").
4. Volver del detalle conserva filtros y página (en Mis tareas ya vive en la URL con `useGridUrlState`; Auditoría, Listas de espera y Alumnos en riesgo hoy no).
5. En mobile, los filtros siguen accesibles por el botón "Filtros (n)" del `DataTable`.
**Tamaño L en total (S Mis tareas · M Alumnos en riesgo · M Listas de espera · L Auditoría) · Depende de:** T03 (variante `filtered`), D-T04 · **Suites:** `AuditLogPage.test.jsx`, `audit/lib/auditFilters.test.js`, `AttendanceRiskListPage.test.jsx`, `ListasDeEspera.test.jsx`, `MisTareas.test.jsx`, `components/table/TableToolbar.test.jsx`, `DataTable.server.test.jsx`.
**Decisión pendiente D-T04:** Mis tareas abre con "vencidas". Opciones: **1)** sacar el filtro por defecto **2)** mantenerlo y nombrarlo en el resumen. Recomiendo **2** (es la vista útil del día) con el nombre visible; si preferís la regla estricta "nada abre filtrado", **1**.

### T05 — Paginación estándar

**Estado: parcial; la lista de 15 candidatas no se sostiene.**
**Evidencia (código):** `Paginador.jsx:15-17` solo muestra "Página N de M" (33 usos en 30 archivos); el pie del modo servidor de `DataTable` muestra "N resultados" (`DataTable.jsx:334-347`) y el modo cliente (`pageSize`, `:495-501`) solo el `Paginador`. **No existe "Mostrando X–Y de N" común.** Tamaños de página hoy: 5, 8, 10, 20, 25, 50, 100 (constantes `*PAGE_SIZE` en ~30 archivos; 12 hooks usan 20). El Padrón ya pagina a 25 en servidor (`identity/hooks/useAlumnos.js:4`, backend default 25 en `StudentController.java:86`).
**Verificación de las 15 candidatas de `tablas.md` (cada una leída en su hook):**
- Ya resueltas: `TablaAvisos` (pagina por `useRosterDeAviso`), `RecipientsTable` (el padre `InvitationWaveDetailPage.jsx:29,112` pagina 20), `EligibleGraduatesTable` (`useEligibleGraduates` con `page`/`size`), `ImportedReviewTable` (`REVIEW_PAGE_SIZE = 25`, `ImportedReviewPanel.jsx:219`), `MonthlyRunItemsTable` ("Mostrando N de M" + "Ver más", `MonthlyRunItemsTable.jsx:136,168`: un cuarto estilo), `MonthlyRunHistoryTable` (muestra "Mostrando X de total", `:70`).
- Listas acotadas por comisión o cola (criterio mío, **sin volumen real**): `StaffSectionRoster`, `StaffSectionAnnouncements`, `TabAlumnos`, `ExamCertificatesTable`, `MyCreditNotesPage` (`/me/credit-notes`, de un alumno), `DirectorOfertaPorAprobar`, `DirectorAprobacionesNotas`.
- **Candidatas reales:** `billing/runs/NightlyRunsTab.jsx` (`GET /billing-runs` sin paginar, crece una por noche) y `billing/runs/StepItemsTable.jsx` (`useNightlyRunStepItems` sin paginar).
**Archivos a tocar:** `components/Paginador.jsx` (props opcionales `total`, `pageSize` para el texto "Mostrando X–Y de N"), `components/table/DataTable.jsx` (`ServerFooter` y pie cliente), `billing/runs/NightlyRunsTab.jsx`, `StepItemsTable.jsx`, y las constantes de página de los listados que se unifiquen a 25. **Antes de tocar `size` hay que confirmar con el backend el tope máximo permitido de cada endpoint (no lo verifiqué).**
**Criterios de aceptación:**
1. Todo listado paginado muestra "Mostrando X–Y de N" dentro de la tabla/tarjeta, con el `Paginador`.
2. Tamaño 25 por defecto y 10 en listas de fila alta (Mis comisiones ya usa 10; tarjetas de solicitudes).
3. `NightlyRunsTab` y `StepItemsTable` paginan.
4. "Ver más" de corridas se mantiene o se reemplaza con la misma regla (decisión en el PR).
**Tamaño M · Depende de:** ninguna; T04 y T06 la usan · **Suites:** `DataTable.test.jsx`, `DataTable.server.test.jsx`, y tests de las pantallas que cambian de tamaño (`PadronAlumnos*.test.jsx`, `AttendanceRiskListPage.test.jsx`, etc.).
**Pendiente (sin decisión de Gabriel, solo dato):** el volumen real del padrón de producción sigue sin conocerse; el 25 es el valor decidido, no medido.

### T06 — Listados de personas a `DataTable`

**Estado: confirmada.**
**Evidencia (código):** `identity/pages/PadronAlumnos.jsx:81-112` (`FilaAlumno`), `:114` (`FilaProspecto`), `:85,118` `variant="row"`, y `identity/pages/GestionPersonal.jsx:46-49` (`FilaPersonal`). 15 archivos usan `variant="row"/"row-card"` (cuenta de `tablas.md` reproducida), de ellos solo estos 3 son listados de personas del staff (el resto: `StudentPicker`, planes, feriados, etc.).
- **Padrón:** `GET /students` pagina en servidor (`page`, `size`, `search`, `cohort`, `withoutCohort`, `missingDocuments`, `status`, `onboardingStatus`) y **no recibe orden** (`backend/.../StudentController.java:78-90`). Hay que usar `DataTable manual` con orden deshabilitado por columna (`enableSorting: false`). Tiene 3 vistas por `KpiSegmentedGroup` (`PadronAlumnos.jsx:280`, Activos/Prospectos/Bajas) que se mantienen. Prospectos usa otro endpoint (`useStaffProspects`).
- **Personal:** `GET /staff` devuelve una lista sin paginar (`StaffController.java:92-102`), así que va en modo cliente con `pageSize` 25.
- `DataTable` ya tiene `mobileLayout="cards"` por defecto (`DataTable.jsx:365`); solo 3 archivos lo pasan explícito.
**Archivos a tocar:** `PadronAlumnos.jsx` (+ `identity/hooks/useAlumnos.js` si cambia la forma de pedir), `GestionPersonal.jsx`, `GestionPersonal.test.jsx`, `GestionPersonal.loadError.test.jsx`, `PadronAlumnos.test.jsx`, `PadronAlumnos.cohort.test.jsx`. Alcance: 2 pantallas × (3 roles: preceptor, administrativo, director para Padrón; administrativo, director, subdirector para Personal).
**Criterios de aceptación:**
1. Padrón y Personal son una tabla con columnas identidad (nombre + mail en 2 líneas), DNI/legajo, cohorte, estado; la fila entera abre el legajo (`onRowClick`) y hay un enlace en la celda de nombre para teclado.
2. En mobile (<768 px) cada fila es una tarjeta (`mobileLayout="cards"`) con `meta.cardTitle` en la identidad.
3. Se conservan: búsqueda con debounce, `?tab=` y `?cohorte=`/`?documentacion=`, retorno desde el legajo a la misma vista y la misma página.
4. "Mostrando X–Y de N" y paginación de 25.
**Tamaño M (Personal) + L (Padrón) · Depende de:** T05 · **Suites:** las 4 de arriba + `features/identity/pages/LegajoPersonal.test.jsx` (retorno).
**Nota:** la decisión "fila con chevron para el alumno" (el alumno elige uno) no afecta estos listados: el alumno no ve Padrón ni Personal.

### T07 — Pills: rol neutro, alertas visibles

**Estado: confirmada.**
**Evidencia (código):** `features/audit/lib/auditLabels.js:137-146` mapea rol a tono: Director `accent`, Preceptor `success`, Docente `warning`, Plataforma `accent`, resto `neutral`. `StatusPill.jsx:22-28` agrega **ícono automático** a los tonos `warning` y `danger` (⚠ y X), por eso el Docente aparece con ⚠: no es una decisión de diseño, es el efecto del tono. Consumen `auditRoleTone`: `AuditLogPage.jsx:53` y `AuditDetailSheet.jsx:44`. Otra pill de rol: `permissions/components/PermissionsByPersonTab.jsx:80` (accent solo para Director) y `help/components/HelpTaskArticle.jsx:13` (neutral, bien).
- **P4 (corrección):** el Padrón no limita a 1 pill: `identity/pages/PadronAlumnos.jsx:47-67` arma hasta **3** señales (`slice(0, 3)` en `:67`): "Libre por inasistencias"/"Asistencia en riesgo", "Email sin verificar", "Documentación pendiente". Más el `onboardingStatus` en texto y los códigos de cohorte.
**Archivos a tocar:** `audit/lib/auditLabels.js` (todo rol `neutral`), con `auditLabels.test.js`; la parte Padrón (columnas Estado y Alertas) va dentro de T06.
**Criterios de aceptación:**
1. En Auditoría (lista y detalle) todas las pills de Rol son del mismo color neutro y sin ícono de alerta.
2. En el Padrón, las alertas accionables ("Libre por inasistencias", "Documentación pendiente") siguen visibles sin abrir el legajo: columna Estado (activo/baja/onboarding) y columna Alertas (pills o "+N").
**Tamaño S (Auditoría) + parte de T06 · Depende de:** T06 solo para la columna Alertas · **Suites:** `auditLabels.test.js`, `AuditChangeSummary.test.jsx`, `AuditDetailSheet.test.jsx`, `AuditLogPage.test.jsx`.

### T08 — Pestañas, segmentado y chips

**Estado: confirmada y más acotada de lo que parecía.**
**Evidencia (código):**
- `TabsList` con `variant="line"` en 46 archivos (51 usos); **solo 1** sin variante, cuyo default es el estilo "píldora" (`components/ui/tabs.jsx:22-24`): `workspace/pages/DocenteMisComisiones.jsx:212`. Es el que se ve distinto en Docente.
- Triggers repartidos a todo el ancho con `className="flex-1"` en 9 archivos: `PreceptorOfertaAcademica.jsx:161`, `SolicitudesAsistencia.jsx:335,339`, `DiscountsPage.jsx` (3), `DefinitionsSection.jsx`, `MonthlyRunPage.jsx` (2), `BillingRunsPage.jsx`, `AlumnoPagos.jsx` (2), `InscribirAlumno.jsx` (2), `StaffAnnouncementReaders.jsx` (2).
- **Doble nivel** (pestañas dentro de pestañas): Mis carreras (`workspace/pages/AlumnoMisCarreras.jsx:201-207` + `components/TabMaterias.jsx:71`), Recordatorios de pago (`billing/reminders/ReminderSettingsPage.jsx:227` con internas en `:250` y `:284`), `AdministrativoSubjects.jsx` (3 `TabsList`) y `StaffGraduationCertificates.jsx` (2).
- **A10 Calendario:** `workspace/components/calendar/CalendarToolbar.jsx:31` usa `ChoiceChip` como conmutador Mes/Semana/Agenda y `CalendarFilters.jsx:19` `ChoiceChip` para filtrar tipos: dos usos distintos con el mismo componente. `ChoiceChip` está en 18 archivos, incluidos controles de formulario (T17).
- `KpiSegmentedGroup` en 8 archivos, `KpiFilterChip` en 12 (cuenta por archivo).
**Archivos a tocar:** PR-5: `DocenteMisComisiones.jsx` (`variant="line"`) y quitar `flex-1` en los 9. T08b (M): `CalendarToolbar.jsx` a un conmutador segmentado; T08c: doble nivel según decisión.
**Criterios de aceptación:**
1. Ninguna `TabsList` sin `variant="line"` en `src` (test de grep o regla).
2. Las pestañas de las 9 pantallas quedan compactas a la izquierda, igual que Facturación.
3. El conmutador Mes/Semana/Agenda no es un chip de filtro; `ChoiceChip` queda solo para filtros combinables.
4. Doble nivel: según D-T08.
**Tamaño S (T08a) + M (calendario) · Depende de:** D-T08 solo para doble nivel · **Suites:** `components/ui/tabs.test.jsx`, `DocenteMisComisiones.test.jsx`, `SolicitudesAsistencia*.test.jsx`, `DiscountsPage*.test.jsx`, `PreceptorOfertaAcademica.requests.test.jsx`, tests de calendario de alumno (`AlumnoCalendario*.test.jsx`).
**Decisión pendiente D-T08 (doble nivel):** ¿cómo se resuelve el segundo nivel de Mis carreras (6 pestañas + subpestañas) y Recordatorios? Opciones: **1)** primer nivel = pestañas, segundo nivel = **selector de ámbito** (el `Select` de carrera/programa ya está en `AlumnoMisCarreras.jsx:182`) **2)** subpestañas pasan a chips/segmentado dentro del panel **3)** se parte en pantallas separadas. Recomiendo **2** para Mis carreras (las Materias/Notas son vistas del mismo objeto) y **1** para Recordatorios (Carreras/Cursos/General es un ámbito).

### T09 — `StatCard` único

**Estado: parcial.**
**Evidencia (código):** `components/StatCard.jsx:9-15` ya existe (usado en 28 archivos, 74 usos), pero solo recibe `label`, `children`, `className`: **no tiene ícono, ni carga, ni error**. Quien necesita eso lo arma dentro de `children`:
- **X9 confirmado:** `academic-structure/components/AcademicManagementHome.jsx:49-52,60-63,…` pone el ícono a la **derecha** dentro de `children`; `workspace/pages/AlumnoMisCarreras.jsx:26,171-181` lo pone a la **izquierda del rótulo** (`StatLabel`); `workspace/components/StudentHomeKpis.jsx:8` también a la izquierda. El esqueleto de Gestión académica (`AcademicManagementHome.jsx:88-100`) es aparte, no pasa por `StatCard`. `billing/dashboard/KpiBlocks.jsx` resuelve carga y error dentro de un `Value` propio.
- **X11 Precios:** `billing/pricing/PricesPage.jsx:109-122` envuelve cada `StatCard` en un `Button` con `justify-start` sin `w-full` en la tarjeta: causa probable de la tarjeta angosta (inferencia por CSS; **no lo vi renderizado**). Es además un KPI-filtro que hoy reimplementa a mano lo que ya resuelve `KpiFilterChip variant="card"` (`components/KpiFilterChip.jsx:8-11`).
- **X11 Financiero: no se sostiene en código.** `billing/dashboard/KpiBlocks.jsx:12` usa `grid [grid-template-columns:repeat(auto-fit,minmax(14rem,1fr))]`, que reparte el ancho. Si la captura mostraba espacio vacío, la causa no está en el código leído.
- **D1:** los Inicios de staff usan `HomeTaskCard`, no `StatCard`.
**Archivos a tocar:** `components/StatCard.jsx` (props `icon`, `loading`, `error`/`onRetry`, `hint`, `info`), un `StatGrid` (grilla 1/2/4 columnas), `AcademicManagementHome.jsx`, `AlumnoMisCarreras.jsx`, `StudentHomeKpis.jsx`, `PricesPage.jsx`, `KpiBlocks.jsx`, `crm/pages/Resumen.jsx` (`KpiLink`), `crm/pages/Presupuesto.jsx` (`Kpis`), `billing/monthly-run/RunCounterCards.jsx`. Alcance: ~10 archivos, ~6 pantallas.
**Criterios de aceptación:**
1. `StatCard` con ícono en una sola posición (según D-T09), estado de carga (skeleton) y de error con reintento, sin que cada pantalla lo arme.
2. Las filas de KPI reparten el ancho en 4/2/1 columna (desktop/tablet/mobile) con cualquier cantidad de tarjetas (3 o 4) sin hueco.
3. El KPI clickeable (Precios) usa `KpiFilterChip` o un `StatCard` con `onClick`, con foco visible y `aria-pressed`.
**Tamaño M · Depende de:** D-T09 · **Suites:** `AcademicManagementHome.test.jsx`, `AlumnoMisCarreras*.test.jsx`, `PricingPages.test.jsx`, `FinancialDashboardPage.test.jsx`, `Resumen.test.jsx`, `Presupuesto.test.jsx`.
**Decisión pendiente D-T09:** posición del ícono y si el KPI puede ser clickeable. Opciones: **1)** ícono a la izquierda del rótulo (ya lo hace Mis carreras e Inicio de alumno), KPI sin clic y filtro aparte con `KpiFilterChip` **2)** ícono a la derecha. Recomiendo **1**.

### T10 — `InfoTip` único y `Notice` para condiciones permanentes

**Estado: parcial.**
**Evidencia (código):**
- `InfoTip` vive en `components/charts/InfoTip.jsx` (32 archivos lo importan) y **ya abre por click** (es un `Popover`); no hay hover. `PopoverMark.jsx` (abre por hover y click) solo tiene 2 componentes consumidores, `OtherCohortMark` y `RepeaterMark`, usados en 4 archivos: `attendance/components/AttendanceStudentRow.jsx`, `TabAlumnos.jsx`, `evaluation/components/closureColumns.jsx`, `GradeGridTable.jsx`. Además `PlanVersionsHelpTip` usa `Tooltip`.
- **Solo lectura** hoy está escrito de 13 formas: con `Notice` (`graduation/certificates/components/TemplatePanel.jsx:166`, `ExamBoardGradesSection.jsx:174`, `CertificateSignatories.jsx:19`), con `CrmNotice` celeste (`crm/pages/Presupuesto.jsx:252`, `PresupuestoDetalle.jsx:160`, `crm/components/ProspectPanel.jsx:180`: componente propio `crm/components/CrmNotice.jsx:2-8`), con `StatusPill` (`workspace/components/EquivalencesSection.jsx:204`), con texto suelto (`FaltasDeMateria.jsx:44`, `ListaDeEsperaDetalle.jsx:232`, `WhatsAppStatusCard.jsx:68`, `PaymentMethodsTab.jsx:48`, `WaveAccessNotice.jsx:11`, `ImportReportStep.jsx:146`). `Notice` ya tiene 192 usos.
- **A7:** `workspace/pages/AlumnoMisCarreras.jsx:131-146` arma la cabecera con 2 pills + texto de detalle (`describeRegularity`, `identity/lib/regularity.js:27`: "No es alumno regular" + motivos) + cohorte + "Progreso del plan de estudios" dentro de `description`.
- **X7 no es un desvío de componente:** la matriz ya agrupa por módulo con secciones expandibles y marca los permisos sensibles con pill + `Tooltip` (`permissions/components/PermissionModuleSection.jsx:55-77`). Densidad o ⓘ por permiso es decisión de diseño, no alineación; la saco de esta tarea.
- **X15 / P9:** el aviso de solo lectura es gris en Plantilla (`TemplatePanel.jsx:166`, `tone="neutral"`) y celeste en Presupuesto (`CrmNotice`, `bg-tone-accent-bg`).
**Archivos a tocar:** mover `components/charts/InfoTip.jsx` a `components/InfoTip.jsx` (re-export para no romper los 32 imports), `components/PopoverMark.jsx` (retirar) + `RepeaterMark.jsx`/`OtherCohortMark.jsx`, nuevo `components/ReadOnlyNotice.jsx` (sobre `Notice`), los 13 sitios de solo lectura, `AlumnoMisCarreras.jsx` y `identity/lib/regularity.js` (A7), y `crm/components/CrmNotice.jsx` (retirar o reducir a `Notice`).
**Criterios de aceptación:**
1. No existe `PopoverMark`; `RepeaterMark` y `OtherCohortMark` usan `InfoTip` y abren por click/teclado.
2. Todas las pantallas de solo lectura muestran el mismo aviso (mismo tono, ícono 🔒 lucide `Lock`, texto corto), y es `Notice`, no una pill ni texto suelto.
3. En Mis carreras, "No es alumno regular" es un `Notice` (condición permanente) y el detalle "Libre por inasistencias…" va a un `InfoTip`, no a la cabecera.
**Tamaño M · Depende de:** ninguna · **Suites:** `OtherCohortMark.test.jsx`, `RepeaterMark.test.jsx`, `components.a11y.test.jsx`, `AlumnoMisCarreras*.test.jsx`, `identity/lib/regularity.test.js`, `Presupuesto.test.jsx`, `CertificateTemplateEditor.test.jsx`.

### T11 — `Buscador` único

**Estado: parcial; X12 corregida.**
**Evidencia (código):**
- `components/Buscador.jsx:7-17` es un `Input type="search"` **sin ícono** y con `md:max-w-xs`; `TableToolbar`'s `SearchBox` (`components/table/TableToolbar.jsx:20-33`) lleva ícono, debounce y `max-w-md`. **Precios usa el `Buscador` compartido** (`billing/pricing/PricesPage.jsx:127`), igual que 14 archivos más: el "tercer estilo" no es de Precios, es el del propio `Buscador`.
- Implementaciones reales: (1) `Buscador` en 15 archivos; (2) `SearchBox` de `TableToolbar` en 4; (3) `Input` con ícono `Search` armado a mano en 11 (`AlumnoPagos.jsx:107-115`, `AdministrativoFacturacion.jsx:397-406`, `PadronAlumnos.jsx`, `GestionPersonal.jsx`, `PreceptorOfertaAcademica.jsx`, etc.); y `type="search"` suelto en 10 archivos más (algunos se solapan).
- **A9:** en Pagos el buscador (`AlumnoPagos.jsx:107-115`) es de las del grupo (3) y "Mis notas de crédito" es un enlace dentro de `billing/credit-notes/CreditBalanceCard.jsx:41`.
- **X14:** `AdministrativoFacturacion.jsx:397-410` arranca con solo el `Input`; `showResults` decide si hay lista, y no hay texto de ayuda ni recientes (confirmado).
**Archivos a tocar:** `components/Buscador.jsx` (ícono, ancho, debounce opcional, 3 usos: global = `PeopleSearch`, listado, pantalla), migrar los 11 + 10, `TableToolbar` pasa a usarlo, `AdministrativoFacturacion.jsx` (estado inicial con ayuda). Alcance: ~25 archivos.
**Criterios de aceptación:** un solo aspecto (ícono, altura, radio, ancho) en todos los buscadores de listado; Facturación sin búsqueda muestra una indicación ("Buscá por nombre o DNI") o alumnos recientes.
**Tamaño M · Depende de:** T04 (`TableToolbar`) y decisión D-T11 · **Suites:** `TableToolbar.test.jsx`, `PeopleSearch.test.jsx`, `PadronAlumnos*.test.jsx`, `GestionPersonal.test.jsx`, `PricingPages.test.jsx`, y las de Facturación.
**Decisión pendiente D-T11:** Facturación sin resultados: **1)** texto de ayuda **2)** últimos alumnos consultados **3)** ambos. Recomiendo **1** (no hay dato de "recientes" hoy; no verifiqué si el backend lo ofrece).

### T12 — Calendario único

**Estado: confirmada y subestimada.**
**Evidencia (código):** hay **3** implementaciones de grilla de mes, no 2: `workspace/components/calendar/CalendarGrid.jsx` (alumno, 15 archivos en esa carpeta), `academic-structure/components/MonthGrid.jsx` + `HolidayCalendar.jsx` (Feriados, usado en `AdministrativoHolidays.jsx:169`), y `evaluation/components/CalendarioConfiguracion.jsx:108-113`. Además la vista semanal de aulas (`ClassroomWeekOccupancy.jsx`).
- **A11 mitigado:** `CalendarEventButton.jsx:22` trunca el título (`truncate`) y no pone `title`, pero tiene `aria-label` completo (`:8`) y el click abre `CalendarEventDetail` (`onSelectEvent`). Falta solo el tooltip en hover.
**Archivos a tocar:** nuevo componente de calendario con modo consulta/edición, `MonthGrid.jsx`, `HolidayCalendar.jsx`, `CalendarGrid.jsx`, `CalendarioConfiguracion.jsx`, y sus tests (`MonthGrid.test.jsx`, calendario de alumno).
**Criterios de aceptación:** misma celda (borde, relleno, hoy, fuera de mes) en Alumno y Feriados; en modo edición se puede seleccionar/crear, en consulta solo abrir el detalle; evento truncado muestra el título completo en hover/foco.
**Tamaño L (S solo para el tooltip de A11) · Depende de:** D-T12 · **Suites:** `MonthGrid.test.jsx`, `AlumnoCalendario*.test.jsx`, `AdministrativoHolidays` (sin test propio listado: crear).
**Decisión pendiente D-T12:** alcance. **1)** solo tooltip (A11) y dejar los 3 calendarios **2)** unificar Feriados con el del alumno (2 de 3) **3)** unificar los 3. Recomiendo **1** ahora y **2** como PR aparte; el tercero (`CalendarioConfiguracion`) es un selector de fechas de configuración, no un calendario de consulta.

### T13 — Acciones por fila

**Estado: confirmada.**
**Evidencia (código):**
- **D4:** `workspace/pages/DocenteMisComisiones.jsx:81-88` la celda "Pendiente" mezcla `StatusPill` + detalle + `Link` de acción; la `DataTable` (`:149-163`) **no tiene `onRowClick`**, así que la fila no es clickeable.
- **X16:** `billing/reminders/ReminderTimeline.jsx:17-23` "Editar" y "Quitar" son ambos `variant="ghost" size="sm"`; `onRemove` (`:81`) borra del borrador sin confirmación. No es un borrado definitivo: queda en la política en edición hasta guardar (la propuesta se aprueba aparte, `ReminderSettingsPage.jsx:50`), así que la confirmación puede ser excesiva.
- Formas de acción por fila que conviven: botones en celda, enlace en celda, menú ⋯ (6 archivos: `WaitlistEntryMenu.jsx`, `EnrollmentActionsMenu.jsx`, `TermRowMenu.jsx`, `PaymentActionsMenu.jsx`, `MonthlyRunItemsTable.jsx`, `StaffRegularCertificates.jsx`), fila clickeable y fila expandible. `ghost-destructive` existe (`ui/button.jsx:25`) y se usa en 7 archivos; `ConfirmActionDialog` en 40.
**Archivos a tocar:** `DocenteMisComisiones.jsx`, `ReminderTimeline.jsx`, y los 6 menús si se unifica el umbral de "3 o más". Alcance: 2 pantallas citadas + revisión de ~6.
**Criterios de aceptación:** (según D-T13) la fila de Mis comisiones abre la comisión; en Recordatorios "Quitar" usa `ghost-destructive`; toda acción destructiva en fila nombra el objeto en su confirmación o, si es un borrador local, se puede deshacer.
**Tamaño M · Depende de:** D-T13 · **Suites:** `DocenteMisComisiones.test.jsx`, `ReminderSettingsPage.test.jsx`.
**Decisión pendiente D-T13:** ¿"Quitar" de Recordatorios pide confirmación? **1)** sí, `ConfirmActionDialog` nombrando el aviso **2)** no (es borrador) pero con "Deshacer" en el toast. Recomiendo **2**. La regla "principal = clic en fila, hasta 2 secundarias, 3 o más en menú" la dejo tal cual está propuesta.

### T14 — Jerarquía de botones

**Estado: confirmada; absorbe P8.**
**Evidencia (código):** `academic-structure/pages/AdministrativoSubjects.jsx:502-509` pone "Nueva materia" como acción primaria de la página (`action={accionBoton}`); `AcademicManagementHome.jsx:240-260` repite "Nueva materia" como `outline` y "Nueva cohorte" como `variant="primary"` (`:254`) sin criterio.
- **P8 pasa acá:** `attendance/pages/SolicitudesAsistencia.jsx:236` "Aprobar" es `variant="secondary"` (gris neutro, `ui/button.jsx:15-16`) y "Rechazar" `outline`: la acción afirmativa principal se ve apagada aunque no está deshabilitada (solo `disabled={busy}`, `:279-280`). Además, `PreceptorMesaExamen.jsx:384-399` mete "Nuevo llamado" (primaria) y las pestañas juntas en el slot `action`.
**Archivos a tocar:** `AcademicManagementHome.jsx`, `SolicitudesAsistencia.jsx:236`, y opcionalmente `PreceptorMesaExamen.jsx`.
**Criterios de aceptación:** Gestión académica tiene "Nueva materia" una sola vez; la única acción `primary` de la vista es la dominante; "Aprobar" usa `primary` y "Rechazar" `outline`.
**Tamaño S · Depende de:** ninguna · **Suites:** `AcademicManagementHome.test.jsx`, `SolicitudesAsistencia*.test.jsx`.

### T15 — Nada deshabilitado sin explicar

**Estado: parcial.**
**Evidencia (código):**
- **P8: falso** (ver T14): Aprobar no está deshabilitado.
- **P9:** `crm/pages/Presupuesto.jsx:238` `disabled={!canManage}` en "Cargar presupuesto" **con** el aviso largo de `:252-254` que lo explica; el botón deshabilitado no tiene tooltip propio. Es el patrón de solo lectura de T10.
- **X17 confirmado:** `billing/dashboard/FinancialDashboardPage.jsx:243` `MonthPicker disabled={noBilling}` con `noBilling = firstMonth.isSuccess && !firstMonth.data?.month` (`:217`), es decir **no hay ninguna factura emitida todavía** (por eso se ve apagado en el seed). No hay texto que lo explique (solo esas dos referencias). En producción, tras la primera emisión, se habilita; lo probable es que sea un artefacto del seed vacío.
- No hay un mecanismo común para deshabilitados con motivo (hay 496 `disabled=` en `src`, la mayoría son estados de carga).
**Archivos a tocar:** `FinancialDashboardPage.jsx` (aviso breve cuando `noBilling`), `Presupuesto.jsx`/`PresupuestoDetalle.jsx` (sustituir el botón apagado por tooltip o quitar si T10 pasa a `ReadOnlyNotice`), un `DisabledReason` o wrapper de `Tooltip` en `components/`.
**Criterios de aceptación:** todo control deshabilitado por permiso o por dato ausente tiene un motivo accesible (tooltip con foco y `aria-describedby` o aviso único de pantalla); el selector de mes avisa "Todavía no hay facturación emitida".
**Tamaño S · Depende de:** T10, T14 · **Suites:** `FinancialDashboardPage.test.jsx`, `Presupuesto.test.jsx`, `components/ui/disabledStates.test.jsx`.

### T16 — Barra superior a 1280 px

**Estado: causa probable en código; falta confirmar renderizando.**
**Evidencia (código):**
- `TopNav` tiene 2 variantes de punto de quiebre (`components/topNavBreakpoint.js:1-18`): `standard` (barra visible desde `lg`, 1024 px; marca y buscador expandidos desde `xl`, 1280 px) y `wide` (barra desde 1220 px; expansión desde `2xl`, 1536 px).
- **Solo Preceptor y Subdirector usan `wide`** (`layouts/PreceptorLayout.jsx:10`, `SubdirectorLayout.jsx:10`). **Administrativo y Director usan `standard`** (`AdministrativoLayout.jsx:10`, `DirectorLayout.jsx:10`) aunque son los de más ítems (Subdirector, con casi las mismas entradas que Administrativo, sí tiene `wide`). A 1280 px (`xl`) con `standard`, la marca completa y el botón "Buscar persona" de 240 px (`features/people-search/components/PeopleSearch.jsx:81`, `w-60`, visible desde `xl`) se expanden a la vez y el `<nav>` (`TopNav.jsx:~108`, `flex min-w-0 flex-1` sin overflow) no tiene a dónde ceder: ese es el síntoma de X1.
- El Director tiene 8 entradas de primer nivel (Inicio, 6 grupos, Aprobaciones) y 44 pantallas en total (`routes/roleMenu.js` grupos del director); los grupos ya son desplegables, no una fila de 44.
- **No lo verifiqué renderizado:** solo es la causa más probable por código. No sé si `wide` alcanza para Director (8 entradas) a 1280 px.
**Archivos a tocar:** `layouts/AdministrativoLayout.jsx`, `layouts/DirectorLayout.jsx` (`topNav="wide"`); si no alcanza, `components/topNavBreakpoint.js` o el ancho del buscador.
**Criterios de aceptación:** a 1280×800 en Director y Administrativo ninguna entrada del menú queda tapada ni cortada ("Facturación" completo) y el chevron de "Académico" no toca el buscador; a 1219 px y menos se usa el menú móvil (comportamiento de `wide`). Verificar también 1366 y 1440.
**Tamaño S (si alcanza) · Depende de:** D-T16 · **Suites:** `components/TopNav.test.jsx`, `layouts/DirectorLayout.test.jsx`, `AdministrativoLayout.test.jsx`, `ShortRoleLayouts.test.jsx`.
**Decisión pendiente D-T16:** cómo escala la barra si `wide` no alcanza. **1)** `wide` para todos y buscador en modo ícono hasta `2xl` **2)** colapsar los últimos grupos en un menú "Más" **3)** mover "Buscar persona" al menú de usuario. Recomiendo probar **1** primero: es un cambio de 2 líneas y la decisión de diseño solo hace falta si falla.

### T17 — Formularios en Esquemas de evaluación

**Estado: confirmada; el hallazgo es más grande que "tabla + formulario".**
**Evidencia (código):** `evaluation/pages/DirectorEsquemasEvaluacion.jsx:96-97` pone en un `flex lg:flex-row` una `Card` `flex-[1.4]` con una **grilla de 7 columnas armada a mano** (`:98`, `:118` `md:grid-cols-7`, no `ui/table` ni `DataTable`) junto a la `Card` del formulario (`:141`): la tabla queda comprimida por el formulario lateral. Es además un incumplimiento de la regla "nunca `ui/table`/grilla a mano para datos". Los chips-control de formulario vienen de `evaluation/components/EvaluationFields.jsx` (`ChoiceChip`), que también usa el wizard de materias (`AdministrativoSubjectWizard.jsx`): tocarlo afecta a dos pantallas.
**Archivos a tocar:** `DirectorEsquemasEvaluacion.jsx`, `EvaluationFields.jsx`, `ExamBoardForm.jsx` (mismo uso de `ChoiceChip`), y un `Sheet` de formulario.
**Criterios de aceptación:** tabla (`DataTable`) a ancho completo con 7 columnas legibles; crear/editar en `Sheet`; los controles numéricos/régimen del formulario no usan el mismo componente que los filtros.
**Tamaño L · Depende de:** patrón de formulario (no existe en `components.md`) · **Suites:** `DirectorEsquemasEvaluacion*.test.jsx`, tests del wizard de materias.
**Bloqueada:** falta definir el patrón (formulario en `Sheet` vs diálogo vs página). Hasta que Gabriel decida cuál, esta tarea no se puede ejecutar. Recomiendo `Sheet` lateral en escritorio (ya usado en `ChangeSectionSheet`) y pantalla completa en mobile.

### T18 — Cabecera de tabla

**Estado: no aplica tal como está escrita; se reformula.**
**Evidencia (código):** Descuentos y Períodos tienen el **mismo markup**: `billing/discounts/DefinitionsSection.jsx:67-90` y `academic-structure/pages/PreceptorPeriodos.jsx:126-148`, ambos `Card overflow-x-auto p-0` + `DataTable` sin `compact`, y la cabecera sale del mismo token `--table-head-bg` (`theme/tokens.css:86`, `components/ui/table.jsx:49`). Por lectura de código no puedo explicar la diferencia gris vs blanca de las capturas (podría venir del estado cargando/vacío o del tema; no lo comprobé).
- **Divergencia real que sí existe:** `DataTable compact` pinta la cabecera con `bg-dialog-bg` (`DataTable.jsx:563`) y el resto con `--table-head-bg`. 11 archivos usan `compact` (Interesados, Mis tareas, Presupuesto, Listas de espera, Roster, Avisos, etc.).
**Archivos a tocar:** `components/table/DataTable.jsx:563` y los tests de `compact`.
**Criterios de aceptación:** una sola cabecera visual para `DataTable` en claro y oscuro; si `compact` solo cambia densidad, no cambia el fondo.
**Tamaño S · Depende de:** ninguna · **Suites:** `DataTable.test.jsx`.
**Pedido a Gabriel:** volver a mirar la captura de Descuentos/Períodos antes de ejecutar; si la diferencia persiste, no es de este código.

### T19 — Microcopy

**Estado: confirmada.**
**Evidencia (código):**
- **D2:** `workspace/pages/RoleHome.jsx:82-85` arma la franja con el rótulo "Al día" y `{clear.map(card => card.title).join(' · ')}: sin pendientes`; los títulos son los de las tarjetas (`workspace/hooks/useTeacherHomeCards.js:51` "Asistencia sin tomar"), así que sale "AL DÍA ✓ Asistencia sin tomar · Mesas de examen: sin pendientes". Afecta a los 5 Inicios de staff (P12 también).
- **D5:** `attendance/pages/DocenteTomarAsistencia.jsx:727` ("Elegí una comisión para exportar"), `:903` (placeholder "Elegí una comisión") y `:913` (`EmptyState` "Elegí una comisión"): la instrucción aparece 3 veces. La pantalla se llama "Tomar asistencia" pero el texto de ayuda habla de exportar.
- **D6:** título singular `evaluation/pages/PreceptorMesaExamen.jsx:383` ("Mesa de examen") vs menú "Mesas de examen"; selector con `ChevronsUpDownIcon` (`:338`) vs `ChevronDown` (`DocenteTomarAsistencia.jsx:766`) y `ui/select.jsx:48`; pestañas dentro del slot `action` (`:392-400`), por eso quedan a la derecha. El título lo cubre T02b.
**Archivos a tocar:** `RoleHome.jsx` (texto por ítem: "Asistencia: sin pendientes" o cambiar el rótulo a "Sin pendientes"), `DocenteTomarAsistencia.jsx` (deja una sola indicación), `PreceptorMesaExamen.jsx` (selector y pestañas).
**Criterios de aceptación:** la franja no contiene "sin tomar" bajo "Al día"; en Tomar asistencia sin comisión elegida la instrucción aparece una vez; en Mesas de examen el selector y las pestañas están donde indica T08.
**Tamaño S · Depende de:** ninguna · **Suites:** `StaffHome.test.jsx`, `PreceptorTeacherHome.test.jsx`, `DocenteTomarAsistencia*.test.jsx`, `PreceptorMesaExamen.loadError.test.jsx`.
**Decisión de texto (Gabriel):** propuesta de copy: "Sin pendientes: Mesas de examen · Cambios de asistencia" y el texto de ayuda de Tomar asistencia "Elegí una comisión para pasar lista".

### T20 — Vista previa del PDF rota

**Estado: causa probable hallada (no es dato de seed).**
**Evidencia (código):** la vista previa es un `<iframe src={blobUrl}>` creado con `URL.createObjectURL` (`graduation/certificates/components/TemplatePreview.jsx:37`, `graduation/signatories/hooks/useBlobUrl.js`). La política CSP de `frontend/index.html:5` y de `frontend/Caddyfile:17` define `frame-src https://accounts.google.com/gsi/` **sin `blob:`**, además de `object-src 'none'`. Un `iframe` a una URL `blob:` queda bloqueado por `frame-src`, y el navegador dibuja el ícono de página rota. Hay **3 iframes con `blob:`** afectados: `TemplatePreview.jsx:37`, `EligiblePreviewDialog.jsx:12` y `MyCertificates.jsx:169` (la vista previa del certificado del alumno).
- **No lo verifiqué:** no abrí la pantalla ni la consola. Confirmar mirando la consola del navegador ("Refused to frame 'blob:…'") antes de cambiar la política.
**Archivos a tocar:** `frontend/index.html:5`, `frontend/Caddyfile:17-18` (CSP y Report-Only), `docs/security/plan-produccion.md` (que documenta la política actual) y `frontend/src/csp.test.js` (agregar una aserción de `frame-src`). Toca despliegue/seguridad, no solo `frontend/src`.
**Criterios de aceptación:** con la CSP nueva, la vista previa de Plantilla de certificados, de egresados elegibles y de Mis certificados muestra el PDF; el resto de la política queda igual (`object-src 'none'`, sin `unsafe-eval`).
**Tamaño S · Depende de:** D-T20 · **Suites:** `src/csp.test.js`, `CertificateTemplateEditor.test.jsx`, `MyCertificates.test.jsx`, y `deploy/smoke.test.sh`.
**Decisión pendiente D-T20 (seguridad):** agregar `blob:` a `frame-src` amplía lo que la app puede incrustar. Opciones: **1)** `frame-src https://accounts.google.com/gsi/ blob:` **2)** no incrustar: abrir el PDF en pestaña nueva o descargarlo (cambia la UX en 3 pantallas). Recomiendo **1**: los blobs los genera la propia app desde respuestas autenticadas del backend; es un cambio que apruebo que hagas vos por ser la política de seguridad.

---

## Qué falta relevar (no hay tareas todavía)

- Subdirector (35 pantallas) y administrador de plataforma (5): no hay cuentas demo. Hay que crear usuarios, y eso lo aprobás vos.
- 20 pantallas de Administrativo/Director que no revisé una por una, y Mesas de examen del preceptor.
- Subpantallas (detalle de alumno, de cuota), estados con datos, de error, de carga, modo oscuro y mobile.
- Comparar lado a lado las pantallas compartidas entre roles (Padrón, Calendario).

## Cómo se mantiene

Cada vez que relevo una pantalla nueva o una divergencia, agrego el hallazgo a su informe por rol y la fila o la referencia en esta tabla en el mismo paso. Si un hallazgo no encaja en una tarea existente, abre una nueva (T21 en adelante).

## Tareas T21–T29 (relevamiento de Administrativo/Director, 2026-12-14)

Están detalladas en `pendientes-admin-director.md` (hallazgos X19–X43 y P14–P18, con evidencia `archivo:línea` o "Captura"). Todavía no tienen la verificación contra el código ni el plan de PRs que tienen T01–T20. Ampliaciones sugeridas a T02, T03, T04, T09 y T16 viven en ese archivo y no se fusionaron aquí.

## Correcciones al registro tras verificar (2026-12-14)

- P8 ("Aprobar" se veía apagado): no está deshabilitado, es `Button variant="secondary"` (`SolicitudesAsistencia.jsx:236`). Pasa a jerarquía de botones (T14), no a T15.
- T20 (vista previa del PDF rota): `frontend/index.html` declara `frame-src https://accounts.google.com/gsi/` sin `blob:`. Es causa probable; falta confirmarlo en la consola. Cambiar la CSP es una decisión de seguridad que aprueba Gabriel.
