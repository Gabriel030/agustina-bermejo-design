# Faltantes del prototipo — Administrativo

Estado al 2026-12-15: lo que los diagramas de flujo de los lienzos del Administrativo marcan como "Estado no dibujado en el prototipo" (ámbar) o "Regla a confirmar con el dueño" (violeta), con la regla de `reglas-y-condicionales.md` (sección ADMINISTRATIVO) de la que sale. Fuente: `prototipos/administrativo/index.html` (no se modificó).

Ya dibujado y enlazado en los lienzos: Inicio con pendientes, menús y términos; padrón con ficha por pestañas, alta con errores, inscripción manual y baja; personal y preceptores con licencias; comunicaciones e invitaciones con pausa; solicitudes de ingreso, listas de espera, solicitudes de asistencia y alumnos en riesgo; CRM completo; gestión académica con diálogos de alta; mesas y cierres de comisión; períodos y feriados con la alerta de 2027; cuentas, pago en efectivo y financiero; emisión mensual en curso y con fallidos, corridas y reintento; bloqueo por deuda con el pedido de cambio en dos pasos; precios, descuentos, recordatorios y medios de pago; aprobaciones con pedido devuelto; egresos; constancias por excepción, plantillas y firmantes; ajustes sin permiso.

| Caso de uso | Regla | Qué falta | Ruta sugerida | Tipo |
|---|---|---|---|---|
| Inicio, navegación y perfil | AD15 | Alerta de feriados faltantes del año siguiente en Inicio (hoy solo en Feriados) | `#inicio` | estado no dibujado |
| Padrón de alumnos | AD19 | Acción de excepción de matrícula con motivo (Director o Administrativo) | `#alumno-<id>` | regla a confirmar |
| Personal y preceptores | AD17 | Error INSTRUCTOR_SCHEDULE_CONFLICT al asignar una comisión solapada | `#personal-<id>` | estado no dibujado |
| Comunicaciones e invitaciones | importación inicial | Lote de la importación inicial que origina la oleada | `#importacion-inicial` | estado no dibujado |
| Solicitudes e inscripciones | lista de espera | Oferta vencida y promoción del siguiente en espera | `#listas-espera` | estado no dibujado |
| Oferta académica | — | Asistente de alta de materia en 4 pasos (hoy es un diálogo de un paso) | `#nueva-materia` | estado no dibujado |
| Oferta académica | AD16 | Errores CycleIncomplete y CourseCycleNotReady; ciclo en PENDING_APPROVAL; ciclo REJECTED con motivo y reenvío | `#oferta-<id>` | estado no dibujado |
| Mesas de examen | AD14 | Error al agendar un llamado en feriado o fuera del período | `#mesas` | estado no dibujado |
| Cierres de comisión | AD18 | Mensajes CLOSURE_NOT_CONFIRMED y CLOSURE_BEFORE_TERM_END; reapertura con motivo mínimo de 10 caracteres | `#cierre-<id>` | estado no dibujado |
| Períodos y feriados | AD14 | Error HOLIDAYS_NOT_LOADED_FOR_YEAR al crear el período o la cohorte de un año sin feriados | `#periodos` | estado no dibujado |
| Períodos y feriados | AD15 | Ventana de 60 días y aviso diario hasta cargar los feriados | sin ruta | regla a confirmar |
| Cuentas y cobranza | AD7 | Revisión del comprobante de transferencia: aprobar total o parcial, rechazar, sospecha de duplicado, reenvío del alumno. La tabla de reglas lo marca como dibujado en `#verificacion-<id>`, pero esa ruta es la verificación de egresos, no de comprobantes | `#verificacion-<id>` | estado no dibujado |
| Cuentas y cobranza | AD6 | Error por fecha de pago anterior a 5 días | `#cuenta-<id>` | estado no dibujado |
| Emisión mensual y corridas | AD1 | Modo de emisión REVISIÓN: pantalla de borradores con aprobar o descartar (valor sembrado, D-052 pendiente) | `#emision-mensual` | regla a confirmar |
| Emisión mensual y corridas | AD3 | Próximo reintento automático, contador y RETRIES_EXHAUSTED | `#corrida-<id>` | estado no dibujado |
| Emisión mensual y corridas | AD5 | Errores de emisión manual sin simulación o fuera del mes en curso | `#simulador` | estado no dibujado |
| Bloqueo por deuda | AD10 | Acción de solicitar habilitación (queda como pedido para el Director) y errores DEBT_BLOCK_EXCEPTION_ALREADY_ACTIVE y TERM_ALREADY_ENDED | `#alumno-<id>` | estado no dibujado |
| Bloqueo por deuda | AD11 | Revocar habilitación: solo Director o Subdirector si ellos la otorgaron | `#alumno-<id>` | estado no dibujado |
| Precios, descuentos y avisos | AD13 | Mensaje de una sola propuesta abierta por tema | `#precio-<id>` | estado no dibujado |
| Aprobaciones y notas de crédito | AD8 | Pedir nota de crédito desde la cuenta; CREDIT_NOTE_DIRECTOR_APPROVAL_REQUIRED | `#cuenta-<id>` | estado no dibujado |
| Aprobaciones y notas de crédito | AD9 | Reembolso con REFUND_BLOCKED_BY_OVERDUE_DEBT y mismo medio del original | `#cuenta-<id>` | estado no dibujado |
| Aprobaciones y notas de crédito | AD9b | Diálogo «Marcar como hecho» de un reembolso, con método de solo lectura (mismo método o transferencia por pasarela no disponible) y aviso si cambia la pasarela | `#cuenta-<id>` | estado no dibujado |
| Constancias y firmantes | AD12 | Errores CERTIFICATE_EXCEPTION_ALREADY_OPEN, NO_DEBT_TO_EXCEPT y OWN_EXCEPTION_DECISION; estados de excepción usada y vencida | `#constancias-excepcion` | estado no dibujado |
| Ajustes e importación | importación inicial | Pantalla de importación inicial con lotes, validación y deshacer | `#importacion-inicial` | estado no dibujado |
| Ajustes e importación | roles y permisos | Vista de permisos del rol | `#permisos` | regla a confirmar |

Notas:
- El prototipo es de la rama Administrativo del instituto: Notas de crédito y reembolsos no tienen acción en ninguna pantalla; el único pedido de ejemplo es de precio, descuento y constancia por excepción.
- En el prototipo la constancia por excepción se decide en Dirección (pedido devuelto en `#pedido-3`) y además hay una pantalla de emisión directa `#constancias-excepcion`; hay que confirmar con el dueño cuál es el circuito vigente.
- Las llamadas a la importación inicial y a Backups, WhatsApp y Términos del pago anual son pantallas del Director, sin ruta en este prototipo.
- Ver `reglas-y-condicionales.md`, "Preguntas para Gabriel" 5 (habilitación por deuda) y 7 (emisión mensual, modo de borradores).

## Entradas del menú sin pantalla en el prototipo (E62, 21-dic)

El menú del prototipo sigue `roleMenu.js` de origin/develop (app#2621), pero estas entradas del app no tienen pantalla en el prototipo y quedaron fuera del menú:

- Personas › Comunicación: Novedades para alumnos (`novedades`)
- Ingreso › Interesados (CRM): Contactos (`crm/contactos`) y Cobranza (`crm/cobranza`)
- Cursada › Seguimiento: Reportes (`reportes`) y Retención por cohorte (`analitica/retencion-por-cohorte`); por eso Cursada queda con 4 pantallas y se ve plano (en el app son 6, con secciones)
- Oferta y calendario › Qué se dicta: Aulas (`aulas`)
- El prototipo conserva la pantalla Bloqueo por deuda (`#bloqueo-deuda`), que no está en el menú del Administrativo del app: queda fuera del menú y solo se llega por enlace.

## Ajustes de contraste E61 (PR app #2880)

Calendario sin dibujar en el prototipo: selectores de Mes y Año, primer día de la semana como grupo segmentado Lunes/Domingo y aviso «Faltan feriados de {año}» con «Cargar feriados» solo con permiso. Ruta del app: `/<rol>/calendario`. Pendiente decidir si se completa el prototipo.

## Pendiente tras la puesta al día del 31-dic (app #3181, develop `1530dfe3b`)

Pantallas del app sin dibujar en el prototipo de este rol:

- Asignar evaluación (`gestion-academica/asignar-evaluacion`)
- Resolución y mapeo del plan (`gestion-academica/planes/:planId/resolucion`)
- Reportes: Alumnos regulares sin materias en curso y Nómina de alumnos
