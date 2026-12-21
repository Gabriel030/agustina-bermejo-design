const ROUTE_RULES = [
  [/^asistencia-[a-z]{2}\d{2}-20261209$/, 'asistencia-cerrada', 'Asistencia de una clase cerrada'],
  [/^asistencia-[a-z]{2}\d{2}-\d{8}$/, 'asistencia-cerrada', 'Asistencia de una clase'],
  [/^asistencia-ev05$/, 'asistencia-ev05', null],
  [/^asistencia-dm04$/, 'asistencia-dm04', null],
  [/^asistencia-[a-z]{2}\d{2}$/, 'asistencia-dm01', 'Tomar asistencia de una comisión'],
  [/^comision-ev05$/, 'comision-ev05', null],
  [/^comision-ev02$/, 'comision-ev02', null],
  [/^comision-dm07$/, 'comision-dm07', null],
  [/^comision-dm00$/, 'comision-dm00', null],
  [/^comision-[a-z]{2}\d{2}$/, 'comision-dm01', 'Detalle de una comisión'],
  [/^notas-dm0[47]$/, null, null],
  [/^notas-[a-z]{2}\d{2}$/, 'notas-dm01', 'Cargar notas de una comisión'],
  [/^pedido-p\d+$/, 'pedido-p1', 'Detalle de un pedido'],
  [/^mesa-m\d+$/, 'mesa-m1', 'Detalle de una mesa']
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

  const ACT = {
    theme: () => to('action', null, 'Alterna tema claro u oscuro y guarda la preferencia en el navegador'),
    mnav: () => to('menu', 'inicio-menu', 'Abre o cierra el menú de navegación (visible solo en móvil)'),
    'help-dialog': () => to('dialog', 'inicio-ayuda', 'Abre el diálogo Ayuda con «Manual de ayuda» (móvil)'),
    'help-manual': () => to('action', null, 'Abre el Manual de ayuda (/ayuda); en el prototipo muestra un aviso'),
    later: () => to('state', 'inicio-mas-tarde', 'Oculta el aviso de términos hasta que se cierre la sesión del navegador'),
    'accept-terms': () => to('action', 'perfil-aceptado', 'Marca los términos como aceptados y muestra el aviso "Aceptaste los términos actualizados."'),
    scope: (v) => to('state', v === 'historial' ? 'comisiones-historial' : 'comisiones', `Cambia la lista a ${v === 'historial' ? 'Historial' : 'En curso'}`),
    tbseg: () => to('state', null, 'Filtra las filas de la tabla por el segmento elegido'),
    tbfilt: () => to('state', null, 'Marca o desmarca un valor del filtro de la columna'),
    tbclear: () => to('state', null, 'Limpia la búsqueda y los filtros de la tabla'),
    tbclearcol: () => to('state', null, 'Quita el filtro de esa columna'),
    tbsort: () => to('state', null, 'Ordena la tabla por esa columna'),
    tbpage: () => to('state', null, 'Cambia de página en la tabla'),
    ctab: (v) => to('state', { resumen: 'comision-dm01', alumnos: 'comision-dm01-alumnos', asistencia: 'comision-dm01-asistencia', notas: 'comision-dm01-notas' }[v] || null, `Cambia a la pestaña ${v} de la comisión`),
    mark: (v) => to('action', 'asistencia-dm01-parcial', `Marca al alumno como ${v === 'P' ? 'presente' : 'ausente'}; el resumen y el aviso de faltantes se actualizan`),
    markall: () => to('action', 'asistencia-dm01-completa', 'Marca a todos los alumnos como presentes'),
    attsave: () => to('action', 'asistencia-dm01-guardada', 'Guarda la asistencia de la clase y muestra el aviso con la hora; habilitado solo con todos marcados'),
    export: () => to('action', null, 'Genera la planilla de asistencia (simulado en el prototipo) y muestra un aviso'),
    corr: () => to('dialog', 'asistencia-corr', 'Abre el diálogo Pedir corrección de asistencia para ese alumno'),
    corrsubmit: () => to('action', 'asistencia-corr-enviada', 'Envía el pedido a Preceptoría; sin motivo muestra el error de campo'),
    cancelreq: () => to('dialog', 'pedido-cancelar', 'Abre la confirmación para cancelar el pedido'),
    cancelok: () => to('nav', 'pedidos', 'Retira el pedido, vuelve a Mis pedidos y muestra "Cancelaste el pedido."'),
    savedraft: () => to('action', 'notas-dm01-borrador', 'Guarda el borrador de las notas y muestra un aviso'),
    send: () => to('dialog', 'notas-dm01-enviar', 'Abre la confirmación de envío a aprobación; deshabilitado hasta cargar todas las notas'),
    sendok: () => to('action', 'notas-dm01-enviado', 'Pasa la evaluación a En aprobación (solo lectura) y muestra "Enviaste las notas a aprobación."'),
    calfilter: (v) => to('state', 'calendario-sin-feriados', `Activa o desactiva el filtro ${v}`),
    calsel: () => to('state', 'calendario-dia', 'Selecciona el día y muestra sus eventos en el panel lateral'),
    calview: (v) => to('state', v === 'agenda' ? 'calendario-agenda' : 'calendario', `Cambia la vista a ${v === 'agenda' ? 'Agenda' : 'Mes'}`),
    calprev: () => to('state', null, 'Muestra el mes anterior'),
    calnext: () => to('state', 'calendario-enero', 'Muestra el mes siguiente'),
    caltoday: () => to('state', 'calendario', 'Vuelve al mes y día de hoy'),
    addcal: () => to('action', null, 'Copia el enlace de suscripción al calendario y muestra un aviso'),
    closedlg: () => to('dialog', null, 'Cierra el diálogo y devuelve el foco')
  };
  const MENU = { bell: 'inicio-notif', user: 'inicio-usuario', help: 'inicio-ayuda' };
  const POP = { 'p-k1': ['inicio-infotip', 'Muestra la ayuda sobre Evaluaciones sin enviar'] };

  return function resolve(it) {
    if (it.cls === 'looks-no') return { type: 'looks-no', to: null, text: it.dis ? 'Fila bloqueada: se ve como una fila de lista pero no hace nada (aria-disabled)' : 'Parece clickeable (fila o tarjeta de lista) pero no tiene acción' };
    if (it.cls === 'hidden-yes') {
      const t = it.href ? routeTarget(it.href) : null;
      return { type: 'hidden-yes', to: t && t.k, text: `Es clickeable pero no lo parece (toda la tarjeta es un enlace, sin chevron ni subrayado)${t ? ` → ${t.label} (#${t.hash})` : ''}` };
    }
    if (it.act) {
      const f = ACT[it.act]; if (f) return f(it.v);
      return { type: 'action', to: null, text: `Acción ${it.act}` };
    }
    if (it.menu) return to('menu', MENU[it.menu] || null, { bell: 'Abre el menú de notificaciones', user: 'Abre el menú de usuario (Mi perfil, Cerrar sesión)' }[it.menu] || 'Abre un menú');
    if (it.pop) {
      const p = POP[it.pop];
      if (it.pop.startsWith('k:')) return to('popover', null, 'Abre el menú de acciones de la fila');
      if (it.pop.startsWith('f:')) return to('popover', null, 'Abre el filtro de la columna');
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
    if (it.tag === 'select') return { type: 'field', to: null, text: 'Elige una opción de la lista; cambia la ruta o el filtro según el campo' };
    if (it.tag === 'textarea') return { type: 'field', to: null, text: 'Escribe el motivo del pedido de corrección (obligatorio)' };
    if (it.tag === 'input') {
      if (/gin/.test(it.cname)) return { type: 'field', to: null, text: 'Ingresa la nota del alumno (entero del 1 al 10); recalcula el resultado y el progreso' };
      if (it.itype === 'search') return { type: 'field', to: null, text: 'Filtra la tabla mientras se escribe (sin cambiar de ruta)' };
      return { type: 'field', to: null, text: 'Campo de texto del formulario' };
    }
    if (it.dis) return { type: 'none', to: null, text: 'Deshabilitado (condición no cumplida todavía)' };
    return { type: 'none', to: null, text: 'Sin acción en el prototipo' };
  };
}
