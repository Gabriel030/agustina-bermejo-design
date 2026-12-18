import { SCREENS as ADM, COMPONENTS as ADM_COMPONENTS } from './administrativo.mjs';

const S = (k, h, t, area, st, o = {}) => ({ k, h, t, area, st, pre: [], ...o });
const TAB = (v) => `[data-act=tab][data-v=${v}]`;
const SUBMIT = 'form[data-form] [type=submit]';
const SELG = (ids) => ({ js: `S.sel.grades=${JSON.stringify(ids)};rerender()` });
const OPEN_GRADE = '[data-act=grade-open]';

export const AREAS = [
  { id: 'inicio', name: 'Inicio y perfil', title: 'Subdirector · Inicio y perfil' },
  { id: 'personas', name: 'Personas', title: 'Subdirector · Personas' },
  { id: 'inscripciones', name: 'Inscripciones', title: 'Subdirector · Inscripciones y solicitudes' },
  { id: 'crm', name: 'CRM', title: 'Subdirector · CRM y contactos' },
  { id: 'academico', name: 'Académico', title: 'Subdirector · Académico y reportes' },
  { id: 'facturacion', name: 'Facturación', title: 'Subdirector · Facturación y plata' },
  { id: 'titulaciones', name: 'Titulaciones', title: 'Subdirector · Titulaciones y constancias' },
  { id: 'aprobaciones', name: 'Aprobaciones', title: 'Subdirector · Aprobaciones y notas' },
  { id: 'permisos', name: 'Roles y permisos', title: 'Subdirector · Roles y permisos' }
];

const DROP = new Set(['preceptores', 'preceptores-sin', 'preceptores-asignar', 'preceptores-licencias', 'preceptores-licencia-nueva', 'bloqueo-deuda', 'bloqueo-deuda-pedir', 'bloqueo-deuda-revisar', 'constancias-excepcion', 'ajustes-instituto', 'pedido-3', 'pedido-3-reenviar', 'pedido-2', 'aprobaciones', 'aprobaciones-resueltos', 'aprobaciones-vacio', 'pedido-1', 'pedido-1-retirar', 'gestion-academica-crear', 'gestion-academica-materia-nueva', 'gestion-academica-materia-error', 'gestion-academica-carrera-nueva', 'gestion-academica-cohorte-nueva', 'oferta-c1-ciclo', 'precio-5']);
const RENAME = {
  'precio-1': ['Precio · detalle', 'Importe vigente e historial de versiones'],
  'precio-1-pedir': ['Precio · diálogo Nueva versión', 'Paso 1: nuevo importe y vigencia'],
  'precio-1-revisar': ['Precio · Revisar y aplicar', 'Paso 2: Hoy / Nuevo / Diferencia y motivo; se aplica en el acto'],
  'descuento-1-pedir': ['Descuento · diálogo Cambiar descuento', 'Paso 1: editar el descuento'],
  'recordatorios-pedir': ['Recordatorios de pago · diálogo Cambiar aviso', 'Paso 1: editar un aviso'],
  'medios-de-pago': ['Medios de pago', 'Los cambia el Subdirector salvo las credenciales de la pasarela, que son de Dirección'],
  'gestion-academica': ['Gestión académica · banco de materias', 'Solo consulta: la oferta la edita Dirección']
};

const kept = ADM.filter((s) => !DROP.has(s.k)).map((s) => {
  const r = RENAME[s.k];
  const a = s.area === 'inscripciones' || s.area === 'inicio' ? s.area : s.area;
  return { ...s, ...(r ? { t: r[0], st: r[1] } : {}), area: a, pre: s.pre.slice() };
});

const added = [
  S('roles-y-permisos', 'roles-y-permisos', 'Roles y permisos · por rol', 'permisos', 'Grilla de permisos en modo lectura: solo el Director los modifica'),
  S('roles-y-permisos-persona', 'roles-y-permisos', 'Roles y permisos · por persona', 'permisos', 'Pestaña Por persona, solo lectura', { pre: [TAB('persona')] }),
  S('roles-y-permisos-carga', 'roles-y-permisos-carga', 'Roles y permisos · cargando', 'permisos', 'Estado de demo: esqueletos de carga', { noTimers: true }),
  S('roles-y-permisos-error', 'roles-y-permisos-error', 'Roles y permisos · error', 'permisos', 'Estado de demo: la grilla no cargó'),
  S('roles-y-permisos-sin-permiso', 'roles-y-permisos-sin-permiso', 'Roles y permisos · sin permiso', 'permisos', 'Estado de demo: sin permiso para ver la grilla'),
  S('roles-y-permisos-sin-guardar', 'roles-y-permisos-sin-guardar', 'Roles y permisos · no se guardó nada', 'permisos', 'Estado de demo: se intentó editar y no se guardó nada'),
  S('roles-y-permisos-vacio', 'roles-y-permisos-vacio', 'Roles y permisos · vacío', 'permisos', 'Estado de demo: sin permisos cargados'),
  S('preceptores', 'preceptores', 'Preceptores · sin permiso', 'permisos', 'Estado de demo: la cobertura de preceptores no es del Subdirector'),
  S('bloqueo-deuda', 'bloqueo-deuda', 'Bloqueo por deuda · sin permiso', 'permisos', 'Estado de demo: la regla la define Dirección'),
  S('constancias-excepcion', 'constancias-excepcion', 'Emitir por excepción · sin permiso', 'permisos', 'Estado de demo: no habilitado salvo delegación de Dirección'),
  S('ajustes-instituto', 'ajustes-instituto', 'Ajustes del instituto · sin permiso', 'permisos', 'Estado de demo: lo administra Dirección'),
  S('auditoria', 'auditoria', 'Auditoría · sin permiso', 'permisos', 'Estado de demo: la ve solo Dirección'),

  S('aprobaciones-notas', 'aprobaciones-notas', 'Notas por publicar · bandeja', 'aprobaciones', 'Evaluaciones que los docentes enviaron a autorización'),
  S('aprobaciones-notas-seleccion', 'aprobaciones-notas', 'Notas por publicar · selección múltiple', 'aprobaciones', 'Dos evaluaciones seleccionadas: se habilita Publicar', { pre: [SELG([1, 2])] }),
  S('aprobaciones-notas-publicar', 'aprobaciones-notas', 'Notas por publicar · diálogo Publicar', 'aprobaciones', 'Confirmación de la publicación de lo seleccionado', { pre: [SELG([1, 2]), '[data-act=grade-publish]'] }),
  S('aprobaciones-notas-publicada', 'aprobaciones-notas', 'Notas por publicar · publicadas', 'aprobaciones', 'Se publicó una evaluación: los alumnos ya la ven y sale de la bandeja', { pre: [SELG([1]), '[data-act=grade-publish]', SUBMIT] }),
  S('aprobaciones-notas-revisar', 'aprobaciones-notas', 'Notas por publicar · revisar evaluación', 'aprobaciones', 'Detalle de las notas antes de publicar o devolver', { pre: [OPEN_GRADE] }),
  S('aprobaciones-notas-devolver', 'aprobaciones-notas', 'Notas por publicar · diálogo Devolver al docente', 'aprobaciones', 'Devolución con motivo obligatorio', { pre: [OPEN_GRADE, '.dialog [data-act=grade-return]'] }),
  S('aprobaciones-notas-devolver-error', 'aprobaciones-notas', 'Notas por publicar · devolución sin motivo', 'aprobaciones', 'Envío vacío: el motivo es obligatorio', { pre: [OPEN_GRADE, '.dialog [data-act=grade-return]', SUBMIT] }),
  S('aprobaciones-notas-conflicto', 'aprobaciones-notas-conflicto', 'Notas por publicar · conflicto al publicar', 'aprobaciones', 'Una evaluación ya fue devuelta por otra persona: no se publicó ninguna y se puede reintentar', { pre: ['[data-act=grade-publish]', SUBMIT] }),
  S('aprobaciones-notas-carga', 'aprobaciones-notas-carga', 'Notas por publicar · cargando', 'aprobaciones', 'Estado de demo: esqueletos de carga', { noTimers: true }),
  S('aprobaciones-notas-error', 'aprobaciones-notas-error', 'Notas por publicar · error', 'aprobaciones', 'Estado de demo: la bandeja no cargó'),
  S('aprobaciones-notas-vacio', 'aprobaciones-notas-vacio', 'Notas por publicar · vacía', 'aprobaciones', 'Estado de demo: nada para publicar'),
  S('aprobaciones-notas-sin-permiso', 'aprobaciones-notas-sin-permiso', 'Notas por publicar · sin permiso', 'aprobaciones', 'Estado de demo: sin permiso para autorizar notas'),
  S('aprobaciones', 'aprobaciones', 'Aprobaciones · abiertos', 'aprobaciones', 'Pedidos que solo Dirección decide (pasarela, mora, términos, topes del CRM)'),
  S('aprobaciones-resueltos', 'aprobaciones', 'Aprobaciones · resueltos', 'aprobaciones', 'Segmentado Resueltos', { pre: ['[data-act=ui][data-k="req.seg"][data-v=res]'] }),
  S('aprobaciones-vacio', 'aprobaciones-vacio', 'Aprobaciones · vacío', 'aprobaciones', 'Estado de demo: sin pedidos'),
  S('pedido-1', 'pedido-1', 'Pedido · pendiente', 'aprobaciones', 'Activar pasarela online, en revisión de Dirección'),
  S('pedido-1-retirar', 'pedido-1', 'Pedido · diálogo Retirar pedido', 'aprobaciones', 'Confirmación para retirar el pedido', { pre: ['[data-pop=hm-req]', '[data-act=form][data-form=withdrawrequest][data-id="1"]'] }),
  S('pedido-2', 'pedido-2', 'Pedido · devuelto por Dirección', 'aprobaciones', 'Estado de demo: mora y recargo devuelto con motivo'),
  S('pedido-2-reenviar', 'pedido-2', 'Pedido · diálogo Corregir y reenviar', 'aprobaciones', 'Corrección del motivo y reenvío', { pre: ['[data-act=form][data-form=resendrequest][data-id="2"]'] }),
  S('pedido-3', 'pedido-3', 'Pedido · aprobado', 'aprobaciones', 'Términos del pago anual, aprobado por Dirección'),

  S('reportes', 'reportes', 'Reportes · catálogo', 'academico', 'Reportes que el rol puede ver'),
  S('reportes-carga', 'reportes-carga', 'Reportes · cargando', 'academico', 'Estado de demo: esqueletos de carga', { noTimers: true }),
  S('reportes-error', 'reportes-error', 'Reportes · error', 'academico', 'Estado de demo: el catálogo no cargó'),
  S('reportes-sin-permiso', 'reportes-sin-permiso', 'Reportes · sin permiso', 'academico', 'Estado de demo: sin permiso'),
  S('reportes-matriz', 'reportes-matriz', 'Reporte · matriz de estados por materia', 'academico', 'Alumnos del plan por materia, con exportación'),
  S('reportes-matriz-exportar', 'reportes-matriz', 'Reporte · diálogo Exportar', 'academico', 'Formato de exportación', { pre: ['[data-act=mx-export]'] }),
  S('reportes-matriz-exportada', 'reportes-matriz', 'Reporte · exportación generada', 'academico', 'Toast de exportación lista', { pre: ['[data-act=mx-export]', SUBMIT] }),
  S('reportes-matriz-sin-exportacion', 'reportes-matriz-sin-exportacion', 'Reporte · sin permiso de exportación', 'academico', 'Estado de demo: ve el reporte pero no puede exportarlo'),
  S('reportes-matriz-error', 'reportes-matriz-error', 'Reporte · error', 'academico', 'Estado de demo: el reporte no cargó'),

  S('crm-contactos', 'crm-contactos', 'CRM · contactos', 'crm', 'Registro de contactos con interesados y familias'),
  S('crm-contactos-vacio', 'crm-contactos-vacio', 'CRM · contactos vacío', 'crm', 'Estado de demo: sin contactos'),
  S('crm-contactos-error', 'crm-contactos-error', 'CRM · contactos con error', 'crm', 'Estado de demo: no cargaron'),
  S('crm-contactos-carga', 'crm-contactos-carga', 'CRM · contactos cargando', 'crm', 'Estado de demo: esqueletos de carga', { noTimers: true }),

  S('cuenta-7-mas', 'cuenta-7', 'Cuenta · menú Más acciones', 'facturacion', 'Cargar comprobante, otorgar descuento y reembolso', { pre: ['[data-pop=hm-acc]'] }),
  S('cuenta-14', 'cuenta-14', 'Cuenta · alumno con saldo a favor', 'facturacion', 'Estado de demo: alumno con saldo a favor, habilita reembolso'),
  S('nota-de-credito', 'nota-de-credito-14-1400', 'Nota de crédito · formulario', 'facturacion', 'Total o parcial de la cuota, con motivo; se emite en el acto'),
  S('nota-de-credito-error', 'nota-de-credito-14-1400', 'Nota de crédito · con errores', 'facturacion', 'Envío vacío: errores de campo', { pre: [SUBMIT] }),
  S('reembolso-saldo', 'reembolso-14', 'Reembolso · con saldo a favor', 'facturacion', 'Importe, medio original y motivo'),
  S('reembolso-saldo-error', 'reembolso-14', 'Reembolso · con errores', 'facturacion', 'Envío vacío: errores de campo', { pre: [SUBMIT] }),
  S('reembolso-deuda', 'reembolso-7', 'Reembolso · bloqueado por deuda', 'facturacion', 'Con deuda vencida no se puede reembolsar'),
  S('cargar-comprobante', 'cargar-comprobante-7', 'Cargar comprobante · formulario', 'facturacion', 'Pago informado con comprobante'),
  S('cargar-comprobante-error', 'cargar-comprobante-7', 'Cargar comprobante · con errores', 'facturacion', 'Envío vacío: errores de campo', { pre: [SUBMIT] }),
  S('otorgar-descuento', 'otorgar-descuento-7', 'Otorgar descuento · formulario', 'facturacion', 'Beca o promoción a un alumno, con vigencia y motivo'),
  S('otorgar-descuento-error', 'otorgar-descuento-7', 'Otorgar descuento · con errores', 'facturacion', 'Envío vacío: errores de campo', { pre: [SUBMIT] })
];

export const SCREENS = [...kept, ...added];

export const COMPONENTS = ADM_COMPONENTS.map((c) => (c.h === 'aprobaciones-vacio' ? c : c));

export const MANUAL_DEST = {};

export const AUTO_AREAS = [
  [/^(alumno|alumnos|personal|invitacion|invitaciones|comunicacion|comunicaciones)/, 'personas'],
  [/^(solicitudes|listas|en-riesgo)/, 'inscripciones'],
  [/^(crm|interesado)/, 'crm'],
  [/^(gestion|oferta|materia|mesa|mesas|cierre|cierres|periodo|periodos|feriados|reportes)/, 'academico'],
  [/^(facturacion|cuenta|simulador|descuento|descuentos|precio|precios|recordatorios|medios|emision|corrida|corridas|financiero|nota-de-credito|reembolso|cargar|otorgar)/, 'facturacion'],
  [/^(aprobaciones|pedido)/, 'aprobaciones'],
  [/^(egresos|verificacion|constancias|plantilla|firmante|firmantes)/, 'titulaciones'],
  [/^(roles|preceptores|bloqueo|ajustes|auditoria)/, 'permisos'],
  [/^(inicio|perfil)/, 'inicio']
];
export const ROL = { id: 'subdirector', nombre: 'Subdirector' };
