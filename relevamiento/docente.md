# Relevamiento — rol Docente

Fuente: `origin/develop` @ b791add3b, seed `ci`, `docente.demo`, 1280x800. 4 pantallas del menú; capturas en `capturas/docente/`.
Limitación: el seed deja 40 comisiones "fuera de plazo" (artefacto del reloj demo): los conteos de Inicio no representan datos reales.

| # | Pantalla | Hallazgo | Estándar propuesto |
|---|---|---|---|
| D1 | Inicio | KPI con ícono ⓘ ya presente (precedente del InfoTip). Las 2 tarjetas ocupan 2/3 del ancho y dejan el resto vacío | Grilla que reparta el ancho |
| D2 | Inicio | Franja "AL DÍA: Asistencia sin tomar · Mesas de examen: sin pendientes" con check verde: "sin tomar" bajo "Al día" se lee contradictorio | Revisar copy |
| D3 | Mis comisiones | 44 filas con paginación (10 por página). Barra: búsqueda + pill ámbar "40 requieren atención" (¿filtro o aviso?) + toggle `En curso 44 / Historial` (con contador) | Un patrón de barra de herramientas de tabla |
| D4 | Mis comisiones | Filtros y orden por columna (íconos en la cabecera). La celda "Pendiente" mezcla pill + fecha + link de acción en una sola celda de ~87 px | Definir qué va en celda y qué en acciones de fila |
| D5 | Tomar asistencia | La misma instrucción aparece 3 veces ("Elegí una comisión para exportar", el placeholder del select, el estado vacío). Título "Tomar asistencia" con texto auxiliar de "exportar" y botones `Mis pedidos` / `Exportar` | Una sola indicación; revisar nombre/propósito de la pantalla |
| D6 | Mesas de examen | Título singular "Mesa de examen" vs menú/miga "Mesas de examen". Pestañas subrayadas alineadas a la derecha del título (en Alumno van debajo, a la izquierda). Select con chevron ↕ distinto al ↓ de Tomar asistencia | Un solo select, una sola ubicación de pestañas |
| D7 | Todas | Se repiten A1 (miga = título) y A6 (banner de términos) del informe Alumno | Ver alumno.md |

Pendiente: sub-pantallas (tomar asistencia con comisión elegida, carga de notas, detalle de mesa), estados con datos y oscuro/mobile.

## Cambios de pantalla E42 (2026-12-21)

Fuente: app #2619 (asistencia docente), #2632 (resumen del libro) y rama `feat/e42-s3-correction-history` (corrección con motivo). Prototipo: `#libro-dm01`, enlazado desde `#comision-dm01`.

| # | Pantalla | Hallazgo | Estándar propuesto |
|---|---|---|---|
| D8 | Libro de temas | La app filtra el estado de la tabla con `ChoiceChip` «Todas (n) / Sin tema (n) / Canceladas (n)»; el criterio de consistencia (§2) pide `KpiSegmentedGroup` con contador en píldora. El prototipo usa el segmentado | Alinear la app al segmentado |
| D9 | Libro de temas | El resumen (Clases dictadas / Sin tema / Canceladas) repite los conteos del selector que tiene justo debajo | Decidir si el resumen reemplaza a los contadores o al revés |
| D10 | Libro de temas | Título genérico y miga de un nivel («Libro de temas»): no dice de qué comisión es. El prototipo lleva la comisión en las migas | Miga con la comisión de origen |
| D11 | Sheet de la clase | Corregir un tema pide motivo de 10 a 500 con contador «n/500 · mínimo 10» y guarda en «Historial de correcciones» (antes/después y motivo) | Dibujado en el prototipo |
