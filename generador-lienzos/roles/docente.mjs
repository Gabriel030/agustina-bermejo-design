const S = (k, h, t, area, st, o = {}) => ({ k, h, t, area, st, pre: [], ...o });
const CT = (v) => `[data-act=ctab][data-v=${v}]`;
const SEG = (tb, v) => `[data-act=tbseg][data-tb="${tb}"][data-v=${v}]`;
const FILLG = (id) => ({ js: `(()=>{const c=comm('${id}');roster(c).filter(r=>r.st!=='libre').forEach(r=>{if(GRADES[c.id][r.k]===undefined)GRADES[c.id][r.k]=7});rerender()})()` });
const CLOSED = 'asistencia-dm01-20261209';
const MES = '[data-act=calview][data-v=mes]';

export const AREAS = [
  { id: 'inicio', name: 'Inicio y perfil', title: 'Docente · Inicio y perfil' },
  { id: 'comisiones', name: 'Mis comisiones', title: 'Docente · Mis comisiones' },
  { id: 'asistencia', name: 'Asistencia y pedidos', title: 'Docente · Tomar asistencia y pedidos de corrección' },
  { id: 'notas', name: 'Notas', title: 'Docente · Cargar notas' },
  { id: 'mesas', name: 'Mesas de examen', title: 'Docente · Mesas de examen' },
  { id: 'calendario', name: 'Calendario', title: 'Docente · Calendario' }
];

export const SCREENS = [
  S('inicio', 'inicio', 'Inicio', 'inicio', 'Con evaluaciones sin enviar, clases sin lista y aviso de términos'),
  S('inicio-al-dia', 'inicio-al-dia', 'Inicio · sin pendientes', 'inicio', 'Estado de demo: todo al día'),
  S('inicio-mas-tarde', 'inicio', 'Inicio · términos pospuestos', 'inicio', 'Se pulsó "Más tarde": el aviso se oculta', { pre: ['[data-act=later]'] }),
  S('inicio-aceptado', 'inicio', 'Inicio · términos aceptados', 'inicio', 'Se pulsó Aceptar en el aviso', { pre: ['.banner [data-act=accept-terms]'] }),
  S('inicio-menu', 'inicio', 'Navegación · menú (móvil: menú abierto)', 'inicio', 'Menú de navegación desplegado en móvil', { mpre: ['[data-act=mnav]'] }),
  S('inicio-notif', 'inicio', 'Inicio · notificaciones', 'inicio', 'Menú de notificaciones abierto (términos pendientes)', { pre: ['[data-menu=bell]'] }),
  S('inicio-usuario', 'inicio', 'Inicio · menú de usuario', 'inicio', 'Menú de usuario abierto', { pre: ['[data-menu=user]'] }),
  S('inicio-infotip', 'inicio', 'Inicio · ayuda contextual (infotip)', 'inicio', 'Popover de ayuda abierto', { pre: ['[data-pop=p-k1]'] }),
  S('perfil', 'perfil', 'Mi perfil · términos pendientes', 'inicio', 'Términos y condiciones pendientes'),
  S('perfil-aceptado', 'perfil', 'Mi perfil · términos aceptados', 'inicio', 'Tras aceptar: aviso "Aceptaste los términos actualizados."', { pre: ['[data-act=accept-terms]'] }),

  S('comisiones', 'comisiones', 'Mis comisiones · en curso', 'comisiones', 'Pestaña En curso: 6 comisiones'),
  S('comisiones-atencion', 'comisiones', 'Mis comisiones · requieren atención', 'comisiones', 'Segmentado "Requieren atención" activo', { pre: [SEG('com-curso', 'attn')] }),
  S('comisiones-historial', 'comisiones', 'Mis comisiones · historial', 'comisiones', 'Pestaña Historial: comisiones del cuatrimestre anterior', { pre: ['[data-act=scope][data-v=historial]'] }),
  S('comisiones-vacio', 'comisiones-vacio', 'Mis comisiones · vacío', 'comisiones', 'Estado de demo: sin comisiones asignadas'),
  S('comisiones-carga', 'comisiones-carga', 'Mis comisiones · cargando', 'comisiones', 'Estado de demo: esqueletos de carga', { noTimers: true }),
  S('comisiones-error', 'comisiones-error', 'Mis comisiones · error', 'comisiones', 'Estado de demo: error de conexión con reintento'),
  S('comision-dm01', 'comision-dm01', 'Comisión DM01 · Resumen', 'comisiones', 'Titular, evaluación en borrador que vence el 18/12'),
  S('comision-dm01-alumnos', 'comision-dm01', 'Comisión DM01 · Alumnos', 'comisiones', 'Pestaña Alumnos con condición regular, en riesgo o libre', { pre: [CT('alumnos')] }),
  S('comision-dm01-asistencia', 'comision-dm01', 'Comisión DM01 · Asistencia', 'comisiones', 'Pestaña Asistencia: clases con estado de la lista', { pre: [CT('asistencia')] }),
  S('comision-dm01-notas', 'comision-dm01', 'Comisión DM01 · Notas', 'comisiones', 'Pestaña Notas: progreso de la evaluación', { pre: [CT('notas')] }),
  S('comision-dm07', 'comision-dm07', 'Comisión DM07 · suplente, en aprobación', 'comisiones', 'Suplente: el titular envió las notas'),
  S('comision-dm07-notas', 'comision-dm07', 'Comisión DM07 · Notas (suplente)', 'comisiones', 'Pestaña Notas: las gestiona el titular', { pre: [CT('notas')] }),
  S('comision-ev05', 'comision-ev05', 'Comisión EV05 · sin alumnos', 'comisiones', 'Sin inscriptos: sin acción principal'),
  S('libro-dm01', 'libro-dm01', 'Libro de temas', 'comisiones', 'Resumen de clases, asistencia del docente en solo lectura y tema por clase'),
  S('libro-dm01-cargar', 'libro-dm01', 'Libro de temas · cargar el primer tema', 'comisiones', 'Clase sin tema: tema dictado y observaciones', { pre: ['.cb-date[data-id="6"]'] }),
  S('libro-dm01-corregir', 'libro-dm01', 'Libro de temas · corregir un tema', 'comisiones', 'Motivo obligatorio (10 a 500) e historial de correcciones', { pre: ['.cb-date[data-id="3"]'] }),
  S('comision-ev02', 'comision-ev02', 'Comisión EV02 · notas publicadas', 'comisiones', 'Evaluación publicada'),
  S('comision-dm00', 'comision-dm00', 'Comisión DM00 · del historial', 'comisiones', 'Comisión del cuatrimestre anterior, solo consulta'),

  S('asistencia', 'asistencia', 'Tomar asistencia · sin comisión', 'asistencia', 'Vacío: elegí una comisión, con atajo a la lista de hoy'),
  S('asistencia-dm01', 'asistencia-dm01', 'Tomar asistencia · DM01 hoy', 'asistencia', 'Clase de hoy abierta, ningún alumno marcado'),
  S('asistencia-dm01-parcial', 'asistencia-dm01', 'Tomar asistencia · marcada a medias', 'asistencia', 'Un presente, un ausente y el resto sin marcar: guardar deshabilitado', { pre: [{ js: "S.att[attKey('dm01',TODAY)]={0:'P',1:'A',2:'P',3:'P',4:'A'};rerender()" }] }),
  S('asistencia-dm01-completa', 'asistencia-dm01', 'Tomar asistencia · todos presentes', 'asistencia', 'Marcar todos presentes: guardar habilitado', { pre: ['[data-act=markall]'] }),
  S('asistencia-dm01-guardada', 'asistencia-dm01', 'Tomar asistencia · lista guardada', 'asistencia', 'Guardada: aviso "podés corregirla hasta hoy a las 23:59"', { pre: ['[data-act=markall]', '[data-act=attsave]'] }),
  S('asistencia-ev05', 'asistencia-ev05', 'Tomar asistencia · comisión sin alumnos', 'asistencia', 'Estado de demo: sin inscriptos'),
  S('asistencia-dm04', 'asistencia-dm04', 'Tomar asistencia · hoy no hay clase', 'asistencia', 'DM04 no tiene clase hoy: muestra la próxima'),
  S('asistencia-cerrada', CLOSED, 'Asistencia · clase cerrada', 'asistencia', 'Estado de demo: clase cerrada, solo lectura con "Pedir corrección"'),
  S('asistencia-corr', CLOSED, 'Asistencia · diálogo Pedir corrección', 'asistencia', 'Diálogo con alumno, cambio pedido y motivo', { pre: ['[data-act=corr]'] }),
  S('asistencia-corr-error', CLOSED, 'Asistencia · pedido sin motivo', 'asistencia', 'Envío sin motivo: error de campo', { pre: ['[data-act=corr]', '[data-act=corrsubmit]'] }),
  S('asistencia-corr-enviada', CLOSED, 'Asistencia · pedido enviado', 'asistencia', 'Toast "Enviaste el pedido. Preceptoría lo va a revisar."', { pre: ['[data-act=corr]', { fill: ['#f-reason', 'Lo marqué ausente por error al pasar lista.'] }, '[data-act=corrsubmit]'] }),

  S('pedidos', 'pedidos', 'Mis pedidos', 'asistencia', 'Tabla con pendiente, aprobado y rechazado'),
  S('pedidos-vacio', 'pedidos-vacio', 'Mis pedidos · vacío', 'asistencia', 'Estado de demo: sin pedidos'),
  S('pedido-p1', 'pedido-p1', 'Pedido · pendiente', 'asistencia', 'Pendiente de Preceptoría, con "Cancelar pedido"'),
  S('pedido-p2', 'pedido-p2', 'Pedido · aprobado', 'asistencia', 'Aprobado con respuesta de Preceptoría'),
  S('pedido-p3', 'pedido-p3', 'Pedido · rechazado', 'asistencia', 'Rechazado con motivo'),
  S('pedido-cancelar', 'pedido-p1', 'Pedido · diálogo Cancelar pedido', 'asistencia', 'Confirmación para retirar el pedido', { pre: ['[data-act=cancelreq]'] }),

  S('notas-dm01', 'notas-dm01', 'Cargar notas · DM01 en borrador', 'notas', 'Borrador con 17 notas cargadas: enviar deshabilitado'),
  S('notas-dm01-error', 'notas-dm01', 'Cargar notas · nota inválida', 'notas', 'Nota 15: error "Ingresá un número del 1 al 10."', { pre: [{ fill: ['input[data-grade]', '15'] }] }),
  S('notas-dm01-borrador', 'notas-dm01', 'Cargar notas · borrador guardado', 'notas', 'Toast "Guardaste el borrador de las notas."', { pre: ['[data-act=savedraft]'] }),
  S('notas-dm01-completa', 'notas-dm01', 'Cargar notas · todas cargadas', 'notas', 'Todas las notas cargadas: enviar habilitado', { pre: [FILLG('dm01')] }),
  S('notas-dm01-enviar', 'notas-dm01', 'Cargar notas · diálogo Enviar a aprobación', 'notas', 'Confirmación de envío', { pre: [FILLG('dm01'), '#send-btn'] }),
  S('notas-dm01-enviado', 'notas-dm01', 'Cargar notas · enviadas a aprobación', 'notas', 'Solo lectura: "Enviaste las notas a aprobación"', { pre: [FILLG('dm01'), '#send-btn', '[data-act=sendok]'] }),
  S('notas-dm04', 'notas-dm04', 'Cargar notas · DM04 fuera de plazo', 'notas', 'Estado de demo: plazo vencido, se puede enviar igual'),
  S('notas-dm04-enviar', 'notas-dm04', 'Cargar notas · enviar fuera de plazo', 'notas', 'El diálogo avisa que queda registrado como fuera de plazo', { pre: [FILLG('dm04'), '#send-btn'] }),
  S('notas-dm07', 'notas-dm07', 'Cargar notas · suplente sin permiso', 'notas', 'Estado de demo: solo el titular carga y envía'),
  S('notas-dm09', 'notas-dm09', 'Cargar notas · DM09 sin notas cargadas', 'notas', 'Ninguna nota cargada todavía'),
  S('notas-ev02', 'notas-ev02', 'Cargar notas · publicadas', 'notas', 'Solo lectura: notas publicadas, correcciones por Dirección'),
  S('notas-ev05', 'notas-ev05', 'Cargar notas · sin alumnos', 'notas', 'Comisión sin inscriptos'),

  S('mesas', 'mesas', 'Mesas de examen', 'mesas', 'Cinco mesas: agendadas, cerrada y cancelada'),
  S('mesas-agendadas', 'mesas', 'Mesas de examen · agendadas', 'mesas', 'Segmentado Agendadas', { pre: [SEG('mesas', 'agendada')] }),
  S('mesas-vacio', 'mesas-vacio', 'Mesas de examen · vacío', 'mesas', 'Estado de demo: sin mesas'),
  S('mesas-carga', 'mesas-carga', 'Mesas de examen · cargando', 'mesas', 'Estado de demo: esqueletos de carga', { noTimers: true }),
  S('mesas-error', 'mesas-error', 'Mesas de examen · error', 'mesas', 'Estado de demo: error de conexión'),
  S('mesa-m1', 'mesa-m1', 'Mesa · agendada', 'mesas', 'Agendada: inscriptos y "Cargar acta" deshabilitado hasta la hora'),
  S('mesa-m4', 'mesa-m4', 'Mesa · acta cerrada', 'mesas', 'Cerrada: acta de solo lectura con resultados'),
  S('mesa-m5', 'mesa-m5', 'Mesa · cancelada', 'mesas', 'Estado de demo: cancelada sin inscriptos'),

  S('calendario', 'calendario', 'Calendario · mes', 'calendario', 'Vista mes, diciembre 2026', { mpre: [MES] }),
  S('calendario-dia', 'calendario', 'Calendario · día con mesa', 'calendario', 'Día 17 seleccionado (mesa de examen)', { pre: ['[data-act=calsel][data-v="2026-12-17"]'], mpre: [MES, '[data-act=calsel][data-v="2026-12-17"]'] }),
  S('calendario-agenda', 'calendario', 'Calendario · agenda', 'calendario', 'Vista agenda', { pre: ['[data-act=calview][data-v=agenda]'] }),
  S('calendario-sin-feriados', 'calendario', 'Calendario · filtro sin feriados', 'calendario', 'Filtro Feriados apagado', { pre: ['[data-act=calfilter][data-v=hol]'], mpre: [MES, '[data-act=calfilter][data-v=hol]'] }),
  S('calendario-comision', 'calendario', 'Calendario · filtro por comisión', 'calendario', 'Filtro Comisión: DM01', { pre: [{ js: "S.calComm='dm01';rerender()" }], mpre: [MES, { js: "S.calComm='dm01';rerender()" }] }),
  S('calendario-enero', 'calendario', 'Calendario · enero 2027', 'calendario', 'Mes siguiente', { pre: ['[data-act=calnext]'], mpre: [MES, '[data-act=calnext]'] })
];

export const COMPONENTS = [
  { id: 'topnav', name: 'TopNav (barra superior)', h: 'inicio', sel: 'nav.topnav', mobile: true, subs: [['.brand', 'Marca'], ['.nav-item', 'Ítem de navegación'], ['.theme-toggle', 'Interruptor de tema'], ['.user-btn', 'Botón de usuario'], ['.icon-btn', 'Botón de ícono']] },
  { id: 'crumbs', name: 'Migas de pan', h: 'notas-dm01', sel: 'nav.crumbs', subs: [['.crumbs a', 'Enlace'], ['.crumbs .cur', 'Actual']] },
  { id: 'pageheader', name: 'Encabezado de página', h: 'notas-dm01', sel: 'header.ph', subs: [['header.ph h1', 'Título (h1)'], ['header.ph .desc', 'Descripción'], ['header.ph .act .btn', 'Acción']] },
  { id: 'tabs', name: 'Pestañas', h: 'comision-dm01', sel: 'div.tabs[aria-label=comision]', subs: [['.tab.active', 'Pestaña activa'], ['.tab:not(.active)', 'Pestaña inactiva']] },
  { id: 'segmented', name: 'Segmentado con contadores', h: 'comisiones', sel: '.seg-wrap', subs: [['.seg', 'Contenedor'], ['.seg button.active', 'Opción activa'], ['.seg button:not(.active)', 'Opción inactiva']] },
  { id: 'table', name: 'Tabla con filtros y paginador', h: 'comisiones', sel: '.tcard', subs: [['.tcard', 'Tarjeta contenedora'], ['table thead th', 'Encabezado de columna'], ['table tbody td', 'Celda'], ['table tbody tr', 'Fila']] },
  { id: 'pill-success', name: 'Píldora · éxito', h: 'pedidos', sel: '.pill.success', subs: [['.pill.success', 'Píldora']] },
  { id: 'pill-danger', name: 'Píldora · peligro', h: 'pedidos', sel: '.pill.danger', subs: [['.pill.danger', 'Píldora']] },
  { id: 'pill-warning', name: 'Píldora · advertencia', h: 'comisiones', sel: '.pill.warning', subs: [['.pill.warning', 'Píldora']] },
  { id: 'pill-accent', name: 'Píldora · acento', h: 'pedidos', sel: '.pill.accent', subs: [['.pill.accent', 'Píldora']] },
  { id: 'notice-info', name: 'Aviso · informativo', h: CLOSED, sel: '.notice.info', subs: [['.notice.info', 'Contenedor'], ['.notice .nt', 'Título'], ['.notice .nb', 'Cuerpo']] },
  { id: 'notice-warning', name: 'Aviso · advertencia', h: 'notas-dm04', sel: '.notice.warning', subs: [['.notice.warning', 'Contenedor'], ['.notice .nt', 'Título'], ['.notice .nb', 'Cuerpo']] },
  { id: 'empty', name: 'Vacío con acción', h: 'pedidos-vacio', sel: '.card:has(.empty)', subs: [['.empty .ic', 'Ícono'], ['.empty .et', 'Título'], ['.empty .eb', 'Descripción'], ['.empty .btn', 'Botón']] },
  { id: 'error', name: 'Vacío de error', h: 'comisiones-error', sel: '.card:has(.empty)', subs: [['.empty .ic', 'Ícono'], ['.empty .et', 'Título'], ['.empty .btn', 'Botón']] },
  { id: 'skeleton', name: 'Carga (esqueleto)', h: 'comisiones-carga', sel: '.list[aria-busy]', noTimers: true, subs: [['.sk', 'Esqueleto']] },
  { id: 'dialog', name: 'Diálogo', h: 'pedido-p1', pre: ['[data-act=cancelreq]'], sel: '.dialog', subs: [['.dialog h2', 'Título'], ['.dialog .foot', 'Pie de acciones'], ['.dialog .foot .btn', 'Botón']] },
  { id: 'buttons', name: 'Botones', h: 'notas-dm01', sel: 'header.ph .act', subs: [['.btn.primary', 'Primario'], ['.btn:not(.primary):not(.ghost)', 'Secundario']] },
  { id: 'statcard', name: 'Tarjeta de indicador', h: 'inicio', sel: '.grid.g3 > .stat:first-child', subs: [['.stat .lbl', 'Etiqueta'], ['.stat .val', 'Valor'], ['.stat .cap', 'Leyenda']] },
  { id: 'listrow', name: 'Fila de lista navegable', h: 'inicio', sel: 'a.row', subs: [['a.row', 'Fila'], ['a.row .name', 'Nombre'], ['a.row .sub', 'Subtítulo'], ['a.row .chev', 'Chevron']] },
  { id: 'field', name: 'Campo de formulario', h: CLOSED, pre: ['[data-act=corr]', '[data-act=corrsubmit]'], sel: '.field:has(.err)', subs: [['.field label', 'Etiqueta'], ['.field textarea', 'Campo'], ['.field .err', 'Error']] },
  { id: 'banner', name: 'Banner de términos', h: 'inicio', sel: '.banner', subs: [['.banner .t', 'Título'], ['.banner .d', 'Texto'], ['.banner .btn', 'Botón']] },
  { id: 'kv', name: 'Lista clave-valor', h: 'pedido-p1', sel: '.kv', subs: [['.kv .k', 'Clave']] },
  { id: 'progress', name: 'Barra de progreso de notas', h: 'notas-dm01', sel: '.card.card-pad:has(.bar)', subs: [['.bar', 'Barra'], ['.bar i', 'Relleno']] },
  { id: 'actbar', name: 'Barra de acciones de la lista', h: 'asistencia-dm01', sel: '.actbar', subs: [['.actbar .btn', 'Botón'], ['.actbar .hint', 'Indicación']] },
  { id: 'calcell', name: 'Calendario · grilla del mes', h: 'calendario', sel: '.cal-grid', subs: [['.cal-cell.today', 'Celda de hoy'], ['.cal-cell.hol', 'Celda con feriado'], ['.cal-dow', 'Día de la semana']] }
];

export const MANUAL_DEST = {};

export const AUTO_AREAS = [
  [/^(comisiones|comision)/, 'comisiones'],
  [/^(asistencia|pedido|pedidos)/, 'asistencia'],
  [/^notas/, 'notas'],
  [/^mesa/, 'mesas'],
  [/^calendario/, 'calendario'],
  [/^(inicio|perfil)/, 'inicio']
];
