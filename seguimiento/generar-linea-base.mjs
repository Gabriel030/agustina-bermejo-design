import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const aqui = dirname(fileURLToPath(import.meta.url))
const inventario = JSON.parse(readFileSync(join(aqui, '..', 'relevamiento', 'inventario-pantallas.json'), 'utf8'))

export const CRITERIOS = [
  { id: 'tabla', nombre: 'Tabla: filtro y orden por columna, barra única', seccion: '§1' },
  { id: 'seleccion_estado', nombre: 'Selección de estado del listado', seccion: '§2' },
  { id: 'acciones_fila', nombre: 'Acciones por fila', seccion: '§3' },
  { id: 'botones', nombre: 'Botones: una primaria, deshabilitado con motivo', seccion: '§4' },
  { id: 'pills', nombre: 'Pills: color solo para estado', seccion: '§5' },
  { id: 'encabezado', nombre: 'Encabezado con un solo dueño', seccion: '§6' },
  { id: 'vacios_avisos', nombre: 'Vacíos, avisos y ayuda', seccion: '§7' },
  { id: 'paginacion', nombre: 'Paginación y pie de tabla', seccion: '§1 regla 5' },
  { id: 'navegacion', nombre: 'Navegación: migas, volver, barra superior', seccion: '§9' },
  { id: 'microcopy', nombre: 'Microcopy', seccion: 'T19, T28, T29' },
  { id: 'medidas', nombre: 'Medidas de componentes', seccion: 'catalogo-componentes' },
  { id: 'movil_oscuro', nombre: 'Móvil y modo oscuro', seccion: 'no relevado' },
  { id: 'formularios_defectos', nombre: 'Formularios y defectos puntuales', seccion: 'T12, T17, T20, T25, T33' }
]

const ROLES = ['alumno', 'docente', 'preceptor', 'administrativo', 'director']
const ref = (p) => `${p.role}:${p.slug}`
const todas = inventario.map((p) => ({ ...p, ref: ref(p) }))
const porRef = new Map(todas.map((p) => [p.ref, p]))

function expandir(spec) {
  if (typeof spec === 'function') return todas.filter(spec).map((p) => p.ref)
  if (spec.startsWith('*:')) {
    const slug = spec.slice(2)
    return todas.filter((p) => p.slug === slug).map((p) => p.ref)
  }
  if (spec.includes(',') && spec.includes(':')) {
    const [rolesTxt, slug] = spec.split(':')
    return rolesTxt.split(',').map((r) => `${r}:${slug}`).filter((r) => porRef.has(r))
  }
  return porRef.has(spec) ? [spec] : []
}

const reglas = []
const R = (criterio, estado, tareas, specs, hallazgos, evidencia) =>
  reglas.push({ criterio, estado, tareas, specs: [].concat(specs), hallazgos, evidencia })

const noInicio = (p) => p.slug !== 'inicio'
const STAFF_INICIO = ['docente:inicio', 'preceptor:inicio', 'administrativo:inicio', 'director:inicio']
const ADM_DIR = 'administrativo,director'
const TRES = 'preceptor,administrativo,director'

R('encabezado', 'divergente', ['UI-T02#PR-12'], (p) => p.slug !== 'inicio' && p.h1 && p.h1 !== p.label, ['A1', 'T02'], 'inventario: h1 distinto del texto del menú')
R('encabezado', 'divergente', ['UI-T02#PR-3'], 'alumno:pagos', ['A2'], 'código AlumnoPagos.jsx:96 sin h1')
R('encabezado', 'divergente', ['UI-T02'], 'alumno:inicio', ['A3'], 'captura')
R('encabezado', 'divergente', ['UI-T21', 'UI-T02'], ['administrativo:egresos-por-verificar', 'director:aprobaciones'], ['X19'], 'captura + código BandejaTramites.jsx:118')
R('encabezado', 'divergente', ['UI-T28'], `${ADM_DIR}:constancias-por-excepcion`, ['X32'], 'captura + código EmitDebtException.jsx:166')

R('navegacion', 'divergente', ['UI-T02#PR-3', 'UI-T36'], ['alumno:calendario', 'alumno:mis-cursos', 'alumno:mis-carreras', 'alumno:mis-certificados', 'alumno:reuniones-informativas', 'alumno:pagos'], ['A1', 'A2'], 'captura + RoleShell.jsx:117-121')
R('navegacion', 'divergente', ['UI-T02#PR-3', 'UI-T36'], ['docente:mis-comisiones', 'docente:tomar-asistencia', 'docente:mesas-de-examen'], ['D7'], 'captura')
R('navegacion', 'divergente', ['UI-T02#PR-3', 'UI-T36'], `${TRES}:inscripciones/listas-de-espera`, ['P1'], 'captura + ListasDeEspera.jsx:121-125')
R('navegacion', 'divergente', ['UI-T02', 'UI-T36'], ['crm/resumen', 'crm/tablero', 'crm/interesados', 'crm/mis-tareas', 'crm/presupuesto'].map((s) => `${TRES}:${s}`), ['P2'], 'captura + crm/routes.jsx')
R('navegacion', 'divergente', ['UI-T02', 'UI-T36'], ['preceptores', 'simulador-de-cuota', 'constancias-por-excepcion'].map((s) => `${ADM_DIR}:${s}`), ['X41'], 'captura + código')
R('navegacion', 'divergente', ['UI-T02#PR-3', 'UI-T36'], ['cierres-de-comision', 'medios-de-pago', 'corridas-de-facturacion', 'emision-mensual', 'aprobaciones', 'egresos-por-verificar', 'egresos', 'firmantes', 'constancias', 'comunicaciones', 'invitaciones', 'mesas-de-examen', 'ajustes-del-instituto', 'whatsapp', 'importacion-inicial', 'backups', 'bloqueo-por-deuda', 'terminos-del-pago-anual'].map((s) => `${ADM_DIR}:${s}`), ['X41', 'A1'], 'captura (pendientes-admin-director.md)')
R('navegacion', 'divergente', ['UI-T16'], (p) => p.role === 'administrativo' || p.role === 'director', ['X1', 'X42'], 'captura (11 de Director) + layouts: causa probable en código, sin confirmar renderizando')

R('vacios_avisos', 'divergente', ['UI-T01'], noInicio, ['A6', 'D7', 'P13'], 'captura + RoleShell.jsx:96 (los 7 roles)')
R('vacios_avisos', 'divergente', ['UI-T03'], ['alumno:inicio', 'alumno:mis-cursos', 'alumno:mis-certificados', 'alumno:reuniones-informativas'], ['A4', 'A5'], 'captura + código')
R('vacios_avisos', 'divergente', ['UI-T03'], ['crm/resumen', 'crm/tablero', 'crm/interesados', 'crm/presupuesto', 'crm/mis-tareas', 'asistencia/en-riesgo'].flatMap((s) => [`${TRES}:${s}`]), ['P11', 'T03'], 'captura + código')
R('vacios_avisos', 'divergente', ['UI-T03'], ['comunicaciones', 'invitaciones', 'importacion-inicial', 'backups', 'emision-mensual', 'corridas-de-facturacion', 'firmantes', 'cierres-de-comision', 'constancias', 'preceptores', 'egresos', 'simulador-de-cuota'].map((s) => `${ADM_DIR}:${s}`), ['X23'], 'captura + código')
R('vacios_avisos', 'divergente', ['UI-T03', 'UI-T27'], '*:mesas-de-examen', ['X23', 'P15'], 'captura + código')
R('vacios_avisos', 'divergente', ['UI-T22'], ['cierres-de-comision', 'comunicaciones', 'invitaciones'].map((s) => `${ADM_DIR}:${s}`), ['X21', 'X24'], 'captura + código')
R('vacios_avisos', 'divergente', ['UI-T10'], [`${TRES}:crm/presupuesto`, `${ADM_DIR}:plantilla-de-certificados`, 'alumno:mis-carreras'], ['P9', 'X15', 'A7'], 'captura + código')
R('vacios_avisos', 'divergente', ['UI-T24', 'UI-T10'], ['medios-de-pago', 'firmantes'].map((s) => `${ADM_DIR}:${s}`), ['X27'], 'captura + código')
R('vacios_avisos', 'divergente', ['UI-T24'], ['emision-mensual', 'backups'].map((s) => `${ADM_DIR}:${s}`), ['X28'], 'código')
R('vacios_avisos', 'divergente', ['SIN-TAREA:X36'], 'director:backups', ['X36'], 'captura + código BackupsPage.jsx:19-45')
R('vacios_avisos', 'divergente', ['SIN-TAREA:X35'], 'director:importacion-inicial', ['X35'], 'captura + código DataImportListPage.jsx:67-79')
R('vacios_avisos', 'divergente', ['UI-T11'], `${ADM_DIR}:facturacion`, ['X14'], 'captura + código AdministrativoFacturacion.jsx:397-410')

R('tabla', 'divergente', ['UI-T04#PR-20'], 'director:auditoria', ['X3', 'T04'], 'código AuditFilters.jsx')
R('tabla', 'divergente', ['UI-T04#PR-18'], `${TRES}:asistencia/en-riesgo`, ['T04'], 'código AttendanceRiskListPage.jsx:177-216')
R('tabla', 'divergente', ['UI-T04#PR-19'], `${TRES}:inscripciones/listas-de-espera`, ['T04', 'P5'], 'código ListasDeEspera.jsx:98-128')
R('tabla', 'divergente', ['UI-T04'], 'docente:mis-comisiones', ['D3'], 'código DocenteMisComisiones.jsx:134-147')
R('tabla', 'divergente', ['UI-T04#PR-17'], `${TRES}:crm/mis-tareas`, ['P6'], 'código prospectGrid.js:21')
R('tabla', 'divergente', ['UI-T04', 'UI-T22'], `${ADM_DIR}:cierres-de-comision`, ['X21'], 'código ClosureListPage.jsx:103-127')
R('tabla', 'divergente', ['UI-T04'], `${ADM_DIR}:preceptores`, ['X40'], 'código PreceptorCoverage.jsx:43-56')
R('tabla', 'divergente', ['UI-T06#PR-22'], `${TRES}:alumnos`, ['P3', 'P5', 'T06'], 'código PadronAlumnos.jsx:309-322')
R('tabla', 'divergente', ['UI-T06#PR-21'], `${ADM_DIR}:personal`, ['X2', 'T06'], 'código GestionPersonal.jsx:46-49')
R('tabla', 'divergente', ['UI-T21'], ['administrativo:egresos-por-verificar', 'director:aprobaciones'], ['X20'], 'código BandejaTramites.jsx:104-150')
R('tabla', 'divergente', ['UI-T17'], 'director:esquemas-evaluacion', ['X5'], 'código DirectorEsquemasEvaluacion.jsx:96-118')
R('tabla', 'divergente', ['UI-T11', 'SIN-TAREA:A8'], 'alumno:pagos', ['A8', 'A9'], 'captura + código AlumnoPagos.jsx:107-115')
R('tabla', 'divergente', ['UI-T11'], `${ADM_DIR}:precios`, ['X12'], 'captura')
R('tabla', 'divergente', ['SIN-TAREA:X39'], 'director:terminos-del-pago-anual', ['X39'], 'código AnnualTermsAdminPage.jsx:97-115')
R('tabla', 'conforme', [], `${TRES}:crm/interesados`, ['P5'], 'captura (filtro y orden en cabecera)')
R('tabla', 'conforme', [], `${TRES}:crm/presupuesto`, ['P5'], 'captura (filtro y orden en cabecera)')

R('seleccion_estado', 'conforme', [], `${TRES}:alumnos`, ['P3'], 'KpiSegmentedGroup Activos/Prospectos/Bajas (patrón aprobado)')
R('seleccion_estado', 'conforme', [], `${ADM_DIR}:personal`, ['X2'], 'mismo patrón que Padrón')
R('seleccion_estado', 'conforme', [], [`${ADM_DIR}:cierres-de-comision`, `${ADM_DIR}:preceptores`], ['X25'], 'KpiSegmentedGroup con contador (código)')
R('seleccion_estado', 'conforme', [], `${TRES}:asistencia/en-riesgo`, ['T04'], 'KpiSegmentedGroup de estado (AttendanceRiskListPage.jsx:127)')
R('seleccion_estado', 'conforme', [], `${ADM_DIR}:facturacion`, ['X13'], 'pestañas compactas a la izquierda (estilo estándar)')
R('seleccion_estado', 'divergente', ['UI-T08'], [`preceptor,director:oferta-academica`, `${TRES}:solicitudes-de-asistencia`, `${ADM_DIR}:descuentos`, `${ADM_DIR}:recordatorios-de-pago`, 'alumno:mis-carreras', 'alumno:calendario', 'docente:mis-comisiones'], ['P7', 'X13', 'A10', 'D3'], 'captura + código')
R('seleccion_estado', 'divergente', ['UI-T08', 'UI-T26'], '*:mesas-de-examen', ['P14', 'D6'], 'captura + código PreceptorMesaExamen.jsx:382-400')
R('seleccion_estado', 'divergente', ['UI-T26'], [`${ADM_DIR}:comunicaciones`, `${ADM_DIR}:egresos`, `${ADM_DIR}:corridas-de-facturacion`, `${ADM_DIR}:emision-mensual`], ['X25', 'X26'], 'captura + código')

R('acciones_fila', 'divergente', ['UI-T13'], 'docente:mis-comisiones', ['D4'], 'código DocenteMisComisiones.jsx:81-163')
R('acciones_fila', 'divergente', ['UI-T13'], [`${ADM_DIR}:recordatorios-de-pago`, `${ADM_DIR}:firmantes`], ['X16', 'X43'], 'captura + código')
R('acciones_fila', 'divergente', ['UI-T13', 'UI-T27'], '*:mesas-de-examen', ['P18'], 'código PreceptorMesaExamen.jsx:247-264')
R('acciones_fila', 'divergente', ['UI-T06#PR-22'], `${TRES}:alumnos`, ['P3'], 'código PadronAlumnos.jsx:81-114 (filas-botón)')
R('acciones_fila', 'divergente', ['UI-T06#PR-21'], `${ADM_DIR}:personal`, ['X2'], 'código GestionPersonal.jsx:46-49 (filas-botón)')
R('acciones_fila', 'divergente', ['UI-T21'], ['administrativo:egresos-por-verificar', 'director:aprobaciones'], ['X20'], 'código BandejaTramites.jsx')

R('botones', 'divergente', ['UI-T14'], ['administrativo:gestion-academica', `${TRES}:solicitudes-de-asistencia`], ['X10', 'P8'], 'código AcademicManagementHome.jsx:240-260; SolicitudesAsistencia.jsx:236')
R('botones', 'divergente', ['UI-T22'], [`${ADM_DIR}:comunicaciones`, `${ADM_DIR}:invitaciones`], ['X24'], 'código BroadcastListPage.jsx:76,100')
R('botones', 'divergente', ['UI-T15'], [`${TRES}:crm/presupuesto`, `${ADM_DIR}:financiero`], ['P9', 'X17'], 'código Presupuesto.jsx:238; FinancialDashboardPage.jsx:243')
R('botones', 'divergente', ['UI-T15', 'UI-T28'], `${ADM_DIR}:simulador-de-cuota`, ['X33'], 'captura + código FeeSimulatorPage.jsx')
R('botones', 'divergente', ['UI-T25'], 'director:bloqueo-por-deuda', ['X38'], 'código DebtBlockRulesPage.jsx:249-254')
R('botones', 'divergente', ['UI-T27'], '*:mesas-de-examen', ['P16'], 'código PreceptorMesaExamen.jsx:253-273')
R('botones', 'conforme', [], 'director:ajustes-del-instituto', ['X38'], 'la barra explica el botón deshabilitado (ejemplo a seguir)')

R('pills', 'divergente', ['UI-T07#PR-2'], 'director:auditoria', ['X4'], 'código auditLabels.js:137-146')
R('pills', 'divergente', ['UI-T07#PR-22', 'UI-T06#PR-22'], `${TRES}:alumnos`, ['P4'], 'código PadronAlumnos.jsx:47-67')
R('pills', 'divergente', ['UI-T27'], '*:mesas-de-examen', ['P18'], 'código PreceptorMesaExamen.jsx:236-240')
R('pills', 'divergente', ['UI-T10'], 'alumno:mis-carreras', ['A7'], 'código AlumnoMisCarreras.jsx:131-146')
R('pills', 'divergente', ['UI-T24'], `${ADM_DIR}:medios-de-pago`, ['X27'], 'código PaymentMethodsTab.jsx:31')
R('pills', 'divergente', ['SIN-TAREA:T07-permisos'], 'director:permisos', ['T07'], 'código PermissionsByPersonTab.jsx:80 (rol Director en accent)')

R('paginacion', 'divergente', ['UI-T05'], [`${TRES}:alumnos`, 'docente:mis-comisiones', 'director:auditoria', `${TRES}:asistencia/en-riesgo`, `${ADM_DIR}:preceptores`], ['P3', 'D3', 'T05'], 'código Paginador.jsx:15-17 (solo Página N de M); DataTable.jsx:334-347')
R('paginacion', 'divergente', ['UI-T06#PR-21', 'UI-T05'], `${ADM_DIR}:personal`, ['T06'], 'código StaffController.java:92-102 (lista sin paginar)')
R('paginacion', 'divergente', ['UI-T21'], ['administrativo:egresos-por-verificar', 'director:aprobaciones'], ['X20'], 'código BandejaTramites.jsx:14 (8 por página, en cliente)')
R('paginacion', 'divergente', ['UI-T23'], [`${ADM_DIR}:constancias`, `${ADM_DIR}:emision-mensual`, `${ADM_DIR}:corridas-de-facturacion`], ['X22'], 'código StaffRegularCertificates.jsx:249,281; MonthlyRunItemsTable.jsx:13; NightlyRunsTab.jsx:105')

R('microcopy', 'divergente', ['UI-T19'], [...STAFF_INICIO, 'docente:tomar-asistencia'], ['D2', 'D5'], 'código RoleHome.jsx:82-85; DocenteTomarAsistencia.jsx:727-913')
R('microcopy', 'divergente', ['UI-T19'], '*:mesas-de-examen', ['D6', 'P17'], 'código PreceptorMesaExamen.jsx:338,383,392-400')
R('microcopy', 'divergente', ['UI-T28'], [`${ADM_DIR}:constancias`, `${ADM_DIR}:constancias-por-excepcion`, `${ADM_DIR}:simulador-de-cuota`, `${ADM_DIR}:emision-mensual`, 'director:whatsapp', 'director:terminos-del-pago-anual'], ['X31', 'X32', 'X33', 'X34', 'X37', 'X39'], 'captura + código')
R('microcopy', 'divergente', ['UI-T29'], `${ADM_DIR}:aprobaciones`, ['X30'], 'código AuthorizationInboxPage.jsx:112; DirectorAprobaciones.jsx:93')

R('medidas', 'divergente', ['UI-T09'], ['alumno:inicio', 'docente:inicio', 'preceptor:inicio', 'administrativo:gestion-academica', 'alumno:mis-carreras', `${ADM_DIR}:precios`, `${TRES}:crm/resumen`, `${TRES}:crm/presupuesto`, `${ADM_DIR}:emision-mensual`, `${ADM_DIR}:aprobaciones`, 'director:whatsapp', '*:mesas-de-examen'], ['A12', 'D1', 'X9', 'X11', 'X29'], 'captura + código StatCard.jsx:9-15')
R('medidas', 'divergente', ['UI-T18'], [`${TRES}:crm/interesados`, `${TRES}:crm/mis-tareas`, `${TRES}:crm/presupuesto`, `${TRES}:inscripciones/listas-de-espera`, 'director:terminos-del-pago-anual'], ['X18', 'X39'], 'código DataTable.jsx:563 (compact con bg-dialog-bg)')

R('formularios_defectos', 'divergente', ['UI-T20'], [`${ADM_DIR}:plantilla-de-certificados`, 'alumno:mis-certificados'], ['X15', 'T20'], 'inventario: error de consola Framing blob violates frame-src (plantilla); código MyCertificates.jsx:169')
R('formularios_defectos', 'divergente', ['UI-T12'], ['administrativo:feriados', 'alumno:calendario'], ['X8', 'A11'], 'código MonthGrid.jsx, CalendarEventButton.jsx:22')
R('formularios_defectos', 'divergente', ['UI-T17'], 'director:esquemas-evaluacion', ['X6'], 'código EvaluationFields.jsx')
R('formularios_defectos', 'divergente', ['UI-T25'], ['director:ajustes-del-instituto', 'director:bloqueo-por-deuda', `${ADM_DIR}:medios-de-pago`, 'director:whatsapp'], ['X37', 'X38'], 'captura + código')
R('formularios_defectos', 'divergente', ['UI-T33'], 'alumno:pagos', ['A8'], 'tarea T33: lista inscripciones y el diseño lista cuotas')

const SIN_LISTA = [`${ADM_DIR}:simulador-de-cuota`, `${ADM_DIR}:constancias-por-excepcion`, 'director:ajustes-del-instituto', 'director:bloqueo-por-deuda', 'alumno:calendario']
for (const c of ['tabla', 'acciones_fila', 'paginacion']) R(c, 'no_aplica', [], SIN_LISTA, [], 'pantalla de formulario, panel o calendario sin listado (X32, X33, X38, A10)')
R('seleccion_estado', 'no_aplica', [], SIN_LISTA.filter((s) => s !== 'alumno:calendario'), [], 'pantalla de formulario o panel sin listado')

export function construirLineaBase() {
  const celdas = new Map()
  for (const p of todas) {
    celdas.set(p.ref, Object.fromEntries(CRITERIOS.map((c) => [c.id, { estado: 'no_verificado', tareas: [], hallazgos: [], evidencia: [] }])))
  }
  for (const regla of reglas) {
    const refs = [...new Set(regla.specs.flatMap(expandir))]
    for (const r of refs) {
      const celda = celdas.get(r)[regla.criterio]
      if (regla.estado === 'divergente') {
        celda.estado = 'divergente'
        celda.tareas = [...new Set([...celda.tareas, ...regla.tareas])]
      } else if (regla.estado === 'conforme' && celda.estado !== 'divergente') {
        celda.estado = 'conforme'
      } else if (regla.estado === 'no_aplica' && celda.estado === 'no_verificado') {
        celda.estado = 'no_aplica'
      }
      celda.hallazgos = [...new Set([...celda.hallazgos, ...regla.hallazgos])]
      if (regla.evidencia) celda.evidencia = [...new Set([...celda.evidencia, regla.evidencia])]
    }
  }
  return todas.map((p) => ({
    rol: p.role,
    ruta: p.finalPath || 'no verificado',
    slug: p.slug,
    nombre: p.label,
    en_menu: !p.hidden,
    celdas: celdas.get(p.ref)
  }))
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const base = construirLineaBase()
  writeFileSync(join(aqui, 'matriz-base.json'), JSON.stringify({ generado: new Date().toISOString().slice(0, 10), criterios: CRITERIOS, pantallas: base }, null, 1))
  const cont = {}
  for (const p of base) for (const c of CRITERIOS) { const e = p.celdas[c.id].estado; cont[e] = (cont[e] || 0) + 1 }
  console.log(JSON.stringify({ pantallas: base.length, celdas: base.length * CRITERIOS.length, ...cont }))
}
