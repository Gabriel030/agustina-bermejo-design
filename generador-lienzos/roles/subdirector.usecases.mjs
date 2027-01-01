export const ROL = { id: 'subdirector', nombre: 'Subdirector' };

const U = (id, titulo, descripcion, rutas, reglas, vecinos, actores = ['Subdirector']) => ({ id, rol: 'subdirector', titulo, descripcion, actores, rutas, flujo: id, reglas, vecinos });

export const USECASES = [
  U('inicio-perfil', 'Inicio, navegación y perfil',
    'Mesa de trabajo con los pendientes por urgencia (incluidas las notas por publicar), navegación por los ocho grupos del menú, notificaciones, términos y Mi perfil.',
    [/^(inicio|perfil)/], [], ['aprobaciones-notas-pedidos', 'solicitudes-inscripciones', 'cuentas-cobranza']),
  U('padron-alumnos', 'Padrón de alumnos',
    'Padrón con activos, prospectos y bajas, alta de alumno, ficha por pestañas (datos, cursada, documentación, cuenta), inscripción manual a materias, baja, y los estados de alumno bloqueado por deuda o libre por inasistencias.',
    [/^alumnos?(-|$)/], [], ['cuentas-cobranza', 'solicitudes-inscripciones']),
  U('personal-comunicaciones', 'Personal, invitaciones y comunicaciones',
    'Alta, ficha y baja del personal docente y preceptor (sin alta de administrativos ni subdirectores), asignación de comisiones con conflicto de horario, oleadas de invitaciones de activación y envíos masivos con sus métricas.',
    [/^(personal|invitacion|invitaciones|comunicacion|comunicaciones)(-|$)/], [], ['padron-alumnos', 'permisos-sin-acceso'], ['Subdirector']),
  U('solicitudes-inscripciones', 'Solicitudes, listas de espera y alumnos en riesgo',
    'Solicitudes de ingreso (aprobar o rechazar con motivo), listas de espera con oferta de cupo, solicitudes de asistencia (justificaciones y correcciones) y alumnos en riesgo por inasistencias.',
    [/^(solicitudes|listas-espera|en-riesgo)/], [], ['padron-alumnos', 'cierres-periodos']),
  U('crm-contactos', 'CRM, presupuesto y contactos',
    'Resumen y tablero del embudo, interesados con su ficha y seguimiento, tareas, presupuesto de captación y el registro de contactos con estados vacío, de error y de carga.',
    [/^(crm|interesado)/], [], ['solicitudes-inscripciones', 'padron-alumnos']),
  U('oferta-mesas', 'Oferta académica (consulta) y mesas de examen',
    'Banco de materias, carreras, cursos y ciclos en solo consulta, y mesas de examen: agendar llamados, tribunal y cierre de acta cuando llega la fecha.',
    [/^(gestion-academica|oferta|materia|mesa|mesas)(-|$)/], [], ['cierres-periodos', 'personal-comunicaciones']),
  U('cierres-periodos', 'Cierres de comisión, períodos y feriados',
    'Cierre de comisión (aprobar o devolver al docente), períodos académicos que exigen los feriados del año cargados, calendario de feriados y alerta de feriados faltantes.',
    [/^(cierre|cierres|periodo|periodos|feriados)(-|$)/], ['AD14', 'AD15', 'AD18'], ['oferta-mesas', 'solicitudes-inscripciones']),
  U('reportes', 'Reportes y matriz de estados',
    'Catálogo de reportes que el rol puede ver y la matriz de estados por materia con exportación en PDF o planilla, más los estados de carga, error, sin permiso y sin permiso de exportación.',
    [/^reportes/], [], ['oferta-mesas', 'cuentas-cobranza']),
  U('cuentas-cobranza', 'Cuentas de alumnos y cobranza',
    'Estado de cuenta de cada alumno, comprobantes, alumnos para contactar, registro de pagos en efectivo, recordatorios, simulador de cuota y panel financiero.',
    [/^(facturacion|cuenta|simulador|financiero)(-|$)/], ['AD6', 'AD7'], ['plata-directa', 'emision-corridas', 'padron-alumnos']),
  U('plata-directa', 'Notas de crédito, reembolsos, comprobantes y descuentos',
    'Operaciones de plata que el Subdirector aplica directo, como el Director: nota de crédito total o parcial, reembolso por el medio original, carga de comprobante y descuento otorgado a un alumno, con validaciones y bloqueo por deuda.',
    [/^(nota-de-credito|reembolso|cargar-comprobante|otorgar-descuento)/, 'cuenta-7', 'cuenta-7-mas', 'cuenta-7-pago', 'cuenta-14'], ['AD9'], ['cuentas-cobranza', 'precios-descuentos-avisos', 'aprobaciones-notas-pedidos']),
  U('emision-corridas', 'Emisión mensual y corridas',
    'Emisión mensual con simulación previa, corridas nocturnas con segmentado por estado, detalle de cada corrida y reintento de ítems fallidos.',
    [/^(emision-mensual|corrida|corridas)(-|$)/], ['AD1', 'AD2', 'AD3', 'AD4', 'AD5'], ['cuentas-cobranza', 'plata-directa']),
  U('precios-descuentos-avisos', 'Precios, descuentos, avisos y medios de pago',
    'Precios por concepto con nueva versión, catálogo de descuentos, recordatorios de pago y medios de pago: los cambios se revisan en dos pasos y se aplican en el acto; las credenciales de la pasarela son de Dirección.',
    [/^(precio|precios|descuento|descuentos|recordatorios|medios-de-pago)(-|$)/], [], ['plata-directa', 'aprobaciones-notas-pedidos']),
  U('aprobaciones-notas-pedidos', 'Aprobaciones: notas por publicar y pedidos a Dirección',
    'Bandeja de notas por publicar (publicar una o varias evaluaciones, revisar, devolver al docente con motivo, conflicto de concurrencia) y pedidos que solo decide Dirección con su estado, retiro y reenvío.',
    [/^(aprobaciones|pedido)(-|$)/], [], ['inicio-perfil', 'plata-directa', 'cierres-periodos'], ['Subdirector', 'Director']),
  U('egresos-constancias', 'Egresos, constancias y firmantes',
    'Verificación de egresos (verificar o devolver al alumno), emisión de certificados, constancias de alumno regular, plantilla de certificados y firmantes en solo consulta.',
    [/^(egresos|verificacion|constancias|plantilla|firmante|firmantes)(-|$)/], ['AD12'], ['cuentas-cobranza', 'permisos-sin-acceso']),
  U('permisos-sin-acceso', 'Roles y permisos y lo que no es del Subdirector',
    'Roles y permisos en solo lectura (por rol y por persona, solo el Director modifica) y las pantallas que el Subdirector no tiene: preceptores, bloqueo por deuda, emitir por excepción, ajustes del instituto y auditoría.',
    [/^(roles-y-permisos|preceptores|bloqueo-deuda|constancias-excepcion|ajustes-instituto|auditoria)(-|$)/], [], ['inicio-perfil', 'aprobaciones-notas-pedidos'], ['Subdirector', 'Director'])
];

USECASES.push(
  {"id":"planilla-del-curso","rol":"subdirector","titulo":"Planilla del curso","descripcion":"Ficha de un curso con comisión vigente, solicitudes y lista de espera, datos, temario y publicación. Entra por la ruta de Administrativo. Con permiso sobre cursos: Editar, Revisar cambios, Aplicar cambios, Agregar módulo, Programa, Publicar / Retirar, Activar / Desactivar, Inscriptos; sin permiso, solo lectura.","actores":["Subdirector"],"rutas":[/^curso-/],"reglas":[],"vecinos":[]},
  {"id":"campanias","rol":"subdirector","titulo":"Campañas del CRM","descripcion":"Difusión de una definición de facturación a interesados. Subdirector: listado y detalle en solo lectura, sin «Nueva campaña» ni «Activar campaña».","actores":["Subdirector"],"rutas":[/^campani/],"reglas":[],"vecinos":[]}
);

export const matchesRoute = (r, s) => (typeof r === 'string' ? r === s.k : r.test(s.k) || r.test(s.h));
