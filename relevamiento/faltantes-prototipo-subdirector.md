# Faltantes del prototipo del Subdirector

Prototipo: `prototipos/subdirector/index.html` (base: Administrativo, con las piezas de plata, reportes, contactos y permisos del Director). 110 rutas auditadas con Playwright (1280 y 390, claro y oscuro): 0 errores de consola, 0 desbordes horizontales, 0 tablas sin filtro/orden.

## Discrepancias contra el código (reglas a confirmar con el dueño)

Cada una está marcada «Regla a confirmar con el dueño»; el prototipo sigue lo que decidió el dueño y no inventa lo que el código no confirma.

1. **Bandeja «Notas por publicar» sin enlace para el Subdirector.** El código le da el permiso `authorize_grade_publication` (V552) y la ruta, pero `useStaffHomeCards.js` y el menú de roles no le muestran un acceso. En el prototipo se dibujó colgando de Aprobaciones y de Inicio. Confirmar dónde debe vivir.
2. **Plata aplicada directo.** El código lo soporta (`BillingActorResolver.currentActorIsDirectorOrSubdirector`, `requestedByDirector`), pero los permisos de V431 y V534 quedaron fijos al Director en la grilla. Confirmar que las notas de crédito, reembolsos, comprobantes y descuentos del Subdirector no requieren permiso extra.
3. **Precios, descuentos, recordatorios y medios de pago.** El prototipo los aplica en el acto (cambio en dos pasos: revisar y aplicar). Las credenciales de la pasarela online quedan solo para Dirección. Confirmar si el Subdirector puede cambiar precios y descuentos del catálogo o solo otorgarlos a alumnos.
4. **Gestión académica en solo consulta.** El menú es igual al del Administrativo, pero la regla del dueño dice que no tiene Oferta académica (carreras/materias): se quitaron Crear, Nueva materia e Iniciar alta de ciclo. Los textos de estado vacío del banco de materias todavía dicen «Creá la primera».
5. **Roles y permisos en solo lectura.** La grilla es de ejemplo (permisos por defecto); en el instituto real puede diferir si Dirección la cambió.
6. **Emitir por excepción.** Sin permiso salvo delegación en Roles y permisos; se dibujó como estado sin permiso.
7. **Reportes y exportación.** Se dibujó la matriz de estados y el catálogo; el permiso de exportación como estado aparte («sin exportación»). Confirmar qué reportes ve el Subdirector.
8. **Contactos del CRM.** Se tomó del Director; confirmar que el Subdirector los ve completos.

## Qué no se dibujó

- Estados de carga/error para cada diálogo; solo hay para pantallas principales.
- Conflicto de publicación de notas: se dibujó como estado de demo (`#aprobaciones-notas-conflicto`), sin el caso de concurrencia real.
- Títulos intermedios (`manage_intermediate_titles`, V571): sin pantalla.
- Ver la nota publicada y la corrección de notas publicadas (solo Director).
- Importación inicial, Backups, WhatsApp, Auditoría, Ajustes, Bloqueo por deuda, Esquemas de evaluación: fuera del alcance del rol; solo se dibuja la pantalla «sin permiso» donde el menú del Administrativo tenía un acceso.
- Búsqueda global con resultados reales, exportaciones reales, descargas de comprobantes.
- Notificaciones push (apagadas en el producto).
- Aceptación de términos con versión y huella.

## Notas

- Rutas de estado de demo nuevas: `-carga`, `-error`, `-vacio`, `-sin-permiso` para notas, permisos, reportes y contactos; `roles-y-permisos-sin-guardar`; `reportes-matriz-sin-exportacion`; `aprobaciones-notas-conflicto`.
- Formularios de plata en página propia (`nota-de-credito-*`, `reembolso-*`, `cargar-comprobante-*`, `otorgar-descuento-*`) con validación de campos y submit único.
- No se creó cuenta de demo real para el Subdirector.

## Entradas del menú sin pantalla en el prototipo (E62, 21-dic)

El menú del prototipo sigue `roleMenu.js` de origin/develop (app#2621), pero estas entradas del app no tienen pantalla en el prototipo y quedaron fuera del menú:

- Personas › Comunicación: Novedades para alumnos (`novedades`)
- Ingreso › Interesados (CRM): Cobranza (`crm/cobranza`)
- Cursada › Seguimiento: Retención por cohorte y Riesgo combinado (`analitica/*`)
- Oferta y calendario › Qué se dicta: Aulas (`aulas`)

## Ajustes de contraste E61 (PR app #2880)

Calendario sin dibujar en el prototipo: selectores de Mes y Año, primer día de la semana como grupo segmentado Lunes/Domingo y aviso «Faltan feriados de {año}» con «Cargar feriados» solo con permiso. Ruta del app: `/<rol>/calendario`. Pendiente decidir si se completa el prototipo.

## Pendiente tras la puesta al día del 31-dic (app #3181, develop `1530dfe3b`)

Pantallas del app sin dibujar en el prototipo de este rol:

- Campañas (`crm/campanias`, alta y detalle)
