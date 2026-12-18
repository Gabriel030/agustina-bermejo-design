# Seguimiento de la alineación de UI

Generado: 2026-12-16T02:17:01.225Z (fecha 2026-12-15). Fuente: GitHub Gabriel030/agustina-bermejo-app (tracker #2130, etiqueta ui-alignment) y los archivos de esta carpeta. Regenerar: node seguimiento/progreso.mjs

## 1. Avance de tareas (ponderado S=1, M=3, L=5)

| Métrica | Valor |
| --- | --- |
| Avance global de tareas | 0.9 % |
| Avance de las tareas no bloqueadas por decisión | 3 % |
| Tareas (cerradas / en curso / listas / esperando dependencia / bloqueadas por decisión) | 36 (0 / 3 / 8 / 4 / 21) |
| Peso total / peso bloqueado por decisión | 135 / 94 |

Regla: tarea sin iniciar 0 %, con PR abierto 50 %, mergeada o issue cerrado 100 %; el avance de una tarea con varios PR es el promedio ponderado de sus paquetes. Las bloqueadas por decisión se cuentan aparte (segunda fila).

### Por ola

| Ola | Paquetes | Avance | Hechos | En PR | Listos | Esperando dependencia | Bloqueados por decisión |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 9 | 8.6 % | 0 | 1 | 8 | 0 | 0 |
| 2 | 16 | 0 % | 0 | 0 | 1 | 4 | 11 |
| 3 | 16 | 0 % | 0 | 0 | 0 | 0 | 16 |
| 4 | 7 | 0 % | 0 | 0 | 0 | 2 | 5 |

### Por tarea

| Tarea | Issue | Peso | Avance | Estado | Pendiente |
| --- | --- | --- | --- | --- | --- |
| UI-T01 Banner de términos solo en Inicio | #2131 | 3 | 0 % | bloqueada_decision | D-T01 |
| UI-T02 Un solo dueño del encabezado | #2132 | 4 | 0 % | lista | PR-3 |
| UI-T03 EmptyState con ícono lucide y 3 variantes | #2133 | 18 | 0 % | bloqueada_decision | D-T03, PR-6 |
| UI-T04 Kit de filtros de tabla | #2134 | 12 | 0 % | bloqueada_decision | D-T04, PR-6, PR-16 |
| UI-T05 Paginación estándar con Mostrando X–Y de N | #2135 | 3 | 0 % | lista | - |
| UI-T06 Listados de personas del staff a DataTable | #2136 | 8 | 0 % | esperando_dependencia | PR-16, PR-21 |
| UI-T07 Pills: rol neutro y alertas visibles | #2137 | 1 | 0 % | lista | PR-21 |
| UI-T08 Pestañas, segmentado y chips | #2138 | 7 | 0 % | lista | - |
| UI-T09 StatCard único | #2139 | 3 | 0 % | bloqueada_decision | D-T09 |
| UI-T10 InfoTip único y Notice para condiciones permanentes | #2140 | 3 | 0 % | lista | - |
| UI-T11 Buscador único | #2141 | 3 | 0 % | bloqueada_decision | D-T11, PR-17 |
| UI-T12 Calendario único | #2142 | 6 | 0 % | bloqueada_decision | D-T12 |
| UI-T13 Acciones por fila | #2143 | 3 | 0 % | bloqueada_decision | D-T13 |
| UI-T14 Jerarquía de botones | #2144 | 1 | 50 % | en_curso | - |
| UI-T15 Nada deshabilitado sin explicar | #2145 | 1 | 25 % | en_curso | PR-4, PR-14 |
| UI-T16 Barra superior a 1280 px | #2146 | 1 | 0 % | lista | - |
| UI-T17 Formularios en Esquemas de evaluación | #2147 | 5 | 0 % | bloqueada_decision | D-T17 |
| UI-T18 Cabecera de DataTable compact | #2148 | 1 | 0 % | lista | - |
| UI-T19 Microcopy | #2149 | 1 | 50 % | en_curso | - |
| UI-T20 Vista previa del PDF rota (CSP frame-src blob:) | #2150 | 1 | 0 % | bloqueada_decision | D-T20 |
| UI-T21 BandejaTramites a PageContainer + DataTable + TableToolbar | #2151 | 3 (provisorio) | 0 % | esperando_dependencia | PR-16 |
| UI-T22 Estados vacíos: copy, CTA duplicada y Limpiar | #2152 | 1 (provisorio) | 0 % | lista | - |
| UI-T23 Paginación de listados que crecen sin tope | #2153 | 3 (provisorio) | 0 % | esperando_dependencia | PR-16 |
| UI-T24 Notice con ícono y título; avisos hechos a mano | #2154 | 3 (provisorio) | 0 % | bloqueada_decision | D-T24 |
| UI-T25 Patrón único para cambiar una configuración | #2155 | 5 (provisorio) | 0 % | bloqueada_decision | D-T25, UI-T17 |
| UI-T26 Filtros de estado y pestañas mal usadas | #2156 | 3 (provisorio) | 0 % | bloqueada_decision | D-T08 |
| UI-T27 Mesas de examen: listado, menú de acciones y motivos | #2157 | 5 (provisorio) | 0 % | bloqueada_decision | D-T27 |
| UI-T28 Microcopy y candidatas a ⓘ (Administrativo/Director) | #2158 | 1 (provisorio) | 0 % | bloqueada_decision | D-T28 |
| UI-T29 Nombres duplicados o ambiguos entre pantallas | #2159 | 1 (provisorio) | 0 % | bloqueada_decision | D-T29 |
| UI-T30 Medidas de componentes: alinear con el diseño | #2160 | 5 (provisorio) | 0 % | bloqueada_decision | D-T30 |
| UI-T31 Crear los 12 componentes que no existen | #2161 | 5 (provisorio) | 0 % | bloqueada_decision | D-T31 |
| UI-T32 Breakpoint móvil: 768 px contra 1024 px | #2162 | 3 (provisorio) | 0 % | bloqueada_decision | D-T32 |
| UI-T33 AlumnoPagos lista inscripciones y el diseño lista cuotas | #2163 | 3 (provisorio) | 0 % | bloqueada_decision | D-T33 |
| UI-T34 Adoptar visual-diff como criterio de aceptación | #2164 | 1 (provisorio) | 0 % | bloqueada_decision | D-T34 |
| UI-T35 Pantallas nuevas del Alumno del prototipo ampliado | #2165 | 5 | 0 % | bloqueada_decision | D-T35, UI-T33, UI-T34 |
| UI-T36 Navegación: migas, flecha volver y gesto atrás | #2166 | 3 | 0 % | esperando_dependencia | PR-3 |

## 2. Pantallas conformes (matriz pantalla × criterio)

| Métrica | Valor |
| --- | --- |
| Pantallas relevadas | 106 |
| Celdas: conforme / divergente / no verificado / no aplica | 21 / 405 / 925 / 27 (total 1378) |
| Celdas conformes sobre aplicables | 1.6 % |
| Cobertura de la línea base (verificadas sobre aplicables) | 31.5 % (426 de 1351) |
| Conformes sobre verificadas | 4.9 % |
| Pantallas sin divergencias conocidas | 0 de 106 |
| Pantallas totalmente conformes (todo verificado) | 0 de 106 |
| Celdas divergentes sin tarea en el plan | 5 |

### Por rol

| Rol | Pantallas | Conformes % | Cobertura % | Divergentes | Sin divergencias conocidas |
| --- | --- | --- | --- | --- | --- |
| alumno | 7 | 0 | 27.3 | 24 | 0 |
| docente | 4 | 0 | 38.5 | 20 | 0 |
| preceptor | 15 | 2.1 | 26.7 | 48 | 0 |
| administrativo | 36 | 1.7 | 32.4 | 141 | 0 |
| director | 44 | 1.6 | 32.6 | 172 | 0 |

### Por criterio

| Criterio | Sección | Conformes | Divergentes | No verificado | No aplica | Cobertura % |
| --- | --- | --- | --- | --- | --- | --- |
| Tabla: filtro y orden por columna, barra única | §1 | 6 | 27 | 66 | 7 | 33.3 |
| Selección de estado del listado | §2 | 14 | 24 | 62 | 6 | 38 |
| Acciones por fila | §3 | 0 | 16 | 83 | 7 | 16.2 |
| Botones: una primaria, deshabilitado con motivo | §4 | 1 | 20 | 85 | 0 | 19.8 |
| Pills: color solo para estado | §5 | 0 | 12 | 94 | 0 | 11.3 |
| Encabezado con un solo dueño | §6 | 0 | 24 | 82 | 0 | 22.6 |
| Vacíos, avisos y ayuda | §7 | 0 | 102 | 4 | 0 | 96.2 |
| Paginación y pie de tabla | §1 regla 5 | 0 | 20 | 79 | 7 | 20.2 |
| Navegación: migas, volver, barra superior | §9 | 0 | 95 | 11 | 0 | 89.6 |
| Microcopy | T19, T28, T29 | 0 | 21 | 85 | 0 | 19.8 |
| Medidas de componentes | catalogo-componentes | 0 | 32 | 74 | 0 | 30.2 |
| Móvil y modo oscuro | no relevado | 0 | 0 | 106 | 0 | 0 |
| Formularios y defectos puntuales | T12, T17, T20, T25, T33 | 0 | 12 | 94 | 0 | 11.3 |

## 3. Brecha de componentes

| Métrica | Valor |
| --- | --- |
| Componentes que no existen (sin contar el panel de demo) | 0 creados de 11 |
| Existentes con desvíos de medidas resueltos | 0 de 25 con desvío documentado (de 45 existentes) |

## 4. Decisiones pendientes de Gabriel

Pendientes: 24. Ordenadas por cuántas tareas desbloquean (directas y por dependencia).

| Decisión | Issue | Tareas que desbloquea | Celdas divergentes que toca | Tareas directas |
| --- | --- | --- | --- | --- |
| D-T03 | #2133 | 3 | 68 | UI-T03 |
| D-T08 | #2138 | 2 | 24 | UI-T08, UI-T26 |
| D-T04 | #2134 | 2 | 20 | UI-T04 |
| D-T17 | #2147 | 2 | 8 | UI-T17 |
| D-T33 | #2163 | 2 | 1 | UI-T33 |
| D-T34 | #2164 | 2 | 0 | UI-T34 |
| D-T01 | #2131 | 1 | 101 | UI-T01 |
| D-T02 | #2132 | 1 | 84 | UI-T02 |
| D-T09 | #2139 | 1 | 22 | UI-T09 |
| D-T27 | #2157 | 1 | 16 | UI-T27 |
| D-T28 | #2158 | 1 | 14 | UI-T28 |
| D-T13 | #2143 | 1 | 9 | UI-T13 |
| D-T24 | #2154 | 1 | 9 | UI-T24 |
| D-T25 | #2155 | 1 | 6 | UI-T25 |
| D-T11 | #2141 | 1 | 5 | UI-T11 |
| D-T20 | #2150 | 1 | 3 | UI-T20 |
| D-T12 | #2142 | 1 | 2 | UI-T12 |
| D-T29 | #2159 | 1 | 2 | UI-T29 |
| D-T30 | #2160 | 1 | 0 | UI-T30 |
| D-T31 | #2161 | 1 | 0 | UI-T31 |
| D-T32 | #2162 | 1 | 0 | UI-T32 |
| D-T35 | #2165 | 1 | 0 | UI-T35 |
| D-T16 | #2146 | 0 | 0 | - |
| D-T19 | #2149 | 0 | 0 | - |

## 5. PR del plan y agentes

- PR #2129 (OPEN) fix(frontend): jerarquía de botones, deshabilitados con motivo y microcopy (UI alineación PR-4) https://github.com/Gabriel030/agustina-bermejo-app/pull/2129

Agentes de alineación corriendo según agentes.json: 0.

## 6. Tendencia

| Fecha | Tareas % | Desbloqueadas % | Celdas conformes % | Cobertura % | Divergentes | Decisiones pendientes |
| --- | --- | --- | --- | --- | --- | --- |
| 2026-12-15 | 0.9 | 3 | 1.6 | 31.5 | 405 | 24 |
