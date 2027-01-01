# Relevamiento — rol Alumno

Fuente: `origin/develop` @ b791add3b (2026-12-14), app local con seed `ci`, cuenta `alumno.demo`, viewport 1280x800.
Capturas: `capturas/alumno/`. Alcance: 7 pantallas del menú (la 8.ª, "Oferta académica", es `/catalogo`, fuera del prefijo `/alumno` y NO capturada). No se recorrieron sub-pantallas (detalle de pago, inscripción, materia, etc.).
Limitación: base reducida; los estados con muchas filas, errores o carga no se vieron.

## Hallazgos

| # | Pantalla | Hallazgo | Evidencia | Estándar propuesto |
|---|---|---|---|---|
| A1 | Calendario, Mis cursos, Mis carreras, Mis certificados, Reuniones | Título duplicado: breadcrumb de una sola miga idéntico al `h1` justo debajo | Capturas; el breadcrumb lo pinta `layouts/RoleShell.jsx`, el `h1` `PageContainer` | Ocultar breadcrumb cuando solo hay un nivel |
| A2 | Pagos | No tiene `h1` (solo la miga "Mis pagos"); el resto de pantallas sí | inventario: `h1=null`; `AlumnoPagos.jsx` usa `PageContainer` sin `title` | Todas las pantallas con `PageContainer title` |
| A3 | Inicio | El "título" es el nombre del alumno en una tarjeta de perfil; "Pagos al día" flota sin contexto arriba | captura inicio | Definir si Inicio usa el patrón de header o es excepción documentada |
| A4 | Mis cursos, Reuniones | Estado vacío en tarjeta alta (~440 px) con contenido centrado; Certificados lo hace en ~200 px y con emoji | capturas | Un solo `EmptyState`: alto, ícono y CTA definidos |
| A5 | Inicio (Novedades), Certificados | `EmptyState` usa emoji suelto (🔔, 🎓) como ícono; Mis cursos/Reuniones sin ícono | `EmptyState.jsx` (comentario: emoji a propósito) | Decidir: emoji vs ícono de la librería; hoy mezcla |
| A6 | Todas | Banner "Aceptá los términos actualizados" ocupa ~70 px en cada pantalla y empuja el contenido | todas las capturas | Banner descartable/compacto o ubicado fuera del flujo |
| A7 | Mis carreras | Cabecera cargada: 2 pills + texto auxiliar + cohorte + label "Progreso…" + 3 KPI + selector + 6 tabs + 2 sub-tabs | captura | Mover "No es alumno regular — Libre por inasistencias…" a un ícono "!" con detalle |
| A8 | Mis carreras vs Pagos | Dos patrones de listado: filas-tarjeta con chevron (carreras/materias) y tabla con cabecera en mayúsculas (pagos) | capturas | Definir cuándo lista de tarjetas y cuándo `DataTable` |
| A9 | Pagos | Buscador "Buscar curso o carrera" para 1 fila; "Mis notas de crédito" como link suelto a la derecha | captura | Barra de herramientas de tabla estándar (búsqueda + acciones) |
| A10 | Calendario | Chips de filtro (Clases 0 / Feriados 2…), toggle Mes/Semana/Agenda y "Vencimientos / Después" usan 3 estilos de selector | captura | Un componente para filtros-chip y otro para segmentado |
| A11 | Calendario | Evento truncado ("Inmaculada Con…") | captura | Tooltip o detalle al click |
| A12 | Inicio | Tarjetas con mucho espacio vacío (KPI "Materias en curso", "Próximos eventos") | captura | Alto según contenido |

## Piezas reutilizables ya existentes
- `PopoverMark` (ícono con popover, hover y click) usado solo en `OtherCohortMark` y `RepeaterMark`: base natural del ícono "!" informativo. `PageContainer` ya tiene un slot `titleHelp` para ponerlo junto al título (6 usos).

## Pendiente de verificar
- Sub-pantallas del alumno y estados con datos reales/errores/carga.
- Modo oscuro y mobile.
- "Oferta académica" (`/catalogo`).

## Ingreso y registro (agregado al prototipo)

- Rutas `#ingreso*`, `#registro*` y `#responsable-*`: ingreso, alta por email o con Google y confirmación del responsable, según la app actual.
- El alta con Google pide fecha de nacimiento, responsable (si es menor) y aceptación antes de crear la cuenta (app PR #3185).
- A confirmar: abrir el enlace del correo ya registra la confirmación del responsable, y ni el correo ni la página enlazan los términos ni la privacidad.

## Pagar cuota (app PR de #3129)

Una sola pantalla con pasos según el medio (D-271). Transferencia: Medio · Transferir · Comprobante · Seguimiento. Tarjeta: Medio · Pago · Confirmación. El medio se elige en la pantalla, ya no en un diálogo. Con un comprobante en revisión o rechazado abre en Seguimiento. El retorno de Mercado Pago dice lo que informó Mercado Pago y no afirma que la cuota esté pagada.

## Cuenta corriente (app PR de #2816)

Una sola pantalla en `pagos` (D-187), sin columna de saldo corrido (D-200 queda parcial):

- Pestañas Cuenta y Mis descuentos. Arriba, las tarjetas de matrícula de ingreso, pago anual y matrícula del año siguiente.
- Resumen: total impago, vencido, en revisión, saldo a favor y «Mis notas de crédito».
- Buscador, selector de carrera o curso, filtros Todas, Pendientes, Vencidas y Pagadas.
- Tabla: primero lo impago (de lo más vencido a lo más nuevo), después lo pagado. La nota de débito va como sub-fila bajo su cuota.
- «Pagar» habilitado solo en la factura más vencida; las demás dicen cuál va primero. Con comprobante en revisión, «Ver estado»; rechazado, «Volver a enviar» y el motivo.
- La fila despliega el detalle. Las direcciones del detalle por inscripción redirigen a la cuenta filtrada.

Desvío: el prototipo del alumno, sus especificaciones y lienzos siguen mostrando la lista y el detalle anteriores (`pagos`, `cuota-*`); falta regenerarlos.


## Mis cursos: fechas de cursada (app #3174)

Cada tarjeta muestra, bajo el nombre del curso, las fechas de cursada de su comisión: «Cursada del dd/mm/aaaa al dd/mm/aaaa»; con una sola fecha, «Cursada desde el» o «Cursada hasta el»; sin comisión o sin fechas no muestra nada.

Desvío: el prototipo y los lienzos del alumno todavía no lo muestran.
