# Faltantes del prototipo — Docente

Estado al 2026-12-15: lo que los diagramas de flujo de los lienzos del Docente marcan como "Estado no dibujado en el prototipo" (ámbar) o "Regla a confirmar con el dueño" (violeta), con la regla de `reglas-y-condicionales.md` (sección DOCENTE) de la que sale. Fuente: `prototipos/docente/index.html`, que no se modificó.

Ya dibujado y enlazado en los lienzos: Inicio (con y sin pendientes), términos y Mi perfil, Mis comisiones (en curso, historial, atención, vacío, carga, error), detalle de comisión por pestañas, titular frente a suplente, Tomar asistencia (marcado parcial, completo, guardado, sin alumnos, sin clase hoy), clase cerrada y Pedir corrección (diálogo, error, envío), Mis pedidos (pendiente, aprobado, rechazado, cancelar), Cargar notas (validación, borrador, envío, fuera de plazo, suplente, publicadas), Mesas de examen (agendada, cerrada, cancelada, vacío, carga, error) y Calendario.

| Caso de uso | Regla | Qué falta | Ruta sugerida | Tipo |
|---|---|---|---|---|
| Cargar notas | D1 | Variante de circuito DIRECT: botón Publicar en lugar de Enviar a aprobación; con autorización de Secretaría, GRADE_PUBLICATION_REQUIRES_AUTHORIZATION. Decidir cuál es el flujo principal (pregunta 2 del relevamiento) | `#notas-<comisión>` | regla a confirmar |
| Cargar notas | D2 | Mensajes GRADE_ITEM_ALREADY_SUBMITTED y de ítem FINAL no publicable al reenviar | `#notas-<comisión>` | estado no dibujado |
| Notas devueltas, reenvío y cierre | D3 | Notas devueltas a borrador con motivo y notificación al docente (bucle de corrección y reenvío) | `#notas-<comisión>` | estado no dibujado |
| Notas devueltas, reenvío y cierre | D4 | Corrección de una nota publicada con motivo de 5 a 500 caracteres; hoy la pantalla dice "pedirlo a Dirección" | `#notas-<comisión>` | estado no dibujado |
| Notas devueltas, reenvío y cierre | D11 | Acción y pantalla de Confirmar cierre de comisión; error PUBLISHED_GRADES_INCOMPLETE | `#comision-<id>` | estado no dibujado |
| Notas devueltas, reenvío y cierre | D12 | Aviso del plazo de cierre, recordatorios y cierre automático a los 14 días del fin del período | sin ruta | regla a confirmar |
| Esquema de evaluación | D5 | Pantalla de configuración del esquema (ítems, pesos, fechas) y sus errores: INCOMPLETE_SECTION_EVALUATION_CONFIG, fecha en domingo, feriado o fuera del período | `#configuracion-evaluacion-<comisión>` | estado no dibujado |
| Esquema de evaluación | D6 | Marca de "fuera de término" del esquema (hoy solo se ve en la carga de notas) | `#configuracion-evaluacion-<comisión>` | estado no dibujado |
| Esquema de evaluación | D7 | Esquema aprobado (crea los llamados finales) o rechazado con motivo, con reenvío | `#comision-<id>` | estado no dibujado |
| Corregir asistencia | D9 | Aviso cuando otro docente cargó la lista (ATTENDANCE_ALREADY_RECORDED); el prototipo no distingue al docente que la cargó | `#asistencia-<comisión>-<fecha>` | estado no dibujado |
| Tomar asistencia | D8 | Error al guardar en fecha futura, feriado o fuera del período (ATTENDANCE_STATUS_NOT_RECORDABLE, CLASS_ON_HOLIDAY) | `#asistencia-<comisión>-<fecha>` | estado no dibujado |
| Mis pedidos de corrección | D10 | Rechazo por permiso cuando la comisión no es del docente | `#pedido-<id>` | estado no dibujado |
| Mesas de examen | D13 | Carga del acta (presente y nota final por inscripto) y error EXAM_BOARD_NOT_YET_TAKEN | `#mesa-<id>` | estado no dibujado |
| Mesas de examen | D13 | Bloqueo FINAL_EXAM_BLOCKED_BY_ABSENCES para alumno libre al cargar la nota final; sin evidencia verificada en el código | `#mesa-<id>` | regla a confirmar |
| Mis comisiones y su detalle | D14, D15, D16 | Pestaña Avisos completa en el detalle de comisión (lista con filtro por estado, nuevo, editar) con «Enviar ahora», «Cancelar envío», las acciones del borrador y sus confirmaciones | `#comision-<id>-avisos` | estado no dibujado |

Notas:
- El botón "Cargar acta" existe pero está siempre deshabilitado en mesas agendadas; no hay pantalla de acta editable.
- Los alumnos libres por inasistencias se muestran sin nota ("Libre: no se califica") y se les puede tomar lista igual; la condición la define Preceptoría. El umbral del 75% está fijo en el prototipo y, según la decisión del 2026-12-14, es configurable por el Director.
- Ver `reglas-y-condicionales.md`, "Preguntas para Gabriel" 2 (circuito de publicación) y 3 (% de inasistencias).

## Entradas del menú sin pantalla en el prototipo (E62, 21-dic)

El menú del prototipo sigue `roleMenu.js` de origin/develop (app#2621), pero estas entradas del app no tienen pantalla en el prototipo y quedaron fuera del menú:

- Ninguna. Al revés: el prototipo tiene Calendario (`#calendario`) en el menú y el app no tiene esa entrada ni la ruta `docente/calendario`; se dejó en el prototipo y queda a decidir si se borra o si el app la suma.

## Ajustes de contraste E61 (PR app #2880)

Calendario sin dibujar en el prototipo: selectores de Mes y Año, primer día de la semana como grupo segmentado Lunes/Domingo y aviso «Faltan feriados de {año}» con «Cargar feriados» solo con permiso. Ruta del app: `/<rol>/calendario`. Pendiente decidir si se completa el prototipo.
