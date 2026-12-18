# Anatomía docente/notas-dm07 · móvil 390 · claro

Pantalla: ![](notas-dm07.390.claro.png)  Anatomía: ![](notas-dm07.390.anatomia.png)

Documento 390×844px · 33 grupos de elementos (36 instancias). Elementos con la misma firma de medidas/tokens se agrupan (columna ×n).

| nº | componente real | medidas (ancho×alto, padding, gap, radio) | tipografía | tokens de color/borde | ×n | etiquetas |
|---|---|---|---|---|---|---|
| 1 | RoleShell / main (contenedor de pantalla) (frontend/src/layouts/RoleShell.jsx) `<div class="wrap">` | 390×597.4 · pad 12 |  |  | 1 |  |
| 2 | TopNav (barra superior desktop) (frontend/src/components/TopNav.jsx) `<nav class="topnav">` | 366×56 · pad 0 8 0 8 · gap 6 · radio 12 · borde 1 |  | bg: --surface (card, popover) \| --on-accent; border: --border (border, input) \| --ring-surface; radius: --r-large (large) \| --r-card | 1 | Principal |
| 3 | Button (frontend/src/components/ui/button.jsx) `<button class="icon-btn hamb">` {"variant":"outline (size icon-lg)","size":"icon-lg"} | 40×40 · pad 1 6 1 6 · radio 8 · borde 1 | Manrope 14px/20.3px 400 | bg: --surface (card, popover) \| --on-accent; color: --ink-soft (ink-soft); border: --border (border, input) \| --ring-surface; radius: --r-medium (medium) \| --r-control; fontSize: --fs-14 (text-size-14) \| tailwind-default; ⚠ padding-top 1px sin token; ⚠ padding-bottom 1px sin token | 1 | Abrir menú |
| 4 | Ícono lucide-react (nombre no inferible del prototipo) `<svg class="i">` | 16×16 |  |  | 3 |  |
| 5 | TopNav (barra superior desktop) (frontend/src/components/TopNav.jsx) `<a class="brand">` | 136×54 · pad 0 12 0 0 · gap 12 |  |  | 1 |  |
| 6 | TopNav (barra superior desktop) (frontend/src/components/TopNav.jsx) `<span class="logo">` | 36×36 · radio 8 | Sora 14px/20.3px 700 | bg: --accent (primary, ring) \| --focus-ring; color: --surface (card, popover) \| --on-accent; radius: --r-medium (medium) \| --r-control; fontSize: --fs-14 (text-size-14) \| tailwind-default | 1 | AB |
| 7 | TopNav (barra superior desktop) (frontend/src/components/TopNav.jsx) `<div class="nav-right">` | 160×40 · gap 8 |  |  | 1 |  |
| 8 | ThemeToggle (frontend/src/components/ThemeToggle.jsx) `<button class="theme-toggle">` {"variant":"outline","size":"lg (36px)","role":"switch"} | 56×28 · radio full · borde 1 | Manrope 14px/20.3px 400 | bg: --neutral-bg (muted, neutral-bg) \| --disabled-bg; color: --ink (foreground, card-foreground); border: --border (border, input) \| --ring-surface; radius: rounded-full (full); fontSize: --fs-14 (text-size-14) \| tailwind-default | 1 | Tema oscuro |
| 9 | Contenedor con caja (sin componente real identificado) `<span>` | 22×22 · radio 50 |  | bg: --surface (card, popover) \| --on-accent; ⚠ radius 50px sin token | 1 |  |
| 10 | TopNav (barra superior desktop) (frontend/src/components/TopNav.jsx) `<div class="nav-wrap">` | 40×40 |  |  | 1 |  |
| 11 | Button (frontend/src/components/ui/button.jsx) `<button class="icon-btn">` {"variant":"outline (size icon-lg)","size":"icon-lg"} | 40×40 · pad 1 6 1 6 · radio 8 · borde 1 | Manrope 14px/20.3px 400 | bg: --surface (card, popover) \| --on-accent; color: --accent (primary, ring) \| --focus-ring; border: --border (border, input) \| --ring-surface; radius: --r-medium (medium) \| --r-control; fontSize: --fs-14 (text-size-14) \| tailwind-default; ⚠ padding-top 1px sin token; ⚠ padding-bottom 1px sin token | 1 | Notificaciones |
| 12 | Contenedor con caja (sin componente real identificado) `<i class="dot">` | 8×8 · radio 50 · borde 2 |  | bg: --highlight (highlight); border: --surface (card, popover) \| --on-accent; ⚠ radius 50px sin token | 1 |  |
| 13 | TopNav (barra superior desktop) (frontend/src/components/TopNav.jsx) `<div class="nav-wrap">` | 48×40 |  |  | 1 |  |
| 14 | TopNav (barra superior desktop) (frontend/src/components/TopNav.jsx) `<button class="user-btn">` {"variant":"outline","size":"lg (36px)"} | 48×40 · pad 4 8 4 8 · gap 8 · radio 8 | Manrope 13px/18.9px 600 | color: --ink-soft (ink-soft); radius: --r-medium (medium) \| --r-control; fontSize: --fs-13 (text-size-13) | 1 | Menú de usuario |
| 15 | Avatar con iniciales (.avatar / .profile .avatar) [NO EXISTE] (crear) `<span class="avatar">` | 32×32 · radio 8 | Manrope 13px/18.9px 700 | bg: --accent-soft (accent-soft) \| --row-selected; color: --accent-ink (accent-ink) \| --tone-accent-fg; radius: --r-medium (medium) \| --r-control; fontSize: --fs-13 (text-size-13) | 1 | LG |
| 16 | RoleShell / main (contenedor de pantalla) (frontend/src/layouts/RoleShell.jsx) `<main class="page">` | 366×517.4 · pad 20 0 48 0 |  |  | 1 |  |
| 17 | Breadcrumb / BackLink (frontend/src/components/Breadcrumb.jsx) `<nav class="crumbs">` | 366×43.7 · gap 6 |  |  | 1 | Migas de pan |
| 18 | Texto `<a>` | 93.4×18.8 | Manrope 13px/18.9px 500 | color: --ink-soft (ink-soft); fontSize: --fs-13 (text-size-13) | 1 | Mis comisiones |
| 19 | Ícono lucide-react (nombre no inferible del prototipo) `<svg class="i">` | 14×14 |  |  | 2 |  |
| 20 | Texto `<a>` | 251.1×18.8 | Manrope 13px/18.9px 500 | color: --ink-soft (ink-soft); fontSize: --fs-13 (text-size-13) | 1 | Taller de Producción Cultural · Comisión B |
| 21 | Texto `<span class="cur">` {"current":"page"} | 80.3×18.8 | Manrope 13px/18.9px 600 | color: --ink (foreground, card-foreground); fontSize: --fs-13 (text-size-13) | 1 | Cargar notas |
| 22 | PageContainer + PageTitle (encabezado de pantalla) (frontend/src/components/PageContainer.jsx) `<header class="ph">` | 366×53.1 · gap 16 |  |  | 1 |  |
| 23 | PageContainer + PageTitle (encabezado de pantalla) (frontend/src/components/PageContainer.jsx) `<h1>` | 366×28.8 · gap 8 | Sora 24px/28.8px 700 | color: --ink (foreground, card-foreground); fontSize: --fs-page-title (text-size-page-title) \| tailwind-default | 1 | Cargar notas |
| 24 | PageContainer + PageTitle (encabezado de pantalla) (frontend/src/components/PageContainer.jsx) `<div class="desc">` | 366×20.3 | Manrope 14px/20.3px 400 | color: --ink-soft (ink-soft); fontSize: --fs-14 (text-size-14) \| tailwind-default | 1 | DM07 · Taller de Producción Cultural · Comisión B |
| 25 | Card (frontend/src/components/Card.jsx) `<div class="card">` | 366×251.8 · radio 12 · borde 1 |  | bg: --surface (card, popover) \| --on-accent; border: --border (border, input) \| --ring-surface; radius: --r-large (large) \| --r-card | 1 |  |
| 26 | EmptyState (frontend/src/components/EmptyState.jsx) `<div class="empty">` | 364×249.8 · pad 32 24 32 24 · gap 6 |  |  | 1 |  |
| 27 | EmptyState con tile de icono lucide (.empty .ic) [NO EXISTE] (crear) `<div class="ic">` | 48×48 · radio 12 |  | bg: --warning-bg (warning-bg) \| --tone-warning-bg; radius: --r-large (large) \| --r-card | 1 |  |
| 28 | Ícono lucide-react (nombre no inferible del prototipo) `<svg class="i">` | 24×24 |  |  | 1 |  |
| 29 | Texto `<div class="et">` | 251×23.2 | Sora 16px/23.2px 600 | color: --ink (foreground, card-foreground); fontSize: --fs-16 (text-size-16) \| tailwind-default | 1 | Las notas las gestiona el titular |
| 30 | Texto `<div class="eb">` | 316×40.6 | Manrope 14px/20.3px 400 | color: --ink-soft (ink-soft); fontSize: --fs-14 (text-size-14) \| tailwind-default | 1 | Sos suplente en esta comisión. Solo Prof. Martín Salas puede cargar y enviar las |
| 31 | Button (frontend/src/components/ui/button.jsx) `<a class="btn">` {"variant":"outline","size":"lg (36px)","asChild":true} | 150.7×36 · pad 0 14 0 14 · gap 8 · radio 8 · borde 1 | Manrope 13px/18.9px 600 | bg: --surface (card, popover) \| --on-accent; color: --ink (foreground, card-foreground); border: --border (border, input) \| --ring-surface; radius: --r-medium (medium) \| --r-control; fontSize: --fs-13 (text-size-13) | 1 | Volver a la comisión |
| 32 | Panel 'Estados de demo' (.demo) [NO EXISTE] (crear) `<details class="demo">` | 366×40.8 · pad 10 14 10 14 · radio 12 · borde 1 |  | border: --border (border, input) \| --ring-surface; radius: --r-large (large) \| --r-card | 1 |  |
| 33 | Texto `<summary>` | 336×18.8 | Manrope 13px/18.9px 700 | color: --ink-soft (ink-soft); fontSize: --fs-13 (text-size-13) | 1 | Estados de demo (solo prototipo) |
