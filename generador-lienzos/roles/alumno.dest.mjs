const ROUTE_RULES = [
  [/^cuota-matricula$/, 'cuota-matricula', null],
  [/^cuota-(\d+)$/, 'cuota-1', 'Detalle de una cuota'],
  [/^materia-dm01-asistencia$/, 'materia-dm01-asistencia', null],
  [/^materia-dm02-asistencia$/, 'materia-dm02-asistencia', null],
  [/^materia-dm03-asistencia$/, 'materia-dm03-asistencia', null],
  [/^materia-(dm\d+)$/, 'materia-dm01', 'Resumen de una materia'],
  [/^oferta-curso-/, 'oferta-detalle-curso', 'Detalle de un curso'],
  [/^oferta-/, 'oferta-detalle-carrera', 'Detalle de una carrera'],
  [/^pago-tarjeta-/, 'pago-tarjeta', 'Pago con tarjeta'],
  [/^pago-transferencia-/, 'pago-transferencia', 'Pago por transferencia']
];

export function makeResolver(screens) {
  const byK = Object.fromEntries(screens.map((s) => [s.k, s]));
  const routeTarget = (hash) => {
    const h = hash.replace(/^#/, '');
    const exact = screens.find((s) => s.h === h && !s.pre.length && !s.mpre);
    if (exact) return { k: exact.k, label: exact.t, hash: h };
    for (const [re, k, label] of ROUTE_RULES) if (re.test(h)) return { k, label: label || byK[k].t, hash: h };
    return null;
  };
  const nav = (k, text) => ({ type: 'nav', to: k, text });
  const to = (type, k, text) => ({ type, to: k, text });

  const ACT = {
    theme: () => to('action', null, 'Alterna tema claro u oscuro y guarda la preferencia en el navegador'),
    mnav: () => to('menu', 'inicio-menu', 'Abre o cierra el menú de navegación (visible solo en móvil)'),
    later: () => to('state', 'inicio-mas-tarde', 'Oculta el aviso de términos hasta que se cierre la sesión del navegador'),
    'accept-terms': () => to('action', 'perfil-aceptado', 'Marca los términos como aceptados y muestra el aviso "Aceptaste los términos actualizados."'),
    cstate: (v) => to('state', v === 'cursadas' ? 'carrera-cursadas' : 'carrera', `Filtra las materias: ${v === 'cursadas' ? 'Cursadas (vacío)' : 'En curso'}`),
    ctab: (v) => to('state', { materias: 'carrera', notas: 'carrera-notas', mesas: 'carrera-mesas', asistencia: 'carrera-asistencia', plan: 'carrera-plan', tramites: 'carrera-tramites' }[v], `Cambia a la pestaña ${v} de la carrera`),
    mtab: (v) => to('state', v === 'notas' ? 'materia-dm01-notas' : v === 'asistencia' ? 'materia-dm01-asistencia' : 'materia-dm01', `Cambia a la pestaña ${v} de la materia`),
    cotab: (v) => to('state', v === 'terminados' ? 'cursos-terminados' : 'cursos', `Muestra cursos ${v === 'terminados' ? 'terminados' : 'en curso'}`),
    ptab: (v) => to('state', v === 'descuentos' ? 'pagos-descuentos' : 'pagos', `Cambia a la pestaña ${v === 'descuentos' ? 'Mis descuentos' : 'Cuotas'}`),
    paystate: (v) => to('state', { all: 'pagos', venc: 'pagos-vencidas' }[v] || null, `Filtra cuotas por estado: ${{ all: 'Todas', pend: 'Pendientes', venc: 'Vencidas', pag: 'Pagadas' }[v]}`),
    payfilter: () => to('state', null, 'Filtra la tabla por mes de vencimiento'),
    payclear: () => to('state', 'pagos', 'Limpia la búsqueda y los filtros de la tabla'),
    calfilter: (v) => to('state', 'calendario-sin-feriados', `Activa o desactiva el filtro ${v === 'hol' ? 'Feriados' : 'Vencimientos'}`),
    calsub: (v) => to('state', 'calendario-materia', `Filtra eventos por materia: ${v}`),
    calsel: () => to('state', 'calendario-dia', 'Selecciona el día y muestra sus eventos en el panel lateral'),
    calview: (v) => to('state', v === 'agenda' ? 'calendario-agenda' : 'calendario', `Cambia la vista a ${v === 'agenda' ? 'Agenda' : 'Mes'}`),
    calprev: () => to('state', null, 'Muestra el mes anterior'),
    calnext: () => to('state', 'calendario-enero', 'Muestra el mes siguiente'),
    caltoday: () => to('state', 'calendario', 'Vuelve al mes y día de hoy'),
    ofilter: (v) => to('state', { Todo: 'oferta', Carreras: 'oferta-carreras', Cursos: 'oferta-cursos' }[v], `Filtra la oferta: ${v}`),
    gocursos: () => to('nav', 'oferta-cursos', 'Fija el filtro de Oferta en Cursos y navega a #oferta'),
    addcal: () => to('action', null, 'Copia el enlace de suscripción al calendario y muestra un aviso'),
    receipt: () => to('action', null, 'Descarga el comprobante y muestra un aviso'),
    apply: () => to('action', 'oferta-inscripto', 'Registra el interés y muestra "Te anotaste en la lista de interesados"'),
    closedlg: () => to('dialog', null, 'Cierra el diálogo y devuelve el foco'),
    enroll: () => to('dialog', 'carrera-inscripcion', 'Abre el diálogo de inscripción. Con deuda vencida navega a #bloqueado-deuda; si ya está inscripto a todo, avisa'),
    enrollok: () => to('action', 'carrera-inscripcion-ok', 'Confirma la inscripción (DM03), muestra aviso y actualiza la lista; sin selección solo cierra'),
    payyear: () => to('dialog', 'pagos-anio-medios', 'Abre el diálogo Elegí cómo pagar para el año completo'),
    pay: () => to('dialog', 'cuota-medios', 'Abre el diálogo Elegí cómo pagar'),
    paycontinue: () => to('nav', 'pago-tarjeta', 'Tarjeta: marca la cuota En revisión y va a #pago-tarjeta-N. Transferencia: va a #pago-transferencia-N')
  };
  const MENU = { estudios: 'inicio-menu', bell: 'inicio-notif', user: 'inicio-usuario' };
  const POP = { 'p-ev': ['inicio-infotip', 'Muestra la ayuda sobre Próximos eventos'], 'f-month': ['pagos-filtro-mes', 'Abre el menú de filtro por mes de vencimiento'], 'p-mora': [null, 'Muestra la ayuda sobre el recargo por mora (5% desde el día 20)'] };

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
    if (it.menu) return to('menu', MENU[it.menu] || null, { estudios: 'Abre el submenú Estudios (Mis carreras, Mis cursos, Calendario, Mis certificados)', bell: 'Abre el menú de notificaciones', user: 'Abre el menú de usuario (Mi perfil, Cerrar sesión)' }[it.menu] || 'Abre un menú');
    if (it.pop) { const p = POP[it.pop]; return to('popover', p ? p[0] : null, p ? p[1] : 'Muestra una ayuda contextual'); }
    const hr = it.dh || it.href;
    if (hr && hr.startsWith('#')) {
      const t = routeTarget(hr);
      if (hr === '#perfil' && it.inMenu) return nav('perfil', 'Mi perfil (#perfil)');
      if (t) return nav(t.k, `${t.label} (#${t.hash})`);
      return { type: 'nav', to: null, text: `Ruta #${hr.replace('#', '')} (sin artboard)` };
    }
    if (hr) return { type: 'nav', to: null, text: `Enlace externo ${hr}` };
    if (it.tag === 'input') {
      if (it.itype === 'radio') return { type: 'field', to: null, text: 'Elige el medio de pago (tarjeta o transferencia)' };
      if (it.itype === 'checkbox') return { type: 'field', to: null, text: 'Marca la materia a inscribir' };
      if (it.itype === 'file') return { type: 'field', to: null, text: 'Adjunta el comprobante (PDF o imagen)' };
      if (it.itype === 'search') return { type: 'field', to: null, text: 'Filtra la tabla mientras se escribe (sin cambiar de ruta)' };
      return { type: 'field', to: null, text: 'Campo de texto del formulario' };
    }
    if (it.tag === 'button' && it.submit) return { type: 'action', to: 'cuota-comprobante-enviado', text: 'Envía el comprobante: con datos completos pasa a #cuota-N En revisión; con datos faltantes muestra errores de campo' };
    if (it.dis) return { type: 'none', to: null, text: 'Deshabilitado (no hay más páginas)' };
    return { type: 'none', to: null, text: 'Sin acción en el prototipo' };
  };
}
