import { fileURLToPath } from 'node:url';

const S = (k, h, t, area, st, o = {}) => ({ k, h, t, area, st, pre: [], ...o });
const CT = (v) => `[data-act=ctab][data-v=${v}]`;
const PAY = '[data-act=pay]';
const CONT = '[data-act=paycontinue]';
const TRANSF = { check: 'input[value=transferencia]' };
const FILL = [
  { fill: ['#f-op', '00481516'] }, { fill: ['#f-amount', '82000'] }, { fill: ['#f-cbu', '0170099220000099887766'] },
  { fill: ['#f-holder', 'Alumno Demo'] }, { file: ['#f-file', fileURLToPath(new URL('../comprobante.pdf', import.meta.url))] }
];

export const AREAS = [
  { id: 'acceso', name: 'Ingreso y registro', title: 'Alumno · Ingreso y registro' },
  { id: 'inicio', name: 'Inicio y perfil', title: 'Alumno · Inicio y perfil' },
  { id: 'estudios', name: 'Estudios', title: 'Alumno · Estudios (carreras, carrera, materia, cursos)' },
  { id: 'pagos', name: 'Pagos', title: 'Alumno · Pagos' },
  { id: 'calendario', name: 'Calendario y trámites', title: 'Alumno · Calendario y trámites' },
  { id: 'oferta', name: 'Oferta y reuniones', title: 'Alumno · Oferta y reuniones' }
];

export const SCREENS = [
  S('ingreso', 'ingreso', 'Ingreso', 'acceso', 'Usuario y contraseña, o Google'),
  S('ingreso-google', 'ingreso-google', 'Ingreso · Google sin cuenta', 'acceso', 'Propuesta: «Continuar» lleva al registro'),
  S('registro', 'registro', 'Registro por email', 'acceso', 'Mayor de edad'),
  S('registro-menor', 'registro-menor', 'Registro por email · menor', 'acceso', 'Pide los datos del responsable'),
  S('registro-error', 'registro-error', 'Registro · mismo correo', 'acceso', 'El correo del responsable coincide con el del alumno'),
  S('registro-catalogo', 'registro-catalogo', 'Catálogo · cuenta nueva', 'acceso', 'Destino de un mayor recién registrado'),
  S('registro-google', 'registro-google', 'Registro con Google', 'acceso', 'Propuesta: mayor de edad'),
  S('registro-google-menor', 'registro-google-menor', 'Registro con Google · menor', 'acceso', 'Propuesta: pide responsable'),
  S('registro-google-vencido', 'registro-google-vencido', 'Registro con Google · venció', 'acceso', 'Propuesta: el ingreso de Google venció'),
  S('responsable-espera', 'responsable-espera', 'Menor · esperando confirmación', 'acceso', 'No puede usar el sistema'),
  S('responsable-reenviado', 'responsable-reenviado', 'Menor · correo reenviado', 'acceso', 'Reenvío con espera'),
  S('responsable-ok', 'responsable-ok', 'Responsable · confirmación registrada', 'acceso', 'Lo ve el responsable al abrir el enlace'),
  S('responsable-error', 'responsable-error', 'Responsable · enlace inválido', 'acceso', 'Enlace incompleto'),
  S('inicio', 'inicio', 'Inicio', 'inicio', 'Sin deuda · términos pendientes (aviso visible)'),
  S('inicio-mas-tarde', 'inicio', 'Inicio · términos pospuestos', 'inicio', 'Se pulsó "Más tarde": el aviso se oculta', { pre: ['[data-act=later]'] }),
  S('inicio-aceptado', 'inicio', 'Inicio · términos aceptados', 'inicio', 'Se pulsó Aceptar en el aviso: el aviso desaparece y aparece la confirmación', { pre: ['.banner [data-act=accept-terms]'] }),
  S('inicio-deuda', 'inicio', 'Inicio · con deuda vencida', 'inicio', 'Cuota 1 vencida: etiqueta de deuda y aviso', { pre: [{ js: 'S.debt=true;rerender()' }] }),
  S('inicio-menu', 'inicio', 'Navegación · menú Estudios (móvil: menú abierto)', 'inicio', 'Menú desplegado', { pre: ['[data-menu=estudios]'], mpre: ['.hamb'] }),
  S('inicio-notif', 'inicio', 'Inicio · notificaciones', 'inicio', 'Menú de notificaciones abierto (términos pendientes)', { pre: ['[data-menu=bell]'] }),
  S('inicio-usuario', 'inicio', 'Inicio · menú de usuario', 'inicio', 'Menú de usuario abierto', { pre: ['[data-menu=user]'] }),
  S('inicio-infotip', 'inicio', 'Inicio · ayuda contextual (infotip)', 'inicio', 'Popover de ayuda abierto', { pre: ['[data-pop=p-ev]'] }),
  S('perfil', 'perfil', 'Mi perfil · términos pendientes', 'inicio', 'Términos y condiciones pendientes'),
  S('perfil-aceptado', 'perfil', 'Mi perfil · términos aceptados', 'inicio', 'Tras aceptar: aviso "Aceptaste los términos actualizados."', { pre: ['[data-act=accept-terms]'] }),

  S('carreras', 'carreras', 'Mis carreras', 'estudios', 'Con una carrera con cursada activa'),
  S('carreras-vacio', 'carreras-vacio', 'Mis carreras · vacío', 'estudios', 'Vacío: sin carreras'),
  S('carreras-carga', 'carreras-carga', 'Mis carreras · cargando', 'estudios', 'Carga (esqueletos)', { noTimers: true }),
  S('carreras-error', 'carreras-error', 'Mis carreras · error', 'estudios', 'Error de conexión con reintento'),
  S('carrera', 'carrera-1', 'Carrera · Materias en curso', 'estudios', 'Pestaña Materias, segmentado En curso'),
  S('carrera-cursadas', 'carrera-1', 'Carrera · Materias cursadas (vacío)', 'estudios', 'Segmentado Cursadas: vacío', { pre: ['[data-act=cstate][data-v=cursadas]'] }),
  S('carrera-notas', 'carrera-1', 'Carrera · Notas (vacío)', 'estudios', 'Pestaña Notas: vacío', { pre: [CT('notas')] }),
  S('carrera-mesas', 'carrera-1', 'Carrera · Mesas de examen (vacío)', 'estudios', 'Pestaña Mesas: vacío', { pre: [CT('mesas')] }),
  S('carrera-asistencia', 'carrera-1', 'Carrera · Asistencia', 'estudios', 'Pestaña Asistencia: resumen por materia', { pre: [CT('asistencia')] }),
  S('carrera-plan', 'carrera-1', 'Carrera · Plan de estudio', 'estudios', 'Pestaña Plan de estudio', { pre: [CT('plan')] }),
  S('carrera-inscripcion', 'carrera-1', 'Carrera · diálogo Inscribirme a materias', 'estudios', 'Diálogo de inscripción abierto', { pre: ['[data-act=enroll]'] }),
  S('carrera-inscripcion-ok', 'carrera-1', 'Carrera · inscripción confirmada', 'estudios', 'Éxito: DM03 en la lista y aviso de confirmación', { pre: ['[data-act=enroll]', '[data-act=enrollok]'] }),
  S('materia-dm01', 'materia-dm01', 'Materia DM01 · Resumen', 'estudios', 'Resumen; asistencia 58% (libre)'),
  S('materia-dm01-asistencia', 'materia-dm01-asistencia', 'Materia DM01 · Asistencia (libre)', 'estudios', 'Libre por inasistencias: aviso con fecha límite'),
  S('materia-dm01-notas', 'materia-dm01', 'Materia DM01 · Notas (vacío)', 'estudios', 'Pestaña Notas: vacío', { pre: ['[data-act=mtab][data-v=notas]'] }),
  S('materia-dm02-asistencia', 'materia-dm02-asistencia', 'Materia DM02 · Asistencia (regular)', 'estudios', 'Regular: 90% sobre mínimo 75%'),
  S('materia-dm03-asistencia', 'carrera-1', 'Materia DM03 · sin clases dictadas', 'estudios', 'Recién inscripto: vacío de asistencia', { pre: ['[data-act=enroll]', '[data-act=enrollok]', { hash: 'materia-dm03-asistencia' }] }),
  S('cursos', 'cursos', 'Mis cursos · en curso', 'estudios', 'Vacío: sin cursos en curso'),
  S('cursos-terminados', 'cursos', 'Mis cursos · terminados', 'estudios', 'Vacío: sin cursos terminados', { pre: ['[data-act=cotab][data-v=terminados]'] }),

  S('pagos', 'pagos', 'Pagos · cuotas', 'pagos', 'Sin deuda vencida; matrícula pagada y cuotas pendientes'),
  S('pagos-deuda', 'pagos-deuda', 'Pagos · con deuda vencida', 'pagos', 'Cuota 1 vencida: aviso con botón de pago'),
  S('pagos-anio', 'pagos-anio', 'Pagos · año completo vigente', 'pagos', 'Aviso de pago anual con 10% de descuento'),
  S('pagos-vencidas', 'pagos-deuda', 'Pagos · filtro Vencidas', 'pagos', 'Segmentado Vencidas activo', { pre: ['[data-act=paystate][data-v=venc]'] }),
  S('pagos-filtro-mes', 'pagos', 'Pagos · filtro por vencimiento', 'pagos', 'Menú de filtro por mes abierto', { pre: ['[data-pop="f-month"]'], mpre: [] }),
  S('pagos-sin-resultados', 'pagos', 'Pagos · búsqueda sin resultados', 'pagos', 'Búsqueda sin coincidencias', { pre: [{ fill: ['#pay-q', 'zzzz'] }] }),
  S('pagos-descuentos', 'pagos', 'Pagos · Mis descuentos (vacío)', 'pagos', 'Pestaña Mis descuentos: vacío', { pre: ['[data-act=ptab][data-v=descuentos]'] }),
  S('notas-credito', 'notas-credito', 'Mis notas de crédito (vacío)', 'pagos', 'Vacío: sin saldos a favor'),
  S('cuota-1', 'cuota-1', 'Cuota 1 · pendiente', 'pagos', 'Pendiente, con recargo informado'),
  S('cuota-1-vencida', 'pagos-deuda', 'Cuota 1 · vencida', 'pagos', 'Vencida: aviso de fecha límite', { pre: [{ hash: 'cuota-1' }] }),
  S('cuota-matricula', 'cuota-matricula', 'Matrícula · pagada', 'pagos', 'Pagada: descargar comprobante'),
  S('cuota-medios', 'cuota-1', 'Cuota · diálogo Elegí cómo pagar', 'pagos', 'Diálogo de medio de pago (tarjeta preseleccionada)', { pre: [PAY] }),
  S('pagos-anio-medios', 'pagos-anio', 'Año completo · diálogo Elegí cómo pagar', 'pagos', 'Diálogo de medio de pago para el año', { pre: ['[data-act=payyear]'] }),
  S('pago-tarjeta', 'cuota-1', 'Pago con tarjeta · esperando confirmación', 'pagos', 'Esperando confirmación del medio de pago', { pre: [PAY, CONT] }),
  S('cuota-en-revision', 'cuota-1', 'Cuota · en revisión', 'pagos', 'En revisión tras iniciar el pago con tarjeta', { pre: [PAY, CONT, { hash: 'cuota-1' }] }),
  S('pago-transferencia', 'cuota-1', 'Pago por transferencia · formulario', 'pagos', 'Formulario vacío', { pre: [PAY, TRANSF, CONT] }),
  S('pago-transferencia-error', 'cuota-1', 'Pago por transferencia · errores', 'pagos', 'Envío sin datos: errores de campo', { pre: [PAY, TRANSF, CONT, 'button[type=submit]'] }),
  S('cuota-comprobante-enviado', 'cuota-1', 'Cuota · comprobante enviado', 'pagos', 'Comprobante enviado: en revisión + aviso', { pre: [PAY, TRANSF, CONT, ...FILL, 'button[type=submit]', { wait: 400 }] }),
  S('bloqueado-deuda', 'bloqueado-deuda', 'Inscripción bloqueada por deuda', 'pagos', 'Bloqueo de inscripción por cuota vencida'),

  S('calendario', 'calendario', 'Calendario · mes', 'calendario', 'Vista mes, diciembre 2026', { mpre: ['[data-act=calview][data-v=mes]'] }),
  S('calendario-dia', 'calendario', 'Calendario · día con evento', 'calendario', 'Día 25 seleccionado (feriado)', { pre: ['[data-act=calsel][data-v="2026-12-25"]'], mpre: ['[data-act=calview][data-v=mes]', '[data-act=calsel][data-v="2026-12-25"]'] }),
  S('calendario-agenda', 'calendario', 'Calendario · agenda', 'calendario', 'Vista agenda', { pre: ['[data-act=calview][data-v=agenda]'] }),
  S('calendario-sin-feriados', 'calendario', 'Calendario · filtro sin feriados', 'calendario', 'Filtro Feriados apagado', { pre: ['[data-act=calfilter][data-v=hol]'], mpre: ['[data-act=calview][data-v=mes]', '[data-act=calfilter][data-v=hol]'] }),
  S('calendario-enero', 'calendario', 'Calendario · enero 2027', 'calendario', 'Mes siguiente: vence Cuota 1', { pre: ['[data-act=calnext]'], mpre: ['[data-act=calview][data-v=mes]', '[data-act=calnext]'] }),
  S('calendario-materia', 'calendario', 'Calendario · filtro por materia', 'calendario', 'Filtro Materia: DM01', { pre: ['[data-act=calsub][data-v=DM01]'] }),
  S('carrera-tramites', 'carrera-1', 'Carrera · Trámites', 'calendario', 'Constancia bloqueada (solo alumnos regulares)', { pre: [CT('tramites')] }),
  S('certificados', 'certificados', 'Mis certificados (vacío)', 'calendario', 'Vacío: sin certificados'),

  S('oferta', 'oferta', 'Oferta académica', 'oferta', 'Filtro Todo'),
  S('oferta-carreras', 'oferta', 'Oferta · filtro Carreras', 'oferta', 'Segmentado Carreras', { pre: ['[data-act=ofilter][data-v=Carreras]'] }),
  S('oferta-cursos', 'oferta', 'Oferta · filtro Cursos', 'oferta', 'Segmentado Cursos', { pre: ['[data-act=ofilter][data-v=Cursos]'] }),
  S('oferta-detalle-carrera', 'oferta-tec-produccion-eventos', 'Oferta · detalle de carrera', 'oferta', 'Detalle de una carrera'),
  S('oferta-detalle-curso', 'oferta-curso-gestion-museos', 'Oferta · detalle de curso', 'oferta', 'Detalle de un curso'),
  S('oferta-inscripto', 'oferta-tec-produccion-eventos', 'Oferta · interés registrado', 'oferta', 'Tras Inscribirme: aviso "Te anotaste en la lista de interesados"', { pre: ['[data-act=apply]'] }),
  S('reuniones', 'reuniones', 'Reuniones informativas (vacío)', 'oferta', 'Vacío: sin reuniones programadas')
];

export const COMPONENTS = [
  { id: 'topnav', name: 'TopNav (barra superior)', h: 'inicio', sel: 'nav.topnav', mobile: true, subs: [['.brand', 'Marca'], ['.nav-item', 'Ítem de navegación'], ['.theme-toggle', 'Interruptor de tema'], ['.user-btn', 'Botón de usuario'], ['.icon-btn', 'Botón de ícono']] },
  { id: 'crumbs', name: 'Migas de pan', h: 'cuota-1', sel: 'nav.crumbs', subs: [['.crumbs a', 'Enlace'], ['.crumbs .cur', 'Actual']] },
  { id: 'pageheader', name: 'Encabezado de página', h: 'cuota-1', sel: 'header.ph', subs: [['header.ph h1', 'Título (h1)'], ['header.ph .desc', 'Descripción'], ['header.ph .act .btn', 'Acción principal']] },
  { id: 'tabs', name: 'Pestañas', h: 'carrera-1', sel: 'div.tabs[aria-label=carrera]', subs: [['.tab.active', 'Pestaña activa'], ['.tab:not(.active)', 'Pestaña inactiva']] },
  { id: 'segmented', name: 'Segmentado con contadores', h: 'pagos-deuda', sel: '.seg-wrap', subs: [['.seg', 'Contenedor'], ['.seg button.active', 'Opción activa'], ['.seg button.active .cnt', 'Contador activo'], ['.seg button:not(.active)', 'Opción inactiva'], ['.seg button:not(.active) .cnt', 'Contador inactivo']] },
  { id: 'toolbar', name: 'Barra de filtros con buscador', h: 'pagos', sel: '.toolbar', subs: [['.search', 'Buscador'], ['.search input', 'Campo'], ['.toolbar .btn', 'Botón secundario']] },
  { id: 'table', name: 'Tabla con filtros y paginador', h: 'pagos-deuda', sel: '.tcard', subs: [['.tcard', 'Tarjeta contenedora'], ['table.rt thead th', 'Encabezado de columna'], ['table.rt tbody td', 'Celda'], ['table.rt tbody tr', 'Fila'], ['.th-pop button', 'Botón de filtro'], ['.pager', 'Paginador']] },
  { id: 'pill-success', name: 'Píldora · éxito', h: 'pagos', sel: 'tbody tr:first-child td[data-label=Estado] .pill', subs: [['tbody tr:first-child td[data-label=Estado] .pill', 'Píldora']] },
  { id: 'pill-danger', name: 'Píldora · peligro', h: 'inicio', pre: [{ js: 'S.debt=true;rerender()' }], sel: '.greet-sub .pill', subs: [['.greet-sub .pill', 'Píldora']] },
  { id: 'pill-neutral', name: 'Píldora · neutra', h: 'pagos', sel: 'tbody tr:nth-child(2) td[data-label=Estado] .pill', subs: [['tbody tr:nth-child(2) td[data-label=Estado] .pill', 'Píldora']] },
  { id: 'pill-accent', name: 'Píldora · acento', h: 'carreras', sel: '.row .pill', subs: [['.row .pill', 'Píldora']] },
  { id: 'notice-warning', name: 'Aviso · advertencia con acción', h: 'pagos-deuda', sel: '.notice.warning', subs: [['.notice.warning', 'Contenedor'], ['.notice .nt', 'Título'], ['.notice .nb', 'Cuerpo'], ['.notice .cta .btn', 'Botón']] },
  { id: 'notice-info', name: 'Aviso · informativo', h: 'pagos-anio', sel: '.notice.info', subs: [['.notice.info', 'Contenedor'], ['.notice .nt', 'Título'], ['.notice .cta .btn', 'Botón']] },
  { id: 'notice-compact', name: 'Aviso · compacto', h: 'carrera-1', sel: '.notice.compact', subs: [['.notice.compact', 'Contenedor']] },
  { id: 'empty', name: 'Vacío con acción', h: 'carreras-vacio', sel: '.card:has(.empty)', subs: [['.empty .ic', 'Ícono'], ['.empty .et', 'Título'], ['.empty .eb', 'Descripción'], ['.empty .btn', 'Botón']] },
  { id: 'error', name: 'Vacío de error', h: 'carreras-error', sel: '.card:has(.empty)', subs: [['.empty .ic', 'Ícono'], ['.empty .et', 'Título'], ['.empty .btn', 'Botón']] },
  { id: 'skeleton', name: 'Carga (esqueleto)', h: 'carreras-carga', sel: '.list[aria-busy]', noTimers: true, subs: [['.sk', 'Esqueleto']] },
  { id: 'dialog', name: 'Diálogo', h: 'cuota-1', pre: [PAY], sel: '.dialog', subs: [['.dialog h2', 'Título'], ['.dialog .opt', 'Opción'], ['.dialog .foot', 'Pie de acciones'], ['.dialog .foot .btn.primary', 'Botón primario']] },
  { id: 'buttons', name: 'Botones', h: 'cuota-1', sel: 'header.ph .act', subs: [['.btn.primary', 'Primario'], ['.btn:not(.primary):not(.ghost)', 'Secundario']] },
  { id: 'statcard', name: 'Tarjeta de indicador', h: 'carrera-1', sel: '.grid.g3 > .stat:first-child', subs: [['.stat .lbl', 'Etiqueta'], ['.stat .val', 'Valor']] },
  { id: 'listrow', name: 'Fila de lista navegable', h: 'carreras', sel: 'a.row', subs: [['a.row', 'Fila'], ['a.row .name', 'Nombre'], ['a.row .sub', 'Subtítulo'], ['a.row .chev', 'Chevron']] },
  { id: 'field', name: 'Campo de formulario', h: 'cuota-1', pre: [PAY, TRANSF, CONT, 'button[type=submit]'], sel: '.field:has(.err)', subs: [['.field label', 'Etiqueta'], ['.field input', 'Campo'], ['.field .err', 'Error']] },
  { id: 'banner', name: 'Banner de términos', h: 'inicio', sel: '.banner', subs: [['.banner .t', 'Título'], ['.banner .d', 'Texto'], ['.banner .btn.primary', 'Botón primario']] },
  { id: 'kv', name: 'Lista clave-valor', h: 'cuota-1', sel: '.kv', subs: [['.kv .k', 'Clave']] },
  { id: 'calcell', name: 'Calendario · grilla del mes', h: 'calendario', sel: '.cal-grid', subs: [['.cal-cell.today', 'Celda de hoy'], ['.cal-cell.hol', 'Celda con feriado'], ['.cal-dow', 'Día de la semana']] }
];

export const MANUAL_DEST = {};

export const AUTO_AREAS = [
  [/^(ingreso|registro|responsable)/, 'acceso'],
  [/^(pagos|cuota|pago|notas-credito|bloqueado|inscripcion)/, 'pagos'],
  [/^(carrera|carreras|materia|cursos)/, 'estudios'],
  [/^(calendario|certificados)/, 'calendario'],
  [/^(oferta|reuniones)/, 'oferta'],
  [/^(inicio|perfil)/, 'inicio']
];
