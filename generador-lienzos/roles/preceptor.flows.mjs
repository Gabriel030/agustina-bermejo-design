const P = (id, col, row, label, note, miss, o = {}) => ({ id, type: 'pending', tipo: o.tipo || 'state', col, row, label, note, miss, routes: o.routes || [] });
const D = (id, col, row, q, pend, o = {}) => ({ id, type: 'decision', tipo: o.tipo || 'state', col, row, q, pend, pendBy: o.pendBy || [] });
const SC = (id, col, row, ref, label) => ({ id, type: 'screen', col, row, ref, label });
const E = (id, col, row, label) => ({ id, type: 'end', col, row, label });
const R = (id, col, row, label) => ({ id, type: 'ref', col, row, label });
const X = (from, to, label, o = {}) => ({ from, to, label, ...o });
const LEG = 'Rombos azules = decisiones; ámbar punteado = estado no dibujado en el prototipo; violeta punteado = regla a confirmar con el dueño; naranja punteado = bucle de reintento.';

export const FLOWS = [
  {
    id: 'inicio-preceptor', title: 'Inicio del preceptor',
    intro: `El preceptor entra a Inicio, ve cuántos pendientes tiene y los atiende de a uno hasta que el contador llega a cero. ${LEG}`,
    nodes: [
      SC('busq', 0, 0, 'inicio-busqueda', 'Buscar persona (Ctrl K)'),
      SC('ficha', 1, 0, 'alumno', 'Ficha del alumno'),
      SC('inicio', 0, 2, 'inicio', 'Inicio con pendientes'),
      D('que', 1, 2, '¿Qué pendiente atiende?'),
      SC('asist', 2, 0, 'asistencia', 'Solicitudes de asistencia'),
      SC('ingreso', 2, 1, 'ingreso', 'Solicitudes de ingreso'),
      SC('espera', 2, 2, 'espera', 'Listas de espera con cupo libre'),
      SC('docs', 2, 3, 'alumnos-docs', 'Padrón: documentación pendiente'),
      SC('riesgo', 2, 4, 'riesgo', 'Alumnos en riesgo'),
      SC('mesa', 2, 5, 'mesa-sin-tribunal', 'Mesa sin tribunal o con acta lista'),
      D('todo', 3, 2, '¿Quedan pendientes?'),
      P('aldia', 4, 1, 'Estado "Todo al día" con la etiqueta verde', 'cuando el total llega a 0', { route: '#inicio', state: 'Sin pendientes: aparece la píldora "Todo al día" en lugar del botón "Empezar por lo más urgente"' }, { routes: ['inicio-todo-al-dia'] }),
      E('fin', 5, 1, 'Jornada al día'),
      SC('notif', 0, 4, 'inicio-notif', 'Campanita con términos pendientes'),
      SC('perfil', 0, 5, 'perfil', 'Mi perfil · términos pendientes'),
      SC('perfilok', 1, 5, 'perfil-aceptado', 'Términos aceptados')
    ],
    edges: [
      X('inicio', 'busq', 'buscar persona', { s: ['t', 'b'] }), X('busq', 'ficha', 'elige un resultado'),
      X('inicio', 'que', ''), X('que', 'asist', 'justificaciones y cambios', { s: ['t', 'l'] }), X('que', 'ingreso', 'ingresos', { s: ['t', 'l'] }), X('que', 'espera', 'cupos libres', {}),
      X('que', 'docs', 'documentación', { s: ['b', 'l'] }), X('que', 'riesgo', 'en riesgo', { s: ['b', 'l'] }), X('que', 'mesa', 'mesas', { s: ['b', 'l'] }),
      X('asist', 'todo', '', { s: ['r', 't'] }), X('ingreso', 'todo', '', { s: ['r', 't'] }), X('espera', 'todo', ''), X('docs', 'todo', '', { s: ['r', 'b'] }), X('riesgo', 'todo', '', { s: ['r', 'b'] }), X('mesa', 'todo', '', { s: ['r', 'b'] }),
      X('todo', 'aldia', 'no', { s: ['t', 'l'] }), X('aldia', 'fin', ''), X('todo', 'inicio', '↺ sí: vuelve a Inicio y toma el siguiente', { s: ['b', 'b'], loop: true, dy: 80 }),
      X('inicio', 'notif', 'campanita', { s: ['b', 't'] }), X('notif', 'perfil', ''), X('perfil', 'perfilok', 'Aceptar')
    ]
  },
  {
    id: 'padron-alumnos', title: 'Padrón de alumnos y ficha',
    intro: `Del padrón a la ficha, con el alta de un alumno, el bloqueo de inscripción por deuda y la carga de documentación (reglas P5 y P7). ${LEG}`,
    nodes: [
      SC('nuevo', 2, 0, 'alumno-nuevo', 'Nuevo alumno'),
      D('val', 3, 0, '¿Completó los datos?'),
      SC('nerr', 3, 1, 'alumno-nuevo-error', 'Errores de campo'),
      SC('nok', 4, 0, 'alumno-nuevo-ok', 'Alumno creado con los 4 documentos pendientes'),
      SC('padron', 0, 2, 'alumnos', 'Padrón · activos'),
      D('que', 1, 2, '¿Qué necesita?'),
      SC('ficha', 2, 2, 'alumno', 'Ficha · Datos'),
      D('estado', 3, 2, '¿Cómo está el alumno?'),
      SC('insc', 4, 2, 'alumno-inscribir', 'Inscribir a materias'),
      D('marco', 5, 2, '¿Marcó alguna materia?'),
      SC('ierr', 5, 3, 'alumno-inscribir-error', 'Error: elegí al menos una materia'),
      SC('iok', 6, 2, 'alumno-inscribir-ok', 'Inscripción confirmada'),
      SC('deuda', 4, 4, 'alumno-deuda', 'Con cuota vencida: inscripción bloqueada'),
      P('pago', 5, 4, 'Administración registra el pago y se habilita', 'regla P7', { route: '#alumno-N', state: 'Alumno sin deuda con "Inscribir a materias" habilitado tras el registro del pago por Administración' }, { routes: ['alumno-deuda-pagada'] }),
      SC('prosp', 4, 5, 'alumno-prospecto', 'Prospecto: aún no confirmó su inscripción'),
      SC('docsl', 2, 6, 'alumnos-docs', 'Padrón filtrado: documentación pendiente'),
      SC('fdocs', 3, 6, 'alumno-docs', 'Ficha · Documentación'),
      SC('recib', 4, 6, 'alumno-docs-recibido', 'Documento marcado como recibido'),
      SC('carga', 0, 4, 'alumnos-carga', 'Cargando'),
      SC('error', 1, 4, 'alumnos-error', 'Error con reintento'),
      SC('vacio', 0, 5, 'alumnos-vacio', 'Sin alumnos cargados')
    ],
    edges: [
      X('padron', 'que', ''), X('que', 'nuevo', 'alta', { s: ['t', 'l'] }), X('que', 'ficha', 'abrir una ficha'), X('que', 'docsl', 'documentación', { s: ['b', 'l'] }),
      X('nuevo', 'val', ''), X('val', 'nok', 'sí'), X('val', 'nerr', 'no', { s: ['b', 't'] }), X('nerr', 'nuevo', '↺ volver a completar', { s: ['l', 'b'], loop: true }),
      X('ficha', 'estado', ''), X('estado', 'insc', 'activo, sin deuda'), X('estado', 'deuda', 'cuota vencida', { s: ['b', 'l'] }), X('estado', 'prosp', 'prospecto', { s: ['b', 'l'] }),
      X('insc', 'marco', ''), X('marco', 'iok', 'sí'), X('marco', 'ierr', 'no', { s: ['b', 't'] }), X('ierr', 'insc', '↺ volver a elegir', { s: ['l', 'b'], loop: true }),
      X('deuda', 'pago', ''), X('pago', 'ficha', '↺ vuelve a la ficha', { s: ['t', 't'], loop: true, dy: 150 }),
      X('docsl', 'fdocs', 'abrir un alumno'), X('fdocs', 'recib', 'Marcar como recibido'),
      X('padron', 'carga', 'carga lenta', { s: ['b', 't'] }), X('carga', 'error', 'falla'), X('carga', 'vacio', 'sin alumnos', { s: ['b', 't'] })
    ]
  },
  {
    id: 'baja-reactivacion', title: 'Baja y reactivación de un alumno',
    intro: `El preceptor da de baja con un motivo; reactivar queda para Dirección y se frena si hay deuda (reglas P6 y P7). ${LEG}`,
    nodes: [
      SC('ficha', 0, 1, 'alumno', 'Ficha de un alumno activo'),
      SC('dlg', 1, 1, 'baja-dialogo', 'Dar de baja'),
      D('mot', 2, 1, '¿Eligió un motivo?'),
      SC('err', 2, 2, 'baja-error', 'Error: elegí un motivo'),
      D('regla', 3, 1, '¿Estado y fecha de baja válidos?', 'regla P6', { pendBy: ['rechaza'] }),
      P('rechaza', 3, 2, 'Baja rechazada por el sistema', 'regla P6', { route: '#alumno-N', state: 'Mensaje de error CANNOT_WITHDRAW o WITHDRAWAL_DATE_OUT_OF_ALLOWED_RANGE al confirmar la baja' }, { routes: ['baja-rechazada'] }),
      SC('ok', 4, 1, 'baja-ok', 'Baja registrada'),
      SC('bajas', 5, 1, 'alumnos-bajas', 'Padrón · Bajas'),
      SC('fbaja', 5, 0, 'baja-ficha', 'Ficha del alumno de baja'),
      SC('info', 6, 0, 'baja-reactivar-infotip', 'Por qué no se reactiva'),
      D('deuda', 6, 1, '¿Sin deuda pendiente?', 'regla P7', { pendBy: ['nodeuda'] }),
      P('nodeuda', 6, 2, 'Reactivación bloqueada por deuda', 'regla P7', { route: '#alumno-N', state: 'Error OUTSTANDING_DEBT_BLOCKS_REENROLLMENT (o STUDENT_NOT_WITHDRAWN) al reactivar' }, { routes: ['alumno-reactivar-error'] }),
      P('react', 7, 1, 'Dirección reactiva al alumno', 'regla P7', { route: '#alumno-N (rol Dirección)', state: 'Acción "Reactivar alumno" habilitada para Dirección; el preceptor la ve deshabilitada' }, { routes: ['alumno-reactivado'] })
    ],
    edges: [
      X('ficha', 'dlg', 'Dar de baja'), X('dlg', 'mot', ''), X('mot', 'regla', 'sí'), X('mot', 'err', 'no', { s: ['b', 't'] }), X('err', 'dlg', '↺ volver a elegir', { s: ['l', 'b'], loop: true }),
      X('regla', 'ok', 'sí'), X('regla', 'rechaza', 'no', { s: ['b', 't'] }), X('rechaza', 'dlg', '↺ corregir y reintentar', { s: ['b', 'b'], loop: true, dy: 90 }),
      X('ok', 'bajas', 'busca en el padrón'), X('bajas', 'fbaja', 'abre la ficha', { s: ['t', 'b'] }), X('fbaja', 'info', 'infotip'), X('fbaja', 'deuda', 'Dirección reactiva', { s: ['r', 't'] }),
      X('deuda', 'react', 'sí'), X('deuda', 'nodeuda', 'no', { s: ['b', 't'] }), X('nodeuda', 'fbaja', '↺ paga y vuelve a pedir', { s: ['b', 'b'], loop: true, dy: 90 })
    ]
  },
  {
    id: 'solicitudes-asistencia', title: 'Solicitudes de asistencia',
    intro: `Correcciones de docentes y justificaciones de alumnos: aprobar aplica el cambio, rechazar exige motivo (reglas P1 y P2). ${LEG}`,
    nodes: [
      SC('vacio', 0, 0, 'asistencia-vacio', 'Sin pendientes'),
      SC('lista', 0, 2, 'asistencia', 'Solicitudes pendientes'),
      D('plazo', 1, 2, '¿Es una justificación fuera de plazo?', 'regla P2', { pendBy: ['fuera'] }),
      P('fuera', 1, 3, 'Fuera de plazo: indicar el motivo de la excepción', 'regla P2', { route: '#solicitudes-asistencia', state: 'Diálogo que obliga a indicar el motivo de la excepción (máx. 500) antes de justificar' }, { routes: ['asistencia-excepcion'] }),
      SC('adj', 2, 0, 'asistencia-adjunto', 'Ver adjunto'),
      D('dec', 2, 2, '¿Aprueba o rechaza?'),
      SC('aprob', 3, 1, 'asistencia-aprobada', 'Aprobada: faltas actualizadas'),
      SC('rdlg', 3, 3, 'asistencia-rechazar', 'Rechazar con motivo'),
      D('mot', 4, 3, '¿Escribió el motivo?'),
      SC('rerr', 4, 4, 'asistencia-rechazar-error', 'Error: escribí el motivo'),
      SC('rech', 5, 3, 'asistencia-rechazada', 'Rechazada: se avisa con el motivo'),
      SC('hist', 5, 1, 'asistencia-resueltas', 'Resueltas (historial)'),
      P('rev', 6, 1, 'Revertir la decisión dentro de 7 días', 'regla P1', { route: '#solicitudes-asistencia', state: 'Acción para revertir una decisión; pasados 7 días: ATTENDANCE_DECISION_REVERT_WINDOW_EXPIRED' }, { routes: ['asistencia-revertir'] })
    ],
    edges: [
      X('lista', 'vacio', 'sin pendientes', { s: ['t', 'b'] }), X('lista', 'plazo', ''), X('plazo', 'dec', 'no'), X('plazo', 'fuera', 'sí', { s: ['b', 't'] }), X('fuera', 'dec', '', { s: ['r', 'b'] }),
      X('dec', 'adj', 'revisar adjunto', { s: ['t', 'b'] }), X('dec', 'aprob', 'aprueba', { s: ['t', 'l'] }), X('dec', 'rdlg', 'rechaza', { s: ['b', 'l'] }),
      X('rdlg', 'mot', ''), X('mot', 'rech', 'sí'), X('mot', 'rerr', 'no', { s: ['b', 't'] }), X('rerr', 'rdlg', '↺ volver a escribir', { s: ['l', 'b'], loop: true }),
      X('aprob', 'hist', ''), X('rech', 'hist', '', { s: ['t', 'b'] }), X('hist', 'rev', ''), X('rev', 'dec', '↺ vuelve a decidir', { s: ['t', 't'], loop: true, dy: 140 })
    ]
  },
  {
    id: 'alumnos-riesgo', title: 'Alumnos en riesgo por inasistencias',
    intro: `Un alumno aparece cuando llega al 80% del máximo de inasistencias de una materia; si lo supera queda libre (regla P16). ${LEG}`,
    nodes: [
      SC('lista', 0, 1, 'riesgo', 'Alumnos en riesgo · todas'),
      SC('vacio', 0, 3, 'riesgo-vacio', 'Sin alumnos en riesgo'),
      SC('info', 0, 0, 'riesgo-infotip', 'Qué significa cerca del límite'),
      D('sit', 1, 1, '¿En qué situación está?'),
      SC('sup', 2, 0, 'riesgo-superaron', 'Superaron el máximo'),
      SC('cerca', 2, 2, 'riesgo-cerca', 'Cerca del límite'),
      SC('libre', 3, 0, 'alumno-libre-cursada', 'Ficha: materia libre'),
      D('just', 4, 0, '¿Tiene una justificación pendiente?'),
      R('ref', 5, 0, 'Flujo "Solicitudes de asistencia"'),
      E('fin', 5, 1, 'Queda libre en la materia'),
      E('cuidar', 3, 2, 'Una falta más y queda libre')
    ],
    edges: [
      X('lista', 'info', '', { s: ['t', 'b'] }), X('lista', 'vacio', 'sin casos', { s: ['b', 't'] }), X('lista', 'sit', ''), X('sit', 'sup', 'superó el máximo', { s: ['t', 'l'] }), X('sit', 'cerca', 'cerca (≥ 80%)', { s: ['b', 'l'] }),
      X('sup', 'libre', 'abre la ficha'), X('libre', 'just', ''), X('just', 'ref', 'sí'), X('just', 'fin', 'no', { s: ['b', 't'] }), X('cerca', 'cuidar', '')
    ]
  },
  {
    id: 'solicitudes-ingreso', title: 'Solicitudes de ingreso',
    intro: `Aprobar pasa a la persona al padrón; rechazar exige motivo. La regla P3/P5 impide aprobar con documentación incompleta, pero el prototipo lo permite. ${LEG}`,
    nodes: [
      SC('vacio', 0, 0, 'ingreso-vacio', 'Sin solicitudes por revisar'),
      SC('lista', 0, 2, 'ingreso', 'Solicitudes pendientes'),
      D('acc', 1, 2, '¿Aprueba o rechaza?'),
      D('docs', 2, 1, '¿Documentación completa?', 'regla P3 o P5', { tipo: 'rule', pendBy: ['bloq'] }),
      SC('aprob', 3, 0, 'ingreso-aprobada', 'Aprobada: pasa al padrón'),
      SC('aprobd', 3, 1, 'ingreso-aprobada-docs', 'Aprobada con documentos pendientes (prototipo)'),
      P('bloq', 3, 2, 'No se puede aprobar con documentación incompleta', 'regla P3 y P5', { route: '#solicitudes-ingreso', state: 'ApplicationDocumentsIncompleteException: la aprobación se bloquea y se muestran los motivos (documentación o deuda pendiente)' }, { tipo: 'rule', routes: ['ingreso-bloqueada-docs'] }),
      SC('ficha', 4, 0, 'alumno-docs', 'Ficha del nuevo alumno · documentación'),
      E('fin', 5, 0, 'Alumno activo en el padrón'),
      SC('rdlg', 2, 4, 'ingreso-rechazar', 'Rechazar con motivo'),
      D('mot', 3, 4, '¿Escribió el motivo?'),
      SC('rerr', 3, 5, 'ingreso-rechazar-error', 'Error: escribí el motivo'),
      SC('rech', 4, 4, 'ingreso-rechazada', 'Rechazada'),
      SC('hist', 4, 2, 'ingreso-historial', 'Historial'),
      P('crm', 5, 4, 'Vuelve a "Contactado" con nota de sistema; puede volver a postular', 'regla P4', { route: '#crm-interesados', state: 'El prospecto vuelve a CONTACTED (también si la solicitud vence a los 30 días) con una nota de sistema' }, { routes: ['crm-interesado-vuelve'] }),
      R('refcrm', 6, 4, 'Flujo "CRM: interesados y etapas"')
    ],
    edges: [
      X('lista', 'vacio', 'sin pendientes', { s: ['t', 'b'] }), X('lista', 'acc', ''), X('acc', 'docs', 'aprueba', { s: ['t', 'l'] }), X('acc', 'rdlg', 'rechaza', { s: ['b', 'l'] }),
      X('docs', 'aprob', 'sí', { s: ['t', 'l'] }), X('docs', 'aprobd', 'no: lo permite el prototipo', { s: ['r', 'l'] }), X('docs', 'bloq', 'no: regla P3', { s: ['b', 'l'] }),
      X('aprob', 'ficha', ''), X('aprobd', 'ficha', '', { s: ['r', 'b'] }), X('ficha', 'fin', ''),
      X('bloq', 'lista', '↺ reclamar documentos y volver', { s: ['b', 'b'], loop: true, dy: 80 }),
      X('rdlg', 'mot', ''), X('mot', 'rech', 'sí'), X('mot', 'rerr', 'no', { s: ['b', 't'] }), X('rerr', 'rdlg', '↺ volver a escribir', { s: ['l', 'b'], loop: true }),
      X('rech', 'hist', '', { s: ['t', 'b'] }), X('aprob', 'hist', '', { s: ['b', 't'], hold: false }), X('rech', 'crm', ''), X('crm', 'refcrm', '')
    ]
  },
  {
    id: 'listas-reuniones', title: 'Listas de espera y reuniones informativas',
    intro: `Ofrecer el cupo cuando se libera un lugar (regla P8) y gestionar las reuniones informativas del alumnado. ${LEG}`,
    nodes: [
      SC('evac', 0, 0, 'espera-vacio', 'Nadie esperando'),
      SC('esp', 0, 1, 'espera', 'Listas de espera'),
      D('cupo', 1, 1, '¿Hay lugar libre y el candidato es elegible?', 'regla P8', { pendBy: ['sincupo'] }),
      SC('ofr', 2, 0, 'espera-ofrecida', 'Cupo ofrecido: esperando respuesta'),
      P('sincupo', 2, 1, 'Sin lugar o candidato no elegible', 'regla P8', { route: '#listas-espera', state: 'Errores WAITLIST_NO_FREE_SEAT o WAITLIST_CANDIDATE_NOT_ELIGIBLE al ofrecer el cupo' }, { routes: ['espera-sin-cupo-error'] }),
      P('quitar', 3, 0, 'Quitar de la lista con motivo (10 a 500)', 'regla P8', { route: '#listas-espera', state: 'Quitar de la lista: motivo de 10 a 500; bloqueado con comprobante pendiente (WAITLIST_REMOVAL_BLOCKED_BY_PENDING_RECEIPT)' }, { routes: ['espera-quitar'] }),
      SC('real', 2, 2, 'reuniones-realizadas', 'Reuniones realizadas'),
      SC('reun', 0, 3, 'reuniones', 'Reuniones próximas'),
      D('acc', 1, 3, '¿Qué hace?'),
      SC('nueva', 2, 3, 'reunion-nueva', 'Nueva reunión'),
      D('val', 3, 3, '¿Completó título, fecha futura y hora?'),
      SC('nerr', 3, 4, 'reunion-nueva-error', 'Errores de campo'),
      SC('nok', 4, 3, 'reunion-nueva-ok', 'Reunión programada'),
      SC('canc', 2, 5, 'reunion-cancelar', 'Cancelar con motivo'),
      D('mot', 3, 5, '¿Escribió el motivo?'),
      SC('cerr', 3, 6, 'reunion-cancelar-error', 'Error: escribí el motivo'),
      SC('rc', 4, 5, 'reuniones-canceladas', 'Reunión cancelada: se avisa a los inscriptos')
    ],
    edges: [
      X('esp', 'evac', 'sin espera', { s: ['t', 'b'] }), X('esp', 'cupo', ''), X('cupo', 'ofr', 'sí', { s: ['t', 'l'] }), X('cupo', 'sincupo', 'no', { s: ['b', 'l'] }), X('ofr', 'quitar', ''), X('sincupo', 'esp', '↺ espera que se libere un lugar', { s: ['b', 'b'], loop: true, dy: 90 }),
      X('reun', 'acc', ''), X('acc', 'real', 'consultar historial', { s: ['t', 'l'] }), X('acc', 'nueva', 'programar'), X('acc', 'canc', 'cancelar', { s: ['b', 'l'] }),
      X('nueva', 'val', ''), X('val', 'nok', 'sí'), X('val', 'nerr', 'no', { s: ['b', 't'] }), X('nerr', 'nueva', '↺ volver a completar', { s: ['l', 'b'], loop: true }),
      X('canc', 'mot', ''), X('mot', 'rc', 'sí'), X('mot', 'cerr', 'no', { s: ['b', 't'] }), X('cerr', 'canc', '↺ volver a escribir', { s: ['l', 'b'], loop: true })
    ]
  },
  {
    id: 'mesas-examen', title: 'Mesas de examen y cierre de acta',
    intro: `Agendar un llamado, armar el tribunal, mover o cancelar la mesa y cerrar el acta (reglas P13, P14 y P15). ${LEG}`,
    nodes: [
      SC('carga', 0, 0, 'mesas-carga', 'Cargando'),
      SC('error', 1, 0, 'mesas-error', 'Error con reintento'),
      SC('mesas', 0, 3, 'mesas', 'Mesas · agendadas'),
      D('acc', 1, 3, '¿Qué necesita?'),
      SC('nueva', 2, 1, 'mesa-nueva', 'Nuevo llamado'),
      D('v1', 3, 1, '¿Completó fecha y hora?'),
      SC('nerr', 3, 0, 'mesa-nueva-error', 'Errores de campo'),
      D('v2', 4, 1, '¿Fecha futura, hábil y sin feriado?', 'regla P13', { pendBy: ['fecha'] }),
      P('fecha', 4, 0, 'Fecha pasada, de fin de semana o feriado', 'regla P13', { route: '#mesas (diálogo Nuevo llamado)', state: 'Mensaje de rechazo cuando la fecha es pasada, cae en fin de semana o feriado' }, { routes: ['mesa-nueva-fecha-invalida'] }),
      SC('nok', 5, 1, 'mesa-nueva-ok', 'Llamado agendado sin tribunal'),
      SC('mesa', 2, 3, 'mesa', 'Mesa agendada'),
      SC('menu', 3, 3, 'mesa-menu', 'Más acciones'),
      D('acc2', 4, 3, '¿Qué acción elige?'),
      SC('rep', 5, 3, 'mesa-reprogramar', 'Reprogramar'),
      SC('dis', 6, 3, 'mesa-menu-cerrada', 'Con notas finales o cerrada: acciones deshabilitadas'),
      SC('canc', 5, 2, 'mesa-cancelar', 'Cancelar con motivo'),
      SC('cancok', 6, 2, 'mesa-cancelada', 'Mesa cancelada'),
      SC('trib', 5, 4, 'mesa-tribunal', 'Asignar tribunal'),
      D('t2', 6, 4, '¿Eligió al menos dos integrantes?'),
      SC('terr', 6, 5, 'mesa-tribunal-error', 'Error: elegí al menos dos'),
      SC('tok', 7, 4, 'mesa-tribunal-ok', 'Tribunal guardado'),
      SC('sint', 2, 6, 'mesa-sin-tribunal', 'Sin tribunal: Cerrar acta deshabilitado'),
      SC('acta', 2, 7, 'mesa-acta-lista', 'Acta lista para cerrar'),
      D('ok', 3, 7, '¿Mesa tomada y con notas cargadas?', 'regla P14', { pendBy: ['nt'] }),
      P('nt', 3, 8, 'Cerrar antes de tomar la mesa', 'regla P14', { route: '#mesa-N', state: 'Error EXAM_BOARD_NOT_YET_TAKEN al intentar cerrar el acta' }, { routes: ['mesa-cerrar-acta-error'] }),
      SC('cerrar', 4, 7, 'mesa-cerrar-acta', 'Confirmar Cerrar acta'),
      SC('cok', 5, 7, 'mesa-cerrar-acta-ok', 'Acta cerrada'),
      SC('cerr', 6, 7, 'mesa-cerrada', 'Mesa cerrada'),
      P('reab', 7, 7, 'Reabrir el acta con motivo', 'regla P14', { route: '#mesa-N', state: 'Reapertura del acta con motivo (INVALID_EXAM_BOARD_REOPEN_REASON si el motivo no es válido)' }, { routes: ['mesa-reabrir'] })
    ],
    edges: [
      X('mesas', 'carga', 'carga lenta', { s: ['t', 'b'] }), X('carga', 'error', 'falla'), X('mesas', 'acc', ''),
      X('acc', 'nueva', 'agendar', { s: ['t', 'l'] }), X('acc', 'mesa', 'abrir una mesa'), X('acc', 'sint', 'atender sin tribunal', { s: ['b', 'l'] }),
      X('nueva', 'v1', ''), X('v1', 'v2', 'sí'), X('v1', 'nerr', 'no', { s: ['t', 'b'] }), X('nerr', 'nueva', '↺ volver a completar', { s: ['l', 't'], loop: true }),
      X('v2', 'nok', 'sí'), X('v2', 'fecha', 'no', { s: ['t', 'b'] }), X('fecha', 'nueva', '↺ elegir otra fecha', { s: ['t', 't'], loop: true, dy: 100 }),
      X('mesa', 'menu', ''), X('menu', 'acc2', ''), X('acc2', 'rep', 'reprogramar'), X('acc2', 'canc', 'cancelar', { s: ['t', 'l'] }), X('acc2', 'trib', 'tribunal', { s: ['b', 'l'] }), X('rep', 'dis', 'con notas finales', {}), X('canc', 'cancok', ''),
      X('trib', 't2', ''), X('t2', 'tok', 'sí'), X('t2', 'terr', 'no', { s: ['b', 't'] }), X('terr', 'trib', '↺ volver a elegir', { s: ['l', 'b'], loop: true }),
      X('sint', 'trib', 'asigna tribunal', { s: ['r', 'l'], hold: false }),
      X('acta', 'ok', ''), X('ok', 'cerrar', 'sí'), X('ok', 'nt', 'no', { s: ['b', 't'] }), X('nt', 'acta', '↺ cargar notas y volver', { s: ['l', 'b'], loop: true }),
      X('cerrar', 'cok', ''), X('cok', 'cerr', ''), X('cerr', 'reab', ''), X('reab', 'acta', '↺ cierra otra vez', { s: ['b', 'b'], loop: true, dy: 110 })
    ]
  },
  {
    id: 'crm-embudo', title: 'CRM: interesados y etapas del embudo',
    intro: `Del resumen y el tablero a la ficha del interesado: etapa, responsable, contacto y marcado como perdido (reglas P4, P9 a P12). El prototipo tiene 6 etapas (Nuevo a Inscripto) más Perdido; la regla habla de 7 estados. ${LEG}`,
    nodes: [
      SC('nuevo', 2, 0, 'crm-interesado-nuevo', 'Nuevo interesado'),
      SC('nok', 3, 0, 'crm-interesado-nuevo-ok', 'Interesado registrado en Nuevo, sin asignar'),
      SC('res', 0, 2, 'crm-resumen', 'Resumen del embudo'),
      SC('tab', 1, 2, 'crm-tablero', 'Tablero por etapa'),
      SC('sinp', 1, 3, 'crm-tablero-sin-permiso', 'Tablero sin permiso'),
      SC('perd', 1, 1, 'crm-perdidos', 'Interesados perdidos'),
      SC('int', 2, 2, 'crm-interesados', 'Interesados'),
      SC('ficha', 3, 2, 'interesado', 'Ficha: Nuevo, sin asignar'),
      D('que', 4, 2, '¿Qué hace en la ficha?'),
      D('st', 5, 1, '¿La etapa es elegible a mano?', 'regla P9', { pendBy: ['stale'] }),
      SC('etapa', 6, 1, 'interesado-etapa', 'Cambio de etapa'),
      SC('insc', 6, 0, 'interesado-inscripto', 'Inscripto: etapa bloqueada'),
      P('stale', 7, 1, 'Seguimiento con versión vieja', 'regla P9', { route: '#interesado-N', state: 'Error PROSPECT_FOLLOW_UP_STALE al guardar un seguimiento desactualizado' }, { routes: ['interesado-version-vieja'] }),
      D('ow', 5, 2, '¿Ya lo atiende otra persona?', 'regla P11', { pendBy: ['yaasig'] }),
      SC('resp', 6, 2, 'interesado-responsable', 'Responsable asignado'),
      P('yaasig', 6, 3, 'Ya asignado o responsable no elegible', 'regla P11', { route: '#interesado-N', state: 'Errores PROSPECT_ALREADY_ASSIGNED o PROSPECT_ASSIGNEE_NOT_ELIGIBLE al asignar' }, { routes: ['interesado-ya-asignado'] }),
      SC('cont', 5, 4, 'interesado-contacto', 'Contacto registrado'),
      SC('pdlg', 5, 5, 'interesado-perdido-dialogo', 'Marcar como perdido'),
      D('mot', 6, 5, '¿Eligió un motivo?'),
      SC('perr', 6, 6, 'interesado-perdido-error', 'Error: elegí un motivo'),
      SC('pok', 7, 5, 'interesado-perdido-ok', 'Pasó a perdidos'),
      SC('perdf', 8, 5, 'interesado-perdido', 'Ficha de un perdido: etapa bloqueada'),
      P('auto', 8, 1, 'Automático: al iniciar la solicitud pasa a "Solicitud enviada"', 'regla P12', { route: '#interesado-N', state: 'Cambio automático de etapa APPLICATION_SUBMITTED cuando el prospecto inicia su solicitud' }, { routes: ['interesado-solicitud-automatica'] }),
      R('refing', 9, 1, 'Flujo "Solicitudes de ingreso" (aprobada: Inscripto)')
    ],
    edges: [
      X('res', 'tab', 'Tablero'), X('tab', 'perd', 'Perdidos', { s: ['t', 'b'] }), X('tab', 'sinp', 'rol sin acceso', { s: ['b', 't'] }), X('sinp', 'int', 'Ir a Interesados', { s: ['r', 'b'] }), X('tab', 'int', 'abre una tarjeta'),
      X('int', 'nuevo', 'Nuevo interesado', { s: ['t', 'b'] }), X('nuevo', 'nok', ''), X('int', 'ficha', 'abre un interesado'), X('ficha', 'que', ''),
      X('que', 'st', 'cambiar etapa', { s: ['t', 'l'] }), X('que', 'ow', 'asignar'), X('que', 'cont', 'contacto', { s: ['b', 'l'] }), X('que', 'pdlg', 'perdido', { s: ['b', 'l'] }),
      X('st', 'etapa', 'sí'), X('st', 'insc', 'no: Inscripto', { s: ['t', 'l'] }), X('etapa', 'stale', ''),
      X('ow', 'resp', 'sí'), X('ow', 'yaasig', 'no', { s: ['b', 't'] }),
      X('pdlg', 'mot', ''), X('mot', 'pok', 'sí'), X('mot', 'perr', 'no', { s: ['b', 't'] }), X('perr', 'pdlg', '↺ volver a elegir', { s: ['l', 'b'], loop: true }), X('pok', 'perdf', ''),
      X('stale', 'auto', ''), X('auto', 'refing', '')
    ]
  },
  {
    id: 'crm-tareas-presupuesto', title: 'CRM: mis tareas y presupuesto',
    intro: `Tareas de seguimiento del preceptor y presupuesto de difusión en solo lectura. ${LEG}`,
    nodes: [
      SC('tar', 0, 1, 'tareas', 'Mis tareas'),
      D('acc', 1, 1, '¿Qué hace con la tarea?'),
      R('refcrm', 2, 0, 'Flujo "CRM: interesados y etapas"'),
      SC('done', 2, 1, 'tareas-completada', 'Tarea completada'),
      P('vacio', 3, 1, 'Sin tareas pendientes (vacío)', 'estado vacío', { route: '#crm-mis-tareas', state: 'Vacío "No tenés tareas pendientes" cuando se completan todas' }, { routes: ['tareas-vacio'] }),
      SC('pres', 0, 3, 'presupuesto', 'Presupuesto · solo lectura'),
      D('perm', 1, 3, '¿Su rol puede cargar los topes?'),
      SC('q3', 2, 3, 'presupuesto-q3', 'Trimestre anterior'),
      P('cargar', 2, 4, 'Cargar presupuesto (Dirección)', 'regla a confirmar', { route: '#crm-presupuesto (rol Dirección)', state: 'Botón Cargar presupuesto habilitado para quien puede gestionarlo' }, { tipo: 'rule', routes: ['presupuesto-cargar'] })
    ],
    edges: [
      X('tar', 'acc', ''), X('acc', 'refcrm', 'abre el interesado', { s: ['t', 'l'] }), X('acc', 'done', 'completar'), X('done', 'vacio', 'última tarea'),
      X('pres', 'perm', ''), X('perm', 'q3', 'no (preceptor): cambia el período'), X('perm', 'cargar', 'sí', { s: ['b', 'l'] })
    ]
  },
  {
    id: 'ciclos-oferta', title: 'Oferta académica y ciclos',
    intro: `Alta de un ciclo: queda en borrador y recorre Borrador, Pendiente de aprobación y Aprobado o Rechazado (regla P18). El prototipo solo dibuja la creación en borrador. ${LEG}`,
    nodes: [
      SC('of', 0, 2, 'oferta', 'Oferta académica · carreras'),
      SC('cursos', 0, 4, 'oferta-cursos', 'Cursos'),
      SC('detc', 1, 4, 'oferta-detalle-curso', 'Curso con ciclo en borrador'),
      D('que', 1, 2, '¿Qué necesita?'),
      SC('det', 2, 0, 'oferta-detalle', 'Carrera con ciclos'),
      SC('detsin', 2, 1, 'oferta-detalle-sin-ciclos', 'Carrera sin ciclos'),
      SC('nuevo', 2, 2, 'ciclo-nuevo', 'Iniciar alta de ciclo'),
      D('v', 3, 2, '¿Completó carrera, nombre y fecha futura?'),
      SC('err', 3, 3, 'ciclo-nuevo-error', 'Errores de campo'),
      SC('ok', 4, 2, 'ciclo-nuevo-ok', 'Ciclo creado en borrador'),
      D('com', 5, 2, '¿Tiene comisiones y todas con preceptor?', 'regla P18', { pendBy: ['sincom'] }),
      P('sincom', 5, 3, 'No se puede enviar: ciclo sin comisiones o con comisiones sin preceptor', 'regla P18', { route: '#oferta-N', state: 'Errores CycleIncomplete y CourseCycleNotReady al enviar el ciclo a aprobación' }, { routes: ['ciclo-sin-comisiones'] }),
      P('env', 6, 2, 'Se envía: Pendiente de aprobación', 'regla P18', { route: '#oferta-N', state: 'Estado PENDING_APPROVAL del ciclo a la espera de Dirección' }, { routes: ['ciclo-pendiente'] }),
      D('apr', 7, 2, '¿Dirección aprueba?', 'regla P18', { pendBy: ['env'] }),
      P('rej', 7, 3, 'Rechazado con motivo', 'regla P18', { route: '#oferta-N', state: 'Estado REJECTED: el preceptor edita y reenvía' }, { routes: ['ciclo-rechazado'] }),
      E('fin', 8, 2, 'Aprobado: ciclo activo')
    ],
    edges: [
      X('of', 'que', ''), X('of', 'cursos', 'segmentado Cursos', { s: ['b', 't'] }), X('cursos', 'detc', ''),
      X('que', 'det', 'ver ciclos', { s: ['t', 'l'] }), X('que', 'detsin', 'carrera nueva', { s: ['t', 'l'] }), X('que', 'nuevo', 'iniciar alta'),
      X('nuevo', 'v', ''), X('v', 'ok', 'sí'), X('v', 'err', 'no', { s: ['b', 't'] }), X('err', 'nuevo', '↺ volver a completar', { s: ['l', 'b'], loop: true }),
      X('ok', 'com', ''), X('com', 'env', 'sí'), X('com', 'sincom', 'no', { s: ['b', 't'] }), X('sincom', 'ok', '↺ carga comisiones y reintenta', { s: ['b', 'b'], loop: true, dy: 90 }),
      X('env', 'apr', ''), X('apr', 'fin', 'sí'), X('apr', 'rej', 'no', { s: ['b', 't'] }), X('rej', 'ok', '↺ edita y reenvía', { s: ['l', 't'], loop: true, dy: 120 })
    ]
  },
  {
    id: 'periodos', title: 'Períodos lectivos',
    intro: `Crear un período exige que el año tenga feriados cargados; después se abre o cierra la inscripción y, al final, se cierra el período (regla P17). ${LEG}`,
    nodes: [
      SC('per', 0, 2, 'periodos', 'Períodos'),
      D('acc', 1, 2, '¿Qué hace?'),
      SC('nuevo', 2, 0, 'periodo-nuevo', 'Nuevo período'),
      D('v', 3, 0, '¿Completó nombre, fechas y rango válido?'),
      SC('err', 3, 1, 'periodo-nuevo-error', 'Errores de campo'),
      D('fer', 4, 0, '¿El año tiene feriados cargados?'),
      SC('ok', 5, 0, 'periodo-nuevo-ok', 'Período creado'),
      SC('sinf', 4, 1, 'periodo-sin-feriados', 'Año sin feriados: no se crea'),
      R('adm', 5, 1, 'Administración carga los feriados del año'),
      SC('ins', 2, 2, 'periodo-inscripcion', 'Inscripción abierta o cerrada a mano'),
      SC('cc', 2, 3, 'periodo-cerrar', 'Cerrar período: no se puede deshacer'),
      SC('cd', 3, 3, 'periodo-cerrado', 'Período cerrado'),
      SC('inf', 4, 3, 'periodos-infotip', 'Sin acciones en un período cerrado')
    ],
    edges: [
      X('per', 'acc', ''), X('acc', 'nuevo', 'crear', { s: ['t', 'l'] }), X('acc', 'ins', 'abrir o cerrar inscripción'), X('acc', 'cc', 'cerrar período', { s: ['b', 'l'] }),
      X('nuevo', 'v', ''), X('v', 'fer', 'sí'), X('v', 'err', 'no', { s: ['b', 't'] }), X('err', 'nuevo', '↺ volver a completar', { s: ['l', 'b'], loop: true }),
      X('fer', 'ok', 'sí'), X('fer', 'sinf', 'no', { s: ['b', 't'] }), X('sinf', 'adm', ''), X('adm', 'nuevo', '↺ reintenta con los feriados cargados', { s: ['b', 'b'], loop: true, dy: 90 }),
      X('cc', 'cd', ''), X('cd', 'inf', '')
    ]
  }
];
