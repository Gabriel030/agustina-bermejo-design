const P = (id, col, row, label, note, miss, o = {}) => ({ id, type: 'pending', tipo: o.tipo || 'state', col, row, label, note, miss, routes: o.routes || [] });
const D = (id, col, row, q, pend, o = {}) => ({ id, type: 'decision', tipo: o.tipo || 'state', col, row, q, pend, pendBy: o.pendBy || [] });
const SC = (id, col, row, ref, label) => ({ id, type: 'screen', col, row, ref, label });
const E = (id, col, row, label) => ({ id, type: 'end', col, row, label });
const R = (id, col, row, label) => ({ id, type: 'ref', col, row, label });
const X = (from, to, label, o = {}) => ({ from, to, label, ...o });

const LEG = 'Rombos azules = decisiones; ámbar punteado = estado no dibujado en el prototipo; violeta punteado = regla a confirmar con el dueño; naranja punteado = bucle.';

export const FLOWS = [
  {
    id: 'inicio-perfil', title: 'Inicio, navegación y perfil',
    intro: `Qué hace el Subdirector al entrar: ataca los pendientes por urgencia (las notas por publicar cuentan como pendiente), usa las notificaciones y resuelve el aviso de términos. ${LEG}`,
    nodes: [
      SC('inicio', 0, 2, 'inicio', 'Inicio con pendientes por urgencia'),
      D('urg', 1, 2, '¿Qué atiende primero?'),
      R('notas', 2, 0, 'Notas por publicar: bandeja de autorización'),
      R('asis', 2, 1, 'Solicitudes de asistencia, egresos o cuotas vencidas'),
      SC('notif', 2, 2, 'inicio-notif', 'Campanita: pedido devuelto y términos'),
      R('apro', 3, 2, 'Aprobaciones: corrige y reenvía el pedido devuelto'),
      P('acceso', 3, 0, 'La bandeja de notas no tiene acceso propio para el Subdirector en el código', 'regla a confirmar', { route: '#aprobaciones-notas', state: 'El permiso existe (authorize_grade_publication) pero ni el menú ni las tarjetas de inicio lo enlazan; el prototipo lo cuelga de Aprobaciones e Inicio' }, { tipo: 'rule' }),
      SC('menu', 0, 4, 'inicio-menu-facturacion', 'Menú de grupo (Facturación)'),
      SC('usr', 0, 5, 'inicio-usuario', 'Menú de usuario'),
      SC('perfil', 1, 5, 'perfil', 'Mi perfil · términos pendientes'),
      SC('perfilok', 2, 5, 'perfil-aceptado', 'Mi perfil · aceptados'),
      D('terms', 1, 4, '¿Qué hace con el aviso de términos?'),
      SC('acepta', 2, 4, 'inicio-aceptado', 'Aceptó: el aviso desaparece'),
      SC('tarde', 3, 4, 'inicio-mas-tarde', 'Más tarde: aviso oculto'),
      E('fin', 4, 4, 'Al volver a entrar el aviso reaparece')
    ],
    edges: [
      X('inicio', 'urg', ''), X('urg', 'notas', 'notas por publicar', { s: ['t', 'l'] }), X('urg', 'asis', 'bloqueantes', { s: ['t', 'l'] }), X('urg', 'notif', 'campanita'),
      X('notif', 'apro', 'pedido devuelto'), X('notas', 'acceso', 'regla'),
      X('inicio', 'menu', 'abre un grupo', { s: ['b', 't'] }), X('menu', 'usr', ''), X('usr', 'perfil', 'Mi perfil'), X('perfil', 'perfilok', 'Aceptar términos'),
      X('inicio', 'terms', 'aviso de términos', { s: ['b', 'l'] }), X('terms', 'acepta', 'Aceptar'), X('terms', 'tarde', 'Más tarde', { s: ['b', 'b'] }), X('tarde', 'fin', ''),
      X('fin', 'inicio', '↺ vuelve a elegir', { s: ['b', 'b'], loop: true, dy: 120 })
    ]
  },
  {
    id: 'padron-alumnos', title: 'Padrón de alumnos',
    intro: `Del padrón a la ficha: alta con validación de campos, estados del alumno (regular, bloqueado por deuda, libre por inasistencias), inscripción manual y baja. ${LEG}`,
    nodes: [
      SC('pad', 0, 2, 'alumnos', 'Padrón · activos'),
      SC('err', 0, 0, 'alumnos-error', 'El padrón no cargó'),
      SC('nuevo', 1, 3, 'alumnos-nuevo', 'Diálogo Nuevo alumno'),
      D('val', 2, 3, '¿Los datos son válidos?'),
      SC('verr', 2, 4, 'alumnos-nuevo-error', 'Errores de campo bajo cada dato'),
      SC('ficha', 2, 2, 'alumno-1', 'Ficha del alumno'),
      D('est', 3, 2, '¿En qué situación está el alumno?'),
      SC('bloq', 4, 1, 'alumno-7', 'Bloqueado por deuda'),
      SC('libre', 4, 2, 'alumno-12', 'Libre por inasistencias'),
      SC('insc', 4, 3, 'alumno-1-inscribir', 'Inscripción manual a materias'),
      SC('baja', 3, 4, 'alumno-1-baja', 'Dar de baja con motivo'),
      SC('bajas', 4, 4, 'alumnos-bajas', 'Padrón · bajas')
    ],
    edges: [
      X('pad', 'err', 'falla la carga', { s: ['t', 'b'] }), X('err', 'pad', '↺ Reintentar', { s: ['b', 't'], loop: true, dy: 60 }),
      X('pad', 'nuevo', 'Nuevo alumno', { s: ['b', 'l'] }), X('nuevo', 'val', 'Enviar'), X('val', 'verr', 'no', { s: ['b', 't'] }), X('verr', 'nuevo', '↺ corrige', { s: ['b', 'b'], loop: true, dy: 70 }),
      X('val', 'ficha', 'sí: se crea', { s: ['t', 'b'] }), X('pad', 'ficha', 'abre la ficha'), X('ficha', 'est', ''),
      X('est', 'bloq', 'cuotas vencidas', { s: ['t', 'l'] }), X('est', 'libre', 'pasó el máximo de faltas'), X('est', 'insc', 'regular', { s: ['b', 'l'] }),
      X('ficha', 'baja', 'Dar de baja', { s: ['b', 'l'] }), X('baja', 'bajas', 'confirma')
    ]
  },
  {
    id: 'personal-comunicaciones', title: 'Personal, invitaciones y comunicaciones',
    intro: `El Subdirector da de alta personal docente y preceptor, asigna comisiones (si se solapan en horario avisa) y arma oleadas de invitaciones y envíos masivos. El alta de administrativos y subdirectores es solo del Director. ${LEG}`,
    nodes: [
      SC('per', 0, 2, 'personal', 'Personal · activos'),
      SC('nuevo', 1, 0, 'personal-nuevo', 'Diálogo Nuevo personal'),
      P('rol', 2, 0, 'Roles que puede dar de alta: Docente y Preceptor, no Administrativo ni Subdirector', 'regla a confirmar', { route: '#personal', state: 'El código limita el alta por rol (StaffRoleAssignmentPolicy); el prototipo ofrece solo Docente y Preceptor' }, { tipo: 'rule' }),
      SC('ficha', 1, 2, 'personal-1', 'Ficha del docente'),
      D('asig', 2, 2, '¿Se solapa con otra comisión?'),
      SC('asigd', 3, 2, 'personal-asignar', 'Asignar comisión'),
      SC('baja', 1, 4, 'personal-baja', 'Dar de baja'),
      SC('bajas', 2, 4, 'personal-bajas', 'Personal · bajas'),
      SC('inv', 0, 5, 'invitaciones', 'Invitaciones · oleadas'),
      SC('invn', 1, 5, 'invitaciones-nueva', 'Nueva oleada'),
      SC('invp', 2, 5, 'invitacion-4', 'Oleada pausada: reanudar'),
      SC('com', 0, 7, 'comunicaciones', 'Comunicaciones · envíos'),
      SC('comn', 1, 7, 'comunicaciones-nuevo', 'Nuevo envío'),
      SC('comb', 2, 7, 'comunicaciones-borrador', 'Borradores'),
      SC('comd', 3, 7, 'comunicacion-1', 'Envío completado')
    ],
    edges: [
      X('per', 'nuevo', 'Nuevo personal', { s: ['t', 'l'] }), X('nuevo', 'rol', ''), X('per', 'ficha', 'abre la ficha'), X('ficha', 'asig', 'Asignar comisión'),
      X('asig', 'asigd', 'sí: avisa del conflicto'), X('asigd', 'ficha', '↺ ajusta y reintenta', { s: ['b', 'b'], loop: true, dy: 90 }),
      X('ficha', 'baja', 'Dar de baja', { s: ['b', 'l'] }), X('baja', 'bajas', 'confirma'),
      X('per', 'inv', 'Invitaciones', { s: ['b', 't'] }), X('inv', 'invn', 'Nueva oleada'), X('invn', 'invp', 'se pausa'), X('invp', 'inv', '↺ reanudar', { s: ['b', 'b'], loop: true, dy: 80 }),
      X('inv', 'com', 'Comunicaciones', { s: ['b', 't'] }), X('com', 'comn', 'Nuevo envío'), X('comn', 'comb', 'guarda borrador'), X('comb', 'comd', 'envía'), X('comb', 'com', '↺ edita', { s: ['b', 'b'], loop: true, dy: 80 })
    ]
  },
  {
    id: 'solicitudes-inscripciones', title: 'Solicitudes, listas de espera y alumnos en riesgo',
    intro: `Cola de trabajo del rol: aprobar o rechazar ingresos, ofrecer cupo a la lista de espera, resolver justificaciones y correcciones de asistencia y mirar a los alumnos en riesgo. ${LEG}`,
    nodes: [
      SC('ing', 0, 1, 'solicitudes-ingreso', 'Solicitudes de ingreso · pendientes'),
      D('dec', 1, 1, '¿Qué resuelve?'),
      SC('ok', 2, 0, 'solicitudes-ingreso-aprobada', 'Aprobada: pasa al historial'),
      SC('no', 2, 1, 'solicitudes-ingreso-rechazar', 'Rechazar con motivo'),
      SC('hist', 3, 1, 'solicitudes-ingreso-hist', 'Historial'),
      SC('esp', 0, 3, 'listas-espera', 'Listas de espera'),
      SC('ofr', 1, 3, 'listas-espera-ofrecida', 'Cupo ofrecido: aviso al alumno'),
      SC('asi', 0, 5, 'solicitudes-asistencia', 'Solicitudes de asistencia'),
      D('tipo', 1, 5, '¿Aprobar o rechazar?'),
      SC('arec', 2, 5, 'solicitudes-asistencia-rechazar', 'Rechazar con motivo'),
      SC('ares', 3, 5, 'solicitudes-asistencia-resueltas', 'Resueltas'),
      SC('adj', 2, 6, 'solicitudes-asistencia-adjunto', 'Ver adjunto'),
      SC('rie', 0, 7, 'en-riesgo', 'Alumnos en riesgo'),
      SC('rsup', 1, 7, 'en-riesgo-superaron', 'Superaron el máximo'),
      SC('rvac', 2, 7, 'en-riesgo-vacio', 'Sin alumnos en riesgo')
    ],
    edges: [
      X('ing', 'dec', ''), X('dec', 'ok', 'Aprobar', { s: ['t', 'l'] }), X('dec', 'no', 'Rechazar'), X('no', 'hist', 'confirma'), X('ok', 'hist', '', { s: ['r', 't'] }),
      X('hist', 'ing', '↺ siguiente solicitud', { s: ['b', 'b'], loop: true, dy: 80 }),
      X('esp', 'ofr', 'Ofrecer cupo'), X('ofr', 'esp', '↺ siguiente alumno', { s: ['b', 'b'], loop: true, dy: 70 }),
      X('asi', 'tipo', ''), X('tipo', 'arec', 'Rechazar'), X('arec', 'ares', 'confirma'), X('tipo', 'ares', 'Aprobar: corrige asistencia', { s: ['t', 't'] }), X('tipo', 'adj', 'revisa el adjunto', { s: ['b', 'l'] }),
      X('ares', 'asi', '↺ siguiente pedido', { s: ['b', 'b'], loop: true, dy: 110 }),
      X('rie', 'rsup', 'Superaron'), X('rsup', 'rvac', 'si no hay ninguno')
    ]
  },
  {
    id: 'crm-contactos', title: 'CRM, presupuesto y contactos',
    intro: `Del embudo al interesado y al registro de contactos. Cada interesado se contacta, se le asigna seguimiento o se marca como perdido. ${LEG}`,
    nodes: [
      SC('res', 0, 1, 'crm-resumen', 'Resumen del embudo'),
      SC('tab', 1, 0, 'crm-resumen-tabla', 'Gráfico como tabla'),
      SC('tbl', 1, 1, 'crm-tablero', 'Tablero por etapas'),
      SC('tbs', 1, 2, 'crm-tablero-sin-permiso', 'Tablero sin permiso'),
      SC('int', 2, 1, 'crm-interesados', 'Interesados'),
      SC('nuevo', 3, 0, 'crm-interesados-nuevo', 'Nuevo interesado'),
      SC('fic', 3, 1, 'interesado-1', 'Ficha del interesado'),
      D('seg', 4, 1, '¿Cómo sigue el interesado?'),
      SC('con', 5, 0, 'interesado-1-contacto', 'Registrar contacto'),
      SC('per', 5, 2, 'interesado-1-perdido', 'Marcar como perdido'),
      SC('tar', 2, 3, 'crm-mis-tareas', 'Mis tareas'),
      SC('pre', 3, 3, 'crm-presupuesto', 'Presupuesto de captación'),
      SC('cc', 4, 4, 'crm-contactos', 'Contactos'),
      D('cest', 5, 4, '¿Qué estado tiene la lista?'),
      SC('cvac', 6, 3, 'crm-contactos-vacio', 'Sin contactos'),
      SC('cerr', 6, 4, 'crm-contactos-error', 'No cargaron'),
      SC('ccar', 6, 5, 'crm-contactos-carga', 'Cargando')
    ],
    edges: [
      X('res', 'tab', 'Ver como tabla', { s: ['t', 'l'] }), X('res', 'tbl', 'Tablero'), X('tbl', 'tbs', 'sin permiso', { s: ['b', 'l'] }), X('tbl', 'int', 'Interesados'),
      X('int', 'nuevo', 'Nuevo interesado', { s: ['t', 'l'] }), X('nuevo', 'int', '↺ se agrega', { s: ['t', 't'], loop: true, dy: 60 }), X('int', 'fic', 'abre la ficha'), X('fic', 'seg', ''),
      X('seg', 'con', 'Registrar contacto', { s: ['t', 'l'] }), X('con', 'fic', '↺ vuelve a la ficha', { s: ['t', 't'], loop: true, dy: 60 }), X('seg', 'per', 'Perdido', { s: ['b', 'l'] }),
      X('res', 'tar', 'Tareas', { s: ['b', 'l'] }), X('tar', 'pre', 'Presupuesto'), X('pre', 'cc', 'Contactos', { s: ['r', 'l'] }), X('cc', 'cest', ''),
      X('cest', 'cvac', 'vacía', { s: ['t', 'l'] }), X('cest', 'cerr', 'error'), X('cest', 'ccar', 'cargando', { s: ['b', 'l'] }), X('cerr', 'cc', '↺ Reintentar', { s: ['b', 'b'], loop: true, dy: 80 })
    ]
  },
  {
    id: 'oferta-mesas', title: 'Oferta académica (consulta) y mesas de examen',
    intro: `La oferta (materias, carreras, cursos, ciclos) se consulta pero no se edita: la edita Dirección. Las mesas de examen se agendan y el acta se cierra cuando llega la fecha. ${LEG}`,
    nodes: [
      SC('ga', 0, 1, 'gestion-academica', 'Banco de materias'),
      SC('car', 1, 0, 'gestion-academica-carreras', 'Carreras'),
      SC('cur', 1, 1, 'gestion-academica-cursos', 'Cursos'),
      SC('cic', 1, 2, 'gestion-academica-ciclos', 'Ciclos de la oferta'),
      SC('mat', 2, 1, 'materia-1', 'Detalle de la materia'),
      SC('ofc', 2, 0, 'oferta-c1', 'Carrera: ciclos y plan'),
      P('ofr', 3, 0, 'Oferta académica en solo consulta para el Subdirector', 'regla a confirmar', { route: '#gestion-academica', state: 'Se quitaron Crear, Nueva materia e Iniciar alta de ciclo; en el código el menú es el del Administrativo' }, { tipo: 'rule' }),
      SC('mes', 0, 4, 'mesas', 'Mesas · agendadas'),
      SC('nue', 1, 3, 'mesas-nueva', 'Nuevo llamado'),
      SC('m1', 1, 4, 'mesa-1', 'Acta no disponible hasta la fecha'),
      D('fec', 2, 4, '¿Llegó la fecha del examen?'),
      SC('m2', 3, 4, 'mesa-2', 'Lista para cerrar acta'),
      SC('cer', 4, 4, 'mesa-2-cerrar', 'Cerrar acta con resultados'),
      SC('tri', 3, 5, 'mesa-2-tribunal', 'Cambiar tribunal'),
      SC('mer', 0, 6, 'mesas-error', 'Error de carga'),
      SC('mce', 1, 6, 'mesas-cerradas', 'Cerradas')
    ],
    edges: [
      X('ga', 'car', 'Carreras', { s: ['t', 'l'] }), X('ga', 'cur', 'Cursos'), X('ga', 'cic', 'Ciclos', { s: ['b', 'l'] }), X('ga', 'mat', 'abre una materia', { s: ['b', 'b'] }), X('car', 'ofc', 'abre una carrera', { s: ['r', 'l'] }), X('ofc', 'ofr', 'regla'),
      X('mes', 'nue', 'Nuevo llamado', { s: ['t', 'l'] }), X('nue', 'mes', '↺ se agenda', { s: ['t', 't'], loop: true, dy: 60 }), X('mes', 'm1', 'abre la mesa'), X('m1', 'fec', ''),
      X('fec', 'm2', 'sí'), X('fec', 'mes', 'no: espera', { s: ['b', 'b'], loop: true, dy: 100 }), X('m2', 'cer', 'Cerrar acta'), X('m2', 'tri', 'Cambiar tribunal', { s: ['b', 't'] }), X('tri', 'm2', '↺ vuelve', { s: ['r', 'r'], loop: true, dy: 50 }),
      X('mes', 'mer', 'falla la carga', { s: ['b', 't'] }), X('mer', 'mes', '↺ Reintentar', { s: ['b', 'b'], loop: true, dy: 60 }), X('cer', 'mce', 'queda cerrada', { s: ['b', 'r'] })
    ]
  },
  {
    id: 'cierres-periodos', title: 'Cierres de comisión, períodos y feriados',
    intro: `El cierre de comisión se aprueba solo con todas las notas cargadas; si falta una se devuelve al docente. Un período nuevo exige los feriados del año cargados. ${LEG}`,
    nodes: [
      SC('lis', 0, 1, 'cierres', 'Cierres · todos'),
      SC('apr', 1, 0, 'cierres-aprobar', 'Para aprobar'),
      SC('c1', 1, 1, 'cierre-1', 'Notas completas'),
      D('com', 2, 1, '¿Están todas las notas?'),
      SC('ok', 3, 0, 'cierre-1-aprobar', 'Aprobar cierre'),
      SC('dev', 3, 1, 'cierre-1-devolver', 'Devolver al docente con motivo'),
      SC('c3', 2, 2, 'cierre-3', 'Faltan notas: no se aprueba'),
      SC('c4', 3, 2, 'cierre-4', 'Cerrada: solo Dirección reabre'),
      SC('per', 0, 4, 'periodos', 'Períodos'),
      SC('pn', 1, 4, 'periodos-nuevo', 'Nuevo período'),
      D('fer', 2, 4, '¿Hay feriados del año cargados?', 'regla AD14', { tipo: 'rule', pendBy: ['pbl'] }),
      P('pbl', 3, 4, 'Bloqueo: HOLIDAYS_NOT_LOADED_FOR_YEAR', 'regla AD14', { route: '#periodos', state: 'Mensaje del bloqueo al crear un período sin feriados' }, { tipo: 'rule' }),
      SC('fe', 2, 5, 'feriados', 'Feriados del año'),
      SC('f27', 3, 5, 'feriados-2027', 'Faltan los de 2027: alerta'),
      SC('fn', 4, 5, 'feriados-nuevo', 'Agregar feriado')
    ],
    edges: [
      X('lis', 'apr', 'Para aprobar', { s: ['t', 'l'] }), X('lis', 'c1', 'abre el cierre'), X('c1', 'com', ''), X('com', 'ok', 'sí', { s: ['t', 'l'] }), X('com', 'dev', 'devuelve'), X('com', 'c3', 'no', { s: ['b', 'l'] }),
      X('dev', 'lis', '↺ vuelve a la lista', { s: ['b', 'b'], loop: true, dy: 90 }), X('ok', 'c4', 'queda cerrada', { s: ['r', 'r'] }),
      X('per', 'pn', 'Nuevo período'), X('pn', 'fer', ''), X('fer', 'pbl', 'no', { s: ['r', 'l'] }), X('fer', 'fe', 'sí: se crea', { s: ['b', 'l'] }), X('pbl', 'f27', 'carga los feriados', { s: ['b', 't'] }),
      X('f27', 'fn', 'Agregar feriado'), X('fn', 'pn', '↺ reintenta el período', { s: ['b', 'b'], loop: true, dy: 110 })
    ]
  },
  {
    id: 'reportes', title: 'Reportes y matriz de estados',
    intro: `Catálogo de reportes y la matriz de estados por materia con exportación. Puede ver un reporte sin poder exportarlo. ${LEG}`,
    nodes: [
      SC('cat', 0, 2, 'reportes', 'Catálogo de reportes'),
      D('est', 1, 2, '¿Cómo cargó el catálogo?'),
      SC('car', 2, 0, 'reportes-carga', 'Cargando'),
      SC('err', 2, 1, 'reportes-error', 'No cargó'),
      SC('sp', 2, 3, 'reportes-sin-permiso', 'Sin permiso'),
      SC('mx', 2, 2, 'reportes-matriz', 'Matriz de estados por materia'),
      D('exp', 3, 2, '¿Tiene permiso de exportación?', 'regla a confirmar', { tipo: 'rule', pendBy: ['pe'] }),
      SC('mxe', 4, 1, 'reportes-matriz-exportar', 'Elegir formato'),
      SC('mxx', 5, 1, 'reportes-matriz-exportada', 'Exportación generada'),
      SC('mxs', 4, 3, 'reportes-matriz-sin-exportacion', 'Ve el reporte, no exporta'),
      SC('mxr', 4, 4, 'reportes-matriz-error', 'El reporte no cargó'),
      P('pe', 5, 3, 'Qué reportes ve y exporta el Subdirector', 'regla a confirmar', { route: '#reportes', state: 'Se dibujó el catálogo y la matriz; falta confirmar el alcance de reportes del rol' }, { tipo: 'rule' })
    ],
    edges: [
      X('cat', 'est', ''), X('est', 'car', 'cargando', { s: ['t', 'l'] }), X('est', 'err', 'error', { s: ['t', 'l'] }), X('est', 'sp', 'sin permiso', { s: ['b', 'l'] }), X('est', 'mx', 'ok'),
      X('err', 'cat', '↺ Reintentar', { s: ['t', 't'], loop: true, dy: 70 }), X('mx', 'exp', ''), X('exp', 'mxe', 'sí', { s: ['t', 'l'] }), X('mxe', 'mxx', 'Exportar'), X('mxx', 'mx', '↺ otra exportación', { s: ['t', 't'], loop: true, dy: 100 }),
      X('exp', 'mxs', 'no', { s: ['b', 'l'] }), X('mx', 'mxr', 'falla', { s: ['b', 'l'] }), X('mxs', 'pe', 'regla')
    ]
  },
  {
    id: 'cuentas-cobranza', title: 'Cuentas de alumnos y cobranza',
    intro: `Del estado de cuenta a la acción de cobranza: registrar un pago en efectivo, mandar recordatorio o ir a las operaciones de plata. ${LEG}`,
    nodes: [
      SC('fac', 0, 2, 'facturacion', 'Estado de cuenta de alumnos'),
      SC('car', 0, 0, 'facturacion-carga', 'Cargando'),
      SC('err', 0, 1, 'facturacion-error', 'Error de conexión'),
      SC('cob', 1, 3, 'facturacion-contactar', 'Para contactar'),
      SC('c1', 1, 2, 'cuenta-1', 'Cuenta al día'),
      D('est', 2, 2, '¿Tiene cuotas vencidas?'),
      SC('c7', 3, 1, 'cuenta-7', 'Cuenta con deuda'),
      SC('pago', 4, 0, 'cuenta-7-pago', 'Registrar pago'),
      SC('perr', 4, 1, 'cuenta-7-pago-error', 'Pago con errores'),
      SC('rec', 4, 2, 'cuenta-7-recordatorio', 'Recordatorio enviado'),
      SC('mas', 3, 3, 'cuenta-7-mas', 'Más acciones'),
      R('pd', 4, 3, 'Notas de crédito, reembolsos, comprobantes y descuentos'),
      SC('fin', 1, 5, 'financiero', 'Financiero · cobranza'),
      SC('sim', 2, 5, 'simulador', 'Simulador de cuota')
    ],
    edges: [
      X('fac', 'car', 'carga', { s: ['t', 'b'] }), X('fac', 'err', 'falla', { s: ['t', 'b'] }), X('err', 'fac', '↺ Reintentar', { s: ['r', 'r'], loop: true, dy: 40 }),
      X('fac', 'cob', 'Para contactar', { s: ['b', 'l'] }), X('fac', 'c1', 'abre una cuenta'), X('c1', 'est', ''), X('est', 'c7', 'sí', { s: ['t', 'l'] }),
      X('c7', 'pago', 'Registrar pago', { s: ['t', 'l'] }), X('pago', 'perr', 'envío vacío'), X('perr', 'pago', '↺ corrige', { s: ['r', 'r'], loop: true, dy: 40 }), X('c7', 'rec', 'Enviar recordatorio', { s: ['r', 'l'] }),
      X('est', 'mas', 'no: otras acciones', { s: ['b', 'l'] }), X('mas', 'pd', ''), X('fac', 'fin', 'Financiero', { s: ['b', 't'] }), X('fin', 'sim', 'Simulador')
    ]
  },
  {
    id: 'plata-directa', title: 'Notas de crédito, reembolsos, comprobantes y descuentos',
    intro: `Diferencia clave con el Administrativo: el Subdirector aplica en el acto, como el Director, sin pasar por Aprobaciones. El reembolso exige no tener deuda vencida y sale por el medio original del pago (AD9). ${LEG}`,
    nodes: [
      SC('c14', 0, 2, 'cuenta-14', 'Cuenta con saldo a favor'),
      SC('mas', 0, 4, 'cuenta-7-mas', 'Más acciones'),
      SC('nc', 1, 0, 'nota-de-credito', 'Nota de crédito'),
      SC('ncr', 2, 0, 'nota-de-credito-error', 'Errores de campo'),
      P('apl', 3, 0, 'Se emite y aplica en el acto, sin aprobación del Director', 'regla a confirmar', { route: '#nota-de-credito-<id>', state: 'El código permite aplicar directo al Subdirector (BillingActorResolver); falta confirmar que no requiere permiso extra' }, { tipo: 'rule' }),
      D('deu', 1, 2, '¿Tiene deuda vencida?', 'regla AD9', { tipo: 'rule', pendBy: ['dd'] }),
      SC('rs', 2, 2, 'reembolso-saldo', 'Reembolso por el medio original'),
      SC('rse', 3, 2, 'reembolso-saldo-error', 'Errores de campo'),
      SC('rd', 2, 3, 'reembolso-deuda', 'Bloqueado por deuda'),
      P('dd', 3, 3, 'REFUND_BLOCKED_BY_OVERDUE_DEBT', 'regla AD9', { route: '#reembolso-<id>', state: 'Mensaje del bloqueo cuando hay deuda vencida' }, { tipo: 'rule' }),
      SC('cc', 1, 4, 'cargar-comprobante', 'Cargar comprobante'),
      SC('cce', 2, 4, 'cargar-comprobante-error', 'Errores de campo'),
      SC('od', 1, 5, 'otorgar-descuento', 'Otorgar descuento'),
      SC('ode', 2, 5, 'otorgar-descuento-error', 'Errores de campo'),
      E('fin', 4, 4, 'Vuelve a la cuenta con el cambio aplicado')
    ],
    edges: [
      X('c14', 'nc', 'Nota de crédito', { s: ['t', 'l'] }), X('nc', 'ncr', 'envío vacío'), X('ncr', 'nc', '↺ corrige', { s: ['t', 't'], loop: true, dy: 60 }), X('ncr', 'apl', 'si es válida'),
      X('c14', 'deu', 'Reembolso'), X('deu', 'rs', 'no'), X('deu', 'rd', 'sí', { s: ['b', 'l'] }), X('rs', 'rse', 'envío vacío'), X('rse', 'rs', '↺ corrige', { s: ['t', 't'], loop: true, dy: 60 }), X('rd', 'dd', 'regla'),
      X('mas', 'cc', 'Cargar comprobante'), X('cc', 'cce', 'envío vacío'), X('cce', 'cc', '↺ corrige', { s: ['t', 't'], loop: true, dy: 50 }),
      X('mas', 'od', 'Otorgar descuento', { s: ['b', 'l'] }), X('od', 'ode', 'envío vacío'), X('ode', 'od', '↺ corrige', { s: ['b', 'b'], loop: true, dy: 50 }),
      X('apl', 'fin', 'aplicado', { s: ['r', 't'] }), X('rse', 'fin', 'aplicado', { s: ['r', 'l'] }), X('cce', 'fin', 'aplicado', { s: ['r', 'l'] })
    ]
  },
  {
    id: 'emision-corridas', title: 'Emisión mensual y corridas',
    intro: `Emisión mensual con simulación previa y corridas nocturnas. Una corrida con ítems fallidos se reintenta; una en curso no se puede emitir ni reintentar. ${LEG}`,
    nodes: [
      SC('em', 0, 2, 'emision-mensual', 'Diciembre sin corrida'),
      SC('sim', 1, 1, 'emision-mensual-simular', 'Simular emisión'),
      D('est', 1, 2, '¿En qué estado está la corrida?', 'regla AD1', { tipo: 'rule', pendBy: ['modo'] }),
      SC('cur', 2, 1, 'emision-mensual-en-curso', 'En curso: sin acciones'),
      SC('fal', 2, 3, 'emision-mensual-fallida', 'Con ítems fallidos'),
      P('modo', 2, 2, 'Modo de emisión del instituto', 'regla AD1', { route: '#emision-mensual', state: 'El modo (borrador o automático) depende de la configuración del instituto' }, { tipo: 'rule' }),
      SC('cor', 0, 4, 'corridas', 'Corridas nocturnas'),
      SC('cer', 1, 5, 'corridas-errores', 'Con errores'),
      SC('cca', 0, 6, 'corridas-carga', 'Cargando'),
      SC('c30', 2, 4, 'corrida-30', 'Completada'),
      SC('c31', 3, 4, 'corrida-31', 'En curso'),
      SC('c29', 2, 5, 'corrida-29', 'Con 4 ítems fallidos'),
      SC('rei', 3, 5, 'corrida-29-reintento', 'Reintento: pasa a completada')
    ],
    edges: [
      X('em', 'sim', 'Simular', { s: ['t', 'l'] }), X('em', 'est', ''), X('est', 'cur', 'en curso', { s: ['t', 'l'] }), X('est', 'fal', 'fallidos', { s: ['b', 'l'] }), X('est', 'modo', 'regla'),
      X('fal', 'em', '↺ reintenta', { s: ['b', 'b'], loop: true, dy: 80 }),
      X('cor', 'cer', 'Con errores', { s: ['b', 'l'] }), X('cor', 'cca', 'carga', { s: ['b', 'l'] }), X('cor', 'c30', 'abre una corrida'), X('cor', 'c31', 'en curso', { s: ['t', 't'] }),
      X('c30', 'c29', 'si hubo errores', { s: ['b', 't'] }), X('c29', 'rei', 'Reintentar fallidos'), X('rei', 'cor', '↺ vuelve al listado', { s: ['b', 'b'], loop: true, dy: 90 })
    ]
  },
  {
    id: 'precios-descuentos-avisos', title: 'Precios, descuentos, avisos y medios de pago',
    intro: `Los cambios se arman en dos pasos (editar y revisar con Hoy / Nuevo / Diferencia) y se aplican en el acto, con motivo y registro de auditoría. Las credenciales de la pasarela solo las carga Dirección. ${LEG}`,
    nodes: [
      SC('pre', 0, 1, 'precios', 'Precios por concepto'),
      SC('p1', 1, 1, 'precio-1', 'Detalle y versiones'),
      SC('pp', 2, 1, 'precio-1-pedir', 'Paso 1: editar importe y vigencia'),
      D('ok', 3, 1, '¿Cambió algún dato?'),
      SC('pr', 4, 1, 'precio-1-revisar', 'Paso 2: Revisar y aplicar'),
      E('ap', 5, 1, 'Aplicado y registrado en auditoría'),
      P('rg', 4, 0, 'Si el Subdirector cambia precios o solo otorga descuentos', 'regla a confirmar', { route: '#precios', state: 'El prototipo aplica el cambio de precio en el acto; falta confirmar el alcance' }, { tipo: 'rule' }),
      SC('des', 0, 3, 'descuentos', 'Descuentos · catálogo'),
      SC('dog', 1, 3, 'descuentos-otorgados', 'Otorgados'),
      SC('d1', 2, 3, 'descuento-1', 'Detalle del descuento'),
      SC('dp', 3, 3, 'descuento-1-pedir', 'Cambiar descuento'),
      SC('rec', 0, 5, 'recordatorios', 'Recordatorios · avisos'),
      SC('rh', 1, 5, 'recordatorios-historial', 'Historial de envíos'),
      SC('rp', 2, 5, 'recordatorios-pedir', 'Cambiar un aviso'),
      SC('mp', 0, 6, 'medios-de-pago', 'Medios de pago (pasarela de Dirección)')
    ],
    edges: [
      X('pre', 'p1', 'abre un precio'), X('p1', 'pp', 'Nueva versión'), X('pp', 'ok', ''), X('ok', 'pr', 'sí'), X('ok', 'pp', 'no: sigue editando', { s: ['t', 't'], loop: true, dy: 70 }), X('pr', 'ap', 'Aplicar cambio'),
      X('pr', 'pp', '↺ Volver a editar', { s: ['b', 'b'], loop: true, dy: 80 }), X('pr', 'rg', 'regla', { s: ['t', 'b'] }),
      X('des', 'dog', 'Otorgados'), X('dog', 'd1', 'abre uno'), X('d1', 'dp', 'Cambiar'), X('dp', 'des', '↺ vuelve al catálogo', { s: ['b', 'b'], loop: true, dy: 70 }),
      X('rec', 'rh', 'Historial'), X('rh', 'rp', 'Cambiar un aviso'), X('rp', 'rec', '↺ vuelve', { s: ['b', 'b'], loop: true, dy: 60 }), X('rec', 'mp', 'Medios de pago', { s: ['b', 't'] })
    ]
  },
  {
    id: 'aprobaciones-notas-pedidos', title: 'Aprobaciones: notas por publicar y pedidos a Dirección',
    intro: `El Subdirector autoriza la publicación de notas: puede publicar una o varias evaluaciones, revisar el detalle o devolverlas al docente con motivo. Si alguien más ya devolvió una, no se publica ninguna y puede reintentar. Los pedidos que solo decide Dirección (pasarela, mora, términos, topes del CRM) se siguen, retiran o reenvían. ${LEG}`,
    nodes: [
      SC('baj', 0, 2, 'aprobaciones-notas', 'Notas por publicar · bandeja'),
      SC('car', 0, 0, 'aprobaciones-notas-carga', 'Cargando'),
      SC('err', 0, 1, 'aprobaciones-notas-error', 'No cargó'),
      SC('vac', 0, 4, 'aprobaciones-notas-vacio', 'Bandeja vacía'),
      SC('sp', 0, 5, 'aprobaciones-notas-sin-permiso', 'Sin permiso'),
      D('que', 1, 2, '¿Qué hace con las evaluaciones?'),
      SC('sel', 2, 1, 'aprobaciones-notas-seleccion', 'Selección múltiple'),
      SC('pub', 3, 1, 'aprobaciones-notas-publicar', 'Confirmar publicación'),
      D('con', 4, 1, '¿Otra persona ya devolvió una?'),
      SC('conf', 5, 0, 'aprobaciones-notas-conflicto', 'Conflicto: no se publicó ninguna'),
      SC('ok', 5, 1, 'aprobaciones-notas-publicada', 'Publicada: los alumnos la ven'),
      SC('rev', 2, 3, 'aprobaciones-notas-revisar', 'Revisar el detalle de notas'),
      SC('dev', 3, 3, 'aprobaciones-notas-devolver', 'Devolver al docente'),
      SC('dee', 4, 3, 'aprobaciones-notas-devolver-error', 'Falta el motivo'),
      SC('ped', 1, 6, 'aprobaciones', 'Aprobaciones · pedidos abiertos'),
      D('est', 2, 6, '¿En qué estado está el pedido?'),
      SC('p1', 3, 5, 'pedido-1', 'Pendiente de Dirección'),
      SC('ret', 4, 5, 'pedido-1-retirar', 'Retirar pedido'),
      SC('p2', 3, 6, 'pedido-2', 'Devuelto con motivo'),
      SC('ree', 4, 6, 'pedido-2-reenviar', 'Corregir y reenviar'),
      SC('p3', 3, 7, 'pedido-3', 'Aprobado'),
      SC('res', 4, 7, 'aprobaciones-resueltos', 'Resueltos'),
      SC('pva', 1, 7, 'aprobaciones-vacio', 'Sin pedidos')
    ],
    edges: [
      X('baj', 'car', 'carga', { s: ['t', 'b'] }), X('baj', 'err', 'falla', { s: ['t', 'b'] }), X('err', 'baj', '↺ Reintentar', { s: ['r', 'r'], loop: true, dy: 40 }), X('baj', 'vac', 'sin evaluaciones', { s: ['b', 't'] }), X('vac', 'sp', ''),
      X('baj', 'que', ''), X('que', 'sel', 'publicar', { s: ['t', 'l'] }), X('sel', 'pub', 'Publicar'), X('pub', 'con', 'confirma'), X('con', 'conf', 'sí', { s: ['t', 'l'] }), X('con', 'ok', 'no'),
      X('conf', 'sel', '↺ Reintentar con la selección', { s: ['t', 't'], loop: true, dy: 90 }), X('ok', 'baj', '↺ siguiente evaluación', { s: ['b', 'b'], loop: true, dy: 120 }),
      X('que', 'rev', 'Revisar', { s: ['b', 'l'] }), X('rev', 'dev', 'Devolver'), X('dev', 'dee', 'sin motivo'), X('dee', 'dev', '↺ escribe el motivo', { s: ['t', 't'], loop: true, dy: 50 }),
      X('ped', 'est', ''), X('est', 'p1', 'pendiente', { s: ['t', 'l'] }), X('p1', 'ret', 'Retirar'), X('est', 'p2', 'devuelto'), X('p2', 'ree', 'Corregir'), X('ree', 'ped', '↺ vuelve a Pendiente', { s: ['b', 'b'], loop: true, dy: 100 }),
      X('est', 'p3', 'resuelto', { s: ['b', 'l'] }), X('p3', 'res', ''), X('ped', 'pva', 'sin pedidos', { s: ['b', 't'] })
    ]
  },
  {
    id: 'egresos-constancias', title: 'Egresos, constancias y firmantes',
    intro: `Verificación de egresos (verificar o devolver al alumno con motivo), emisión de certificados, constancias de alumno regular y la plantilla y los firmantes en solo consulta. Emitir por excepción no está habilitado. ${LEG}`,
    nodes: [
      SC('ver', 0, 1, 'egresos-por-verificar', 'Egresos por verificar'),
      D('cum', 1, 1, '¿Cumple los requisitos?'),
      SC('v1', 2, 0, 'verificacion-1', 'Cumple: Verificar egreso'),
      SC('v2', 2, 1, 'verificacion-2', 'Falta documentación'),
      SC('v3', 2, 2, 'verificacion-3', 'Deuda vencida'),
      SC('dev', 3, 1, 'verificacion-2-devolver', 'Devolver al alumno con motivo'),
      SC('hist', 3, 2, 'egresos-por-verificar-hist', 'Historial'),
      SC('eg', 0, 4, 'egresos', 'Egresos por emitir'),
      SC('sel', 1, 4, 'egresos-seleccion', 'Selección múltiple'),
      SC('emi', 2, 4, 'egresos-emitir', 'Emitir certificados'),
      SC('ems', 3, 4, 'egresos-emitidos', 'Emitidos'),
      SC('evac', 0, 5, 'egresos-vacio', 'Sin egresados'),
      SC('con', 0, 7, 'constancias', 'Constancias · pedidos'),
      SC('cem', 1, 7, 'constancias-emitida', 'Pedido emitido'),
      SC('cex', 2, 7, 'constancias-excepciones', 'Por excepción (consulta)'),
      SC('cno', 3, 7, 'constancias-excepcion', 'Emitir por excepción: sin permiso'),
      SC('tpl', 0, 9, 'plantilla-certificados', 'Plantilla (solo lectura)'),
      SC('fir', 1, 9, 'firmantes', 'Firmantes (solo lectura)')
    ],
    edges: [
      X('ver', 'cum', ''), X('cum', 'v1', 'sí', { s: ['t', 'l'] }), X('cum', 'v2', 'falta documentación'), X('cum', 'v3', 'deuda', { s: ['b', 'l'] }), X('v2', 'dev', 'Devolver'), X('dev', 'ver', '↺ siguiente egreso', { s: ['t', 't'], loop: true, dy: 90 }),
      X('v1', 'eg', 'Verificar: pasa a emitir', { s: ['r', 't'] }), X('ver', 'hist', 'Historial', { s: ['b', 'l'] }),
      X('eg', 'sel', 'selecciona'), X('sel', 'emi', 'Emitir'), X('emi', 'ems', 'confirma'), X('eg', 'evac', 'sin egresados', { s: ['b', 't'] }), X('ems', 'eg', '↺ siguiente tanda', { s: ['b', 'b'], loop: true, dy: 80 }),
      X('con', 'cem', 'Emitir un pedido'), X('cem', 'cex', 'Por excepción'), X('cex', 'cno', 'Emitir por excepción'), X('cno', 'con', '↺ vuelve a pedidos', { s: ['b', 'b'], loop: true, dy: 70 }),
      X('tpl', 'fir', 'Firmantes')
    ]
  },
  {
    id: 'permisos-sin-acceso', title: 'Roles y permisos y lo que no es del Subdirector',
    intro: `Roles y permisos se mira en modo lectura (solo el Director modifica); si el Subdirector intenta editar, no se guarda nada. Otras pantallas del Administrativo no le corresponden y se muestran como sin permiso. ${LEG}`,
    nodes: [
      SC('rp', 0, 2, 'roles-y-permisos', 'Por rol (solo lectura)'),
      SC('car', 0, 0, 'roles-y-permisos-carga', 'Cargando'),
      SC('err', 0, 1, 'roles-y-permisos-error', 'No cargó'),
      SC('pp', 1, 3, 'roles-y-permisos-persona', 'Por persona'),
      D('ed', 1, 2, '¿Intenta editar un permiso?'),
      SC('sg', 2, 2, 'roles-y-permisos-sin-guardar', 'No se guardó nada'),
      SC('sp', 2, 1, 'roles-y-permisos-sin-permiso', 'Sin permiso para ver'),
      SC('vac', 2, 3, 'roles-y-permisos-vacio', 'Sin permisos cargados'),
      P('dg', 3, 2, 'Pedir el cambio al Director', 'regla a confirmar', { route: '#roles-y-permisos', state: 'No hay un circuito para pedir cambios de permisos desde la pantalla; hoy se pide fuera de la app' }, { tipo: 'rule' }),
      SC('pre', 0, 5, 'preceptores', 'Preceptores · sin permiso'),
      SC('blo', 1, 5, 'bloqueo-deuda', 'Bloqueo por deuda · sin permiso'),
      SC('exc', 2, 5, 'constancias-excepcion', 'Emitir por excepción · sin permiso'),
      SC('aju', 3, 5, 'ajustes-instituto', 'Ajustes del instituto · sin permiso'),
      SC('aud', 4, 5, 'auditoria', 'Auditoría · sin permiso')
    ],
    edges: [
      X('rp', 'car', 'carga', { s: ['t', 'b'] }), X('rp', 'err', 'falla', { s: ['t', 'b'] }), X('err', 'rp', '↺ Reintentar', { s: ['r', 'r'], loop: true, dy: 40 }),
      X('rp', 'ed', ''), X('ed', 'sg', 'sí'), X('ed', 'sp', 'si no tiene acceso', { s: ['t', 'l'] }), X('ed', 'vac', 'si no hay permisos', { s: ['b', 'l'] }), X('sg', 'dg', 'regla'),
      X('rp', 'pp', 'Por persona', { s: ['b', 'l'] }), X('pp', 'rp', '↺ Por rol', { s: ['b', 'b'], loop: true, dy: 60 }),
      X('rp', 'pre', 'menú del Administrativo', { s: ['b', 't'] }), X('pre', 'blo', ''), X('blo', 'exc', ''), X('exc', 'aju', ''), X('aju', 'aud', '')
    ]
  }
];
