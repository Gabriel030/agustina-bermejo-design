# Reglas de negocio y caminos condicionales por rol

Fuente primaria: código de `origin/develop`, commit `1945c3823e4d592ce452c43c4ceb6e75063db4f6` (2026-12-14), leído en el worktree `/private/tmp/claude-501/s/767854436401/scratchpad/develop-wt`. Las rutas de evidencia son relativas a ese worktree; `B/` = `backend/src/main/java/com/red_escuela/backend/`, `F/` = `frontend/src/`, `R/` = `docs/billing/decision-registry.md` (D-xxx).

Convenciones:
- Evidencia "código" = leí el archivo. Evidencia "mensaje" = solo vi el texto en `F/api/domainErrorMessages.js` o `billingErrorMessages.js`, sin leer el servicio (marcado **[msg]**).
- Columna "¿Dibujado?": sí / no / parcial según una búsqueda por texto y por rutas en los `index.html` de los prototipos. **No abrí cada pantalla**: "sí" significa que la ruta o el texto existe; "?" significa que no pude confirmarlo. Hay que revisarlo con la vista abierta.
- El código gana sobre `docs/` y el registro de decisiones. Las contradicciones están al final.

---

## ALUMNO

### Puntos de decisión

| # | Flujo | Condición | Si se cumple | Si no | ¿Bucle? | Mensaje / pantalla | Evidencia | ¿Dibujado? |
|---|---|---|---|---|---|---|---|---|
| A1 | Pagos – ver estado | ¿Cargó el estado de pagos? | Muestra Al día / Moroso / Suspendido / Dado de baja | "No pudimos cargar el estado de tus pagos, así que no podemos mostrarte si tenés deuda." + Reintentar | Sí, vuelve a cargar | Pagos | `F/features/billing/pages/AlumnoPagos.jsx:20-25` | parcial: `#pagos`, `#pagos-deuda`, `#pagos-sin-deuda`; error de carga no confirmado |
| A2 | Pagar cuota | Cuota emitida y PENDING u OVERDUE y sin comprobante en revisión | Botón "Pagar" | Si hay comprobante en revisión: "Ver estado"; si ya está pagada: "Esta cuota ya está saldada…" | No | Detalle de cuota | `F/lib/billing.js:29-44`, `AlumnoPagoDetalle.jsx:55-130`, `AlumnoPagarSeleccion.jsx` | parcial: `#cuota-<id>` |
| A3 | Elegir medio | ¿`mpEnabled` en la config? | Tarjeta habilitada | Tarjeta con pill "Próximamente" y "Por ahora podés pagar por transferencia…" | No | "¿Cómo querés pagar?" | `AlumnoPagarSeleccion.jsx` | parcial: `#pago-tarjeta-<id>` existe; el estado "Próximamente" no confirmado |
| A4 | Elegir medio | ¿Hay CBU o alias configurado? | Transferencia disponible | Si tampoco hay tarjeta: "No hay medios de pago disponibles… Contactate con administración" | No | Selección | `AlumnoPagarSeleccion.jsx` | no |
| A5 | Pago con tarjeta | Resultado de la pasarela (`status`) | success: "Pago realizado". pending: "te notificaremos" | failure: "Pago fallido…" + botón "Intentar con otro método de pago" | **Sí** → `/alumno/pagos/:id/seleccion` | Estado del pago | `F/features/billing/pages/AlumnoPagoEstado.jsx` | parcial: solo la ruta de tarjeta; fallido no confirmado |
| A6 | Pago por transferencia | ¿Subió el comprobante? | Queda PENDING_REVIEW "Comprobante en revisión"; la cuota pasa a "En revisión" | — | No | Pantalla transferencia | `AlumnoPagarTransferencia.jsx:137-165` | sí: `#pago-transferencia-<id>` |
| A7 | Revisión del comprobante | Decisión del staff | APPROVED / APPLIED_TO_DEBT (aplicado a deuda anterior) / PARTIAL ("Revisamos parte de tu transferencia") | REJECTED con motivo; DATE_MISMATCH "La fecha de la transferencia no coincide" | **Sí** → vuelve a "Pagar" y sube otro comprobante | "Comprobante rechazado: <motivo>" | `AlumnoPagarTransferencia.jsx:137-165`, `AlumnoPagoDetalle.jsx`; `B/billing/payment/policy/ReceiptTransferDateMatchesUploadDatePolicy` | no: no hay texto "Comprobante rechazado" en el prototipo |
| A8 | Comprobante y mora | ¿Subido hasta el vencimiento? | Protege del recargo | Después del vencimiento: el recargo corre hasta la fecha de subida | No | Mensaje del comprobante | `B/billing/payment/policy/ReceiptUploadedByDueDatePolicy`; R D-154, D-186, D-243 | no |
| A9 | Imputación | ¿El comprobante cubre facturas completas? | Cubre las más viejas primero; el excedente va a saldo a favor | Una factura se paga entera o no se paga | No | Detalle / saldo | `B/billing/payment/policy/ReceiptCoversOldestInvoicesFirstPolicy`; R D-089, D-134, D-136 | parcial: hay `notas-credito`; saldo a favor no confirmado |
| A10 | Recargo por mora | Pasado el vencimiento + gracia | Recargo **diario** desde el vencimiento original, con nota de débito, sin tope | Dentro de la gracia: sin recargo | No | Cuota vencida | `B/billing/configuration/domain/LatePaymentTerms.java` (tasa diaria, gracia, días de suspensión); R D-331, D-345 | parcial: la palabra "recargo" aparece 1 vez en el prototipo del alumno |
| A11 | Suspensión | Cuota impaga a fin de mes (valor por defecto, configurable) | Inscripción suspendida (Suspendido); se levanta dejando en 0 lo vencido | Al día | No | Estado de cuenta | `LatePaymentTerms.suspensionAfterDays/InvoiceCount`; R D-241, D-306, D-473 | parcial |
| A12 | Pago anual | ¿Ventana abierta, sin beca, sin deuda vencida, no pasó a mensual? | Puede pedir el anual por adelantado | Mensajes ANNUAL_UPFRONT_*, UPFRONT_WINDOW_CLOSED, SCHOLARSHIP_NOT_AVAILABLE_WITH_ANNUAL_UPFRONT | Si se rechaza el comprobante: se descarta la factura anual y vuelve a mensual | Tarjeta AnnualUpfront | `F/api/billingErrorMessages.js`; R D-131, D-152, D-156, D-302 **[msg]** | sí: `#pagos-anio` |
| A13 | Nota de crédito | ¿Hay notas de crédito? | Listado | Vacío | No | Notas de crédito | R D-216, D-253 | sí: `#notas-credito` |
| A14 | Inscribirse a materia | Programa activo, alumno confirmado y activo | Sigue al próximo control | PROGRAM_ENROLLMENT_REQUIRED / STUDENT_NOT_CONFIRMED / STUDENT_NOT_ACTIVE | No | Toast por código | `B/enrollment/service/SubjectSectionEnrollmentService.java:127-179` | no |
| A15 | Inscribirse a materia | Comisión abierta, no cerrada y dentro de la ventana | Sigue | SECTION_NOT_OPEN_FOR_ENROLLMENT / ENROLLMENT_WINDOW_CLOSED | No | Toast | idem, líneas 445-457 | no |
| A16 | Inscribirse a materia | ¿Matrícula del período pagada? | Sigue | Aviso "Para inscribirte tenés que pagar la matrícula…" + botón "Pagar matrícula" (si el comprobante está en revisión: "Tu comprobante de matrícula está en revisión…"; si fue anulada: "Consultá con la administración…") | Sí: pagar y volver a inscribirse | AvisoMatricula | `F/features/.../AvisoMatricula.jsx`; ENROLLMENT_FEE_NOT_PAID_FOR_TERM | no |
| A17 | Inscribirse a materia | ¿Cuotas vencidas ≤ umbral (por defecto 0)? | Sigue | Bloqueo por deuda (SUBJECT_ENROLLMENT_BLOCKED_BY_DEBT): "Se regulariza pagando en Pagos o con una habilitación de Administración." | Sí: paga y reintenta | Toast + aviso genérico | `B/billing/debtblock/service/DebtBlockGuardPortAdapter.java:44-90`; `V541__debt_block_rules.sql:13-15` | parcial: `#bloqueado-deuda` existe, contenido no verificado |
| A18 | Inscribirse a materia | ¿Ya inscripto / materia fuera del plan / ya aprobada o regular? | Sigue | ALREADY_ENROLLED_IN_SUBJECT / SUBJECT_NOT_IN_ENROLLMENT_PLAN / SUBJECT_ALREADY_APPROVED, _REGULAR, _APPROVED_BY_EQUIVALENCE | No | Toast | `SubjectSectionEnrollmentService.java:149`, `subjectRetakeGuard` | no |
| A19 | Inscribirse a materia | ¿Cumple correlativas? | Sigue | PREREQUISITE_NOT_MET: "No se cumple la correlatividad: <materia> (nota mínima X, tu nota Y)" | No | Toast | `SubjectSectionEnrollmentService.java:417-433` | no (cero menciones de "correlativ" en los 5 prototipos) |
| A20 | Inscribirse a materia | ¿Hay cupo? | ENROLLED | **Lista de espera** (WAITLISTED), no es rechazo | No (promoción posterior) | Estado en la comisión | `SubjectSectionEnrollmentService.java:376-380` | no (0 menciones de lista de espera en el prototipo del alumno) |
| A21 | Inscribirse a materia | ¿Se pisa el horario? | Comisión deshabilitada con "Se pisa con …" | Elegible | No | Paso 2 del flujo | `F/features/.../InscripcionMaterias.jsx` (usa horario MOCK `lib/horarioMock.js`) | no |
| A22 | Cambio de comisión | ¿Sin registros en la comisión? | Permite cambiar | SECTION_HAS_RECORDS "hablá con Administración"; SECTION_SCHEDULE_OVERLAP | No | Toast | `SubjectSectionEnrollmentService.java:280` | no |
| A23 | Inscripción a carrera/curso (alta) | ¿Ventana abierta, DNI cargado, documentos adjuntos? | Sigue | Mensajes: ventana cerrada, DNI obligatorio, "Adjuntá el frente y el dorso del DNI y el analítico del secundario"; límites 3 MB c/u, 10 MB total, PDF/JPG/PNG | Sí: corrige y reenvía | Wizard | `F/features/.../InscripcionWizard.jsx:88-114` | parcial: `#oferta`, `#oferta-<id>` |
| A24 | Admisión a carrera | Solicitud enviada sin pago | Al aprobar se emite la factura de matrícula de ingreso; se confirma al pagar | Si se cierra la admisión y no pagó: la solicitud vence y la factura se anula con nota de crédito automática | No | ADMISSION_FEE_AWAITING_PAYMENT "Revisá Mis facturas" | R D-227..D-232; `B/enrollment/service/PendingApplicationExpiryJob` (30 días por defecto, `app.enrollment.pending-application-expiry-days`) | no |
| A25 | Curso lleno | ¿`cursoLleno`? | Ofrece lista de espera | Inscripción normal | No | Wizard de curso | `InscripcionWizard.jsx` | no |
| A26 | Rendir final | Mesa SCHEDULED, programa activo, matrícula pagada, deuda (contexto FINAL_EXAM) ≤ umbral | Sigue | EXAM_BOARD_CLOSED / FINAL_EXAM_REGISTRATION_BLOCKED_BY_DEBT, etc. | Sí (pagar y volver) | Toast | `B/evaluation/specialist/ExamBoardRegistrationManager.java:99-171` | no: los prototipos del alumno no tienen ruta de mesas |
| A27 | Rendir final | ¿Dentro del plazo de inscripción? | Sigue | Solo con excepción LATE_EXAM aprobada por Dirección (se consume una vez) y antes de la fecha de examen | No | Toast | `ExamBoardRegistrationManager.java`; `B/enrollment/controller/DirectorApprovalRequestController.java` | no |
| A28 | Rendir final | ¿Regular, no libre por inasistencias, correlativas aprobadas, sin otra mesa en el mismo horario, sin superar intentos? | Inscripto | STUDENT_NOT_REGULAR / STUDENT_FREE_BY_ABSENCES / FINAL_EXAM_PREREQUISITES_NOT_APPROVED / STUDENT_EXAM_BOARD_OVERLAP / MAX_EXAM_ATTEMPTS_EXCEEDED | No | Toast | `ExamBoardRegistrationManager.java` | no |
| A29 | Darse de baja de una mesa | REGISTERED, antes del examen y sin nota cargada | Se retira | No permitido | No | Toast | `ExamBoardRegistrationManager.java:231-259` | no |
| A30 | Asistencia – condición | % de inasistencias > máximo de la comisión | LIBRE (Libre) | Si inasistencias > 0 y % ≥ 80% del máximo: EN RIESGO; si no, regular | No | Pill en la materia | `B/attendance/.../AttendanceStandingReader.java:97-105`, `Percentage.java:42-45`, `StudentAttendanceRiskPolicy.java:9-29` | parcial: `#materia-dmNN-asistencia`; "en riesgo" 0 menciones en el alumno |
| A31 | Justificar falta | ¿La falta es ABSENT y está dentro del plazo (5 días hábiles por defecto)? | Sube comprobante → JUSTIFICATION_PENDING | CANNOT_JUSTIFY / fuera de plazo | No | Asistencia de la materia | `B/attendance/.../AttendanceProofSubmitter.java:25-41`, `JustificationDeadlinePolicy` | no |
| A32 | Justificación rechazada | Staff rechaza | Vuelve a ABSENT con motivo | — | **Sí**: puede volver a enviar si sigue en plazo | Motivo de rechazo | `AttendanceJustificationRejector.java` | no |
| A33 | Constancia de alumno regular | Regular institucional (programa activo, con comisión activa, sin libre) | Sigue | NotRegular (PROGRAM_NOT_ENROLLED / NO_ACTIVE_SECTION / FREE_IN_ACTIVE_SECTION) | No | Certificados | `B/graduation/.../ProgramInstitutionalRegularityRule.java` | parcial: `#certificados` |
| A34 | Constancia | Modo de facturación FULL | Exige matrícula pagada y sin deuda vencida (STUDENT_HAS_DEBT) | MIRROR: queda pendiente de confirmación de staff; OFF: sin chequeo de pago | No | Pedido pendiente / error | `B/graduation/certificate/regular/specialist/RegularStandingGate.java`, `RegularCertificateIssuer.java:103-105` | no |
| A35 | Constancia | ¿Tiene DNI cargado? ¿Ya generó hoy la constancia? | Se emite | StudentDocumentMissingException / ISSUANCE_LIMIT_REACHED "Ya generaste hoy esta constancia" | No | Toast | `RegularCertificateIssuer.java:166`; mensaje | no |
| A36 | Reuniones informativas | ¿Cupo, ya inscripto, ya empezó, está programada? | Se anota | SESSION_FULL / ALREADY_REGISTERED_FOR_INFORMATIVE_SESSION / INFORMATIVE_SESSION_ALREADY_STARTED / INFORMATIVE_SESSION_NOT_SCHEDULED **[msg]** | No | Toast | `F/api/domainErrorMessages.js` | parcial: `#reuniones` |
| A37 | Pagar curso de pago único | ¿La factura requiere la condición de baja y el alumno todavía no la aceptó? | Casilla «Si te das de baja, no se te devuelve ni se acredita nada de lo que ya pagaste de este curso.»; sin aceptarla no puede generar el pago con tarjeta ni subir el comprobante. El cobro en caja y los comprobantes que carga el personal no se bloquean | Elige medio de pago directamente | No | Selección de medio; error `COURSE_UPFRONT_TERMS_NOT_ACCEPTED` «Antes de pagar este curso tenés que aceptar la condición en la pantalla de medios de pago.» | App PR #3145 (abierto): `AlumnoPagarSeleccion.jsx`, `CourseUpfrontTermsRow.jsx`; D-309 | no: el prototipo no tiene pago de curso (ver `faltantes-prototipo-alumno.md`) |

### Casos de bloqueo (alumno)

| Qué no puede hacer | Por qué | Qué le ofrece la app |
|---|---|---|
| Inscribirse a un curso | No hay comisiones con inscripción abierta o inscripción cerrada | Dice quién la abre (Administración o Dirección) o que se consulte en Secretaría, y vuelta al curso |
| Inscribirse a un curso | El curso no tiene precio cargado | El envío queda deshabilitado y se indica que lo carga la Dirección: consultar en Secretaría |
| Inscribir alumno a un curso (personal) | Sin cursos abiertos, curso sin módulos o módulo con todas las comisiones llenas | El texto dice que Administración o Dirección lo resuelve en la ficha del curso (fechas, módulos, cupo u otra comisión) |
| Inscribirse a un curso (con varias comisiones abiertas) | Falta elegir la comisión | Selector «Comisión» (inicio, modalidad, lugares libres o lista de espera); con una sola abierta no se pide nada. Vale para el alumno (paso «Tus datos») y para el personal (Inscribir alumno, antes de los módulos) |
| Inscribirse a materias | Matrícula del período impaga | Aviso con botón "Pagar matrícula" (lleva a la selección de pago) |
| Inscribirse a materias o a un final | Cuotas vencidas por encima del umbral (por defecto 0, solo en modo FULL) | Mensaje: pagar en Pagos o pedir habilitación a Administración. No hay botón directo en la pantalla de inscripción. |
| Pagar con tarjeta | Pasarela no habilitada (`mpEnabled` falso) | Pill "Próximamente" y la transferencia con comprobante |
| Pagar una cuota | Comprobante en revisión | "Ver estado" |
| Pedir pago anual | Beca activa, deuda vencida, ventana cerrada | Mensaje por código; sigue pagando por mes |
| Rendir final | Libre por inasistencias, no regular, correlativas, fuera de plazo | Mensaje por código. La excepción por fuera de término la pide el staff, no el alumno [no verifiqué quién tiene el permiso `enrollment.request_director_approval`]. |
| Obtener constancia | Deuda (FULL) o no regular | Mensaje; el staff puede aprobar una excepción de deuda |
| Reinscribirse tras baja | Deuda pendiente (D-142) | OUTSTANDING_DEBT_BLOCKS_REENROLLMENT; paga y vuelve |

---

## DOCENTE

| # | Flujo | Condición | Si se cumple | Si no | ¿Bucle? | Mensaje / pantalla | Evidencia | ¿Dibujado? |
|---|---|---|---|---|---|---|---|---|
| D1 | Publicar notas | Circuito de la materia = DIRECT (por defecto) | El docente publica y se recalcula la condición del alumno | Con SECRETARIAT_AUTHORIZATION: GRADE_PUBLICATION_REQUIRES_AUTHORIZATION, debe enviar | No | Notas | `B/evaluation/.../SectionGradeItemPublisher`; `V550` | parcial: `#notas-<com>` existe; las dos variantes de circuito no confirmadas |
| D2 | Enviar notas a autorizar | ¿Notas cargadas (>0), ítem no FINAL, no pendiente? | Queda pendiente para Secretaría/Dirección | FINAL no publicable / GRADE_ITEM_ALREADY_SUBMITTED | Sí | Notas | `SectionGradeItemSubmitter` | no |
| D3 | Devolución de notas | Autorización en bandeja | Se publican | Vuelve a borrador con motivo (GradesReturnedEvent) | **Sí**: el docente corrige y reenvía | Notificación | `SectionGradeItemReturner`, `GradePublicationInboxController`; permiso `evaluation.authorize_grade_publication` (DIRECTOR y SUBDIRECTOR, `V552`) | no |
| D4 | Corregir nota publicada | Motivo 5..500, versión vigente, publicada, comisión no cerrada (o reabierta), dentro del fin del período, nota distinta | Corrige, avisa al alumno y marca desactualizada la solicitud de egreso | STALE_EDIT / GRADE_CORRECTION_PERIOD_ENDED / GRADE_CORRECTION_NO_CHANGE | No | Toast | `B/evaluation/.../PublishedGradeCorrector.java:78-163` | no |
| D5 | Esquema de evaluación | ¿Es titular (LEAD)? ¿Completo? | Envía → PENDING_APPROVAL | NOT_SECTION_LEAD_INSTRUCTOR / INCOMPLETE_SECTION_EVALUATION_CONFIG; fechas en domingo, feriado o fuera del período | No | Configuración de evaluación | `B/evaluation/.../SectionEvaluationConfig`, `F/features/.../DocenteConfiguracionEvaluacion.jsx` | parcial: `#notas-<com>`; flujo de configuración no confirmado |
| D6 | Esquema enviado fuera de término | Enviado después de inicio del período + 15 días | Se envía igual, marcado `submittedAfterDeadline` | A término: sin marca | No | Aviso "fuera de plazo" | `evaluation_config_due_days` (V186); `DocenteConfiguracionEvaluacion.late.test` | parcial: "fuera de plazo" aparece 5 veces en el prototipo docente |
| D7 | Esquema revisado | Decisión de Dirección | APPROVED (crea los llamados finales) | REJECTED con motivo | **Sí**: el docente edita y reenvía | Notificación | `DirectorAprobacionesConfigEvaluacion.jsx` | no |
| D8 | Cargar asistencia | Fecha: no futura, dentro del período, día con clase, no feriado | Guarda PRESENT/ABSENT/LATE | ATTENDANCE_STATUS_NOT_RECORDABLE / CLASS_ON_HOLIDAY y similares | No | Asistencia | `B/attendance/.../ClassDateValidator.java` | sí: `#asistencia-<com>-<yyyymmdd>` |
| D9 | Corregir asistencia | Mismo docente que la cargó, el mismo día | Corrige directo | ATTENDANCE_ALREADY_RECORDED → debe pedir cambio | Sí: pedido → aprobación o rechazo | Pedidos | `AttendanceSameDayCorrectionPolicy.java:10-15`; `Attendance.java:103-108` | sí: `#pedidos`, `#pedido-<id>` |
| D10 | Pedido de cambio de asistencia | ¿La comisión es suya? | Queda PENDING | Rechazado por permiso | Sí: ver P1 | Pedidos | `AttendanceChangeRequestSubmitter` | sí |
| D11 | Confirmar cierre de comisión | ¿Todas las notas publicadas? | TEACHER_CONFIRMED | PUBLISHED_GRADES_INCOMPLETE / ALREADY_CONFIRMED / ALREADY_CLOSED | No | Cierre | `B/evaluation/.../ClosureStatus`; ver "cierres" | parcial: no hay ruta de cierre en el prototipo docente |
| D12 | Vencimiento del plazo de cierre | Más de 14 días desde el fin del período | Cierre automático si hay notas cargadas; escalamiento y recordatorios | Dentro de la gracia: espera | No | Notificaciones | `TermEndGracePolicy.GRACE_DAYS = 14`, `CommissionClosureAutoCloser`, jobs 08:30 y 09:00 | no |
| D13 | Mesa de examen | ¿Mesa tomada (fecha pasada)? ¿Alumno libre por inasistencias? | Carga notas finales | EXAM_BOARD_NOT_YET_TAKEN / FINAL_EXAM_BLOCKED_BY_ABSENCES **[msg]** | No | Mesa | mensajes en `domainErrorMessages.js` | sí: `#mesas`, `#mesa-mN` |
| D14 | Enviar ahora un aviso programado | ¿Sigue programado, el docente dicta la comisión y el grupo tiene alumnos hoy? | Confirma «¿Enviar ahora?» con la cantidad de alumnos y lo envía | Sin alumnos: no se puede enviar («Editá el aviso y elegí otro grupo»). Ya enviado: ANNOUNCEMENT_ALREADY_SENT («Este aviso ya se envió.») | No | Detalle de comisión, pestaña Avisos; al editar un programado, «Cuándo: Ahora» guarda y pide la misma confirmación | app PR #3201: `PublishAnnouncementTransaction`, `SendNowDialog` | no: el prototipo no tiene la pestaña Avisos |

### Casos de bloqueo (docente)
| Qué no puede hacer | Por qué | Qué le ofrece la app |
|---|---|---|
| Publicar directamente | Circuito de la materia exige autorización | Enviar para autorizar |
| Corregir asistencia de otro día u otro docente | Política de mismo docente y mismo día | Pedido de cambio |
| Cerrar la comisión | Faltan notas publicadas | Mensaje; el cierre automático actúa a los 14 días |
| Enviar el esquema de evaluación | No es titular o está incompleto | Mensaje por código |

---

## PRECEPTOR

| # | Flujo | Condición | Si se cumple | Si no | ¿Bucle? | Mensaje / pantalla | Evidencia | ¿Dibujado? |
|---|---|---|---|---|---|---|---|---|
| P1 | Pedido de cambio de asistencia | Decisión del staff | Aprueba (se aplica) | Rechaza (con motivo) | Se puede **revertir** dentro de 7 días (ATTENDANCE_DECISION_REVERT_WINDOW_EXPIRED) | Solicitudes | `B/attendance/.../ApproveAttendanceChangeRequestService`, `AttendanceDecisionRevertWindow.DAYS = 7` | sí: `#solicitudes-asistencia` + diálogo `rejectasist` |
| P2 | Justificación de falta | ¿Dentro del plazo? | Justifica | Fuera de plazo: obliga a "indicar el motivo de la excepción" (máx. 500) | No | Diálogo | `AttendanceJustificationRecorder.java:36-47` | no |
| P3 | Solicitud de ingreso | `ProgramApplicationApprovalCheck.check`: pendiente, alumno confirmado y activo, no inscripto, documentación completa, sin deuda | `canApprove` = true | Lista de motivos de bloqueo (códigos) y documentación o deuda pendiente | Sí: vuelve cuando se completa | Solicitudes de ingreso | `B/enrollment/service/ProgramApplicationApprovalCheck.java` | sí: `#solicitudes-ingreso` + diálogo `rejectadm` |
| P4 | Solicitud de ingreso | Aprobada | El prospecto pasa a ENROLLED | Rechazada o vencida (30 días): vuelve a CONTACTED con nota de sistema | **Sí** (puede volver a postular) | CRM | `B/enrollment/service/SyncProspectStageTransaction.java` | parcial |
| P5 | Admisión con documentos pendientes | Documentación incompleta | No se puede aprobar (ApplicationDocumentsIncompleteException) | — | Sí: reclamar documentos | "Alumnos con documentos" | `ProgramApplicationApprovalCheck` | sí: `#alumnos-docs` |
| P6 | Baja de alumno | Estado válido; la baja toma la fecha del día en que se carga, sin campo de fecha; si el alumno la pidió desde la plataforma, la fecha del pedido (D-310; la baja por mora de curso usa la fecha del sistema, D-293) | Baja registrada; el recargo se congela en la fecha de baja | CANNOT_WITHDRAW / WITHDRAWAL_DATE_OUT_OF_ALLOWED_RANGE **[msg]** | No | Diálogo `dropstudent` ("Solo Di…": probablemente restringido a Dirección, texto no leído) | `domainErrorMessages.js`; R D-148, D-293 | sí: diálogo |
| P7 | Reactivación | ¿Sin deuda pendiente? | Reactiva | OUTSTANDING_DEBT_BLOCKS_REENROLLMENT / STUDENT_NOT_WITHDRAWN | Sí: paga y vuelve | Ficha del alumno | R D-142, D-314 | parcial |
| P8 | Lista de espera | ¿Hay un lugar libre? ¿El candidato es elegible? | Promueve | WAITLIST_NO_FREE_SEAT / WAITLIST_CANDIDATE_NOT_ELIGIBLE / WAITLIST_REMOVAL_BLOCKED_BY_PENDING_RECEIPT; motivo 10..500 | No | Listas de espera | `domainErrorMessages.js` **[msg]** | sí: `#listas-espera` |
| P9 | CRM – cambio de etapa | Etapas: NEW, CONTACTED, MEETING, DOCUMENTATION, APPLICATION_SUBMITTED, ENROLLED, LOST. ENROLLED no es elegible a mano | Cambia | PROSPECT_STAGE_NOT_SELECTABLE / PROSPECT_ENROLLED_STAGE_LOCKED (si ya está ENROLLED) / PROSPECT_FOLLOW_UP_STALE (versión vieja) | No | Tablero | `B/enrollment/service/ChangeProspectFollowUpTransaction.java:59-102`, `ProspectStage.java` | sí: `#crm-tablero` |
| P10 | CRM – perdido | Etapa LOST sin motivo | PROSPECT_LOSS_REASON_REQUIRED (OTHER_INSTITUTION, NO_RESPONSE, SCHEDULE, COST, OTHER) | Con motivo: queda perdido | No | Diálogo `lostlead` | `ChangeProspectFollowUpTransaction.java:89-90` | sí: diálogo |
| P11 | CRM – asignación | Ya asignado a otro | PROSPECT_ALREADY_ASSIGNED | Se asigna; el responsable debe ser elegible (PROSPECT_ASSIGNEE_NOT_ELIGIBLE) | No | Interesados | `ClaimProspectTransaction`, `ChangeProspectFollowUpTransaction.java:102` | parcial: `#crm-interesados` |
| P12 | CRM – automático | Solicitud iniciada | El prospecto pasa a APPLICATION_SUBMITTED | — | No | — | `StartProspectApplicationTransaction.java:64-66` | no |
| P13 | Mesa – crear o mover | ¿Tribunal con al menos 2 integrantes activos y asignados a la materia? ¿Fecha no pasada, ni fin de semana ni feriado? | Programa | EXAM_BOARD_WITHOUT_TRIBUNAL y otros **[msg]** | Sí: corrige | Diálogos `newmesa`, `movemesa`, `tribunal` | `domainErrorMessages.js`; texto "al menos dos integrantes" en el prototipo | sí |
| P14 | Mesa – cerrar acta | Mesa tomada, notas cargadas | Cierra y habilita la descarga del acta | EXAM_BOARD_NOT_YET_TAKEN | Se puede reabrir con motivo (INVALID_EXAM_BOARD_REOPEN_REASON) | Diálogo `closemesa` "Cerrar acta" | mensajes; **no leí** `ExamBoardManager`, `ExamBoardFinalGradesRecorder` ni `ExamBoardReopener` | sí: diálogo |
| P15 | Mesa – cancelar | — | CANCELED | — | No | Diálogo `cancelmesa` | `ExamBoardStatus` | sí |
| P16 | Alumnos en riesgo | % ≥ 80% del máximo y sin superarlo | Aparece en "en riesgo" | Si supera el máximo: LIBRE | No | Listado | `StudentAttendanceRiskPolicy.java` | sí: `#en-riesgo` |
| P17 | Cierre de período | Confirmación "No se puede deshacer" | Cierra | — | No | Diálogo `closeperiod` | prototipo | sí |
| P18 | Crear ciclo | — | Queda en borrador hasta que lo apruebe Dirección | — | Ver DR9 | Diálogo `newcycle` | prototipo; `AcademicOfferingCycleStatus` | sí: diálogo |

---

## ADMINISTRATIVO

| # | Flujo | Condición | Si se cumple | Si no | ¿Bucle? | Mensaje / pantalla | Evidencia | ¿Dibujado? |
|---|---|---|---|---|---|---|---|---|
| AD1 | Emisión mensual | Modo de emisión: REVIEW (borradores) o DIRECT; el valor sembrado es REVIEW (V94, V198) | REVIEW → corrida queda AWAITING_REVIEW, se aprueban o descartan los borradores | DIRECT → emite directo | Sí: revisar → aprobar o descartar | Banner de revisión | `B/billing/run/domain/MonthlyInvoiceIssuanceMode`; `F/features/billing/monthly-run/RunReviewBanner.jsx`, `DraftInvoicesPage.jsx` | parcial: `#emision-mensual`, `-en-curso`, `-fallida`; la pantalla de borradores no confirmada |
| AD2 | Corrida en curso | Estado RUNNING | "Hasta que termine no se puede emitir ni reintentar" | — | Se actualiza sola | Progreso | `F/.../RunProgressCard.jsx:16` | sí: `#emision-mensual-en-curso` |
| AD3 | Reintento de fallidos (automático) | Ítem FAILED y la ventana 06:00–22:00 abierta y reintentos < 5 | Reintenta con espera de 1, 3, 6, 12 y 24 h | Agotados: RETRIES_EXHAUSTED | **Sí** (hasta 5) | Próximo reintento | `B/billing/run/domain/FailedInvoiceRetrySchedule`, `FailedInvoiceRetryWindow`; `V198` | parcial |
| AD4 | Reintento manual | Ítem FAILED o RETRIES_EXHAUSTED | "Reintentar ahora" / "Reintentar fallidos" → ISSUED, ALREADY_ISSUED, NOT_APPLICABLE o vuelve a FAILED | RUN_ITEM_NOT_RETRYABLE | **Sí** | Tabla de ítems | `MonthlyRunItemsTable.jsx:43-140`; `MonthlyInvoiceRunItemStateMachine` | sí: `#emision-mensual-fallida`, `#corrida-<id>` |
| AD5 | Emisión manual | ¿Simuló antes? ¿Es el mes en curso? | Emite | MANUAL_ISSUANCE_REQUIRES_SIMULATION / MANUAL_ISSUANCE_OUTSIDE_CURRENT_MONTH | Sí: simular y luego emitir | Simulador | `F/api/billingErrorMessages.js`; `ManualMonthlyInvoiceIssuanceController` | parcial: `#simulador` |
| AD6 | Registrar pago en efectivo | Fecha de pago hasta 5 días atrás | Registra | Fuera de rango | No | Cuenta del alumno | `B/billing/payment/domain/CashPaymentLimits.java` | parcial: `#cuenta-<id>` |
| AD7 | Revisar comprobante | Decisión | Aprueba (total, parcial, aplicado a deuda) | Rechaza (REVIEWER_REJECTION / TRANSFER_DATE_MISMATCH); sospecha de POSSIBLE_DUPLICATE_BANK_TRANSFER | Sí (el alumno reenvía) | Verificación | `B/billing/payment/policy/DuplicateBankTransferPolicy`; `BankTransferReceiptRejectionCode` | sí: `#egresos-por-verificar`, `#verificacion-<id>` |
| AD8 | Nota de crédito | ¿Quién la pide? | Director: se emite directa | Administrativo: va a Aprobaciones (CREDIT_NOTE_DIRECTOR_APPROVAL_REQUIRED); no vence | Sí: si se rechaza, se imputa el saldo a favor en el acto | Aprobaciones | R D-216, D-253, D-313 | sí: `#aprobaciones`, `#pedido-<id>` |
| AD9 | Reembolso | Sin deuda vencida; mismo medio que el original | Reembolsa | REFUND_BLOCKED_BY_OVERDUE_DEBT | No | Cuenta | `RefundWithoutOverdueDebtPolicy`, `RefundSameMethodAsOriginalPolicy` | no |
| AD9b | Reembolso: «Marcar como hecho» (Administrativo, Subdirector y Director con permiso de completar) | Parte aprobada; fecha no futura ni anterior al pedido y referencia obligatoria. El método lo decide el sistema y es de solo lectura | Mismo método del pago original: «Se registra con el mismo método del pago original.» | Pagado por pasarela y pasarela apagada: transferencia, «La pasarela no está disponible: se registra como transferencia.» (D-257) | Si la disponibilidad cambia con el diálogo abierto, queda abierto y actualiza el método | Diálogo "Marcar como hecho"; «Cambió la disponibilidad de la pasarela. Revisá el método antes de registrar.» | `RefundSameMethodAsOriginalPolicy`, `CompleteRefundDialog.jsx` | no |
| AD10 | Bloqueo por deuda – habilitación | Alumno existe y no tiene habilitación activa; período no terminado | Registra (Director) o queda como **pedido** (no Director) | DEBT_BLOCK_EXCEPTION_ALREADY_ACTIVE / TERM_ALREADY_ENDED | Sí: pedido → aprobación | Toast "Pedido enviado al Director" o "Habilitación registrada" | `B/billing/debtblock/service/DebtBlockExceptionManager.java:62-98`; `F/features/.../DebtBlockExceptionsSection.jsx:73,179` | parcial: `#bloqueo-deuda` |
| AD11 | Revocar habilitación | ¿La otorgó Director o Subdirector? | Solo ellos pueden revocarla | Si no, puede revocar | No | Toast | `DebtBlockExceptionManager.java:92` (DEBT_BLOCK_EXCEPTION_GRANTED_BY_DIRECTOR) | no |
| AD12 | Constancia por excepción | Motivo de 20..1000, una abierta por inscripción, existe deuda, no decide la propia | Se aprueba con vigencia configurable (queda APPROVED hasta `validUntil`) | CERTIFICATE_EXCEPTION_ALREADY_OPEN / NO_DEBT_TO_EXCEPT / OWN_EXCEPTION_DECISION | Sí: se consume una vez; vence | Constancias por excepción | `B/graduation/.../CertificateExceptionRequester.java:29-106`, `CertificateExceptionDecider`, `CertificateExceptionExpirer` | sí: `#constancias-excepcion` |
| AD13 | Proponer cambio de configuración (mora, precios, descuentos, avisos) | Hay una propuesta abierta del mismo tema | Una sola abierta por tema | El administrativo propone; el Director aprueba, rechaza o publica directo | **Sí**: rechazado → edita y reenvía; puede retirarla | "Revisar cambios" (Hoy / Nuevo / Diferencia) | R D-095, D-114, D-116, D-180, D-218, D-351 | sí: "Revisar cambios" 3 veces en el prototipo |
| AD14 | Períodos (años lectivos) | ¿El año tiene ≥ 5 feriados cargados? | Se puede crear el período | HOLIDAYS_NOT_LOADED_FOR_YEAR "Faltan cargar los feriados de ese año." | Sí: carga feriados y reintenta | Períodos / Feriados | `B/academicstructure/service/HolidayYearGuard.java:14-45`, `TermCreation.java:37` | parcial: `#periodos`, `#feriados`, `#feriados-2027` |
| AD15 | Feriados faltantes | Hoy ≥ 60 días antes de fin de año y el año siguiente con menos de 5 | Aviso diario (08:00) con semanas desde que abrió la ventana | Con ≥ 5: no avisa | No | Alerta | `HolidaysMissingForNextYearReminderJob.java:21-45` (`WINDOW_DAYS_BEFORE_NEW_YEAR = 60`) | sí: `#feriados-2027` (verificar texto) |
| AD16 | Ciclo (oferta) | Estados DRAFT → PENDING_APPROVAL → APPROVED / REJECTED / CLOSED | Se envía solo si tiene comisiones | CycleIncomplete "el ciclo no tiene comisiones"; CourseCycleNotReady (comisiones sin preceptor) | **Sí**: rechazado → edita y reenvía | Gestión académica | `B/academicstructure/service/CycleSubmission.java:54`, `CycleApproval.java:67-84`; el aprobar/rechazar exige `academicstructure.review_offering_cycle` | parcial: `#gestion-academica` |
| AD17 | Conflictos de horario docente | Docente con comisiones solapadas | INSTRUCTOR_SCHEDULE_CONFLICT | OK | No | Toast | git log `18d9fbe76` (#533) y mensaje | no |
| AD18 | Cierre de comisión | Docente confirmó y pasó el fin del período | Cierra | CLOSURE_NOT_CONFIRMED / CLOSURE_BEFORE_TERM_END; reabrir exige motivo ≥ 10 | Sí: reabrir y volver a cerrar | Cierres | `ClosureStatus`; mensajes | sí: `#cierres`, `#cierre-<id>` |
| AD19 | Excepción de matrícula | Director o Administrativo con motivo | Habilita | — | No | Alumno | R D-027 | no |
| AD20 | Precio inicial de un curso o carrera | ¿Quien lo carga necesita aprobación? (no la necesitan Director ni Subdirector, ni la facturación sin modo completo) | Se elige «Rige desde» (posterior a hoy) y queda pendiente: no se publica en el catálogo ni acepta inscripciones hasta que el Director apruebe | Sin aprobación: vigente desde hoy | **Sí**: rechazado o vencido → se carga de nuevo (curso: «Editar»; carrera: «Precios»). Con la propuesta pendiente el precio del curso queda bloqueado y el resto se edita | Alta: resumen de lo que se envía. Ficha: «Precio pendiente» / «Sin precio aprobado» / «Precio aprobado sin vigencia» | R D-218; app #3128 y #3213 | no |

---

## DIRECTOR (y Subdirector, sin prototipo)

| # | Flujo | Condición | Si se cumple | Si no | ¿Bucle? | Mensaje / pantalla | Evidencia | ¿Dibujado? |
|---|---|---|---|---|---|---|---|---|
| DR1 | Umbral de bloqueo por deuda | Regla por contexto SUBJECT_ENROLLMENT / FINAL_EXAM: activa y N cuotas vencidas permitidas (0..120) | Bloquea si hay más de N vencidas (cuentan las que tienen comprobante pendiente). Solo rige en modo FULL | Sin bloqueo en OFF o MIRROR, con tope propio de la materia, o en NEVER | No | "Efecto de este cambio" (vista previa de impacto) | `DebtBlockGuardPortAdapter.java:60-90`, `V541`; permisos `billing.read_debt_block_rules` y `billing.change_debt_block_rules` solo DIRECTOR | sí: `#bloqueo-por-deuda` |
| DR2 | Cambios de configuración con "Motivo del cambio" | Cambio sensible | Se muestra el impacto, el motivo queda en Auditoría | — | Revisar → confirmar | "Revisar cambios" | prototipo director | sí |
| DR3 | Aprobaciones (nota de crédito, excepciones, evaluación, oferta, facturación, horarios) | Pedido pendiente | Aprueba, o rechaza con "Rechazar trámite" y motivo | — | **Sí**: el solicitante corrige y reenvía | Aprobaciones | `B/enrollment/controller/DirectorApprovalRequestController.java`; permiso `enrollment.decide_director_approval_request` | sí: `aprobaciones-*` y estados de carga, error, vacío |
| DR4 | Excepciones de Dirección | Tipos LATE_EXAM y PREREQUISITE_WAIVER; solo una activa por inscripción+tipo+materia | Aprueba o rechaza | DIRECTOR_APPROVAL_REQUEST_ALREADY_ACTIVE | No | Excepciones | idem | sí: `#aprobaciones-excepciones` |
| DR5 | Aprobar esquema de evaluación | Pendiente | Aprueba (crea los finales) | Rechaza con motivo | **Sí** (ver D7) | Aprobaciones evaluación | `DirectorAprobacionesConfigEvaluacion.jsx` | sí: `#aprobaciones-evaluacion` |
| DR6 | Autorizar notas | Circuito SECRETARIAT_AUTHORIZATION | Autoriza | Devuelve con motivo | **Sí** (ver D3) | Bandeja | `evaluation.authorize_grade_publication` | no confirmado |
| DR7 | Modo de facturación | OFF / MIRROR / FULL | Cambia con motivo y auditoría | INVALID_BILLING_MODE_TRANSITION / BILLING_ACTIVATION_BLOCKED_BY_COHORTS_WITHOUT_TEMPLATE **[msg]** | No | Plataforma | ADR 0006; mensajes | no |
| DR8 | Importación inicial | Facturación apagada, lote validado | Importa tras palabra de confirmación | BILLING_MODE_NOT_OFF / IMPORT_NOT_VALIDATED / IMPORT_CONFIRMATION_INVALID / IMPORT_ALREADY_RUNNING / IMPORT_ROLLBACK_BLOCKED **[msg]** | Sí (validar y volver) | `#importacion-inicial` | `domainErrorMessages.js` | sí |
| DR9 | Aprobar ciclo | PENDING_APPROVAL y comisiones con preceptor | APPROVED | CYCLE_NOT_PENDING_APPROVAL / COURSE_CYCLE_NOT_READY | **Sí** (rechazado → vuelve a borrador) | Aprobaciones oferta | `CycleApproval.java` | sí: `#aprobaciones-oferta` |
| DR10 | Roles y permisos | Solo el Director edita la grilla | Edita | PERMISSION_GRID_FORBIDDEN | No | Pantalla de permisos | mensaje; ver nota abajo | sí: `#roles-y-permisos` |
| DR11 | Permisos sensibles | El permiso es sensible | Pide confirmación (SENSITIVE_PERMISSION_CONFIRMATION_REQUIRED) | Los fijos de Director no se revocan (DIRECTOR_FIXED_PERMISSION_NOT_REVOCABLE) | No | Impacto sensible | mensajes; prototipo línea 2185 | sí |
| DR12 | Baja de personal | Tiene asignaciones docentes activas | STAFF_HAS_ACTIVE_TEACHING_ASSIGNMENTS | Se da de baja | No | Personal | mensaje | sí: `#personal` |
| DR13 | Mora y recargo | Recargo diario con tasa versionada; suspensión por umbral de días y de cuotas | Se publica con Director o por propuesta | — | Ver AD13 | Mora | `LatePaymentTerms.java` | parcial |
| DR14 | Constancias – decisión | No decide la propia ni la que ya se consumió | Aprueba (10..500 de motivo) | OWN_EXCEPTION_DECISION | No | Constancias | `CertificateExceptionDecider` | sí |
| DR15 | Auditoría y backups | Con o sin permiso; con o sin datos | Muestra | Estados sin permiso, vacío, error, carga | No | Auditoría | prototipo | sí: `#auditoria-*`, `#backups-*` |

Nota sobre permisos: el contexto de permisos sembrados y las reglas de rol que se enumeran en `domainErrorMessages.js` (ROLE_NOT_ASSIGNABLE_BY_ACTOR, DIRECTOR_ROLE_NOT_CHANGEABLE, FIXED_TO_DIRECTOR_PERMISSION_NOT_EDITABLE) no fueron leídas en el servicio. El informe anterior cuenta 270 permisos x 5 roles.

## NAVEGACIÓN (todos los roles, actualizado el 21-dic con origin/develop 6f512f30)

| # | Punto de decisión | Condición | Camino A | Camino B | Evidencia |
|---|---|---|---|---|---|
| N1 | «?» de Ayuda en la barra | `canReadHelp(roleBase)`: docente, preceptor, administrativo, subdirector, director, platform_admin | Escritorio: menú con «Manual de ayuda» (/ayuda); móvil: diálogo «Ayuda» con la misma fila | Alumno: sin botón | `F/lib/helpAccess.js`, `F/components/TopNav.jsx` (HelpMenu), `F/components/MobileHelpButton.jsx` (app#2596, #2624) |
| N2 | Atajo de Aprobaciones | Director siempre; Administrativo y Subdirector solo si la entrada `aprobaciones` es visible (para el Administrativo depende de facturación) | Atajo en la barra y la entrada sale del menú | Sin atajo | `F/layouts/AdministrativoLayout.jsx`, `F/layouts/SubdirectorLayout.jsx` (app#2621) |
| N3 | Forma de cada grupo del menú | Cantidad de pantallas visibles del grupo | 5 o más: panel con subtítulos por sección | 2 a 4: lista plana; 1: enlace suelto | `F/routes/roleMenu.js` (`SECTION_LABELS_MIN_ITEMS`, `groupWithSections`) (app#2621) |
| N4 | Novedades de versión: quién las ve | `canSeeReleaseNotes(roleBase)`: docente, preceptor, administrativo, subdirector, director | Fila «Novedades» en el menú de la cuenta (y en el menú móvil), pantalla `/novedades` y aviso al ingresar | Alumno y Plataforma: sin acceso | `F/features/release-notes/lib/releaseNotesAccess.js` (app#2986) |
| N5 | Novedades: qué ve cada rol | Cada novedad declara los roles a los que aplica (y, si hace falta, un permiso) | Solo ve las que le aplican; la versión que queda sin novedades para su rol no aparece | Sin novedades para el rol: «Todavía no hay novedades» | `F/features/release-notes/lib/visibleReleases.js` (app#2986) |
| N6 | Novedades: marca de «sin ver» | Hay una versión visible más nueva que la última vista | Pastilla «Nueva» en la fila del menú, punto en el avatar y pastilla «Nueva» en esa versión dentro de `/novedades`; abrir `/novedades` la marca como vista | Sin marcas | `F/features/release-notes/hooks/useReleaseNotesBadge.js`, `pages/ReleaseNotesPage.jsx` (app#2986) |
| N7 | Aviso al ingresar | Hay versiones sin ver y es la primera pantalla de la sesión | Diálogo en escritorio, bottom sheet en móvil: hasta 3 versiones y 4 novedades, «Y N novedades más en «Novedades».»; «Entendido» o cerrar lo marca como visto y no vuelve a salir en la sesión | Sin versiones sin ver, escribiendo en un campo o con «Primeros pasos» abierto: no aparece | `F/features/release-notes/gate/ReleaseNotesGate.jsx`, `releaseNotesDigest.js` (rama `Gabriel030/e73-s4-release-notes-gate`, commit 379985e82, sin PR) |

---

## Preguntas para Gabriel

1. **Tarjeta (Mercado Pago)**: el registro (D-226) dice que está apagada, el código la habilita con `mpEnabled`. ¿Qué dibujamos en producción?
   - (a) Solo transferencia y "Próximamente" en tarjeta.
   - (b) Tarjeta activa, con el flujo de fallo y reintento.
   - (c) Ambas variantes como estados.
2. **Circuito de publicación de notas**: DIRECT es el valor por defecto, pero se configura por materia. ¿Cuál mostramos como flujo principal del docente?
   - (a) DIRECT.
   - (b) Con autorización de Secretaría.
   - (c) Ambos, con una bifurcación.
3. **% máximo de inasistencias**: no encontré un valor global; la semilla de demo usa 25%. ¿Qué valor mostramos en las pantallas de ejemplo?
4. **Excepciones del alumno**: hoy el alumno no puede pedir "fuera de término" ni "condonar correlativa" (lo gestiona el staff). ¿Dibujamos un camino para pedirlo?
   - (a) Solo mensaje "hablá con Administración".
   - (b) Botón "Pedir excepción".
5. **Habilitación por deuda**: el Administrativo carga un pedido que aprueba el Director. ¿Es lo que quieren, o el Administrativo debe poder habilitar solo?
6. **Umbral de deuda**: el valor sembrado es 0 vencidas y bloqueo activo. ¿Es el valor real del instituto?
7. **Emisión mensual**: el valor sembrado es REVIEW, pero el registro marca D-052 como pendiente. ¿Dibujamos la pantalla de borradores como camino estándar?
8. **Subdirector**: tiene permisos propios (autoriza notas y revoca habilitaciones) y no tiene prototipo. ¿Se dibuja?
9. **Final libre (D-107..D-109)**: el registro lo marca como pendiente de Épica 3 Fase 6 y no lo encontré implementado. ¿Se dibuja?
10. **Recargo sin tope**: el recargo diario no tiene tope. ¿Se muestra al alumno el cálculo diario?
11. **Mensaje de deuda en la inscripción**: hoy solo hay toast y aviso genérico, sin botón "Ir a Pagos". ¿Se dibuja el botón o se respeta el comportamiento actual?
12. **Horarios**: la detección de choques de horario usa un horario simulado (`lib/horarioMock.js`). ¿Dibujamos el choque como regla vigente?

---

## Resumen de cobertura

Conteo de filas de las tablas de arriba. "Dibujado" cuenta sí y parcial, según búsqueda por texto y rutas, sin abrir cada pantalla.

| Rol | Puntos de decisión | Dibujados (sí) | Parcial | Faltan |
|---|---|---|---|---|
| Alumno | 36 | 4 | 10 | 22 |
| Docente | 13 | 3 | 3 | 7 |
| Preceptor | 18 | 12 | 3 | 3 |
| Administrativo | 19 | 5 | 7 | 7 |
| Director | 15 | 9 | 2 | 4 |

Huecos más grandes: todo el circuito de inscripción a materias y finales del alumno (correlativas, cupo, lista de espera, matrícula, mesas) y el rechazo de comprobante con reintento.

## Fuentes desactualizadas o contradictorias

- `docs/context/specs.md` y `test-users.md` están fechados 2026-10-31 (commit `cd1ede80`) y el código avanzó.
- Los informes de `relevamiento/` citan el commit `b791add3b`; develop está en `1945c3823`.
- ADR 0006 (modo espejo) está "propuesto", pero el código ya implementa MIRROR en la guarda de deuda y en constancias.
- Registro de decisiones: D-226 dice tarjeta apagada y el código la habilita por configuración; varias decisiones marcadas "pendiente" ya tienen pantalla (ej. D-187 y D-189, página de pago).
- `InscripcionMaterias` simula el horario con un mock.
- No verifiqué en código: reglas de importación, transiciones de modo de facturación, pago anual, suspensión por mora (job), promoción de la lista de espera, `ExamBoardManager`/`Recorder`/`Reopener`, el seed de permisos.

## Decisiones de Gabriel sobre las preguntas abiertas (2026-12-14)

- **Tarjeta (Mercado Pago):** hoy no está en producción, pero se va a encender cuando se salga a producción. Los flujos de pago deben dibujar tarjeta y transferencia como caminos reales, con la tarjeta habilitada por configuración (si no, "Próximamente").
- **% máximo de inasistencias:** se define en una pantalla de configuración que maneja el Director. No hay valor fijo global.
- **Umbral de deuda para el bloqueo:** configurable; se expresa como cantidad de cuotas impagas.
- **Subdirector:** sí se prototipa.
- **Director:** el prototipo está incompleto. Faltan los reportes financieros que ve el Director, la parte de backups (con muchas configuraciones), la creación de carreras y la creación de materias. Esos flujos pueden ser flujos puntuales de ciertos roles.

## Bajas de curso (app develop `1530dfe3b`, ruta `inscripciones/bajas-de-curso`)

| Condición | Resultado |
|---|---|
| Sin permiso `enrollment.read_course_enrollments` | No se ve la pantalla |
| Sin permiso `enrollment.withdraw_enrollment` | Ve los pedidos, sin Confirmar ni Rechazar, con el aviso de que confirmarlos requiere el permiso |
| Confirmar | Fecha opcional (por defecto hoy, dentro del rango de la inscripción), motivo y la palabra `BAJA` |
| Hay lista de espera | Avisa cuántas personas esperan el lugar que se libera |
| Rechazar | Motivo para el alumno obligatorio (hasta 500 caracteres) |
| Historial | Confirmada, Rechazada o Cancelada por el alumno, paginado |

## Planilla del curso (app develop `1530dfe3b`)

| Condición | Resultado |
|---|---|
| Sin permisos de edición de cursos | Aviso de solo lectura, sin «Editar», publicación ni módulos |
| Editando | Se bloquean las demás acciones hasta terminar o salir |
| Aplicar | Paso previo con tabla de valores actuales y nuevos |
| Preceptor | Ve «Iniciar alta de ciclo» |

## Campañas (app develop `1530dfe3b`, ruta `crm/campanias`)

| Condición | Resultado |
|---|---|
| Sin `crm.read_campaign` | Sin acceso |
| Sin `crm.manage_campaign` (de base solo Director lo tiene) | Solo lectura, sin crear ni activar |
| Borrador | Se puede activar, con confirmación |
| Vencida la vigencia | Finaliza sola |

## ADMIN y Subdirector: permisos por persona en la ficha del personal (app #3252)

| # | Condición | Si se cumple | Si no |
|---|---|---|---|
| PP1 | ¿Tiene `identity.read_person_permissions`? | Pestaña «Roles y permisos» | La pestaña no se muestra |
| PP2 | ¿Tiene `identity.manage_person_permissions`, no es sobre sí mismo ni sobre el ADMIN? | Otorgar, quitar y volver a lo del rol | Solo lectura con motivo |
| PP3 | ¿El permiso es de plata? | Fecha de vencimiento obligatoria | Vencimiento opcional |
| PP4 | ¿El permiso es sensible? | Pide confirmación reforzada | Solo motivo |
| PP5 | ¿Tiene `identity.change_staff_role` y gestiona los roles de la persona (activa, sin rol ADMIN)? | «Editar roles» abre el diálogo de dos pasos | Botón deshabilitado con motivo y quién puede |
| PP6 | ¿La persona está dada de baja? | Aviso con «Ir a reactivar» (si puede) | Dice que la reactiva el ADMIN |
| PP7 | ¿Hay asignaciones docentes que impiden el cambio de rol? | Acceso a Oferta académica, Cierres de comisión o Mesas de examen | Dice que lo reasigna el ADMIN |
| PP8 | ¿La persona tiene permisos personalizados? | «Por persona» muestra «N personalizados», que lleva a su pestaña | Sin pastilla |
| PP9 | Permiso personalizado | Muestra «Otorgado por» | — |
| PP10 | En el diálogo de cambio de rol, ¿hay varios roles antes o después? (app #3282) | La revisión muestra «Roles», «Rol al ingresar» (primero por orden del catálogo) y «Permisos», comparando el rol de ingreso de antes y de después, con la nota «Los permisos comparan el rol con el que ingresa por defecto. Si elige otro de sus roles, ve solo los permisos de ese rol.» Si el rol de ingreso no cambia, esa fila dice «Sin diferencia» | Filas «Rol» y «Permisos», sin nota |

## ADMIN: grilla de roles (app #3254)

| # | Condición | Si se cumple | Si no |
|---|---|---|---|
| RP1 | ¿Tiene `identity.manage_roles`? | «Nuevo rol» y menú por rol | Solo se ve la grilla |
| RP2 | ¿Es un rol de sistema? | Solo «Restaurar base», y solo si difiere de la base | «Editar rol», «Quitar rol» y «Restaurar base» |
| RP3 | Al copiar permisos de otro rol | Los permisos de plata no se marcan | — |
| RP4 | ¿El rol a quitar tiene personas asignadas? | No se quita; ofrece «Ver personas» | Se quita con motivo |
| RP5 | ¿Hay personas con permisos propios sobre el rol? | La columna y la lista de roles muestran el contador | Sin contador |
| RP6 | ¿Guardar la grilla vuelve redundante algún permiso propio? | La revisión avisa cuántos se archivan; se archivan al guardar, con actor Sistema | Sin aviso |
| RP7 | Al «Restaurar base» | Archiva los redundantes sin aviso previo | — |

## ADMIN: roles nuevos usables (app #3266)

| # | Condición | Si se cumple | Si no |
|---|---|---|---|
| RN1 | ¿El rol de la persona no es Alumno ni Plataforma? | Entra al espacio de personal | Alumno y Plataforma usan su propio espacio |
| RN2 | Persona con un rol nuevo | Inicio y Calendario comunes; el resto del menú sale de sus permisos, con los grupos del ADMIN | Los roles de sistema conservan su menú |
| RN3 | ¿El ADMIN da de alta o cambia el rol de alguien? | Ofrece también los roles nuevos del catálogo | — |
| RN4 | Acciones que todavía miran el rol base (abrir curso, coordinar preceptores, grabar asistencia docente) | No aparecen para un rol nuevo (pendiente R15) | — |
