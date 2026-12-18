# Informe transversal — tablas y listados

Fuente: `origin/develop` @ b791add3b, `frontend/src/features/**` (archivos `.jsx`, sin tests). Conteos por **archivo**, no por pantalla, hechos con script (`tablas-datatable.json`). Una pantalla puede tener varios archivos con tabla.
Límite: lo que un archivo "no muestra" de paginación puede resolverse en un wrapper o en el endpoint; los 39 casos de la sección 3 son candidatos a revisar, no fallas confirmadas.

## 1. Cuántos mecanismos hay

| Mecanismo | Archivos | Ejemplos (pantalla) |
|---|---|---|
| `DataTable` (TanStack: orden, filtros por columna, modo servidor, filas expandibles, tarjetas en mobile) | 67 | Mis comisiones, Interesados, Mis tareas, Presupuesto, Auditoría, Alumnos en riesgo |
| `<Table>` de `ui/table` armada a mano, sin `DataTable` | 25 (3 no son listados: `HelpMarkdown`, `legalContent`, `DesignCatalog`) | Mis pagos (`AlumnoPagos.jsx`), Facturación, Plan de estudio, Notas, Equivalencias |
| Listado de filas con variante `row`/`row-card` de `Button` (no es tabla) | 15 (sin contar `DesignCatalog`) | Padrón de alumnos, Personal, Oferta académica (preceptor), Materias, Feriados |
| Listado de tarjetas | no contado | Precios, Solicitudes de asistencia, Recordatorios de pago, Mis carreras |

→ **Tres estructuras para "una lista de cosas"**: tabla, fila-botón y tarjeta, más una tabla a mano. El componente que debería ser el estándar (`DataTable`) ya existe y es completo.

## 2. Filtros

| Estilo | Dónde | Cómo |
|---|---|---|
| Filtro y orden en la cabecera de cada columna (`ColumnFilter`) | Mis comisiones, Interesados, Mis tareas, Presupuesto, Solicitudes de ingreso (7 archivos con `columnFilters`) | Ícono de embudo en el encabezado |
| Barra de herramientas (`TableToolbar`: buscador + resumen de filtros + acciones a la derecha) | Varias | Componente compartido, existe |
| Filtros armados a mano por pantalla | Auditoría (embudos sueltos + select + fechas nativas), Alumnos en riesgo (selects), Listas de espera (chips + select), Padrón (select + chip) | No usan los dos anteriores |

Hay además **dos buscadores**: `Buscador.jsx` y el `SearchBox` interno de `TableToolbar`. Precios usa un tercer estilo (sin ícono).

## 3. Paginación

`DataTable` **no pagina por defecto**: es opt-in con `pageSize` (cliente) o `pagination` (servidor). De 67 archivos:

| Caso | Archivos |
|---|---|
| `pageSize` (paginación en cliente) | 6 |
| `pagination` (paginación en servidor, vía `DataTable`) | 4 |
| `Paginador` usado **fuera** de la tabla | 18 |
| Sin ningún rastro de paginación en el archivo | **39** |

Valores de `pageSize` encontrados: `PAGE_SIZE` (5) y `SUBJECTS_PAGE_SIZE`; no hay un tamaño de página común.

Los 39 sin rastro, por criterio mío **los que probablemente crecen con el tiempo** (hay que confirmar con el endpoint de cada uno): `StaffSectionRoster`, `TablaAvisos`, `StaffSectionAnnouncements`, `RecipientsTable`, `MonthlyRunItemsTable`, `StepItemsTable`, `NightlyRunsTab`, `MonthlyRunHistoryTable`, `EligibleGraduatesTable`, `ImportedReviewTable`, `MyCreditNotesPage`, `TabAlumnos`, `ExamCertificatesTable`, `DirectorOfertaPorAprobar`, `DirectorAprobacionesNotas`.
Lista completa: ver `tablas-datatable.json` (campos `pageSize`, `pagination`) y el comando del apéndice.

## 4. Lo que ya existe y no se usa del todo
- `DataTable` ya resuelve mobile (tarjetas), estados vacío y filtrado vacío, carga, error con reintento y filas expandibles.
- `TableToolbar`, `ColumnFilter`, `Paginador`, `EmptyState`, `InfoTip` (32 archivos) y `PopoverMark` (2 archivos) existen. `InfoTip` y `PopoverMark` hacen casi lo mismo.
- `/dev/catalog` (solo en desarrollo) muestra botones, tarjetas, pills, **una** pestaña, campos, selects, **una tabla simple sin toolbar ni paginación**, diálogo, carga, pasos y progreso. **No cubre**: encabezado de página, toolbar/filtros, paginación, estado vacío, KPI, InfoTip, avisos, banner, calendario ni listados de filas. Es decir: la biblioteca de código existe pero no documenta los patrones donde hay más inconsistencia.

## Apéndice — cómo se contó
Script Node que recorre `features/**/*.jsx` (sin `.test.`), selecciona archivos con `<DataTable`, y busca `pageSize=`, `pagination=`, `Paginador|<Pagination`, `columnFilters=`. (Un primer intento con `grep` dio un resultado erróneo por un error del shell y se descartó.)
