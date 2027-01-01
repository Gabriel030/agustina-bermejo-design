export const ROL = { id: 'director', nombre: 'Director' };

export const USECASES = [
  {
    id: 'inicio-director', rol: 'director', titulo: 'Inicio del Director',
    descripcion: 'Mesa del Director con trámites por aprobar, bloqueo por deuda, alumnos en riesgo, finanzas y estado de backups; navegación por los seis grupos, búsqueda de persona, notificaciones, Mi perfil y términos.',
    actores: ['Director'],
    rutas: [/^inicio/, 'perfil', 'perfil-aceptado'],
    flujo: 'inicio-director',
    reglas: ['DR3', 'DR15'],
    vecinos: ['aprobaciones-tramites', 'tablero-financiero', 'bloqueo-deuda']
  },
  {
    id: 'tablero-financiero', rol: 'director', titulo: 'Tablero financiero y deudores',
    descripcion: 'Financiero con ocho paneles (cobranza y emisión), listado de deudores, estado de cuenta de un alumno y corridas nocturnas, con los estados vacío, sin módulo y error.',
    actores: ['Director', 'Subdirector', 'Administrativo (mismo tablero)'],
    rutas: [/^financiero/, 'facturacion', 'factura-7', 'factura-7-pago', /^corridas/, 'simulador'],
    flujo: 'tablero-financiero',
    reglas: ['DR1', 'DR13'],
    vecinos: ['bloqueo-deuda', 'emision-borradores', 'notas-credito-reembolsos']
  },
  {
    id: 'reportes-matriz', rol: 'director', titulo: 'Reportes y matriz de estados',
    descripcion: 'Catálogo de reportes (hoy uno) y matriz de estados por materia, con exportación a PDF o planilla, elección de firmantes y los estados de carga, error y sin permiso de exportar.',
    actores: ['Director', 'Subdirector'],
    rutas: [/^reportes/, /^matriz/],
    flujo: 'reportes-matriz',
    reglas: [],
    vecinos: ['titulaciones', 'inicio-director']
  },
  {
    id: 'bloqueo-deuda', rol: 'director', titulo: 'Bloqueo por deuda y habilitaciones',
    descripcion: 'Regla de bloqueo por contexto (anotarse o rendir), tope propio por materia, vista de impacto antes de confirmar, habilitaciones puntuales por alumno y el alumno bloqueado desde su ficha; con facturación en espejo la regla no bloquea.',
    actores: ['Director', 'Administrativo (solicita la habilitación)', 'Alumno bloqueado'],
    rutas: [/^bloqueo/, 'alumno-7', 'alumno-7-infotip', 'aprobaciones-excepciones'],
    flujo: 'bloqueo-deuda',
    reglas: ['DR1', 'DR2', 'DR4'],
    vecinos: ['tablero-financiero', 'aprobaciones-tramites', 'medios-pago']
  },
  {
    id: 'medios-pago', rol: 'director', titulo: 'Medios de pago',
    descripcion: 'Efectivo, transferencia y Mercado Pago (tarjeta) encendidos por capas: plataforma, instituto, medio y avisos; revisión del cambio con motivo, historial y los estados sin plataforma, conflicto y sin permiso.',
    actores: ['Director', 'Plataforma (habilita Mercado Pago)'],
    rutas: [/^medios/],
    flujo: 'medios-pago',
    reglas: ['DR2'],
    vecinos: ['tablero-financiero', 'ajustes-instituto']
  },
  {
    id: 'ajustes-instituto', rol: 'director', titulo: 'Ajustes del instituto y WhatsApp',
    descripcion: 'Los tres valores reales de configuración del instituto con revisión de cambios y motivo, y el canal de WhatsApp con sus plantillas, historial y estados encendido, apagado y error.',
    actores: ['Director', 'Soporte técnico'],
    rutas: [/^ajustes/, /^whatsapp/],
    flujo: 'ajustes-instituto',
    reglas: ['DR2'],
    vecinos: ['medios-pago', 'backups-auditoria']
  },
  {
    id: 'backups-auditoria', rol: 'director', titulo: 'Backups (solo lectura) y auditoría',
    descripcion: 'Estado de los respaldos en solo lectura (detalle, qué se respalda, cómo restaurar) y registro de auditoría con filtros, incluidos los estados sin permiso, vacío, error y carga. No se puede hacer un backup desde la app.',
    actores: ['Director', 'Plataforma (opera los respaldos)'],
    rutas: [/^backups/, /^auditoria/],
    flujo: 'backups-auditoria',
    reglas: ['DR15'],
    vecinos: ['ajustes-instituto', 'importacion-inicial']
  },
  {
    id: 'personal-roles', rol: 'director', titulo: 'Alta y roles de personal',
    descripcion: 'Alta de integrantes con su rol, baja con motivo (bloqueada si tiene comisiones asignadas), restablecer clave, cobertura de preceptoría, invitaciones, comunicaciones masivas y grilla de roles y permisos con confirmación de los sensibles.',
    actores: ['Director', 'Personal', 'Alumnos importados (reciben la invitación)'],
    rutas: [/^personal/, /^preceptores/, /^roles/, /^invitaciones/, /^comunicaciones/],
    flujo: 'personal-roles',
    reglas: ['DR10', 'DR11', 'DR12'],
    vecinos: ['backups-auditoria', 'alumnos-asistencia']
  },
  {
    id: 'crear-carrera', rol: 'director', titulo: 'Crear carrera (wizard de 2 pasos)',
    descripcion: 'Alta de una carrera en dos pasos: datos básicos y contenido académico, con validación por paso y pase a aprobación. La pantalla no existe aún en la UI real: el API ya lo permite.',
    actores: ['Director'],
    rutas: [/^carrera-nueva/],
    flujo: 'crear-carrera',
    reglas: [],
    vecinos: ['crear-materia', 'oferta-planes']
  },
  {
    id: 'crear-materia', rol: 'director', titulo: 'Crear materia (wizard de 4 pasos)',
    descripcion: 'Alta de una materia en cuatro pasos con validación por paso y envío a aprobación; el banco de materias donde luego aparece. La pantalla no existe aún en la UI real: el API ya lo permite.',
    actores: ['Director'],
    rutas: [/^materia-nueva/, 'gestion'],
    flujo: 'crear-materia',
    reglas: [],
    vecinos: ['crear-carrera', 'aprobaciones-tramites', 'oferta-planes']
  },
  {
    id: 'oferta-planes', rol: 'director', titulo: 'Oferta académica: planes, versiones y correlativas',
    descripcion: 'Carreras y cursos, y el detalle de una carrera con ciclos, plan de estudios (materias y correlativas), versiones, años lectivos y cohortes; esquemas de evaluación que pasan por aprobación. La ficha avisa si el precio de un curso o carrera espera su aprobación.',
    actores: ['Director', 'Preceptor (inicia el ciclo)'],
    rutas: [/^oferta/, /^esquemas/],
    flujo: 'oferta-planes',
    reglas: ['DR5', 'DR9', 'AD20'],
    vecinos: ['crear-carrera', 'periodos-feriados', 'aprobaciones-tramites']
  },
  {
    id: 'periodos-feriados', rol: 'director', titulo: 'Períodos, feriados y años lectivos',
    descripcion: 'Períodos lectivos con ventana de inscripción, alta bloqueada si el año no tiene feriados cargados, edición, abrir o cerrar la inscripción, y cronograma de años lectivos.',
    actores: ['Director', 'Administrativo (carga los feriados)'],
    rutas: [/^periodo/, /^anios/],
    flujo: 'periodos-feriados',
    reglas: [],
    vecinos: ['oferta-planes', 'alumnos-asistencia']
  },
  {
    id: 'aprobaciones-tramites', rol: 'director', titulo: 'Aprobaciones: materias, ciclos, reclamos y notas',
    descripcion: 'Bandeja unificada de trámites por tipo (egresos, excepciones, reclamos, evaluación, ciclos, materias, notas, facturación, horarios): aprobar o rechazar con motivo, el solicitante corrige y reenvía; revisión de un ciclo con comisiones.',
    actores: ['Director', 'Solicitante (Administrativo, Preceptor, Docente)'],
    rutas: [/^aprobaciones/, /^ciclo-12/],
    flujo: 'aprobaciones-tramites',
    reglas: ['DR3', 'DR4', 'DR5', 'DR6', 'DR9'],
    vecinos: ['notas-credito-reembolsos', 'oferta-planes', 'bloqueo-deuda']
  },
  {
    id: 'notas-credito-reembolsos', rol: 'director', titulo: 'Notas de crédito, reembolsos y comprobantes',
    descripcion: 'Desde el estado de cuenta de un alumno: registrar un pago, emitir una nota de crédito (pasa por aprobación), reembolsar y cargar un comprobante.',
    actores: ['Director', 'Administrativo', 'Alumno'],
    rutas: [/^nota-credito/, 'reembolso', /^comprobante/, 'factura-7', 'factura-7-pago', 'aprobaciones-facturacion'],
    flujo: 'notas-credito-reembolsos',
    reglas: ['DR3'],
    vecinos: ['tablero-financiero', 'aprobaciones-tramites']
  },
  {
    id: 'precios-descuentos', rol: 'director', titulo: 'Precios, descuentos y recordatorios',
    descripcion: 'Precio vigente por carrera o curso con versiones, catálogo y otorgamiento de descuentos, términos del pago anual con versiones, y reglas de recordatorios de pago con sus mails simulados.',
    actores: ['Director', 'Administrativo (propone)'],
    rutas: [/^precio/, /^descuento/, /^terminos/, /^recordatorios/, 'mails-simulados'],
    flujo: 'precios-descuentos',
    reglas: ['DR2', 'DR13'],
    vecinos: ['emision-borradores', 'aprobaciones-tramites']
  },
  {
    id: 'emision-borradores', rol: 'director', titulo: 'Emisión mensual y borradores',
    descripcion: 'Emisión mensual de cuotas: estado del mes, ítems e historial, borradores para aprobar o descartar de a uno o todos, y error de emisión con reintento.',
    actores: ['Director', 'Administrativo'],
    rutas: [/^emision/],
    flujo: 'emision-borradores',
    reglas: ['DR13'],
    vecinos: ['precios-descuentos', 'tablero-financiero']
  },
  {
    id: 'importacion-inicial', rol: 'director', titulo: 'Importación inicial con deshacer',
    descripcion: 'Importar alumnos y deuda histórica con facturación apagada: validar el lote, importar con palabra de confirmación, ver errores por fila y deshacer una importación.',
    actores: ['Director'],
    rutas: [/^importacion/],
    flujo: 'importacion-inicial',
    reglas: ['DR8'],
    vecinos: ['personal-roles', 'backups-auditoria']
  },
  {
    id: 'crm-contactos', rol: 'director', titulo: 'CRM y contactos',
    descripcion: 'Resumen del embudo, tablero, interesados y su ficha, tareas, presupuesto en solo lectura y el registro de contactos con filtros y sus estados.',
    actores: ['Director', 'Preceptor', 'Interesado'],
    rutas: [/^crm/, /^interesado/, 'tareas', 'presupuesto', /^contactos/],
    flujo: 'crm-contactos',
    reglas: [],
    vecinos: ['alumnos-asistencia', 'inicio-director']
  },
  {
    id: 'alumnos-asistencia', rol: 'director', titulo: 'Alumnos, asistencia, mesas y cierres',
    descripcion: 'Padrón y ficha de alumnos, alumnos en riesgo, solicitudes de asistencia, listas de espera, bajas de curso y reuniones informativas, mesas de examen y cierre de comisión.',
    actores: ['Director', 'Preceptor', 'Docente'],
    rutas: [/^alumnos/, /^alumno-1/, /^riesgo/, /^espera/, /^bajas-curso/, /^reunion/, /^asistencia/, /^mesas?(-|$)/, /^cierre/],
    flujo: 'alumnos-asistencia',
    reglas: ['DR3'],
    vecinos: ['bloqueo-deuda', 'aprobaciones-tramites', 'titulaciones']
  },
  {
    id: 'titulaciones', rol: 'director', titulo: 'Egresos, constancias y firmantes',
    descripcion: 'Egresos por emitir, emitidos y revisión de importados, constancias de alumno regular y por excepción (no decide la propia), plantilla de certificados y firmantes.',
    actores: ['Director', 'Administrativo', 'Egresado'],
    rutas: [/^constancias/, /^egresos/, 'plantilla', /^firmantes/],
    flujo: 'titulaciones',
    reglas: ['DR14'],
    vecinos: ['reportes-matriz', 'aprobaciones-tramites']
  }
];

USECASES.push(
  {"id":"planilla-del-curso","rol":"director","titulo":"Planilla del curso","descripcion":"Ficha de un curso con comisión vigente, solicitudes y lista de espera, datos, temario y publicación. Director: Editar, Revisar cambios, Aplicar cambios, Agregar módulo, Programa, Publicar en catálogo / Retirar del catálogo, Activar / Desactivar, Inscriptos.","actores":["Director"],"rutas":[/^curso-/],"reglas":[],"vecinos":[]},
  {"id":"campanias","rol":"director","titulo":"Campañas del CRM","descripcion":"Difusión de una definición de facturación a interesados. Director: listado por estado, «Nueva campaña» (definición, alcance, vigencia, canales), detalle y «Activar campaña» con confirmación. La campaña finaliza sola al vencer.","actores":["Director"],"rutas":[/^campani/],"reglas":[],"vecinos":[]}
);

export const matchesRoute = (r, s) => (typeof r === 'string' ? r === s.k : r.test(s.k) || r.test(s.h));
