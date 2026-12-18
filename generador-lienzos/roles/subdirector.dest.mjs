import { makeResolver as makeAdmin } from './administrativo.dest.mjs';

const GOTO = {
  'cargar-comprobante-': ['cargar-comprobante', 'Abre el formulario para cargar un comprobante de pago'],
  'otorgar-descuento-': ['otorgar-descuento', 'Abre el formulario para otorgar un descuento al alumno'],
  'reembolso-': ['reembolso-saldo', 'Abre el formulario de reembolso; se bloquea si el alumno tiene deuda vencida'],
  'nota-de-credito-': ['nota-de-credito', 'Abre el formulario de nota de crédito de esa cuota; se emite en el acto']
};

export function makeResolver(screens) {
  const base = makeAdmin(screens);
  const has = (k) => screens.some((s) => s.k === k);
  const to = (type, k, text) => ({ type, to: k && has(k) ? k : null, text });
  return (it) => {
    if (it.act === 'goto' && it.v) {
      const key = Object.keys(GOTO).find((p) => String(it.v).startsWith(p));
      if (key) return to('nav', GOTO[key][0], GOTO[key][1]);
    }
    switch (it.act) {
      case 'grade-open': return to('dialog', 'aprobaciones-notas-revisar', 'Abre el detalle de las notas de la evaluación para revisarla antes de publicar o devolver');
      case 'grade-publish': return to('dialog', 'aprobaciones-notas-publicar', 'Abre la confirmación para publicar lo seleccionado; los alumnos ven las notas en el acto');
      case 'grade-return': return to('dialog', 'aprobaciones-notas-devolver', 'Abre el diálogo para devolver la evaluación al docente con motivo obligatorio');
      case 'sel-all': return to('state', 'aprobaciones-notas-seleccion', 'Selecciona o deselecciona todas las evaluaciones de la bandeja');
      case 'sel': return to('state', 'aprobaciones-notas-seleccion', 'Selecciona una evaluación de la bandeja');
      case 'mx-export': return to('dialog', 'reportes-matriz-exportar', 'Abre el diálogo para exportar la matriz en PDF o planilla');
      case 'chg-send': return to('action', null, 'Aplica el cambio en el acto y lo deja en el registro de auditoría');
      default: break;
    }
    if (it.text && /Revisar y aplicar/.test(it.text)) return to('state', 'precio-1-revisar', 'Pasa al paso 2 (Hoy / Nuevo / Diferencia); se aplica en el acto');
    if (it.text && /Reintentar/.test(it.text)) return to('action', null, 'Reintenta la publicación con la selección que quedó');
    return base(it);
  };
}
