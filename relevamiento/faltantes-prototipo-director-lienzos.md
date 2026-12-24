# Faltantes del prototipo — Director

Estado al 2026-12-15, comparando `prototipos/director/index.html` con los 15 puntos DR1 a DR15 de `reglas-y-condicionales.md`, `director-faltantes.md` y `administrativo-director.md`. En los lienzos de caso de uso del Director aparecen como nodos ámbar (estado no dibujado en el prototipo) o violeta (regla a confirmar con el dueño). Ninguno se dibujó: son insumos para decidir si se completa el prototipo.

## Estados no dibujados y reglas a confirmar

| Caso | Faltante | Regla o nota | Ruta o pantalla de origen | Tipo |
|---|---|---|---|---|
| Inicio del Director | Inicio sin trámites ni alertas pendientes | cuando todos los contadores llegan a 0 | `#inicio` | estado |
| Tablero financiero y deudores | Vista del recargo por mora y suspensión por umbral de días y cuotas | DR13 | `#financiero` | regla a confirmar con el dueño |
| Reportes y matriz de estados | Confirmación de archivo descargado | PDF o planilla | `#reportes-matriz-de-estados` | estado |
| Reportes y matriz de estados | Límites de tamaño de la matriz | a confirmar | `#reportes-matriz-de-estados` | regla a confirmar con el dueño |
| Bloqueo por deuda y habilitaciones | Regla actualizada con aviso de confirmación | DR2 | `#bloqueo-por-deuda` | estado |
| Bloqueo por deuda y habilitaciones | Habilitación creada y visible en la lista | DR4 | `#bloqueo-por-deuda` | estado |
| Bloqueo por deuda y habilitaciones | Pedido creado desde Administración | solicitud al Director | `#aprobaciones-excepciones` | estado |
| Medios de pago | Medio actualizado con aviso de confirmación | DR2 | `#medios-de-pago` | estado |
| Medios de pago | Opción de tarjeta deshabilitada con la etiqueta Próximamente | hasta que se habilite por configuración | `#medios-de-pago` | estado |
| Ajustes del instituto y WhatsApp | Aviso de ajustes guardados | DR2 | `#ajustes-del-instituto` | estado |
| Backups (solo lectura) y auditoría | Indicación de a quién pedir un respaldo manual | no se hace desde la app | `#backups` | regla a confirmar con el dueño |
| Alta y roles de personal | Integrante nuevo en la lista con aviso de alta | se le envía la clave inicial | `#personal` | estado |
| Alta y roles de personal | Mensaje de baja bloqueada por comisiones asignadas | STAFF_HAS_ACTIVE_TEACHING_ASSIGNMENTS | `#personal` | estado |
| Alta y roles de personal | Diálogo de impacto de un permiso sensible | SENSITIVE_PERMISSION_CONFIRMATION_REQUIRED | `#roles-y-permisos` | estado |
| Alta y roles de personal | Mensaje de permiso fijo no revocable | DIRECTOR_FIXED_PERMISSION_NOT_REVOCABLE | `#roles-y-permisos` | estado |
| Crear carrera (wizard de 2 pasos) | Paso 2 con errores de campo | validación del contenido | `#carrera-nueva` | estado |
| Crear carrera (wizard de 2 pasos) | Carrera creada con confirmación | a confirmar: quién aprueba una carrera | `#carrera-nueva` | regla a confirmar con el dueño |
| Crear materia (wizard de 4 pasos) | Pasos 2, 3 y 4 con sus validaciones | correlativas, carga horaria y régimen | `#materia-nueva` | estado |
| Crear materia (wizard de 4 pasos) | Confirmación de materia creada | queda pendiente de Dirección | `#materia-nueva` | estado |
| Oferta académica: planes, versiones y correlativas | Error al crear una correlativa circular | edición por materia | `#oferta-c1` | estado |
| Oferta académica: planes, versiones y correlativas | Diálogo de nueva versión con su validación | versión programada con vigencia | `#oferta-c1` | estado |
| Oferta académica: planes, versiones y correlativas | Esquema aprobado con aviso | DR5 | `#aprobaciones-evaluacion` | estado |
| Oferta académica: planes, versiones y correlativas | Esquema rechazado con motivo | DR5 | `#aprobaciones-evaluacion` | estado |
| Períodos, feriados y años lectivos | Carga de feriados del año por el Director o Administración | luego se reintenta el alta | `#feriados` | estado |
| Períodos, feriados y años lectivos | Aviso de período creado | con ventana de inscripción | `#periodos` | estado |
| Períodos, feriados y años lectivos | Alerta visible en Períodos cuando faltan feriados del próximo año | aviso anticipado | `#periodos` | estado |
| Períodos, feriados y años lectivos | Valores definitivos del cronograma | a confirmar con el dueño | `#anios-lectivos` | regla a confirmar con el dueño |
| Aprobaciones: materias, ciclos, reclamos y notas | Trámite reenviado de nuevo a Pendientes | bucle DR3 | `#aprobaciones` | estado |
| Aprobaciones: materias, ciclos, reclamos y notas | Circuito de autorización de notas confirmado | DR6 | `#aprobaciones-notas` | regla a confirmar con el dueño |
| Notas de crédito, reembolsos y comprobantes | Confirmación de nota de crédito enviada | DR3 | `#nota-de-credito-7-1` | estado |
| Notas de crédito, reembolsos y comprobantes | Rechazo con motivo y reenvío | bucle DR3 | `#aprobaciones-facturacion` | estado |
| Notas de crédito, reembolsos y comprobantes | Confirmación de reembolso | diferido por el motor de facturación | `#reembolso-7` | regla a confirmar con el dueño |
| Notas de crédito, reembolsos y comprobantes | Confirmación de comprobante cargado | queda pendiente de verificación | `#cargar-comprobante-7` | estado |
| Precios, descuentos y recordatorios | Confirmación de nueva versión de precio | DR2 | `#precio-1` | estado |
| Precios, descuentos y recordatorios | Confirmación de descuento otorgado | DR3 | `#otorgar-descuento-7` | estado |
| Precios, descuentos y recordatorios | Reglas de mora con tasa versionada | DR13 | `#recordatorios-de-pago` | regla a confirmar con el dueño |
| Emisión mensual y borradores | Diálogo de confirmación de la emisión | genera los borradores del mes | `#emision-mensual` | estado |
| Emisión mensual y borradores | Aviso al aprobar o descartar un borrador | acción por fila | `#emision-borradores` | estado |
| Importación inicial con deshacer | Diálogo de confirmación con palabra y estado Importando | IMPORT_CONFIRMATION_INVALID si no coincide | `#importacion-inicial` | estado |
| Importación inicial con deshacer | Mensaje de reversión bloqueada | IMPORT_ROLLBACK_BLOCKED | `#importacion-1-deshacer` | estado |
| Importación inicial con deshacer | Lote revertido con aviso | queda en el historial | `#importacion-inicial` | estado |
| CRM y contactos | Interesado marcado como perdido | sale del embudo | `#interesado-1` | estado |
| Alumnos, asistencia, mesas y cierres | Comisión cerrada con aviso | confirmación | `#cierres-de-comision` | estado |
| Egresos, constancias y firmantes | Confirmación de certificado emitido | emisión | `#egresos` | estado |
| Egresos, constancias y firmantes | Mensaje de excepción propia no permitida | OWN_EXCEPTION_DECISION | `#constancias-por-excepcion` | estado |
| Egresos, constancias y firmantes | Confirmación de excepción emitida | vigencia en días | `#constancias-por-excepcion` | estado |

## Reglas marcadas "a confirmar" en el propio prototipo

Cronograma de Años lectivos, aviso de anticipación, topes de la matriz de estados y copy del bloqueo por deuda con facturación en espejo (sección "Estado de dibujo en el prototipo" de `director-faltantes.md`).

## Limitaciones del generador de lienzos

Los wizards de Nueva carrera y Nueva materia se dibujan en sus pasos alcanzables desde el prototipo; los pasos intermedios no capturados figuran como estado no dibujado. Los estados "Todo al día" de Inicio y las confirmaciones de éxito que el prototipo muestra solo como aviso breve (toast) no se capturan salvo que el aviso sea persistente.

## Entradas del menú sin pantalla en el prototipo (E62, 21-dic)

El menú del prototipo sigue `roleMenu.js` de origin/develop (app#2621), pero estas entradas del app no tienen pantalla en el prototipo y quedaron fuera del menú:

- Personas › Comunicación: Novedades para alumnos (`novedades`)
- Ingreso › Interesados (CRM): Cobranza (`crm/cobranza`)
- Cursada › Seguimiento: Retención por cohorte (`analitica/retencion-por-cohorte`) y Riesgo combinado (`analitica/riesgo-combinado`)
- Oferta y calendario: Aulas (`aulas`) y Turnos de cursada (`turnos`); por eso el grupo queda con 4 pantallas y se ve plano, sin subtítulos (en el app son 6, con secciones)
- Instituto › Ajustes: Configuración de asistencia (`configuracion-de-asistencia`)

## Ajustes de contraste E61 (PR app #2880)

- Calendario sin dibujar en el prototipo: selectores de Mes y Año, primer día de la semana como grupo segmentado Lunes/Domingo y aviso «Faltan feriados de {año}» con «Cargar feriados» solo con permiso. Ruta del app: `/director/calendario`.
- Ajustes del instituto, tarjeta «Logos» (BrandingCard): título «Logos», «(opcional)» en el logo oscuro, botón «Quitar» con texto solo en el slot opcional con archivo, diálogo de confirmación «¿Quitar logo para fondo oscuro?», estado de carga y «Reintentar». El prototipo de `#ajustes-del-instituto` no tiene esta tarjeta.
- Detalle de instituto en plataforma: aviso «El instituto está sin conexión» («Los cambios quedan pendientes y se aplican cuando vuelva»). El rol Plataforma no tiene prototipo.
- Textos «Director» pasados a «ADMIN» en el prototipo: Primeros pasos, habilitaciones por deuda. Sin dibujar: firmantes de informes en solo lectura, canal de avisos sin WhatsApp, pagador espejo.
