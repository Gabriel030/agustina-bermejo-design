# Plan de alineación por olas

Generado el 2026-12-15 desde `seguimiento/tareas.json` y `seguimiento/decisiones.json`. Fuentes: `relevamiento/tareas-alineacion.md` (T01–T20, verificadas contra el código el 2026-12-14), `pendientes-admin-director.md` (T21–T29) y `criterio-consistencia.md`. Tracker: #2130 (label `ui-alignment`, issues #2131–#2166). Seguimiento: `seguimiento/progreso.md`.

Avisos de rigor:
- Los tamaños de UI-T21 a UI-T34 son provisorios (las fuentes no los estiman); en `tareas.json` figuran como `tamFuente: provisional`.
- Las decisiones marcadas "inferida" las armó este plan a partir de los hallazgos; no están en una fuente con recomendación.
- La numeración de la fuente repite PR-9 (T01, y dentro del bloque PR-7…11 de T03b). Los paquetes de T03b se renombraron T03b-1…5.
- `prototipos/_auditoria/audit.mjs`, citado en el criterio §8, no existe en la carpeta de diseño; la auditoría de tablas se hace a mano (ver Validación).
- Los 9 archivos con `flex-1` de PR-5 están nombrados solo en parte en las fuentes: hay que hacer `grep` antes de lanzar.

## Regla de lanzamiento (semáforo)

- Verde: hasta 3 agentes de código a la vez. Máximo 2 con Maven (ninguna tarea de este plan los necesita todavía). Vitest siempre con `--maxWorkers=2`; lint solo de los archivos tocados, la suite completa corre en CI.
- Amarillo: solo investigación o specs; no se lanza código.
- Rojo: no se lanza nada. Al momento de armar este plan la máquina estaba en rojo (carga 10,7 sobre 8 núcleos), por eso no se lanzó ningún agente.
- Modelos: Sonnet para código, haiku para tareas mecánicas, nunca Opus para agentes. Revisiones con Sonnet.
- Tope de tokens de plataforma por paquete (cuenta del agente x 2,2): arreglo S 80k; migración de consumidores M 120k; api más consumidores 160k; spec o doc 100k; revisión 100k; motor 200k. Informe al 50 % y 80 %; corte duro al 100 % o a los 90 minutos.
- Cada PR sale de `develop`, rama propia, `--base develop`, y antes de abrirlo corre local `npm run lint && npm run build:check && npm run test` en `frontend/`. Cada PR cierra su issue con `Closes #NNNN` y se titula "(UI alineación PR-n)" para que `progreso.mjs` lo detecte.

## Ola 0: decisiones de Gabriel

Ordenadas por cuántas tareas desbloquean (después, por celdas de la matriz que tocan). Las que no bloquean (D-T16, D-T19) van al final. Todas están pendientes.

| Decisión | Tareas que desbloquea | Celdas | Origen | Pregunta | Recomendación |
|---|---|---|---|---|---|
| D-T03 (#2133) | 3 | 68 | fuente | ¿Qué ícono representa cada caso de EmptyState (hoy 34 emojis distintos)? | Opción 1. |
| D-T08 (#2138) | 2 | 24 | fuente | Doble nivel de pestañas (Mis carreras, Recordatorios de pago, AdministrativoSubjects, StaffGraduationCertificates): ¿cómo se resuelve el segundo nivel? | Opción 2 para Mis carreras y opción 1 para Recordatorios. |
| D-T04 (#2134) | 2 | 20 | fuente | Mis tareas abre con vencidas filtradas: ¿se saca el filtro por defecto o se mantiene nombrado en el resumen? | Opción 2 (es la vista útil del día); si preferís la regla estricta nada abre filtrado, opción 1. |
| D-T17 (#2147) | 2 | 8 | fuente | Patrón de formulario (no existe en components.md): ¿Sheet, diálogo o página? | Opción 1 (ya se usa en ChangeSectionSheet). |
| D-T33 (#2163) | 2 | 1 | inferida | Pagos del Alumno: ¿lista inscripciones (como hoy) o cuotas (como el diseño)? | Sin recomendación en las fuentes. Antes de decidir, investigación de solo lectura: ¿qué endpoint da las cuotas y cómo agrupa hoy la pantalla? (Inferida.) |
| D-T34 (#2164) | 2 | 0 | inferida | ¿visual-diff es criterio obligatorio de toda tarea de pantalla y dónde vive la herramienta (repo o carpeta de diseño)? | Opción 1 por ahora: depende de playwright-core y de levantar backend demo, lo hace el dueño; cuando se estabilice, pasarlo al repo. (Inferida.) |
| D-T01 (#2131) | 1 | 101 | fuente | Banner de términos: (a) ¿hay requisito legal de bloqueo (aceptar para seguir)? (b) ¿la campana muestra el pendiente? (c) platform admin: ¿sin banner o banner en Primer director? | Sin bloqueo; descarte en sessionStorage por usuario, limpiado en logout; campana opción 1; platform admin sin banner. Si hay requisito legal, la tarea cambia de naturaleza y hace falta una spec. |
| D-T02 (#2132) | 1 | 84 | fuente | Título = texto del menú deja 11 desacuerdos. (a) ¿gana el menú, gana el título o caso por caso? (b) ¿Pagos o Mis pagos? (c) ¿miga única en PageContainer (T02c, L)? | Gana el menú; Pagos; T02c no por ahora. |
| D-T09 (#2139) | 1 | 22 | fuente | StatCard: ¿posición del ícono y si el KPI es clickeable? | Opción 1. |
| D-T27 (#2157) | 1 | 16 | inferida | Mesas de examen: ¿listado (DataTable) o combobox de búsqueda? Hay que ver el detalle con datos. | Opción 1: es un conjunto no acotado de staff (criterio §1) y hoy no se ven fechas, estados ni cuántas hay. Verificar antes con datos reales. (Inferida.) |
| D-T28 (#2158) | 1 | 14 | fuente | Redacción de los textos nuevos de Constancias, Emitir por excepción, Simulador, Emisión mensual, WhatsApp y Términos del pago anual. | Un agente de solo lectura prepara un borrador por pantalla (X31–X34, X37, X39) para que solo apruebes o corrijas. (Inferida.) |
| D-T13 (#2143) | 1 | 9 | fuente | Quitar de Recordatorios de pago: ¿pide confirmación o ofrece Deshacer? | Opción 2. La regla principal=fila, hasta 2 secundarias, 3 o más en menú queda como está propuesta. |
| D-T24 (#2154) | 1 | 9 | inferida | ¿Notice lleva ícono y título en bloque (props icon y bordered) o se acepta el componente real? | Opción 1: la decisión 1 del 14-dic ya define ⓘ/▲/🔒 por tipo de aviso y el criterio §7 los exige; sin ícono en Notice no hay forma de diferenciarlos. (Inferida; la fuente no trae recomendación.) |
| D-T25 (#2155) | 1 | 6 | inferida | Patrón único para cambiar una configuración (Ajustes, Bloqueo por deuda, Medios de pago, WhatsApp) y vocabulario de encendido. | Opción 3 con vocabulario Activado/Desactivado y el texto de Ajustes (Cambiá un valor para habilitar Guardar) como modelo para botones deshabilitados. (Inferida; depende de D-T17.) |
| D-T11 (#2141) | 1 | 5 | fuente | Facturación sin búsqueda: ¿texto de ayuda, últimos alumnos consultados o ambos? | Opción 1 (no hay dato de recientes hoy; no se verificó si el backend lo ofrece). |
| D-T20 (#2150) | 1 | 3 | fuente | CSP: ¿agregar blob: a frame-src o no incrustar el PDF? Es política de seguridad, la aprueba Gabriel. | Opción 1 (los blobs los genera la propia app desde respuestas autenticadas). Antes confirmar en consola: Refused to frame blob (el inventario ya registra ese error en Plantilla de certificados). |
| D-T12 (#2142) | 1 | 2 | fuente | Calendario: ¿solo tooltip, unificar 2 de 3 o unificar los 3 (hay 3 grillas de mes)? | Opción 1 ahora y opción 2 como PR aparte; el tercero es un selector de fechas de configuración. |
| D-T29 (#2159) | 1 | 2 | inferida | Nombres definitivos de menú duplicados o ambiguos: Aprobaciones (Administrativo vs Director), Egresos / Egresos por verificar / Aprobaciones > Egresos, Corridas de facturación / Emisión mensual. | Distinguir por el verbo: lo que pedís a la dirección (Administrativo) y lo que decidís (Director) con nombres distintos. (Inferida; sin recomendación en la fuente.) |
| D-T30 (#2160) | 1 | 0 | inferida | ¿Qué manda: el diseño o el componente real? Medidas: Button 36/13/600 vs 32/14/500; fila de tabla 48 px y padding 16 vs contenido+16 y 8 px; Dialog 460/24/18 vs 384/16/16; chip del segmentado. | Por componente, con el real como base: la plantilla de encargo prohíbe forzar medidas con className y cambiar un componente compartido mueve toda la app. Diseño manda solo donde el criterio lo exige (pie de tabla, vacío con ícono, Notice con ícono: ya están en otras tareas). (Inferida.) |
| D-T31 (#2161) | 1 | 0 | inferida | Segmentado con contador en píldora, Notice con ícono, calendario del prototipo, saludo de Inicio: ¿qué se crea y qué se descarta? | Crear Avatar, DateBox, DescriptionList, ChoiceCard y cabecera de perfil; resolver pie de tabla, vacío con tile y Notice en sus tareas (T05, T03, T24); contador del segmentado y calendario siguen a D-T30 y D-T12; Saludo: verificar antes de crear. (Inferida.) |
| D-T32 (#2162) | 1 | 0 | inferida | Breakpoint móvil: ¿768 px (prototipo) o 1024 px (app)? | Opción 1: con 44 entradas en Director la barra superior no cabe en 768 a 1023 px; bajar la app obligaría a rediseñar TopNav. (Inferida.) |
| D-T35 (#2165) | 1 | 0 | fuente | Confirmar las reglas a confirmar del prototipo ampliado del Alumno (recargo por mora 0,2 % y 5 días de gracia, comprobante parcial, rechazo por fecha, sin medios de pago, orden de evaluación de la inscripción, umbral de deuda, asistencia 25 %, botón de habilitación, etc.). | Sin recomendación escrita; hasta confirmar, cada regla queda fuera del PR. |
| D-T16 (#2146) | 0 | 0 | fuente | Barra superior a 1280 px: si topNav wide no alcanza, ¿cómo escala? | Probar la opción 1 primero (2 líneas); la decisión de diseño solo hace falta si falla. Bloquea solo si wide no alcanza. |
| D-T19 (#2149) | 0 | 0 | fuente | Aprobar el copy propuesto: Sin pendientes: Mesas de examen · Cambios de asistencia, y Elegí una comisión para pasar lista. | Aprobar; ya está en implementación en el PR #2129 (no bloquea el arranque). |

Opciones completas de cada decisión: `seguimiento/decisiones.json`.

## Olas de ejecución

Ola 1: sin dependencias ni decisiones. Ola 2: depende de una decisión o de un paquete de la Ola 1. Ola 3 y 4: dependen de paquetes de olas anteriores. Los paquetes de una ola que siguen bloqueados por una decisión no arrancan aunque su ola sea anterior a la de otros.

### Ola 1

| Paquete | Tareas | Tam | Peso | Depende de | Decisiones |
|---|---|---|---|---|---|
| PR-3 | UI-T02 | S | 1 | - | - |
| PR-16 | UI-T05 | M | 3 | - | - |
| PR-2 | UI-T07 | S | 1 | - | - |
| PR-5 | UI-T08 | S | 1 | - | - |
| PR-14 | UI-T10 | M | 3 | - | - |
| PR-4 | UI-T14, UI-T15, UI-T19 | S | 1 | - | - |
| PR-1a | UI-T16 | S | 1 | - | - |
| PR-25 | UI-T18 | S | 1 | - | - |
| T22 | UI-T22 | S | 1 | - | - |

### Ola 2

| Paquete | Tareas | Tam | Peso | Depende de | Decisiones |
|---|---|---|---|---|---|
| PR-9 | UI-T01 | M | 3 | - | D-T01 |
| PR-12 | UI-T02 | M | 3 | PR-3 | - |
| PR-6 | UI-T03 | M | 3 | - | D-T03 |
| T08b | UI-T08 | M | 3 | - | - |
| T08c | UI-T08 | M | 3 | - | - |
| PR-13 | UI-T09 | M | 3 | - | D-T09 |
| T12a | UI-T12 | S | 1 | - | D-T12 |
| PR-24 | UI-T13 | M | 3 | - | D-T13 |
| PR-15 | UI-T15 | S | 0.5 | PR-4, PR-14 | - |
| PR-1b | UI-T20 | S | 1 | - | D-T20 |
| T21 | UI-T21 | M | 3 | PR-16 | - |
| T23 | UI-T23 | M | 3 | PR-16 | - |
| T28 | UI-T28 | S | 1 | - | D-T28 |
| T29 | UI-T29 | S | 1 | - | D-T29 |
| T34 | UI-T34 | S | 1 | - | D-T34 |
| T36 | UI-T36 | M | 3 | PR-3 | - |

### Ola 3

| Paquete | Tareas | Tam | Peso | Depende de | Decisiones |
|---|---|---|---|---|---|
| T03b-1 | UI-T03 | M | 3 | PR-6 | D-T03 |
| T03b-2 | UI-T03 | M | 3 | PR-6 | D-T03 |
| T03b-3 | UI-T03 | M | 3 | PR-6 | D-T03 |
| T03b-4 | UI-T03 | M | 3 | PR-6 | D-T03 |
| T03b-5 | UI-T03 | M | 3 | PR-6 | D-T03 |
| PR-17 | UI-T04 | S | 1 | PR-6, PR-16 | D-T04 |
| PR-18 | UI-T04 | M | 3 | PR-6, PR-16 | D-T04 |
| PR-19 | UI-T04 | M | 3 | PR-6, PR-16 | D-T04 |
| PR-20 | UI-T04 | L | 5 | PR-6, PR-16 | D-T04 |
| PR-23 | UI-T11 | M | 3 | PR-17 | D-T11 |
| T24 | UI-T24 | M | 3 | - | D-T24 |
| T26 | UI-T26 | M | 3 | - | D-T08 |
| T27 | UI-T27 | L | 5 | - | D-T27 |
| T30 | UI-T30 | L | 5 | - | D-T30 |
| T31 | UI-T31 | L | 5 | - | D-T31 |
| T32 | UI-T32 | M | 3 | - | D-T32 |

### Ola 4

| Paquete | Tareas | Tam | Peso | Depende de | Decisiones |
|---|---|---|---|---|---|
| PR-21 | UI-T06 | M | 3 | PR-16 | - |
| PR-22 | UI-T06, UI-T07 | S | 0 | PR-21 | - |
| PR-26 | UI-T12 | L | 5 | - | D-T12 |
| T17-1 | UI-T17 | L | 5 | - | D-T17 |
| T25 | UI-T25 | L | 5 | - | D-T25 |
| T33 | UI-T33 | M | 3 | - | D-T33 |
| T35 | UI-T35 | L | 5 | - | D-T35 |

## Ola 1 en detalle (lanzable sin decisiones)

Archivos según `tareas-alineacion.md` (verificado contra el código el 2026-12-14). Modelo y tope de tokens siguen la regla de arriba.

| Paquete | Tarea e issue | Tam | Archivos a tocar | Modelo | Tope | Criterio de aceptación |
|---|---|---|---|---|---|---|
| PR-4 | UI-T14 #2144, UI-T15 #2145 (parte), UI-T19 #2149 | S | AcademicManagementHome.jsx, SolicitudesAsistencia.jsx:236, RoleHome.jsx, DocenteTomarAsistencia.jsx, PreceptorMesaExamen.jsx | ya hecho: PR #2129 abierto | - | Gestión académica con "Nueva materia" una sola vez; "Aprobar" primary y "Rechazar" outline; la franja no dice "sin tomar" bajo "Al día"; Tomar asistencia con una sola instrucción |
| PR-3 | UI-T02 #2132 (T02a) | S | layouts/RoleShell.jsx, Pagos (h1), 3 páginas con la miga en orden | sonnet | 80k | RoleShell no pinta miga de 1 nivel; Pagos tiene h1; las 3 páginas conservan la miga en el orden correcto |
| PR-2 | UI-T07 #2137 (parte 1) | S | audit/lib/auditLabels.js, auditLabels.test.js | haiku | 80k | todo rol en Auditoría es pill neutral; test actualizado |
| PR-25 | UI-T18 #2148 | S | components/table/DataTable.jsx:563, tests de compact | haiku | 80k | una sola cabecera visual de DataTable en claro y oscuro; compact solo cambia densidad |
| PR-1a | UI-T16 #2146 | S | layouts/AdministrativoLayout.jsx, layouts/DirectorLayout.jsx (topNav="wide") | sonnet | 80k | a 1280x800 ninguna entrada del menú queda tapada ni cortada ("Facturación" completo) y el chevron de Académico no toca el buscador; a 1219 px o menos menú móvil; verificar 1366 y 1440 |
| PR-5 | UI-T08 #2138 (T08a) | S | DocenteMisComisiones.jsx (variant="line") y quitar flex-1 en 9 archivos (grep previo) | sonnet | 80k | pestañas sin flex-1; Mis comisiones con variante line |
| PR-14 | UI-T10 #2140 | M | components/charts/InfoTip.jsx movido a components/InfoTip.jsx con re-export (32 imports), components/PopoverMark.jsx (retirar), RepeaterMark.jsx, OtherCohortMark.jsx, nuevo components/ReadOnlyNotice.jsx, 13 sitios de solo lectura, AlumnoMisCarreras.jsx, identity/lib/regularity.js, crm/components/CrmNotice.jsx | sonnet | 160k | un solo InfoTip; condiciones permanentes con Notice/ReadOnlyNotice; los 32 imports siguen compilando |
| PR-16 | UI-T05 #2135 | M | components/Paginador.jsx (props total, pageSize), components/table/DataTable.jsx (ServerFooter y pie cliente), billing/runs/NightlyRunsTab.jsx, StepItemsTable.jsx, constantes de página | sonnet | 160k | "Mostrando X-Y de N" en todo listado paginado; tamaño 25; antes de cambiar size confirmar con el backend el tope de cada endpoint (no verificado) |
| T22 | UI-T22 #2152 | S (provisorio) | EmptyState: copy, CTA duplicada y Limpiar; archivos no listados en las fuentes: hay que relevarlos antes | haiku | 80k | sin CTA duplicada; "Limpiar" presente donde corresponde |

Matriz de conflictos (archivos en común o regiones del mismo archivo):

| Par | Conflicto | Resolución |
|---|---|---|
| PR-25 y PR-16 | ambos tocan components/table/DataTable.jsx (cabecera en la línea 563, pie en ServerFooter) | un solo agente, uno tras otro, PR-16 primero |
| PR-14 y PR-4 | PR-15 (Ola 2) toca Presupuesto.jsx y depende de ambos; hoy no se pisan | PR-15 espera a PR-4 (PR #2129) y a PR-14 |
| PR-5 y PR-4 | PreceptorMesaExamen.jsx aparece en PR-4 y la T08 menciona pestañas y selector de Mesas de examen | grep de los 9 archivos de PR-5 antes de lanzar; si coincide, secuenciar tras PR-4 |
| PR-5 y PR-14 | AlumnoMisCarreras.jsx está en PR-14 y podría tener pestañas con flex-1 | mismo grep; secuenciar si coincide |
| PR-3 y PR-12 (Ola 2) | PR-12 depende de PR-3 y de D-T02 | PR-12 después de mergear PR-3 |
| T22 y T03b-1…5 (Ola 3) | el copy de EmptyState y su migración tocan los mismos archivos | T22 se mergea antes de T03b |
| PR-3, PR-2, PR-1a | sin archivos en común según las fuentes | pueden ir en paralelo |

Reparto propuesto de agentes (máximo 3 de código simultáneos, sin Maven):
- Agente A (sonnet): PR-16, luego PR-25 (misma pieza DataTable).
- Agente B (sonnet): PR-3, luego PR-1a, luego PR-2 (pequeños, sin archivos en común).
- Agente C (sonnet): PR-14, luego PR-5 (tras el grep).
- T22 queda en cola hasta liberar un agente y relevar sus archivos. PR-4 está en revisión (#2129): no se relanza.

## Olas 2 a 4: resumen operativo

- Ola 2 destrabada por la Ola 1: PR-6 (EmptyState nuevo, M, necesita D-T03), PR-12 (títulos, necesita PR-3 y D-T02), PR-15 (T15, necesita PR-4 y PR-14), UI-T21 y UI-T23 (necesitan PR-16), UI-T36 (necesita PR-3). Con una decisión: PR-9 (T01, D-T01), PR-13 (T09, D-T09), PR-24 (T13, D-T13), T08b/T08c (D-T08), T12a (D-T12), PR-1b (T20, D-T20), T28 (D-T28), T29 (D-T29), T34 (D-T34).
- Ola 3: T03b-1…5 (migración de 179 archivos por feature, después de PR-6), PR-17…20 (T04, un PR por pantalla, necesitan PR-6 y PR-16), PR-23 (T11, necesita PR-17), UI-T24, T26, T27, T30, T31, T32.
- Ola 4: PR-21 y PR-22 (T06, necesitan PR-16; PR-22 también PR-21), PR-26 (T12 calendario, L), T17-1 (formularios, necesita el patrón de D-T17), T25 (necesita UI-T17), T33, T35 (necesita UI-T33 y UI-T34).
- Los paquetes Maven (backend) no existen todavía en este plan: el único candidato mencionado en las fuentes es el endpoint de cuotas para UI-T33 (a investigar antes de decidir D-T33), y el tope de "size" de cada endpoint para PR-16.

## Cómo se valida cada tarea

1. Tests: la suite de los archivos tocados con Vitest `--maxWorkers=2`, más lint de esos archivos; la suite completa la corre el CI antes de mergear.
2. Contra el prototipo: `especificacion/visual-contract/visual-diff.mjs` (1280x800 y 390x844, claro y oscuro). Aceptación: 0 componentes faltantes, mismos conteos y orden, 0 desvíos bloqueantes, 5 % o menos de desvíos mayores, 6 % o menos de diferencia de píxeles, altura de página dentro del 15 %. Requiere frontend y backend demo levantados, que arranca el dueño; mientras la máquina esté en rojo no se corre.
3. Auditoría de tablas a mano (no existe audit.mjs): contra `relevamiento/tablas-datatable.json` y el criterio §1.
4. Matriz: al cerrarse el issue de una tarea, `progreso.mjs` marca como conformes las celdas que esa tarea cura. Las celdas `SIN-TAREA:Xnn` (5) nunca cierran sin una tarea nueva.

## Decisiones de Gabriel registradas (2026-12-15)

- **D-T03 (estados vacíos):** Opción 1. Un solo `EmptyState` con ícono lucide en recuadro y 3 variantes (sin datos, sin resultados de búsqueda, sin permiso). Desbloquea UI-T03 (#2133) y las tareas que dependen.
- **D-T08 (pestañas y segmentado):** según el plan: Mis carreras con opción 2 (pestañas de línea de un solo nivel) y Recordatorios con opción 1. Desbloquea UI-T08 (#2138), parte de doble nivel.
- **D-T04 (filtros de tabla):** vista útil del día (opción 2): cada tabla abre con el filtro más útil activo y un aviso claro para quitarlo. Desbloquea UI-T04 (#2134).
- **D-T17 (formularios largos en Esquemas de evaluación):** panel lateral Sheet, como `ChangeSectionSheet`. Desbloquea UI-T17 (#2147).
- **Navegación (2026-12-15, ver criterio-consistencia.md §9):** migas con 2 o más niveles y flecha "‹ padre" en móvil; el gesto atrás usa el historial real y cierra capas; pestañas/filtros/orden no suman historial. UI-T36 (#2166).

## Decisiones de Gabriel registradas (2026-12-16)

- **D-T33 (Mis pagos del Alumno):** cuotas directo con filtros Todas/Pendientes/Vencidas/Pagadas (`KpiSegmentedGroup`), como el mock; la tabla de inscripciones deja de ser la vista principal. UI-T33 (#2163).
- **Tarjeta «Pagá el año completo»:** se muestra solo si sirve (oferta disponible, pedido en curso, deuda con cómo regularizar); se oculta en fuera de fecha, sin meses, sin promoción, con beca. El aviso temporal tras cerrar la fecha NO se implementa (no decidido). Se resuelve en el mismo PR de UI-T33.
