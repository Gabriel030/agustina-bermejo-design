const P = (id, col, row, label, note, miss, o = {}) => ({ id, type: 'pending', tipo: o.tipo || 'state', col, row, label, note, miss, routes: o.routes || [] });
const D = (id, col, row, q, pend, o = {}) => ({ id, type: 'decision', tipo: o.tipo || 'state', col, row, q, pend, pendBy: o.pendBy || [] });
const SC = (id, col, row, ref, label) => ({ id, type: 'screen', col, row, ref, label });
const E = (id, col, row, label) => ({ id, type: 'end', col, row, label });
const R = (id, col, row, label) => ({ id, type: 'ref', col, row, label });
const X = (from, to, label, o = {}) => ({ from, to, label, ...o });


const LEG = 'Rombos azules = decisiones; ámbar punteado = estado no dibujado en el prototipo; violeta punteado = regla a confirmar con el dueño; naranja punteado = bucle.';

export const FLOWS = [
  {
    id: 'inicio-perfil', title: 'Inicio y perfil del docente',
    intro: `Qué hace el docente al entrar: seguir sus pendientes o ver que está al día, y resolver el aviso de términos (aceptar, dejar para más tarde o hacerlo desde la campanita y Mi perfil). ${LEG}`,
    nodes: [
      SC('inicio', 0, 1, 'inicio', 'Inicio con pendientes'),
      D('pend', 1, 1, '¿Tiene pendientes?'),
      SC('aldia', 2, 0, 'inicio-al-dia', 'Sin pendientes: todo al día'),
      R('sig', 2, 1, 'Sigue por Mis comisiones, Tomar asistencia o Cargar notas'),
      E('fin', 3, 0, 'Sin tareas urgentes'),
      SC('inicio2', 0, 3, 'inicio', 'Inicio con aviso de términos'),
      D('elige', 1, 3, '¿Qué hace con el aviso?'),
      SC('acepta', 2, 3, 'inicio-aceptado', 'Aceptó: el aviso desaparece'),
      SC('tarde', 2, 4, 'inicio-mas-tarde', 'Más tarde: aviso oculto'),
      R('sesion', 3, 4, 'Al volver a entrar el aviso reaparece'),
      SC('notif', 0, 5, 'inicio-notif', 'Campanita con aviso pendiente'),
      SC('perfil', 1, 5, 'perfil', 'Mi perfil · términos pendientes'),
      SC('perfilok', 2, 5, 'perfil-aceptado', 'Mi perfil · aceptados'),
      E('fin2', 4, 3, 'Términos aceptados')
    ],
    edges: [
      X('inicio', 'pend', ''), X('pend', 'aldia', 'no', { s: ['t', 'l'] }), X('pend', 'sig', 'sí', { s: ['r', 'l'] }), X('aldia', 'fin', ''),
      X('inicio2', 'elige', ''), X('elige', 'acepta', 'Aceptar', { s: ['r', 'l'] }), X('elige', 'tarde', 'Más tarde', { s: ['b', 'l'] }),
      X('acepta', 'fin2', '', { s: ['r', 'l'] }), X('tarde', 'sesion', ''), X('sesion', 'inicio2', '↺ vuelve a elegir', { s: ['b', 'b'], loop: true, dy: 80 }),
      X('inicio2', 'notif', 'campanita', { s: ['b', 't'] }), X('notif', 'perfil', ''), X('perfil', 'perfilok', 'Aceptar términos'), X('perfilok', 'fin2', '', { s: ['r', 'b'] })
    ]
  },
  {
    id: 'mis-comisiones', title: 'Mis comisiones y su detalle',
    intro: `Desde el listado hasta el detalle de una comisión: estados de carga, vacío y error, y qué puede hacer el titular frente al suplente (regla D5). ${LEG}`,
    nodes: [
      SC('sk', 0, 1, 'comisiones-carga', 'Cargando comisiones'),
      SC('lista', 0, 2, 'comisiones', 'Mis comisiones · en curso'),
      D('hay', 1, 2, '¿Qué responde el servidor?'),
      SC('error', 2, 0, 'comisiones-error', 'Error de conexión'),
      SC('vacio', 2, 1, 'comisiones-vacio', 'Sin comisiones asignadas'),
      SC('det', 2, 2, 'comision-dm01', 'Detalle de la comisión'),
      SC('sinal', 2, 3, 'comision-ev05', 'Sin alumnos inscriptos'),
      D('rol', 3, 2, '¿Es titular o suplente?'),
      SC('tit', 4, 1, 'comision-dm01-notas', 'Titular: pestaña Notas con progreso'),
      SC('sup', 4, 3, 'comision-dm07-notas', 'Suplente: las notas las gestiona el titular'),
      E('et', 5, 1, 'Carga y envía las notas (ver "Cargar notas")'),
      E('es', 5, 3, 'Solo consulta resumen, alumnos y asistencia')
    ],
    edges: [
      X('sk', 'lista', ''), X('lista', 'hay', ''), X('hay', 'error', 'error de conexión', { s: ['t', 'l'] }), X('hay', 'vacio', 'sin comisiones', { s: ['t', 'l'] }), X('hay', 'det', 'abre una comisión', { s: ['r', 'l'] }),
      X('error', 'sk', '↺ Reintentar', { s: ['t', 't'], loop: true, dy: 90 }),
      X('det', 'sinal', 'sin inscriptos', { s: ['b', 't'] }), X('det', 'rol', ''),
      X('rol', 'tit', 'titular', { s: ['t', 'l'] }), X('rol', 'sup', 'suplente', { s: ['b', 'l'] }),
      X('tit', 'et', ''), X('sup', 'es', '')
    ]
  },
  {
    id: 'tomar-asistencia', title: 'Tomar asistencia',
    intro: `Desde Tomar asistencia hasta la lista guardada. Los alumnos libres por inasistencias se pueden marcar igual; la condición la define Preceptoría. Regla D8. ${LEG}`,
    nodes: [
      SC('sel', 0, 2, 'asistencia', 'Tomar asistencia · sin comisión'),
      D('com', 1, 2, '¿La comisión tiene alumnos?'),
      SC('sinal', 2, 0, 'asistencia-ev05', 'Comisión sin alumnos'),
      D('clase', 2, 2, '¿Hoy hay clase de esa comisión?'),
      SC('nocl', 3, 0, 'asistencia-dm04', 'Hoy no hay clase: muestra la próxima'),
      P('noreg', 2, 3, 'Fecha no registrable (futura, feriado o fuera del período)', 'regla D8', { route: '#asistencia-<comisión>-<yyyymmdd>', state: 'Error al guardar: ATTENDANCE_STATUS_NOT_RECORDABLE o CLASS_ON_HOLIDAY' }),
      SC('lista', 3, 2, 'asistencia-dm01', 'Lista de hoy sin marcar'),
      D('marc', 4, 2, '¿Marcó a todos los alumnos?'),
      SC('parc', 4, 3, 'asistencia-dm01-parcial', 'Marcada a medias: guardar deshabilitado'),
      SC('comp', 5, 2, 'asistencia-dm01-completa', 'Todos marcados: guardar habilitado'),
      SC('guard', 6, 2, 'asistencia-dm01-guardada', 'Lista guardada'),
      E('fin', 7, 2, 'Queda guardada; se corrige hasta las 23:59')
    ],
    edges: [
      X('sel', 'com', ''), X('com', 'sinal', 'no', { s: ['t', 'l'] }), X('com', 'clase', 'sí', {}),
      X('clase', 'nocl', 'no', { s: ['t', 'l'] }), X('clase', 'noreg', 'fecha no registrable', { s: ['b', 't'] }), X('clase', 'lista', 'sí', {}),
      X('lista', 'marc', ''), X('marc', 'parc', 'no', { s: ['b', 't'] }), X('parc', 'lista', '↺ sigue marcando', { s: ['b', 'b'], loop: true, dy: 90 }),
      X('marc', 'comp', 'sí', {}), X('comp', 'guard', 'Guardar'), X('guard', 'fin', '')
    ]
  },
  {
    id: 'corregir-asistencia', title: 'Corregir asistencia',
    intro: `Corregir una lista ya tomada: el mismo día y el mismo docente edita directo; si no, debe pedir el cambio a Preceptoría y esperar la decisión; un rechazo reabre el pedido (reglas D9 y D10). ${LEG}`,
    nodes: [
      R('inicio', 0, 2, 'Detecta un error en una lista ya tomada'),
      D('mismo', 1, 2, '¿Es la clase de hoy y la tomó el mismo docente?'),
      SC('direct', 2, 1, 'asistencia-dm01-guardada', 'Lista de hoy guardada: se puede editar'),
      E('ok1', 3, 1, 'Corrige y guarda de nuevo hasta las 23:59'),
      P('otro', 1, 4, 'Otro docente la cargó: ATTENDANCE_ALREADY_RECORDED', 'regla D9', { route: '#asistencia-<comisión>-<yyyymmdd>', state: 'Aviso de que la lista la cargó otro docente y solo se puede pedir el cambio' }),
      SC('cerr', 2, 3, 'asistencia-cerrada', 'Clase cerrada: solo lectura'),
      SC('dlg', 3, 3, 'asistencia-corr', 'Diálogo Pedir corrección'),
      D('mot', 4, 3, '¿Escribió el motivo?'),
      SC('err', 4, 4, 'asistencia-corr-error', 'Error: contale a Preceptoría el motivo'),
      SC('env', 5, 3, 'asistencia-corr-enviada', 'Pedido enviado'),
      D('prec', 6, 3, '¿Qué resuelve Preceptoría?'),
      E('ok2', 7, 2, 'Aprobado: la asistencia se corrige y se avisa'),
      R('rech', 7, 4, 'Rechazado con motivo (ver Mis pedidos)')
    ],
    edges: [
      X('inicio', 'mismo', ''), X('mismo', 'direct', 'sí', { s: ['t', 'l'] }), X('direct', 'ok1', ''),
      X('mismo', 'otro', 'otro docente', { s: ['b', 't'] }), X('otro', 'cerr', 'debe pedir cambio', { s: ['r', 'l'] }), X('mismo', 'cerr', 'otro día', { s: ['r', 'l'] }),
      X('cerr', 'dlg', 'Pedir corrección'), X('dlg', 'mot', 'Enviar pedido'), X('mot', 'err', 'no', { s: ['b', 't'] }), X('err', 'dlg', '↺ completar el motivo', { s: ['l', 'b'], loop: true }),
      X('mot', 'env', 'sí', {}), X('env', 'prec', ''), X('prec', 'ok2', 'aprobado', { s: ['t', 'l'] }), X('prec', 'rech', 'rechazado', { s: ['b', 'l'] }),
      X('rech', 'dlg', '↺ nuevo pedido con mejor motivo', { s: ['b', 'b'], loop: true, dy: 130 })
    ]
  },
  {
    id: 'pedidos-correccion', title: 'Mis pedidos de corrección',
    intro: `Seguimiento de los pedidos de cambio de asistencia: pendiente, aprobado o rechazado, cancelación y nuevo pedido tras un rechazo (reglas D9 y D10). ${LEG}`,
    nodes: [
      SC('lista', 0, 2, 'pedidos', 'Mis pedidos'),
      SC('vac', 0, 4, 'pedidos-vacio', 'Sin pedidos'),
      E('ira', 1, 4, 'Ir a Tomar asistencia para pedir una corrección'),
      D('est', 1, 2, '¿En qué estado está el pedido?'),
      SC('pend', 2, 1, 'pedido-p1', 'Pendiente de Preceptoría'),
      SC('apr', 2, 2, 'pedido-p2', 'Aprobado con respuesta'),
      SC('rech', 2, 3, 'pedido-p3', 'Rechazado con motivo'),
      D('can', 3, 1, '¿Cancela el pedido?'),
      SC('dlg', 4, 0, 'pedido-cancelar', 'Confirmar cancelación'),
      E('cx', 5, 0, 'Pedido retirado: la asistencia queda como está'),
      R('esp', 4, 1, 'Espera la respuesta (aviso en la app y por mail)'),
      E('ok', 3, 2, 'La asistencia ya se corrigió'),
      R('nuevo', 3, 3, 'Pide de nuevo desde Tomar asistencia'),
      SC('envia', 4, 3, 'asistencia-corr-enviada', 'Nuevo pedido enviado'),
      P('perm', 4, 4, 'Pedido de una comisión que no es suya: rechazado por permiso', 'regla D10', { route: '#pedido-<id>', state: 'Rechazo por permiso cuando la comisión no es del docente' })
    ],
    edges: [
      X('lista', 'est', ''), X('lista', 'vac', 'sin pedidos', { s: ['b', 't'] }), X('vac', 'ira', ''),
      X('est', 'pend', 'pendiente', { s: ['t', 'l'] }), X('est', 'apr', 'aprobado', { s: ['r', 'l'] }), X('est', 'rech', 'rechazado', { s: ['b', 'l'] }),
      X('pend', 'can', ''), X('can', 'dlg', 'sí', { s: ['t', 'l'] }), X('dlg', 'cx', ''), X('can', 'esp', 'no', { s: ['r', 'l'] }),
      X('esp', 'lista', '↺ vuelve a revisar el estado', { s: ['t', 't'], loop: true, dy: 160 }),
      X('apr', 'ok', ''), X('rech', 'nuevo', ''), X('nuevo', 'envia', ''), X('envia', 'perm', 'sin permiso sobre la comisión', { s: ['b', 't'] }),
      X('envia', 'lista', '↺ vuelve a aparecer como Pendiente', { s: ['b', 'b'], loop: true, dy: 150 })
    ]
  },
  {
    id: 'cargar-notas', title: 'Cargar notas y enviar a aprobación',
    intro: `Desde la pestaña Notas hasta el envío: titular o suplente, alumnos inscriptos, validación de cada nota, borrador, plazo y circuito de publicación (reglas D1, D2, D5 y D6). Los alumnos libres no se califican. ${LEG}`,
    nodes: [
      SC('com', 0, 2, 'comision-dm01-notas', 'Comisión · pestaña Notas'),
      D('tit', 1, 2, '¿Es titular de la comisión?'),
      SC('sup', 2, 4, 'notas-dm07', 'Suplente: sin permiso'),
      E('esup', 3, 4, 'Solo el titular carga y envía las notas'),
      D('alum', 2, 2, '¿Hay alumnos inscriptos?'),
      SC('sin', 2, 0, 'notas-ev05', 'Sin alumnos para calificar'),
      SC('carga', 3, 2, 'notas-dm01', 'Carga de notas en borrador'),
      D('val', 4, 2, '¿La nota es un entero del 1 al 10?'),
      SC('err', 4, 3, 'notas-dm01-error', 'Error: ingresá un número del 1 al 10'),
      D('todas', 5, 2, '¿Están todas las notas cargadas?'),
      SC('bor', 5, 3, 'notas-dm01-borrador', 'Borrador guardado'),
      SC('comp', 6, 2, 'notas-dm01-completa', 'Todas cargadas: enviar habilitado'),
      D('plazo', 7, 2, '¿Venció el plazo de la evaluación?'),
      SC('late', 7, 1, 'notas-dm04-enviar', 'Envío fuera de plazo (queda registrado)'),
      SC('dlg', 8, 2, 'notas-dm01-enviar', 'Diálogo Enviar a aprobación'),
      P('dup', 9, 1, 'Reenvío bloqueado: ya enviada o ítem FINAL no publicable', 'regla D2', { route: '#notas-<comisión>', state: 'Mensajes GRADE_ITEM_ALREADY_SUBMITTED y de ítem FINAL no publicable' }),
      D('circ', 9, 2, '¿Qué circuito de publicación tiene la materia?', 'regla D1', { tipo: 'rule', pendBy: ['direct'] }),
      P('direct', 9, 3, 'Circuito directo: publica sin autorización', 'regla D1', { route: '#notas-<comisión>', state: 'Variante DIRECT (por defecto): el docente publica y se recalcula la condición del alumno; con autorización de Secretaría rige GRADE_PUBLICATION_REQUIRES_AUTHORIZATION' }, { tipo: 'rule' }),
      E('fin', 10, 2, 'Notas en aprobación (ver "Notas devueltas, reenvío y cierre")')
    ],
    edges: [
      X('com', 'tit', ''), X('tit', 'sup', 'no', { s: ['b', 'l'] }), X('sup', 'esup', ''), X('tit', 'alum', 'sí', {}),
      X('alum', 'sin', 'no', { s: ['t', 'b'] }), X('alum', 'carga', 'sí', {}),
      X('carga', 'val', ''), X('val', 'err', 'no', { s: ['b', 't'] }), X('err', 'carga', '↺ corrige la nota', { s: ['l', 'b'], loop: true }),
      X('val', 'todas', 'sí', {}), X('todas', 'bor', 'no', { s: ['b', 't'] }), X('bor', 'carga', '↺ sigue después', { s: ['b', 'b'], loop: true, dy: 100 }),
      X('todas', 'comp', 'sí', {}), X('comp', 'plazo', ''), X('plazo', 'late', 'sí', { s: ['t', 'l'] }), X('plazo', 'dlg', 'no', { s: ['r', 'l'] }), X('late', 'dlg', '', { s: ['r', 't'] }),
      X('dlg', 'dup', 'ya enviada', { s: ['r', 'l'] }), X('dlg', 'circ', 'Enviar', { s: ['r', 'l'] }), X('circ', 'direct', 'directo', { s: ['b', 't'] }), X('circ', 'fin', 'con autorización', { s: ['r', 'l'] })
    ]
  },
  {
    id: 'notas-devueltas-cierre', title: 'Notas devueltas, reenvío, corrección y cierre',
    intro: `Después del envío: Dirección o Subdirección publica o devuelve con motivo (bucle de corrección y reenvío, regla D3); una nota publicada se corrige con motivo (D4); el cierre exige todas las notas publicadas (D11) y se vence a los 14 días (D12). ${LEG}`,
    nodes: [
      SC('env', 0, 2, 'notas-dm01-enviado', 'Notas enviadas: solo lectura'),
      SC('esp', 1, 2, 'comision-dm07', 'Comisión: evaluación En aprobación'),
      D('dir', 2, 2, '¿Qué decide la autorización?'),
      SC('pub', 3, 1, 'notas-ev02', 'Publicadas: solo lectura'),
      P('dev', 3, 3, 'Devueltas a borrador con motivo', 'regla D3', { route: '#notas-<comisión>', state: 'Notas devueltas: aviso con el motivo, notas otra vez editables y notificación al docente (GradesReturnedEvent)' }),
      R('edit', 4, 3, 'Corrige y vuelve a "Cargar notas"'),
      D('corr', 4, 1, '¿Hay que corregir una nota publicada?'),
      P('corrn', 5, 0, 'Corregir nota publicada con motivo (5 a 500 caracteres)', 'regla D4', { route: '#notas-<comisión>', state: 'Corrección de nota publicada: motivo obligatorio, comisión no cerrada y dentro del período; avisa al alumno. Hoy la pantalla indica que hay que pedirlo a Dirección' }),
      D('cierre', 5, 1, '¿Todas las notas están publicadas?'),
      P('conf', 6, 1, 'Confirmar el cierre de la comisión', 'regla D11', { route: '#comision-<id>', state: 'Acción "Confirmar cierre" (TEACHER_CONFIRMED); hoy no hay ruta de cierre en el prototipo' }),
      E('inc', 5, 2, 'No puede cerrar: PUBLISHED_GRADES_INCOMPLETE'),
      P('auto', 6, 2, 'A los 14 días del fin del período: cierre automático', 'regla D12', { route: '', state: 'Aviso de plazo de cierre, recordatorios y cierre automático si hay notas cargadas' }, { tipo: 'rule' }),
      SC('hist', 7, 1, 'comision-dm00', 'Comisión cerrada en el Historial')
    ],
    edges: [
      X('env', 'esp', ''), X('esp', 'dir', ''), X('dir', 'pub', 'publica', { s: ['t', 'l'] }), X('dir', 'dev', 'devuelve', { s: ['b', 'l'] }),
      X('dev', 'edit', ''), X('edit', 'env', '↺ reenvía a aprobación', { s: ['b', 'b'], loop: true, dy: 100 }),
      X('pub', 'corr', ''), X('corr', 'corrn', 'sí', { s: ['t', 'l'] }), X('corrn', 'cierre', 'corregida', { s: ['b', 't'] }), X('corr', 'cierre', 'no', { s: ['r', 'l'] }),
      X('cierre', 'conf', 'sí', {}), X('cierre', 'inc', 'no', { s: ['b', 't'] }), X('inc', 'auto', 'pasan 14 días', { s: ['r', 'l'] }),
      X('conf', 'hist', ''), X('auto', 'hist', '', { s: ['r', 'b'] })
    ]
  },
  {
    id: 'esquema-evaluacion', title: 'Esquema de evaluación',
    intro: `Configuración del esquema por el titular, envío a término o fuera de término y revisión de Dirección con rechazo y reenvío (reglas D5, D6 y D7). El prototipo no dibuja la pantalla de configuración. ${LEG}`,
    nodes: [
      SC('com', 0, 2, 'comision-dm01-notas', 'Comisión · evaluación de la cursada'),
      D('tit', 1, 2, '¿Es titular (LEAD)?'),
      SC('sup', 1, 4, 'notas-dm07', 'Suplente: sin permiso'),
      E('esup', 2, 4, 'NOT_SECTION_LEAD_INSTRUCTOR: lo gestiona el titular'),
      P('conf', 2, 2, 'Pantalla de configuración del esquema', 'regla D5', { route: '#configuracion-evaluacion-<comisión>', state: 'Formulario del esquema de evaluación: ítems, pesos y fechas de cada llamado' }),
      D('comp', 3, 2, '¿Esquema completo y con fechas válidas?', 'regla D5', { pendBy: ['err'] }),
      P('err', 3, 3, 'INCOMPLETE_SECTION_EVALUATION_CONFIG; fecha en domingo, feriado o fuera del período', 'regla D5', { route: '#configuracion-evaluacion-<comisión>', state: 'Errores del esquema incompleto o con fechas inválidas' }),
      D('term', 4, 2, '¿Se envía a término (hasta 15 días del inicio del período)?'),
      SC('late', 5, 3, 'notas-dm04', 'Aviso "fuera de plazo" (análogo en la carga de notas)'),
      P('apr', 6, 1, 'Esquema aprobado: se crean los llamados finales', 'regla D7', { route: '#comision-<id>', state: 'Esquema aprobado (APPROVED) y notificación al docente' }),
      D('rev', 6, 2, '¿Qué decide Dirección?'),
      P('rech', 6, 3, 'Esquema rechazado con motivo', 'regla D7', { route: '#configuracion-evaluacion-<comisión>', state: 'Esquema rechazado (REJECTED) con motivo y notificación; vuelve a editable' }),
      E('fin', 7, 1, 'El docente puede cargar notas por llamado')
    ],
    edges: [
      X('com', 'tit', ''), X('tit', 'sup', 'no', { s: ['b', 't'] }), X('sup', 'esup', ''), X('tit', 'conf', 'sí', {}), X('conf', 'comp', 'Enviar'),
      X('comp', 'err', 'no', { s: ['b', 't'] }), X('err', 'conf', '↺ completa y corrige', { s: ['l', 'b'], loop: true }), X('comp', 'term', 'sí', {}),
      X('term', 'late', 'fuera de término', { s: ['b', 'l'] }), X('term', 'rev', 'a término', {}), X('late', 'rev', 'se envía igual, marcado', { s: ['r', 'b'] }),
      X('rev', 'apr', 'aprobado', { s: ['t', 'b'] }), X('rev', 'rech', 'rechazado', { s: ['b', 't'] }), X('apr', 'fin', ''),
      X('rech', 'conf', '↺ edita y reenvía', { s: ['b', 'b'], loop: true, dy: 130 })
    ]
  },
  {
    id: 'mesas-examen', title: 'Mesas de examen',
    intro: `Desde el listado hasta el detalle: estados de carga, vacío y error, mesa agendada (acta bloqueada hasta la hora), acta cerrada y mesa cancelada. La carga del acta no está dibujada (regla D13). ${LEG}`,
    nodes: [
      SC('sk', 0, 1, 'mesas-carga', 'Cargando mesas'),
      SC('lista', 0, 2, 'mesas', 'Mesas de examen'),
      D('hay', 1, 2, '¿Qué responde el servidor?'),
      SC('error', 2, 0, 'mesas-error', 'Error de conexión'),
      SC('vacio', 2, 1, 'mesas-vacio', 'Sin mesas asignadas'),
      D('est', 2, 2, '¿Estado de la mesa?'),
      SC('agend', 3, 1, 'mesa-m1', 'Mesa agendada: inscriptos y acta bloqueada'),
      SC('cerr', 3, 2, 'mesa-m4', 'Mesa cerrada: acta de solo lectura'),
      SC('canc', 3, 3, 'mesa-m5', 'Mesa cancelada sin inscriptos'),
      D('hora', 4, 1, '¿Ya empezó la mesa?'),
      E('espera', 5, 0, '"Cargar acta" deshabilitado hasta la hora de inicio'),
      P('acta', 5, 1, 'Cargar acta: presente y nota final por inscripto', 'regla D13', { route: '#mesa-<id>', state: 'Carga del acta de la mesa tomada con asistencia y nota de cada inscripto; EXAM_BOARD_NOT_YET_TAKEN antes de la fecha' }),
      D('libre', 6, 1, '¿El alumno está libre por inasistencias?', 'regla D13', { tipo: 'rule', pendBy: ['bloq'] }),
      P('bloq', 6, 2, 'Bloqueado: FINAL_EXAM_BLOCKED_BY_ABSENCES', 'regla D13', { route: '#mesa-<id>', state: 'Mensaje de bloqueo al cargar la nota final de un alumno libre' }, { tipo: 'rule' }),
      E('fin', 7, 1, 'Guarda las notas y firma el acta')
    ],
    edges: [
      X('sk', 'lista', ''), X('lista', 'hay', ''), X('hay', 'error', 'error de conexión', { s: ['t', 'l'] }), X('hay', 'vacio', 'sin mesas', { s: ['t', 'l'] }), X('hay', 'est', 'hay mesas', {}),
      X('error', 'sk', '↺ Reintentar', { s: ['t', 't'], loop: true, dy: 90 }),
      X('est', 'agend', 'agendada', { s: ['t', 'l'] }), X('est', 'cerr', 'cerrada', { s: ['r', 'l'] }), X('est', 'canc', 'cancelada', { s: ['b', 'l'] }),
      X('agend', 'hora', ''), X('hora', 'espera', 'no', { s: ['t', 'l'] }), X('hora', 'acta', 'sí', {}),
      X('acta', 'libre', ''), X('libre', 'bloq', 'sí', { s: ['b', 't'] }), X('libre', 'fin', 'no', {}),
      X('fin', 'cerr', 'al firmar pasa a Cerrada', { s: ['b', 'r'], hold: true })
    ]
  },
  {
    id: 'calendario', title: 'Calendario',
    intro: `Qué puede hacer el docente con el calendario: cambiar de vista, filtrar por tipo y comisión, seleccionar un día y seguir el enlace del evento. ${LEG}`,
    nodes: [
      SC('mes', 0, 1, 'calendario', 'Calendario · mes'),
      D('que', 1, 1, '¿Qué quiere ver?'),
      SC('dia', 2, 0, 'calendario-dia', 'Día con mesa seleccionado'),
      SC('ag', 2, 1, 'calendario-agenda', 'Vista agenda'),
      SC('sf', 2, 2, 'calendario-sin-feriados', 'Filtro Feriados apagado'),
      SC('com', 2, 3, 'calendario-comision', 'Filtro por comisión'),
      SC('ene', 2, 4, 'calendario-enero', 'Mes siguiente'),
      D('tipo', 3, 0, '¿Qué tipo de evento abre?'),
      R('c1', 4, 0, 'Clase: va a Tomar asistencia (solo si ya tiene lista)'),
      R('c2', 4, 1, 'Mesa: va al detalle de la mesa'),
      R('c3', 4, 2, 'Plazo: va a Cargar notas'),
      E('c4', 4, 3, 'Feriado: sin enlace')
    ],
    edges: [
      X('mes', 'que', ''), X('que', 'dia', 'un día', { s: ['t', 'l'] }), X('que', 'ag', 'agenda', { s: ['r', 'l'] }), X('que', 'sf', 'filtrar tipos', { s: ['b', 'l'] }), X('que', 'com', 'filtrar comisión', { s: ['b', 'l'] }), X('que', 'ene', 'otro mes', { s: ['b', 'l'] }),
      X('dia', 'tipo', ''), X('tipo', 'c1', 'clase', {}), X('tipo', 'c2', 'mesa', { s: ['r', 'l'] }), X('tipo', 'c3', 'plazo', { s: ['r', 'l'] }), X('tipo', 'c4', 'feriado', { s: ['r', 'l'] })
    ]
  }
];
