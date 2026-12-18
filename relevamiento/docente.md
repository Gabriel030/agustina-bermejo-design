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
