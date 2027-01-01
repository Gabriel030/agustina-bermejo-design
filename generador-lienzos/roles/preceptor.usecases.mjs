export const ROL = { id: 'preceptor', nombre: 'Preceptor' };

export const USECASES = [
  {
    id: 'inicio-preceptor', rol: 'preceptor', titulo: 'Inicio del preceptor',
    descripcion: 'Tablero de pendientes del día (justificaciones, documentación, alumnos en riesgo, solicitudes, listas de espera, mesas), navegación por grupos, búsqueda de persona, notificaciones, Mi perfil y términos y condiciones.',
    actores: ['Preceptor'],
    rutas: [/^inicio/, 'perfil', 'perfil-aceptado'],
    flujo: 'inicio-preceptor',
    reglas: ['P1', 'P3', 'P16'],
    vecinos: ['solicitudes-asistencia', 'solicitudes-ingreso', 'alumnos-riesgo', 'mesas-examen']
  },
  {
    id: 'padron-alumnos', rol: 'preceptor', titulo: 'Padrón de alumnos y ficha',
    descripcion: 'Listado de alumnos (activos, prospectos, bajas) con búsqueda, filtros y estados de carga, alta de un alumno, ficha con datos, cursada y documentación, e inscripción a materias con el bloqueo por deuda.',
    actores: ['Preceptor', 'Administración (registra el pago)'],
    rutas: [/^alumnos/, 'alumno', 'alumno-cursada', 'alumno-docs', 'alumno-docs-recibido', 'alumno-libre', 'alumno-libre-cursada', 'alumno-deuda', 'alumno-deuda-infotip', 'alumno-prospecto', 'alumno-no-encontrado', /^alumno-nuevo/, /^alumno-inscribir/],
    flujo: 'padron-alumnos',
    reglas: ['P5', 'P7'],
    vecinos: ['baja-reactivacion', 'alumnos-riesgo', 'solicitudes-ingreso']
  },
  {
    id: 'baja-reactivacion', rol: 'preceptor', titulo: 'Baja y reactivación de un alumno',
    descripcion: 'Dar de baja a un alumno con motivo, ver la ficha de un alumno de baja y por qué la reactivación queda a cargo de Dirección (con deuda pendiente no se reactiva).',
    actores: ['Preceptor', 'Dirección (reactiva)'],
    rutas: ['baja-dialogo', 'baja-error', 'baja-ok', 'baja-ficha', 'baja-reactivar-infotip', 'alumnos-bajas'],
    flujo: 'baja-reactivacion',
    reglas: ['P6', 'P7'],
    vecinos: ['padron-alumnos']
  },
  {
    id: 'solicitudes-asistencia', rol: 'preceptor', titulo: 'Solicitudes de asistencia',
    descripcion: 'Correcciones pedidas por docentes y justificaciones de alumnos: revisar el adjunto, aprobar (se actualizan las faltas) o rechazar con motivo, y consultar el historial de resueltas.',
    actores: ['Preceptor', 'Docente (pide la corrección)', 'Alumno (pide la justificación)'],
    rutas: [/^asistencia/],
    flujo: 'solicitudes-asistencia',
    reglas: ['P1', 'P2'],
    vecinos: ['alumnos-riesgo', 'inicio-preceptor']
  },
  {
    id: 'alumnos-riesgo', rol: 'preceptor', titulo: 'Alumnos en riesgo por inasistencias',
    descripcion: 'Listado por porcentaje de inasistencias: los que superaron el máximo (libres en la materia) y los que están cerca del límite, con acceso a la ficha.',
    actores: ['Preceptor'],
    rutas: [/^riesgo/, 'alumno-libre', 'alumno-libre-cursada'],
    flujo: 'alumnos-riesgo',
    reglas: ['P16'],
    vecinos: ['solicitudes-asistencia', 'padron-alumnos']
  },
  {
    id: 'solicitudes-ingreso', rol: 'preceptor', titulo: 'Solicitudes de ingreso',
    descripcion: 'Personas que piden inscribirse a una carrera: aprobar (pasan al padrón), rechazar con motivo, qué pasa con la documentación incompleta, e historial.',
    actores: ['Preceptor', 'Postulante'],
    rutas: [/^ingreso/, 'alumnos-docs'],
    flujo: 'solicitudes-ingreso',
    reglas: ['P3', 'P4', 'P5'],
    vecinos: ['padron-alumnos', 'crm-embudo', 'listas-reuniones']
  },
  {
    id: 'listas-reuniones', rol: 'preceptor', titulo: 'Listas de espera y reuniones informativas',
    descripcion: 'Ofrecer el cupo liberado a quien espera, resolver los pedidos de baja de curso, y programar, consultar y cancelar las reuniones informativas que ve el alumnado.',
    actores: ['Preceptor', 'Alumno o interesado (recibe el aviso)'],
    rutas: [/^espera/, /^bajas-curso/, /^reuniones/, /^reunion-/],
    flujo: 'listas-reuniones',
    reglas: ['P8'],
    vecinos: ['solicitudes-ingreso', 'crm-embudo']
  },
  {
    id: 'mesas-examen', rol: 'preceptor', titulo: 'Mesas de examen y cierre de acta',
    descripcion: 'Agendar un llamado, asignar el tribunal (al menos dos integrantes), reprogramar o cancelar la mesa y cerrar el acta cuando están las notas.',
    actores: ['Preceptor', 'Tribunal (docentes)', 'Alumnos anotados'],
    rutas: [/^mesas?/, /^mesa-/],
    flujo: 'mesas-examen',
    reglas: ['P13', 'P14', 'P15'],
    vecinos: ['periodos', 'inicio-preceptor']
  },
  {
    id: 'crm-embudo', rol: 'preceptor', titulo: 'CRM: interesados y etapas del embudo',
    descripcion: 'Resumen del embudo, tablero por etapa, alta de interesados, ficha con cambio de etapa y responsable, contacto, y marcado como perdido con motivo.',
    actores: ['Preceptor', 'Interesado'],
    rutas: [/^crm-(resumen|tablero|perdidos|interesado|interesados)/, /^interesado/],
    flujo: 'crm-embudo',
    reglas: ['P4', 'P9', 'P10', 'P11', 'P12'],
    vecinos: ['crm-tareas-presupuesto', 'solicitudes-ingreso']
  },
  {
    id: 'crm-tareas-presupuesto', rol: 'preceptor', titulo: 'CRM: mis tareas y presupuesto',
    descripcion: 'Tareas de seguimiento asignadas al preceptor (vencidas y de hoy) y presupuesto de difusión en solo lectura.',
    actores: ['Preceptor', 'Dirección (carga los topes)'],
    rutas: [/^tareas/, /^presupuesto/],
    flujo: 'crm-tareas-presupuesto',
    reglas: [],
    vecinos: ['crm-embudo']
  },
  {
    id: 'ciclos-oferta', rol: 'preceptor', titulo: 'Oferta académica y ciclos',
    descripcion: 'Carreras y cursos con sus ciclos; iniciar el alta de un ciclo, que queda en borrador hasta que Dirección lo apruebe (borrador, pendiente de aprobación, aprobado o rechazado).',
    actores: ['Preceptor', 'Dirección (aprueba)'],
    rutas: [/^oferta/, /^ciclo-/],
    flujo: 'ciclos-oferta',
    reglas: ['P18'],
    vecinos: ['periodos', 'mesas-examen']
  },
  {
    id: 'periodos', rol: 'preceptor', titulo: 'Períodos lectivos',
    descripcion: 'Calendario de cursada e inscripción: crear un período (bloqueado si el año no tiene feriados cargados), abrir o cerrar la inscripción y cerrar el período.',
    actores: ['Preceptor', 'Administración (carga los feriados)'],
    rutas: [/^periodo/],
    flujo: 'periodos',
    reglas: ['P17'],
    vecinos: ['ciclos-oferta', 'mesas-examen']
  }
];

USECASES.push(
  {"id":"planilla-del-curso","rol":"preceptor","titulo":"Planilla del curso","descripcion":"Ficha de un curso con comisión vigente, solicitudes y lista de espera, datos, temario y publicación. Preceptor: solo lectura de datos, temario y publicación; botones «Iniciar alta de ciclo», Inscriptos y Programa.","actores":["Preceptor"],"rutas":[/^curso-/],"reglas":[],"vecinos":[]}
);

export const matchesRoute = (r, s) => (typeof r === 'string' ? r === s.k : r.test(s.k) || r.test(s.h));
