# Anatomía alumno/registro-menor · escritorio 1280 · claro

Pantalla: ![](registro-menor.1280.claro.png)  Anatomía: ![](registro-menor.1280.anatomia.png)

Documento 1280×1473px · 25 grupos de elementos (41 instancias). Elementos con la misma firma de medidas/tokens se agrupan (columna ×n).

| nº | componente real | medidas (ancho×alto, padding, gap, radio) | tipografía | tokens de color/borde | ×n | etiquetas |
|---|---|---|---|---|---|---|
| 1 | RoleShell / main (contenedor de pantalla) (frontend/src/layouts/RoleShell.jsx) `<div class="wrap">` | 1248×1473.3 · pad 16 |  |  | 1 |  |
| 2 | Contenedor de layout (flex/grid) `<main class="auth-page">` | 1216×1368.5 · pad 32 16 32 16 |  |  | 1 |  |
| 3 | Card (frontend/src/components/Card.jsx) `<div class="card auth">` | 480×1304.5 · pad 32 · gap 14 · radio 12 · borde 1 |  | bg: --surface (card, popover) \| --on-accent; border: --border (border, input) \| --ring-surface; radius: --r-large (large) \| --r-card | 1 |  |
| 4 | Texto `<h1>` | 414×40.6 | Sora 28px/40.6px 700 | color: --ink (foreground, card-foreground); fontSize: --fs-page-title (text-size-page-title) | 1 | Creá tu cuenta |
| 5 | Texto `<p class="lead">` | 414×18.8 | Manrope 13px/18.9px 400 | color: --ink-soft (ink-soft); fontSize: --fs-13 (text-size-13) | 1 | Registrate para solicitar una carrera o anotarte a un curso |
| 6 | Texto `<label>` | 414×63.4 · gap 6 | Manrope 12px/17.4px 700 | color: --ink-soft (ink-soft); fontSize: --fs-12 (text-size-12) \| tailwind-default | 6 | Nombre / Apellido / Email / Contraseña |
| 7 | Input (frontend/src/components/ui/input.jsx) `<input>` | 414×40 · pad 0 12 0 12 · radio 8 · borde 1 | Manrope 12px/17.4px 700 | color: --ink (foreground, card-foreground); border: --border (border, input) \| --ring-surface; radius: --r-medium (medium) \| --r-control; fontSize: --fs-12 (text-size-12) \| tailwind-default | 6 | Alumno / Demo / alumno@mail.com / Demo1234 |
| 8 | Texto `<p class="hint">` | 414×17.4 | Manrope 12px/17.4px 400 | color: --ink-soft (ink-soft); fontSize: --fs-12 (text-size-12) \| tailwind-default | 3 | Este email va a ser tu usuario para ingresar. / Mínimo 8 caracteres, con una mayúscula y un número. / Marcá la casilla de aceptación para crear la cuenta. |
| 9 | Contenedor con caja (sin componente real identificado) `<fieldset>` | 414×304.8 · pad 12 · gap 12 · radio 8 · borde 1 |  | border: --border (border, input) \| --ring-surface; radius: --r-medium (medium) \| --r-control | 1 |  |
| 10 | Texto `<legend>` | 299.6×18.8 · pad 0 6 0 6 | Manrope 13px/18.9px 700 | color: --ink (foreground, card-foreground); fontSize: --fs-13 (text-size-13) | 1 | Responsable (obligatorio para menores de 18) |
| 11 | Texto `<label>` | 388×63.4 · gap 6 | Manrope 12px/17.4px 700 | color: --ink-soft (ink-soft); fontSize: --fs-12 (text-size-12) \| tailwind-default | 3 | Nombre del responsable / Correo del responsable / Vínculo con el responsable |
| 12 | Input (frontend/src/components/ui/input.jsx) `<input>` | 388×40 · pad 0 12 0 12 · radio 8 · borde 1 | Manrope 12px/17.4px 700 | color: --ink (foreground, card-foreground); border: --border (border, input) \| --ring-surface; radius: --r-medium (medium) \| --r-control; fontSize: --fs-12 (text-size-12) \| tailwind-default | 3 | Responsable Demo / responsable@mail.com / Madre |
| 13 | Texto `<p class="hint">` | 388×34.8 | Manrope 12px/17.4px 400 | color: --ink-soft (ink-soft); fontSize: --fs-12 (text-size-12) \| tailwind-default | 1 | La aceptación de los documentos la confirma tu responsable desde el correo que l |
| 14 | Contenedor con caja (sin componente real identificado) `<div class="box">` | 414×111.5 · pad 12 · radio 8 · borde 1 |  | border: --border (border, input) \| --ring-surface; radius: --r-medium (medium) \| --r-control | 1 |  |
| 15 | Contenedor de layout (flex/grid) `<label class="check">` | 388×85.5 · gap 10 |  |  | 1 |  |
| 16 | Checkbox / RadioGroup (frontend/src/components/ui/checkbox.jsx) `<input>` | 13×13 | Arial 13.3333px/normal 400 | ⚠ color rgba(0, 0, 0, 1) sin token; ⚠ fontSize 13.3333px sin token; ⚠ height 13px sin token | 1 | on |
| 17 | Texto `<span>` | 388×56.5 | Manrope 13px/18.9px 600 | color: --ink-soft (ink-soft); fontSize: --fs-13 (text-size-13) | 1 | Acepto recibir avisos institucionales (novedades, fechas y calendario), los y la |
| 18 | Texto `<u>` | 145.2×18 | Manrope 13px/18.9px 600 | color: --ink-soft (ink-soft); fontSize: --fs-13 (text-size-13) | 1 | Términos y condiciones |
| 19 | Texto `<u>` | 333.5×36.8 | Manrope 13px/18.9px 600 | color: --ink-soft (ink-soft); fontSize: --fs-13 (text-size-13) | 1 | Política de privacidad |
| 20 | Button (frontend/src/components/ui/button.jsx) `<a class="btn primary off">` {"variant":"primary","size":"lg (36px)","asChild":true} | 414×44 · pad 0 14 0 14 · gap 8 · radio 8 · borde 1 | Manrope 13px/18.9px 700 | bg: --accent (primary, ring) \| --focus-ring; color: --surface (card, popover) \| --on-accent; border: --btn-primary-border; radius: --r-medium (medium) \| --r-control; fontSize: --fs-13 (text-size-13) | 1 | Crear cuenta |
| 21 | Texto `<p class="or">` | 414×34.8 | Manrope 12px/17.4px 400 | color: --ink-soft (ink-soft); fontSize: --fs-12 (text-size-12) \| tailwind-default | 1 | Al crear tu cuenta entrás directo. Te enviamos un enlace para verificar tu email |
| 22 | Texto `<div class="foot-link">` | 414×17.4 | Manrope 12px/17.4px 400 | color: --ink-soft (ink-soft); fontSize: --fs-12 (text-size-12) \| tailwind-default | 1 | ¿Ya tenés cuenta? |
| 23 | Texto `<a>` | 41.2×17 | Manrope 12px/17.4px 400 | color: --accent (primary, ring) \| --focus-ring; fontSize: --fs-12 (text-size-12) \| tailwind-default | 1 | Ingresá |
| 24 | Panel 'Estados de demo' (.demo) [NO EXISTE] (crear) `<details class="demo">` | 1216×40.8 · pad 10 14 10 14 · radio 12 · borde 1 |  | border: --border (border, input) \| --ring-surface; radius: --r-large (large) \| --r-card | 1 |  |
| 25 | Texto `<summary>` | 1186×18.8 | Manrope 13px/18.9px 700 | color: --ink-soft (ink-soft); fontSize: --fs-13 (text-size-13) | 1 | Estados de demo (solo prototipo) |
