# Botones y acciones

Fuente: `origin/develop` @ 898067a60. Conteo con `audit-ui/tools/buttons.py` (recorre `src/**/*.jsx` sin tests y lee cada etiqueta `<Button ...>` completa, respetando llaves). Cifras distintas a las del pedido (905 / 15) porque aquí se cuenta cada etiqueta de apertura multilínea y cada `<button` en línea.

## 1. Cifras

| Medida | Resultado | Comando / fuente |
|---|---|---|
| `<Button` (sin tests) | **1091 etiquetas en 413 archivos** | `buttons.py`; `grep -rl '<Button\b'` |
| `<button` crudo (sin tests) | **24 etiquetas en 17 archivos** | `grep -rn '<button\b' src --include=*.jsx --exclude=*.test.*` |
| `variant` dinámico (expresión, no literal) | 32 | `buttons.py` |
| Con `loading` | 117 etiquetas (`grep 'loading={'`: 133 líneas) | prop de `Button` (`ui/button.jsx:~60`, muestra `Loader2`) |
| Con `asChild` | 102 etiquetas (`grep asChild`: 183 líneas, incluye diálogos) | casi siempre `<Link>`; `buttonVariants` solo en 1 archivo |
| Con color pisado por `className` (`bg-`/`text-danger|primary|success|warning`) | 12 | grep |
| `variant="outline"/"ghost"` + `text-danger` a mano (en vez de `ghost-destructive`/`destructive`) | 6 | `features/evaluation/components/GradeEntryCell.jsx:71`, `TabMesasDeExamen.jsx:275`, `pages/PreceptorMesaExamen.jsx:256` y otros |

## 2. Variantes y tamaños usados

`components/ui/button.jsx` define **12 variantes** (`default, outline, secondary, ghost, destructive, link, text, subtle, ghost-destructive, row, row-card, primary`) y **10 tamaños** (`default, xs, sm, lg, inline, row, icon, icon-xs, icon-sm, icon-lg`).

| variant | usos | | size | usos |
|---|---|---|---|---|
| `outline` | 508 | | (default) | 708 |
| `primary` | 241 | | `sm` | 208 |
| `ghost` | 142 | | `inline` | 68 |
| (default, `variant` omitido) | 71 | | `icon` | 34 |
| `link` | 30 | | `row` | 27 |
| `destructive` | 28 | | `lg` | 16 |
| `text` | 21 | | `icon-sm` | 9 |
| `subtle` | 20 | | `xs` | 9 |
| `row` | 12 | | `icon-xs` | 8 |
| `row-card` | 10 | | `icon-lg` | 4 |
| `ghost-destructive` | 6 | | | |
| `secondary` | 2 | | | |

Combinaciones más frecuentes: `outline/default` 360, `primary/default` 204, `outline/sm` 133, `default/default` 65, `ghost/default` 37, `ghost/sm` 34, `primary/sm` 30, `ghost/icon` 27, `destructive/default` 25, `link/inline` 20, `ghost/inline` 20, `text/inline` 15, `subtle/inline` 13, `row/row` 12, `row-card/row` 10, `primary/lg` 7.

Inconsistencias:
- **Dos «primarios»**: la convención vigente es `variant="primary"` (`docs/context/frontend.md:33`), pero 71 botones usan el `default` implícito (relleno `bg-primary` con `hover:bg-primary/80`, distinto al flat `--btn-primary-bg` de `primary`; `ui/button.jsx:13-14` y `:33`).
- **Tres botones «de texto»**: `link` (30), `text` (21) y `subtle` (20) más `ghost/inline` (20) cubren «acción discreta en línea».
- **Destructivo**: `destructive` (28 en 30 archivos) es un tinte (`bg-danger/10 text-danger`, `ui/button.jsx:21`), no sólido; `ghost-destructive` (6) y `text-danger` pisado a mano (6) hacen lo mismo con otra apariencia.
- **Tamaño**: `sm` (208) vs default (708): sin criterio escrito de cuándo; en tablas y barras conviven ambos.
- `variant="row"/"row-card"` + `size="row"` son un patrón de «fila clickeable» (22 usos) que ya no es un botón estándar.

## 3. Los 24 `<button>` crudos (17 archivos)

| Archivo:línea | Qué es | ¿Debería ser `Button`/componente? |
|---|---|---|
| `components/ui/password-input.jsx:26` | ojo mostrar/ocultar contraseña (`aria-pressed`) | `Button variant="ghost" size="icon-xs"` |
| `components/ui/toaster.jsx:75`, `:87` | cerrar toast y acción del toast | ídem |
| `components/table/DataTable.jsx:118` | orden por encabezado | primitivo de encabezado ordenable |
| `components/table/ColumnFilter.jsx:46` | disparador del filtro Excel | `Button variant="ghost" size="icon-xs"` |
| `components/charts/InfoTip.jsx:9` | tooltip de información | idem |
| `components/ThemeToggle.jsx:9` | switch claro/oscuro (`aria-pressed`) | componente de selección |
| `components/ChoiceChip.jsx:42` | chip de selección (`aria-pressed`) | legítimo (es el primitivo del patrón) |
| `components/KpiFilterChip.jsx:37`, `:51` | tarjeta KPI clickeable (`aria-pressed`) | legítimo (primitivo del patrón) |
| `components/Stepper.jsx:50` | paso clickeable del wizard | legítimo |
| `components/RoleSwitcher.jsx:54`, `:75` | disparadores del cambiador de rol | `Button` |
| `components/MobileMenu.jsx:97`, `:119`, `:152` | hamburguesa, cerrar menú, entrar a nivel de roles | `Button` |
| `components/Sidebar.jsx:78` | ítem del sidebar | `Button` |
| `features/notifications/components/NotificationBell.jsx:122` | ítem de notificación | `Button variant="row"` |
| `features/attendance/components/SeccionAsistencia.jsx:190` | botón de la sección de asistencia | revisar |
| `features/billing/components/MonthPicker.jsx:65`, `:84`, `:259` | celdas de mes/año del selector (`aria-pressed`) | primitivo de grilla; candidato a `ChoiceChip` |
| `features/billing/components/InvoiceCoverageList.jsx:34` | opción seleccionable (`aria-pressed`) | `ChoiceChip`/`row-card` |
| `features/billing/credit-notes/ReasonCards.jsx:21` | tarjeta de motivo (`role="radio"`) | `RadioGroup` con tarjeta |

Casi todos son «botón-chip seleccionable» (`aria-pressed` en 7 de 24) o disparadores icónicos; hay 4 variantes de chip diferentes (`ChoiceChip`, `KpiFilterChip`, `MonthPicker`, `InvoiceCoverageList`) que resuelven lo mismo.

## 4. Acción primaria y destructiva

**Primaria**
- Cabecera de página: `PageContainer` con prop `action` en solo **8** usos (`<PageContainer ... action=`), de 137 archivos que lo importan (104 con `title=`). El resto pone el botón primario como hijo, en un `div` propio o en `StickyActionBar` (27 archivos). No hay una posición única del botón primario de la pantalla.
- Formularios/wizards: barra pegada abajo con `StickyActionBar` (27 archivos) vs botones al pie del `Card` en el resto.
- Etiquetas: sin vocabulario único (varias formas de «Guardar», «Guardar cambios», «Confirmar…» en 8 sitios, «Cancelar» en 21 literales, «Volver» en 7).

**Destructiva y confirmaciones**
- `ConfirmActionDialog` (`components/ConfirmActionDialog.jsx`, **default export**, props en inglés: `open`, `onOpenChange`, `pending`, `confirmVariant='destructive'`) sobre `AlertDialog`: 37 archivos.
- `ModalMotivo` (`components/ModalMotivo.jsx`, **export nombrado**, props en español: `onClose`, `onConfirmar`, `confirmando`, `titulo`, `confirmarVariant='primary'`) sobre `Dialog` (no `AlertDialog`): 24 archivos; `ModalAprobacion` (`components/director/ModalAprobacion.jsx:8`): 3.
- Diálogos propios con función local `confirm()`: 8 archivos (p. ej. `features/graduation/certificates/components/RevokeReissueDialogs.jsx:34`, `features/institution/pages/DirectorInstitutionSettings.jsx:211`, `features/evaluation/components/GradeCorrectionSteps.jsx:39`, `features/academic-structure/components/ReassignPreceptorCoverageDialog.jsx:92`, `features/platform/components/FeatureChangeDialog.jsx:85`, `features/enrollment/pages/InscribirAlumno.jsx:291`, `features/institution/whatsapp/WhatsAppApiSettingDialog.jsx:76`, `features/graduation/certificates/pages/StaffRegularCertificates.jsx:345`). `ChangesTable` (19 archivos) es el componente del paso «Hoy / Nuevo / Diferencia».
- `window.confirm` nativo: **2** (`features/announcements/pages/DocenteComisionDetalle.jsx:84`, `features/evaluation/hooks/useUnsavedChangesGuard.js:15`), inconsistente con el resto.
- Componentes `ui/alert-dialog` se importan directo solo en 1 archivo (ConfirmActionDialog); `ui/dialog` en 65 archivos; `ui/sheet` en 27.

## 5. Iconos

`data-icon=` (el atributo que el CSS de `Button` usa para ajustar padding) aparece en **1** archivo (`grep -rn 'data-icon='`), y `ui/button.jsx` tiene reglas `has-data-[icon=inline-start]` en cada tamaño: el contrato de iconos dentro de `Button` casi no se usa; los iconos de lucide se ponen como hijos sin ese atributo. Tamaños icónicos: `icon` 34, `icon-sm` 9, `icon-xs` 8, `icon-lg` 4; todos los icon-only necesitan `aria-label` (no auditado uno por uno).

## 6. Estados de carga

- Prop `loading` de `Button` (muestra `Loader2`): 117 etiquetas; es el mecanismo canónico.
- Patrón paralelo: `disabled={isPending|pending|isSaving...}`: **176** líneas (`grep -rnE`), a menudo con el texto cambiado por «Guardando…/Enviando…» (58 coincidencias de gerundio en JSX). Resultado: dos convenciones (spinner vs texto) y botones deshabilitados sin spinner.
- `DataTable`, `ModalMotivo` (`confirmando`) y `ConfirmActionDialog` (`pending`) nombran distinto el mismo estado (`isLoading`, `confirmando`, `pending`).
