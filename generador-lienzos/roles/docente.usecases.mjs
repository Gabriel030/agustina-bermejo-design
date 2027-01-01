export const ROL = { id: 'docente', nombre: 'Docente' };

export const USECASES = [
  {
    id: 'inicio-perfil', rol: 'docente', titulo: 'Inicio y perfil del docente',
    descripcion: 'Pantalla de inicio con pendientes (evaluaciones, notas sin publicar, asistencia de hoy), próximos eventos, navegación, ayudas, aviso de términos y Mi perfil.',
    actores: ['Docente'],
    rutas: ['inicio', 'inicio-al-dia', 'inicio-mas-tarde', 'inicio-aceptado', 'inicio-menu', 'inicio-notif', 'inicio-usuario', 'inicio-ayuda', 'inicio-infotip', 'perfil', 'perfil-aceptado'],
    flujo: 'inicio-perfil',
    reglas: [],
    vecinos: ['mis-comisiones', 'tomar-asistencia', 'calendario']
  },
  {
    id: 'mis-comisiones', rol: 'docente', titulo: 'Mis comisiones y su detalle',
    descripcion: 'Listado de comisiones en curso con filtro de atención, detalle por pestañas (resumen, alumnos, asistencia, notas), rol titular o suplente y estados vacío, carga y error. En la pestaña Avisos (sin dibujar en el prototipo), el docente puede enviar ahora un aviso programado, cancelar su envío para dejarlo en Borradores, filtrar por estado y publicar o programar un borrador.',
    actores: ['Docente'],
    rutas: ['comisiones', 'comisiones-atencion', 'comisiones-vacio', 'comisiones-carga', 'comisiones-error', 'comision-dm01', 'comision-dm01-alumnos', 'comision-dm01-asistencia', 'comision-dm01-notas', 'comision-dm07', 'comision-dm07-notas', 'comision-ev05'],
    flujo: 'mis-comisiones',
    reglas: ['D6', 'D14', 'D15', 'D16'],
    vecinos: ['tomar-asistencia', 'cargar-notas', 'notas-devueltas-cierre']
  },
  {
    id: 'tomar-asistencia', rol: 'docente', titulo: 'Tomar asistencia',
    descripcion: 'Pasar lista de la clase de hoy: elegir comisión y clase, marcar presentes y ausentes, guardar y exportar la planilla; comisiones sin alumnos y días sin clase.',
    actores: ['Docente'],
    rutas: ['asistencia', 'asistencia-dm01', 'asistencia-dm01-parcial', 'asistencia-dm01-completa', 'asistencia-dm01-guardada', 'asistencia-ev05', 'asistencia-dm04', 'comision-dm01-asistencia'],
    flujo: 'tomar-asistencia',
    reglas: ['D8'],
    vecinos: ['corregir-asistencia', 'mis-comisiones']
  },
  {
    id: 'corregir-asistencia', rol: 'docente', titulo: 'Corregir asistencia',
    descripcion: 'Corrección de una lista ya tomada: el mismo día se edita directo; en una clase cerrada se pide la corrección a Preceptoría desde la fila del alumno.',
    actores: ['Docente', 'Preceptor (resuelve el pedido)'],
    rutas: ['asistencia-dm01-guardada', 'asistencia-cerrada', 'asistencia-corr', 'asistencia-corr-error', 'asistencia-corr-enviada'],
    flujo: 'corregir-asistencia',
    reglas: ['D9', 'D10'],
    vecinos: ['tomar-asistencia', 'pedidos-correccion']
  },
  {
    id: 'pedidos-correccion', rol: 'docente', titulo: 'Mis pedidos de corrección',
    descripcion: 'Seguimiento de los pedidos de corrección de asistencia: pendientes, aprobados y rechazados, detalle, cancelación y nuevo pedido tras un rechazo.',
    actores: ['Docente', 'Preceptor (responde)'],
    rutas: ['pedidos', 'pedidos-vacio', 'pedido-p1', 'pedido-p2', 'pedido-p3', 'pedido-cancelar', 'asistencia-corr-enviada'],
    flujo: 'pedidos-correccion',
    reglas: ['D9', 'D10'],
    vecinos: ['corregir-asistencia', 'tomar-asistencia']
  },
  {
    id: 'cargar-notas', rol: 'docente', titulo: 'Cargar notas y enviar a aprobación',
    descripcion: 'Carga de notas por alumno con validación, guardado de borrador, envío a aprobación (también fuera de plazo) y bloqueos: suplente, sin alumnos, libres.',
    actores: ['Docente (titular)', 'Dirección (aprueba)'],
    rutas: ['notas-dm01', 'notas-dm01-error', 'notas-dm01-borrador', 'notas-dm01-completa', 'notas-dm01-enviar', 'notas-dm04', 'notas-dm04-enviar', 'notas-dm07', 'notas-dm09', 'notas-ev05', 'comision-dm01-notas', 'comision-dm07-notas'],
    flujo: 'cargar-notas',
    reglas: ['D1', 'D2', 'D5', 'D6'],
    vecinos: ['notas-devueltas-cierre', 'esquema-evaluacion', 'mis-comisiones']
  },
  {
    id: 'notas-devueltas-cierre', rol: 'docente', titulo: 'Notas devueltas, reenvío, corrección y cierre',
    descripcion: 'Qué pasa después de enviar: en aprobación, publicadas o devueltas con motivo (bucle de reenvío), corrección de una nota publicada, cierre de la comisión y plazo de gracia; historial.',
    actores: ['Docente', 'Dirección y Subdirección (autorizan)'],
    rutas: ['notas-dm01-enviado', 'comision-dm07', 'notas-ev02', 'comision-ev02', 'comision-dm00', 'comisiones-historial'],
    flujo: 'notas-devueltas-cierre',
    reglas: ['D1', 'D3', 'D4', 'D11', 'D12'],
    vecinos: ['cargar-notas', 'esquema-evaluacion']
  },
  {
    id: 'esquema-evaluacion', rol: 'docente', titulo: 'Esquema de evaluación',
    descripcion: 'Configuración y envío del esquema de evaluación de la comisión por el titular: completitud, fechas válidas, envío a término o fuera de término y revisión de Dirección con rechazo y reenvío.',
    actores: ['Docente (titular)', 'Dirección (revisa)'],
    rutas: ['comision-dm01-notas', 'notas-dm04', 'notas-dm07'],
    flujo: 'esquema-evaluacion',
    reglas: ['D5', 'D6', 'D7'],
    vecinos: ['cargar-notas', 'notas-devueltas-cierre']
  },
  {
    id: 'mesas-examen', rol: 'docente', titulo: 'Mesas de examen',
    descripcion: 'Mesas en las que el docente integra el tribunal: listado con filtros, mesa agendada con inscriptos, acta cerrada de solo lectura, mesa cancelada y estados vacío, carga y error.',
    actores: ['Docente (tribunal)'],
    rutas: ['mesas', 'mesas-agendadas', 'mesas-vacio', 'mesas-carga', 'mesas-error', 'mesa-m1', 'mesa-m4', 'mesa-m5'],
    flujo: 'mesas-examen',
    reglas: ['D13'],
    vecinos: ['calendario', 'cargar-notas']
  },
  {
    id: 'calendario', rol: 'docente', titulo: 'Calendario',
    descripcion: 'Clases, mesas, plazos y feriados en vista mes y agenda, con filtros por tipo y comisión, día seleccionado y enlace de suscripción.',
    actores: ['Docente'],
    rutas: ['calendario', 'calendario-dia', 'calendario-agenda', 'calendario-sin-feriados', 'calendario-comision', 'calendario-enero'],
    flujo: 'calendario',
    reglas: ['D8'],
    vecinos: ['mesas-examen', 'inicio-perfil']
  }
];

export const matchesRoute = (r, s) => (typeof r === 'string' ? r === s.k : r.test(s.k) || r.test(s.h));
