const ROUTE_RULES = [
  [/^alumnos-docs$/, 'alumnos-docs', null],
  [/^alumno-(\d+)$/, 'alumno', 'Ficha de un alumno'],
  [/^interesado-(\d+)$/, 'interesado', 'Ficha de un interesado'],
  [/^mesa-(\d+)$/, 'mesa', 'Detalle de una mesa'],
  [/^oferta-k/, 'oferta-detalle-curso', 'Detalle de un curso'],
  [/^oferta-/, 'oferta-detalle', 'Detalle de una carrera']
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
  const SEGS = {
    'padron.seg': { activo: ['alumnos', 'Activos'], prospecto: ['alumnos-prospectos', 'Prospectos'], baja: ['alumnos-bajas', 'Bajas'] },
    'asist.seg': { pend: ['asistencia', 'Pendientes'], res: ['asistencia-resueltas', 'Resueltas'] },
    'adm.seg': { pend: ['ingreso', 'Pendientes'], hist: ['ingreso-historial', 'Historial'] },
    'meet.seg': { next: ['reuniones', 'Próximas'], done: ['reuniones-realizadas', 'Realizadas'], canceled: ['reuniones-canceladas', 'Canceladas'] },
    'mesas.seg': { scheduled: ['mesas', 'Agendadas'], closed: ['mesas-cerradas', 'Cerradas'], canceled: ['mesas-canceladas', 'Canceladas'] },
    'risk.seg': { all: ['riesgo', 'Todas'], exceeded: ['riesgo-superaron', 'Superaron el máximo'], near: ['riesgo-cerca', 'Cerca del límite'] },
    'offer.seg': { Carreras: ['oferta', 'Carreras'], Cursos: ['oferta-cursos', 'Cursos'] }
  };
  const TABS = { cursada: ['alumno-cursada', 'Cursada y asistencia'], docs: ['alumno-docs', 'Documentación'], datos: ['alumno', 'Datos'] };
  const ACT = {
    theme: () => to('action', null, 'Alterna tema claro u oscuro y guarda la preferencia en el navegador'),
    mnav: () => to('menu', 'inicio-menu-ingreso', 'Abre o cierra el menú de navegación (visible solo en móvil)'),
    'help-dialog': () => to('dialog', 'inicio-ayuda', 'Abre el diálogo Ayuda con «Manual de ayuda» (móvil)'),
    'help-manual': () => to('action', null, 'Abre el Manual de ayuda (/ayuda); en el prototipo muestra un aviso'),
    psearch: () => to('dialog', 'inicio-busqueda', 'Abre la búsqueda de persona por nombre, DNI o legajo (también con Ctrl K)'),
    later: () => to('state', 'inicio-mas-tarde', 'Oculta el aviso de términos hasta que se cierre la sesión del navegador'),
    'accept-terms': () => to('action', 'perfil-aceptado', 'Marca los términos como aceptados y muestra el aviso "Aceptaste los términos actualizados."'),
    reset: () => to('action', null, 'Reinicia los datos de demo (solo prototipo)'),
    skip: () => to('none', null, 'Salta al contenido principal (accesibilidad)'),
    closedlg: () => to('dialog', null, 'Cierra el diálogo y devuelve el foco'),
    mfilter: () => to('dialog', 'alumnos-ordenar', 'Abre Ordenar y filtrar (en móvil reemplaza los filtros por columna)'),
    sort: () => to('state', null, 'Ordena la tabla por esa columna (ascendente y descendente)'),
    page: () => to('state', null, 'Cambia de página del listado'),
    tf: () => to('state', null, 'Marca o desmarca una opción del filtro de la columna'),
    tfclear: () => to('state', null, 'Limpia el filtro de esa columna'),
    tclear: () => to('state', null, 'Limpia la búsqueda y todos los filtros de la tabla'),
    mfopt: () => to('state', null, 'Marca o desmarca una opción de filtro en el diálogo'),
    retry: (v) => to('nav', v ? 'alumnos' : null, 'Reintenta la carga: vuelve a la pantalla sin el estado de error'),
    astable: () => to('state', 'crm-resumen-tabla', 'Alterna el gráfico entre barras y tabla'),
    newstudent: () => to('dialog', 'alumno-nuevo', 'Abre el formulario Nuevo alumno'),
    newlead: () => to('dialog', 'crm-interesado-nuevo', 'Abre el formulario Nuevo interesado'),
    newmeet: () => to('dialog', 'reunion-nueva', 'Abre el formulario Nueva reunión informativa'),
    newmesa: () => to('dialog', 'mesa-nueva', 'Abre el formulario Nuevo llamado'),
    newcycle: () => to('dialog', 'ciclo-nuevo', 'Abre Iniciar alta de ciclo (queda en borrador)'),
    newperiod: () => to('dialog', 'periodo-nuevo', 'Abre el formulario Nuevo período'),
    'asist-no': () => to('dialog', 'asistencia-rechazar', 'Abre el diálogo para rechazar la solicitud con motivo obligatorio'),
    'asist-ok': () => to('action', 'asistencia-aprobada', 'Aprueba la solicitud: se aplica el cambio de asistencia y avisa las faltas resultantes'),
    attach: () => to('dialog', 'asistencia-adjunto', 'Abre el adjunto de la solicitud (sin vista previa en el prototipo)'),
    'adm-no': () => to('dialog', 'ingreso-rechazar', 'Abre el diálogo para rechazar la solicitud de ingreso con motivo obligatorio'),
    'adm-ok': () => to('action', 'ingreso-aprobada', 'Aprueba la solicitud: la persona pasa al padrón como alumno activo; con documentación incompleta queda con documentos pendientes'),
    offer: () => to('action', 'espera-ofrecida', 'Ofrece el cupo a la persona: avisa por correo y la fila pasa a Esperando respuesta'),
    'meet-cancel': () => to('dialog', 'reunion-cancelar', 'Abre el diálogo para cancelar la reunión con motivo obligatorio'),
    dropdlg: () => to('dialog', 'baja-dialogo', 'Abre el diálogo Dar de baja con motivo'),
    enroll: () => to('dialog', 'alumno-inscribir', 'Abre el diálogo para inscribir al alumno a materias disponibles'),
    docok: () => to('action', 'alumno-docs-recibido', 'Registra el documento como recibido y avisa'),
    lost: () => to('dialog', 'crm-perdidos', 'Abre la lista de interesados perdidos con su motivo'),
    lostdlg: () => to('dialog', 'interesado-perdido-dialogo', 'Abre el diálogo Marcar como perdido con motivo'),
    contact: () => to('action', 'interesado-contacto', 'Registra un contacto con el interesado (actualiza la fecha de último contacto)'),
    'task-done': () => to('action', 'tareas-completada', 'Completa la tarea y la saca de la lista'),
    'mesa-close': () => to('dialog', 'mesa-cerrar-acta', 'Abre la confirmación Cerrar acta'),
    'mesa-acta': () => to('action', 'mesa-acta-descargada', 'Genera el acta (en el prototipo no se descarga archivo)'),
    'mesa-move': () => to('dialog', 'mesa-reprogramar', 'Abre el diálogo Reprogramar mesa'),
    'mesa-tribunal': () => to('dialog', 'mesa-tribunal', 'Abre el diálogo Asignar tribunal (mínimo dos integrantes)'),
    'mesa-cancel': () => to('dialog', 'mesa-cancelar', 'Abre el diálogo Cancelar mesa con motivo'),
    'per-insc': () => to('action', 'periodo-inscripcion', 'Abre o cierra la inscripción del período a mano y avisa'),
    'per-close': () => to('dialog', 'periodo-cerrar', 'Abre la confirmación Cerrar período (no se puede deshacer)')
  };
  const MENU = {
    ing: ['inicio-menu-ingreso', 'Abre el menú Ingreso (Solicitudes y espera, Interesados (CRM))'],
    cur: ['inicio-menu-cursada', 'Abre el menú Cursada (Solicitudes de asistencia, Alumnos en riesgo, Mesas de examen (finales))'],
    ofe: ['inicio-menu-oferta', 'Abre el menú Oferta y calendario (Ciclos y comisiones, Períodos)'],
    help: ['inicio-ayuda', 'Abre el menú Ayuda (Manual de ayuda)'],
    bell: ['inicio-notif', 'Abre el menú de notificaciones'],
    user: ['inicio-usuario', 'Abre el menú de usuario (Mi perfil, Cerrar sesión)']
  };
  const POP = {
    'p-just': ['inicio-infotip', 'Muestra la ayuda sobre Justificaciones'],
    'p-adm': ['ingreso-infotip', 'Muestra qué pasa al aprobar una solicitud de ingreso'],
    'p-riskh': ['riesgo-infotip', 'Muestra qué significa cerca del límite'],
    'p-enroll': ['alumno-deuda-infotip', 'Muestra por qué no se puede inscribir (cuota vencida)'],
    'p-react': ['baja-reactivar-infotip', 'Muestra por qué no se puede reactivar (solo Dirección)'],
    'p-per2': ['periodos-infotip', 'Muestra por qué un período cerrado no tiene acciones'],
    mm: ['mesa-menu', 'Abre el menú Más acciones de la mesa'],
    'f-padron-alert': ['alumnos-filtro', 'Abre el filtro de la columna Alertas'],
    'f-asist-tipo': ['asistencia-filtro', 'Abre el filtro de la columna Tipo']
  };

  return function resolve(it) {
    if (it.cls === 'looks-no') return { type: 'looks-no', to: null, text: it.dis ? 'Fila bloqueada: se ve como una fila de lista pero no hace nada (aria-disabled)' : 'Parece clickeable (fila o tarjeta de lista) pero no tiene acción' };
    if (it.cls === 'hidden-yes') {
      const t = it.href ? routeTarget(it.href) : null;
      return { type: 'hidden-yes', to: t && t.k, text: `Es clickeable pero no lo parece (toda la tarjeta es un enlace, sin chevron ni subrayado)${t ? ` → ${t.label} (#${t.hash})` : ''}` };
    }
    if (it.act === 'ui') { const g = (SEGS[it.dk] || {})[it.v]; return to('state', g ? g[0] : null, g ? `Cambia el segmentado a ${g[1]}` : `Cambia la opción ${it.v}`); }
    if (it.act === 'tab') { const g = TABS[it.v]; return to('state', g ? g[0] : null, `Cambia a la pestaña ${g ? g[1] : it.v} de la ficha`); }
    if (it.act) {
      const f = ACT[it.act]; if (f) return f(it.v);
      return { type: 'action', to: null, text: `Acción ${it.act}` };
    }
    if (it.menu) { const m = MENU[it.menu]; return to('menu', m ? m[0] : null, m ? m[1] : 'Abre un menú'); }
    if (it.pop) {
      if (/^rm-/.test(it.pop)) return to('popover', null, 'Abre el menú de acciones de la fila');
      if (/^p-al-/.test(it.pop)) return to('popover', null, 'Muestra las alertas adicionales del alumno');
      if (/^f-/.test(it.pop)) { const p = POP[it.pop]; return to('popover', p ? p[0] : null, p ? p[1] : 'Abre el filtro y orden de la columna'); }
      const p = POP[it.pop]; return to('popover', p ? p[0] : null, p ? p[1] : 'Muestra una ayuda contextual');
    }
    const hr = it.dh || it.href;
    if (hr && hr.startsWith('#')) {
      const t = routeTarget(hr);
      if (hr === '#perfil' && it.inMenu) return nav('perfil', 'Mi perfil (#perfil)');
      if (t) return nav(t.k, `${t.label} (#${t.hash})`);
      return { type: 'nav', to: null, text: `Ruta #${hr.replace('#', '')} (sin artboard)` };
    }
    if (hr) return { type: 'nav', to: null, text: `Enlace externo ${hr}` };
    if (it.tag === 'input') {
      if (it.itype === 'checkbox') return { type: 'field', to: null, text: 'Marca una opción (materia, integrante del tribunal o filtro)' };
      if (it.itype === 'search') return { type: 'field', to: null, text: 'Filtra la tabla mientras se escribe (sin cambiar de ruta)' };
      if (it.itype === 'date') return { type: 'field', to: null, text: 'Elige una fecha' };
      if (it.itype === 'time') return { type: 'field', to: null, text: 'Elige una hora' };
      return { type: 'field', to: null, text: 'Campo de texto del formulario' };
    }
    if (it.tag === 'select') return { type: 'field', to: null, text: 'Elige una opción de la lista' };
    if (it.tag === 'textarea') return { type: 'field', to: null, text: 'Escribe el motivo' };
    if (it.tag === 'button' && it.submit) return { type: 'action', to: null, text: 'Confirma el formulario: con datos completos aplica el cambio y avisa; con datos faltantes muestra errores de campo y mantiene el diálogo abierto' };
    if (it.dis) return { type: 'none', to: null, text: 'Deshabilitado (el motivo aparece en el ícono de ayuda al lado)' };
    return { type: 'none', to: null, text: 'Sin acción en el prototipo' };
  };
}
