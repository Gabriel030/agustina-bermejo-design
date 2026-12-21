const ROUTE_RULES = [
  [/^alumno-(\d+)$/, 'alumno-1', 'Ficha de un alumno'],
  [/^factura-\d+$/, 'factura-7', 'Estado de cuenta de un alumno'],
  [/^interesado-(\d+)$/, 'interesado-1', 'Ficha de un interesado'],
  [/^mesa-(\d+)$/, 'mesa-1', 'Detalle de una mesa'],
  [/^oferta-k/, 'oferta-k1', 'Detalle de un curso'],
  [/^oferta-/, 'oferta-c1', 'Detalle de una carrera'],
  [/^ciclo-\d+$/, 'ciclo-12', 'Revisión de un ciclo'],
  [/^periodo-editar-\d+$/, 'periodo-editar', 'Editar un período'],
  [/^nota-de-credito-/, 'nota-credito', 'Nota de crédito'],
  [/^reembolso-/, 'reembolso', 'Reembolso'],
  [/^cargar-comprobante-/, 'comprobante', 'Cargar comprobante'],
  [/^otorgar-descuento-/, 'descuento-otorgar', 'Otorgar descuento'],
  [/^descuento-\d+$/, 'descuento-1', 'Detalle de un descuento'],
  [/^precio-\d+-nueva-version$/, 'precio-1-nueva', 'Nueva versión de precio'],
  [/^precio-\d+$/, 'precio-1', 'Detalle de un precio'],
  [/^importacion-\d+-deshacer$/, 'importacion-deshacer', 'Deshacer importación'],
  [/^importacion-\d+$/, 'importacion-fallida', 'Detalle de un lote importado']
];

export function makeResolver(screens) {
  const byK = Object.fromEntries(screens.map((s) => [s.k, s]));
  const routeTarget = (hash) => {
    const h = hash.replace(/^#/, '');
    const exact = screens.find((s) => s.h === h && !s.pre.length && !s.mpre);
    if (exact) return { k: exact.k, label: exact.t, hash: h };
    for (const [re, k, label] of ROUTE_RULES) if (re.test(h) && byK[k]) return { k, label: label || byK[k].t, hash: h };
    return null;
  };
  const nav = (k, text) => ({ type: 'nav', to: k, text });
  const to = (type, k, text) => ({ type, to: k, text });
  const SEGS = {
    'padron.seg': { activo: ['alumnos', 'Activos'], prospecto: ['alumnos-prospectos', 'Prospectos'], baja: ['alumnos-bajas', 'Bajas'] },
    'risk.seg': { all: ['riesgo', 'Todas'], exceeded: ['riesgo-superaron', 'Superaron el máximo'], near: ['riesgo-cerca', 'Cerca del límite'] },
    'staff.seg': { active: ['personal', 'Activos'], off: ['personal-bajas', 'Bajas'] },
    'cov.seg': { all: ['preceptores', 'Todas'], none: ['preceptores-sin', 'Sin preceptor activo'], with: ['preceptores', 'Con preceptor'] },
    'bc.seg': { all: ['comunicaciones', 'Todos'], draft: ['comunicaciones-borrador', 'Borrador'] },
    'meet.seg': { next: ['reuniones', 'Próximas'], done: ['reuniones-realizadas', 'Realizadas'] },
    'asist.seg': { pend: ['asistencia', 'Pendientes'], res: ['asistencia-resueltas', 'Resueltas'] },
    'offer.seg': { Carreras: ['oferta', 'Carreras'], Cursos: ['oferta-cursos', 'Cursos'] },
    'mesas.seg': { scheduled: ['mesas', 'Agendadas'], closed: ['mesas-cerradas', 'Cerradas'] },
    'clo.seg': { ready: ['cierres', 'Para cerrar'], open: ['cierres-pendientes', 'Con pendientes'], closed: ['cierres-cerradas', 'Cerradas'] },
    'appr.seg': { pending: ['aprobaciones', 'Pendientes'], hist: ['aprobaciones-historial', 'Historial'] },
    'cert.seg': { pending: ['constancias', 'Pedidos'], issued: ['constancias-emitidas', 'Emitidas'] },
    'grad.seg': { pending: ['egresos', 'Por emitir'], issued: ['egresos-emitidos', 'Emitidos'], imported: ['egresos-importados', 'Revisión de importados'] }
  };
  const TABS = {
    cursada: ['alumno-1-cursada', 'Cursada y asistencia'], docs: ['alumno-1-docs', 'Documentación'], datos: ['alumno-1', 'Datos'],
    plan: ['oferta-c1-plan', 'Plan de estudios'], versiones: ['oferta-c1-versiones', 'Versiones'], anios: ['oferta-c1-anios', 'Años lectivos'], cohortes: ['oferta-c1-cohortes', 'Cohortes'], ciclos: ['oferta-c1', 'Ciclos'],
    items: ['emision-items', 'Ítems del mes'], hist: ['emision-historial', 'Historial'],
    cob: ['financiero', 'Cobranza'], emi: ['financiero-emision', 'Emisión'],
    prev: ['terminos-pago-anual-vista', 'Vista previa'], edit: ['terminos-pago-anual', 'Editar'],
    medios: ['medios', 'Medios'], auditoria: ['medios-historial', 'Historial de cambios'],
    plantillas: ['whatsapp-plantillas', 'Plantillas'], historial: ['whatsapp-historial', 'Historial'],
    det: ['backups-detalle', 'Detalle'], que: ['backups-que', 'Qué se respalda'], como: ['backups-como', 'Cómo restaurar'],
    rol: ['roles', 'Por rol'], persona: ['roles-persona', 'Por persona'],
    egresos: ['aprobaciones', 'Egresos'], excepciones: ['aprobaciones-excepciones', 'Excepciones'], reclamos: ['aprobaciones-reclamos', 'Excepciones por reclamo'], evaluacion: ['aprobaciones-evaluacion', 'Config. de evaluación'], oferta: ['aprobaciones-oferta', 'Ciclos de oferta'], materias: ['aprobaciones-materias', 'Materias'], notas: ['aprobaciones-notas', 'Notas por publicar'], facturacion: ['aprobaciones-facturacion', 'Facturación'], horarios: ['aprobaciones-horarios', 'Horarios de comisión']
  };
  const ACT = {
    theme: () => to('action', null, 'Alterna tema claro u oscuro y guarda la preferencia en el navegador'),
    mnav: () => to('menu', 'inicio-menu-personas', 'Abre o cierra el menú de navegación (visible solo en móvil)'),
    'help-dialog': () => to('dialog', 'inicio-ayuda', 'Abre el diálogo Ayuda con «Manual de ayuda» (móvil)'),
    'help-manual': () => to('action', null, 'Abre el Manual de ayuda (/ayuda); en el prototipo muestra un aviso'),
    psearch: () => to('dialog', 'inicio-busqueda', 'Abre la búsqueda de persona por nombre, DNI o legajo (también con Ctrl K)'),
    later: () => to('state', 'inicio-mas-tarde', 'Oculta el aviso de términos hasta que se cierre la sesión del navegador'),
    'accept-terms': () => to('action', 'perfil-aceptado', 'Marca los términos como aceptados y muestra el aviso de confirmación'),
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
    retry: () => to('nav', null, 'Reintenta la carga: vuelve a la pantalla sin el estado de error'),
    astable: () => to('state', 'crm-resumen-tabla', 'Alterna el gráfico entre barras y tabla'),
    goto: () => to('nav', null, 'Abre la pantalla de detalle'),
    toast: () => to('action', null, 'Muestra un aviso: en el prototipo no hay edición'),
    detail: (v) => (/^tram-/.test(v || '') ? to('dialog', 'aprobaciones-detalle', 'Abre el detalle del trámite') : /^gr-/.test(v || '') ? to('dialog', 'egresos-detalle', 'Abre el detalle del egresado') : to('dialog', null, 'Abre el detalle')),
    newstudent: () => to('dialog', 'alumnos-nuevo', 'Abre el formulario Nuevo alumno'),
    newstaff: () => to('dialog', 'personal-nuevo', 'Abre el formulario Nuevo integrante del personal'),
    'staff-off': () => to('dialog', 'personal-baja', 'Abre la baja del integrante con motivo; con comisiones asignadas se bloquea'),
    'staff-reset': () => to('action', 'personal-reset', 'Restablece la clave y avisa'),
    'assign-pre': () => to('dialog', 'preceptores-asignar', 'Abre Asignar preceptor a la comisión'),
    newwave: () => to('dialog', 'invitaciones-nueva', 'Abre el formulario Nueva oleada de invitaciones'),
    newbc: () => to('dialog', 'comunicaciones-nuevo', 'Abre el formulario Nuevo envío masivo'),
    newlead: () => to('dialog', 'crm-interesado-nuevo', 'Abre el formulario Nuevo interesado'),
    lost: () => to('dialog', 'crm-perdidos', 'Abre la lista de interesados perdidos con su motivo'),
    lostdlg: () => to('dialog', 'interesado-1-perdido', 'Abre el diálogo Marcar como perdido con motivo'),
    contact: () => to('action', 'interesado-1-contacto', 'Registra un contacto con el interesado'),
    'task-done': () => to('action', null, 'Completa la tarea y la saca de la lista'),
    newmeet: () => to('dialog', 'reunion-nueva', 'Abre el formulario Nueva reunión informativa'),
    'meet-cancel': () => to('dialog', 'reunion-cancelar', 'Abre el diálogo para cancelar la reunión con motivo'),
    offer: () => to('action', 'espera-ofrecida', 'Ofrece el cupo y avisa por correo'),
    'asist-no': () => to('dialog', 'asistencia-rechazar', 'Abre el diálogo para rechazar con motivo obligatorio'),
    'asist-ok': () => to('action', 'asistencia-aprobada', 'Aprueba la solicitud y actualiza las faltas'),
    attach: () => to('dialog', 'asistencia-adjunto', 'Abre el adjunto de la solicitud'),
    enroll: () => to('dialog', 'alumno-1-inscribir', 'Abre el diálogo para inscribir al alumno a materias'),
    dropdlg: () => to('dialog', 'alumno-1-baja', 'Abre el diálogo Dar de baja con motivo'),
    newscheme: () => to('dialog', 'esquemas-nuevo', 'Abre el formulario Nuevo esquema de evaluación'),
    'scheme-dup': () => to('action', null, 'Duplica el esquema como borrador'),
    newmesa: () => to('dialog', 'mesas-nueva', 'Abre el formulario Nuevo llamado'),
    'closure-close': () => to('dialog', 'cierre-cerrar', 'Abre la confirmación Cerrar comisión'),
    'per-insc': () => to('action', 'periodos-inscripcion', 'Abre o cierra la inscripción del período a mano'),
    'per-close': () => to('dialog', null, 'Abre la confirmación Cerrar período'),
    'tram-no': () => to('dialog', 'aprobaciones-rechazar', 'Abre Rechazar trámite con motivo obligatorio'),
    'tram-ok': () => to('action', 'aprobaciones-aprobado', 'Aprueba el trámite y avisa al solicitante'),
    'cycle-ok': () => to('action', 'ciclo-12-aprobado', 'Aprueba el ciclo: comisiones habilitadas'),
    'pay-reg': () => to('dialog', 'factura-7-pago', 'Abre Registrar pago'),
    newrem: () => to('dialog', 'recordatorios-nueva', 'Abre el formulario Nueva regla de recordatorio'),
    'rem-del': () => to('dialog', 'recordatorios-quitar', 'Abre la confirmación para quitar la regla'),
    'rem-toggle': () => to('state', null, 'Activa o desactiva la regla'),
    'cfg-sw': (v) => (v === 'debt' ? to('state', 'bloqueo-cambio', 'Cambia el interruptor; queda como borrador hasta Revisar cambios') : v === 'pay' ? to('state', 'medios-cambio', 'Cambia el medio; queda como borrador hasta Revisar cambios') : to('state', null, 'Cambia el interruptor; queda como borrador hasta Revisar cambios')),
    'cfg-review': (v) => (v === 'debt' ? to('dialog', 'bloqueo-cambio', 'Abre Revisar cambios: impacto y motivo') : v === 'pay' ? to('dialog', 'medios-cambio', 'Abre Revisar cambios: impacto y motivo') : v === 'ajustes' ? to('dialog', 'ajustes-cambio', 'Abre Revisar cambios: impacto y motivo') : to('dialog', null, 'Abre Revisar cambios: impacto y motivo')),
    'cfg-discard': () => to('action', null, 'Descarta los cambios sin guardar'),
    'debt-edit': () => to('dialog', 'bloqueo-editar', 'Abre la edición del tope propio de la materia'),
    'grant-new': () => to('dialog', 'bloqueo-habilitar', 'Abre Otorgar habilitación a un alumno'),
    'grant-revoke': () => to('action', null, 'Revoca la habilitación'),
    'price-ok': () => to('action', null, 'Aprueba el cambio de precio'),
    'price-no': () => to('dialog', null, 'Rechaza el cambio de precio con motivo'),
    newdisc: () => to('dialog', 'descuentos-nuevo', 'Abre el formulario Nuevo descuento'),
    'disc-toggle': () => to('state', null, 'Activa o desactiva el descuento'),
    'terms-review': () => to('dialog', null, 'Abre Revisar cambios para publicar una nueva versión de los términos'),
    'mon-run': () => to('dialog', null, 'Abre la confirmación de Ejecutar emisión ahora'),
    'draft-all': () => to('dialog', 'emision-borradores-todos', 'Abre la confirmación de aprobar y emitir todos los borradores'),
    'draft-ok': () => to('action', null, 'Aprueba el borrador'),
    'draft-no': () => to('action', null, 'Descarta el borrador'),
    'sim-run': () => to('action', null, 'Calcula la cuota del alumno elegido'),
    'cert-issue': () => to('action', null, 'Emite la constancia'),
    'grad-issue': () => to('dialog', null, 'Emite el certificado del egresado'),
    newsigner: () => to('dialog', 'firmantes-nuevo', 'Abre el formulario Nuevo firmante'),
    'sig-toggle': () => to('state', null, 'Activa o desactiva al firmante'),
    'mx-export': () => to('dialog', 'matriz-exportar', 'Abre Exportar a PDF o planilla'),
    'mx-signers': () => to('dialog', 'matriz-firmantes', 'Abre la elección de firmantes del reporte'),
    newimport: () => to('dialog', 'importacion-nueva', 'Abre Nueva importación'),
    'imp-apply': () => to('action', null, 'Importa el lote tras la palabra de confirmación'),
    'pf-cancel': () => to('nav', null, 'Cancela el formulario y vuelve al listado'),
    'pf-back': () => to('state', null, 'Vuelve al paso anterior'),
    'pf-leave': () => to('nav', null, 'Sale del formulario descartando lo cargado'),
    'plan-newver': () => to('action', null, 'Crea una nueva versión del plan'),
    'plan-newtitle': () => to('action', null, 'Cambia el título del plan'),
    correl: () => to('state', null, 'Edita las correlativas de la materia'),
    'prereq-del': () => to('action', null, 'Quita una correlativa'),
    'fin-clear': () => to('state', null, 'Limpia los filtros del tablero financiero'),
    'mon-go': () => to('action', null, 'Confirma la emisión'),
    'draft-go': () => to('action', null, 'Confirma la acción sobre los borradores'),
    'cycle-go': () => to('action', null, 'Confirma la acción sobre el ciclo'),
    'tram-go': () => to('action', null, 'Confirma la acción sobre el trámite'),
    react: () => to('action', null, 'Reactiva al alumno de baja')
  };
  const MENU = {
    per: ['inicio-menu-personas', 'Abre el menú Personas'], ing: ['inicio-menu-ingreso', 'Abre el menú Ingreso'], cur: ['inicio-menu-cursada', 'Abre el menú Cursada'],
    cob: ['inicio-menu-cobranza', 'Abre el menú Cobranza'], ofe: ['inicio-menu-oferta', 'Abre el menú Oferta y calendario'], tit: ['inicio-menu-titulos', 'Abre el menú Títulos'], ins: ['inicio-menu-instituto', 'Abre el menú Instituto'],
    help: ['inicio-ayuda', 'Abre el menú Ayuda (Manual de ayuda)'],
    bell: ['inicio-notif', 'Abre el menú de notificaciones'], user: ['inicio-usuario', 'Abre el menú de usuario (Mi perfil, Cerrar sesión)']
  };
  const POPS = {
    'p-ev': ['inicio-infotip', 'Muestra la ayuda sobre la evolución'], 'p-riskh': ['riesgo-infotip', 'Muestra qué significa cerca del límite'],
    'p-enroll': ['alumno-7-infotip', 'Muestra por qué no se puede inscribir'], 'p-per2': ['periodos-infotip', 'Muestra por qué un período cerrado no tiene acciones'],
    'p-debth': ['bloqueo-infotip', 'Muestra qué cuenta como documento vencido'], 'p-layers': ['medios-capas', 'Muestra las 4 capas de Mercado Pago'],
    mm: ['mesa-1-menu', 'Abre el menú Más acciones de la mesa'], 'f-padron-alert': ['alumnos-filtro', 'Abre el filtro de la columna Alertas']
  };

  return function resolve(it) {
    if (it.cls === 'looks-no') return { type: 'looks-no', to: null, text: it.dis ? 'Fila bloqueada: se ve como una fila de lista pero no hace nada (aria-disabled)' : 'Parece clickeable (fila o tarjeta de lista) pero no tiene acción' };
    if (it.cls === 'hidden-yes') {
      const t = it.href ? routeTarget(it.href) : null;
      return { type: 'hidden-yes', to: t && t.k, text: `Es clickeable pero no lo parece (toda la tarjeta es un enlace, sin chevron ni subrayado)${t ? ` → ${t.label} (#${t.hash})` : ''}` };
    }
    if (it.act === 'ui') { const g = (SEGS[it.dk] || {})[it.v]; return to('state', g ? g[0] : null, g ? `Cambia el segmentado a ${g[1]}` : `Cambia la opción ${it.v}`); }
    if (it.act === 'tab') { const g = TABS[it.v]; return to('state', g ? g[0] : null, `Cambia a la pestaña ${g ? g[1] : it.v}`); }
    if (it.act) {
      const f = ACT[it.act]; if (f) return f(it.v);
      return { type: 'action', to: null, text: `Acción ${it.act}` };
    }
    if (it.menu) { const m = MENU[it.menu]; return to('menu', m ? m[0] : null, m ? m[1] : 'Abre un menú'); }
    if (it.pop) {
      if (/^rm-/.test(it.pop)) return to('popover', 'periodos-menu', 'Abre el menú de acciones de la fila');
      if (/^p-al-/.test(it.pop)) return to('popover', null, 'Muestra las alertas adicionales del alumno');
      if (/^f-/.test(it.pop)) { const p = POPS[it.pop]; return to('popover', p ? p[0] : null, p ? p[1] : 'Abre el filtro y orden de la columna'); }
      const p = POPS[it.pop]; return to('popover', p ? p[0] : null, p ? p[1] : 'Muestra una ayuda contextual');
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
      if (it.itype === 'checkbox') return { type: 'field', to: null, text: 'Marca una opción' };
      if (it.itype === 'search') return { type: 'field', to: null, text: 'Filtra la tabla mientras se escribe (sin cambiar de ruta)' };
      if (it.itype === 'date') return { type: 'field', to: null, text: 'Elige una fecha' };
      if (it.itype === 'time') return { type: 'field', to: null, text: 'Elige una hora' };
      if (it.itype === 'number') return { type: 'field', to: null, text: 'Valor numérico con rango validado' };
      return { type: 'field', to: null, text: 'Campo de texto del formulario' };
    }
    if (it.tag === 'select') return { type: 'field', to: null, text: 'Elige una opción de la lista' };
    if (it.tag === 'textarea') return { type: 'field', to: null, text: 'Escribe el motivo' };
    if (it.tag === 'button' && it.submit) return { type: 'action', to: null, text: 'Confirma el formulario: con datos completos aplica el cambio o avanza de paso; con datos faltantes muestra errores de campo' };
    if (it.dis) return { type: 'none', to: null, text: 'Deshabilitado (el motivo aparece en el ícono de ayuda al lado)' };
    return { type: 'none', to: null, text: 'Sin acción en el prototipo' };
  };
}
