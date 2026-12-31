export const ROL = { id: 'alumno', nombre: 'Alumno' };

export const USECASES = [
  {
    id: 'ingreso-registro', rol: 'alumno', titulo: 'Ingreso y registro',
    descripcion: 'Entrar, crear la cuenta por email o con Google y, si es menor, la confirmación del responsable.',
    actores: ['Alumno', 'Responsable del menor'],
    rutas: [/^ingreso/, /^registro/, /^responsable-/],
    flujo: 'ingreso-registro',
    reglas: [],
    vecinos: ['terminos', 'oferta-academica']
  },
  {
    id: 'pagar-cuota', rol: 'alumno', titulo: 'Pagar una cuota',
    descripcion: 'Elegir cómo pagar una cuota o la matrícula (tarjeta o transferencia), pagar con tarjeta o subir el comprobante, y ver el resultado.',
    actores: ['Alumno'],
    rutas: ['cuota-1', 'cuota-1-vencida', 'pagos-deuda', 'cuota-medios', 'pagos-anio-medios', 'pago-tarjeta', 'cuota-en-revision', 'pago-transferencia', 'pago-transferencia-error', /^pago-/],
    flujo: 'pagar-cuota',
    reglas: ['A2', 'A3', 'A4', 'A5', 'A6', 'A7', 'A12'],
    vecinos: ['comprobantes-mora', 'pagos-cuotas', 'inscripcion-materias']
  },
  {
    id: 'comprobantes-mora', rol: 'alumno', titulo: 'Comprobante de transferencia y recargo por mora',
    descripcion: 'Qué ve el alumno después de enviar un comprobante (en revisión, aprobado, parcial, aplicado a deuda, rechazado) y cómo se informa el recargo por mora.',
    actores: ['Alumno', 'Administración (revisa el comprobante)'],
    rutas: ['cuota-comprobante-enviado', 'cuota-1-vencida', /^cuota-[a-z0-9]+-[a-z-]+$/],
    flujo: 'comprobantes-mora',
    reglas: ['A6', 'A7', 'A8', 'A9', 'A10'],
    vecinos: ['pagar-cuota', 'pagos-cuotas']
  },
  {
    id: 'pagos-cuotas', rol: 'alumno', titulo: 'Ver mis pagos y cuotas',
    descripcion: 'Listado de cuotas con filtros y búsqueda, matrícula, año completo con descuento, descuentos y notas de crédito.',
    actores: ['Alumno'],
    rutas: ['pagos', 'pagos-deuda', 'pagos-anio', 'pagos-vencidas', 'pagos-filtro-mes', 'pagos-sin-resultados', 'pagos-descuentos', 'notas-credito', 'cuota-matricula', /^pagos-/],
    flujo: 'pagos-cuotas',
    reglas: ['A1', 'A11', 'A12', 'A13'],
    vecinos: ['pagar-cuota', 'comprobantes-mora']
  },
  {
    id: 'inscripcion-materias', rol: 'alumno', titulo: 'Inscribirse a materias',
    descripcion: 'Inscripción a materias de la carrera: bloqueos por matrícula o deuda, correlativas, finales pendientes, cupo y lista de espera.',
    actores: ['Alumno'],
    rutas: ['carrera-inscripcion', 'carrera-inscripcion-ok', 'bloqueado-deuda', 'materia-dm03-asistencia', /^inscripcion-/, /^carrera-\d+-(matricula|mesas|lista-espera|correlativa)/],
    flujo: 'inscripcion-materia',
    reglas: ['A14', 'A15', 'A16', 'A17', 'A18', 'A19', 'A20', 'A21'],
    vecinos: ['pagar-cuota', 'carrera-materias']
  },
  {
    id: 'terminos', rol: 'alumno', titulo: 'Términos y condiciones',
    descripcion: 'Aviso de términos actualizados en Inicio: aceptar, dejar para más tarde, o resolverlo desde la campanita y Mi perfil.',
    actores: ['Alumno'],
    rutas: ['inicio', 'inicio-mas-tarde', 'inicio-aceptado', 'inicio-notif', 'perfil', 'perfil-aceptado'],
    flujo: 'terminos',
    reglas: [],
    vecinos: ['inicio-perfil']
  },
  {
    id: 'asistencia', rol: 'alumno', titulo: 'Ver mi asistencia y justificar',
    descripcion: 'Asistencia por carrera y por materia: condición regular, en riesgo o libre, y justificación de faltas.',
    actores: ['Alumno', 'Preceptor (revisa la justificación)'],
    rutas: ['carrera-asistencia', 'materia-dm01-asistencia', 'materia-dm02-asistencia', /^materia-dm\d+-asistencia-/],
    flujo: 'asistencia',
    reglas: ['A30', 'A31', 'A32'],
    vecinos: ['carrera-materias']
  },
  {
    id: 'inicio-perfil', rol: 'alumno', titulo: 'Inicio y perfil',
    descripcion: 'Pantalla de inicio, navegación (menús, notificaciones, usuario), ayuda contextual y Mi perfil.',
    actores: ['Alumno'],
    rutas: ['inicio', 'inicio-deuda', 'inicio-menu', 'inicio-notif', 'inicio-usuario', 'inicio-infotip', 'perfil', 'perfil-aceptado', /^inicio-/],
    flujo: 'inicio-perfil',
    reglas: [],
    vecinos: ['terminos']
  },
  {
    id: 'carrera-materias', rol: 'alumno', titulo: 'Ver mi carrera y materias',
    descripcion: 'Mis carreras (con estados vacío, carga y error), detalle de carrera por pestañas, materias y cursos.',
    actores: ['Alumno'],
    rutas: ['carreras', 'carreras-vacio', 'carreras-carga', 'carreras-error', 'carrera', 'carrera-cursadas', 'carrera-notas', 'carrera-mesas', 'carrera-plan', 'materia-dm01', 'materia-dm01-notas', 'cursos', 'cursos-terminados', /^carreras-/, /^materia-dm\d+$/],
    flujo: 'carrera-materias',
    reglas: ['A26', 'A27', 'A28', 'A29'],
    vecinos: ['inscripcion-materias', 'asistencia']
  },
  {
    id: 'calendario-reuniones', rol: 'alumno', titulo: 'Calendario y reuniones',
    descripcion: 'Calendario mensual y agenda con filtros por tipo y materia, y reuniones informativas.',
    actores: ['Alumno'],
    rutas: [/^calendario/, 'reuniones'],
    flujo: 'calendario-reuniones',
    reglas: ['A36'],
    vecinos: ['oferta-academica']
  },
  {
    id: 'oferta-academica', rol: 'alumno', titulo: 'Oferta académica',
    descripcion: 'Oferta de carreras y cursos con filtros, detalle y registro de interés.',
    actores: ['Alumno'],
    rutas: [/^oferta/],
    flujo: 'oferta-academica',
    reglas: ['A23', 'A24', 'A25'],
    vecinos: ['calendario-reuniones']
  },
  {
    id: 'certificados-tramites', rol: 'alumno', titulo: 'Certificados y trámites',
    descripcion: 'Constancias y certificados, y la pestaña de trámites de la carrera.',
    actores: ['Alumno'],
    rutas: ['certificados', 'carrera-tramites'],
    flujo: 'certificados-tramites',
    reglas: ['A33', 'A34', 'A35'],
    vecinos: ['carrera-materias']
  }
];

export const matchesRoute = (r, s) => (typeof r === 'string' ? r === s.k : r.test(s.k) || r.test(s.h));
