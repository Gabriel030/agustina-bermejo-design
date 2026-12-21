# Relevamiento — rol Preceptor

Fuente: `origin/develop` @ b791add3b, seed `ci`, `preceptor.demo`, 1280x800. 15 pantallas del menú, capturas en `capturas/preceptor/`.
Vistas una por una: 14 (inicio, alumnos, solicitudes-de-ingreso, listas-de-espera, crm/resumen, crm/tablero, crm/interesados, crm/mis-tareas, crm/presupuesto, oferta-academica, solicitudes-de-asistencia, asistencia/en-riesgo, periodos, reuniones-informativas). NO miradas: mesas-de-examen (captura existe, no revisada).
Limitación: base chica; casi todo vacío. Tablas con filas reales: 3-4.

## Hallazgos

| # | Pantalla | Hallazgo | Estándar propuesto |
|---|---|---|---|
| P1 | Listas de espera | Orden del encabezado invertido: título, descripción y **después** la miga (en el resto, miga arriba). Además la miga muestra 2 niveles | Un único orden: miga, título, descripción |
| P2 | CRM (resumen, tablero, interesados, mis tareas, presupuesto) | Migas de 2 niveles (CRM > X) y las demás de 1 nivel con el mismo texto del título (A1) | Regla única de migas |
| P3 | Padrón de alumnos | Listado en tarjeta con filas de 3-4 líneas (nombre, mail, cohorte, hasta 2 pills, legajo en monoespaciada a la derecha). Selector `Activos / Prospectos / Bajas` en relleno verde: **no es un desvío**, es `KpiSegmentedGroup` (filtro de estado de un listado, patrón aprobado el 3-dic según `docs/context/frontend.md` de `develop`). Pagina (usa `Paginador`) | Definir fila estándar de persona. Incluir `KpiSegmentedGroup` como variante en la biblioteca |
| P4 | Padrón de alumnos | Pills rojo y ámbar apiladas ("Libre por inasistencias", "Documentación pendiente"); en Inicio "Documentación pendiente" es un KPI de 18 alumnos | Máx. 1 pill por fila + detalle en ⓘ |
| P5 | Interesados, Mis tareas, Presupuesto, Alumnos en riesgo, Períodos | Tablas con filtro/orden por columna (ícono embudo en cabecera) en Interesados, Mis tareas y Presupuesto; en cambio Alumnos en riesgo, Listas de espera y Padrón filtran con selectores arriba, y Períodos solo ordena | **Dos patrones de tabla**: filtros en cabecera vs barra de filtros. Decidir uno |
| P6 | Mis tareas | "1 filtro activo · Limpiar todos" aparece aunque la lista está vacía por ese filtro; el estado vacío ofrece de nuevo "Limpiar todos los filtros" (dos acciones iguales) | Un solo lugar para limpiar |
| P7 | Oferta académica, Solicitudes de asistencia | Selectores de vista: pestañas subrayadas a ancho completo (Carreras/Cursos), pestañas con contador (Pendientes 1), chips (Todas/Correcciones/Justificaciones) y botones segmentados relleno (Alumnos en riesgo) | Un solo set: Tabs, Chips, Segmentado, con reglas de uso |
| P8 | Solicitudes de asistencia | Cada solicitud es una tarjeta con etiquetas arriba/valor abajo (Alumno, Clase, Cambio pedido, Motivo), botón `Aprobar` apagado (¿disabled?) junto a `Rechazar`; pie "Mostrando 1 de 1" | Verificar por qué `Aprobar` se ve deshabilitado |
| P9 | Presupuesto | Aviso "Tu rol puede ver esta pantalla pero no gestionarla…" ocupa una franja completa; el botón `Cargar presupuesto` deshabilitado | Patrón de "solo lectura" (aviso corto o ícono) |
| P10 | Resumen CRM | 5 KPI + 4 gráficos/tarjetas con "Ver como tabla"; todo en cero | Ver con datos |
| P11 | Estados vacíos | Mezcla de emoji (📥 📋 🧑‍🏫 💰 📆) y sin ícono (Resumen CRM "Todavía no hay interesados asignados", Tablero); alto de tarjeta variable | `EmptyState` único (ver A4/A5) |
| P12 | Inicio | KPI con ⓘ y la tarjeta "Justificaciones" con borde rojo; "AL DÍA: Cambios de asistencia · … · sin pendientes" | Ver D1, D2 |
| P13 | Todas | A6 (banner de términos) | Ver alumno.md |

## Corrección de método
Mi script marcó "tabla sin paginar" por no ver controles de paginación. Es un falso positivo cuando hay pocas filas: el padrón sí pagina (`PadronAlumnos.jsx` usa `Paginador`). Esa métrica NO sirve como dato; hay que mirar el código de cada listado.

## Mecanismos de selección de vista (conteo de archivos, no pantallas)
`ui/tabs` 47, `ChoiceChip` 18, `KpiFilterChip` 12, `KpiSegmentedGroup` 9, `ToggleGroup`/`Toggle` 8.

## Cambios de pantalla E42 (2026-12-21)

Fuente: app #2619, #2620 y #2632. Prototipo: `#libro-c1a` (registro de la asistencia del docente en el Sheet de la clase) y tarjeta «Régimen de asistencia» en solo lectura en `#oferta-c1`.

| # | Pantalla | Hallazgo | Estándar propuesto |
|---|---|---|---|
| P14 | Libro de temas | Selector de vista con `ChoiceChip` en lugar de `KpiSegmentedGroup` (ver D8) y título sin la comisión (ver D10) | Ver docente.md |
| P15 | Inscriptos y asistencia, Cierre de comisión | Botón «Libro de temas» (outline) junto a Cierre y Avisos; el prototipo no tiene esas pantallas | Dibujarlas (ver faltantes-prototipo-preceptor.md) |
| P16 | Detalle de carrera | Tarjeta «Régimen de asistencia» arriba de los ciclos, solo lectura con «El régimen de asistencia lo define el Director.» | Dibujado en el prototipo |
