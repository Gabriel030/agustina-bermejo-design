# Faltantes del prototipo — Alumno

Estado al 2026-12-14: todas las ramas de esta lista quedaron dibujadas en `prototipos/alumno/index.html`. Cada estado se alcanza navegando desde la pantalla de origen y también desde "Estados de demo" (rutas hash planas). El panel de demo lista además, por pantalla, las **reglas a confirmar** (lo que no tiene evidencia en el código o en el relevamiento).

## Estados dibujados

| Flujo | Rama | Ruta | Cómo se llega desde el origen | Estado |
|---|---|---|---|---|
| Pagar una cuota | Elección de medio, tarjeta habilitada | `#pago-medio-1-con-tarjeta` | `#cuota-1` > Pagar cuota (pantalla con pasos) | dibujado |
| Pagar una cuota | Tarjeta "Próximamente": solo transferencia | `#pago-medio-1-proximamente` | idem, con la tarjeta no habilitada por la plataforma | dibujado |
| Pagar una cuota | Sin medios disponibles (sin tarjeta ni CBU) | `#pago-medio-1-sin-medios` | idem | dibujado, texto a confirmar |
| Pagar una cuota | Tarjeta: esperando confirmación | `#pago-tarjeta-1` | paso Medio > Tarjeta > Continuar | ya existía |
| Pagar una cuota | Tarjeta: pago realizado | `#pago-exitoso-1` | `#pago-tarjeta-1` > Simular respuesta > Pago aprobado | dibujado |
| Pagar una cuota | Pago fallido: "Intentar con otro método de pago" (bucle a la elección de medio) | `#pago-fallido-1` | `#pago-tarjeta-1` > Simular respuesta > Pago rechazado; «Intentar de nuevo» vuelve a `#pago-medio-1` | dibujado |
| Pagar una cuota | Comprobante en revisión | `#cuota-1-revision` | `#pago-transferencia-1` > Enviar comprobante | dibujado |
| Pagar una cuota | Comprobante aprobado | `#cuota-1-aprobado` | demo | dibujado |
| Pagar una cuota | Comprobante aprobado parcialmente (excedente a favor) | `#cuota-1-parcial` | demo | dibujado, significado a confirmar |
| Pagar una cuota | Comprobante aplicado a deuda anterior | `#cuota-2-aplicado` | demo | dibujado, texto a confirmar |
| Pagar una cuota | Comprobante rechazado con motivo; "Volver a pagar" (bucle: paso Medio > transferencia > nuevo comprobante) | `#cuota-1-rechazado` | demo | dibujado |
| Pagar una cuota | Rechazado: la fecha de la transferencia no coincide | `#cuota-1-rechazado-fecha` | demo | dibujado |
| Pagar una cuota | Cuota vencida con recargo por mora y cálculo | `#cuota-1-vencida` | `#pagos-deuda` > Pagar cuota vencida | dibujado, tasa y gracia de ejemplo |
| Pagar una cuota | Comprobante subido antes del vencimiento (sin recargo) | `#cuota-1-mora-antes` | demo | dibujado |
| Pagar una cuota | Comprobante subido después del vencimiento (recargo hasta la fecha de subida) | `#cuota-1-mora-despues` | demo | dibujado |
| Inscribirse a un curso | Selector de comisión y aviso de sin comisiones abiertas | `/catalogo/cursos/:id/inscribirme` | app | no dibujado |
| Inscribirse a una materia | Lista de materias con la regla evaluada en orden | `#inscripcion-materias` | `#carrera-1` > Inscribirme a materias | dibujado |
| Inscribirse a una materia | Sin bloqueos | `#inscripcion-sin-bloqueos` | demo | dibujado |
| Inscribirse a una materia | Matrícula impaga, con "Pagar matrícula" | `#inscripcion-matricula-impaga` | demo; el botón lleva a `#cuota-matricula` | dibujado |
| Inscribirse a una materia | Matrícula con comprobante en revisión | `#inscripcion-matricula-revision` | demo | dibujado |
| Inscribirse a una materia | Matrícula anulada | `#inscripcion-matricula-anulada` | demo | dibujado |
| Inscribirse a una materia | Bloqueo por deuda (documentos vencidos permitidos) con salidas: pagar o pedir habilitación | `#bloqueado-deuda` | `#carrera-1` > Inscribirme a materias con deuda | dibujado, botón de habilitación a confirmar |
| Inscribirse a una materia | Correlativa no cumplida (materia, estado requerido y estado actual) | `#inscripcion-materias` (fila DM04) | idem | dibujado, detalle de nota a confirmar |
| Inscribirse a una materia | Final pendiente de la correlativa, con "Ir a Mesas de examen" | `#inscripcion-materias` (fila DM05) y `#carrera-1-mesas` | botón de la fila | dibujado, regla a confirmar |
| Inscribirse a una materia | Ya aprobada / ya inscripto / fuera de ventana | `#inscripcion-materias` (filas DM08, DM01-DM02, DM07) | idem | dibujado, salida de fuera de ventana a confirmar |
| Inscribirse a una materia | Sin cupo: lista de espera (no es rechazo) | `#inscripcion-materias` (fila DM06) y `#inscripcion-lista-espera` | botón "Anotarme en lista de espera"; también se ve en `#carrera-1-lista-espera` | dibujado |
| Inscribirse a una materia | Éxito | `#inscripcion-exito` | botón "Inscribirme" de la fila DM03 | dibujado |
| Inscribirse a una materia | Aviso de matrícula en la carrera (impaga, en revisión, anulada) | `#carrera-1-matricula`, `#carrera-1-matricula-revision`, `#carrera-1-matricula-anulada` | demo | dibujado |
| Inscribirse a una materia | Mesas de examen con final pendiente | `#carrera-1-mesas` | pestaña Mesas de examen | dibujado |
| Ver mi asistencia | Regular / En riesgo (desde el 80 % del máximo) / Libre y qué significa cada una | `#materia-dm02-asistencia` (regular), `#materia-dm02-asistencia-riesgo`, `#materia-dm01-asistencia` (libre) | `#carrera-1` > pestaña Asistencia | dibujado |
| Ver mi asistencia | Justificación en revisión | `#materia-dm02-asistencia-pendiente` | botón Justificar | dibujado |
| Ver mi asistencia | Justificación rechazada con reenvío dentro del plazo (bucle) | `#materia-dm02-asistencia-rechazada` | demo; "Volver a enviar" pasa a en revisión | dibujado |
| Ver mi asistencia | Justificada | `#materia-dm02-asistencia-justificada` | demo | dibujado |

## Decisiones de regla

| Flujo | Decisión | Detalle | Dónde se ve |
|---|---|---|---|
| Pagar una cuota | ¿Tarjeta habilitada (mpEnabled)? (A3) | dibujada | `#pago-medio-1-con-tarjeta` / `#pago-medio-1-proximamente` |
| Pagar una cuota | ¿Administración aprueba el comprobante? (A7) | dibujada: aprobado, parcial, aplicado a deuda, rechazado, rechazado por fecha | rutas `#cuota-*` |
| Inscribirse a una materia | ¿Matrícula del período pagada? (A16) | dibujada | `#inscripcion-matricula-*`, `#carrera-1-matricula*` |
| Inscribirse a una materia | ¿Cumple las correlativas? (A19) | dibujada | `#inscripcion-materias`, fila DM04 |
| Inscribirse a una materia | ¿Tiene finales pendientes de las correlativas? | dibujada como propuesta (sin regla verificada) | fila DM05, `#carrera-1-mesas` |
| Inscribirse a una materia | ¿Hay cupo en la comisión? (A20) | dibujada: lista de espera | fila DM06 |

## Reglas a confirmar (marcadas en el panel "Estados de demo" de cada pantalla)

- **Recargo por mora**: la tasa diaria (0,2 %) y los 5 días de gracia son valores de ejemplo; `LatePaymentTerms` los define configurables pero no se leyó su valor por defecto.
- **Comprobante parcial**: qué significa exactamente no está verificado; se dibujó una transferencia que cubre la cuota más vieja y deja el excedente a favor. Mis notas de crédito sigue vacío.
- **Rechazo por fecha**: el texto de ayuda se infiere del nombre de `ReceiptTransferDateMatchesUploadDatePolicy`.
- **Comprobante aplicado a deuda**: el estado existe; el texto del aviso es propuesta.
- **Sin medios de pago (A4)**: la regla existe; el texto exacto no se verificó. El motivo concreto del rechazo de la tarjeta tampoco.
- **Orden de evaluación de la inscripción**: se siguió el orden pedido (matrícula, deuda, correlativa, final pendiente, ya aprobada, ya inscripto, ventana, cupo). El código evalúa ventana, matrícula, ya inscripto y correlativas en `SubjectSectionEnrollmentService.enroll`, y la deuda en otro guard.
- **Filas ya inscripto / ya aprobada**: informan su estado aunque haya bloqueo global; el bloqueo se aplica a las materias en las que se puede inscribir.
- **Umbral de deuda**: 0 documentos vencidos permitidos (valor por defecto); la decisión del 14/12 lo expresa como cantidad de cuotas impagas; falta la pantalla de configuración.
- **Pedir habilitación a Administración**: en el código hoy solo hay mensaje, sin botón; el botón es propuesta.
- **Correlativa**: el mensaje del backend solo nombra la materia; "nota mínima / tu nota" y el estado actual son propuesta.
- **Final pendiente**: sin regla verificada.
- **Fuera de ventana**: sin salida verificada.
- **Lista de espera**: la promoción existe; el lugar en la lista y el aviso al alumno no están verificados.
- **Datos de ejemplo**: materias DM04 a DM08, comisiones, horarios y cupos no están en el seed; DM08 (equivalencia) no suma al 0 / 3 de aprobadas.
- **Asistencia**: el máximo de 25 % es de ejemplo (lo define el Director por comisión); el umbral de riesgo del 80 % sí está verificado. No se verificó si las faltas justificadas dejan de contar; el cálculo del plazo de 5 días hábiles con feriados es propuesta.

## No incluido en esta ronda

Reglas A14, A15, A21 y A22 de `reglas-y-condicionales.md` (programa activo, comisión abierta, horario superpuesto, cambio de comisión) y las de mesas de examen A26 a A29: no figuraban en esta lista y no se dibujaron.

## Ajustes de contraste E61 (PR app #2880)

Calendario sin dibujar en el prototipo: selectores de Mes y Año, primer día de la semana como grupo segmentado Lunes/Domingo y aviso «Faltan feriados de {año}» con «Cargar feriados» solo con permiso. Ruta del app: `/<rol>/calendario`. Pendiente decidir si se completa el prototipo.

## Condición de baja en el curso de pago único (PR app [#3145](https://github.com/Gabriel030/agustina-bermejo-app/pull/3145), abierto al 2026-12-31)

Sin dibujar en el prototipo: no tiene ningún pago de curso (`#cursos` está vacío y los pagos de ejemplo son cuotas, matrícula y año completo de la carrera), ni la pantalla «¿Cómo querés pagar?» como página (la elección de medio es un diálogo). Ruta del app: `/alumno/pagos/:invoiceId/seleccion`. Pendiente decidir si se agrega al prototipo un curso de pago único.

| Estado | Comportamiento en el app | Estado |
|---|---|---|
| Aceptación pendiente | Antes de los medios de pago, una tarjeta con casilla y el texto «Si te das de baja, no se te devuelve ni se acredita nada de lo que ya pagaste de este curso.». Transferencia y tarjeta quedan deshabilitadas hasta marcarla | sin dibujar |
| Elegir un medio con la casilla marcada | Se registra la aceptación y recién entonces se pasa al medio elegido | sin dibujar |
| Falla al registrar la aceptación | «No pudimos registrar tu aceptación. Probá de nuevo.» | sin dibujar |
| Falla al cargar las condiciones | Estado de error con reintento («las condiciones del curso»); no se muestran los medios de pago | sin dibujar |
| Ya aceptada, o la factura no la requiere | No se muestra la casilla | sin dibujar |
| Entrada directa a `.../transferencia` o `.../online` sin aceptar | Vuelve a la elección de medio de pago | sin dibujar |
