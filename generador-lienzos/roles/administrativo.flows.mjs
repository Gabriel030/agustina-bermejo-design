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
    intro: `Qué hace el Administrativo al entrar: ataca los pendientes por urgencia o ve que está al día, usa las notificaciones (un pedido devuelto por Dirección lo lleva a Aprobaciones) y resuelve el aviso de términos. ${LEG}`,
    nodes: [
      SC('inicio', 0, 2, 'inicio', 'Inicio con pendientes por urgencia'),
      D('urg', 1, 2, '¿Qué atiende primero?'),
      R('asis', 2, 0, 'Solicitudes de asistencia, egresos por verificar o cuotas vencidas'),
      R('pend', 2, 1, 'Solicitudes de ingreso, constancias o cierres a aprobar'),
      SC('notif', 2, 2, 'inicio-notif', 'Campanita: pedido devuelto y términos'),
      R('apro', 3, 2, 'Aprobaciones: corrige y reenvía el pedido devuelto'),
      P('alerta', 2, 3, 'Alerta de feriados faltantes del año siguiente', 'regla AD15', { route: '#inicio', state: 'Aviso en Inicio cuando faltan feriados del año siguiente (60 días antes de fin de año); hoy solo se ve en Feriados' }),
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
      X('inicio', 'urg', ''), X('urg', 'asis', 'bloqueantes', { s: ['t', 'l'] }), X('urg', 'pend', 'con pendientes', { s: ['t', 'l'] }), X('urg', 'notif', 'campanita', {}),
      X('notif', 'apro', 'pedido devuelto'), X('urg', 'alerta', 'revisa el calendario', { s: ['b', 'l'] }),
      X('inicio', 'menu', 'abre un grupo', { s: ['b', 't'] }), X('menu', 'usr', '', {}), X('usr', 'perfil', 'Mi perfil'), X('perfil', 'perfilok', 'Aceptar términos'),
      X('inicio', 'terms', 'aviso de términos', { s: ['b', 'l'] }), X('terms', 'acepta', 'Aceptar'), X('terms', 'tarde', 'Más tarde', { s: ['b', 'b'] }), X('tarde', 'fin', ''),
      X('fin', 'inicio', '↺ vuelve a elegir', { s: ['b', 'b'], loop: true, dy: 120 })
    ]
  },
  {
    id: 'padron-alumnos', title: 'Padrón de alumnos',
    intro: `Del padrón a la ficha: alta con validación de campos, estados del alumno (regular, bloqueado por deuda, libre por inasistencias) e inscripción manual. La excepción de matrícula (AD19) no tiene pantalla. ${LEG}`,
    nodes: [
      SC('pad', 0, 2, 'alumnos', 'Padrón · activos'),
      SC('err', 0, 0, 'alumnos-error', 'El padrón no cargó'),
      SC('nuevo', 1, 3, 'alumnos-nuevo', 'Diálogo Nuevo alumno'),
      D('val', 2, 3, '¿Los datos son válidos?'),
      SC('verr', 2, 4, 'alumnos-nuevo-error', 'Errores de campo bajo cada dato'),
      SC('ficha', 2, 2, 'alumno-1', 'Ficha del alumno'),
      D('est', 3, 2, '¿En qué situación está el alumno?'),
      SC('bloq', 4, 1, 'alumno-7', 'Bloqueado por deuda'),
      SC('libre', 4, 3, 'alumno-12', 'Libre por inasistencias'),
      SC('insc', 3, 0, 'alumno-1-inscribir', 'Inscribir a materias'),
      D('deuda', 4, 0, '¿Tiene bloqueo por deuda?'),
      P('exc', 5, 1, 'Excepción de matrícula con motivo (Director o Administrativo)', 'regla AD19', { route: '#alumno-<id>', state: 'Acción Habilitar excepción de matrícula con motivo' }, { tipo: 'rule' }),
      SC('baja', 5, 3, 'alumno-1-baja', 'Dar de baja'),
      E('okinsc', 6, 0, 'Inscripto a las materias elegidas'),
      E('finbaja', 6, 3, 'Pasa a Bajas')
    ],
    edges: [
      X('pad', 'err', 'falla la carga', { s: ['t', 'b'] }), X('err', 'pad', '↺ Reintentar', { s: ['l', 'l'], loop: true, dy: 120 }),
      X('pad', 'nuevo', 'Nuevo alumno', { s: ['b', 'l'] }), X('nuevo', 'val', 'Crear alumno'), X('val', 'verr', 'no', { s: ['b', 't'] }), X('verr', 'nuevo', '↺ corrige los datos', { s: ['l', 'b'], loop: true }),
      X('val', 'ficha', 'sí', { s: ['t', 'b'] }), X('pad', 'ficha', 'abre un alumno', {}),
      X('ficha', 'est', ''), X('est', 'bloq', 'cuotas vencidas', { s: ['t', 'l'] }), X('est', 'libre', 'inasistencias', { s: ['b', 'l'] }),
      X('est', 'insc', 'regular', { s: ['t', 'b'] }), X('insc', 'deuda', ''), X('deuda', 'okinsc', 'no', { s: ['t', 't'] }), X('deuda', 'exc', 'sí', { s: ['b', 'l'] }),
      X('bloq', 'exc', 'excepción', { s: ['r', 't'] }), X('libre', 'baja', 'baja', {}), X('baja', 'finbaja', '')
    ]
  },
  {
    id: 'personal-preceptores', title: 'Personal y preceptores',
    intro: `Alta y ficha del personal, asignación de comisiones con control de conflicto de horario (AD17), cobertura de preceptoría y licencias con reemplazo. ${LEG}`,
    nodes: [
      SC('lista', 0, 2, 'personal', 'Personal · activos'),
      SC('nuevo', 0, 4, 'personal-nuevo', 'Alta de personal'),
      SC('ficha', 1, 2, 'personal-1', 'Ficha del docente'),
      SC('asig', 2, 2, 'personal-asignar', 'Asignar comisión'),
      D('solapa', 3, 2, '¿Se solapa con otra comisión del docente?'),
      P('conf', 4, 1, 'Error INSTRUCTOR_SCHEDULE_CONFLICT al asignar', 'regla AD17', { route: '#personal-<id>', state: 'Error en el diálogo cuando el docente tiene comisiones solapadas' }),
      E('ok', 4, 3, 'Comisión asignada al docente'),
      SC('baja', 1, 4, 'personal-baja', 'Dar de baja al personal'),
      SC('prec', 0, 0, 'preceptores', 'Cobertura de preceptoría'),
      D('cob', 1, 0, '¿La carrera tiene preceptor activo?'),
      SC('sin', 2, 0, 'preceptores-asignar', 'Asignar preceptor'),
      SC('lic', 3, 0, 'preceptores-licencias', 'Licencias y reemplazos'),
      SC('licn', 4, 0, 'preceptores-licencia-nueva', 'Registrar licencia con reemplazo')
    ],
    edges: [
      X('lista', 'ficha', 'abre una persona'), X('lista', 'nuevo', 'Nuevo personal', { s: ['b', 't'] }), X('nuevo', 'lista', '↺ vuelve al listado', { s: ['r', 'b'], loop: true }),
      X('ficha', 'asig', 'Asignar comisión'), X('asig', 'solapa', 'Asignar'), X('solapa', 'conf', 'sí', { s: ['t', 'l'] }), X('conf', 'asig', '↺ elige otra comisión', { s: ['t', 't'], loop: true, dy: 90 }),
      X('solapa', 'ok', 'no', { s: ['b', 'l'] }), X('ficha', 'baja', 'Dar de baja', { s: ['b', 't'] }),
      X('prec', 'cob', ''), X('cob', 'sin', 'no, sin preceptor'), X('cob', 'lic', 'sí', { s: ['t', 't'] }), X('sin', 'lic', ''), X('lic', 'licn', 'Registrar licencia')
    ]
  },
  {
    id: 'comunicaciones-invitaciones', title: 'Comunicaciones e invitaciones',
    intro: `Envíos masivos con borrador y confirmación, y oleadas de invitaciones por mail para alumnos importados con pausa y reanudación. El origen de las oleadas es la importación inicial, que no tiene pantalla en este rol. ${LEG}`,
    nodes: [
      SC('lista', 0, 1, 'comunicaciones', 'Comunicaciones · envíos'),
      SC('nuevo', 1, 1, 'comunicaciones-nuevo', 'Nuevo envío'),
      SC('borr', 2, 1, 'comunicaciones-borrador', 'Borrador sin confirmar'),
      D('conf', 3, 1, '¿Confirma el envío?'),
      SC('det', 4, 1, 'comunicacion-1', 'Envío completado: entregados, leídos, fallidos'),
      SC('inv', 0, 3, 'invitaciones', 'Invitaciones · oleadas'),
      P('imp', 0, 4, 'Lote de la importación inicial que origina la oleada', 'importación inicial', { route: '#importacion-inicial', state: 'Pantalla de importación inicial con lotes y deshacer' }),
      SC('nueva', 1, 3, 'invitaciones-nueva', 'Nueva oleada'),
      SC('ol', 2, 3, 'invitacion-1', 'Oleada completada'),
      D('pausa', 3, 3, '¿Hay que frenar el envío?'),
      SC('paus', 4, 3, 'invitacion-4', 'Oleada pausada'),
      E('fin', 5, 3, 'Los alumnos activan su cuenta')
    ],
    edges: [
      X('lista', 'nuevo', 'Nuevo envío'), X('nuevo', 'borr', 'Guardar'), X('borr', 'conf', ''), X('conf', 'det', 'sí'), X('conf', 'lista', '↺ no: queda en borrador', { s: ['t', 't'], loop: true, dy: 100 }),
      X('imp', 'inv', 'lote importado', { s: ['t', 'b'] }), X('inv', 'nueva', 'Nueva oleada'), X('nueva', 'ol', ''), X('ol', 'pausa', ''), X('pausa', 'paus', 'sí'), X('pausa', 'fin', 'no', { s: ['b', 'b'] }),
      X('paus', 'ol', '↺ Reanudar oleada', { s: ['b', 'b'], loop: true, dy: 110 })
    ]
  },
  {
    id: 'solicitudes-inscripciones', title: 'Solicitudes, listas de espera y alumnos en riesgo',
    intro: `Cada solicitud se aprueba o se rechaza con motivo; la lista de espera ofrece el cupo; las solicitudes de asistencia llevan adjunto; los alumnos en riesgo se vigilan por el máximo de inasistencias. ${LEG}`,
    nodes: [
      SC('ing', 0, 0, 'solicitudes-ingreso', 'Solicitudes de ingreso'),
      D('dec', 1, 0, '¿Qué resuelve?'),
      SC('ok', 2, 0, 'solicitudes-ingreso-aprobada', 'Aprobada: pasa al historial'),
      SC('no', 2, 1, 'solicitudes-ingreso-rechazar', 'Rechazo con motivo'),
      SC('esp', 0, 3, 'listas-espera', 'Listas de espera'),
      SC('ofre', 1, 3, 'listas-espera-ofrecida', 'Cupo ofrecido al alumno'),
      D('acepta', 2, 3, '¿El alumno acepta antes del vencimiento?'),
      P('venc', 3, 4, 'Oferta vencida: el cupo pasa al siguiente en espera', 'vencimiento de la oferta', { route: '#listas-espera', state: 'Estado de oferta vencida y promoción del siguiente' }),
      E('insc', 3, 3, 'Se inscribe a la comisión'),
      SC('asi', 0, 5, 'solicitudes-asistencia', 'Solicitudes de asistencia'),
      SC('adj', 1, 5, 'solicitudes-asistencia-adjunto', 'Adjunto del pedido'),
      SC('rech', 2, 5, 'solicitudes-asistencia-rechazar', 'Rechazo con motivo'),
      SC('riesgo', 3, 5, 'en-riesgo', 'Alumnos en riesgo')
    ],
    edges: [
      X('ing', 'dec', ''), X('dec', 'ok', 'Aprobar'), X('dec', 'no', 'Rechazar', { s: ['b', 'l'] }), X('no', 'ing', '↺ el historial conserva el motivo', { s: ['b', 'b'], loop: true, dy: 90 }),
      X('esp', 'ofre', 'Ofrecer cupo'), X('ofre', 'acepta', ''), X('acepta', 'insc', 'sí'), X('acepta', 'venc', 'no', { s: ['b', 'l'] }), X('venc', 'esp', '↺ ofrece al siguiente', { s: ['b', 'b'], loop: true, dy: 110 }),
      X('asi', 'adj', 'Ver adjunto'), X('adj', 'rech', 'Rechazar'), X('adj', 'riesgo', 'Aprobar y revisar riesgo', { s: ['b', 'b'] })
    ]
  },
  {
    id: 'crm-presupuesto', title: 'CRM y presupuesto',
    intro: `Seguimiento comercial del interesado desde el tablero hasta la inscripción o el cierre como perdido; el presupuesto es de solo lectura. ${LEG}`,
    nodes: [
      SC('res', 0, 1, 'crm-resumen', 'Resumen del CRM'),
      D('perm', 1, 1, '¿Tiene permiso para el tablero?'),
      SC('tab', 2, 1, 'crm-tablero', 'Tablero por etapas'),
      SC('sinp', 2, 0, 'crm-tablero-sin-permiso', 'Sin permiso para el tablero'),
      SC('lista', 0, 3, 'crm-interesados', 'Interesados'),
      SC('nuevo', 1, 4, 'crm-interesados-nuevo', 'Nuevo interesado'),
      SC('ficha', 1, 3, 'interesado-1', 'Ficha del interesado'),
      D('res2', 2, 3, '¿Qué pasó con el interesado?'),
      SC('cont', 3, 2, 'interesado-1-contacto', 'Registrar contacto'),
      SC('perd', 3, 4, 'interesado-1-perdido', 'Marcar como perdido'),
      SC('tarea', 4, 2, 'crm-mis-tareas', 'Mis tareas de seguimiento'),
      E('insc', 4, 3, 'Se inscribe: pasa al padrón'),
      SC('pre', 0, 5, 'crm-presupuesto', 'Presupuesto (solo lectura)')
    ],
    edges: [
      X('res', 'perm', 'abre el tablero'), X('perm', 'tab', 'sí'), X('perm', 'sinp', 'no', { s: ['t', 'l'] }),
      X('lista', 'ficha', 'abre uno'), X('lista', 'nuevo', 'Nuevo interesado', { s: ['b', 't'] }), X('ficha', 'res2', ''),
      X('res2', 'cont', 'sigue en contacto', { s: ['t', 'l'] }), X('cont', 'tarea', 'genera tarea'), X('tarea', 'ficha', '↺ vuelve al seguimiento', { s: ['t', 't'], loop: true, dy: 100 }),
      X('res2', 'insc', 'se inscribe', {}), X('res2', 'perd', 'se pierde', { s: ['b', 'l'] })
    ]
  },
  {
    id: 'oferta-academica', title: 'Oferta académica: carreras, materias y ciclos',
    intro: `Alta de materia y de ciclo. El ciclo se envía solo con comisiones y con preceptor, queda pendiente hasta que Dirección lo apruebe y, si lo rechaza, se corrige y se reenvía (AD16). La materia hoy se crea en un solo diálogo: el asistente de 4 pasos no está dibujado. ${LEG}`,
    nodes: [
      SC('ban', 0, 1, 'gestion-academica', 'Banco de materias'),
      SC('crear', 1, 0, 'gestion-academica-crear', 'Menú Crear'),
      SC('mat', 1, 1, 'gestion-academica-materia-nueva', 'Diálogo Nueva materia'),
      D('val', 2, 1, '¿Los datos de la materia son válidos?'),
      SC('merr', 2, 2, 'gestion-academica-materia-error', 'Errores de campo'),
      P('wiz', 3, 0, 'Asistente de alta de materia en 4 pasos', 'asistente de 4 pasos', { route: '#nueva-materia', state: 'Asistente de 4 pasos para crear una materia; hoy es un diálogo de un paso' }),
      SC('car', 0, 3, 'oferta-c1', 'Carrera: ciclos y plan'),
      SC('cic', 1, 3, 'oferta-c1-ciclo', 'Iniciar alta de ciclo (borrador)'),
      D('coms', 2, 3, '¿El ciclo tiene comisiones?'),
      P('inc', 2, 4, 'No se puede enviar: el ciclo no tiene comisiones', 'regla AD16', { route: '#oferta-<id>', state: 'Error CycleIncomplete: el ciclo no tiene comisiones' }),
      D('prec', 3, 3, '¿Todas las comisiones tienen preceptor?'),
      P('nready', 3, 4, 'No se puede enviar: comisiones sin preceptor', 'regla AD16', { route: '#oferta-<id>', state: 'Error CourseCycleNotReady' }),
      P('pend', 4, 3, 'Ciclo pendiente de aprobación de Dirección', 'regla AD16', { route: '#oferta-<id>', state: 'Ciclo en PENDING_APPROVAL, solo lectura hasta la decisión' }),
      D('dir', 5, 3, '¿Qué decide Dirección?', 'regla AD16', { pendBy: ['pend'] }),
      E('apr', 6, 2, 'Ciclo aprobado: activo al comenzar'),
      P('rej', 6, 4, 'Ciclo rechazado con motivo', 'regla AD16', { route: '#oferta-<id>', state: 'Ciclo REJECTED con el motivo; se edita y se reenvía' })
    ],
    edges: [
      X('ban', 'crear', 'Crear', { s: ['t', 'b'] }), X('ban', 'mat', 'Nueva materia'), X('mat', 'val', 'Crear materia'), X('val', 'merr', 'no', { s: ['b', 't'] }), X('merr', 'mat', '↺ corrige los datos', { s: ['l', 'b'], loop: true }),
      X('val', 'wiz', 'sí', { s: ['t', 'l'] }),
      X('car', 'cic', 'Iniciar alta de ciclo'), X('cic', 'coms', 'Enviar a aprobación'), X('coms', 'inc', 'no', { s: ['b', 't'] }), X('inc', 'cic', '↺ agrega comisiones', { s: ['l', 'b'], loop: true }),
      X('coms', 'prec', 'sí'), X('prec', 'nready', 'no', { s: ['b', 't'] }), X('nready', 'cic', '↺ asigna preceptor', { s: ['b', 'b'], loop: true, dy: 110 }),
      X('prec', 'pend', 'sí'), X('pend', 'dir', ''), X('dir', 'apr', 'aprueba', { s: ['t', 'l'] }), X('dir', 'rej', 'rechaza', { s: ['b', 'l'] }), X('rej', 'cic', '↺ corrige y reenvía', { s: ['b', 'b'], loop: true, dy: 170 })
    ]
  },
  {
    id: 'mesas-examen', title: 'Mesas de examen',
    intro: `Del llamado agendado al acta cerrada. El acta recién se cierra desde la fecha del examen; una mesa con notas finales no se reprograma ni se cancela. ${LEG}`,
    nodes: [
      SC('lista', 0, 2, 'mesas', 'Mesas agendadas'),
      SC('nueva', 0, 0, 'mesas-nueva', 'Nuevo llamado'),
      D('fecha', 1, 0, '¿La fecha es hábil (no feriado ni fuera del período)?'),
      P('fer', 2, 0, 'Error por fecha en feriado o fuera de período', 'regla AD14', { route: '#mesas', state: 'Error al agendar un llamado en feriado o fuera del período' }),
      D('llego', 1, 2, '¿Llegó la fecha del examen?'),
      SC('antes', 2, 1, 'mesa-1', 'Acta no disponible hasta el examen'),
      SC('lista2', 2, 3, 'mesa-2', 'Lista para cerrar acta'),
      SC('trib', 3, 4, 'mesa-2-tribunal', 'Cambiar tribunal'),
      SC('cerrar', 3, 3, 'mesa-2-cerrar', 'Cerrar acta'),
      SC('cer', 4, 3, 'mesas-cerradas', 'Mesa cerrada'),
      D('notas', 3, 2, '¿Ya tiene notas finales?'),
      E('bloq', 4, 2, 'Reprogramar y cancelar quedan deshabilitados con el motivo')
    ],
    edges: [
      X('nueva', 'fecha', 'Agendar llamado'), X('fecha', 'fer', 'no'), X('fer', 'nueva', '↺ elige otra fecha', { s: ['t', 't'], loop: true, dy: 90 }), X('fecha', 'lista', 'sí', { s: ['b', 't'] }),
      X('lista', 'llego', ''), X('llego', 'antes', 'no', { s: ['t', 'l'] }), X('antes', 'llego', '↺ espera a la fecha', { s: ['b', 'r'], loop: true, dy: 60 }),
      X('llego', 'lista2', 'sí', { s: ['b', 'l'] }), X('lista2', 'notas', ''), X('notas', 'bloq', 'sí'), X('lista2', 'trib', 'Cambiar tribunal', { s: ['b', 'l'] }), X('lista2', 'cerrar', 'Cerrar acta'), X('cerrar', 'cer', '')
    ]
  },
  {
    id: 'cierres-comision', title: 'Cierres de comisión',
    intro: `El cierre solo se aprueba con todas las notas cargadas y confirmado por el docente después del fin del período; si no, se devuelve con motivo. Reabrir una comisión cerrada es de Dirección (AD18). ${LEG}`,
    nodes: [
      SC('lista', 0, 2, 'cierres', 'Cierres de comisión'),
      D('est', 1, 2, '¿En qué estado está el cierre?'),
      SC('pend', 2, 0, 'cierre-3', 'Pendiente: faltan notas'),
      P('noconf', 3, 0, 'Cierre bloqueado: el docente no confirmó o el período no terminó', 'regla AD18', { route: '#cierre-<id>', state: 'Mensajes CLOSURE_NOT_CONFIRMED y CLOSURE_BEFORE_TERM_END' }),
      SC('rev', 2, 2, 'cierre-1', 'Para aprobar: notas completas'),
      D('dec', 3, 2, '¿Qué resuelve?'),
      SC('dev', 4, 1, 'cierre-1-devolver', 'Devolver al docente'),
      SC('apr', 4, 3, 'cierre-1-aprobar', 'Aprobar cierre'),
      SC('cer', 2, 4, 'cierre-4', 'Cerrada: solo Dirección reabre'),
      SC('reab', 3, 4, 'cierre-7', 'Reabierta por Dirección'),
      P('motivo', 4, 4, 'Reabrir con motivo de al menos 10 caracteres', 'regla AD18', { route: '#cierre-<id>', state: 'Diálogo de reapertura con motivo mínimo' })
    ],
    edges: [
      X('lista', 'est', ''), X('est', 'pend', 'pendiente', { s: ['t', 'l'] }), X('pend', 'noconf', 'intenta aprobar'), X('est', 'rev', 'para aprobar'), X('est', 'cer', 'cerrada', { s: ['b', 'l'] }),
      X('rev', 'dec', ''), X('dec', 'dev', 'Devolver', { s: ['t', 'l'] }), X('dec', 'apr', 'Aprobar', { s: ['b', 'l'] }), X('dev', 'lista', '↺ el docente corrige y vuelve a confirmar', { s: ['t', 't'], loop: true, dy: 100 }),
      X('apr', 'cer', '', { s: ['b', 'r'] }), X('cer', 'reab', 'Dirección reabre'), X('reab', 'motivo', ''), X('reab', 'lista', '↺ se vuelve a cerrar', { s: ['b', 'b'], loop: true, dy: 100 })
    ]
  },
  {
    id: 'periodos-feriados', title: 'Períodos y feriados',
    intro: `Un período solo se crea si el año tiene al menos 5 feriados cargados (HOLIDAYS_NOT_LOADED_FOR_YEAR); cuando faltan los del año siguiente, una alerta avisa con tiempo (reglas AD14 y AD15). ${LEG}`,
    nodes: [
      SC('per', 0, 2, 'periodos', 'Períodos'),
      SC('nuevo', 1, 2, 'periodos-nuevo', 'Nuevo período'),
      D('fer', 2, 2, '¿El año tiene 5 o más feriados cargados?'),
      P('bloq', 3, 1, 'Error HOLIDAYS_NOT_LOADED_FOR_YEAR: faltan cargar los feriados de ese año', 'regla AD14', { route: '#periodos', state: 'Error al crear el período o la cohorte de un año sin feriados' }),
      SC('ok', 3, 3, 'periodo-5', 'Período creado (próximo)'),
      SC('fal', 0, 0, 'feriados-2027', 'Alerta: faltan los feriados de 2027'),
      SC('fer26', 1, 0, 'feriados', 'Calendario y tabla de feriados'),
      SC('dia', 2, 0, 'feriados-dia', 'Día elegido'),
      SC('add', 2, 1, 'feriados-nuevo', 'Agregar feriado'),
      D('cuenta', 4, 0, '¿Ya hay 5 o más feriados del año?'),
      E('sig', 5, 0, 'Se puede crear el período y la cohorte'),
      D('vent', 0, 4, '¿Faltan 60 días o menos para fin de año?', 'regla AD15', { tipo: 'rule' }),
      E('aviso', 1, 4, 'Aviso diario hasta cargar los feriados del año siguiente')
    ],
    edges: [
      X('per', 'nuevo', 'Nuevo período'), X('nuevo', 'fer', 'Crear'), X('fer', 'bloq', 'no', { s: ['t', 'l'] }), X('fer', 'ok', 'sí', { s: ['b', 'l'] }), X('bloq', 'fal', 'Ir a feriados', { s: ['t', 'r'] }),
      X('fal', 'fer26', 'Ir a 2027'), X('fer26', 'dia', 'elige un día'), X('dia', 'add', 'Agregar feriado', { s: ['b', 't'] }), X('add', 'cuenta', '', { s: ['r', 'b'] }), X('cuenta', 'fer26', '↺ sigue cargando', { s: ['t', 't'], loop: true, dy: 100 }), X('cuenta', 'sig', 'sí'),
      X('sig', 'nuevo', '↺ reintenta crear el período', { s: ['b', 'b'], loop: true, dy: 150 }),
      X('vent', 'aviso', 'sí'), X('aviso', 'fer26', 'carga feriados', { s: ['t', 'b'] })
    ]
  },
  {
    id: 'cuentas-cobranza', title: 'Cuentas de alumnos y cobranza',
    intro: `Del estado de cuenta al cobro: pago en efectivo con fecha de hasta 5 días atrás (AD6), recordatorio al alumno y revisión del comprobante de transferencia (AD7), que no tiene pantalla en este rol. ${LEG}`,
    nodes: [
      SC('fac', 0, 2, 'facturacion', 'Estado de cuenta'),
      SC('carga', 0, 0, 'facturacion-carga', 'Cargando'),
      SC('error', 0, 4, 'facturacion-error', 'Error de conexión'),
      SC('cta', 1, 2, 'cuenta-7', 'Cuenta con cuotas vencidas'),
      D('acc', 2, 2, '¿Qué hace con la cuota vencida?'),
      SC('rec', 3, 0, 'cuenta-7-recordatorio', 'Recordatorio enviado'),
      SC('pago', 3, 2, 'cuenta-7-pago', 'Registrar pago en efectivo'),
      D('fecha', 4, 2, '¿La fecha de pago es de hasta 5 días atrás?'),
      SC('perr', 4, 3, 'cuenta-7-pago-error', 'Errores de campo'),
      E('okp', 5, 2, 'Pago registrado: baja la deuda'),
      P('comp', 3, 4, 'Revisar comprobante de transferencia', 'regla AD7', { route: '#verificacion-<id>', state: 'Revisión del comprobante: aprobar total o parcial, rechazar por fecha o monto, sospecha de duplicado; el alumno reenvía' }),
      SC('fin', 5, 4, 'financiero', 'Financiero: cobranza y emisión')
    ],
    edges: [
      X('carga', 'fac', '', { s: ['b', 't'] }), X('fac', 'error', 'falla', { s: ['b', 't'] }), X('error', 'fac', '↺ Reintentar', { s: ['l', 'l'], loop: true, dy: 100 }),
      X('fac', 'cta', 'abre una cuenta'), X('cta', 'acc', ''), X('acc', 'rec', 'Enviar recordatorio', { s: ['t', 'l'] }), X('acc', 'pago', 'Registrar pago'), X('acc', 'comp', 'transferencia', { s: ['b', 'l'] }),
      X('pago', 'fecha', 'Guardar'), X('fecha', 'okp', 'sí'), X('fecha', 'perr', 'no', { s: ['b', 't'] }), X('perr', 'pago', '↺ corrige la fecha', { s: ['l', 'b'], loop: true }),
      X('comp', 'cta', '↺ el alumno reenvía si se rechaza', { s: ['b', 'b'], loop: true, dy: 100 }), X('okp', 'fin', '', { s: ['b', 't'] })
    ]
  },
  {
    id: 'emision-corridas', title: 'Emisión mensual y corridas',
    intro: `La corrida nocturna emite y los fallidos se reintentan: solos en la ventana 06:00–22:00 con espera creciente (1, 3, 6, 12 y 24 h, hasta 5 veces) o a mano; mientras corre no se puede emitir ni reintentar (reglas AD1 a AD5). ${LEG}`,
    nodes: [
      SC('em', 0, 2, 'emision-mensual', 'Emisión mensual · sin corrida'),
      SC('sim', 0, 4, 'emision-mensual-simular', 'Simular emisión (solo vista previa)'),
      D('modo', 1, 2, '¿Qué modo de emisión tiene el instituto?', 'regla AD1', { tipo: 'rule', pendBy: ['borr'] }),
      P('borr', 2, 1, 'Modo revisión: la corrida queda en borradores para aprobar o descartar', 'regla AD1', { route: '#emision-mensual', state: 'Pantalla de borradores con aprobar o descartar; el valor sembrado es REVISIÓN', tipo: 'rule' }),
      SC('curso', 2, 3, 'emision-mensual-en-curso', 'Corrida en curso: no se puede emitir ni reintentar'),
      D('res', 3, 2, '¿Cómo terminó la corrida?'),
      SC('ok', 4, 0, 'corrida-30', 'Completada sin errores'),
      SC('fail', 4, 2, 'emision-mensual-fallida', 'Con fallidos'),
      SC('det', 5, 2, 'corrida-29', 'Corrida con 4 ítems fallidos'),
      D('auto', 6, 1, '¿Se reintenta solo?'),
      P('ventana', 7, 0, 'Reintento automático en ventana 06:00–22:00 con espera de 1, 3, 6, 12 y 24 h', 'regla AD3', { route: '#corrida-<id>', state: 'Próximo reintento programado y contador de intentos' }),
      SC('manual', 6, 3, 'corrida-29-reintento', 'Reintentar fallidos (manual)'),
      D('agot', 7, 3, '¿Se resolvió?'),
      P('exh', 8, 3, 'Reintentos agotados: RETRIES_EXHAUSTED', 'regla AD3', { route: '#corrida-<id>', state: 'Ítem en RETRIES_EXHAUSTED; solo queda el reintento manual' }),
      SC('simu', 1, 4, 'simulador', 'Simulador de cuota'),
      P('man', 2, 4, 'Emisión manual: exige simular antes y solo del mes en curso', 'regla AD5', { route: '#simulador', state: 'Errores MANUAL_ISSUANCE_REQUIRES_SIMULATION y MANUAL_ISSUANCE_OUTSIDE_CURRENT_MONTH' })
    ],
    edges: [
      X('em', 'sim', 'Simular emisión', { s: ['b', 't'] }), X('em', 'modo', ''), X('modo', 'borr', 'revisión', { s: ['t', 'l'] }), X('modo', 'curso', 'directo: la corrida corre', { s: ['b', 'l'] }),
      X('curso', 'res', 'termina'), X('res', 'ok', 'sin errores', { s: ['t', 'l'] }), X('res', 'fail', 'con errores'), X('fail', 'det', 'abre la corrida'),
      X('det', 'auto', '', { s: ['r', 'l'] }), X('auto', 'ventana', 'sí', { s: ['t', 'l'] }), X('ventana', 'det', '↺ reintenta hasta 5 veces', { s: ['t', 't'], loop: true, dy: 80 }),
      X('auto', 'manual', 'no / agotado', { s: ['b', 'l'] }), X('manual', 'agot', ''), X('agot', 'exh', 'no'), X('agot', 'ok', 'sí', { s: ['t', 'r'] }), X('exh', 'manual', '↺ Reintentar ahora', { s: ['b', 'b'], loop: true, dy: 100 }),
      X('simu', 'man', 'Emitir'), X('sim', 'simu', '', { s: ['r', 'l'] })
    ]
  },
  {
    id: 'bloqueo-deuda', title: 'Bloqueo por deuda y habilitaciones',
    intro: `La regla de bloqueo la define Dirección: el Administrativo pide el cambio y solicita habilitaciones puntuales, que aprueba el Director (AD10, AD11 y AD13). Revocar una habilitación otorgada por Director o Subdirector solo lo hacen ellos. ${LEG}`,
    nodes: [
      SC('regla', 0, 1, 'bloqueo-deuda', 'Regla vigente y alumnos bloqueados'),
      SC('pedir', 1, 0, 'bloqueo-deuda-pedir', 'Pedir cambio · Editar'),
      SC('rev', 2, 0, 'bloqueo-deuda-revisar', 'Revisar cambios: Hoy / Nuevo / Diferencia'),
      D('uno', 3, 0, '¿Ya hay una propuesta abierta de este tema?'),
      R('dir', 4, 0, 'Dirección aprueba o devuelve (ver Aprobaciones)'),
      SC('alu', 0, 3, 'alumno-7', 'Alumno bloqueado'),
      SC('cta', 1, 3, 'cuenta-7', 'Cuenta con 3 cuotas vencidas'),
      D('hab', 2, 3, '¿Tiene habilitación activa y el período sigue en curso?'),
      P('ped', 3, 3, 'Solicitar habilitación: queda como pedido para el Director', 'regla AD10', { route: '#alumno-<id>', state: 'Acción Solicitar habilitación que genera un pedido en Aprobaciones; el Director la registra' }),
      P('dup', 3, 4, 'Error DEBT_BLOCK_EXCEPTION_ALREADY_ACTIVE o TERM_ALREADY_ENDED', 'regla AD10', { route: '#alumno-<id>', state: 'Mensajes de habilitación ya activa y de período terminado' }),
      D('rev2', 4, 3, '¿La otorgó el Director o el Subdirector?', 'regla AD11', { pendBy: ['ped'] }),
      P('solo', 5, 2, 'Solo ellos pueden revocarla', 'regla AD11', { route: '#alumno-<id>', state: 'Error DEBT_BLOCK_EXCEPTION_GRANTED_BY_DIRECTOR al intentar revocar' }),
      E('rev3', 5, 4, 'Puede revocarla el Administrativo')
    ],
    edges: [
      X('regla', 'pedir', 'Pedir cambio', { s: ['t', 'l'] }), X('pedir', 'rev', 'Revisar cambios'), X('rev', 'uno', 'Enviar'), X('uno', 'dir', 'no'), X('uno', 'pedir', '↺ sí: edita la abierta o la retira', { s: ['t', 't'], loop: true, dy: 100 }),
      X('regla', 'alu', 'abre un alumno', { s: ['b', 't'] }), X('alu', 'cta', 'Ver cuenta'), X('cta', 'hab', ''), X('hab', 'ped', 'no'), X('hab', 'dup', 'sí', { s: ['b', 'l'] }), X('ped', 'rev2', ''),
      X('rev2', 'solo', 'sí', { s: ['t', 'l'] }), X('rev2', 'rev3', 'no', { s: ['b', 'l'] })
    ]
  },
  {
    id: 'precios-descuentos-avisos', title: 'Precios, descuentos, avisos y medios de pago',
    intro: `El Administrativo consulta y propone; Dirección aprueba. Toda propuesta pasa por Editar y Revisar cambios (Hoy / Nuevo / Diferencia), se envía con motivo y hay una sola abierta por tema; si la rechazan se corrige y se reenvía, o se retira (AD13). Los medios de pago son solo lectura. ${LEG}`,
    nodes: [
      SC('pre', 0, 1, 'precios', 'Precios'),
      SC('det', 1, 1, 'precio-1', 'Precio con propuesta de cambio'),
      SC('ed', 2, 1, 'precio-1-pedir', 'Paso 1: Editar'),
      D('cambio', 3, 1, '¿Modificó algún dato?'),
      SC('rev', 4, 1, 'precio-1-revisar', 'Paso 2: Revisar cambios'),
      D('abierta', 5, 1, '¿Hay otra propuesta abierta del mismo tema?', 'regla AD13', { pendBy: ['unaabierta'] }),
      P('unaabierta', 5, 2, 'Una sola propuesta abierta por tema', 'regla AD13', { route: '#precio-<id>', state: 'Mensaje cuando ya hay una propuesta abierta del mismo tema' }),
      R('dir', 6, 1, 'Dirección decide en Aprobaciones'),
      SC('desc', 0, 3, 'descuentos', 'Descuentos · catálogo'),
      SC('dd', 1, 3, 'descuento-1-pedir', 'Proponer cambio de descuento'),
      SC('rec', 0, 4, 'recordatorios', 'Recordatorios de pago'),
      SC('rp', 1, 4, 'recordatorios-pedir', 'Pedir cambio de un aviso'),
      SC('mp', 2, 4, 'medios-de-pago', 'Medios de pago (solo lectura)')
    ],
    edges: [
      X('pre', 'det', 'abre un precio'), X('det', 'ed', 'Proponer cambio'), X('ed', 'cambio', 'Revisar cambios'), X('cambio', 'ed', '↺ no: botón deshabilitado', { s: ['t', 't'], loop: true, dy: 90 }),
      X('cambio', 'rev', 'sí'), X('rev', 'abierta', 'Enviar a Dirección'), X('abierta', 'unaabierta', 'sí', { s: ['b', 't'] }), X('abierta', 'dir', 'no'),
      X('unaabierta', 'ed', '↺ edita o retira la abierta', { s: ['b', 'b'], loop: true, dy: 100 }), X('dir', 'ed', '↺ devuelto: corrige y reenvía', { s: ['b', 'b'], loop: true, dy: 160 }),
      X('desc', 'dd', 'Proponer cambio'), X('dd', 'rev', 'Revisar cambios', { s: ['t', 'b'] }), X('rec', 'rp', 'Pedir cambio'), X('rp', 'mp', 'Pedir cambio'), X('rp', 'rev', 'Revisar cambios', { s: ['t', 'b'] })
    ]
  },
  {
    id: 'aprobaciones-credito', title: 'Aprobaciones, notas de crédito y reembolsos',
    intro: `Lo que el Administrativo pide a Dirección y cómo sigue. Una nota de crédito pedida por el Administrativo va a aprobación del Director y no vence; el reembolso exige no tener deuda vencida y el mismo medio del pago original (AD8 y AD9). ${LEG}`,
    nodes: [
      SC('lista', 0, 2, 'aprobaciones', 'Aprobaciones · abiertos'),
      SC('vac', 0, 4, 'aprobaciones-vacio', 'Sin pedidos'),
      D('est', 1, 2, '¿En qué estado está el pedido?'),
      SC('pend', 2, 1, 'pedido-1', 'Pendiente de Dirección'),
      SC('ret', 3, 0, 'pedido-1-retirar', 'Retirar pedido'),
      SC('dev', 2, 3, 'pedido-3', 'Devuelto por Dirección con motivo'),
      SC('reen', 3, 3, 'pedido-3-reenviar', 'Corregir y reenviar'),
      SC('res', 2, 2, 'aprobaciones-resueltos', 'Resueltos'),
      D('quien', 4, 1, '¿Quién pide la nota de crédito?', 'regla AD8', { pendBy: ['nc'] }),
      P('nc', 5, 1, 'Nota de crédito pedida por el Administrativo: va a aprobación del Director, sin vencimiento', 'regla AD8', { route: '#cuenta-<id>', state: 'Acción Pedir nota de crédito en la cuenta, con CREDIT_NOTE_DIRECTOR_APPROVAL_REQUIRED' }),
      P('ref', 4, 4, 'Reembolso: sin deuda vencida y por el mismo medio del pago', 'regla AD9', { route: '#cuenta-<id>', state: 'Acción Reembolsar con REFUND_BLOCKED_BY_OVERDUE_DEBT' })
    ],
    edges: [
      X('lista', 'vac', 'sin pedidos', { s: ['b', 't'] }), X('lista', 'est', ''), X('est', 'pend', 'pendiente', { s: ['t', 'l'] }), X('est', 'dev', 'devuelto', { s: ['b', 'l'] }), X('est', 'res', 'resuelto'),
      X('pend', 'ret', 'Retirar pedido', { s: ['t', 'l'] }), X('ret', 'lista', '↺ pedido retirado', { s: ['t', 't'], loop: true, dy: 100 }),
      X('dev', 'reen', 'Corregir y reenviar'), X('reen', 'lista', '↺ vuelve a Pendiente', { s: ['b', 'b'], loop: true, dy: 110 }),
      X('pend', 'quien', '', { s: ['r', 'l'] }), X('quien', 'nc', 'Administrativo'), X('nc', 'ref', 'si se rechaza, se imputa el saldo a favor', { s: ['b', 'r'] })
    ]
  },
  {
    id: 'egresos', title: 'Egresos: verificar y emitir certificados',
    intro: `El egreso se verifica contra cuatro requisitos; si falta alguno solo se puede devolver al alumno y, cuando los completa, vuelve a la bandeja. Los verificados se emiten por lote. ${LEG}`,
    nodes: [
      SC('lista', 0, 2, 'egresos-por-verificar', 'Egresos por verificar'),
      D('cumple', 1, 2, '¿Cumple todos los requisitos?'),
      SC('ok', 2, 1, 'verificacion-1', 'Cumple: Verificar egreso'),
      SC('falta', 2, 3, 'verificacion-2', 'Falta documentación'),
      SC('deuda', 2, 4, 'verificacion-3', 'Falta: deuda vencida'),
      SC('dev', 3, 3, 'verificacion-2-devolver', 'Devolver al alumno con motivo'),
      R('alu', 4, 3, 'El alumno completa los requisitos'),
      SC('emi', 3, 1, 'egresos', 'Egresos por emitir'),
      SC('sel', 4, 1, 'egresos-seleccion', 'Selección múltiple'),
      SC('dlg', 5, 1, 'egresos-emitir', 'Emitir certificados'),
      SC('hist', 6, 1, 'egresos-emitidos', 'Emitidos')
    ],
    edges: [
      X('lista', 'cumple', ''), X('cumple', 'ok', 'sí', { s: ['t', 'l'] }), X('cumple', 'falta', 'no', { s: ['b', 'l'] }), X('falta', 'deuda', 'otro faltante', { s: ['b', 't'] }),
      X('ok', 'emi', 'Verificar egreso'), X('emi', 'sel', ''), X('sel', 'dlg', 'Emitir'), X('dlg', 'hist', ''),
      X('falta', 'dev', 'Devolver al alumno'), X('dev', 'alu', ''), X('alu', 'lista', '↺ vuelve a la bandeja', { s: ['b', 'b'], loop: true, dy: 130 })
    ]
  },
  {
    id: 'constancias-firmantes', title: 'Constancias, plantillas y firmantes',
    intro: `La constancia de alumno regular se emite si el alumno está al día; si no, se emite por excepción: motivo de 20 a 1000 caracteres, con deuda, una abierta por inscripción y no se decide la propia (AD12). Se consume una vez y vence. Plantillas y firmantes los edita el Director. ${LEG}`,
    nodes: [
      SC('ped', 0, 2, 'constancias', 'Pedidos de constancia'),
      D('dia', 1, 2, '¿El alumno está al día con los pagos?'),
      SC('emi', 2, 1, 'constancias-emitida', 'Emitida: pasa a Emitidas'),
      SC('exc', 2, 3, 'constancias-excepcion', 'Emitir por excepción'),
      D('val', 3, 3, '¿Cumple las condiciones de la excepción?'),
      P('err', 4, 4, 'Errores: ya hay una abierta, no hay deuda o decide la propia', 'regla AD12', { route: '#constancias-excepcion', state: 'Errores CERTIFICATE_EXCEPTION_ALREADY_OPEN, NO_DEBT_TO_EXCEPT y OWN_EXCEPTION_DECISION' }),
      SC('lista', 4, 2, 'constancias-excepciones', 'Por excepción: activa hasta el vencimiento'),
      P('uso', 5, 2, 'Se consume una sola vez; al vencer queda vencida', 'regla AD12', { route: '#constancias', state: 'Estados de excepción usada y vencida' }),
      SC('ped3', 2, 4, 'pedido-3', 'Si la decide Dirección: pedido devuelto'),
      SC('tpl', 0, 5, 'plantilla-certificados', 'Plantillas (solo lectura)'),
      SC('hist', 1, 5, 'plantilla-historial', 'Historial de versiones'),
      SC('fir', 2, 5, 'firmantes', 'Firmantes (solo lectura)')
    ],
    edges: [
      X('ped', 'dia', ''), X('dia', 'emi', 'sí, Emitir', { s: ['t', 'l'] }), X('dia', 'exc', 'no', { s: ['b', 'l'] }), X('exc', 'val', 'Emitir constancia'),
      X('val', 'lista', 'sí'), X('val', 'err', 'no', { s: ['b', 'l'] }), X('err', 'exc', '↺ corrige o espera', { s: ['b', 'b'], loop: true, dy: 100 }), X('lista', 'uso', ''),
      X('exc', 'ped3', 'por pedido a Dirección', { s: ['b', 't'] }), X('tpl', 'hist', 'Historial'), X('hist', 'fir', '')
    ]
  },
  {
    id: 'ajustes-importacion', title: 'Ajustes del instituto, importación inicial y permisos',
    intro: `Lo que el Administrativo no puede hacer solo: los ajustes los administra Dirección y se piden desde Aprobaciones. La importación inicial (con deshacer) y los roles y permisos no tienen pantalla en este prototipo. ${LEG}`,
    nodes: [
      SC('aj', 0, 1, 'ajustes-instituto', 'Ajustes · sin permiso'),
      D('pide', 1, 1, '¿Necesita un cambio de ajustes?'),
      R('apro', 2, 1, 'Pide el cambio desde Aprobaciones'),
      E('fin', 3, 1, 'Dirección aprueba o devuelve'),
      P('imp', 0, 3, 'Importación inicial de alumnos con lotes', 'importación inicial', { route: '#importacion-inicial', state: 'Pantalla de importación inicial: carga del archivo, validación y lote' }),
      D('err', 1, 3, '¿El lote tiene errores?'),
      P('und', 2, 3, 'Deshacer el lote importado', 'importación inicial', { route: '#importacion-inicial', state: 'Acción Deshacer lote con confirmación' }),
      E('inv', 2, 4, 'Se arma la oleada de invitaciones'),
      P('perm', 0, 5, 'Roles y permisos del Administrativo', 'roles y permisos', { route: '#permisos', state: 'Vista de qué permisos tiene el rol; hoy solo se ven bloqueos puntuales' }, { tipo: 'rule' })
    ],
    edges: [
      X('aj', 'pide', ''), X('pide', 'apro', 'sí'), X('apro', 'fin', ''), X('pide', 'imp', 'importar alumnos', { s: ['b', 'l'] }),
      X('imp', 'err', ''), X('err', 'und', 'sí'), X('und', 'imp', '↺ corrige y vuelve a importar', { s: ['t', 't'], loop: true, dy: 90 }), X('err', 'inv', 'no', { s: ['b', 'l'] })
    ]
  }
];
