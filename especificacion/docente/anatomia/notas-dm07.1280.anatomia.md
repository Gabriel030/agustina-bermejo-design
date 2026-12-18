# Anatomía docente/notas-dm07 · escritorio 1280 · claro

Pantalla: ![](notas-dm07.1280.claro.png)  Anatomía: ![](notas-dm07.1280.anatomia.png)

Documento 1280×800px · 41 grupos de elementos (43 instancias). Elementos con la misma firma de medidas/tokens se agrupan (columna ×n).

| nº | componente real | medidas (ancho×alto, padding, gap, radio) | tipografía | tokens de color/borde | ×n | etiquetas |
|---|---|---|---|---|---|---|
| 1 | RoleShell / main (contenedor de pantalla) (frontend/src/layouts/RoleShell.jsx) `<div class="wrap">` | 1248×585.4 · pad 16 |  |  | 1 |  |
| 2 | TopNav (barra superior desktop) (frontend/src/components/TopNav.jsx) `<nav class="topnav">` | 1216×56 · pad 0 12 0 12 · gap 8 · radio 12 · borde 1 |  | bg: --surface (card, popover) \| --on-accent; border: --border (border, input) \| --ring-surface; radius: --r-large (large) \| --r-card | 1 | Principal |
| 3 | TopNav (barra superior desktop) (frontend/src/components/TopNav.jsx) `<a class="brand">` | 207.8×54 · pad 0 12 0 0 · gap 12 |  |  | 1 |  |
| 4 | TopNav (barra superior desktop) (frontend/src/components/TopNav.jsx) `<span class="logo">` | 36×36 · radio 8 | Sora 14px/20.3px 700 | bg: --accent (primary, ring) \| --focus-ring; color: --surface (card, popover) \| --on-accent; radius: --r-medium (medium) \| --r-control; fontSize: --fs-14 (text-size-14) \| tailwind-default | 1 | AB |
| 5 | Texto `<span class="bt">` | 147.8×23.2 | Sora 16px/23.2px 700 | color: --ink (foreground, card-foreground); fontSize: --fs-16 (text-size-16) \| tailwind-default | 1 | Agustina Bermejo |
| 6 | TopNav (barra superior desktop) (frontend/src/components/TopNav.jsx) `<div class="tabs-nav">` | 682.6×54 · gap 4 |  |  | 1 |  |
| 7 | TopNav (barra superior desktop) (frontend/src/components/TopNav.jsx) `<a class="nav-item">` | 57.4×54 · pad 0 12 0 12 · gap 4 | Manrope 13px/18.9px 600 | color: --ink-soft (ink-soft); fontSize: --fs-13 (text-size-13) | 1 | Inicio |
| 8 | TopNav (barra superior desktop) (frontend/src/components/TopNav.jsx) `<a class="nav-item active">` {"stateClasses":["active"],"current":"page"} | 119×54 · pad 0 12 0 12 · gap 4 | Manrope 13px/18.9px 600 | color: --accent (primary, ring) \| --focus-ring; fontSize: --fs-13 (text-size-13) | 1 | Mis comisiones |
| 9 | TopNav (barra superior desktop) (frontend/src/components/TopNav.jsx) `<a class="nav-item">` | 128.7×54 · pad 0 12 0 12 · gap 4 | Manrope 13px/18.9px 600 | color: --ink-soft (ink-soft); fontSize: --fs-13 (text-size-13) | 1 | Tomar asistencia |
| 10 | TopNav (barra superior desktop) (frontend/src/components/TopNav.jsx) `<a class="nav-item">` | 133.7×54 · pad 0 12 0 12 · gap 4 | Manrope 13px/18.9px 600 | color: --ink-soft (ink-soft); fontSize: --fs-13 (text-size-13) | 1 | Mesas de examen |
| 11 | TopNav (barra superior desktop) (frontend/src/components/TopNav.jsx) `<a class="nav-item">` | 91.5×54 · pad 0 12 0 12 · gap 4 | Manrope 13px/18.9px 600 | color: --ink-soft (ink-soft); fontSize: --fs-13 (text-size-13) | 1 | Calendario |
| 12 | TopNav (barra superior desktop) (frontend/src/components/TopNav.jsx) `<div class="nav-right">` | 283.5×54 · gap 8 |  |  | 1 |  |
| 13 | ThemeToggle (frontend/src/components/ThemeToggle.jsx) `<button class="theme-toggle">` {"variant":"outline","size":"lg (36px)","role":"switch"} | 56×28 · radio full · borde 1 | Manrope 14px/20.3px 400 | bg: --neutral-bg (muted, neutral-bg) \| --disabled-bg; color: --ink (foreground, card-foreground); border: --border (border, input) \| --ring-surface; radius: rounded-full (full); fontSize: --fs-14 (text-size-14) \| tailwind-default | 1 | Tema oscuro |
| 14 | Contenedor con caja (sin componente real identificado) `<span>` | 22×22 · radio 50 |  | bg: --surface (card, popover) \| --on-accent; ⚠ radius 50px sin token | 1 |  |
| 15 | Ícono lucide-react (nombre no inferible del prototipo) `<svg class="i">` | 16×16 |  |  | 2 |  |
| 16 | TopNav (barra superior desktop) (frontend/src/components/TopNav.jsx) `<div class="nav-wrap">` | 40×40 |  |  | 1 |  |
| 17 | Button (frontend/src/components/ui/button.jsx) `<button class="icon-btn">` {"variant":"outline (size icon-lg)","size":"icon-lg"} | 40×40 · pad 1 6 1 6 · radio 8 · borde 1 | Manrope 14px/20.3px 400 | bg: --surface (card, popover) \| --on-accent; color: --accent (primary, ring) \| --focus-ring; border: --border (border, input) \| --ring-surface; radius: --r-medium (medium) \| --r-control; fontSize: --fs-14 (text-size-14) \| tailwind-default; ⚠ padding-top 1px sin token; ⚠ padding-bottom 1px sin token | 1 | Notificaciones |
| 18 | Contenedor con caja (sin componente real identificado) `<i class="dot">` | 8×8 · radio 50 · borde 2 |  | bg: --highlight (highlight); border: --surface (card, popover) \| --on-accent; ⚠ radius 50px sin token | 1 |  |
| 19 | TopNav (barra superior desktop) (frontend/src/components/TopNav.jsx) `<div class="nav-wrap">` | 171.5×40 |  |  | 1 |  |
| 20 | TopNav (barra superior desktop) (frontend/src/components/TopNav.jsx) `<button class="user-btn">` {"variant":"outline","size":"lg (36px)"} | 171.5×40 · pad 4 8 4 8 · gap 8 · radio 8 | Manrope 13px/18.9px 600 | color: --ink-soft (ink-soft); radius: --r-medium (medium) \| --r-control; fontSize: --fs-13 (text-size-13) | 1 | Menú de usuario |
| 21 | Avatar con iniciales (.avatar / .profile .avatar) [NO EXISTE] (crear) `<span class="avatar">` | 32×32 · radio 8 | Manrope 13px/18.9px 700 | bg: --accent-soft (accent-soft) \| --row-selected; color: --accent-ink (accent-ink) \| --tone-accent-fg; radius: --r-medium (medium) \| --r-control; fontSize: --fs-13 (text-size-13) | 1 | LG |
| 22 | Texto `<span class="un">` | 91.5×18.8 | Manrope 13px/18.9px 600 | color: --ink-soft (ink-soft); fontSize: --fs-13 (text-size-13) | 1 | Laura Giménez |
| 23 | Ícono lucide-react (nombre no inferible del prototipo) `<svg class="i">` | 16×16 |  |  | 1 |  |
| 24 | RoleShell / main (contenedor de pantalla) (frontend/src/layouts/RoleShell.jsx) `<main class="page">` | 1216×497.4 · pad 20 0 48 0 |  |  | 1 |  |
| 25 | Breadcrumb / BackLink (frontend/src/components/Breadcrumb.jsx) `<nav class="crumbs">` | 1216×18.8 · gap 6 |  |  | 1 | Migas de pan |
| 26 | Texto `<a>` | 93.4×18.8 | Manrope 13px/18.9px 500 | color: --ink-soft (ink-soft); fontSize: --fs-13 (text-size-13) | 1 | Mis comisiones |
| 27 | Ícono lucide-react (nombre no inferible del prototipo) `<svg class="i">` | 14×14 |  |  | 2 |  |
| 28 | Texto `<a>` | 251.1×18.8 | Manrope 13px/18.9px 500 | color: --ink-soft (ink-soft); fontSize: --fs-13 (text-size-13) | 1 | Taller de Producción Cultural · Comisión B |
| 29 | Texto `<span class="cur">` {"current":"page"} | 80.3×18.8 | Manrope 13px/18.9px 600 | color: --ink (foreground, card-foreground); fontSize: --fs-13 (text-size-13) | 1 | Cargar notas |
| 30 | PageContainer + PageTitle (encabezado de pantalla) (frontend/src/components/PageContainer.jsx) `<header class="ph">` | 1216×57.9 · gap 16 |  |  | 1 |  |
| 31 | PageContainer + PageTitle (encabezado de pantalla) (frontend/src/components/PageContainer.jsx) `<h1>` | 1216×33.6 · gap 8 | Sora 28px/33.6px 700 | color: --ink (foreground, card-foreground); fontSize: --fs-page-title (text-size-page-title) | 1 | Cargar notas |
| 32 | PageContainer + PageTitle (encabezado de pantalla) (frontend/src/components/PageContainer.jsx) `<div class="desc">` | 1216×20.3 | Manrope 14px/20.3px 400 | color: --ink-soft (ink-soft); fontSize: --fs-14 (text-size-14) \| tailwind-default | 1 | DM07 · Taller de Producción Cultural · Comisión B |
| 33 | Card (frontend/src/components/Card.jsx) `<div class="card">` | 1216×251.8 · radio 12 · borde 1 |  | bg: --surface (card, popover) \| --on-accent; border: --border (border, input) \| --ring-surface; radius: --r-large (large) \| --r-card | 1 |  |
| 34 | EmptyState (frontend/src/components/EmptyState.jsx) `<div class="empty">` | 1214×249.8 · pad 32 24 32 24 · gap 6 |  |  | 1 |  |
| 35 | EmptyState con tile de icono lucide (.empty .ic) [NO EXISTE] (crear) `<div class="ic">` | 48×48 · radio 12 |  | bg: --warning-bg (warning-bg) \| --tone-warning-bg; radius: --r-large (large) \| --r-card | 1 |  |
| 36 | Ícono lucide-react (nombre no inferible del prototipo) `<svg class="i">` | 24×24 |  |  | 1 |  |
| 37 | Texto `<div class="et">` | 251×23.2 | Sora 16px/23.2px 600 | color: --ink (foreground, card-foreground); fontSize: --fs-16 (text-size-16) \| tailwind-default | 1 | Las notas las gestiona el titular |
| 38 | Texto `<div class="eb">` | 380×40.6 | Manrope 14px/20.3px 400 | color: --ink-soft (ink-soft); fontSize: --fs-14 (text-size-14) \| tailwind-default | 1 | Sos suplente en esta comisión. Solo Prof. Martín Salas puede cargar y enviar las |
| 39 | Button (frontend/src/components/ui/button.jsx) `<a class="btn">` {"variant":"outline","size":"lg (36px)","asChild":true} | 150.7×36 · pad 0 14 0 14 · gap 8 · radio 8 · borde 1 | Manrope 13px/18.9px 600 | bg: --surface (card, popover) \| --on-accent; color: --ink (foreground, card-foreground); border: --border (border, input) \| --ring-surface; radius: --r-medium (medium) \| --r-control; fontSize: --fs-13 (text-size-13) | 1 | Volver a la comisión |
| 40 | Panel 'Estados de demo' (.demo) [NO EXISTE] (crear) `<details class="demo">` | 1216×40.8 · pad 10 14 10 14 · radio 12 · borde 1 |  | border: --border (border, input) \| --ring-surface; radius: --r-large (large) \| --r-card | 1 |  |
| 41 | Texto `<summary>` | 1186×18.8 | Manrope 13px/18.9px 700 | color: --ink-soft (ink-soft); fontSize: --fs-13 (text-size-13) | 1 | Estados de demo (solo prototipo) |
