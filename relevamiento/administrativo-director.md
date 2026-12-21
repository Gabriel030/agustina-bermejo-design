# Relevamiento — rol Administrativo (36 pantallas) y Director (44)

Fuente: `origin/develop` @ b791add3b, seed `ci`, `administrativo.demo` y `director.demo`, 1280x800. Capturas en `capturas/administrativo/` y `capturas/director/`.

## Cobertura (qué se miró y qué no)
- 27 de las 80 entradas de menú tienen el mismo slug que pantallas ya relevadas en Alumno/Docente/Preceptor (inicio, alumnos, CRM, etc.). Se asume el mismo componente; NO se comparó lado a lado entre roles.
- 32 slugs únicos de estos dos roles. **Vistas una por una (12):** gestion-academica, feriados, personal, facturacion, precios, recordatorios-de-pago, descuentos, financiero, plantilla-de-certificados (administrativo); auditoria, permisos, esquemas-evaluacion (director).
- **NO vistas (capturas existentes, sin revisar):** cierres-de-comision, simulador-de-cuota, medios-de-pago, corridas-de-facturacion, emision-mensual, aprobaciones, egresos-por-verificar, egresos, firmantes, constancias, constancias-por-excepcion, preceptores, comunicaciones, invitaciones, ajustes-del-instituto, whatsapp, importacion-inicial, backups, bloqueo-por-deuda, terminos-del-pago-anual.
- Limitaciones: seed reducido, casi todo vacío; sin subpantallas, estados de error/carga, oscuro ni mobile.

## Hallazgos

| # | Pantalla | Hallazgo | Estándar propuesto |
|---|---|---|---|
| X1 | Barra superior `TopNav` (admin y director), menú aprobado el 26-nov | A 1280 px el buscador "Buscar persona" tapa parte del menú: en director se corta "Fac…", en administrativo el chevron de "Académico" queda pegado a la caja | Verificar si hay un breakpoint que colapse ítems; es un bug visible, no de estilo |
| X2 | Padrón (preceptor), Personal | Mismo patrón que el Padrón: lista de personas + `KpiSegmentedGroup` (Activos/Bajas), patrón aprobado | Ver P3 |
| X3 | Auditoría | Filtros sin tabla: "Acción ▾ Rol ▾" con embudos **fuera** de la tabla + select + input deshabilitado + actor + 2 fechas nativas `dd/mm/aaaa`. Tercer estilo de filtros | Una sola barra de filtros de tabla (ver P5) |
| X4 | Auditoría | Pills de rol con color arbitrario: Director cian, Preceptor verde, Alumno/Administrativo gris, Docente ámbar con ⚠. El color sugiere estado, no rol | Pills de rol neutras; color solo para estado |
| X5 | Esquemas de evaluación | Tabla comprimida junto a un formulario lateral: el encabezado "RECUPERATORIOS" se pisa con "ESTADO" y la columna Nombre parte el texto en 4 líneas | Tabla a ancho completo + formulario en Sheet/diálogo |
| X6 | Esquemas de evaluación | Selector numérico con chips (1·2·3·4, 0·1·2·3) y régimen con chips: otro uso de chips como control de formulario | Input segmentado definido, distinto de los filtros |
| X7 | Roles y permisos | Matriz de 270 permisos × 5 roles, con chips "Mostrar solo" y "Expandir todo". Es de las pantallas más densas | Candidata a ⓘ por permiso sensible y agrupar |
| X8 | Feriados vs Calendario (alumno) | Dos calendarios distintos: celdas grises redondeadas aquí, celdas blancas con borde en el del alumno | Un solo componente de calendario |
| X9 | Gestión académica | 4 KPI con el ícono a la derecha (en Mis carreras va a la izquierda del rótulo; en Resumen CRM no hay ícono). 3+ estilos de tarjeta KPI en toda la app | Un `StatCard` único |
| X10 | Gestión académica | La acción "Nueva materia" aparece arriba a la derecha y de nuevo en "Acciones frecuentes", donde además "Nueva cohorte" va relleno y las otras 3 outline sin razón visible | Una acción primaria por pantalla |
| X11 | Precios, Financiero | Las tarjetas KPI no ocupan el ancho: 3 tarjetas angostas con espacio en blanco a la derecha (Precios) | Grilla que reparta el ancho (ver D1) |
| X12 | Precios | Buscador sin ícono, de menor ancho y radio distinto al de las demás pantallas | Un solo `Buscador` |
| X13 | Pestañas | Tres presentaciones: compactas a la izquierda (Facturación), repartidas a todo el ancho (Descuentos, Oferta académica, Solicitudes de asistencia) y doble nivel (Recordatorios, Mis carreras) | Una regla: compactas siempre; máximo un nivel |
| X14 | Facturación | Arranca vacía: solo un buscador, sin lista ni indicación de qué buscar o de qué se obtiene | Estado inicial con ayuda o resultados recientes |
| X15 | Plantilla de certificados | Aviso "Solo lectura. 🔒 Esta plantilla la edita el Director" en gris; en Presupuesto el mismo concepto va en franja celeste. La vista previa del PDF muestra el ícono de imagen rota | Un componente de aviso de solo lectura; revisar por qué falla la vista previa (¿dato de seed o bug?) |
| X16 | Recordatorios de pago | Acciones "Editar / Quitar" como texto plano en cada fila, sin distinguir la destructiva | `ghost-destructive` para Quitar + confirmación |
| X17 | Financiero | Selector "Diciembre 2026" se ve apagado (¿deshabilitado?) junto al botón Filtros; rótulos en mayúscula tipo sección sobre los KPI | Verificar estado del selector |
| X18 | Descuentos | Tabla con cabecera gris sombreada; otras tablas (Períodos) tienen cabecera blanca | Un estilo de cabecera de tabla |

## Pendiente
Revisar las 20 pantallas no vistas; comparar lado a lado cada pantalla compartida entre roles; subpantallas; estados con datos.

## Cambios de pantalla E42 (2026-12-21)

Fuente: app #2619, #2620 y #2632. Prototipos: Director `#oferta-c1` (régimen editable) y `#libro-c1a`; Administrativo `#cierre-3` (botón «Libro de temas») y `#libro-3` (sin columna de asistencia docente).

| # | Pantalla | Hallazgo | Estándar propuesto |
|---|---|---|---|
| X19 | Detalle de carrera (Director) | Régimen de asistencia: la app confirma en 2 pasos dentro de la tarjeta (Stepper en línea) y no pide motivo. El patrón aprobado de ajustes del prototipo es barra de cambios + diálogo «Revisar cambios» con «Motivo del cambio» que queda en Auditoría; el prototipo lo dibuja así | Alinear la app al diálogo con motivo, o registrar la excepción como decisión |
| X20 | Libro de temas (Director) | Ve la asistencia del docente en solo lectura, aunque `V579` le siembra `attendance.record_teacher` (la UI solo deja registrar a preceptor y subdirector) | Confirmar quién registra |
| X21 | Libro de temas (ambos) | Mismo selector de vista y mismo título sin comisión que en Docente (D8, D10) | Ver docente.md |
| X22 | Cierre de comisión (Administrativo) | Botón «Libro de temas» junto a la exportación, visible con `attendance.read_section` | Dibujado en el prototipo |
