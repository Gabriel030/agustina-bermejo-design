# Catálogo de componentes: prototipo → app real

Fuente de verdad: `origin/develop` commit `1945c3823e4d592ce452c43c4ceb6e75063db4f6` (rutas relativas a la raíz del repo de la app; código en `frontend/src`). Método: lectura de codigo (no medido en navegador salvo indicacion).

Generado desde `componentes.json` con `node build-catalog.mjs`. No editar este .md a mano.

Convenciones: las medidas en Tailwind usan 1 unidad = 4px (`h-8` = 32px, `px-2.5` = 10px). Donde la medida es "derivada" no se midió en navegador: la app real no se levantó en este relevamiento (no verificado en ejecución).

## Resumen

- Entradas: 63. Existen: 50. Parciales: 1. NO EXISTE (hay que crearlos): 12.

| componente | estado | archivo | clases del prototipo |
|---|---|---|---|
| Button | EXISTE | `frontend/src/components/ui/button.jsx` | `.btn` `a.btn` `button.btn` `.icon-btn` |
| Badge (ui) | EXISTE | `frontend/src/components/ui/badge.jsx` |  |
| StatusPill | EXISTE | `frontend/src/components/StatusPill.jsx` | `.pill` |
| Card | EXISTE | `frontend/src/components/Card.jsx` | `.card` `.tcard` |
| Tabs (variant="line") | EXISTE | `frontend/src/components/ui/tabs.jsx` | `.tabs` `.tab` |
| Tabs (variant="default", segmentado con fondo) | EXISTE | `frontend/src/components/ui/tabs.jsx` |  |
| TabCount | EXISTE | `frontend/src/components/TabCount.jsx` | `.seg .cnt` |
| KpiSegmentedGroup + KpiFilterChip variant="segmented" | EXISTE | `frontend/src/components/KpiSegmentedGroup.jsx` | `.seg` `.seg-wrap` |
| KpiFilterChip variant="card"|"inline" | EXISTE | `frontend/src/components/KpiFilterChip.jsx` |  |
| ChoiceChip | EXISTE | `frontend/src/components/ChoiceChip.jsx` | `.chip` |
| DataTable (+ ui/table) | EXISTE | `frontend/src/components/table/DataTable.jsx` | `table` `.tcard` `thead` `tbody` `tr` `th` `td` |
| ColumnFilter (filtro de encabezado) | EXISTE | `frontend/src/components/table/ColumnFilter.jsx` | `.thf` `.thf button` |
| TableToolbar (+ buscador con icono) | EXISTE | `frontend/src/components/table/TableToolbar.jsx` | `.toolbar` `.search` |
| Buscador | EXISTE | `frontend/src/components/Buscador.jsx` |  |
| Paginador | EXISTE | `frontend/src/components/Paginador.jsx` | `.pager` |
| FilterSummary | EXISTE | `frontend/src/components/table/FilterSummary.jsx` |  |
| Notice | EXISTE | `frontend/src/components/Notice.jsx` | `.notice` `.banner` |
| EmptyState | EXISTE | `frontend/src/components/EmptyState.jsx` | `.empty` |
| LoadErrorState | EXISTE | `frontend/src/components/LoadErrorState.jsx` |  |
| StatCard | EXISTE | `frontend/src/components/StatCard.jsx` | `.stat` |
| ProgressBar | EXISTE | `frontend/src/components/ProgressBar.jsx` | `.bar` |
| Skeleton | EXISTE | `frontend/src/components/Skeleton.jsx` | `.sk` |
| InfoTip | EXISTE | `frontend/src/components/charts/InfoTip.jsx` | `.infotip` |
| Popover / PopoverContent | EXISTE | `frontend/src/components/ui/popover.jsx` | `.popover` |
| DropdownMenu | EXISTE | `frontend/src/components/ui/dropdown-menu.jsx` | `.menu` `.popover.menu-list` |
| Dialog | EXISTE | `frontend/src/components/ui/dialog.jsx` | `.overlay` `.dialog` |
| ConfirmActionDialog | EXISTE | `frontend/src/components/ConfirmActionDialog.jsx` |  |
| Input | EXISTE | `frontend/src/components/ui/input.jsx` | `input[type=text]` `input[type=search]` `input:not([type=radio]):not([type=checkbox]):not([type=file])` `.field input` |
| DatePicker | EXISTE | `frontend/src/components/DatePicker.jsx` | `.field input[type=date]` |
| Textarea | EXISTE | `frontend/src/components/ui/textarea.jsx` |  |
| Select (radix) / NativeSelect | EXISTE | `frontend/src/components/ui/select.jsx` | `select.sel` `select` |
| Label | EXISTE | `frontend/src/components/ui/label.jsx` | `label.f` `.field label` |
| Checkbox / RadioGroup | EXISTE | `frontend/src/components/ui/checkbox.jsx` | `input[type=checkbox]` `input[type=radio]` |
| TopNav (barra superior desktop) | EXISTE | `frontend/src/components/TopNav.jsx` | `.topnav` `.tabs-nav` `.nav-item` `.nav-wrap` `.brand` `.logo` `.nav-right` `.user-btn` |
| TopHeader + MobileMenu (encabezado movil) | EXISTE | `frontend/src/components/TopHeader.jsx` | `.hamb` |
| HelpMenu («?» de Ayuda en la barra desktop) | EXISTE | `frontend/src/components/TopNav.jsx` | `.help-d` `.help-d .icon-btn` `.help-d .menu` |
| MobileHelpButton («?» de Ayuda en el encabezado móvil) | EXISTE | `frontend/src/components/MobileHelpButton.jsx` | `.help-m` |
| PrimerosPasosDialog (diálogo «Primeros pasos») | EXISTE | `frontend/src/features/onboarding/components/PrimerosPasosDialog.jsx` | `.pp-body` `.pp-card` `.pp-row` `.pp-nav` `.pp-foot` |
| ApprovalsShortcut (atajo a Aprobaciones) | EXISTE | `frontend/src/components/ApprovalsShortcut.jsx` | `.appr-btn` `.appr-btn .n` |
| RoleShell / main (contenedor de pantalla) | EXISTE | `frontend/src/layouts/RoleShell.jsx` | `.wrap` `main.page` `#main` |
| PageContainer + PageTitle (encabezado de pantalla) | EXISTE | `frontend/src/components/PageContainer.jsx` | `.ph` `.ph h1` `.ph .desc` `.ph .act` |
| Breadcrumb / BackLink | EXISTE | `frontend/src/components/Breadcrumb.jsx` | `.crumbs` |
| Toaster | EXISTE | `frontend/src/components/ui/toaster.jsx` | `.toast` |
| StickyActionBar | EXISTE | `frontend/src/components/StickyActionBar.jsx` |  |
| Stepper | EXISTE | `frontend/src/components/Stepper.jsx` |  |
| ReceiptDropzone | EXISTE | `frontend/src/components/ReceiptDropzone.jsx` | `.drop` `.dropzone` |
| ThemeToggle | EXISTE | `frontend/src/components/ThemeToggle.jsx` | `.theme-toggle` |
| InstitutionBrand | EXISTE | `frontend/src/components/InstitutionBrand.jsx` | `.brand` `.logo` |
| LegalNoticeBanner | EXISTE | `frontend/src/features/identity/legal/LegalNoticeBanner.jsx` | `.banner` |
| Fila-tarjeta clickeable (row-card) | PARCIAL | `frontend/src/components/ui/button.jsx` | `a.row` `button.row` `.row` `.list` |
| Tarjeta interactiva (Card interactive) | EXISTE | `frontend/src/components/Card.jsx` |  |
| Lista clave-valor (.kv) | NO EXISTE | crear | `.kv` |
| Caja de fecha (.date-box) | NO EXISTE | crear | `.date-box` |
| Avatar con iniciales (.avatar / .profile .avatar) | NO EXISTE | crear | `.avatar` |
| Saludo de Inicio (.greet, .greet-sub) | NO EXISTE | crear | `.greet` `.greet-sub` |
| Opcion en tarjeta (.opt, radio card) | NO EXISTE | crear | `.opt` |
| Pie de tabla 'Mostrando X–Y de N' (.pager) | NO EXISTE | crear | `.pager` |
| EmptyState con tile de icono lucide (.empty .ic) | NO EXISTE | crear | `.empty .ic` |
| Notice con borde e icono (.notice.info/.warning/.danger) | NO EXISTE | crear | `.notice svg.i` |
| Segmentado con contador en pildora (.seg .cnt) | NO EXISTE | crear | `.seg .cnt` |
| Grilla de calendario del prototipo (.cal-grid, .cal-cell, .ev) | NO EXISTE | crear | `.cal-grid` `.cal-cell` `.ev` `.cal-head` `.cal-layout` |
| Cabecera de perfil (.profile) | NO EXISTE | crear | `.profile` |
| Panel 'Estados de demo' (.demo) | NO EXISTE | crear | `.demo` |

## NO EXISTE: hay que crearlos

- **Lista clave-valor (.kv)** — Tabla de dos columnas 220px/1fr con filas separadas por borde, usada en Mi perfil, detalle de cuota y pago. Propuesta: Crear components/DescriptionList.jsx (dl/dt/dd). Hoy cada pantalla arma <dl className="grid ..."> a mano (ej. features/graduation/.../CertificateExceptionDetail.jsx:136).
- **Caja de fecha (.date-box)** — Caja 60x52 con dia (Sora 18px) y mes/dia abreviado (10px) sobre neutral-bg. Propuesta: Crear components/DateBox.jsx; el calendario real (CalendarDayCell) no la tiene.
- **Avatar con iniciales (.avatar / .profile .avatar)** — Cuadrado redondeado 32/56px con iniciales Sora. Propuesta: Hoy esta inline en TopNav.jsx (UserMenu), TopHeader.jsx y MiPerfil.jsx (AvatarUpload): extraer components/Avatar.jsx.
- **Saludo de Inicio (.greet, .greet-sub)** — Titulo de 36px 'Hola, Alumno' + linea de legajo con pill. Propuesta: El token --fs-greeting existe (text-size-greeting) pero solo lo usa AttendanceRiskCard como numero; ver AlumnoInicio.jsx para el saludo real. Verificar antes de crear.
- **Opcion en tarjeta (.opt, radio card)** — Tarjeta con radio, borde que cambia a --accent y fondo --accent-soft al seleccionar (elegir medio de pago). Propuesta: No hay componente: AlumnoPagarSeleccion arma su propio markup. Crear components/ChoiceCard.jsx sobre RadioGroupItem.
- **Pie de tabla 'Mostrando X–Y de N' (.pager)** — Pie con conteo y paginacion dentro de la tarjeta. Propuesta: Crear TablePagination o alinear la regla 5 del criterio con Paginador ('Página X de Y').
- **EmptyState con tile de icono lucide (.empty .ic)** — Tile 48px accent-soft con icono lucide 24px. Propuesta: Extender EmptyState (prop iconTile) o crear EmptyStateTile.
- **Notice con borde e icono (.notice.info/.warning/.danger)** — Aviso con borde del tono + icono lucide 18px + titulo + CTA. Propuesta: Extender Notice con props icon y bordered.
- **Segmentado con contador en pildora (.seg .cnt)** — Contador como pildora dentro del segmento. Propuesta: Decidir: o el prototipo adopta el contador numerico de KpiFilterChip o se agrega variante.
- **Grilla de calendario del prototipo (.cal-grid, .cal-cell, .ev)** — Mes con celdas de 92px, eventos con borde izquierdo de color. Propuesta: Existe CalendarMonthGrid (features/workspace/components/calendar/CalendarGrid.jsx:20) con otra anatomia; la implementacion debe usarlo y el prototipo documentar las diferencias (no mapeado campo a campo: no verificado).
- **Cabecera de perfil (.profile)** — Avatar 56 + nombre Sora 20px. Propuesta: Ver features/identity/pages/MiPerfil.jsx; no hay componente reutilizable.
- **Panel 'Estados de demo' (.demo)** — Solo prototipo; no se implementa. Propuesta: Ignorar en la implementacion.

## Desvíos prototipo ↔ componente real (lo que más se nota)

- **Button**: Prototipo .btn = 36px alto, 13px/600, px 14 -> real: size="lg" (36px) pero 14px/500 y px 10 (primary: 600). El alto coincide solo con size="lg".
- **Button**: Prototipo .btn.sm = 32px -> real size="default" (32px); real size="sm" es 28px.
- **Button**: Prototipo .btn.ghost tiene texto --accent; real variant="ghost" tiene texto foreground (para texto acento: variant="text" o "link").
- **Button**: Prototipo .btn tiene gap 8px; real gap-1.5 = 6px.
- **StatusPill**: Prototipo .pill: alto fijo 24px, px 10, gap 4, icono 13px -> real: alto por contenido (~26px), px 12, gap 6, icono 14px.
- **StatusPill**: El icono por tono de warning/danger lo pone el componente; en el prototipo el icono se pone a mano en todas.
- **Card**: Prototipo .card-pad = 20px = p-5, coincide.
- **Tabs (variant="line")**: Prototipo .tab: padding 12px 14px, alto ~43px; real: min-h-11 (44px) px-3 (12px).
- **Tabs (variant="line")**: El separador entre tabs es gap 4px en prototipo y gap-0.5 (2px) en real.
- **TabCount**: Prototipo .seg .cnt: 12px bold, px 6, min-w 20 -> real: 11px, h 16, px 4.
- **KpiSegmentedGroup + KpiFilterChip variant="segmented"**: Prototipo .seg: fondo neutral-bg, sin borde, botones de 30px, contador en pildora -> real: fondo surface con borde, chips de 44px, contador numerico en fuente Sora bold SIN pildora. ES UNA DIFERENCIA VISIBLE; hay que decidir cual manda (la real es la implementable sin tocar componente).
- **KpiSegmentedGroup + KpiFilterChip variant="segmented"**: Prototipo: contador a la derecha del texto; real segmented: texto y luego contador (igual orden) salvo countFirst.
- **ChoiceChip**: Prototipo .chip: alto 28px con borde 1px y texto 13px/600; real ChoiceChip NO tiene borde y su alto es por contenido (13px*1.5+8 = 27.5px aprox., no medido).
- **ChoiceChip**: Prototipo .chip.on tiene borde --accent; real no.
- **DataTable (+ ui/table)**: Prototipo th/td: padding 0 16px, th 40px, td alto fijo 48px (--row-h) -> real: px 8px, td sin alto fijo (contenido+16).
- **DataTable (+ ui/table)**: Prototipo hover de fila: --row-hover; real: --accent-soft (accent cian tenue).
- **DataTable (+ ui/table)**: Prototipo tiene footer .pager 'Mostrando X–Y de N' -> real: Paginador ('Página X de Y') solo si pageSize; ver ficha paginador.
- **DataTable (+ ui/table)**: Prototipo mobile: tabla se mantiene o tarjetas ad-hoc; real: tarjetas automaticas.
- **ColumnFilter (filtro de encabezado)**: Prototipo .thf button 24x24; el disparador real es mas chico (icono 14px) y su area tactil la define el boton interno (no medido).
- **ColumnFilter (filtro de encabezado)**: Prototipo popover 280px; real 240px (w-60).
- **TableToolbar (+ buscador con icono)**: Prototipo .search: 36px alto, max-width 420 -> real: 32px (44 en movil), max 448.
- **TableToolbar (+ buscador con icono)**: Prototipo dice 'Limpiar filtros'; real dice 'Limpiar todos' (en tabla vacia: 'Limpiar todos los filtros').
- **Paginador**: Prototipo .pager: footer dentro de la tarjeta con borde superior y texto 'Mostrando X–Y de N' a la izquierda -> real: botones centrados 'Anterior/Siguiente', sin borde ni 'Mostrando'. ModoServidor solo muestra 'N resultados'. La regla 5 de criterio-consistencia ('Mostrando X–Y de N') NO tiene componente: hay que crear TablePagination o ajustar la regla.
- **Notice**: Prototipo .notice: borde 1px del color del tono, icono lucide 18px, padding 14x16, texto 14/13px, titulo .nt bold -> real: SIN borde, SIN icono, padding 12x10, 12.5px. Hay que extender Notice (prop icon + border) o aceptar el real. DIFERENCIA VISIBLE.
- **Notice**: Prototipo banner de Terminos (.banner) corresponde al LegalNoticeBanner (features/identity/legal/LegalNoticeBanner.jsx: border border-primary bg-accent-soft px-4 py-3 rounded-card, Button size=lg 'Aceptar').
- **EmptyState**: Prototipo .empty: tile 48x48 con icono lucide 24px sobre --accent-soft, titulo 16px, descripcion max 380, padding 32/24 -> real: emoji sin tile, titulo 15px. NO existe EmptyState con icono lucide en tile: hay que crearlo (o extender EmptyState con prop iconTile) para cumplir criterio-consistencia §7.
- **LoadErrorState**: Prototipo error: Card con tile rojo, icono alert y boton 'Reintentar' outline -> real: emoji ⚠️ y boton default (relleno primary/80).
- **StatCard**: Prototipo .stat: padding 16x20, label 12px/700 ink-soft con icono a la izquierda, valor 28px Sora, caption 13px -> real: padding 20 todo, label 11px ink-faint SIN icono, contenido libre.
- **ProgressBar**: Prototipo .bar: 8px, margin-top 10, sin etiqueta; coincide en alto y color.
- **Skeleton**: Prototipo .sk: radius --r-card (12) y gradiente 1.2s; real: rounded-control (8) salvo que se pase rounded-card.
- **InfoTip**: Prototipo .infotip 24x24 con icono 16 --ink-faint, popover 280px -> real 20x20 con icono 14, popover 256px.
- **Dialog**: Prototipo .dialog: max-width 460, padding 24, titulo 18px/700, footer sin fondo ni borde -> real: 384px, padding 16, titulo 16px/500, footer con borde y fondo muted/50, boton cerrar X.
- **Input**: Prototipo input/select: 36px alto -> real 32px (h-8). Texto 16px en movil por defecto.
- **DatePicker**: Los prototipos usan input[type=date] nativo en .field; la app real usa DatePicker (campo dd/mm/aaaa + calendario). Los prototipos no tienen todavía el calendario.
- **Label**: Prototipo label.f: 12px/700 ink-soft, margin 14/6 -> real: 14px/500 color heredado.
- **TopNav (barra superior desktop)**: Prototipo .topnav: alto fijo 56, items 13px sin min-height; real: min-h-11 por item, barra min-h-14.
- **TopNav (barra superior desktop)**: Prototipo .avatar 32 radius 8: coincide; prototipo .logo 36 radius --r-control(8) -> real radio rounded-card (12).
- **TopNav (barra superior desktop)**: Prototipo .theme-toggle 56x28 -> real 56x32 (pista h-8) dentro de area 56x44.
- **TopNav (barra superior desktop)**: Prototipo .icon-btn 40x40 con borde (campana) -> real NotificationBell (features/notifications) de otro tamano; no medido.
- **TopNav (barra superior desktop)**: Punto de quiebre: prototipo 768px, real 1024px (entre 769 y 1023px la app ya muestra el encabezado movil).
- **TopHeader + MobileMenu (encabezado movil)**: Prototipo movil: la misma .topnav con hamburguesa 40x40 y menu desplegable inline; real: tarjeta de encabezado con titulo de pantalla + drawer lateral.
- **HelpMenu («?» de Ayuda en la barra desktop)**: Prototipo: el trigger es .icon-btn 40x40 con borde; real: boton de TopNavMenu 44x44 sin borde.
- **HelpMenu («?» de Ayuda en la barra desktop)**: Prototipo: «Manual de ayuda» muestra un aviso (la pantalla /ayuda no está prototipada).
- **MobileHelpButton («?» de Ayuda en el encabezado móvil)**: Prototipo: .icon-btn 40x40; real 44x44.
- **MobileHelpButton («?» de Ayuda en el encabezado móvil)**: Prototipo: «Manual de ayuda» muestra un aviso (la pantalla /ayuda no está prototipada).
- **PrimerosPasosDialog (diálogo «Primeros pasos»)**: Prototipo: datos fijos de ejemplo (6 de 14 pasos hechos); en la app el hecho o pendiente sale de GET /onboarding/setup-status.
- **PrimerosPasosDialog (diálogo «Primeros pasos»)**: Prototipo: no se abre solo al entrar; se abre desde Ayuda › Primeros pasos.
- **PrimerosPasosDialog (diálogo «Primeros pasos»)**: Prototipo: «Aulas» y otras pantallas que el prototipo del rol no tiene dejan el botón deshabilitado con «Esta pantalla no está incluida en el prototipo.»
- **PrimerosPasosDialog (diálogo «Primeros pasos»)**: Prototipo: «No mostrar al iniciar sesión» solo cambia el estado en memoria.
- **ApprovalsShortcut (atajo a Aprobaciones)**: Prototipo: icono clipboard-check y texto «Aprobaciones» desde 1340px; real: icono Inbox sin texto (el contador en texto está pendiente en el app).
- **ApprovalsShortcut (atajo a Aprobaciones)**: Prototipo móvil: el atajo queda a la derecha (P19); real TopHeader: lo pone a la izquierda junto al logo.
- **RoleShell / main (contenedor de pantalla)**: Prototipo .wrap: max-width 1248 padding 16 (12 en <=768) y scroll de body; .page padding-top 20 pb 48 -> real: contenedor max 1248 via PageContainer, main px-4 py-5/6.
- **PageContainer + PageTitle (encabezado de pantalla)**: Prototipo .ph h1: line-height 1.2 sin tracking, gap titulo/desc 4px, margin-bottom 20px -> real: tracking-tight, gap 2px, separacion al contenido gap-6 (24px).
- **PageContainer + PageTitle (encabezado de pantalla)**: El prototipo no tiene BackLink: usa .crumbs; real usa Breadcrumb en RoleShell o back={{to,label}}.
- **Breadcrumb / BackLink**: Prototipo .crumbs gap 6, 13px, margin-bottom 8; mismo gap/tamano. Real lo coloca RoleShell (no la pantalla).
- **Toaster**: Prototipo .toast: centrado abajo, fondo --ink invertido -> real: abajo-derecha, fondo surface con borde, icono por tipo.
- **ThemeToggle**: Prototipo 56x28 con perilla 22px; real pista 56x32 con perilla 24px.
- **Fila-tarjeta clickeable (row-card)**: Prototipo .row: padding 14/16, min-height 56, hover bg --row-hover + borde --popover-edge; real: py-3 (12), sin min-height, hover bg-neutral-bg. EXISTE solo la cascara; el contenido (codigo, nombre, sub, pill, chevron) se compone a mano: no hay componente ListRow.

## Fichas

### Button — EXISTE

- **Archivo**: `frontend/src/components/ui/button.jsx`
- **Clase(s) equivalente(s) en el prototipo**: `.btn`, `a.btn`, `button.btn`, `.icon-btn`

**Props relevantes**

- **variant**: default|outline|secondary|ghost|destructive|link|text|subtle|ghost-destructive|row|row-card|primary (default: default)
- **size**: default|xs|sm|lg|inline|row|icon|icon-xs|icon-sm|icon-lg (default: default)
- **asChild**: bool, renderiza Slot (ej. <Button asChild><Link/></Button>)
- **loading**: bool, muestra Loader2 y deshabilita
- **disabled**: bool
- **className**: string

**Variantes**

- **primary**: bg --btn-primary-bg, borde --btn-primary-border, texto text-on-accent, font-semibold, rounded --r-btn-primary, hover --btn-primary-bg-hover. ES EL PRIMARIO DEL CRITERIO (relleno cian).
- **outline**: border-border bg-control (secundario del criterio)
- **ghost**: hover:bg-muted; sin borde (fantasma)
- **destructive**: bg-danger/10 text-danger, hover bg-danger/20
- **default**: bg-primary text-primary-foreground hover:bg-primary/80 (NO es el primario del criterio: usar variant="primary")
- **secondary**: bg-neutral-bg text-neutral-ink
- **text**: text-primary sin fondo
- **link**: text-primary underline en hover
- **subtle**: text-ink-faint hover:text-ink
- **ghost-destructive**: text-ink-faint hover:bg-danger/10 hover:text-danger
- **row**: rounded-control border-0 hover:bg-neutral-bg/60
- **row-card**: rounded-card border-border bg-surface hover:bg-neutral-bg (fila-tarjeta clickeable)

**Tamaños**

- **default**: h-8 (32px) gap-1.5 (6px) px-2.5 (10px) text-sm (14px)
- **xs**: h-6 (24px) gap-1 px-2 text-xs (12px) svg 12px
- **sm**: h-7 (28px) gap-1 px-2.5 text 0.8rem (12.8px) svg 14px
- **lg**: h-9 (36px) gap-1.5 px-2.5
- **icon**: size-8 (32x32)
- **icon-xs**: size-6 (24x24)
- **icon-sm**: size-7 (28x28)
- **icon-lg**: size-9 (36x36)
- **row**: h-auto w-full px-4 py-3 justify-between gap-4
- **inline**: h-auto p-0 border-0

**Tokens usados**

- `rounded-control (--r-control 8px)`
- `--r-btn-primary (8px)`
- `--btn-primary-bg / --btn-primary-bg-hover / --btn-primary-border`
- `text-on-accent (--on-accent)`
- `border-border (--border)`
- `bg-control (--control-bg)`
- `--disabled-bg / --disabled-fg`
- `--focus-ring`
- `--dur-fast (120ms)`

**Medidas**

- **fontWeight**: 500 (primary: 600)
- **fontSize**: 14px (sm 12.8px, xs 12px)
- **radius**: 8px (--r-control; xs/sm usan min(8px,10|12px)=8px)
- **border**: 1px
- **hitArea**: en max-md (<768px) size default/lg/icon/icon-lg agregan ::after min 44x44 (area tactil; el dibujo sigue siendo 32/36px)

**Comportamiento**

- **hover**: cambia bg segun variante (120ms)
- **focus**: outline 2px solid --focus-ring, offset 2px
- **disabled**: text --disabled-fg, bg --disabled-bg (sin opacity); primary: borde --border
- **loading**: spinner Loader2 y disabled
- **mobile**: no cambia el tamano dibujado; solo agranda el area tactil. Excepcion: componentes que pasan className="min-h-11" (Paginador, StickyActionBar, LoadErrorState) si crecen a 44px

**Uso mínimo**

```jsx
<Button variant="primary" size="lg">Pagar cuota</Button>
<Button variant="outline" size="lg">Ver detalle</Button>
<Button variant="ghost" size="lg">Cancelar</Button>
<Button asChild variant="outline"><Link to="/alumno/pagos">Ver pagos</Link></Button>
```

**Desvíos del prototipo respecto del componente real**

- Prototipo .btn = 36px alto, 13px/600, px 14 -> real: size="lg" (36px) pero 14px/500 y px 10 (primary: 600). El alto coincide solo con size="lg".
- Prototipo .btn.sm = 32px -> real size="default" (32px); real size="sm" es 28px.
- Prototipo .btn.ghost tiene texto --accent; real variant="ghost" tiene texto foreground (para texto acento: variant="text" o "link").
- Prototipo .btn tiene gap 8px; real gap-1.5 = 6px.

### Badge (ui) — EXISTE

- **Archivo**: `frontend/src/components/ui/badge.jsx`
- **Notas**: Para ESTADO usar StatusPill (altura natural 12px*1.5+8). Badge es la variante compacta de 20px; no la usa el criterio para estados.

**Props relevantes**

- **variant**: default|secondary|destructive|outline|ghost|link|neutral|accent|success|warning|danger
- **icon**: componente lucide | null (warning y danger ponen AlertTriangle / XCircle por defecto)
- **asChild**: bool

**Tamaños**

- **unico**: h-5 (20px) px-2 py-0.5 text-xs (12px) font-medium rounded-4xl; svg 12px

**Tokens usados**

- `bg-tone-*-bg / text-tone-*-fg`

**Uso mínimo**

```jsx
<Badge variant="success">Pagada</Badge>
```

### StatusPill — EXISTE

- **Archivo**: `frontend/src/components/StatusPill.jsx`
- **Clase(s) equivalente(s) en el prototipo**: `.pill`

**Props relevantes**

- **tone**: success|warning|danger|accent|neutral|highlight (default neutral)
- **dot**: bool: punto de color --tone-*-mark en vez de icono
- **icon**: componente lucide | null; por defecto warning=AlertTriangle y danger=XCircle (si no dot)
- **className**: string
- **children**: texto

**Variantes**

- **success**: bg-tone-success-bg text-tone-success-fg
- **warning**: bg-tone-warning-bg text-tone-warning-fg (+AlertTriangle)
- **danger**: bg-tone-danger-bg text-tone-danger-fg (+XCircle)
- **accent**: bg-tone-accent-bg text-tone-accent-fg
- **neutral**: bg-tone-neutral-bg text-tone-neutral-fg
- **highlight**: bg-highlight-bg text-highlight-ink

**Tokens usados**

- `bg-tone-{tone}-bg`
- `text-tone-{tone}-fg`
- `bg-tone-{tone}-mark (dot)`

**Medidas**

- **padding**: px-3 (12px) py-1 (4px)
- **gap**: gap-1.5 (6px)
- **radius**: rounded-full
- **fontSize**: text-size-12 (12px)
- **fontWeight**: 700
- **icon**: size-3.5 (14px)
- **dot**: h-2 w-2 (8px)
- **height**: derivada: line-height heredado x 12px + 8px de padding (no medida en navegador; con line-height 1.5 = 26px)

**Comportamiento**

- **hover**: ninguno (no interactivo)
- **mobile**: sin cambios; w-fit

**Uso mínimo**

```jsx
<StatusPill tone="success">Pagada</StatusPill>
<StatusPill tone="danger">Vencida</StatusPill>
<StatusPill tone="accent" icon={Info}>Pendiente</StatusPill>
```

**Desvíos del prototipo respecto del componente real**

- Prototipo .pill: alto fijo 24px, px 10, gap 4, icono 13px -> real: alto por contenido (~26px), px 12, gap 6, icono 14px.
- El icono por tono de warning/danger lo pone el componente; en el prototipo el icono se pone a mano en todas.

### Card — EXISTE

- **Archivo**: `frontend/src/components/Card.jsx`
- **Clase(s) equivalente(s) en el prototipo**: `.card`, `.tcard`
- **Notas**: Existe tambien components/ui/card.jsx (shadcn: ring-1, py-4, CardHeader/CardContent). Las pantallas usan components/Card.jsx. No mezclar.

**Props relevantes**

- **interactive**: bool: cursor-pointer + hover:border-primary/40
- **className**: string (el padding lo pone quien llama)

**Tokens usados**

- `rounded-card (--r-card 12px)`
- `border-border`
- `bg-surface`
- `shadow-card (--sh-card: none)`

**Medidas**

- **radius**: 12px
- **border**: 1px --border
- **padding**: NINGUNO por defecto; convencion en la app: p-5 (20px) para tarjetas de contenido, p-0 + overflow-hidden para tablas

**Comportamiento**

- **hover**: solo interactive: borde primary/40 120ms
- **mobile**: igual

**Uso mínimo**

```jsx
<Card className="p-5">...</Card>
<Card interactive className="p-5">...</Card>
```

**Desvíos del prototipo respecto del componente real**

- Prototipo .card-pad = 20px = p-5, coincide.

### Tabs (variant="line") — EXISTE

- **Archivo**: `frontend/src/components/ui/tabs.jsx`
- **Clase(s) equivalente(s) en el prototipo**: `.tabs`, `.tab`

**Props relevantes**

- **Tabs**: value, onValueChange, className (radix Tabs.Root; clase base flex flex-col gap-2)
- **TabsList**: variant="default"|"line"
- **TabsTrigger**: value, disabled, className
- **TabsContent**: value; animacion tab-in 200ms al activarse

**Tokens usados**

- `border-border (linea inferior)`
- `text-ink-soft (inactivo)`
- `--accent (activo: texto + border-b 3px)`
- `bg-neutral-bg (hover)`
- `--disabled-fg`

**Medidas**

- **list**: w-full, border-b 1px, gap-0.5 (2px), overflow-x-auto sin scrollbar
- **trigger**: min-h-11 (44px) min-w-11, px-3 (12px), gap-1.5, text-size-13 (13px), font-semibold 600, border-b-[3px] transparent; activo: rounded-none, border-b --accent, texto --accent
- **radius**: rounded-control (8px) salvo activo

**Comportamiento**

- **hover**: bg-neutral-bg + texto ink
- **focus**: ring-3 inset ring-ring
- **mobile**: la lista scrollea horizontal; cada trigger flex-none

**Uso mínimo**

```jsx
<Tabs value={tab} onValueChange={setTab} className="gap-4">
  <TabsList variant="line">
    <TabsTrigger value="cuotas">Cuotas</TabsTrigger>
    <TabsTrigger value="descuentos">Mis descuentos <TabCount count={2} /></TabsTrigger>
  </TabsList>
  <TabsContent value="cuotas">...</TabsContent>
</Tabs>
```

**Desvíos del prototipo respecto del componente real**

- Prototipo .tab: padding 12px 14px, alto ~43px; real: min-h-11 (44px) px-3 (12px).
- El separador entre tabs es gap 4px en prototipo y gap-0.5 (2px) en real.

### Tabs (variant="default", segmentado con fondo) — EXISTE

- **Archivo**: `frontend/src/components/ui/tabs.jsx`
- **Notas**: El criterio de consistencia usa line para secciones; default no aparece en los prototipos.

**Props relevantes**

- **TabsList variant**: default

**Tamaños**

- **list**: h-8 (32px) p-[3px] bg-muted rounded-control
- **trigger**: h-[calc(100%-1px)] px-1.5 text-sm font-medium; activo bg-background shadow-sm

**Uso mínimo**

```jsx
<TabsList><TabsTrigger value="a">A</TabsTrigger></TabsList>
```

### TabCount — EXISTE

- **Archivo**: `frontend/src/components/TabCount.jsx`
- **Clase(s) equivalente(s) en el prototipo**: `.seg .cnt`

**Props relevantes**

- **count**: numero; no renderiza si es 0 o undefined
- **className**: string

**Medidas**

- **size**: h-4 (16px) min-w-4 px-1 rounded-full
- **fontSize**: 0.6875rem (11px) bold
- **colors**: bg-accent-soft text-primary; dentro de un tab activo bg-on-accent text-primary

**Uso mínimo**

```jsx
<TabsTrigger value="x">Pendientes <TabCount count={3} /></TabsTrigger>
```

**Desvíos del prototipo respecto del componente real**

- Prototipo .seg .cnt: 12px bold, px 6, min-w 20 -> real: 11px, h 16, px 4.

### KpiSegmentedGroup + KpiFilterChip variant="segmented" — EXISTE

- **Archivo**: `frontend/src/components/KpiSegmentedGroup.jsx`
- **Clase(s) equivalente(s) en el prototipo**: `.seg`, `.seg-wrap`

**Props relevantes**

- **KpiSegmentedGroup**: label (aria-label), className, children
- **KpiFilterChip**: label, count, pressed, onClick, variant (card|inline|segmented), ariaLabel, tone ('danger' pinta el numero), countFirst, className

**Tokens usados**

- `--r-seg (8px)`
- `--r-seg-indicator (6px)`
- `--seg-indicator-bg (accent)`
- `--seg-active-fg (on-accent)`
- `--row-hover`
- `border-border`
- `bg-surface`
- `--dur-base`

**Medidas**

- **group**: p-1 (4px), gap-0.5 (2px), border 1px --border, bg-surface, rounded --r-seg; movil: grid de 2 columnas (la ultima impar ocupa 2); sm+: flex-wrap w-fit
- **chip**: min-h-11 (44px), px-3.5 (14px), gap-2, texto text-size-14 (14px) semibold, contador font-heading text-size-16 bold tabular-nums
- **indicator**: span absoluto que se desliza (translate) detras del chip activo, 200ms

**Comportamiento**

- **hover**: chip inactivo bg --row-hover
- **focus**: outline 2px --focus-ring offset 2
- **mobile**: grid 2 columnas

**Uso mínimo**

```jsx
<KpiSegmentedGroup label="Estado de las cuotas">
  {FILTROS.map((f) => (
    <KpiFilterChip key={f.id} variant="segmented" label={f.label} count={f.count} pressed={sel === f.id} onClick={() => setSel(f.id)} />
  ))}
</KpiSegmentedGroup>
```

**Desvíos del prototipo respecto del componente real**

- Prototipo .seg: fondo neutral-bg, sin borde, botones de 30px, contador en pildora -> real: fondo surface con borde, chips de 44px, contador numerico en fuente Sora bold SIN pildora. ES UNA DIFERENCIA VISIBLE; hay que decidir cual manda (la real es la implementable sin tocar componente).
- Prototipo: contador a la derecha del texto; real segmented: texto y luego contador (igual orden) salvo countFirst.

### KpiFilterChip variant="card"|"inline" — EXISTE

- **Archivo**: `frontend/src/components/KpiFilterChip.jsx`
- **Notas**: Chips combinables (calendario) segun criterio-consistencia §2.

**Props relevantes**

- **variant**: card|inline|segmented

**Tamaños**

- **card**: min-h-11 px-3.5 py-2 rounded-card border; contador text-size-22 bold
- **inline**: min-h-11 px-3 py-1.5 rounded-control; contador font-heading text-xl

**Uso mínimo**

```jsx
<KpiFilterChip label="Vencidas" count={2} pressed={p} onClick={fn} />
```

### ChoiceChip — EXISTE

- **Archivo**: `frontend/src/components/ChoiceChip.jsx`
- **Clase(s) equivalente(s) en el prototipo**: `.chip`

**Props relevantes**

- **selected**: bool (aria-pressed)
- **shape**: pill|rounded (default pill)
- **size**: xs|sm|md|lg (default sm)
- **tone**: soft|solid|text (default soft)
- **strong**: bool

**Tamaños**

- **xs**: px-3 py-1 text-size-12
- **sm**: px-3 py-1 text-size-13
- **md**: px-4 py-1.5 text-size-13
- **lg**: px-4 py-2 text-size-13

**Tokens usados**

- `bg-accent-soft text-primary (selected)`
- `bg-neutral-bg/60 text-ink-soft (idle)`

**Uso mínimo**

```jsx
<ChoiceChip selected={on} onClick={toggle}>Feriados</ChoiceChip>
```

**Desvíos del prototipo respecto del componente real**

- Prototipo .chip: alto 28px con borde 1px y texto 13px/600; real ChoiceChip NO tiene borde y su alto es por contenido (13px*1.5+8 = 27.5px aprox., no medido).
- Prototipo .chip.on tiene borde --accent; real no.

### DataTable (+ ui/table) — EXISTE

- **Archivo**: `frontend/src/components/table/DataTable.jsx`
- **Clase(s) equivalente(s) en el prototipo**: `table`, `.tcard`, `thead`, `tbody`, `tr`, `th`, `td`

**Props relevantes**

- **columns**: definiciones @tanstack/react-table; meta: align ('right'), sticky, stickyStart, cardTitle, cardAction, cardBlock, hideInCard, headerClassName, rowHeader, filterColumnId; meta.filterType para filtro; enableSorting por columna
- **data**: array
- **getRowId**: fn
- **isLoading/isError/onRetry/errorMessage**: estados
- **emptyState/filteredEmptyState**: nodos
- **renderExpanded/expandLabel/expandOnRowClick**: fila expandible (agrega columna chevron w-12)
- **onRowClick**: fn(row.original); ignora clicks en a/button/input
- **initialSorting**: [{id,desc}]
- **minWidth**: 640 por defecto
- **mobileLayout**: 'cards' (default) | otro valor mantiene tabla
- **compact**: bool: tabla con sticky + max-h calc(100dvh-13rem)
- **pageSize**: activa paginacion cliente con Paginador
- **manual + pagination{page,totalPages,totalCount} + onPageChange + sorting/onSortingChange + columnFilters/onColumnFiltersChange + facets**: modo servidor
- **caption**: texto sr-only

**Tokens usados**

- `--table-head-bg (--table-head)`
- `--table-head-size (--fs-12)`
- `border-border (borde de filas)`
- `hover:bg-accent-soft (fila)`
- `--sh-sticky-left`
- `bg-neutral-bg/40 (fila expandida)`

**Medidas**

- **th**: h-10 (40px) px-2 (8px) text-left, text-12 (--table-head-size) bold uppercase tracking-wide text-ink-faint
- **td**: p-2 (8px) align-middle whitespace-nowrap, text-sm (14px); alto de fila = contenido + 16px (el token --row-h 48px NO se usa en la app)
- **border**: cada tr border-b 1px; ultima fila sin borde
- **sort**: icono ChevronsUpDown 14px opacity-30 / ChevronUp|Down 14px text-primary; el boton del encabezado es uppercase
- **skeleton**: 4 Skeleton h-12 rounded-card
- **stateCard**: movil <768px: lista de tarjetas (rounded-control border p-4 gap-2) con campos 'etiqueta 12px semibold uppercase / valor 14px'

**Comportamiento**

- **hover**: fila: bg-accent-soft (si hay onRowClick tambien cursor-pointer)
- **focus**: contenedor scrollable con outline --focus-ring
- **mobile**: <768px: tarjetas + barra 'Ordenar por' (Select) y filtros (CardToolbar) o MobileFilterPanel en modo servidor
- **overflowX**: scroll con mascara de desvanecido en bordes

**Uso mínimo**

```jsx
<DataTable
  columns={columns}
  data={invoices}
  getRowId={(r) => r.id}
  pageSize={25}
  initialSorting={[{ id: 'dueDate', desc: false }]}
  onRowClick={(r) => navigate(`/alumno/pagos/${r.id}`)}
  emptyState={<EmptyState title="No tenés cuotas" />}
/>
```

**Desvíos del prototipo respecto del componente real**

- Prototipo th/td: padding 0 16px, th 40px, td alto fijo 48px (--row-h) -> real: px 8px, td sin alto fijo (contenido+16).
- Prototipo hover de fila: --row-hover; real: --accent-soft (accent cian tenue).
- Prototipo tiene footer .pager 'Mostrando X–Y de N' -> real: Paginador ('Página X de Y') solo si pageSize; ver ficha paginador.
- Prototipo mobile: tabla se mantiene o tarjetas ad-hoc; real: tarjetas automaticas.

### ColumnFilter (filtro de encabezado) — EXISTE

- **Archivo**: `frontend/src/components/table/ColumnFilter.jsx`
- **Clase(s) equivalente(s) en el prototipo**: `.thf`, `.thf button`

**Props relevantes**

- **type**: 'select' (opciones, multi) | 'text' | 'range' (default select)
- **rangeKind**: 'amount' | 'date' (para range)
- **label**: nombre de la columna
- **options**: [{value,label,count}] solo select
- **selected**: valor actual
- **onChange**: fn
- **triggerLabel**: si se pasa, el disparador es un boton con texto (modo tarjetas)

**Tokens usados**

- `border-primary bg-accent-soft text-primary (activo)`
- `bg-dialog-bg (popover)`
- `border-border`

**Medidas**

- **popover**: w-60 (240px) p-2 gap-1
- **trigger**: icono Funnel 14px (size-3.5); activo: relleno + contador (12px bold)
- **debounce**: 300ms (FILTER_DEBOUNCE_MS)

**Comportamiento**

- **hover**: icono ink
- **focus**: outline --focus-ring
- **mobile**: en tarjetas se mueve a CardToolbar / MobileFilterPanel

**Uso mínimo**

```jsx
// no se usa a mano: se declara en meta de la columna de DataTable
{ accessorKey: 'status', header: 'Estado', meta: { filterType: 'select' } }
```

**Desvíos del prototipo respecto del componente real**

- Prototipo .thf button 24x24; el disparador real es mas chico (icono 14px) y su area tactil la define el boton interno (no medido).
- Prototipo popover 280px; real 240px (w-60).

### TableToolbar (+ buscador con icono) — EXISTE

- **Archivo**: `frontend/src/components/table/TableToolbar.jsx`
- **Clase(s) equivalente(s) en el prototipo**: `.toolbar`, `.search`

**Props relevantes**

- **search**: string
- **onSearchChange**: fn (debounce 300ms); si falta, no hay buscador
- **searchLabel**: aria-label
- **searchPlaceholder**: 'Buscar…'
- **activeFilters**: numero
- **onClearFilters**: fn
- **searchHint**: nodo para InfoTip
- **children**: acciones globales (a la derecha, ml-auto)

**Tokens usados**

- `text-ink-faint (icono lupa)`
- `bg-control / border-input (campo)`

**Medidas**

- **layout**: flex-wrap gap-x-4 (16px) gap-y-2 (8px)
- **searchBox**: min-w-52 (208px) max-w-md (448px) flex-1; Input h-8 (32px; movil h-11 = 44px) pl-8; lupa size-4 (16px) a 10px del borde
- **filterSummary**: 'N filtros activos' + Button ghost xs 'Limpiar todos'; oculto en movil (<768px)

**Comportamiento**

- **mobile**: buscador h-11; FilterSummary oculto

**Uso mínimo**

```jsx
<TableToolbar search={q} onSearchChange={setQ} searchPlaceholder="Buscar cuota…" activeFilters={n} onClearFilters={clear}>
  <Button variant="outline">Exportar</Button>
</TableToolbar>
```

**Desvíos del prototipo respecto del componente real**

- Prototipo .search: 36px alto, max-width 420 -> real: 32px (44 en movil), max 448.
- Prototipo dice 'Limpiar filtros'; real dice 'Limpiar todos' (en tabla vacia: 'Limpiar todos los filtros').

### Buscador — EXISTE

- **Archivo**: `frontend/src/components/Buscador.jsx`
- **Notas**: Sin icono de lupa. Si el prototipo muestra lupa dentro del campo usar TableToolbar o replicar el patron de AlumnoPagos (Search 16px absolute left-3.5 + Input pl-10).

**Props relevantes**

- **value**: string
- **onChange**: fn(string)
- **placeholder**: 'Buscar…'
- **ariaLabel**: string
- **className**: string

**Medidas**

- **size**: Input h-8, md:max-w-xs (320px), sin icono

**Uso mínimo**

```jsx
<Buscador value={q} onChange={setQ} ariaLabel="Buscar curso" />
```

### Paginador — EXISTE

- **Archivo**: `frontend/src/components/Paginador.jsx`
- **Clase(s) equivalente(s) en el prototipo**: `.pager`

**Props relevantes**

- **page**: 1-based
- **totalPages**: si <=1 no renderiza
- **onChange**: fn(nextPage)

**Medidas**

- **layout**: flex centrado gap-3 (12px) pt-2
- **buttons**: Button outline sm, min-h-11 en movil (md:min-h-0), px-3, text-size-12-5 semibold
- **label**: 'Página X de Y' text-size-12-5 text-ink-faint

**Uso mínimo**

```jsx
<Paginador page={page} totalPages={pages} onChange={setPage} />
```

**Desvíos del prototipo respecto del componente real**

- Prototipo .pager: footer dentro de la tarjeta con borde superior y texto 'Mostrando X–Y de N' a la izquierda -> real: botones centrados 'Anterior/Siguiente', sin borde ni 'Mostrando'. ModoServidor solo muestra 'N resultados'. La regla 5 de criterio-consistencia ('Mostrando X–Y de N') NO tiene componente: hay que crear TablePagination o ajustar la regla.

### FilterSummary — EXISTE

- **Archivo**: `frontend/src/components/table/FilterSummary.jsx`

**Props relevantes**

- **count**: numero
- **onClear**: fn

**Medidas**

- **layout**: gap-2 text-sm, 'N filtros activos' semibold + Button ghost xs

**Uso mínimo**

```jsx
<FilterSummary count={2} onClear={clear} />
```

### Notice — EXISTE

- **Archivo**: `frontend/src/components/Notice.jsx`
- **Clase(s) equivalente(s) en el prototipo**: `.notice`, `.banner`

**Props relevantes**

- **tone**: neutral|accent|warning|success|danger (default neutral)
- **title**: texto en negrita antes del contenido
- **role**: 'note' por defecto
- **className**: string
- **children**: contenido

**Variantes**

- **neutral**: bg-neutral-bg text-ink-soft
- **accent**: bg-accent-soft text-ink
- **warning**: bg-warning-bg text-ink
- **success**: bg-success-bg text-ink
- **danger**: bg-danger-bg text-ink

**Tokens usados**

- `bg-{tone}-bg`
- `text-ink`
- `rounded-card`

**Medidas**

- **padding**: px-3 (12px) py-2.5 (10px)
- **radius**: 12px
- **fontSize**: text-size-12-5 (12.5px) leading-snug
- **border**: NINGUNO
- **icon**: NINGUNO

**Uso mínimo**

```jsx
<Notice tone="warning" title="Tenés 1 cuota vencida.">Regularizala para inscribirte.</Notice>
```

**Desvíos del prototipo respecto del componente real**

- Prototipo .notice: borde 1px del color del tono, icono lucide 18px, padding 14x16, texto 14/13px, titulo .nt bold -> real: SIN borde, SIN icono, padding 12x10, 12.5px. Hay que extender Notice (prop icon + border) o aceptar el real. DIFERENCIA VISIBLE.
- Prototipo banner de Terminos (.banner) corresponde al LegalNoticeBanner (features/identity/legal/LegalNoticeBanner.jsx: border border-primary bg-accent-soft px-4 py-3 rounded-card, Button size=lg 'Aceptar').

### EmptyState — EXISTE

- **Archivo**: `frontend/src/components/EmptyState.jsx`
- **Clase(s) equivalente(s) en el prototipo**: `.empty`

**Props relevantes**

- **icon**: EMOJI string (no lucide)
- **title**: string
- **description**: string
- **action**: nodo
- **className**: string

**Tokens usados**

- `text-ink (titulo)`
- `text-ink-faint (descripcion)`

**Medidas**

- **layout**: flex-col centrado gap-2 (8px) py-8 (32px)
- **title**: font-heading text-size-15 (15px) semibold
- **description**: text-sm (14px) max-w-sm (384px)
- **icon**: emoji text-2xl (24px), sin tile

**Uso mínimo**

```jsx
<EmptyState icon="🔔" title="Todavía no hay novedades" description="Acá vas a ver avisos de tus docentes." />
```

**Desvíos del prototipo respecto del componente real**

- Prototipo .empty: tile 48x48 con icono lucide 24px sobre --accent-soft, titulo 16px, descripcion max 380, padding 32/24 -> real: emoji sin tile, titulo 15px. NO existe EmptyState con icono lucide en tile: hay que crearlo (o extender EmptyState con prop iconTile) para cumplir criterio-consistencia §7.

### LoadErrorState — EXISTE

- **Archivo**: `frontend/src/components/LoadErrorState.jsx`

**Props relevantes**

- **error**: objeto con status (404/403)
- **onRetry**: fn
- **resource**: 'los datos'
- **backTo/backLabel**: link de vuelta
- **bare**: bool: sin Card
- **distinguishForbidden**: bool

**Medidas**

- **container**: Card p-12 (48px) role=alert (o div bare)
- **content**: EmptyState con emoji ⚠️ / 🔒; botones 'Reintentar' (Button default, min-h-11 en movil)

**Uso mínimo**

```jsx
<LoadErrorState error={error} onRetry={refetch} resource="tus carreras" />
```

**Desvíos del prototipo respecto del componente real**

- Prototipo error: Card con tile rojo, icono alert y boton 'Reintentar' outline -> real: emoji ⚠️ y boton default (relleno primary/80).

### StatCard — EXISTE

- **Archivo**: `frontend/src/components/StatCard.jsx`
- **Clase(s) equivalente(s) en el prototipo**: `.stat`

**Props relevantes**

- **label**: string
- **children**: contenido libre (numero, numero/total, ProgressBar)
- **className**: string

**Medidas**

- **container**: Card p-5 (20px) min-w-0
- **label**: text-size-11 (11px) bold uppercase tracking-wide text-ink-faint
- **body**: mt-1 (4px) tabular-nums overflow-hidden

**Uso mínimo**

```jsx
<StatCard label="Materias en curso"><span className="font-heading text-size-26 font-bold">2</span></StatCard>
```

**Desvíos del prototipo respecto del componente real**

- Prototipo .stat: padding 16x20, label 12px/700 ink-soft con icono a la izquierda, valor 28px Sora, caption 13px -> real: padding 20 todo, label 11px ink-faint SIN icono, contenido libre.

### ProgressBar — EXISTE

- **Archivo**: `frontend/src/components/ProgressBar.jsx`
- **Clase(s) equivalente(s) en el prototipo**: `.bar`

**Props relevantes**

- **value**: 0-100
- **label**: texto izquierda
- **ariaLabel**: string
- **tone**: accent|success|warning|danger
- **showValue**: bool (default true)

**Medidas**

- **track**: h-2 (8px) rounded-full bg-neutral-bg
- **fill**: h-full rounded-full bg-primary; transition width 300ms
- **label**: text-xs (12px) gap-1; valor tabular-nums medium

**Uso mínimo**

```jsx
<ProgressBar value={40} label="Créditos" />
```

**Desvíos del prototipo respecto del componente real**

- Prototipo .bar: 8px, margin-top 10, sin etiqueta; coincide en alto y color.

### Skeleton — EXISTE

- **Archivo**: `frontend/src/components/Skeleton.jsx`
- **Clase(s) equivalente(s) en el prototipo**: `.sk`

**Props relevantes**

- **className**: define alto/ancho/radio

**Medidas**

- **shape**: rounded-control (8px) bg-neutral-bg + barrido shimmer 1.6s (.skeleton-shimmer, --shimmer-hi)

**Uso mínimo**

```jsx
<Skeleton className="h-12 w-full rounded-card" />
```

**Desvíos del prototipo respecto del componente real**

- Prototipo .sk: radius --r-card (12) y gradiente 1.2s; real: rounded-control (8) salvo que se pase rounded-card.

### InfoTip — EXISTE

- **Archivo**: `frontend/src/components/charts/InfoTip.jsx`
- **Clase(s) equivalente(s) en el prototipo**: `.infotip`

**Props relevantes**

- **children**: contenido del popover
- **label**: aria-label (default 'Más información')
- **className**: string

**Medidas**

- **button**: size-5 (20px) rounded-full text-ink-soft; icono Info 14px; en movil area tactil +12px (::before -inset-3)
- **popover**: w-64 (256px) p-3 (12px) text-xs (12px) text-ink-soft bg-dialog-bg

**Uso mínimo**

```jsx
<InfoTip label="Qué significa Próximos eventos">Acá ves feriados, clases y vencimientos.</InfoTip>
```

**Desvíos del prototipo respecto del componente real**

- Prototipo .infotip 24x24 con icono 16 --ink-faint, popover 280px -> real 20x20 con icono 14, popover 256px.

### Popover / PopoverContent — EXISTE

- **Archivo**: `frontend/src/components/ui/popover.jsx`
- **Clase(s) equivalente(s) en el prototipo**: `.popover`

**Props relevantes**

- **Popover**: open, onOpenChange
- **PopoverTrigger**: asChild
- **PopoverContent**: align, sideOffset, className

**Tokens usados**

- `--popover-edge`
- `--sh-popover`
- `bg-popover (--surface)`

**Medidas**

- **content**: w-72 (288px) p-2.5 (10px) gap-2.5 text-sm rounded-control (8px) bg-popover ring-1 --popover-edge shadow-popover

**Uso mínimo**

```jsx
<Popover><PopoverTrigger asChild><Button>Abrir</Button></PopoverTrigger><PopoverContent>...</PopoverContent></Popover>
```

### DropdownMenu — EXISTE

- **Archivo**: `frontend/src/components/ui/dropdown-menu.jsx`
- **Clase(s) equivalente(s) en el prototipo**: `.menu`, `.popover.menu-list`
- **Notas**: Menus de TopNav no usan DropdownMenu sino TopNavMenu (ficha topnav).

**Props relevantes**

- **DropdownMenu/Trigger/Content/Item**: modal={false}; Content align, side; Item variant default|destructive, disabled, onSelect

**Medidas**

- **content**: rounded-control p-1 (4px) min-w-32 bg-popover ring-1 --popover-edge shadow-popover

**Uso mínimo**

```jsx
<DropdownMenu modal={false}><DropdownMenuTrigger asChild><Button variant="outline" size="icon" aria-label="Más acciones"><Ellipsis /></Button></DropdownMenuTrigger><DropdownMenuContent align="end"><DropdownMenuItem>Ver</DropdownMenuItem></DropdownMenuContent></DropdownMenu>
```

### Dialog — EXISTE

- **Archivo**: `frontend/src/components/ui/dialog.jsx`
- **Clase(s) equivalente(s) en el prototipo**: `.overlay`, `.dialog`

**Props relevantes**

- **Dialog**: open, onOpenChange
- **DialogContent**: showCloseButton (default true), className
- **DialogHeader/Title/Description/Footer**: Footer showCloseButton

**Tokens usados**

- `--overlay-bg`
- `bg-dialog-bg`
- `rounded-dialog (--r-dialog 16px)`
- `ring --ring-surface`
- `--sh-dialog`

**Medidas**

- **content**: centrado, w-full max-w-[calc(100%-2rem)], sm:max-w-sm (384px), p-4 (16px), gap-4 (16px), text-sm
- **title**: font-heading text-base (16px) medium leading-none
- **description**: text-sm text-ink-faint
- **footer**: -mx-4 -mb-4 border-t bg-muted/50 p-4, flex-col-reverse movil / fila sm+ alineada a la derecha, gap-2
- **close**: Button ghost icon-sm absolute top-2 right-2

**Comportamiento**

- **enter**: zoom-in-95 + fade 200ms; salida 120ms
- **focus**: atrapado por radix; Esc cierra
- **mobile**: ancho = viewport-32px

**Uso mínimo**

```jsx
<Dialog open={open} onOpenChange={setOpen}><DialogContent><DialogHeader><DialogTitle>Pagar cuota</DialogTitle><DialogDescription>Elegí el medio de pago.</DialogDescription></DialogHeader><DialogFooter><Button variant="outline">Cancelar</Button><Button variant="primary">Continuar</Button></DialogFooter></DialogContent></Dialog>
```

**Desvíos del prototipo respecto del componente real**

- Prototipo .dialog: max-width 460, padding 24, titulo 18px/700, footer sin fondo ni borde -> real: 384px, padding 16, titulo 16px/500, footer con borde y fondo muted/50, boton cerrar X.

### ConfirmActionDialog — EXISTE

- **Archivo**: `frontend/src/components/ConfirmActionDialog.jsx`
- **Notas**: AlertDialog; usar para confirmaciones destructivas (criterio §4).

**Props relevantes**

- **props**: open, onOpenChange, title, description, confirmLabel, pending=false, confirmVariant='destructive', confirmDisabled=false, hideConfirm=false, cancelLabel='Cancelar', buttonClassName, children, onConfirm, onCloseAutoFocus (export default)

**Uso mínimo**

```jsx
<ConfirmActionDialog open={open} onOpenChange={setOpen} title="¿Cancelar la inscripción?" ... />
```

### Input — EXISTE

- **Archivo**: `frontend/src/components/ui/input.jsx`
- **Clase(s) equivalente(s) en el prototipo**: `input[type=text]`, `input[type=search]`, `input:not([type=radio]):not([type=checkbox]):not([type=file])`, `.field input`

**Props relevantes**

- **type**: html
- **aria-invalid**: borde danger + ring-3 danger/20
- **...props**: html

**Medidas**

- **size**: h-8 (32px) w-full px-2.5 (10px) py-1
- **fontSize**: text-base (16px) hasta md; md:text-sm (14px)
- **radius**: rounded-control 8px, border 1px --input (--border), bg-control
- **placeholder**: text-ink-faint

**Comportamiento**

- **focus**: border-ring + outline 2px --focus-ring offset 2
- **disabled**: bg --disabled-bg text --disabled-fg
- **invalid**: border-danger ring-3 danger/20

**Uso mínimo**

```jsx
<Label htmlFor="cbu">CBU</Label>
<Input id="cbu" inputMode="numeric" />
```

**Desvíos del prototipo respecto del componente real**

- Prototipo input/select: 36px alto -> real 32px (h-8). Texto 16px en movil por defecto.

### DatePicker — EXISTE

- **Archivo**: `frontend/src/components/DatePicker.jsx`
- **Clase(s) equivalente(s) en el prototipo**: `.field input[type=date]`
- **Notas**: Reemplaza al input type=date nativo (P14, P49). La grilla de mes es MonthDayGrid, compartida con Feriados. Un guard del app prohíbe type=date en archivos nuevos. En billing lo usan CashPaymentDialog, ReminderConfirmStep, ReversalDialog, CompleteRefundDialog, DiscountDefinitionFormPage (4 campos) y NewPriceVersionPage.

**Props relevantes**

- **value**: yyyy-MM-dd o vacío
- **onChange**: onChange(value) con la misma cadena yyyy-MM-dd
- **min**: yyyy-MM-dd; días anteriores quedan no disponibles
- **max**: yyyy-MM-dd; días posteriores quedan no disponibles
- **disabled**: bool
- **id**: string
- **placeholder**: por defecto dd/mm/aaaa
- **aria-invalid**: lo pone el formulario
- **aria-describedby**: lo pone el formulario (FieldError)

**Tokens usados**

- `--accent`
- `--accent-soft`
- `--row-hover`
- `--disabled-bg`
- `--disabled-fg`
- `--sh-popover`
- `--focus-ring`

**Medidas**

- **day**: 40px de alto (44px con pointer: coarse)
- **field**: min-h-10 w-36 (44px con pointer: coarse)
- **popover**: w-80 en escritorio

**Comportamiento**

- **typing**: escribir dd/mm/aaaa; se valida al salir del campo (fecha inexistente, fuera de rango)
- **calendar**: Popover en escritorio y Sheet inferior en móvil; Hoy y Borrar abajo
- **keyboard**: flechas ±1 y ±7 días, Re Pág/Av Pág mes, Inicio/Fin semana, Enter elige, Escape cierra
- **unavailable**: días fuera de min/max enfocables, aria-disabled y «no disponible» en el nombre
- **range**: dos DatePicker; el «hasta» toma min del «desde»

**Uso mínimo**

```jsx
<DatePicker id="cash-payment-date" value={paidOn} max={today} onChange={setPaidOn} />
```

**Desvíos del prototipo respecto del componente real**

- Los prototipos usan input[type=date] nativo en .field; la app real usa DatePicker (campo dd/mm/aaaa + calendario). Los prototipos no tienen todavía el calendario.

### Textarea — EXISTE

- **Archivo**: `frontend/src/components/ui/textarea.jsx`

**Props relevantes**

- **...props**: html

**Medidas**

- **size**: min-h-16 (64px) px-2.5 py-2 field-sizing-content

**Uso mínimo**

```jsx
<Textarea rows={3} />
```

### Select (radix) / NativeSelect — EXISTE

- **Archivo**: `frontend/src/components/ui/select.jsx`
- **Clase(s) equivalente(s) en el prototipo**: `select.sel`, `select`

**Props relevantes**

- **Select**: value, onValueChange
- **SelectTrigger**: size default|sm, className
- **SelectContent/SelectItem**: value
- **NativeSelect (ui/native-select.jsx)**: size, select nativo con chevron

**Medidas**

- **trigger**: w-fit gap-1.5 px-2.5 py-2 pr-2 text-sm rounded-control border bg-control; chevron 16px text-ink-faint
- **native**: h-8 w-full pr-8 pl-2.5 text-base

**Uso mínimo**

```jsx
<Select value={v} onValueChange={setV}><SelectTrigger aria-label="Carrera"><SelectValue placeholder="Elegí" /></SelectTrigger><SelectContent><SelectItem value="1">Gestión</SelectItem></SelectContent></Select>
```

### Label — EXISTE

- **Archivo**: `frontend/src/components/ui/label.jsx`
- **Clase(s) equivalente(s) en el prototipo**: `label.f`, `.field label`

**Medidas**

- **text**: text-sm (14px) medium leading-none gap-2

**Uso mínimo**

```jsx
<Label htmlFor="x">Monto</Label>
```

**Desvíos del prototipo respecto del componente real**

- Prototipo label.f: 12px/700 ink-soft, margin 14/6 -> real: 14px/500 color heredado.

### Checkbox / RadioGroup — EXISTE

- **Archivo**: `frontend/src/components/ui/checkbox.jsx`
- **Clase(s) equivalente(s) en el prototipo**: `input[type=checkbox]`, `input[type=radio]`

**Props relevantes**

- **Checkbox**: checked, onCheckedChange
- **RadioGroup/RadioGroupItem (ui/radio-group.jsx)**: value

**Medidas**

- **checkbox**: size-4 (16px) rounded-[4px]
- **radio**: size-4 (16px) rounded-full, punto size-2

**Uso mínimo**

```jsx
<RadioGroup value={m} onValueChange={setM}><Label><RadioGroupItem value="tarjeta" />Tarjeta</Label></RadioGroup>
```

### TopNav (barra superior desktop) — EXISTE

- **Archivo**: `frontend/src/components/TopNav.jsx`
- **Clase(s) equivalente(s) en el prototipo**: `.topnav`, `.tabs-nav`, `.nav-item`, `.nav-wrap`, `.brand`, `.logo`, `.nav-right`, `.user-btn`

**Props relevantes**

- **titulo**: string (nombre del rol)
- **items**: items de menu del rol
- **groups**: modelo de grupos (buildNavModel)
- **breakpoint**: TOP_NAV_BREAKPOINTS.standard (lg 1024px) | wide (1220px)

**Tokens usados**

- `border-border`
- `bg-surface`
- `rounded-card (12px)`
- `--accent (activo)`
- `text-ink-soft`
- `bg-neutral-bg (hover)`
- `bg-accent-soft (avatar)`
- `--focus-ring`

**Medidas**

- **bar**: min-h-14 (56px), w-[calc(100%-2rem)] max-w-[1248px] mx-auto mt-4 (16px), px-3 (12px), gap-0.5 (2px), border 1px, rounded-card
- **navButton (TOP_NAV_BUTTON)**: min-h-11 (44px) px-2.5 (10px) gap-1.5 text-size-13 (13px) semibold text-ink-soft rounded-control; activo: rounded-none text --accent border-b-[3px] --accent
- **brand**: InstitutionBrand horizontal md: avatar h-9 w-9 (36px) rounded-card text-sm; nombre text-size-15 bold font-heading; se colapsa el nombre bajo xl
- **userAvatar**: h-8 w-8 (32px) rounded-control bg-accent-soft font-heading 13px bold --accent
- **themeToggle**: h-11 w-14 contenedor; pista h-8 w-14 (32x56) rounded-full; perilla h-6 w-6
- **menuRow (MENU_ROW)**: min-h-11 px-3 gap-2 text-13 semibold rounded-control hover:bg-neutral-bg; activo bg-accent-soft text --accent

**Comportamiento**

- **hover**: bg-neutral-bg + texto ink
- **focus**: outline 2px --focus-ring offset 2
- **mobile**: <1024px (lg): la barra se OCULTA (hidden lg:flex) y se muestra TopHeader + MobileMenu (drawer). Prototipo colapsa a <=768px.
- **grupos**: Menú por tareas (app#2621, roleMenu.js MENU_GROUPS): Inicio + Personas, Ingreso, Cursada, Cobranza, Oferta y calendario, Títulos, Instituto; cada rol ve su subconjunto en ese orden. Grupo con 5 o más pantallas visibles: panel con subtítulos por sección; con 2 a 4: lista plana sin subtítulos; con 1: enlace suelto con el nombre de la pantalla.

**Uso mínimo**

```jsx
// no se usa a mano: lo monta RoleShell con topNav (AlumnoLayout)
<RoleShell titulo="Alumno" items={items} groups={groups} topNav />
```

**Desvíos del prototipo respecto del componente real**

- Prototipo .topnav: alto fijo 56, items 13px sin min-height; real: min-h-11 por item, barra min-h-14.
- Prototipo .avatar 32 radius 8: coincide; prototipo .logo 36 radius --r-control(8) -> real radio rounded-card (12).
- Prototipo .theme-toggle 56x28 -> real 56x32 (pista h-8) dentro de area 56x44.
- Prototipo .icon-btn 40x40 con borde (campana) -> real NotificationBell (features/notifications) de otro tamano; no medido.
- Punto de quiebre: prototipo 768px, real 1024px (entre 769 y 1023px la app ya muestra el encabezado movil).

### TopHeader + MobileMenu (encabezado movil) — EXISTE

- **Archivo**: `frontend/src/components/TopHeader.jsx`
- **Clase(s) equivalente(s) en el prototipo**: `.hamb`

**Props relevantes**

- **titulo, items, groups, breakpoint, className**: idem TopNav

**Medidas**

- **container**: mx-auto w-full max-w-[1280px] px-4 pt-4
- **card**: Card px-3 py-2, fila min-h-11 (44px) gap-2
- **menuButton**: MobileMenu: h-11 w-11 (44px) rounded-card border bg-surface
- **title**: font-heading text-size-15 (15px) bold, truncado = titulo de la pantalla segun menu
- **userChip**: avatar h-9 w-9 (36px) rounded-control + nombre (>=sm)
- **drawer**: w-[min(340px,88vw)] border-r bg-surface shadow-overlay; items min-h-11

**Comportamiento**

- **mobile**: es EL encabezado en <1024px (en desktop con topNav queda oculto con lg:hidden)

**Uso mínimo**

```jsx
// lo monta RoleShell; visible < lg (1024px)
```

**Desvíos del prototipo respecto del componente real**

- Prototipo movil: la misma .topnav con hamburguesa 40x40 y menu desplegable inline; real: tarjeta de encabezado con titulo de pantalla + drawer lateral.

### HelpMenu («?» de Ayuda en la barra desktop) — EXISTE

- **Archivo**: `frontend/src/components/TopNav.jsx`
- **Clase(s) equivalente(s) en el prototipo**: `.help-d`, `.help-d .icon-btn`, `.help-d .menu`
- **Notas**: Agregado por Gabriel030/agustina-bermejo-app#2596 (verificado en origin/develop 6f512f30); la fila «Primeros pasos» la suma #2639 (origin/develop 6545cb62). El UserMenu sigue teniendo la fila «Ayuda».

**Props relevantes**

- **menus**: estado compartido de menus de TopNav (useTopNavMenus)

**Tokens usados**

- `text-ink-soft`
- `bg-neutral-bg (abierto)`
- `--focus-ring`

**Medidas**

- **trigger**: TopNavMenu chevron={false}: min-h-11 min-w-11 (44px) px-0, icono CircleHelp h-5 w-5 (20px), texto sr-only «Ayuda»
- **panel**: align end; filas MENU_ROW: «Primeros pasos» (solo director, administrativo, subdirector y preceptor; abre el diálogo, no navega) y «Manual de ayuda» -> /ayuda

**Comportamiento**

- **visibilidad**: solo roles con canReadHelp: docente, preceptor, administrativo, subdirector, director, platform_admin (no alumno)
- **orden**: barra derecha: Aprobaciones (si hay), Buscar persona, tema, campana, Ayuda, avatar (siempre último)

**Uso mínimo**

```jsx
// no se usa a mano: TopNav lo monta antes del UserMenu
<HelpMenu menus={menus} />
```

**Desvíos del prototipo respecto del componente real**

- Prototipo: el trigger es .icon-btn 40x40 con borde; real: boton de TopNavMenu 44x44 sin borde.
- Prototipo: «Manual de ayuda» muestra un aviso (la pantalla /ayuda no está prototipada).

### MobileHelpButton («?» de Ayuda en el encabezado móvil) — EXISTE

- **Archivo**: `frontend/src/components/MobileHelpButton.jsx`
- **Clase(s) equivalente(s) en el prototipo**: `.help-m`
- **Notas**: Agregado por Gabriel030/agustina-bermejo-app#2596 y movido a la derecha por #2624 (verificado en origin/develop 6f512f30). El drawer móvil conserva la fila «Manual de ayuda» al pie.

**Props relevantes**

- **hiddenFrom**: clase que lo oculta en desktop (breakpoint.mobileHidden)

**Tokens usados**

- `rounded-card`
- `bg-surface`
- `text-ink-faint`
- `hover:bg-muted`

**Medidas**

- **trigger**: Button outline size icon h-11 w-11 (44px), icono CircleHelp 17px
- **dialog**: Dialog con titulo «Ayuda» y filas DRAWER_ROW: «Primeros pasos» (mismos roles que el menu de escritorio; cierra este dialogo y abre el de Primeros pasos) y «Manual de ayuda» -> /ayuda

**Comportamiento**

- **visibilidad**: solo roles con canReadHelp (no alumno)
- **orden**: P19: a la derecha, entre la campana y el avatar; a la izquierda solo hamburguesa y logo

**Uso mínimo**

```jsx
<MobileHelpButton hiddenFrom={breakpoint.mobileHidden} />
```

**Desvíos del prototipo respecto del componente real**

- Prototipo: .icon-btn 40x40; real 44x44.
- Prototipo: «Manual de ayuda» muestra un aviso (la pantalla /ayuda no está prototipada).

### PrimerosPasosDialog (diálogo «Primeros pasos») — EXISTE

- **Archivo**: `frontend/src/features/onboarding/components/PrimerosPasosDialog.jsx`
- **Clase(s) equivalente(s) en el prototipo**: `.pp-body`, `.pp-card`, `.pp-row`, `.pp-nav`, `.pp-foot`
- **Notas**: Agregado por Gabriel030/agustina-bermejo-app#2639 (origin/develop 6545cb62). El Director carga Feriados desde #2633, por eso el paso «Feriados del año» lo comparten director, administrativo y subdirector.

**Props relevantes**

- **open**: boolean
- **onOpenChange**: (open: boolean) => void

**Tokens usados**

- `bg-accent-soft (paso actual)`
- `bg-success-bg / text-success-ink (paso hecho)`
- `text-ink-faint`
- `border-border`

**Medidas**

- **dialog**: DialogContent max-h-[90vh] overflow-y-auto sm:max-w-3xl (768px)
- **layout**: md: grid 16rem + 1fr; lista lateral con «Solo mis pasos» y max-h-80; < md: la lista se reemplaza por puntos (size-1.5) y se avanza con Anterior / Siguiente
- **row**: Button ghost min-h-11 w-full px-2 text-size-13; círculo numerado size-6 (24px) rounded-full; paso hecho con check sobre bg-success-bg
- **card**: StepCard: «Paso N de M · etapa», titulo font-heading text-size-16 con StatusPill Hecho / Pendiente / Opcional, resumen 14px, motivo 13px ink-soft, boton «Ir a esta pantalla · <pantalla>»
- **progress**: ProgressBar sin valor visible + texto «N% listo · X de Y pasos hechos»

**Comportamiento**

- **apertura**: automática una vez por sesión (sessionStorage) para director, administrativo y subdirector si falta algún paso y no marcaron «No mostrar al iniciar sesión»; el preceptor lo abre solo a pedido
- **paso inicial**: primer paso obligatorio pendiente de la lista visible
- **ir a la pantalla**: cierra el diálogo y navega a /<rol>/<slug>; si el rol no tiene esa pantalla, el botón queda deshabilitado con «Lo hace <rol>. Pedíselo a esa persona.»
- **previos**: si faltan pasos previos, «Antes conviene terminar: …»
- **persistencia**: «No mostrar al iniciar sesión» guarda user_ui_state por usuario
- **reapertura**: Ayuda › Primeros pasos; también el aviso «Abrir Primeros pasos» en el Inicio mientras el avance sea menor a 100

**Uso mínimo**

```jsx
// lo monta PrimerosPasosProvider; se abre solo o desde Ayuda › Primeros pasos
<PrimerosPasosDialog open={isOpen} onOpenChange={setIsOpen} />
```

**Desvíos del prototipo respecto del componente real**

- Prototipo: datos fijos de ejemplo (6 de 14 pasos hechos); en la app el hecho o pendiente sale de GET /onboarding/setup-status.
- Prototipo: no se abre solo al entrar; se abre desde Ayuda › Primeros pasos.
- Prototipo: «Aulas» y otras pantallas que el prototipo del rol no tiene dejan el botón deshabilitado con «Esta pantalla no está incluida en el prototipo.»
- Prototipo: «No mostrar al iniciar sesión» solo cambia el estado en memoria.

### ApprovalsShortcut (atajo a Aprobaciones) — EXISTE

- **Archivo**: `frontend/src/components/ApprovalsShortcut.jsx`
- **Clase(s) equivalente(s) en el prototipo**: `.appr-btn`, `.appr-btn .n`
- **Notas**: Pasado también a administrativo y subdirector por Gabriel030/agustina-bermejo-app#2621 (verificado en origin/develop 6f512f30).

**Props relevantes**

- **to**: ruta de aprobaciones del rol; RoleShell lo recibe como approvalsTo

**Tokens usados**

- `rounded-card`
- `border-border`
- `bg-surface`
- `bg-danger (contador)`
- `text-on-accent`

**Medidas**

- **link**: h-11 (44px) px-2.5 gap-1.5, icono Inbox 17px
- **badge**: h-5 min-w-5 rounded-full text-size-12 bold

**Comportamiento**

- **visibilidad**: director siempre; administrativo y subdirector solo si la entrada aprobaciones es visible (#2621)
- **menu**: cuando hay atajo, la entrada Aprobaciones sale del menú

**Uso mínimo**

```jsx
<RoleShell titulo="Subdirector" items={items} groups={groups} approvalsTo="/subdirector/aprobaciones" topNav="wide" />
```

**Desvíos del prototipo respecto del componente real**

- Prototipo: icono clipboard-check y texto «Aprobaciones» desde 1340px; real: icono Inbox sin texto (el contador en texto está pendiente en el app).
- Prototipo móvil: el atajo queda a la derecha (P19); real TopHeader: lo pone a la izquierda junto al logo.

### RoleShell / main (contenedor de pantalla) — EXISTE

- **Archivo**: `frontend/src/layouts/RoleShell.jsx`
- **Clase(s) equivalente(s) en el prototipo**: `.wrap`, `main.page`, `#main`
- **Notas**: El scroll NO es del body sino de <main id="main-content"> (importante para capturas: ver visual-contract).

**Props relevantes**

- **titulo, items, groups, topNav**: ver TopNav

**Tokens usados**

- `--shell-pad (0px)`
- `--shell-gap (0px)`
- `bg-background (--bg1)`

**Medidas**

- **root**: h-screen overflow-hidden flex-col; solo <main> scrollea
- **main**: px-4 (16px) py-5 (20px); sm: py-6 (24px); min-w-0 flex-1; overflow-y-auto
- **breadcrumb**: fila max-w-[1248px] pb-3 (12px) encima del contenido (solo con 2+ niveles)
- **transition**: fade 150ms entre rutas

**Comportamiento**

- **mobile**: mismo padding horizontal 16px

**Uso mínimo**

```jsx
// AlumnoLayout: <RoleShell titulo="Alumno" items={items} groups={groups} topNav />
```

**Desvíos del prototipo respecto del componente real**

- Prototipo .wrap: max-width 1248 padding 16 (12 en <=768) y scroll de body; .page padding-top 20 pb 48 -> real: contenedor max 1248 via PageContainer, main px-4 py-5/6.

### PageContainer + PageTitle (encabezado de pantalla) — EXISTE

- **Archivo**: `frontend/src/components/PageContainer.jsx`
- **Clase(s) equivalente(s) en el prototipo**: `.ph`, `.ph h1`, `.ph .desc`, `.ph .act`

**Props relevantes**

- **title**: string (se renderiza en PageTitle h1)
- **titleHelp**: nodo (InfoTip) junto al titulo
- **description**: string (p text-sm text-ink-soft)
- **action**: nodo (boton primario a la derecha)
- **back**: {to,label} -> BackLink
- **titleProps**: props del h1
- **className**: string

**Tokens usados**

- `--fs-page-title (24px; >=768px 28px)`
- `text-ink`
- `text-ink-soft`

**Medidas**

- **container**: mx-auto flex flex-col gap-6 (24px) w-full max-w-[1248px] min-w-0
- **header**: flex-wrap items-start (sm: items-center) justify-between gap-3 (12px)
- **title**: font-heading text-size-page-title bold tracking-tight (24px movil / 28px >=768)
- **description**: text-sm (14px) text-ink-soft, gap-0.5 bajo el titulo

**Uso mínimo**

```jsx
<PageContainer title="Pagos" description="Tus cuotas y comprobantes." action={<Button variant="primary" size="lg">Pagar</Button>}>
  ...
</PageContainer>
```

**Desvíos del prototipo respecto del componente real**

- Prototipo .ph h1: line-height 1.2 sin tracking, gap titulo/desc 4px, margin-bottom 20px -> real: tracking-tight, gap 2px, separacion al contenido gap-6 (24px).
- El prototipo no tiene BackLink: usa .crumbs; real usa Breadcrumb en RoleShell o back={{to,label}}.

### Breadcrumb / BackLink — EXISTE

- **Archivo**: `frontend/src/components/Breadcrumb.jsx`
- **Clase(s) equivalente(s) en el prototipo**: `.crumbs`

**Props relevantes**

- **items**: [{label,to}] (el ultimo sin to)

**Medidas**

- **nav**: gap-1.5 text-size-13 (13px); link font-medium text-ink-faint hover:text-primary; ultimo semibold text-ink; separador ChevronRight 14px
- **mobile**: <768px con 4+ niveles colapsa a menu '…' (boton 44x44) + 2 ultimos

**Uso mínimo**

```jsx
<Breadcrumb items={[{label:'Mis pagos',to:'/alumno/pagos'},{label:'Cuota 3'}]} />
```

**Desvíos del prototipo respecto del componente real**

- Prototipo .crumbs gap 6, 13px, margin-bottom 8; mismo gap/tamano. Real lo coloca RoleShell (no la pantalla).

### Toaster — EXISTE

- **Archivo**: `frontend/src/components/ui/toaster.jsx`
- **Clase(s) equivalente(s) en el prototipo**: `.toast`

**Props relevantes**

- **API**: toast-store.js: toast.success/error/...(message,{description,action})

**Tokens usados**

- `--sh-toast`
- `--toast-description`
- `--toast-cancel-bg`
- `font-toast`

**Medidas**

- **container**: fixed right-6 bottom-6 (24px) w-[356px]; <=600px: right-4 bottom-4 w-[calc(100vw-2rem)]
- **toast**: rounded-control border bg-surface p-4 text-size-13 gap-1.5 icono 16px; animacion slide-in-from-bottom-4 300ms

**Uso mínimo**

```jsx
import { toast } from '@/components/ui/toast-store';
toast.success('Recibimos tu comprobante.')
```

**Desvíos del prototipo respecto del componente real**

- Prototipo .toast: centrado abajo, fondo --ink invertido -> real: abajo-derecha, fondo surface con borde, icono por tipo.

### StickyActionBar — EXISTE

- **Archivo**: `frontend/src/components/StickyActionBar.jsx`
- **Notas**: Unica forma permitida de barra pegada al fondo (test noStickyBottomOutsideActionBar).

**Props relevantes**

- **summary**: texto/importe grande
- **hint**: texto chico
- **children**: botones (<=2 en fila)
- **primary**: {label,loading,loadingLabel,disabled,onClick}
- **secondary**: [{label,onSelect,variant,destructive}]
- **compact**: 'row'|'menu'
- **compactSummary/compactHint**: textos moviles
- **moreLabel**: 'Más acciones'

**Medidas**

- **bar**: Card sticky bottom-[14px] px-4 py-3.5 gap-3.5; movil: full-bleed -mx-4, pb safe-area; botones min-h-11 (44px)
- **summary**: b text-lg (18px) tabular-nums; movil text-sm

**Uso mínimo**

```jsx
<StickyActionBar summary="$ 82.000" hint="Cuota 3" primary={{ label: 'Pagar', onClick: pay }} />
```

### Stepper — EXISTE

- **Archivo**: `frontend/src/components/Stepper.jsx`

**Props relevantes**

- **pasos**: [{key,label,...}] (ver archivo)

**Medidas**

- **circle**: h-8 w-8 (32px) rounded-full text-size-13 bold
- **label**: text-size-12 semibold
- **connector**: h-[2px] rounded-full bg-neutral-bg

**Uso mínimo**

```jsx
<Stepper pasos={pasos} actual={i} />
```

### ReceiptDropzone — EXISTE

- **Archivo**: `frontend/src/components/ReceiptDropzone.jsx`
- **Clase(s) equivalente(s) en el prototipo**: `.drop`, `.dropzone`

**Props relevantes**

- **file**: File|null
- **onFile/onRemove/title/hint/error**: ver archivo

**Medidas**

- **states**: vacio: caja punteada con Plus 24px, titulo text-sm semibold, hint text-xs; con archivo: FileCheck2/FileX2 20px + nombre + tamano + Button ghost sm 'Quitar'

**Uso mínimo**

```jsx
<ReceiptDropzone file={file} onFile={setFile} onRemove={() => setFile(null)} title="Subí el comprobante" hint="PDF o imagen, hasta 5 MB" />
```

### ThemeToggle — EXISTE

- **Archivo**: `frontend/src/components/ThemeToggle.jsx`
- **Clase(s) equivalente(s) en el prototipo**: `.theme-toggle`

**Medidas**

- **area**: h-11 w-14 (44x56)
- **track**: h-8 w-14 (32x56) rounded-full border; perilla h-6 w-6 (24px) a 4px; icono 14px
- **oculto**: max-lg:hidden

**Uso mínimo**

```jsx
<ThemeToggle />
```

**Desvíos del prototipo respecto del componente real**

- Prototipo 56x28 con perilla 22px; real pista 56x32 con perilla 24px.

### InstitutionBrand — EXISTE

- **Archivo**: `frontend/src/components/InstitutionBrand.jsx`
- **Clase(s) equivalente(s) en el prototipo**: `.brand`, `.logo`

**Props relevantes**

- **layout**: vertical|horizontal
- **size**: sm|md|lg
- **titulo**: string
- **subtitulo**: string

**Tamaños**

- **sm**: avatar 36px rounded-card text-sm; nombre 13px bold
- **md**: avatar 36px; nombre 15px bold
- **lg**: avatar 52px rounded-[17px] text-xl; nombre text-lg

**Uso mínimo**

```jsx
<InstitutionBrand layout="horizontal" size="md" />
```

### LegalNoticeBanner — EXISTE

- **Archivo**: `frontend/src/features/identity/legal/LegalNoticeBanner.jsx`
- **Clase(s) equivalente(s) en el prototipo**: `.banner`
- **Notas**: Se muestra en todas las pantallas del shell, no solo en Inicio (el prototipo y criterio §7 dicen 'solo en Inicio').

**Medidas**

- **box**: rounded-card border border-primary bg-accent-soft px-4 py-3 gap-3 flex-wrap
- **title**: text-size-14 bold
- **body**: text-size-13 text-ink-soft
- **button**: Button size=lg (36px)

**Uso mínimo**

```jsx
// lo monta RoleShell; no se usa en pantallas
```

### Fila-tarjeta clickeable (row-card) — PARCIAL

- **Archivo**: `frontend/src/components/ui/button.jsx`
- **Clase(s) equivalente(s) en el prototipo**: `a.row`, `button.row`, `.row`, `.list`
- **Notas**: Parcial: la cascara existe (Button row-card), el contenido interno no es un componente.

**Props relevantes**

- **Button**: variant="row-card" size="row" asChild

**Medidas**

- **row**: w-full h-auto px-4 (16px) py-3 (12px) justify-between gap-4 (16px) rounded-card border-border bg-surface hover:bg-neutral-bg
- **text**: text-[1em] heredado (14px); font-weight heredado (variante row-card no fija peso: 500 de la base)

**Uso mínimo**

```jsx
<Button asChild variant="row-card" size="row">
  <Link to={`/alumno/pagos/${id}`}>
    <span className="min-w-0 flex-1"><b className="block">Cuota 3</b><small className="text-ink-faint">Vence 10/03</small></span>
    <StatusPill tone="warning">Pendiente</StatusPill>
    <ChevronRight className="size-4 text-ink-faint" aria-hidden="true" />
  </Link>
</Button>
```

**Desvíos del prototipo respecto del componente real**

- Prototipo .row: padding 14/16, min-height 56, hover bg --row-hover + borde --popover-edge; real: py-3 (12), sin min-height, hover bg-neutral-bg. EXISTE solo la cascara; el contenido (codigo, nombre, sub, pill, chevron) se compone a mano: no hay componente ListRow.

### Tarjeta interactiva (Card interactive) — EXISTE

- **Archivo**: `frontend/src/components/Card.jsx`
- **Notas**: Patron de AlumnoMisCursos (tile con icono size-10 rounded-card bg-accent-soft).

**Uso mínimo**

```jsx
<Card interactive className="flex flex-col gap-4 p-5">...</Card>
```

### Lista clave-valor (.kv) — NO EXISTE

- **Clase(s) equivalente(s) en el prototipo**: `.kv`
- **Notas**: NO EXISTE: hay que crearlo. Tabla de dos columnas 220px/1fr con filas separadas por borde, usada en Mi perfil, detalle de cuota y pago. Propuesta: Crear components/DescriptionList.jsx (dl/dt/dd). Hoy cada pantalla arma <dl className="grid ..."> a mano (ej. features/graduation/.../CertificateExceptionDetail.jsx:136).

### Caja de fecha (.date-box) — NO EXISTE

- **Clase(s) equivalente(s) en el prototipo**: `.date-box`
- **Notas**: NO EXISTE: hay que crearlo. Caja 60x52 con dia (Sora 18px) y mes/dia abreviado (10px) sobre neutral-bg. Propuesta: Crear components/DateBox.jsx; el calendario real (CalendarDayCell) no la tiene.

### Avatar con iniciales (.avatar / .profile .avatar) — NO EXISTE

- **Clase(s) equivalente(s) en el prototipo**: `.avatar`
- **Notas**: NO EXISTE: hay que crearlo. Cuadrado redondeado 32/56px con iniciales Sora. Propuesta: Hoy esta inline en TopNav.jsx (UserMenu), TopHeader.jsx y MiPerfil.jsx (AvatarUpload): extraer components/Avatar.jsx.

### Saludo de Inicio (.greet, .greet-sub) — NO EXISTE

- **Clase(s) equivalente(s) en el prototipo**: `.greet`, `.greet-sub`
- **Notas**: NO EXISTE: hay que crearlo. Titulo de 36px 'Hola, Alumno' + linea de legajo con pill. Propuesta: El token --fs-greeting existe (text-size-greeting) pero solo lo usa AttendanceRiskCard como numero; ver AlumnoInicio.jsx para el saludo real. Verificar antes de crear.

### Opcion en tarjeta (.opt, radio card) — NO EXISTE

- **Clase(s) equivalente(s) en el prototipo**: `.opt`
- **Notas**: NO EXISTE: hay que crearlo. Tarjeta con radio, borde que cambia a --accent y fondo --accent-soft al seleccionar (elegir medio de pago). Propuesta: No hay componente: AlumnoPagarSeleccion arma su propio markup. Crear components/ChoiceCard.jsx sobre RadioGroupItem.

### Pie de tabla 'Mostrando X–Y de N' (.pager) — NO EXISTE

- **Clase(s) equivalente(s) en el prototipo**: `.pager`
- **Notas**: NO EXISTE: hay que crearlo. Pie con conteo y paginacion dentro de la tarjeta. Propuesta: Crear TablePagination o alinear la regla 5 del criterio con Paginador ('Página X de Y').

### EmptyState con tile de icono lucide (.empty .ic) — NO EXISTE

- **Clase(s) equivalente(s) en el prototipo**: `.empty .ic`
- **Notas**: NO EXISTE: hay que crearlo. Tile 48px accent-soft con icono lucide 24px. Propuesta: Extender EmptyState (prop iconTile) o crear EmptyStateTile.

### Notice con borde e icono (.notice.info/.warning/.danger) — NO EXISTE

- **Clase(s) equivalente(s) en el prototipo**: `.notice svg.i`
- **Notas**: NO EXISTE: hay que crearlo. Aviso con borde del tono + icono lucide 18px + titulo + CTA. Propuesta: Extender Notice con props icon y bordered.

### Segmentado con contador en pildora (.seg .cnt) — NO EXISTE

- **Clase(s) equivalente(s) en el prototipo**: `.seg .cnt`
- **Notas**: NO EXISTE: hay que crearlo. Contador como pildora dentro del segmento. Propuesta: Decidir: o el prototipo adopta el contador numerico de KpiFilterChip o se agrega variante.

### Grilla de calendario del prototipo (.cal-grid, .cal-cell, .ev) — NO EXISTE

- **Clase(s) equivalente(s) en el prototipo**: `.cal-grid`, `.cal-cell`, `.ev`, `.cal-head`, `.cal-layout`
- **Notas**: NO EXISTE: hay que crearlo. Mes con celdas de 92px, eventos con borde izquierdo de color. Propuesta: Existe CalendarMonthGrid (features/workspace/components/calendar/CalendarGrid.jsx:20) con otra anatomia; la implementacion debe usarlo y el prototipo documentar las diferencias (no mapeado campo a campo: no verificado).

### Cabecera de perfil (.profile) — NO EXISTE

- **Clase(s) equivalente(s) en el prototipo**: `.profile`
- **Notas**: NO EXISTE: hay que crearlo. Avatar 56 + nombre Sora 20px. Propuesta: Ver features/identity/pages/MiPerfil.jsx; no hay componente reutilizable.

### Panel 'Estados de demo' (.demo) — NO EXISTE

- **Clase(s) equivalente(s) en el prototipo**: `.demo`
- **Notas**: NO EXISTE: hay que crearlo. Solo prototipo; no se implementa. Propuesta: Ignorar en la implementacion.
