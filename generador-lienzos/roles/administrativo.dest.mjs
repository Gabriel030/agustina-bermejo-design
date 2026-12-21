const ROUTE_RULES = [
  [/^alumno-(7|12)$/, null, null],
  [/^alumno-\d+$/, 'alumno-1', 'Ficha de un alumno'],
  [/^cuenta-7$/, 'cuenta-7', null],
  [/^cuenta-\d+$/, 'cuenta-1', 'Cuenta de un alumno'],
  [/^personal-\d+$/, 'personal-1', 'Ficha de una persona del personal'],
  [/^invitacion-\d+$/, 'invitacion-1', 'Detalle de una oleada'],
  [/^comunicacion-\d+$/, 'comunicacion-1', 'Detalle de un envío'],
  [/^interesado-\d+$/, 'interesado-1', 'Ficha de un interesado'],
  [/^materia-\d+$/, 'materia-1', 'Detalle de una materia'],
  [/^oferta-c\d+$/, 'oferta-c1', 'Detalle de una carrera'],
  [/^oferta-k\d+$/, 'oferta-k1', 'Detalle de un curso'],
  [/^mesa-\d+$/, 'mesa-2', 'Detalle de una mesa'],
  [/^cierre-\d+$/, 'cierre-1', 'Detalle de un cierre de comisión'],
  [/^periodo-\d+$/, 'periodo-1', 'Detalle de un período'],
  [/^descuento-\d+$/, 'descuento-1', 'Detalle de un descuento'],
  [/^precio-\d+$/, 'precio-1', 'Detalle de un precio'],
  [/^corrida-\d+$/, 'corrida-30', 'Detalle de una corrida'],
  [/^pedido-\d+$/, 'pedido-1', 'Detalle de un pedido'],
  [/^verificacion-\d+$/, 'verificacion-1', 'Verificación de un egreso'],
  [/^firmante-\d+$/, 'firmante-1', 'Detalle de un firmante']
];

const FORM_BY_TEXT = [
  [/Nuevo alumno/, 'alumnos-nuevo', 'Abre el diálogo de alta de alumno'],
  [/Nuevo personal/, 'personal-nuevo', 'Abre el diálogo de alta de personal'],
  [/Asignar comisión/, 'personal-asignar', 'Abre el diálogo para asignar una comisión; avisa si el docente tiene comisiones solapadas'],
  [/Dar de baja/, 'personal-baja', 'Abre la confirmación de baja'],
  [/Asignar preceptor/, 'preceptores-asignar', 'Abre el diálogo para asignar un preceptor'],
  [/Registrar licencia/, 'preceptores-licencia-nueva', 'Abre el diálogo para registrar una licencia con reemplazo'],
  [/Nueva oleada/, 'invitaciones-nueva', 'Abre el diálogo para armar una oleada de invitaciones'],
  [/Nuevo envío/, 'comunicaciones-nuevo', 'Abre el diálogo para armar un envío masivo'],
  [/Nueva materia/, 'gestion-academica-materia-nueva', 'Abre el diálogo de alta de materia'],
  [/Nueva carrera/, 'gestion-academica-carrera-nueva', 'Abre el diálogo de alta de carrera'],
  [/Nuevo curso/, null, 'Abre el diálogo de alta de curso'],
  [/Nueva cohorte/, 'gestion-academica-cohorte-nueva', 'Abre el diálogo de alta de cohorte; exige feriados del año cargados'],
  [/Iniciar alta de ciclo/, 'oferta-c1-ciclo', 'Abre el diálogo para iniciar el ciclo; queda en borrador hasta que lo apruebe Dirección'],
  [/Nuevo período/, 'periodos-nuevo', 'Abre el diálogo de alta de período; exige feriados del año cargados'],
  [/Agregar feriado/, 'feriados-nuevo', 'Abre el diálogo para agregar un feriado'],
  [/Inscribir a materias/, 'alumno-1-inscribir', 'Abre el diálogo de inscripción manual a materias'],
  [/Registrar pago/, 'cuenta-7-pago', 'Abre el diálogo para registrar un pago en efectivo'],
  [/Devolver al docente/, 'cierre-1-devolver', 'Abre el diálogo para devolver el cierre al docente con motivo'],
  [/Aprobar cierre/, 'cierre-1-aprobar', 'Abre la confirmación del cierre de la comisión'],
  [/Devolver al alumno/, 'verificacion-2-devolver', 'Abre el diálogo para devolver el egreso con motivo'],
  [/Corregir y reenviar/, 'pedido-3-reenviar', 'Abre el diálogo para corregir el motivo y reenviar el pedido a Dirección'],
  [/Retirar pedido/, 'pedido-1-retirar', 'Abre la confirmación para retirar el pedido']
];

export function makeResolver(screens) {
  const byK = Object.fromEntries(screens.map((s) => [s.k, s]));
  const routeTarget = (hash) => {
    const h = hash.replace(/^#/, '');
    const exact = screens.find((s) => s.h === h && !s.pre.length && !s.mpre);
    if (exact) return { k: exact.k, label: exact.t, hash: h };
    for (const [re, k, label] of ROUTE_RULES) if (re.test(h)) { if (!k) return null; return { k, label: label || byK[k].t, hash: h }; }
    return null;
  };
  const nav = (k, text) => ({ type: 'nav', to: k, text });
  const to = (type, k, text) => ({ type, to: k, text });
  const SEG = {
    'padron.seg': { prospecto: 'alumnos-prospectos', baja: 'alumnos-bajas', activo: 'alumnos' },
    'staff.seg': { off: 'personal-bajas', on: 'personal' },
    'prec.seg': { none: 'preceptores-sin', all: 'preceptores' },
    'bc.seg': { draft: 'comunicaciones-borrador', all: 'comunicaciones' },
    'adm.seg': { hist: 'solicitudes-ingreso-hist', pend: 'solicitudes-ingreso' },
    'asist.seg': { res: 'solicitudes-asistencia-resueltas', pend: 'solicitudes-asistencia' },
    'risk.seg': { exceeded: 'en-riesgo-superaron', all: 'en-riesgo' },
    'mesas.seg': { closed: 'mesas-cerradas', canceled: 'mesas-canceladas', scheduled: 'mesas' },
    'clo.seg': { review: 'cierres-aprobar', all: 'cierres' },
    'runs.seg': { failed: 'corridas-errores', all: 'corridas' },
    'req.seg': { res: 'aprobaciones-resueltos', open: 'aprobaciones' },
    'ver.seg': { hist: 'egresos-por-verificar-hist', pending: 'egresos-por-verificar' },
    'eg.seg': { issued: 'egresos-emitidos', ready: 'egresos' },
    'cert.seg': { issued: 'constancias-emitidas', exceptions: 'constancias-excepciones', requests: 'constancias' }
  };
  const TABS = {
    alumno: { datos: 'alumno-1', cursada: 'alumno-1-cursada', docs: 'alumno-1-docs', cuenta: 'alumno-1-cuenta' },
    academic: { subjects: 'gestion-academica', careers: 'gestion-academica-carreras', courses: 'gestion-academica-cursos', offer: 'gestion-academica-ciclos' },
    prec: { coverage: 'preceptores', leaves: 'preceptores-licencias' },
    fact: { account: 'facturacion', invoices: 'facturacion-comprobantes', contact: 'facturacion-contactar' },
    fin: { collection: 'financiero', issuance: 'financiero-emision' },
    desc: { catalog: 'descuentos', granted: 'descuentos-otorgados' },
    rem: { rules: 'recordatorios', history: 'recordatorios-historial' }
  };
  const tabTarget = (pg, v) => {
    const t = /^alumno-\d+$/.test(pg) ? TABS.alumno : { 'gestion-academica': TABS.academic, preceptores: TABS.prec, facturacion: TABS.fact, financiero: TABS.fin, descuentos: TABS.desc, recordatorios: TABS.rem }[pg];
    return t ? t[v] || null : null;
  };

  const ACT = {
    theme: () => to('action', null, 'Alterna tema claro u oscuro y guarda la preferencia en el navegador'),
    mnav: () => to('menu', 'inicio-menu', 'Abre o cierra el menú de navegación (visible solo en móvil)'),
    'help-dialog': () => to('dialog', 'inicio-ayuda', 'Abre el diálogo Ayuda con «Manual de ayuda» (móvil)'),
    'help-manual': () => to('action', null, 'Abre el Manual de ayuda (/ayuda); en el prototipo muestra un aviso'),
    later: () => to('state', 'inicio-mas-tarde', 'Oculta el aviso de términos hasta que se cierre la sesión del navegador'),
    'accept-terms': () => to('action', 'perfil-aceptado', 'Marca los términos como aceptados y muestra un aviso'),
    reset: () => to('action', null, 'Restablece los datos de demo del prototipo'),
    skip: () => to('nav', null, 'Salta al contenido principal'),
    closedlg: () => to('dialog', null, 'Cierra el diálogo y devuelve el foco'),
    mfilter: () => to('popover', null, 'Abre el panel Ordenar y filtrar de la tabla (móvil)'),
    mfopt: () => to('state', null, 'Elige una opción del panel Ordenar y filtrar'),
    sort: () => to('state', null, 'Ordena la tabla por esa columna'),
    tf: () => to('state', null, 'Marca o desmarca un valor del filtro de la columna'),
    tfclear: () => to('state', null, 'Quita el filtro de esa columna'),
    tclear: () => to('state', null, 'Limpia la búsqueda y los filtros de la tabla'),
    page: () => to('state', null, 'Cambia de página en la tabla'),
    psearch: () => to('state', null, 'Busca una persona'),
    retry: () => to('action', null, 'Reintenta la carga de la pantalla'),
    astable: () => to('state', 'crm-resumen-tabla', 'Muestra el gráfico como tabla'),
    newstudent: () => to('dialog', 'alumnos-nuevo', 'Abre el diálogo de alta de alumno'),
    newlead: () => to('dialog', 'crm-interesados-nuevo', 'Abre el diálogo de alta de interesado'),
    newmesa: () => to('dialog', 'mesas-nueva', 'Abre el diálogo para agendar un llamado'),
    'adm-ok': () => to('action', 'solicitudes-ingreso-aprobada', 'Aprueba la solicitud de ingreso y la pasa al historial'),
    'adm-no': () => to('dialog', 'solicitudes-ingreso-rechazar', 'Abre el diálogo para rechazar con motivo'),
    'asist-ok': () => to('action', null, 'Aprueba la solicitud y corrige la asistencia'),
    'asist-no': () => to('dialog', 'solicitudes-asistencia-rechazar', 'Abre el diálogo para rechazar con motivo'),
    attach: () => to('action', 'solicitudes-asistencia-adjunto', 'Abre el adjunto del pedido'),
    offer: () => to('action', 'listas-espera-ofrecida', 'Ofrece el cupo al alumno en espera y le avisa'),
    lostdlg: () => to('dialog', 'interesado-1-perdido', 'Abre el diálogo para marcar al interesado como perdido'),
    lost: () => to('state', null, 'Muestra los interesados perdidos'),
    contact: () => to('dialog', 'interesado-1-contacto', 'Abre el diálogo para registrar un contacto'),
    'task-done': () => to('action', null, 'Completa la tarea de seguimiento'),
    'mesa-close': () => to('dialog', 'mesa-2-cerrar', 'Abre el diálogo para cerrar el acta; deshabilitado hasta la fecha del examen'),
    'mesa-tribunal': () => to('dialog', 'mesa-2-tribunal', 'Abre el diálogo para cambiar el tribunal'),
    'mesa-move': () => to('dialog', null, 'Abre el diálogo para reprogramar; deshabilitado si la mesa ya cerró'),
    'mesa-cancel': () => to('dialog', null, 'Abre el diálogo para cancelar la mesa con motivo; deshabilitado si ya tiene notas'),
    'mesa-acta': () => to('action', null, 'Descarga el acta de la mesa'),
    'per-close': () => to('dialog', null, 'Abre el diálogo para cerrar el período'),
    dropdlg: () => to('dialog', 'alumno-1-baja', 'Abre la confirmación de baja del alumno'),
    enroll: () => to('dialog', 'alumno-1-inscribir', 'Abre el diálogo de inscripción manual'),
    docok: () => to('action', null, 'Marca el documento como recibido'),
    chg: (v, it) => to('dialog', { debt: 'bloqueo-deuda-pedir', price: 'precio-1-pedir', discount: 'descuento-1-pedir', reminder: 'recordatorios-pedir' }[it.dkind] || null, 'Abre el diálogo de pedido de cambio (paso 1: Editar)'),
    'chg-review': () => to('state', 'precio-1-revisar', 'Pasa al paso 2 "Revisar cambios" (Hoy / Nuevo / Diferencia); deshabilitado hasta modificar un dato'),
    'chg-back': () => to('state', 'precio-1-pedir', 'Vuelve al paso 1 para seguir editando'),
    'chg-send': () => to('action', 'aprobaciones', 'Envía el pedido a Dirección y lo deja en Aprobaciones; una sola propuesta abierta por tema'),
    sel: () => to('state', null, 'Selecciona o quita un egreso de la emisión'),
    'sel-all': () => to('state', 'egresos-seleccion', 'Selecciona o quita todos los egresos listos'),
    invoice: () => to('dialog', 'cuenta-7-comprobante', 'Abre el comprobante de la cuota'),
    remind: () => to('action', 'cuenta-7-recordatorio', 'Envía un recordatorio de pago al alumno y registra el contacto'),
    'sim-run': () => to('action', null, 'Ejecuta la simulación de la cuota'),
    'em-sim': () => to('dialog', 'emision-mensual-simular', 'Abre la vista previa de la emisión sin generar cuotas'),
    'em-open': () => to('state', null, 'Cambia el período del historial de corridas'),
    'retry-run': () => to('action', null, 'Reintenta los ítems fallidos de la corrida'),
    'retry-item': () => to('action', null, 'Reintenta un ítem fallido'),
    'retry-all': () => to('action', 'corrida-29-reintento', 'Reintenta todos los ítems fallidos; los que se resuelven pasan a emitidos'),
    'retry-fail': () => to('action', null, 'Reintenta ese ítem fallido; vuelve a fallar o se emite'),
    pdf: () => to('action', null, 'Descarga el PDF'),
    'cert-issue': () => to('action', 'constancias-emitida', 'Emite la constancia y la pasa a Emitidas'),
    'tpl-history': () => to('dialog', 'plantilla-historial', 'Abre el historial de versiones de la plantilla'),
    'cal-day': () => to('state', 'feriados-dia', 'Elige el día para cargar o editar un feriado'),
    year: (v) => to('state', v === '1' ? 'feriados-2027' : 'feriados', 'Cambia el año del calendario de feriados'),
    month: () => to('state', null, 'Cambia el mes del calendario'),
    'wave-state': () => to('action', null, 'Pausa o reanuda la oleada de invitaciones'),
    'bc-confirm': () => to('action', null, 'Confirma el envío masivo'),
    'exc-days': () => to('state', null, 'Elige la vigencia de la constancia por excepción'),
    'exc-submit': () => to('action', 'constancias-excepciones', 'Emite la constancia por excepción: se consume una sola vez, vence y queda registrada en Auditoría')
  };
  const MENU = { bell: 'inicio-notif', user: 'inicio-usuario', cob: 'inicio-menu-cobranza', help: 'inicio-ayuda' };
  const POP = { 'p-fact': ['inicio-infotip', 'Muestra la ayuda sobre la corrida nocturna'], 'hm-create': ['gestion-academica-crear', 'Abre el menú Crear: carrera, curso y cohorte'] };

  return function resolve(it) {
    if (it.cls === 'looks-no') return { type: 'looks-no', to: null, text: it.dis ? 'Fila bloqueada: se ve como una fila de lista pero no hace nada (aria-disabled)' : 'Parece clickeable (fila o tarjeta de lista) pero no tiene acción' };
    if (it.cls === 'hidden-yes') {
      const t = it.href ? routeTarget(it.href) : null;
      return { type: 'hidden-yes', to: t && t.k, text: `Es clickeable pero no lo parece (toda la tarjeta es un enlace, sin chevron ni subrayado)${t ? ` → ${t.label} (#${t.hash})` : ''}` };
    }
    if (it.act === 'ui') {
      const t = (SEG[it.dk] || {})[it.v];
      return to('state', t || null, 'Filtra la lista por el segmento elegido');
    }
    if (it.act === 'tab') return to('state', tabTarget(String(it.ph || '').replace(/^#/, ''), it.v), `Cambia a la pestaña ${it.text.replace(/\d+$/, '').trim() || it.v}`);
    if (it.act === 'form') {
      const m = FORM_BY_TEXT.find(([re]) => re.test(it.text));
      return m ? to('dialog', m[1], m[2]) : to('dialog', null, `Abre un diálogo con formulario (${it.dform || it.text})`);
    }
    if (it.act) {
      const f = ACT[it.act];
      if (f) return f(it.v, it);
      return { type: 'action', to: null, text: `Acción ${it.act}` };
    }
    if (it.menu) return to('menu', MENU[it.menu] || null, { bell: 'Abre el menú de notificaciones', user: 'Abre el menú de usuario (Mi perfil, Cerrar sesión)' }[it.menu] || 'Abre el menú del grupo de navegación');
    if (it.pop) {
      const p = POP[it.pop];
      if (it.pop.startsWith('f:') || it.pop.startsWith('f-')) return to('popover', null, 'Abre el filtro de la columna');
      if (it.pop.startsWith('hm')) return to('popover', p ? p[0] : null, p ? p[1] : 'Abre el menú de acciones de la pantalla');
      return to('popover', p ? p[0] : null, p ? p[1] : 'Muestra una ayuda contextual');
    }
    const hr = it.dh || it.href;
    if (hr && hr.startsWith('#')) {
      const t = routeTarget(hr);
      if (hr === '#perfil' && it.inMenu) return nav('perfil', 'Mi perfil (#perfil)');
      if (t) return nav(t.k, `${t.label} (#${t.hash})`);
      return { type: 'nav', to: null, text: `Ruta #${hr.replace('#', '')} (sin artboard)` };
    }
    if (hr) return { type: 'nav', to: null, text: `Enlace externo ${hr}` };
    if (it.tag === 'select') return { type: 'field', to: null, text: 'Elige una opción de la lista' };
    if (it.tag === 'textarea') return { type: 'field', to: null, text: 'Escribe el motivo (obligatorio)' };
    if (it.tag === 'input') {
      if (it.itype === 'search') return { type: 'field', to: null, text: 'Filtra la tabla mientras se escribe (sin cambiar de ruta)' };
      return { type: 'field', to: null, text: 'Campo del formulario; valida al enviar y muestra el error bajo el campo' };
    }
    if (it.dis) return { type: 'none', to: null, text: 'Deshabilitado (condición no cumplida todavía)' };
    return { type: 'none', to: null, text: 'Sin acción en el prototipo' };
  };
}
