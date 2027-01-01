# Faltantes del prototipo — Preceptor

Estado al 2026-12-15, comparando `prototipos/preceptor/index.html` con los 18 puntos P1 a P18 de `reglas-y-condicionales.md`. En los lienzos de caso de uso aparecen como nodos ámbar (estado no dibujado en el prototipo) o violeta (regla a confirmar con el dueño). Ninguno se dibujó: son insumos para decidir si se completa el prototipo.

## Estados no dibujados

| Caso | Faltante | Regla | Ruta o pantalla de origen | Tipo |
|---|---|---|---|---|
| Inicio del preceptor | Estado "Todo al día" con todos los pendientes resueltos | derivado | `#inicio` | estado |
| Inscribir alumno a un curso | Selector de comisión del curso cuando hay más de una abierta (también administrativo, subdirector y director) | regla «Inscribirse a un curso» | `/alumnos/:id/inscribir`, pestaña Curso | pantalla (el prototipo no dibuja la inscripción a cursos) |
| Padrón de alumnos | Alumno sin deuda con "Inscribir a materias" habilitado tras el pago de Administración | P7 | `#alumno-N` | estado |
| Baja y reactivación | Baja rechazada por el sistema (CANNOT_WITHDRAW, WITHDRAWAL_DATE_OUT_OF_ALLOWED_RANGE) | P6 | diálogo Dar de baja | estado |
| Baja y reactivación | Reactivación bloqueada por deuda (OUTSTANDING_DEBT_BLOCKS_REENROLLMENT, STUDENT_NOT_WITHDRAWN) | P7 | `#alumno-38` | estado |
| Baja y reactivación | Reactivación hecha por Dirección (el preceptor ve el botón deshabilitado) | P7 | `#alumno-38` | estado |
| Solicitudes de asistencia | Justificación fuera de plazo: obliga a indicar el motivo de la excepción (máx. 500) | P2 | `#solicitudes-asistencia` | estado |
| Solicitudes de asistencia | Revertir una decisión dentro de 7 días (ATTENDANCE_DECISION_REVERT_WINDOW_EXPIRED) | P1 | `#solicitudes-asistencia` (Resueltas) | estado |
| Solicitudes de ingreso | Aprobación bloqueada con documentación incompleta (ApplicationDocumentsIncompleteException) | P3, P5 | `#solicitudes-ingreso` | regla a confirmar: el prototipo permite aprobar y deja los documentos pendientes |
| Solicitudes de ingreso | El prospecto vuelve a CONTACTED al rechazar o vencer a los 30 días | P4 | `#crm-interesados` | estado |
| Listas de espera | Errores al ofrecer cupo (WAITLIST_NO_FREE_SEAT, WAITLIST_CANDIDATE_NOT_ELIGIBLE) | P8 | `#listas-espera` | estado |
| Listas de espera | Quitar de la lista con motivo de 10 a 500 y bloqueo por comprobante pendiente | P8 | `#listas-espera` | estado |
| Mesas de examen | Fecha pasada, fin de semana o feriado al agendar o mover | P13 | diálogo Nuevo llamado | estado (el prototipo solo valida que sea posterior a hoy) |
| Mesas de examen | Cerrar el acta antes de tomar la mesa (EXAM_BOARD_NOT_YET_TAKEN) | P14 | `#mesa-N` | estado (el prototipo deshabilita el botón con un motivo) |
| Mesas de examen | Reabrir el acta con motivo (INVALID_EXAM_BOARD_REOPEN_REASON) | P14 | `#mesa-N` cerrada | estado |
| CRM: interesados y etapas | Seguimiento con versión vieja (PROSPECT_FOLLOW_UP_STALE) | P9 | `#interesado-N` | estado |
| CRM: interesados y etapas | Ya asignado o responsable no elegible (PROSPECT_ALREADY_ASSIGNED, PROSPECT_ASSIGNEE_NOT_ELIGIBLE) | P11 | `#interesado-N` | estado |
| CRM: interesados y etapas | Cambio automático a "Solicitud enviada" al iniciar la solicitud | P12 | `#interesado-N` | estado |
| CRM: interesados y etapas | Etapas: el prototipo tiene 6 (Nuevo a Inscripto) más Perdido; la regla enumera NEW, CONTACTED, MEETING, DOCUMENTATION, APPLICATION_SUBMITTED, ENROLLED, LOST | P9 | `#crm-tablero` | regla a confirmar (nombres y orden) |
| CRM: tareas y presupuesto | Vacío "No tenés tareas pendientes" al completar todas | derivado | `#crm-mis-tareas` | estado |
| CRM: tareas y presupuesto | Carga del presupuesto por Dirección | derivado | `#crm-presupuesto` | regla a confirmar (qué rol carga) |
| Oferta académica y ciclos | Envío a aprobación (PENDING_APPROVAL), aprobación y rechazo con motivo; ciclo sin comisiones o con comisiones sin preceptor (CycleIncomplete, CourseCycleNotReady) | P18 | `#oferta-N` | estado (el prototipo solo crea el ciclo en borrador) |

## Rutas sin pantalla propia en el prototipo

Estados de demo del prototipo ya cubiertos como pantallas: `#alumnos-carga`, `#alumnos-error`, `#alumnos-vacio`, `#alumno-12`, `#alumno-7`, `#alumno-33`, `#alumno-38`, `#solicitudes-asistencia-vacio`, `#solicitudes-ingreso-vacio`, `#listas-espera-vacio`, `#crm-tablero-sin-permiso`, `#mesas-carga`, `#mesas-error`, `#en-riesgo-vacio`, `#mesa-2`, `#mesa-6`.

## Entradas del menú sin pantalla en el prototipo (E62, 21-dic)

El menú del prototipo sigue `roleMenu.js` de origin/develop (app#2621), pero estas entradas del app no tienen pantalla en el prototipo y quedaron fuera del menú:

- Ingreso › Interesados (CRM): Contactos (`crm/contactos`)
- Oferta y calendario › Qué se dicta: Aulas (`aulas`)

## Ajustes de contraste E61 (PR app #2880)

Calendario sin dibujar en el prototipo: selectores de Mes y Año, primer día de la semana como grupo segmentado Lunes/Domingo y aviso «Faltan feriados de {año}» con «Cargar feriados» solo con permiso. Ruta del app: `/<rol>/calendario`. Pendiente decidir si se completa el prototipo.

## Pendiente tras la puesta al día del 31-dic (app #3181, develop `1530dfe3b`)

Pantallas del app sin dibujar en el prototipo de este rol:

- Campañas (`crm/campanias`): la ruta admite Preceptor, pero el permiso `crm.read_campaign` no viene de base para ese rol; sin prototipo

## Pantallas de comisión sin prototipo (31-dic-2026)

El prototipo del preceptor no dibuja la comisión, así que no refleja todavía lo aprobado en https://claude.ai/artifact/MuytVWms63qv9vsj87BCgp: tomar asistencia (con sus estados docente sin marcar, permitido y ya cargada) y los avisos con alta, edición y borrado propios. Tampoco se regeneraron especificación, anatomía, catálogo ni lienzos para estas rutas.
