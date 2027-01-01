export const ROL = { id: 'administrativo', nombre: 'Administrativo' };

export const USECASES = [
  {
    id: 'inicio-perfil', rol: 'administrativo', titulo: 'Inicio, navegación y perfil',
    descripcion: 'Mesa de trabajo con los pendientes ordenados por urgencia, navegación por los seis grupos del menú, notificaciones, términos y Mi perfil.',
    actores: ['Administrativo'],
    rutas: ['inicio', 'inicio-mas-tarde', 'inicio-aceptado', 'inicio-menu', 'inicio-menu-cobranza', 'inicio-notif', 'inicio-usuario', 'inicio-ayuda', 'inicio-infotip', 'perfil', 'perfil-aceptado'],
    flujo: 'inicio-perfil',
    reglas: [],
    vecinos: ['solicitudes-inscripciones', 'aprobaciones-credito', 'cuentas-cobranza']
  },
  {
    id: 'padron-alumnos', rol: 'administrativo', titulo: 'Padrón de alumnos',
    descripcion: 'Padrón con activos, prospectos y bajas, alta de alumno, ficha por pestañas (datos, cursada, documentación, cuenta), inscripción manual a materias, baja, y los estados de alumno bloqueado por deuda o libre por inasistencias.',
    actores: ['Administrativo'],
    rutas: ['alumnos', 'alumnos-prospectos', 'alumnos-bajas', 'alumnos-error', 'alumnos-nuevo', 'alumnos-nuevo-error', 'alumno-1', 'alumno-1-cursada', 'alumno-1-docs', 'alumno-1-cuenta', 'alumno-1-inscribir', 'alumno-1-baja', 'alumno-7', 'alumno-12'],
    flujo: 'padron-alumnos',
    reglas: ['AD19'],
    vecinos: ['bloqueo-deuda', 'cuentas-cobranza', 'solicitudes-inscripciones']
  },
  {
    id: 'personal-preceptores', rol: 'administrativo', titulo: 'Personal y preceptores',
    descripcion: 'Alta, ficha y baja del personal, asignación de comisiones a docentes (con conflicto de horario), cobertura de preceptoría por carrera, licencias y reemplazos.',
    actores: ['Administrativo'],
    rutas: ['personal', 'personal-bajas', 'personal-nuevo', 'personal-1', 'personal-asignar', 'personal-baja', 'preceptores', 'preceptores-sin', 'preceptores-asignar', 'preceptores-licencias', 'preceptores-licencia-nueva'],
    flujo: 'personal-preceptores',
    reglas: ['AD17'],
    vecinos: ['oferta-academica', 'cierres-comision']
  },
  {
    id: 'comunicaciones-invitaciones', rol: 'administrativo', titulo: 'Comunicaciones e invitaciones',
    descripcion: 'Envíos masivos con su estado y métricas, y oleadas de invitaciones por mail de activación a los alumnos importados, con pausa y reanudación.',
    actores: ['Administrativo'],
    rutas: ['invitaciones', 'invitaciones-nueva', 'invitacion-1', 'invitacion-4', 'comunicaciones', 'comunicaciones-borrador', 'comunicaciones-nuevo', 'comunicacion-1'],
    flujo: 'comunicaciones-invitaciones',
    reglas: [],
    vecinos: ['ajustes-importacion', 'padron-alumnos']
  },
  {
    id: 'solicitudes-inscripciones', rol: 'administrativo', titulo: 'Solicitudes, listas de espera y alumnos en riesgo',
    descripcion: 'Solicitudes de ingreso (aprobar o rechazar con motivo), listas de espera con oferta de cupo, pedidos de baja de curso, solicitudes de asistencia con adjunto y alumnos que superaron o están cerca del máximo de inasistencias.',
    actores: ['Administrativo'],
    rutas: ['solicitudes-ingreso', 'solicitudes-ingreso-hist', 'solicitudes-ingreso-rechazar', 'solicitudes-ingreso-aprobada', 'listas-espera', 'listas-espera-ofrecida', 'bajas-curso', 'bajas-curso-confirmar', 'solicitudes-asistencia', 'solicitudes-asistencia-resueltas', 'solicitudes-asistencia-rechazar', 'solicitudes-asistencia-adjunto', 'en-riesgo', 'en-riesgo-superaron', 'en-riesgo-vacio'],
    flujo: 'solicitudes-inscripciones',
    reglas: [],
    vecinos: ['padron-alumnos', 'cierres-comision', 'inicio-perfil']
  },
  {
    id: 'crm-presupuesto', rol: 'administrativo', titulo: 'CRM y presupuesto',
    descripcion: 'Resumen y tablero de interesados por etapa, listado y ficha, registro de contactos, marcado como perdido, tareas de seguimiento y presupuesto de captación en solo lectura.',
    actores: ['Administrativo'],
    rutas: ['crm-resumen', 'crm-resumen-tabla', 'crm-tablero', 'crm-tablero-sin-permiso', 'crm-interesados', 'crm-interesados-nuevo', 'interesado-1', 'interesado-1-perdido', 'interesado-1-contacto', 'crm-mis-tareas', 'crm-presupuesto'],
    flujo: 'crm-presupuesto',
    reglas: [],
    vecinos: ['solicitudes-inscripciones', 'padron-alumnos']
  },
  {
    id: 'oferta-academica', rol: 'administrativo', titulo: 'Oferta académica: carreras, materias y ciclos',
    descripcion: 'Banco de materias, carreras, cursos y ciclos; alta de materia, carrera, curso y cohorte; ciclos en borrador que aprueba Dirección y comisiones de cada materia. El precio de un curso o carrera nuevos espera la aprobación del Director y rige desde la fecha elegida.',
    actores: ['Administrativo', 'Dirección (aprueba el ciclo)'],
    rutas: ['gestion-academica', 'gestion-academica-carreras', 'gestion-academica-cursos', 'gestion-academica-ciclos', 'gestion-academica-crear', 'gestion-academica-materia-nueva', 'gestion-academica-materia-error', 'gestion-academica-carrera-nueva', 'gestion-academica-cohorte-nueva', 'materia-1', 'oferta-c1', 'oferta-c1-ciclo', 'oferta-k1'],
    flujo: 'oferta-academica',
    reglas: ['AD16', 'AD17', 'AD20'],
    vecinos: ['periodos-feriados', 'personal-preceptores', 'mesas-examen']
  },
  {
    id: 'mesas-examen', rol: 'administrativo', titulo: 'Mesas de examen',
    descripcion: 'Agendar llamados, reprogramar, asignar tribunal, cancelar y cerrar el acta; el acta recién se cierra desde la fecha del examen.',
    actores: ['Administrativo'],
    rutas: ['mesas', 'mesas-cerradas', 'mesas-canceladas', 'mesas-nueva', 'mesas-error', 'mesa-1', 'mesa-2', 'mesa-2-cerrar', 'mesa-2-tribunal', 'mesa-5'],
    flujo: 'mesas-examen',
    reglas: [],
    vecinos: ['periodos-feriados', 'cierres-comision']
  },
  {
    id: 'cierres-comision', rol: 'administrativo', titulo: 'Cierres de comisión',
    descripcion: 'Revisión de los cierres: aprobar cuando las notas están completas, devolver al docente con motivo, cierres con notas pendientes, cerrados y reabiertos por Dirección.',
    actores: ['Administrativo', 'Docente (confirma)', 'Dirección (reabre)'],
    rutas: ['cierres', 'cierres-aprobar', 'cierre-1', 'cierre-1-devolver', 'cierre-1-aprobar', 'cierre-3', 'cierre-4', 'cierre-7'],
    flujo: 'cierres-comision',
    reglas: ['AD18'],
    vecinos: ['solicitudes-inscripciones', 'mesas-examen']
  },
  {
    id: 'periodos-feriados', rol: 'administrativo', titulo: 'Períodos y feriados',
    descripcion: 'Períodos del año lectivo y calendario de feriados: el período solo se crea si el año tiene los feriados cargados, y una alerta avisa cuando faltan los del año siguiente.',
    actores: ['Administrativo'],
    rutas: ['periodos', 'periodos-nuevo', 'periodo-1', 'periodo-5', 'feriados', 'feriados-2027', 'feriados-nuevo', 'feriados-dia'],
    flujo: 'periodos-feriados',
    reglas: ['AD14', 'AD15'],
    vecinos: ['oferta-academica', 'mesas-examen']
  },
  {
    id: 'cuentas-cobranza', rol: 'administrativo', titulo: 'Cuentas de alumnos y cobranza',
    descripcion: 'Estado de cuenta, comprobantes y alumnos para contactar; cuenta del alumno con pago en efectivo, recordatorio y comprobante; indicadores de cobranza y emisión.',
    actores: ['Administrativo'],
    rutas: ['facturacion', 'facturacion-comprobantes', 'facturacion-contactar', 'facturacion-carga', 'facturacion-error', 'cuenta-1', 'cuenta-7', 'cuenta-7-pago', 'cuenta-7-pago-error', 'cuenta-7-comprobante', 'cuenta-7-recordatorio', 'financiero', 'financiero-emision'],
    flujo: 'cuentas-cobranza',
    reglas: ['AD6', 'AD7'],
    vecinos: ['bloqueo-deuda', 'emision-corridas', 'aprobaciones-credito']
  },
  {
    id: 'emision-corridas', rol: 'administrativo', titulo: 'Emisión mensual y corridas',
    descripcion: 'Emisión mensual con simulación, corrida en curso y corrida con fallidos con reintento manual o automático; corridas nocturnas y su detalle; simulador de cuota.',
    actores: ['Administrativo', 'Sistema (corrida nocturna)'],
    rutas: ['emision-mensual', 'emision-mensual-simular', 'emision-mensual-en-curso', 'emision-mensual-fallida', 'corridas', 'corridas-errores', 'corridas-carga', 'corrida-30', 'corrida-31', 'corrida-29', 'corrida-29-reintento', 'simulador'],
    flujo: 'emision-corridas',
    reglas: ['AD1', 'AD2', 'AD3', 'AD4', 'AD5'],
    vecinos: ['cuentas-cobranza', 'bloqueo-deuda']
  },
  {
    id: 'bloqueo-deuda', rol: 'administrativo', titulo: 'Bloqueo por deuda y habilitaciones',
    descripcion: 'Regla vigente de bloqueo y alumnos bloqueados hoy; el Administrativo pide el cambio de la regla y solicita habilitaciones, que aprueba el Director; solo el Director o el Subdirector revocan lo que otorgaron.',
    actores: ['Administrativo', 'Director y Subdirector (aprueban y revocan)'],
    rutas: ['bloqueo-deuda', 'bloqueo-deuda-pedir', 'bloqueo-deuda-revisar', 'alumno-7', 'cuenta-7'],
    flujo: 'bloqueo-deuda',
    reglas: ['AD10', 'AD11', 'AD13'],
    vecinos: ['cuentas-cobranza', 'aprobaciones-credito', 'padron-alumnos']
  },
  {
    id: 'precios-descuentos-avisos', rol: 'administrativo', titulo: 'Precios, descuentos, avisos y medios de pago',
    descripcion: 'Consulta de precios, descuentos, recordatorios y medios de pago, y propuesta de cambio en dos pasos (Editar y Revisar cambios con Hoy / Nuevo / Diferencia) que aprueba Dirección.',
    actores: ['Administrativo', 'Dirección (aprueba)'],
    rutas: ['precios', 'precio-1', 'precio-5', 'precio-1-pedir', 'precio-1-revisar', 'descuentos', 'descuentos-otorgados', 'descuento-1', 'descuento-1-pedir', 'recordatorios', 'recordatorios-historial', 'recordatorios-pedir', 'medios-de-pago'],
    flujo: 'precios-descuentos-avisos',
    reglas: ['AD13'],
    vecinos: ['aprobaciones-credito', 'bloqueo-deuda']
  },
  {
    id: 'aprobaciones-credito', rol: 'administrativo', titulo: 'Aprobaciones, notas de crédito y reembolsos',
    descripcion: 'Seguimiento de lo pedido a Dirección: abiertos y resueltos, pedido devuelto con corrección y reenvío, retiro del pedido; notas de crédito y reembolsos que el Administrativo solo solicita.',
    actores: ['Administrativo', 'Director (decide)'],
    rutas: ['aprobaciones', 'aprobaciones-resueltos', 'aprobaciones-vacio', 'pedido-1', 'pedido-1-retirar', 'pedido-2', 'pedido-3', 'pedido-3-reenviar'],
    flujo: 'aprobaciones-credito',
    reglas: ['AD8', 'AD9', 'AD13'],
    vecinos: ['precios-descuentos-avisos', 'bloqueo-deuda', 'constancias-firmantes']
  },
  {
    id: 'egresos', rol: 'administrativo', titulo: 'Egresos: verificar y emitir certificados',
    descripcion: 'Egresados que piden su certificado: verificación de requisitos (plan, documentación, deuda, práctica), devolución al alumno y emisión de certificados por lote.',
    actores: ['Administrativo', 'Alumno (completa requisitos)'],
    rutas: ['egresos-por-verificar', 'egresos-por-verificar-hist', 'verificacion-1', 'verificacion-2', 'verificacion-2-devolver', 'verificacion-3', 'egresos', 'egresos-seleccion', 'egresos-emitir', 'egresos-emitidos', 'egresos-vacio'],
    flujo: 'egresos',
    reglas: [],
    vecinos: ['constancias-firmantes', 'cuentas-cobranza']
  },
  {
    id: 'constancias-firmantes', rol: 'administrativo', titulo: 'Constancias, plantillas y firmantes',
    descripcion: 'Constancias de alumno regular (pedidas, emitidas, por excepción), emisión por excepción con motivo y vigencia para alumnos con deuda, plantillas y firmantes en solo lectura.',
    actores: ['Administrativo', 'Director (plantillas y firmantes)'],
    rutas: ['constancias', 'constancias-emitidas', 'constancias-excepciones', 'constancias-emitida', 'constancias-excepcion', 'plantilla-certificados', 'plantilla-historial', 'firmantes', 'firmante-1'],
    flujo: 'constancias-firmantes',
    reglas: ['AD12'],
    vecinos: ['egresos', 'aprobaciones-credito']
  },
  {
    id: 'ajustes-importacion', rol: 'administrativo', titulo: 'Ajustes del instituto, importación inicial y permisos',
    descripcion: 'Qué no puede hacer el Administrativo: los ajustes del instituto los administra Dirección y se piden desde Aprobaciones; importación inicial con deshacer y roles y permisos, sin pantalla en el prototipo.',
    actores: ['Administrativo', 'Director'],
    rutas: ['ajustes-instituto'],
    flujo: 'ajustes-importacion',
    reglas: [],
    vecinos: ['aprobaciones-credito', 'comunicaciones-invitaciones']
  }
];

USECASES.push(
  {"id":"planilla-del-curso","rol":"administrativo","titulo":"Planilla del curso","descripcion":"Ficha de un curso con comisión vigente, solicitudes y lista de espera, datos, temario y publicación. Administrativo: Editar, Revisar cambios, Aplicar cambios, Agregar módulo, Programa, Publicar en catálogo / Retirar del catálogo, Activar / Desactivar, Inscriptos.","actores":["Administrativo"],"rutas":[/^curso-/],"reglas":[],"vecinos":[]},
  {"id":"campanias","rol":"administrativo","titulo":"Campañas del CRM","descripcion":"Difusión de una definición de facturación a interesados. Administrativo: listado y detalle en solo lectura, sin «Nueva campaña» ni «Activar campaña».","actores":["Administrativo"],"rutas":[/^campani/],"reglas":[],"vecinos":[]}
);

export const matchesRoute = (r, s) => (typeof r === 'string' ? r === s.k : r.test(s.k) || r.test(s.h));
