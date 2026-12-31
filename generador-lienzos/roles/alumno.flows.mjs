const P = (id, col, row, label, note, miss, o = {}) => ({ id, type: 'pending', tipo: o.tipo || 'state', col, row, label, note, miss, routes: o.routes || [] });
const D = (id, col, row, q, pend, o = {}) => ({ id, type: 'decision', tipo: o.tipo || 'state', col, row, q, pend, pendBy: o.pendBy || [] });
const SC = (id, col, row, ref, label) => ({ id, type: 'screen', col, row, ref, label });
const E = (id, col, row, label) => ({ id, type: 'end', col, row, label });
const R = (id, col, row, label) => ({ id, type: 'ref', col, row, label });
const X = (from, to, label, o = {}) => ({ from, to, label, ...o });

export const FLOWS = [
  {
    id: 'ingreso-registro', title: 'Ingreso y registro',
    intro: 'Alta por email (implementada) y con Google (propuesta). Un menor no puede usar el sistema hasta que su responsable confirma.',
    nodes: [
      SC('ingreso', 0, 1, 'ingreso', 'Ingreso'),
      D('como', 1, 1, '¿Cómo se registra?'),
      SC('email', 2, 0, 'registro', 'Registro por email'),
      SC('gaviso', 2, 2, 'ingreso-google', 'Google sin cuenta (propuesta)'),
      SC('gform', 3, 2, 'registro-google', 'Completá tu cuenta (propuesta)'),
      D('edad', 4, 1, '¿Es menor de 18?'),
      SC('menor', 5, 0, 'registro-menor', 'Datos del responsable'),
      SC('espera', 6, 0, 'responsable-espera', 'Menor esperando'),
      SC('confirma', 7, 0, 'responsable-ok', 'El responsable abre el enlace'),
      SC('catalogo', 8, 1, 'registro-catalogo', 'Catálogo (cuenta nueva)'),
      SC('gmenor', 6, 2, 'registro-google-menor', 'Google · datos del responsable'),
      SC('invalido', 8, 0, 'responsable-error', 'Enlace inválido'),
      SC('mismo', 5, 3, 'registro-error', 'Error: mismo correo'),
      SC('vencido', 4, 3, 'registro-google-vencido', 'Google venció (propuesta)'),
      E('fin', 9, 1, 'Cuenta lista')
    ],
    edges: [
      X('ingreso', 'como', 'Sin cuenta'), X('como', 'email', 'Email', { s: ['t', 'l'] }), X('como', 'gaviso', 'Google', { s: ['b', 'l'] }),
      X('gaviso', 'gform', 'Continuar'), X('email', 'edad', ''), X('gform', 'edad', ''),
      X('edad', 'menor', 'Sí, por email', { s: ['t', 'l'] }), X('edad', 'gmenor', 'Sí, con Google', { s: ['b', 'l'] }), X('edad', 'catalogo', 'No: Crear cuenta'), X('menor', 'espera', 'Crear cuenta'), X('gmenor', 'espera', 'Crear cuenta', { s: ['t', 'b'] }), X('espera', 'invalido', 'Enlace roto', { s: ['t', 't'] }), X('espera', 'confirma', 'Correo'),
      X('confirma', 'catalogo', 'Vuelve a ingresar'), X('catalogo', 'fin', ''), X('menor', 'mismo', 'Mismo correo', { s: ['b', 't'] }), X('gform', 'vencido', 'Venció', { s: ['b', 'l'] })
    ]
  },
  {
    id: 'pagar-cuota', title: 'Pagar una cuota',
    intro: 'Desde Pagos hasta que la cuota queda en revisión. Rombos azules = decisiones; ámbar punteado = estado no dibujado en el prototipo; violeta punteado = regla a confirmar con el dueño; naranja punteado = bucle de reintento. Reglas A2-A10 de relevamiento/reglas-y-condicionales.md.',
    nodes: [
      SC('pagos', 0, 2, 'pagos-deuda', 'Pagos'),
      D('venc', 1, 2, '¿La cuota está vencida con recargo?'),
      SC('vencida', 2, 1, 'cuota-1-vencida', 'Cuota vencida (aviso de fecha límite)'),
      SC('pend', 2, 3, 'cuota-1', 'Cuota pendiente (recargo informado)'),
      SC('medios', 3, 2, 'cuota-medios', 'Elegí cómo pagar'),
      D('medio', 4, 2, '¿Qué medio elige?'),
      D('mp', 5, 0, '¿Tarjeta habilitada (mpEnabled)?', 'regla A3', { pendBy: ['prox'] }),
      P('prox', 6, 0, 'Tarjeta "Próximamente": solo transferencia', 'regla A3', { route: '#cuota-<id> (diálogo Elegí cómo pagar)', state: 'Tarjeta con pill "Próximamente" deshabilitada y texto "Por ahora podés pagar por transferencia"' }, { routes: ['pago-medio-1-proximamente'] }),
      SC('tarjeta', 5, 1, 'pago-tarjeta', 'Esperando confirmación de la tarjeta'),
      D('aprob', 6, 1, '¿Se aprueba el pago?'),
      P('rech', 7, 0, 'Pago fallido: "Intentar con otro método"', 'regla A5', { route: '#pago-tarjeta-<id>', state: 'Pago con tarjeta fallido: mensaje "Pago fallido…" y botón "Intentar con otro método de pago"' }, { routes: ['pago-fallido-1'] }),
      SC('revision', 7, 1, 'cuota-en-revision', 'Cuota en revisión'),
      SC('transf', 5, 3, 'pago-transferencia', 'Formulario de transferencia'),
      D('datos', 6, 3, '¿Completó todos los datos?'),
      SC('terr', 6, 4, 'pago-transferencia-error', 'Errores de campo'),
      SC('enviado', 7, 3, 'cuota-comprobante-enviado', 'Comprobante enviado: en revisión'),
      D('staff', 8, 3, '¿Administración aprueba el comprobante?', 'regla A7', { pendBy: ['rechc'] }),
      P('rechc', 8, 4, 'Comprobante rechazado con motivo', 'regla A7', { route: '#cuota-<id>', state: 'Comprobante rechazado: aviso "Comprobante rechazado: <motivo>" y botón Pagar para subir otro' }, { routes: ['cuota-1-rechazado'] }),
      E('fin', 9, 2, 'La cuota pasa a Pagada y se aplica a la deuda más vieja')
    ],
    edges: [
      X('pagos', 'venc', ''), X('venc', 'vencida', 'sí', { s: ['t', 'l'] }), X('venc', 'pend', 'no', { s: ['b', 'l'] }),
      X('vencida', 'medios', '', { s: ['r', 'l'] }), X('pend', 'medios', '', { s: ['r', 'l'] }), X('medios', 'medio', ''),
      X('medio', 'mp', 'tarjeta', { s: ['t', 'l'] }), X('mp', 'tarjeta', 'sí', { s: ['b', 't'] }), X('mp', 'prox', 'no', {}),
      X('prox', 'transf', 'pagar por transferencia', { s: ['b', 'r'] }),
      X('medio', 'transf', 'transferencia', { s: ['b', 'l'] }),
      X('tarjeta', 'aprob', ''), X('aprob', 'revision', 'aprobado o pendiente', { s: ['r', 'l'] }), X('aprob', 'rech', 'fallido', { s: ['t', 'l'] }),
      X('rech', 'medios', '↺ intentar con otro método', { s: ['t', 't'], loop: true, dy: 90 }),
      X('transf', 'datos', ''), X('datos', 'enviado', 'sí', { s: ['r', 'l'] }), X('datos', 'terr', 'no', { s: ['b', 't'] }),
      X('terr', 'transf', '↺ volver a completar', { s: ['l', 'b'], loop: true }),
      X('enviado', 'staff', '', {}), X('staff', 'fin', 'aprobado', { s: ['r', 'b'] }), X('staff', 'rechc', 'rechazado', { s: ['b', 't'] }),
      X('rechc', 'transf', '↺ subir otro comprobante', { s: ['b', 'b'], loop: true, dy: 80 }),
      X('revision', 'fin', 'se acredita', { s: ['r', 't'], hold: true })
    ]
  },
  {
    id: 'inscripcion-materia', title: 'Inscribirse a una materia',
    intro: 'Desde la carrera hasta la confirmación. Ámbar = reglas A16-A20 de reglas-y-condicionales.md cuyo estado todavía no está dibujado en el prototipo; violeta = regla a confirmar con el dueño (finales pendientes de las correlativas).',
    nodes: [
      SC('carrera', 0, 1, 'carrera', 'Carrera · Materias en curso'),
      D('mat', 1, 1, '¿Matrícula del período pagada?', 'regla A16', { pendBy: ['nomat'] }),
      P('nomat', 1, 2, 'Aviso "Pagá la matrícula" con botón', 'regla A16', { route: '#carrera-1', state: 'Aviso de matrícula impaga con botón "Pagar matrícula" (y variantes: comprobante en revisión, matrícula anulada)' }, { routes: ['carrera-1-matricula', 'inscripcion-matricula-impaga'] }),
      D('deuda', 2, 1, '¿Tiene cuotas vencidas sobre el umbral?'),
      SC('bloq', 3, 0, 'bloqueado-deuda', 'Inscripción bloqueada por deuda'),
      R('pagarref', 4, 0, 'Flujo "Pagar una cuota"'),
      D('corr', 3, 1, '¿Cumple las correlativas?', 'regla A19', { pendBy: ['nocorr'] }),
      P('nocorr', 3, 2, 'No cumple la correlatividad (materia y nota mínima)', 'regla A19', { route: '#carrera-1', state: 'Rechazo PREREQUISITE_NOT_MET: "No se cumple la correlatividad: <materia> (nota mínima X, tu nota Y)"' }, { routes: ['carrera-1-correlativa', 'inscripcion-correlativa'] }),
      D('finales', 4, 1, '¿Tiene finales pendientes de las correlativas?', 'sin regla verificada', { tipo: 'rule', pendBy: ['ofrece'] }),
      P('ofrece', 4, 2, 'Qué le ofrece la app: ir a Mesas de examen', 'regla a confirmar', { route: '#carrera-1 (pestaña Mesas de examen)', state: 'Aviso de final pendiente de la correlativa con acceso a Mesas de examen (hoy esa pestaña solo tiene un vacío)' }, { tipo: 'rule', routes: ['carrera-1-mesas'] }),
      D('cupo', 5, 1, '¿Hay cupo en la comisión?', 'regla A20', { pendBy: ['espera'] }),
      P('espera', 5, 2, 'Queda en lista de espera (no es rechazo)', 'regla A20', { route: '#carrera-1', state: 'Estado WAITLISTED: la comisión muestra "En lista de espera" y la inscripción no se confirma' }, { routes: ['carrera-1-lista-espera', 'inscripcion-lista-espera'] }),
      SC('dlg', 6, 1, 'carrera-inscripcion', 'Diálogo Inscribirme a materias'),
      D('marco', 7, 1, '¿Marcó alguna materia?'),
      SC('ok', 8, 1, 'carrera-inscripcion-ok', 'Inscripción confirmada'),
      E('fin', 9, 1, 'Materia en curso')
    ],
    edges: [
      X('carrera', 'mat', ''), X('mat', 'nomat', 'no', { s: ['b', 't'] }), X('nomat', 'carrera', '↺ pagar y volver a inscribirse', { s: ['b', 'b'], loop: true, dy: 90 }),
      X('mat', 'deuda', 'sí', {}),
      X('deuda', 'bloq', 'sí', { s: ['t', 'l'] }), X('bloq', 'pagarref', ''),
      X('pagarref', 'carrera', '↺ volver a intentar tras pagar', { s: ['t', 't'], loop: true, dy: 80 }),
      X('deuda', 'corr', 'no'), X('corr', 'nocorr', 'no', { s: ['b', 't'] }), X('corr', 'finales', 'sí', {}),
      X('finales', 'ofrece', 'sí', { s: ['b', 't'] }), X('finales', 'cupo', 'no', {}),
      X('cupo', 'espera', 'no', { s: ['b', 't'] }), X('cupo', 'dlg', 'sí', {}),
      X('dlg', 'marco', ''), X('marco', 'ok', 'sí'), X('ok', 'fin', ''),
      X('marco', 'dlg', 'no: se cierra · ↺ volver a elegir', { s: ['b', 'b'], loop: true, dy: 110 })
    ]
  },
  {
    id: 'terminos', title: 'Términos y condiciones',
    intro: 'Aviso de términos actualizados en Inicio: aceptar ahora, dejar para más tarde (reaparece en otra sesión) o resolverlo desde la campanita y Mi perfil.',
    nodes: [
      SC('inicio', 0, 1, 'inicio', 'Inicio con aviso de términos'),
      D('elige', 1, 1, '¿Qué elige en el aviso?'),
      SC('acepta', 2, 0, 'inicio-aceptado', 'Aceptó: el aviso desaparece'),
      SC('tarde', 2, 2, 'inicio-mas-tarde', 'Más tarde: aviso oculto'),
      R('sesion', 3, 2, 'Nueva sesión del navegador: el aviso reaparece'),
      SC('notif', 0, 3, 'inicio-notif', 'Campanita con aviso pendiente'),
      SC('perfil', 1, 3, 'perfil', 'Mi perfil · términos pendientes'),
      SC('perfilok', 2, 3, 'perfil-aceptado', 'Mi perfil · aceptados'),
      E('fin', 4, 0, 'Términos aceptados')
    ],
    edges: [
      X('inicio', 'elige', ''), X('elige', 'acepta', 'Aceptar', { s: ['t', 'l'] }), X('elige', 'tarde', 'Más tarde', { s: ['b', 'l'] }),
      X('acepta', 'fin', ''), X('tarde', 'sesion', ''), X('sesion', 'inicio', '↺ vuelve a elegir', { s: ['b', 'b'], loop: true, dy: 80 }),
      X('inicio', 'notif', 'campanita', { s: ['b', 't'] }), X('notif', 'perfil', ''), X('perfil', 'perfilok', 'Aceptar términos'), X('perfilok', 'fin', '', { s: ['r', 'b'] })
    ]
  },
  {
    id: 'asistencia', title: 'Ver mi asistencia',
    intro: 'Desde la carrera hasta el detalle por materia. El prototipo distingue regular y libre (umbral 75%); el estado "en riesgo" no está dibujado.',
    nodes: [
      SC('lista', 0, 1, 'carrera-asistencia', 'Carrera · Asistencia por materia'),
      D('cond', 1, 1, '¿Regular, en riesgo o libre?'),
      SC('regular', 2, 0, 'materia-dm02-asistencia', 'DM02: 90% · regular'),
      P('riesgo', 2, 1, 'En riesgo (≥ 80% del máximo de inasistencias)', 'regla A30', { route: '#materia-dm0X-asistencia', state: 'Pill "En riesgo" cuando hay inasistencias y el porcentaje llega al 80% del máximo permitido, sin haberlo superado' }, { routes: ['materia-dm02-asistencia-riesgo'] }),
      SC('libre', 2, 2, 'materia-dm01-asistencia', 'DM01: 58% · libre (aviso con fecha límite)'),
      E('okreg', 3, 0, 'Mantiene la condición de regular'),
      E('okrie', 3, 1, 'Debe cuidar sus ausencias: una más y queda libre'),
      E('okfree', 3, 2, 'Pierde la regularidad: sin constancia ni final; hablar con preceptor antes del 18/12')
    ],
    edges: [
      X('lista', 'cond', ''), X('cond', 'regular', 'regular (≥ 75%)', { s: ['t', 'l'] }), X('cond', 'riesgo', 'en riesgo', {}), X('cond', 'libre', 'libre (< 75%)', { s: ['b', 'l'] }),
      X('regular', 'okreg', ''), X('riesgo', 'okrie', '', {}), X('libre', 'okfree', '')
    ]
  },
  {
    id: 'comprobantes-mora', title: 'Comprobante enviado y recargo por mora',
    intro: 'Qué ve el alumno después de subir el comprobante según la decisión de Administración (regla A7) y cómo corre el recargo por mora (reglas A8 y A10).',
    nodes: [
      SC('env', 0, 1, 'cuota-comprobante-enviado', 'Comprobante enviado'),
      SC('rev', 1, 1, 'cuota-1-revision', 'Cuota en revisión'),
      D('staff', 2, 1, '¿Qué decide Administración?'),
      SC('ok', 3, 0, 'cuota-1-aprobado', 'Aprobado'),
      SC('apl', 4, 0, 'cuota-2-aplicado', 'Aplicado a la deuda más vieja'),
      SC('parc', 3, 1, 'cuota-1-parcial', 'Aprobado parcial'),
      SC('rech', 3, 2, 'cuota-1-rechazado', 'Rechazado con motivo'),
      SC('rechf', 4, 2, 'cuota-1-rechazado-fecha', 'Rechazado: la fecha no coincide'),
      E('fin', 5, 0, 'La cuota queda Pagada'),
      E('resto', 4, 1, 'Queda saldo: paga el resto'),
      SC('mant', 0, 4, 'cuota-1-mora-antes', 'Antes del vencimiento'),
      D('grac', 1, 4, '¿Venció y pasó la gracia?'),
      SC('mdesp', 2, 4, 'cuota-1-mora-despues', 'Después del vencimiento: recargo informado'),
      E('sinrec', 2, 5, 'Dentro de la gracia: sin recargo'),
      E('rec', 3, 4, 'Recargo diario desde el vencimiento original, sin tope')
    ],
    edges: [
      X('env', 'rev', ''), X('rev', 'staff', ''), X('staff', 'ok', 'aprobado', { s: ['t', 'l'] }), X('staff', 'parc', 'parcial', {}), X('staff', 'rech', 'rechazado', { s: ['b', 'l'] }),
      X('ok', 'apl', 'había deuda anterior', {}), X('apl', 'fin', ''), X('ok', 'fin', '', { s: ['t', 't'] }),
      X('parc', 'resto', ''), X('rech', 'rechf', 'fecha distinta', {}), X('rech', 'env', '↺ sube otro comprobante', { s: ['b', 'b'], loop: true, dy: 90 }),
      X('mant', 'grac', ''), X('grac', 'mdesp', 'sí', {}), X('grac', 'sinrec', 'no', { s: ['b', 'l'] }), X('mdesp', 'rec', '')
    ]
  },
  {
    id: 'pagos-cuotas', title: 'Ver mis pagos y cuotas',
    intro: 'Desde Pagos: con o sin deuda, filtros, pago del año completo, descuentos, notas de crédito y matrícula (reglas A1, A11 a A13).',
    nodes: [
      SC('pagos', 0, 2, 'pagos', 'Pagos'),
      D('deuda', 1, 2, '¿Tiene cuotas por pagar?'),
      SC('cond', 2, 1, 'pagos-deuda', 'Con deuda'),
      SC('sind', 2, 3, 'pagos-sin-deuda', 'Al día'),
      D('que', 3, 1, '¿Qué quiere hacer?'),
      SC('venc', 4, 0, 'pagos-vencidas', 'Solo vencidas'),
      SC('filtro', 4, 1, 'pagos-filtro-mes', 'Filtrar por mes'),
      SC('sinres', 5, 1, 'pagos-sin-resultados', 'Sin resultados'),
      SC('anio', 4, 2, 'pagos-anio', 'Pago del año completo'),
      SC('medios', 5, 2, 'pagos-anio-medios', 'Elegí cómo pagar el año'),
      SC('desc', 3, 3, 'pagos-descuentos', 'Descuentos'),
      SC('nc', 4, 3, 'notas-credito', 'Notas de crédito'),
      SC('mat', 0, 4, 'cuota-matricula', 'Matrícula')
    ],
    edges: [
      X('pagos', 'deuda', ''), X('deuda', 'cond', 'sí', { s: ['t', 'l'] }), X('deuda', 'sind', 'no', { s: ['b', 'l'] }), X('cond', 'que', ''),
      X('que', 'venc', 'ver vencidas', { s: ['t', 'l'] }), X('que', 'filtro', 'filtrar por mes', {}), X('que', 'anio', 'pagar el año', { s: ['b', 'l'] }),
      X('filtro', 'sinres', 'sin coincidencias'), X('anio', 'medios', ''), X('sind', 'desc', 'descuentos'), X('desc', 'nc', 'notas de crédito'), X('pagos', 'mat', 'matrícula', { s: ['b', 't'] })
    ]
  },
  {
    id: 'inicio-perfil', title: 'Inicio y perfil',
    intro: 'Inicio como punto de partida: menús, campanita de notificaciones, ayuda contextual, menú de usuario y Mi perfil.',
    nodes: [
      SC('ini', 0, 2, 'inicio', 'Inicio'),
      D('que', 1, 2, '¿Qué abre?'),
      SC('menu', 2, 0, 'inicio-menu', 'Menú Estudios'),
      SC('notif', 2, 2, 'inicio-notif', 'Campanita de notificaciones'),
      D('mas', 1, 4, '¿Qué más hay?'),
      SC('usr', 2, 4, 'inicio-usuario', 'Menú de usuario'),
      SC('perfil', 3, 4, 'perfil', 'Mi perfil'),
      SC('perfilok', 4, 4, 'perfil-aceptado', 'Mi perfil · términos aceptados'),
      SC('info', 1, 6, 'inicio-infotip', 'Ayuda contextual'),
      SC('deuda', 0, 4, 'inicio-deuda', 'Inicio con deuda')
    ],
    edges: [
      X('ini', 'que', ''), X('que', 'menu', 'menú Estudios', { s: ['t', 'l'] }), X('que', 'notif', 'campanita', {}), X('que', 'mas', 'otras opciones', { s: ['b', 't'] }),
      X('mas', 'usr', 'usuario', {}), X('mas', 'info', 'ayuda (i)', { s: ['b', 't'] }), X('usr', 'perfil', 'Mi perfil'), X('perfil', 'perfilok', 'Aceptar términos'),
      X('ini', 'deuda', 'si tiene deuda', { s: ['b', 't'] })
    ]
  },
  {
    id: 'carrera-materias', title: 'Ver mi carrera y materias',
    intro: 'Mis carreras con sus estados (vacío, carga, error), detalle por pestañas, materias y cursos. Las mesas de examen siguen reglas A26 a A29.',
    nodes: [
      SC('carreras', 0, 2, 'carreras', 'Mis carreras'),
      D('est', 1, 2, '¿Cómo está la lista?'),
      SC('vacio', 2, 0, 'carreras-vacio', 'Sin carreras'),
      SC('carrera', 2, 2, 'carrera', 'Detalle de carrera'),
      D('carga', 1, 4, '¿Carga o falla?'),
      SC('cargando', 2, 4, 'carreras-carga', 'Cargando'),
      SC('error', 1, 6, 'carreras-error', 'Error al cargar'),
      D('tab', 3, 2, '¿Qué pestaña abre?'),
      SC('cursadas', 4, 0, 'carrera-cursadas', 'Cursadas'),
      SC('mat', 5, 0, 'materia-dm01', 'Materia'),
      SC('matn', 6, 0, 'materia-dm01-notas', 'Notas de la materia'),
      SC('notas', 4, 2, 'carrera-notas', 'Notas'),
      SC('mesas', 5, 2, 'carrera-mesas', 'Mesas de examen'),
      SC('plan', 4, 4, 'carrera-plan', 'Plan de estudios'),
      SC('cursos', 0, 5, 'cursos', 'Mis cursos'),
      SC('term', 0, 6, 'cursos-terminados', 'Cursos terminados')
    ],
    edges: [
      X('carreras', 'est', ''), X('est', 'vacio', 'sin carreras', { s: ['t', 'l'] }), X('est', 'carrera', 'con carreras', {}), X('est', 'carga', 'cargando o error', { s: ['b', 't'] }),
      X('carga', 'cargando', 'cargando', {}), X('carga', 'error', 'falla', { s: ['b', 't'] }),
      X('carrera', 'tab', ''), X('tab', 'cursadas', 'cursadas', { s: ['t', 'l'] }), X('tab', 'notas', 'notas', {}), X('tab', 'plan', 'plan', { s: ['b', 'l'] }),
      X('cursadas', 'mat', 'abrir materia'), X('mat', 'matn', 'notas'), X('notas', 'mesas', 'mesas de examen'), X('carreras', 'cursos', 'cursos', { s: ['b', 't'] }), X('cursos', 'term', 'terminados', { s: ['b', 't'] })
    ]
  },
  {
    id: 'calendario-reuniones', title: 'Calendario y reuniones',
    intro: 'Vistas del calendario, filtros, agenda y reuniones informativas (regla A36: cupo, ya inscripto, ya empezó, programada).',
    nodes: [
      SC('cal', 0, 2, 'calendario', 'Calendario mensual'),
      SC('ene', 0, 0, 'calendario-enero', 'Otro mes'),
      D('vista', 1, 2, '¿Qué vista usa?'),
      SC('dia', 2, 0, 'calendario-dia', 'Día seleccionado'),
      SC('agenda', 2, 2, 'calendario-agenda', 'Agenda'),
      D('filt', 1, 4, '¿Filtra o falta información?'),
      SC('mate', 2, 4, 'calendario-materia', 'Filtrado por materia'),
      SC('sinf', 1, 6, 'calendario-sin-feriados', 'Sin feriados cargados'),
      SC('reun', 3, 2, 'reuniones', 'Reuniones informativas'),
      D('cupo', 4, 2, '¿Hay cupo, no está inscripto y no empezó?', 'regla A36', { pendBy: ['err'] }),
      E('anota', 5, 2, 'Queda anotado en la reunión'),
      P('err', 4, 3, 'No se puede anotar: sin cupo, ya inscripto o ya empezó', 'regla A36', { route: '#reuniones', state: 'Mensaje de error al anotarse: sin cupo, ya inscripto, ya empezó o no programada' })
    ],
    edges: [
      X('cal', 'ene', 'cambia de mes', { s: ['t', 'b'] }), X('cal', 'vista', ''), X('vista', 'dia', 'día', { s: ['t', 'l'] }), X('vista', 'agenda', 'agenda', {}), X('vista', 'filt', 'filtros', { s: ['b', 't'] }),
      X('filt', 'mate', 'por materia', {}), X('filt', 'sinf', 'sin feriados', { s: ['b', 't'] }), X('agenda', 'reun', 'reuniones'),
      X('reun', 'cupo', ''), X('cupo', 'anota', 'sí'), X('cupo', 'err', 'no', { s: ['b', 't'] })
    ]
  },
  {
    id: 'oferta-academica', title: 'Oferta académica',
    intro: 'Explorar carreras y cursos, ver detalle y registrar interés (reglas A23 a A25).',
    nodes: [
      SC('of', 0, 2, 'oferta', 'Oferta académica'),
      D('tipo', 1, 2, '¿Qué explora?'),
      SC('car', 2, 0, 'oferta-carreras', 'Carreras'),
      SC('cur', 2, 2, 'oferta-cursos', 'Cursos'),
      SC('dcar', 3, 0, 'oferta-detalle-carrera', 'Detalle de carrera'),
      SC('dcur', 3, 2, 'oferta-detalle-curso', 'Detalle de curso'),
      D('vent', 4, 0, '¿Ventana abierta, DNI y documentos? (A23)', 'regla A23', { pendBy: ['cerr'] }),
      D('lleno', 4, 2, '¿Curso lleno? (A25)', 'regla A25', { pendBy: ['espera'] }),
      SC('ins', 5, 1, 'oferta-inscripto', 'Inscripción registrada'),
      P('cerr', 4, 1, 'Ventana cerrada o faltan DNI y documentos', 'regla A23', { route: '#oferta-<id>', state: 'Mensajes: ventana cerrada, DNI obligatorio, adjuntar frente y dorso y analítico' }),
      P('espera', 4, 3, 'Curso lleno: ofrece lista de espera', 'regla A25', { route: '#oferta-<id>', state: 'Botón de lista de espera cuando el curso está lleno' })
    ],
    edges: [
      X('of', 'tipo', ''), X('tipo', 'car', 'carreras', { s: ['t', 'l'] }), X('tipo', 'cur', 'cursos', {}),
      X('car', 'dcar', ''), X('cur', 'dcur', ''), X('dcar', 'vent', ''), X('dcur', 'lleno', ''),
      X('vent', 'ins', 'sí', { s: ['r', 't'] }), X('vent', 'cerr', 'no', { s: ['b', 't'] }), X('lleno', 'ins', 'no', { s: ['r', 'b'] }), X('lleno', 'espera', 'sí', { s: ['b', 't'] })
    ]
  },
  {
    id: 'certificados-tramites', title: 'Certificados y trámites',
    intro: 'Pedir la constancia de alumno regular desde Trámites y Certificados (reglas A33 a A35). Los rechazos no están dibujados en el prototipo.',
    nodes: [
      SC('tram', 0, 1, 'carrera-tramites', 'Carrera · Trámites'),
      SC('cert', 1, 1, 'certificados', 'Certificados'),
      D('reg', 2, 1, '¿Es alumno regular? (A33)', 'regla A33', { pendBy: ['nreg'] }),
      D('fact', 3, 1, '¿Matrícula pagada y sin deuda? (A34)', 'regla A34', { pendBy: ['deuda'] }),
      D('dni', 4, 1, '¿Tiene DNI y no la pidió hoy? (A35)', 'regla A35', { pendBy: ['lim'] }),
      E('fin', 5, 1, 'Constancia emitida'),
      P('nreg', 2, 2, 'No regular: no se emite', 'regla A33', { route: '#certificados', state: 'Aviso de que no cumple regularidad (sin programa activo, sin comisión o libre)' }),
      P('deuda', 3, 2, 'Con deuda: bloqueada', 'regla A34', { route: '#certificados', state: 'Error STUDENT_HAS_DEBT cuando la facturación exige matrícula y sin deuda' }),
      P('lim', 4, 2, 'Sin DNI o ya la generó hoy', 'regla A35', { route: '#certificados', state: 'Mensajes: DNI faltante o "Ya generaste hoy esta constancia"' })
    ],
    edges: [
      X('tram', 'cert', ''), X('cert', 'reg', ''), X('reg', 'fact', 'sí'), X('reg', 'nreg', 'no', { s: ['b', 't'] }),
      X('fact', 'dni', 'sí'), X('fact', 'deuda', 'no', { s: ['b', 't'] }), X('dni', 'fin', 'sí'), X('dni', 'lim', 'no', { s: ['b', 't'] })
    ]
  }
];
