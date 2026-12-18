const P = (id, col, row, label, note, miss, o = {}) => ({ id, type: 'pending', tipo: o.tipo || 'state', col, row, label, note, miss, routes: o.routes || [] });
const D = (id, col, row, q, pend, o = {}) => ({ id, type: 'decision', tipo: o.tipo || 'state', col, row, q, pend, pendBy: o.pendBy || [] });
const SC = (id, col, row, ref, label) => ({ id, type: 'screen', col, row, ref, label });
const E = (id, col, row, label) => ({ id, type: 'end', col, row, label });
const R = (id, col, row, label) => ({ id, type: 'ref', col, row, label });
const X = (from, to, label, o = {}) => ({ from, to, label, ...o });
const LEG = 'Rombos azules = decisiones; ámbar punteado = estado no dibujado en el prototipo; violeta punteado = regla a confirmar con el dueño; naranja punteado = bucle de reintento.';

export const FLOWS = [
  {
    id: 'inicio-director', title: 'Inicio del Director',
    intro: `El Director entra a su mesa, ve qué requiere su decisión y lo atiende de a uno hasta dejar la mesa al día. ${LEG}`,
    nodes: [
      SC('busq', 0, 0, 'inicio-busqueda', 'Buscar persona (Ctrl K)'),
      SC('ficha', 1, 0, 'alumno-1', 'Ficha del alumno'),
      SC('inicio', 0, 2, 'inicio', 'Inicio con pendientes'),
      D('que', 1, 2, '¿Qué pendiente atiende?'),
      SC('aprob', 2, 0, 'aprobaciones', 'Aprobaciones'),
      SC('bloq', 2, 1, 'bloqueo', 'Bloqueo por deuda'),
      SC('riesgo', 2, 2, 'riesgo', 'Alumnos en riesgo'),
      SC('fin', 2, 3, 'financiero', 'Financiero'),
      SC('bk', 2, 4, 'backups', 'Backups'),
      D('todo', 3, 2, '¿Quedan pendientes?'),
      P('aldia', 4, 1, 'Mesa sin pendientes ("Todo al día")', 'cuando todos los contadores llegan a 0', { route: '#inicio', state: 'Inicio sin trámites ni alertas pendientes' }, { routes: ['inicio-todo-al-dia'] }),
      E('fin2', 5, 1, 'Jornada al día'),
      SC('notif', 0, 4, 'inicio-notif', 'Campanita de notificaciones'),
      SC('perfil', 0, 5, 'perfil', 'Mi perfil · términos pendientes'),
      SC('perfilok', 1, 5, 'perfil-aceptado', 'Términos aceptados')
    ],
    edges: [
      X('inicio', 'busq', 'buscar persona', { s: ['t', 'b'] }), X('busq', 'ficha', 'elige un resultado'),
      X('inicio', 'que', ''), X('que', 'aprob', 'trámites', { s: ['t', 'l'] }), X('que', 'bloq', 'deuda', { s: ['t', 'l'] }), X('que', 'riesgo', 'riesgo', {}),
      X('que', 'fin', 'finanzas', { s: ['b', 'l'] }), X('que', 'bk', 'respaldos', { s: ['b', 'l'] }),
      X('aprob', 'todo', '', { s: ['r', 't'] }), X('bloq', 'todo', '', { s: ['r', 't'] }), X('riesgo', 'todo', ''), X('fin', 'todo', '', { s: ['r', 'b'] }), X('bk', 'todo', '', { s: ['r', 'b'] }),
      X('todo', 'aldia', 'no', { s: ['t', 'l'] }), X('aldia', 'fin2', ''), X('todo', 'inicio', '↺ sí: vuelve a Inicio y toma el siguiente', { s: ['b', 'b'], loop: true, dy: 80 }),
      X('inicio', 'notif', 'campanita', { s: ['b', 't'] }), X('notif', 'perfil', ''), X('perfil', 'perfilok', 'Aceptar')
    ]
  },
  {
    id: 'tablero-financiero', title: 'Tablero financiero y deudores',
    intro: `El Director mira cobranza y emisión, detecta deudores y baja a su estado de cuenta; los estados sin módulo, vacío y error se resuelven antes de leer los paneles. ${LEG}`,
    nodes: [
      SC('fin', 0, 2, 'financiero', 'Financiero · cobranza'),
      D('mod', 1, 2, '¿Facturación encendida?'),
      SC('sinmod', 1, 3, 'financiero-sin-modulo', 'Facturación apagada'),
      D('datos', 2, 2, '¿Hay datos del período?'),
      SC('vacio', 2, 3, 'financiero-vacio', 'Sin datos'),
      D('que', 3, 2, '¿Qué mira?'),
      SC('emi', 4, 0, 'financiero-emision', 'Emisión'),
      SC('tabla', 4, 1, 'financiero-tabla', 'Panel como tabla'),
      SC('derr', 4, 3, 'financiero-deudores-error', 'Deudores con error'),
      SC('dvac', 4, 4, 'financiero-deudores-vacio', 'Sin deudores'),
      SC('cuenta', 5, 2, 'factura-7', 'Estado de cuenta del alumno'),
      SC('pago', 6, 2, 'factura-7-pago', 'Registrar pago'),
      SC('lista', 0, 0, 'facturacion', 'Facturación · cuentas'),
      SC('sim', 2, 0, 'simulador', 'Simulador de cuota'),
      SC('corr', 1, 0, 'corridas', 'Corridas nocturnas'),
      P('mora', 6, 0, 'Recargo diario por mora con tasa versionada', 'regla DR13', { route: '#financiero', state: 'Vista del recargo por mora y suspensión por umbral de días y cuotas' }, { tipo: 'rule', routes: ['mora-recargo'] })
    ],
    edges: [
      X('fin', 'mod', ''), X('mod', 'datos', 'sí'), X('mod', 'sinmod', 'no', { s: ['b', 't'] }),
      X('datos', 'que', 'sí'), X('datos', 'vacio', 'no', { s: ['b', 't'] }),
      X('que', 'emi', 'emisión', { s: ['t', 'l'] }), X('que', 'tabla', 'ver como tabla', { s: ['t', 'l'] }), X('que', 'cuenta', 'un deudor'), X('que', 'derr', 'falla la lista', { s: ['b', 'l'] }), X('que', 'dvac', 'sin deudores', { s: ['b', 'l'] }),
      X('derr', 'fin', '↺ reintentar', { s: ['b', 'b'], loop: true, dy: 80 }),
      X('cuenta', 'pago', 'Registrar pago'), X('pago', 'cuenta', '↺ vuelve a la cuenta', { s: ['t', 't'], loop: true, dy: 120 }),
      X('fin', 'lista', 'por alumno', { s: ['t', 'b'] }), X('lista', 'corr', 'procesos'), X('corr', 'sim', 'simular'), X('cuenta', 'mora', 'recargo', { s: ['t', 'b'] })
    ]
  },
  {
    id: 'reportes-matriz', title: 'Reportes y matriz de estados',
    intro: `Del catálogo a la matriz de estados por materia, con exportación a PDF o planilla y firmantes. ${LEG}`,
    nodes: [
      SC('rep', 0, 1, 'reportes', 'Catálogo de reportes'),
      SC('perm', 0, 2, 'reportes-sin-permiso', 'Reportes sin permiso'),
      SC('mx', 1, 1, 'matriz', 'Matriz de estados'),
      SC('carga', 1, 3, 'matriz-carga', 'Cargando'),
      SC('err', 1, 4, 'matriz-error', 'Error con reintento'),
      D('que', 2, 1, '¿Qué hace?'),
      SC('firm', 3, 0, 'matriz-firmantes', 'Firmantes del reporte'),
      SC('exp', 3, 1, 'matriz-exportar', 'Exportar'),
      D('permex', 4, 1, '¿Tiene permiso de exportar?'),
      SC('sinex', 4, 2, 'matriz-sin-exportacion', 'Sin permiso de exportar'),
      D('okex', 5, 1, '¿Exportó bien?'),
      SC('exerr', 5, 2, 'matriz-exportacion-error', 'Error al exportar'),
      P('desc', 6, 1, 'Archivo generado y descargado', 'PDF o planilla', { route: '#reportes-matriz-de-estados', state: 'Confirmación de archivo descargado' }, { routes: ['matriz-descargada'] }),
      P('topes', 3, 3, 'Topes de filas y de materias de la matriz', 'a confirmar', { route: '#reportes-matriz-de-estados', state: 'Límites de tamaño de la matriz' }, { tipo: 'rule', routes: ['matriz-topes'] })
    ],
    edges: [
      X('rep', 'mx', 'Matriz de estados'), X('rep', 'perm', 'sin permiso', { s: ['b', 't'] }),
      X('mx', 'que', '', { s: ['r', 'l'] }), X('mx', 'carga', 'carga lenta', { s: ['b', 't'] }), X('carga', 'err', 'falla'), X('err', 'mx', '↺ reintentar', { s: ['l', 'b'], loop: true }),
      X('que', 'firm', 'elegir firmantes', { s: ['t', 'l'] }), X('firm', 'exp', ''), X('que', 'exp', 'exportar'), X('que', 'topes', 'matriz muy grande', { s: ['b', 'l'] }),
      X('exp', 'permex', ''), X('permex', 'okex', 'sí'), X('permex', 'sinex', 'no', { s: ['b', 't'] }),
      X('okex', 'desc', 'sí'), X('okex', 'exerr', 'no', { s: ['b', 't'] }), X('exerr', 'exp', '↺ reintentar', { s: ['b', 'b'], loop: true, dy: 90 })
    ]
  },
  {
    id: 'bloqueo-deuda', title: 'Bloqueo por deuda y habilitaciones',
    intro: `La regla se define por contexto (anotarse o rendir) como cantidad de documentos vencidos permitidos (0 a 120); Administración pide una habilitación puntual y el Director la aprueba o la rechaza con motivo (reglas DR1, DR2 y DR4). ${LEG}`,
    nodes: [
      SC('reg', 0, 2, 'bloqueo', 'Regla vigente y habilitaciones'),
      SC('carga', 0, 4, 'bloqueo-carga', 'Cargando'),
      D('que', 1, 2, '¿Qué hace?'),
      SC('sw', 2, 0, 'bloqueo-cambio', 'Revisar cambios: impacto y motivo'),
      D('mot', 3, 0, '¿Escribió el motivo?'),
      P('aplic', 4, 0, 'Cambio aplicado y registrado en Auditoría', 'regla DR2', { route: '#bloqueo-por-deuda', state: 'Regla actualizada con aviso de confirmación' }, { routes: ['bloqueo-aplicado'] }),
      SC('edit', 2, 1, 'bloqueo-editar', 'Tope propio de una materia'),
      SC('hab', 2, 2, 'bloqueo-habilitar', 'Otorgar habilitación'),
      D('val', 3, 2, '¿Datos completos?'),
      SC('herr', 3, 3, 'bloqueo-habilitar-error', 'Errores de campo'),
      P('hok', 4, 2, 'Habilitación vigente hasta su vencimiento', 'regla DR4', { route: '#bloqueo-por-deuda', state: 'Habilitación creada y visible en la lista' }, { routes: ['bloqueo-habilitada'] }),
      P('pide', 0, 0, 'Administración pide la habilitación', 'solicitud al Director', { route: '#aprobaciones-excepciones', state: 'Pedido creado desde Administración' }, { routes: ['pedido-habilitacion'] }),
      SC('exc', 0, 1, 'aprobaciones-excepciones', 'Excepciones pendientes'),
      D('dec', 1, 1, '¿Aprueba?'),
      SC('rech', 1, 0, 'aprobaciones-rechazar', 'Rechazar con motivo'),
      SC('esp', 2, 4, 'bloqueo-espejo', 'Facturación en espejo: no bloquea'),
      SC('alu', 3, 4, 'alumno-7', 'Ficha de un alumno bloqueado'),
      SC('info', 4, 4, 'alumno-7-infotip', 'Por qué no puede inscribirse')
    ],
    edges: [
      X('reg', 'que', ''), X('que', 'sw', 'cambiar la regla', { s: ['t', 'l'] }), X('que', 'edit', 'tope por materia', { s: ['t', 'l'] }), X('que', 'hab', 'otorgar'), X('que', 'esp', 'modo espejo', { s: ['b', 'l'] }),
      X('sw', 'mot', ''), X('mot', 'aplic', 'sí'), X('mot', 'sw', '↺ no: vuelve a escribirlo', { s: ['t', 't'], loop: true, dy: 110 }),
      X('hab', 'val', ''), X('val', 'hok', 'sí'), X('val', 'herr', 'no', { s: ['b', 't'] }), X('herr', 'hab', '↺ completar', { s: ['l', 'b'], loop: true }),
      X('pide', 'exc', ''), X('exc', 'dec', ''), X('dec', 'hab', 'aprueba', { s: ['r', 'l'] }), X('dec', 'rech', 'rechaza', { s: ['t', 'b'] }), X('rech', 'pide', '↺ corrige y reenvía', { s: ['l', 't'], loop: true }),
      X('reg', 'carga', 'carga lenta', { s: ['b', 't'] }), X('esp', 'alu', 'alumno'), X('alu', 'info', 'infotip')
    ]
  },
  {
    id: 'medios-pago', title: 'Medios de pago',
    intro: `Efectivo y transferencia son medios reales; la tarjeta (Mercado Pago) se enciende por cuatro capas y mientras no esté habilitada se muestra como "Próximamente". ${LEG}`,
    nodes: [
      SC('med', 0, 2, 'medios', 'Medios de pago'),
      D('plat', 1, 2, '¿La plataforma habilitó Mercado Pago?'),
      SC('sinp', 1, 3, 'medios-sin-plataforma', 'Sin plataforma'),
      D('conf', 2, 2, '¿Las capas son coherentes?'),
      SC('confl', 2, 3, 'medios-conflicto', 'Conflicto de capas'),
      D('que', 3, 2, '¿Qué hace?'),
      SC('capas', 4, 0, 'medios-capas', 'Capas de encendido'),
      SC('hist', 4, 1, 'medios-historial', 'Historial de cambios'),
      SC('cambio', 4, 2, 'medios-cambio', 'Revisar cambios: impacto y motivo'),
      D('mot', 5, 2, '¿Escribió el motivo?'),
      P('ok', 6, 2, 'Cambio aplicado y registrado en Auditoría', 'regla DR2', { route: '#medios-de-pago', state: 'Medio actualizado con aviso de confirmación' }, { routes: ['medios-aplicado'] }),
      SC('perm', 0, 4, 'medios-sin-permiso', 'Sin permiso'),
      P('prox', 3, 4, 'Tarjeta visible como "Próximamente"', 'hasta que se habilite por configuración', { route: '#medios-de-pago', state: 'Opción de tarjeta deshabilitada con la etiqueta Próximamente' }, { routes: ['medios-proximamente'] })
    ],
    edges: [
      X('med', 'plat', ''), X('plat', 'conf', 'sí'), X('plat', 'sinp', 'no', { s: ['b', 't'] }), X('sinp', 'prox', '', { s: ['r', 'l'] }),
      X('conf', 'que', 'sí'), X('conf', 'confl', 'no', { s: ['b', 't'] }), X('confl', 'med', '↺ corregir la capa', { s: ['l', 'b'], loop: true }),
      X('que', 'capas', 'ver capas', { s: ['t', 'l'] }), X('que', 'hist', 'historial', { s: ['t', 'l'] }), X('que', 'cambio', 'encender o apagar un medio'),
      X('cambio', 'mot', ''), X('mot', 'ok', 'sí'), X('mot', 'cambio', '↺ no: vuelve a escribirlo', { s: ['b', 'b'], loop: true, dy: 90 }),
      X('med', 'perm', 'sin permiso', { s: ['b', 't'] })
    ]
  },
  {
    id: 'ajustes-instituto', title: 'Ajustes del instituto y WhatsApp',
    intro: `Los tres valores reales de configuración se cambian con revisión previa y motivo; el canal de WhatsApp puede estar encendido, apagado o con error. ${LEG}`,
    nodes: [
      SC('aj', 0, 1, 'ajustes', 'Ajustes del instituto'),
      D('rng', 1, 1, '¿El valor está en rango?'),
      SC('rerr', 1, 2, 'ajustes-error', 'Valor fuera de rango'),
      SC('rev', 2, 1, 'ajustes-cambio', 'Revisar cambios'),
      D('mot', 3, 1, '¿Escribió el motivo?'),
      P('ok', 4, 1, 'Cambio aplicado y registrado en Auditoría', 'regla DR2', { route: '#ajustes-del-instituto', state: 'Aviso de ajustes guardados' }, { routes: ['ajustes-guardados'] }),
      SC('wa', 0, 4, 'whatsapp', 'WhatsApp apagado'),
      D('on', 1, 4, '¿Canal encendido?'),
      SC('waon', 2, 4, 'whatsapp-activo', 'WhatsApp encendido'),
      SC('waerr', 1, 5, 'whatsapp-error', 'Error de conexión'),
      SC('pl', 3, 4, 'whatsapp-plantillas', 'Plantillas'),
      SC('hi', 4, 4, 'whatsapp-historial', 'Historial de envíos')
    ],
    edges: [
      X('aj', 'rng', 'edita un valor'), X('rng', 'rev', 'sí'), X('rng', 'rerr', 'no', { s: ['b', 't'] }), X('rerr', 'aj', '↺ corregir', { s: ['l', 'b'], loop: true }),
      X('rev', 'mot', ''), X('mot', 'ok', 'sí'), X('mot', 'rev', '↺ no: vuelve a escribirlo', { s: ['t', 't'], loop: true, dy: 110 }),
      X('wa', 'on', ''), X('on', 'waon', 'sí'), X('on', 'waerr', 'falla', { s: ['b', 't'] }), X('waerr', 'wa', '↺ avisar a soporte y reintentar', { s: ['l', 'b'], loop: true }),
      X('waon', 'pl', 'plantillas'), X('pl', 'hi', 'historial')
    ]
  },
  {
    id: 'backups-auditoria', title: 'Backups (solo lectura) y auditoría',
    intro: `El Director solo consulta el estado de los respaldos; no hay "Hacer backup ahora" en la app. La auditoría se filtra por actor, acción y entidad. ${LEG}`,
    nodes: [
      SC('bk', 0, 1, 'backups', 'Backups · estado'),
      D('est', 1, 1, '¿En qué estado está?'),
      SC('aten', 2, 0, 'backups-atencion', 'Con atención'),
      SC('sinn', 2, 1, 'backups-sin-noticias', 'Sin noticias'),
      SC('sinc', 2, 2, 'backups-sin-configurar', 'Sin configurar'),
      SC('berr', 2, 3, 'backups-error', 'Error con reintento'),
      SC('det', 3, 0, 'backups-detalle', 'Detalle'),
      SC('que', 4, 0, 'backups-que', 'Qué se respalda'),
      SC('como', 5, 0, 'backups-como', 'Cómo restaurar'),
      P('pide', 3, 2, 'Pedir un backup a Plataforma', 'no se hace desde la app', { route: '#backups', state: 'Indicación de a quién pedir un respaldo manual' }, { tipo: 'rule', routes: ['backups-pedir'] }),
      SC('aud', 0, 5, 'auditoria', 'Auditoría'),
      D('perm', 1, 5, '¿Tiene permiso?'),
      SC('sinp', 1, 6, 'auditoria-sin-permiso', 'Auditoría sin permiso'),
      D('dat', 2, 5, '¿Hay registros?'),
      SC('vac', 2, 6, 'auditoria-vacio', 'Sin registros'),
      SC('aerr', 3, 5, 'auditoria-error', 'Error con reintento'),
      SC('acar', 3, 6, 'auditoria-carga', 'Cargando')
    ],
    edges: [
      X('bk', 'est', ''), X('est', 'aten', 'alertas abiertas', { s: ['t', 'l'] }), X('est', 'sinn', 'todo en orden'), X('est', 'sinc', 'sin respaldo', { s: ['b', 'l'] }), X('est', 'berr', 'falla la consulta', { s: ['b', 'l'] }),
      X('berr', 'bk', '↺ reintentar', { s: ['r', 'b'], loop: true, dy: 80 }), X('aten', 'det', 'ver detalle'), X('det', 'que', ''), X('que', 'como', ''), X('sinc', 'pide', '', { s: ['r', 'l'] }),
      X('aud', 'perm', ''), X('perm', 'dat', 'sí'), X('perm', 'sinp', 'no', { s: ['b', 't'] }), X('dat', 'vac', 'no', { s: ['b', 't'] }), X('dat', 'aerr', 'falla la carga', { s: ['r', 'l'] }), X('aerr', 'acar', '↺ reintentar', { s: ['b', 't'] }), X('acar', 'aud', 'carga lenta', { s: ['b', 'b'], loop: true, dy: 80 })
    ]
  },
  {
    id: 'personal-roles', title: 'Alta y roles de personal',
    intro: `Solo el Director edita la grilla de permisos; las bajas se bloquean si la persona tiene comisiones asignadas y los permisos sensibles piden confirmación (reglas DR10 a DR12). ${LEG}`,
    nodes: [
      SC('per', 0, 2, 'personal', 'Personal · activos'),
      D('que', 1, 2, '¿Qué hace?'),
      SC('nuevo', 2, 0, 'personal-nuevo', 'Nuevo integrante'),
      D('val', 3, 0, '¿Datos completos?'),
      SC('nerr', 3, 1, 'personal-nuevo-error', 'Errores de campo'),
      P('nok', 4, 0, 'Integrante creado con su rol', 'se le envía la clave inicial', { route: '#personal', state: 'Integrante nuevo en la lista con aviso de alta' }, { routes: ['personal-creado'] }),
      SC('baja', 2, 2, 'personal-baja', 'Dar de baja con motivo'),
      D('com', 3, 2, '¿Tiene comisiones activas?', 'regla DR12', { pendBy: ['bloq'] }),
      P('bloq', 3, 3, 'Baja bloqueada: tiene asignaciones docentes activas', 'STAFF_HAS_ACTIVE_TEACHING_ASSIGNMENTS', { route: '#personal', state: 'Mensaje de baja bloqueada por comisiones asignadas' }, { routes: ['personal-baja-bloqueada'] }),
      SC('bajas', 4, 2, 'personal-bajas', 'Personal · bajas'),
      SC('rst', 2, 4, 'personal-reset', 'Clave restablecida'),
      SC('roles', 0, 5, 'roles', 'Roles y permisos'),
      D('sens', 1, 5, '¿El permiso es sensible?', 'regla DR11', { pendBy: ['conf'] }),
      P('conf', 2, 5, 'Confirmación explícita del permiso sensible', 'SENSITIVE_PERMISSION_CONFIRMATION_REQUIRED', { route: '#roles-y-permisos', state: 'Diálogo de impacto de un permiso sensible' }, { routes: ['roles-sensible'] }),
      P('fijo', 2, 6, 'Permiso fijo del Director: no se revoca', 'DIRECTOR_FIXED_PERMISSION_NOT_REVOCABLE', { route: '#roles-y-permisos', state: 'Mensaje de permiso fijo no revocable' }, { routes: ['roles-fijo'] }),
      SC('rpers', 3, 5, 'roles-persona', 'Por persona'),
      SC('rsin', 0, 6, 'roles-sin-permiso', 'Sin permiso'),
      SC('prec', 5, 2, 'preceptores', 'Cobertura de preceptoría'),
      SC('asig', 6, 2, 'preceptores-asignar', 'Asignar preceptor'),
      SC('inv', 5, 4, 'invitaciones', 'Invitaciones'),
      SC('com2', 6, 4, 'comunicaciones', 'Comunicaciones')
    ],
    edges: [
      X('per', 'que', ''), X('que', 'nuevo', 'alta', { s: ['t', 'l'] }), X('que', 'baja', 'baja'), X('que', 'rst', 'clave', { s: ['b', 'l'] }),
      X('nuevo', 'val', ''), X('val', 'nok', 'sí'), X('val', 'nerr', 'no', { s: ['b', 't'] }), X('nerr', 'nuevo', '↺ completar', { s: ['l', 'b'], loop: true }),
      X('baja', 'com', ''), X('com', 'bajas', 'no'), X('com', 'bloq', 'sí', { s: ['b', 't'] }), X('bloq', 'baja', '↺ reasigna comisiones y reintenta', { s: ['l', 'b'], loop: true }),
      X('roles', 'sens', ''), X('sens', 'conf', 'sí'), X('sens', 'rpers', 'no', { s: ['t', 'l'] }), X('conf', 'fijo', 'el permiso es fijo', { s: ['b', 't'] }), X('roles', 'rsin', 'sin permiso', { s: ['b', 't'] }),
      X('bajas', 'prec', 'cobertura', { s: ['r', 'l'] }), X('prec', 'asig', 'asignar'), X('inv', 'com2', '')
    ]
  },
  {
    id: 'crear-carrera', title: 'Crear carrera (wizard de 2 pasos)',
    intro: `Datos básicos primero y contenido académico después, con validación por paso; la carrera nueva no existe aún en la UI real y su aprobación se confirma con el dueño. ${LEG}`,
    nodes: [
      SC('of', 0, 1, 'oferta', 'Oferta académica'),
      SC('p1', 1, 1, 'carrera-nueva', 'Paso 1 · Datos básicos'),
      D('v1', 2, 1, '¿Datos básicos completos?'),
      SC('e1', 2, 2, 'carrera-nueva-error', 'Errores de campo'),
      SC('p2', 3, 1, 'carrera-nueva-paso2', 'Paso 2 · Contenido académico'),
      D('v2', 4, 1, '¿Contenido válido?'),
      P('e2', 4, 2, 'Errores del paso 2', 'validación del contenido', { route: '#carrera-nueva', state: 'Paso 2 con errores de campo' }, { routes: ['carrera-nueva-paso2-error'] }),
      P('env', 5, 1, 'Carrera creada y enviada a aprobación', 'regla a confirmar: quién aprueba una carrera', { route: '#carrera-nueva', state: 'Carrera creada con confirmación' }, { tipo: 'rule', routes: ['carrera-nueva-ok'] }),
      SC('det', 6, 1, 'oferta-c1', 'Detalle de la carrera')
    ],
    edges: [
      X('of', 'p1', 'Nueva carrera'), X('p1', 'v1', 'Siguiente'), X('v1', 'p2', 'sí'), X('v1', 'e1', 'no', { s: ['b', 't'] }), X('e1', 'p1', '↺ completar', { s: ['l', 'b'], loop: true }),
      X('p2', 'v2', 'Crear'), X('v2', 'env', 'sí'), X('v2', 'e2', 'no', { s: ['b', 't'] }), X('e2', 'p2', '↺ corregir', { s: ['l', 'b'], loop: true }), X('env', 'det', '')
    ]
  },
  {
    id: 'crear-materia', title: 'Crear materia (wizard de 4 pasos)',
    intro: `Alta de una materia en cuatro pasos y envío a aprobación; el Director revisa las materias nuevas en su bandeja. ${LEG}`,
    nodes: [
      SC('banco', 0, 1, 'gestion', 'Banco de materias'),
      SC('p1', 1, 1, 'materia-nueva', 'Paso 1'),
      D('v1', 2, 1, '¿Paso completo?'),
      SC('e1', 2, 2, 'materia-nueva-error', 'Errores de campo'),
      P('p234', 3, 1, 'Pasos 2 a 4 del wizard', 'correlativas, carga horaria y régimen', { route: '#materia-nueva', state: 'Pasos 2, 3 y 4 con sus validaciones' }, { routes: ['materia-nueva-paso2'] }),
      P('env', 4, 1, 'Materia enviada a aprobación', 'queda pendiente de Dirección', { route: '#materia-nueva', state: 'Confirmación de materia creada' }, { routes: ['materia-nueva-ok'] }),
      SC('apr', 5, 1, 'aprobaciones-materias', 'Aprobaciones de materias'),
      D('dec', 6, 1, '¿Aprueba?'),
      E('fin', 7, 1, 'Materia en el banco'),
      SC('rech', 6, 2, 'aprobaciones-rechazar', 'Rechazar con motivo')
    ],
    edges: [
      X('banco', 'p1', 'Nueva materia'), X('p1', 'v1', 'Siguiente'), X('v1', 'p234', 'sí'), X('v1', 'e1', 'no', { s: ['b', 't'] }), X('e1', 'p1', '↺ completar', { s: ['l', 'b'], loop: true }),
      X('p234', 'env', ''), X('env', 'apr', ''), X('apr', 'dec', ''), X('dec', 'fin', 'sí'), X('dec', 'rech', 'no', { s: ['b', 't'] }), X('rech', 'p1', '↺ el autor corrige y reenvía', { s: ['b', 'b'], loop: true, dy: 100 })
    ]
  },
  {
    id: 'oferta-planes', title: 'Oferta académica: planes, versiones y correlativas',
    intro: `Carreras y cursos con sus ciclos; el plan de estudios se versiona y las correlativas se editan por materia; los esquemas de evaluación pasan por aprobación y se rechazan con motivo (reglas DR5 y DR9). ${LEG}`,
    nodes: [
      SC('of', 0, 2, 'oferta', 'Oferta · carreras'),
      D('tipo', 1, 2, '¿Carrera o curso?'),
      SC('cur', 2, 0, 'oferta-cursos', 'Oferta · cursos'),
      SC('k1', 3, 0, 'oferta-k1', 'Curso con ciclo en borrador'),
      SC('c1', 2, 2, 'oferta-c1', 'Carrera · ciclos'),
      D('tab', 3, 2, '¿Qué revisa?'),
      SC('plan', 4, 1, 'oferta-c1-plan', 'Plan de estudios'),
      SC('ver', 4, 2, 'oferta-c1-versiones', 'Versiones del plan'),
      SC('anios', 4, 3, 'oferta-c1-anios', 'Años lectivos'),
      SC('coh', 4, 4, 'oferta-c1-cohortes', 'Cohortes'),
      P('corr', 5, 1, 'Correlativas: no permite ciclos de dependencia', 'edición por materia', { route: '#oferta-c1', state: 'Error al crear una correlativa circular' }, { routes: ['correlativa-error'] }),
      P('nv', 5, 2, 'Nueva versión del plan', 'versión programada con vigencia', { route: '#oferta-c1', state: 'Diálogo de nueva versión con su validación' }, { routes: ['plan-nueva-version'] }),
      SC('esq', 0, 5, 'esquemas', 'Esquemas de evaluación'),
      SC('nesq', 1, 5, 'esquemas-nuevo', 'Nuevo esquema'),
      SC('apr', 2, 5, 'aprobaciones-evaluacion', 'Aprobaciones de evaluación'),
      D('dec', 3, 5, '¿Aprueba?'),
      P('fin', 4, 5, 'Esquema aprobado: se crean los finales', 'regla DR5', { route: '#aprobaciones-evaluacion', state: 'Esquema aprobado con aviso' }, { routes: ['esquema-aprobado'] }),
      P('rec', 3, 6, 'Rechazado con motivo: vuelve al autor', 'regla DR5', { route: '#aprobaciones-evaluacion', state: 'Esquema rechazado con motivo' }, { routes: ['esquema-rechazado'] })
    ],
    edges: [
      X('of', 'tipo', ''), X('tipo', 'c1', 'carrera'), X('tipo', 'cur', 'curso', { s: ['t', 'l'] }), X('cur', 'k1', ''),
      X('c1', 'tab', ''), X('tab', 'plan', 'plan', { s: ['t', 'l'] }), X('tab', 'ver', 'versiones'), X('tab', 'anios', 'años', { s: ['b', 'l'] }), X('tab', 'coh', 'cohortes', { s: ['b', 'l'] }),
      X('plan', 'corr', ''), X('ver', 'nv', ''), X('corr', 'plan', '↺ corregir', { s: ['t', 't'], loop: true, dy: 90 }),
      X('esq', 'nesq', 'Nuevo esquema'), X('nesq', 'apr', 'queda pendiente'), X('apr', 'dec', ''), X('dec', 'fin', 'sí'), X('dec', 'rec', 'no', { s: ['b', 't'] }), X('rec', 'nesq', '↺ el autor corrige y reenvía', { s: ['b', 'b'], loop: true, dy: 90 })
    ]
  },
  {
    id: 'periodos-feriados', title: 'Períodos, feriados y años lectivos',
    intro: `No se puede crear un período en un año sin feriados cargados; Administración los carga y el Director reintenta (el alta con validación y el aviso de feriados faltantes del año siguiente). ${LEG}`,
    nodes: [
      SC('per', 0, 2, 'periodos', 'Períodos'),
      D('que', 1, 2, '¿Qué hace?'),
      SC('nuevo', 2, 0, 'periodo-nuevo', 'Nuevo período'),
      D('val', 3, 0, '¿Datos completos?'),
      SC('nerr', 3, 1, 'periodo-nuevo-error', 'Errores de campo'),
      D('fer', 4, 0, '¿El año tiene feriados?'),
      SC('sinf', 4, 1, 'periodo-sin-feriados', 'Año sin feriados'),
      P('carga', 5, 1, 'Administración carga los feriados', 'luego se reintenta el alta', { route: '#feriados', state: 'Carga de feriados del año por Administración' }, { routes: ['feriados-carga'] }),
      P('ok', 5, 0, 'Período creado', 'con ventana de inscripción', { route: '#periodos', state: 'Aviso de período creado' }, { routes: ['periodo-creado'] }),
      SC('edit', 2, 2, 'periodo-editar', 'Editar período'),
      SC('menu', 2, 3, 'periodos-menu', 'Acciones de la fila'),
      SC('insc', 3, 3, 'periodos-inscripcion', 'Inscripción abierta a mano'),
      SC('info', 2, 4, 'periodos-infotip', 'Período cerrado: sin acciones'),
      P('alert', 6, 0, 'Alerta de feriados faltantes del año siguiente', 'aviso anticipado', { route: '#periodos', state: 'Alerta visible en Períodos cuando faltan feriados del próximo año' }, { routes: ['periodos-alerta-feriados'] }),
      SC('anios', 0, 5, 'anios', 'Años lectivos'),
      SC('asm', 1, 5, 'anios-sin-modulo', 'Facturación apagada'),
      SC('aerr', 2, 5, 'anios-error', 'Error con reintento'),
      P('cron', 3, 5, 'Cronograma y aviso de anticipación', 'regla a confirmar con el dueño', { route: '#anios-lectivos', state: 'Valores definitivos del cronograma' }, { tipo: 'rule', routes: ['anios-cronograma'] })
    ],
    edges: [
      X('per', 'que', ''), X('que', 'nuevo', 'nuevo', { s: ['t', 'l'] }), X('que', 'edit', 'editar'), X('que', 'menu', 'acciones', { s: ['b', 'l'] }), X('que', 'info', 'cerrado', { s: ['b', 'l'] }),
      X('nuevo', 'val', ''), X('val', 'fer', 'sí'), X('val', 'nerr', 'no', { s: ['b', 't'] }), X('nerr', 'nuevo', '↺ completar', { s: ['l', 'b'], loop: true }),
      X('fer', 'ok', 'sí'), X('fer', 'sinf', 'no', { s: ['b', 't'] }), X('sinf', 'carga', ''), X('carga', 'nuevo', '↺ reintenta el alta', { s: ['b', 'b'], loop: true, dy: 100 }), X('ok', 'alert', ''),
      X('menu', 'insc', 'Abrir inscripción'), X('anios', 'asm', 'módulo apagado', { s: ['r', 'l'] }), X('asm', 'aerr', 'falla'), X('aerr', 'cron', '')
    ]
  },
  {
    id: 'aprobaciones-tramites', title: 'Aprobaciones: materias, ciclos, reclamos y notas',
    intro: `El Director aprueba o rechaza cada trámite; rechazar exige motivo y el solicitante corrige y reenvía, lo que cierra el bucle (reglas DR3 a DR9). ${LEG}`,
    nodes: [
      SC('band', 0, 2, 'aprobaciones', 'Bandeja · egresos'),
      SC('carga', 0, 4, 'aprobaciones-carga', 'Cargando'),
      SC('err', 0, 5, 'aprobaciones-error', 'Error con reintento'),
      SC('vac', 0, 6, 'aprobaciones-vacio', 'Sin trámites'),
      D('tipo', 1, 2, '¿Qué tipo de trámite?'),
      SC('exc', 2, 0, 'aprobaciones-excepciones', 'Excepciones'),
      SC('rec', 2, 1, 'aprobaciones-reclamos', 'Excepciones por reclamo'),
      SC('eva', 2, 2, 'aprobaciones-evaluacion', 'Config. de evaluación'),
      SC('ofe', 2, 3, 'aprobaciones-oferta', 'Ciclos de oferta'),
      SC('mat', 2, 4, 'aprobaciones-materias', 'Materias'),
      SC('not', 2, 5, 'aprobaciones-notas', 'Notas por publicar'),
      SC('hor', 2, 6, 'aprobaciones-horarios', 'Horarios de comisión'),
      SC('det', 3, 2, 'aprobaciones-detalle', 'Detalle del trámite'),
      D('dec', 4, 2, '¿Aprueba?'),
      SC('ok', 5, 1, 'aprobaciones-aprobado', 'Aprobado: aviso al solicitante'),
      SC('rdlg', 5, 3, 'aprobaciones-rechazar', 'Rechazar con motivo'),
      D('mot', 6, 3, '¿Escribió el motivo?'),
      SC('rerr', 6, 4, 'aprobaciones-rechazar-error', 'Error: escribí el motivo'),
      SC('rech', 7, 3, 'aprobaciones-rechazado', 'Rechazado: pasa al historial'),
      P('reenv', 8, 3, 'El solicitante corrige y reenvía', 'bucle DR3', { route: '#aprobaciones', state: 'Trámite reenviado de nuevo a Pendientes' }, { routes: ['aprobaciones-reenviado'] }),
      SC('ciclo', 3, 3, 'ciclo-12', 'Revisión de ciclo'),
      D('com', 4, 4, '¿Comisiones completas?'),
      SC('cerr', 5, 5, 'ciclo-12-error', 'Comisiones incompletas'),
      SC('cok', 5, 4, 'ciclo-12-aprobado', 'Ciclo aprobado'),
      SC('crech', 6, 5, 'ciclo-12-rechazar', 'Rechazar ciclo con motivo'),
      P('notas', 3, 5, 'Autorizar o devolver notas con motivo', 'regla DR6', { route: '#aprobaciones-notas', state: 'Circuito de autorización de notas confirmado' }, { tipo: 'rule', routes: ['notas-circuito'] })
    ],
    edges: [
      X('band', 'tipo', ''), X('band', 'carga', 'carga lenta', { s: ['b', 't'] }), X('carga', 'err', 'falla'), X('carga', 'vac', 'sin trámites', { s: ['b', 't'] }),
      X('tipo', 'exc', 'excepciones', { s: ['t', 'l'] }), X('tipo', 'rec', 'reclamos', { s: ['t', 'l'] }), X('tipo', 'eva', 'evaluación'), X('tipo', 'ofe', 'ciclos', { s: ['b', 'l'] }), X('tipo', 'mat', 'materias', { s: ['b', 'l'] }), X('tipo', 'not', 'notas', { s: ['b', 'l'] }), X('tipo', 'hor', 'horarios', { s: ['b', 'l'] }),
      X('eva', 'det', 'abre un trámite'), X('det', 'dec', ''), X('dec', 'ok', 'sí', { s: ['t', 'l'] }), X('dec', 'rdlg', 'no', { s: ['b', 'l'] }),
      X('rdlg', 'mot', ''), X('mot', 'rech', 'sí'), X('mot', 'rerr', 'no', { s: ['b', 't'] }), X('rerr', 'rdlg', '↺ escribir el motivo', { s: ['l', 'b'], loop: true }),
      X('rech', 'reenv', ''), X('reenv', 'band', '↺ vuelve a la bandeja', { s: ['t', 't'], loop: true, dy: 160 }),
      X('ofe', 'ciclo', 'Revisar ciclo'), X('ciclo', 'com', ''), X('com', 'cok', 'sí'), X('com', 'cerr', 'no', { s: ['b', 'l'] }), X('cerr', 'crech', 'rechazar'), X('crech', 'ciclo', '↺ vuelve a borrador y al autor', { s: ['b', 'b'], loop: true, dy: 100 }),
      X('not', 'notas', '', { s: ['r', 'l'] })
    ]
  },
  {
    id: 'notas-credito-reembolsos', title: 'Notas de crédito, reembolsos y comprobantes',
    intro: `Desde la cuenta del alumno se registra un pago, se emite una nota de crédito (que pasa por aprobación), se reembolsa o se carga un comprobante. ${LEG}`,
    nodes: [
      SC('cuenta', 0, 2, 'factura-7', 'Estado de cuenta'),
      D('que', 1, 2, '¿Qué hace?'),
      SC('pago', 2, 0, 'factura-7-pago', 'Registrar pago'),
      SC('nc', 2, 1, 'nota-credito', 'Nota de crédito'),
      D('val', 3, 1, '¿Datos completos?'),
      SC('nerr', 3, 2, 'nota-credito-error', 'Errores de campo'),
      P('nenv', 4, 1, 'Nota de crédito enviada a aprobación', 'regla DR3', { route: '#nota-de-credito-7-1', state: 'Confirmación de nota de crédito enviada' }, { routes: ['nota-credito-enviada'] }),
      SC('apr', 5, 1, 'aprobaciones-facturacion', 'Aprobaciones de facturación'),
      D('dec', 6, 1, '¿Aprueba?'),
      E('fin', 7, 1, 'Nota de crédito aplicada'),
      P('rech', 6, 2, 'Rechazada con motivo: el solicitante corrige', 'bucle DR3', { route: '#aprobaciones-facturacion', state: 'Rechazo con motivo y reenvío' }, { routes: ['nota-credito-rechazada'] }),
      SC('reem', 2, 3, 'reembolso', 'Reembolso'),
      P('reok', 3, 3, 'Reembolso real al medio de pago', 'diferido por el motor de facturación', { route: '#reembolso-7', state: 'Confirmación de reembolso' }, { tipo: 'rule', routes: ['reembolso-ok'] }),
      SC('comp', 2, 4, 'comprobante', 'Cargar comprobante'),
      D('cval', 3, 4, '¿Datos completos?'),
      SC('cerr', 3, 5, 'comprobante-error', 'Errores de campo'),
      P('cok', 4, 4, 'Comprobante cargado', 'queda pendiente de verificación', { route: '#cargar-comprobante-7', state: 'Confirmación de comprobante cargado' }, { routes: ['comprobante-ok'] })
    ],
    edges: [
      X('cuenta', 'que', ''), X('que', 'pago', 'pago', { s: ['t', 'l'] }), X('que', 'nc', 'nota de crédito', { s: ['t', 'l'] }), X('que', 'reem', 'reembolso', { s: ['b', 'l'] }), X('que', 'comp', 'comprobante', { s: ['b', 'l'] }),
      X('nc', 'val', ''), X('val', 'nenv', 'sí'), X('val', 'nerr', 'no', { s: ['b', 't'] }), X('nerr', 'nc', '↺ completar', { s: ['l', 'b'], loop: true }),
      X('nenv', 'apr', ''), X('apr', 'dec', ''), X('dec', 'fin', 'sí'), X('dec', 'rech', 'no', { s: ['b', 't'] }), X('rech', 'nc', '↺ corrige y reenvía', { s: ['b', 'b'], loop: true, dy: 100 }),
      X('reem', 'reok', ''), X('comp', 'cval', ''), X('cval', 'cok', 'sí'), X('cval', 'cerr', 'no', { s: ['b', 't'] }), X('cerr', 'comp', '↺ completar', { s: ['l', 'b'], loop: true })
    ]
  },
  {
    id: 'precios-descuentos', title: 'Precios, descuentos y recordatorios',
    intro: `El precio vigente se cambia con una nueva versión con fecha de vigencia; los descuentos se otorgan por alumno y los recordatorios de pago se configuran por reglas (reglas DR2 y DR13). ${LEG}`,
    nodes: [
      SC('pre', 0, 1, 'precios', 'Precios'),
      SC('p1', 1, 1, 'precio-1', 'Detalle y versiones'),
      SC('nv', 2, 1, 'precio-1-nueva', 'Nueva versión'),
      D('val', 3, 1, '¿Datos completos?'),
      SC('nerr', 3, 2, 'precio-1-nueva-error', 'Errores de campo'),
      P('ok', 4, 1, 'Versión programada con su vigencia', 'regla DR2', { route: '#precio-1', state: 'Confirmación de nueva versión de precio' }, { routes: ['precio-version-ok'] }),
      SC('des', 0, 4, 'descuentos', 'Descuentos'),
      SC('d1', 1, 4, 'descuento-1', 'Detalle de un descuento'),
      SC('otg', 2, 4, 'descuento-otorgar', 'Otorgar a un alumno'),
      D('dval', 3, 4, '¿Datos completos?'),
      SC('derr', 3, 5, 'descuento-otorgar-error', 'Errores de campo'),
      P('dok', 4, 4, 'Descuento otorgado: pasa por aprobación si corresponde', 'regla DR3', { route: '#otorgar-descuento-7', state: 'Confirmación de descuento otorgado' }, { routes: ['descuento-ok'] }),
      SC('nd', 1, 5, 'descuentos-nuevo', 'Nuevo descuento'),
      SC('tp', 0, 7, 'terminos-pago-anual', 'Términos del pago anual'),
      SC('tpv', 1, 7, 'terminos-pago-anual-vista', 'Vista previa'),
      SC('rec', 2, 7, 'recordatorios', 'Recordatorios de pago'),
      SC('rn', 3, 7, 'recordatorios-nueva', 'Nueva regla'),
      SC('rq', 4, 7, 'recordatorios-quitar', 'Quitar regla'),
      SC('ms', 5, 7, 'mails-simulados', 'Mails simulados'),
      P('mora', 5, 5, 'Mora y recargo diario', 'regla DR13', { route: '#recordatorios-de-pago', state: 'Reglas de mora con tasa versionada' }, { tipo: 'rule', routes: ['mora-reglas'] })
    ],
    edges: [
      X('pre', 'p1', 'abre un precio'), X('p1', 'nv', 'Nueva versión'), X('nv', 'val', ''), X('val', 'ok', 'sí'), X('val', 'nerr', 'no', { s: ['b', 't'] }), X('nerr', 'nv', '↺ completar', { s: ['l', 'b'], loop: true }),
      X('des', 'd1', ''), X('d1', 'otg', 'Otorgar'), X('otg', 'dval', ''), X('dval', 'dok', 'sí'), X('dval', 'derr', 'no', { s: ['b', 't'] }), X('derr', 'otg', '↺ completar', { s: ['l', 'b'], loop: true }), X('des', 'nd', 'Nuevo', { s: ['b', 't'] }),
      X('tp', 'tpv', ''), X('rec', 'rn', ''), X('rn', 'rq', ''), X('rq', 'ms', ''), X('rec', 'tp', '', { s: ['l', 'r'] }), X('ms', 'mora', '', { s: ['t', 'b'] })
    ]
  },
  {
    id: 'emision-borradores', title: 'Emisión mensual y borradores',
    intro: `La emisión del mes genera borradores que se aprueban de a uno o todos juntos; si falla, se reintenta. ${LEG}`,
    nodes: [
      SC('em', 0, 2, 'emision', 'Emisión mensual'),
      D('que', 1, 2, '¿Qué hace?'),
      SC('items', 2, 0, 'emision-items', 'Ítems del mes'),
      SC('hist', 2, 1, 'emision-historial', 'Historial'),
      P('run', 2, 2, 'Ejecutar emisión ahora (confirmación)', 'genera los borradores del mes', { route: '#emision-mensual', state: 'Diálogo de confirmación de la emisión' }, { routes: ['emision-confirmar'] }),
      D('okrun', 3, 2, '¿La emisión se completó?'),
      SC('err', 3, 3, 'emision-error', 'Error de emisión'),
      SC('bor', 4, 2, 'emision-borradores', 'Borradores'),
      D('modo', 5, 2, '¿Uno por uno o todos?'),
      SC('todos', 6, 1, 'emision-borradores-todos', 'Aprobar y emitir todos'),
      P('uno', 6, 3, 'Aprobar o descartar un borrador', 'acción por fila', { route: '#emision-borradores', state: 'Aviso al aprobar o descartar un borrador' }, { routes: ['emision-borrador-ok'] }),
      E('fin', 7, 2, 'Cuotas emitidas')
    ],
    edges: [
      X('em', 'que', ''), X('que', 'items', 'ítems', { s: ['t', 'l'] }), X('que', 'hist', 'historial', { s: ['t', 'l'] }), X('que', 'run', 'ejecutar'),
      X('run', 'okrun', ''), X('okrun', 'bor', 'sí'), X('okrun', 'err', 'no', { s: ['b', 't'] }), X('err', 'run', '↺ reintentar', { s: ['l', 'b'], loop: true }),
      X('bor', 'modo', ''), X('modo', 'todos', 'todos', { s: ['t', 'l'] }), X('modo', 'uno', 'uno por uno', { s: ['b', 'l'] }), X('todos', 'fin', '', { s: ['r', 't'] }), X('uno', 'fin', '', { s: ['r', 'b'] })
    ]
  },
  {
    id: 'importacion-inicial', title: 'Importación inicial con deshacer',
    intro: `Solo se importa con la facturación apagada y el lote validado; para importar hace falta una palabra de confirmación, y una importación se puede deshacer salvo que esté bloqueada (regla DR8). ${LEG}`,
    nodes: [
      SC('imp', 0, 2, 'importacion', 'Historial de importaciones'),
      SC('vac', 0, 4, 'importacion-vacio', 'Sin historial'),
      D('fac', 1, 2, '¿Facturación apagada?'),
      SC('act', 1, 3, 'importacion-facturacion-activa', 'Facturación activa: bloqueada'),
      SC('nueva', 2, 2, 'importacion-nueva', 'Nueva importación'),
      D('lote', 3, 2, '¿El lote valida sin errores?'),
      SC('fall', 3, 3, 'importacion-fallida', 'Lote con errores por fila'),
      P('conf', 4, 2, 'Palabra de confirmación e importación', 'IMPORT_CONFIRMATION_INVALID si no coincide', { route: '#importacion-inicial', state: 'Diálogo de confirmación con palabra y estado Importando' }, { routes: ['importacion-confirmar'] }),
      SC('des', 5, 2, 'importacion-deshacer', 'Deshacer importación'),
      D('pal', 6, 2, '¿Escribió la palabra de confirmación?'),
      SC('derr', 6, 3, 'importacion-deshacer-error', 'Error: palabra incorrecta'),
      D('blk', 7, 2, '¿Se puede deshacer?', 'regla DR8', { pendBy: ['bloq'] }),
      P('bloq', 7, 3, 'Deshacer bloqueado', 'IMPORT_ROLLBACK_BLOCKED', { route: '#importacion-1-deshacer', state: 'Mensaje de reversión bloqueada' }, { routes: ['importacion-deshacer-bloqueado'] }),
      P('ok', 8, 2, 'Importación deshecha', 'queda en el historial', { route: '#importacion-inicial', state: 'Lote revertido con aviso' }, { routes: ['importacion-deshecha'] })
    ],
    edges: [
      X('imp', 'fac', ''), X('imp', 'vac', 'sin lotes', { s: ['b', 't'] }), X('fac', 'nueva', 'sí'), X('fac', 'act', 'no', { s: ['b', 't'] }),
      X('nueva', 'lote', ''), X('lote', 'conf', 'sí'), X('lote', 'fall', 'no', { s: ['b', 't'] }), X('fall', 'nueva', '↺ corregir y volver a subir', { s: ['l', 'b'], loop: true }),
      X('conf', 'des', 'después, si hace falta', {}), X('des', 'pal', ''), X('pal', 'blk', 'sí'), X('pal', 'derr', 'no', { s: ['b', 't'] }), X('derr', 'des', '↺ escribirla de nuevo', { s: ['l', 'b'], loop: true }),
      X('blk', 'ok', 'sí'), X('blk', 'bloq', 'no', { s: ['b', 't'] })
    ]
  },
  {
    id: 'crm-contactos', title: 'CRM y contactos',
    intro: `El embudo, los interesados con su ficha y el registro de contactos; el presupuesto se ve en solo lectura. ${LEG}`,
    nodes: [
      SC('res', 0, 1, 'crm-resumen', 'Resumen del embudo'),
      SC('tab', 1, 1, 'crm-resumen-tabla', 'Gráfico como tabla'),
      SC('tbl', 0, 2, 'crm-tablero', 'Tablero'),
      SC('per', 1, 2, 'crm-perdidos', 'Perdidos'),
      SC('int', 2, 1, 'crm-interesados', 'Interesados'),
      SC('nuevo', 3, 0, 'crm-interesado-nuevo', 'Nuevo interesado'),
      SC('ficha', 3, 1, 'interesado-1', 'Ficha del interesado'),
      D('acc', 4, 1, '¿Qué hace?'),
      SC('cont', 5, 0, 'interesado-1-contacto', 'Contacto registrado'),
      SC('perd', 5, 1, 'interesado-1-perdido', 'Marcar como perdido'),
      P('pok', 6, 1, 'Interesado perdido con motivo', 'sale del embudo', { route: '#interesado-1', state: 'Interesado marcado como perdido' }, { routes: ['interesado-1-perdido-ok'] }),
      SC('tar', 2, 3, 'tareas', 'Mis tareas'),
      SC('pre', 3, 3, 'presupuesto', 'Presupuesto'),
      SC('con', 0, 5, 'contactos', 'Contactos'),
      D('est', 1, 5, '¿Qué estado tiene?'),
      SC('carga', 2, 4, 'contactos-carga', 'Cargando'),
      SC('vac', 2, 5, 'contactos-vacio', 'Sin contactos'),
      SC('err', 2, 6, 'contactos-error', 'Error con reintento'),
      SC('sin', 2, 7, 'contactos-sin-permiso', 'Sin acceso')
    ],
    edges: [
      X('res', 'tab', ''), X('res', 'tbl', '', { s: ['b', 't'] }), X('tbl', 'per', ''), X('res', 'int', '', { s: ['t', 't'], loop: false }), X('int', 'nuevo', 'alta', { s: ['t', 'l'] }), X('int', 'ficha', 'abre'),
      X('ficha', 'acc', ''), X('acc', 'cont', 'contacto', { s: ['t', 'l'] }), X('acc', 'perd', 'perdido'), X('perd', 'pok', ''), X('cont', 'ficha', '↺ vuelve a la ficha', { s: ['t', 't'], loop: true, dy: 90 }),
      X('int', 'tar', '', { s: ['b', 't'] }), X('tar', 'pre', ''),
      X('con', 'est', ''), X('est', 'carga', 'carga lenta', { s: ['t', 'l'] }), X('est', 'vac', 'sin contactos'), X('est', 'err', 'falla', { s: ['b', 'l'] }), X('est', 'sin', 'sin permiso', { s: ['b', 'l'] }), X('err', 'con', '↺ reintentar', { s: ['r', 'b'], loop: true, dy: 80 })
    ]
  },
  {
    id: 'alumnos-asistencia', title: 'Alumnos, asistencia, mesas y cierres',
    intro: `El Director consulta alumnos y puede resolver asistencia, mesas y cierres como el resto del equipo; el cierre de comisión lo cierra el Director o Subdirector (regla DR3). ${LEG}`,
    nodes: [
      SC('pad', 0, 2, 'alumnos', 'Padrón de alumnos'),
      D('que', 1, 2, '¿Qué hace?'),
      SC('nuevo', 2, 0, 'alumnos-nuevo', 'Nuevo alumno'),
      D('val', 3, 0, '¿Datos completos?'),
      SC('nerr', 3, 1, 'alumnos-nuevo-error', 'Errores de campo'),
      SC('ficha', 2, 2, 'alumno-1', 'Ficha del alumno'),
      SC('insc', 3, 2, 'alumno-1-inscribir', 'Inscribir a materias'),
      SC('baja', 4, 2, 'alumno-1-baja', 'Dar de baja'),
      SC('riesgo', 2, 3, 'riesgo', 'Alumnos en riesgo'),
      SC('asist', 2, 4, 'asistencia', 'Solicitudes de asistencia'),
      D('dec', 3, 4, '¿Aprueba o rechaza?'),
      SC('aprob', 4, 4, 'asistencia-aprobada', 'Aprobada'),
      SC('rdlg', 4, 5, 'asistencia-rechazar', 'Rechazar con motivo'),
      SC('espera', 0, 6, 'espera', 'Listas de espera'),
      SC('reu', 1, 6, 'reuniones', 'Reuniones informativas'),
      SC('mesas', 2, 6, 'mesas', 'Mesas de examen'),
      SC('mesa', 3, 6, 'mesa-1', 'Detalle de una mesa'),
      SC('cie', 4, 6, 'cierres', 'Cierres de comisión'),
      SC('ccer', 5, 6, 'cierre-cerrar', 'Cerrar comisión'),
      P('cok', 6, 6, 'Comisión cerrada: solo se reabre con Dirección', 'confirmación', { route: '#cierres-de-comision', state: 'Comisión cerrada con aviso' }, { routes: ['cierre-cerrado'] })
    ],
    edges: [
      X('pad', 'que', ''), X('que', 'nuevo', 'alta', { s: ['t', 'l'] }), X('que', 'ficha', 'abre una ficha'), X('que', 'riesgo', 'en riesgo', { s: ['b', 'l'] }), X('que', 'asist', 'asistencia', { s: ['b', 'l'] }),
      X('nuevo', 'val', ''), X('val', 'ficha', 'sí', { s: ['b', 't'] }), X('val', 'nerr', 'no', { s: ['b', 't'] }), X('nerr', 'nuevo', '↺ completar', { s: ['l', 'b'], loop: true }),
      X('ficha', 'insc', 'inscribir'), X('insc', 'baja', 'baja'),
      X('asist', 'dec', ''), X('dec', 'aprob', 'aprueba'), X('dec', 'rdlg', 'rechaza', { s: ['b', 'l'] }), X('rdlg', 'asist', '↺ el solicitante corrige y reenvía', { s: ['b', 'b'], loop: true, dy: 90 }),
      X('espera', 'reu', ''), X('reu', 'mesas', ''), X('mesas', 'mesa', ''), X('mesa', 'cie', ''), X('cie', 'ccer', ''), X('ccer', 'cok', '')
    ]
  },
  {
    id: 'titulaciones', title: 'Egresos, constancias y firmantes',
    intro: `Egresos verificados se emiten desde el Director; la constancia por excepción exige un motivo de 10 a 500 caracteres y el Director no decide la propia (regla DR14). ${LEG}`,
    nodes: [
      SC('egr', 0, 1, 'egresos', 'Egresos · por emitir'),
      SC('edet', 1, 1, 'egresos-detalle', 'Detalle del egresado'),
      D('req', 2, 1, '¿Cumple todos los requisitos?'),
      SC('eemi', 2, 2, 'egresos-emitidos', 'Emitidos'),
      SC('eimp', 2, 0, 'egresos-importados', 'Revisión de importados'),
      P('emit', 3, 1, 'Certificado emitido y registrado en Auditoría', 'emisión', { route: '#egresos', state: 'Confirmación de certificado emitido' }, { routes: ['egreso-emitido'] }),
      SC('evac', 0, 2, 'egresos-vacio', 'Sin egresados'),
      SC('con', 0, 4, 'constancias', 'Constancias · pedidos'),
      SC('cem', 1, 4, 'constancias-emitidas', 'Emitidas'),
      SC('exc', 2, 4, 'constancias-excepcion', 'Emitir por excepción'),
      D('cval', 3, 4, '¿Motivo de 10 a 500 caracteres?'),
      SC('cerr', 3, 5, 'constancias-excepcion-error', 'Errores de campo'),
      D('prop', 4, 4, '¿La decide otra persona?', 'regla DR14', { pendBy: ['own'] }),
      P('own', 4, 5, 'No se decide la propia excepción', 'OWN_EXCEPTION_DECISION', { route: '#constancias-por-excepcion', state: 'Mensaje de excepción propia no permitida' }, { routes: ['constancia-excepcion-propia'] }),
      P('cok', 5, 4, 'Excepción emitida: queda en Auditoría', 'vigencia en días', { route: '#constancias-por-excepcion', state: 'Confirmación de excepción emitida' }, { routes: ['constancia-excepcion-ok'] }),
      SC('pla', 0, 7, 'plantilla', 'Plantilla de certificados'),
      SC('fir', 1, 7, 'firmantes', 'Firmantes'),
      SC('fvac', 2, 7, 'firmantes-vacio', 'Sin firmantes'),
      SC('fnue', 3, 7, 'firmantes-nuevo', 'Nuevo firmante')
    ],
    edges: [
      X('egr', 'edet', ''), X('edet', 'req', ''), X('req', 'emit', 'sí'), X('req', 'eemi', 'no: queda en espera', { s: ['b', 't'] }), X('egr', 'evac', 'sin egresados', { s: ['b', 't'] }), X('egr', 'eimp', 'importados', { s: ['t', 'l'] }),
      X('con', 'cem', ''), X('cem', 'exc', 'por excepción'), X('exc', 'cval', ''), X('cval', 'prop', 'sí'), X('cval', 'cerr', 'no', { s: ['b', 't'] }), X('cerr', 'exc', '↺ completar', { s: ['l', 'b'], loop: true }),
      X('prop', 'cok', 'sí'), X('prop', 'own', 'no', { s: ['b', 't'] }),
      X('pla', 'fir', ''), X('fir', 'fvac', 'sin cargar'), X('fvac', 'fnue', 'Nuevo firmante')
    ]
  }
];
