export const ROL = { id: 'platform_admin', nombre: 'Plataforma' };

export const USECASES = [
  {"id":"institutos","rol":"platform_admin","titulo":"Institutos","descripcion":"Listado por ambiente y estado de salud; «Registrar instituto».","actores":["Administrador de plataforma"],"rutas":[/^institutos/],"reglas":[],"vecinos":[]},
  {"id":"nuevo-instituto","rol":"platform_admin","titulo":"Nuevo instituto","descripcion":"Datos, logos y primer ADMIN; «Registrar instituto».","actores":["Administrador de plataforma"],"rutas":['nuevo'],"reglas":[],"vecinos":[]},
  {"id":"detalle-instituto","rol":"platform_admin","titulo":"Detalle de instituto","descripcion":"Pestañas Datos, ADMINs, Logos, Módulos, Salud, Métricas, Historial y Credencial; pedir cambios de módulos y generar credencial nueva.","actores":["Administrador de plataforma"],"rutas":[/^instituto-/],"reglas":[],"vecinos":[]},
  {"id":"modulos","rol":"platform_admin","titulo":"Módulos","descripcion":"Habilitar o deshabilitar módulos, con verificación de impacto y motivo.","actores":["Administrador de plataforma"],"rutas":['modulos'],"reglas":[],"vecinos":[]},
  {"id":"feedback","rol":"platform_admin","titulo":"Feedback","descripcion":"Bandeja por estado, detalle, notas, cambio de estado y «Exportar CSV».","actores":["Administrador de plataforma"],"rutas":[/^feedback/],"reglas":[],"vecinos":[]},
  {"id":"primer-director","rol":"platform_admin","titulo":"Primer director","descripcion":"Alta única de la institución y su primer Director.","actores":["Administrador de plataforma"],"rutas":['primer-director'],"reglas":[],"vecinos":[]}
];

export const matchesRoute = (r, s) => (typeof r === 'string' ? r === s.k : r.test(s.k) || r.test(s.h));
