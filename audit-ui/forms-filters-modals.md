# Formularios, filtros, diálogos y cabeceras de página

Fuente: `origin/develop` @ 898067a60, `frontend/src`. Todos los conteos son `grep -rl/-rn ... --include=*.jsx --exclude=*.test.*` salvo que se aclare. «Páginas» = los 139 archivos distintos del `inventory.md`.

## 1. Cabecera de página

| Pieza | Dónde | Uso real |
|---|---|---|
| `PageContainer` (`components/PageContainer.jsx:7-37`): `back`, `title`, `titleHelp`, `description`, `action`, ancho máx. 1248 px | 137 archivos lo importan; **121 de 139 páginas** | `title=` en 104 usos; **`action=` solo en 8** (`grep '<PageContainer[^>]*action='`): el botón primario de la pantalla no tiene lugar fijo |
| Páginas sin `PageContainer` | 18: `Login`, `Registrarse`, `ForgotPassword`, `ActivateAccount`, `VerificacionEmail`, `ReviewEmailChangePage`, `BajaComunicaciones`, `NoAutorizado`, `ConfirmarResponsable`, `LegalDocumentPage`, `VerifyCertificate` (públicas, usan `AuthCardTitle`, 8 páginas), `DetalleCarrera`, `DetalleCurso`, `InscripcionCarrera`, `InscripcionCurso` (enrollment, `CatalogDetailLayout`), `StaffHome`, `RequiresConnection` (wrapper), `LegacyWaitlistDetailRedirect` (redirect) | tienen su propia cabecera |
| `PageTitle` (`components/PageTitle.jsx`) | 10 archivos | los demás `<h1>` salen de `PageContainer`; quedan **15 `<h1` escritos a mano** en 15 archivos (deuda declarada en `guardDebt`) |
| Migas | `trail` en cada ruta (`routes.jsx`) y `layouts/RoleShell.jsx` + `hooks/useBreadcrumb.jsx` las dibujan; además `Breadcrumb` se importa directo en 8 páginas (`features/enrollment/pages/ListaDeEsperaDetalle.jsx`, `Catalogo.jsx`, `ListasDeEspera.jsx`, `features/workspace/pages/StaffSectionRoster.jsx`, `features/announcements/pages/StaffSectionAnnouncements.jsx`, `StaffAnnouncementReaders.jsx`, `features/evaluation/pages/DirectorSectionGrades.jsx`, `features/billing/pages/AdministrativoCargarComprobante.jsx`) | dos mecanismos (shell + local): posible duplicado de migas en esas 8 pantallas (no verificado visualmente) |
| `BackLink` | 4 archivos; `PageContainer` acepta `back` | convive con las migas |
| Subtítulos de sección | **152 `<h2` crudos** (`grep -rn '<h2'`) | sin componente de sección/`CardHeader` único |
| Pestañas | `ui/tabs` en 47 archivos (`TabsList variant="line"`) | + `TabCount` (13 páginas) para el contador |

## 2. Filtros y buscadores

| Patrón | Archivos | Observación |
|---|---|---|
| `Buscador` (`components/Buscador.jsx`) | 15 archivos (8 páginas) | `grep -rn 'type="search"\|placeholder="Buscar'` da **45** apariciones: hay búsquedas con `Input` directo además de `Buscador` |
| `KpiFilterChip` / `KpiSegmentedGroup` | 13 archivos (6 páginas cada uno) | tarjeta KPI clicable = filtro de estado |
| `ChoiceChip` | 17 archivos (7 páginas) | chips de selección (Actuales/Anteriores, días, turnos) |
| `ui/select` (Radix) | 31 archivos | |
| `ui/native-select` | 41 archivos | **dos selects** conviven; un `<select>` crudo en 1 archivo |
| `ColumnFilter` (Excel en encabezado) | `components/table/ColumnFilter.jsx` + `AnioColumnFilter`/`EstadoColumnFilter` en `features/evaluation` | 23 archivos con `DataTable` usan `meta.filterable`; evaluation mantiene sus filtros propios |
| `ui/toggle-group`, `ui/toggle` | 4 y 3 archivos | |
| Fechas | `type="date"` **43** usos en 28 archivos; `MonthPicker` propio en `features/billing/components/MonthPicker.jsx` | sin `DatePicker` compartido |

No existe una «barra de filtros» compartida: cada pantalla compone `Buscador` + `Select`/`NativeSelect` + chips con su propio `div flex flex-wrap gap-*`.

## 3. Campos de formulario

| Medida | Resultado |
|---|---|
| `ui/input` | 108 archivos; `ui/label` 65 archivos (`<Label` 137 usos) |
| `<label` HTML crudo | **146 usos en 67 archivos** (conviven con `<Label`) |
| `<input` crudo fuera de `ui/` | 13 archivos |
| `ui/textarea` | 45 archivos; `<textarea` crudo fuera de `ui/`: 0 |
| React Hook Form + Zod | `useForm(` en solo **7** archivos y `zodResolver` en 7 (patrón de `NuevoAlumno.jsx`); el resto usa `useState` por campo |
| `components/ui/form*` | no existe (0): no hay primitivo `Form/FormField` |
| Error de campo | `<p ... role="alert"|text-danger>` 129 usos; `aria-invalid` 104 usos |
| Avisos en línea | `Notice` en 107 archivos |

**Envoltorios de campo duplicados** (cada feature define el suyo): `features/academic-structure/components/FormField.jsx:4` (`id,label,required,error,hint,help,helpLabel`), `features/billing/discounts/FormField.jsx:4` (`id,label,error,hint,className`), `features/evaluation/components/EvaluationFields.jsx:16` (`Field`), `features/academic-structure/pages/PreceptorPeriodoForm.jsx:31`, `features/notifications/invitation-waves/components/WaveForm.jsx:32`, `features/informative-sessions/components/SessionFormDialog.jsx:34`, `features/identity/steps/GuardianStep.jsx:6` (`TextField` con RHF), `components/billing/BankTransferReceiptFields.jsx:7` (`TextField`), 2 `Field({label,children})` de solo lectura (`features/graduation/certificates/pages/MyCertificates.jsx:21`, `features/graduation/pages/AdministrativoEgresoDetalle.jsx:28`) y `features/billing/reminders/SettingsFields.jsx:11`. Total: **11 definiciones locales** de «etiqueta + control + error/ayuda», con props casi iguales y nombres distintos.

## 4. Diálogos, sheets y modales

| Primitivo | Importado en |
|---|---|
| `ui/dialog` | 65 archivos |
| `ui/sheet` | 27 archivos |
| `ui/popover` | 16 |
| `ui/dropdown-menu` | 11 |
| `ui/alert-dialog` | 1 (sólo vía `ConfirmActionDialog`) |
| Archivos `*Dialog*/*Modal*/*Sheet*.jsx` | **80** (`find src -name '*Dialog*.jsx' -o -name '*Modal*.jsx' -o -name '*Sheet*.jsx'`) |

**Confirmaciones y «pedir motivo»: familia casi duplicada**

| Componente | Archivo | Importadores | Primitivo | API |
|---|---|---|---|---|
| `ConfirmActionDialog` (default export) | `components/ConfirmActionDialog.jsx` | 37 | `AlertDialog` | `open, onOpenChange, title, description, confirmLabel, pending, confirmVariant='destructive', children, onConfirm` (props en inglés) |
| `ModalMotivo` (named export) | `components/ModalMotivo.jsx` | 24 | `Dialog` | `open, onClose, onConfirmar, confirmando, requerido, titulo, descripcion, confirmarLabel, confirmarVariant='primary', maxLength, minLength` (props en **castellano**) |
| `ModalAprobacion` | `components/director/ModalAprobacion.jsx:8` | 3 | `Dialog` | `open, onClose, onConfirmar, confirmando, titulo, resumen, withNote` |
| `TypedConfirmDialog` | `features/data-import/components/TypedConfirmDialog.jsx` | 2 | `Dialog` | confirmación escribiendo texto |
| `RejectionReasonDialog` | `features/graduation/certificate-exceptions/components/RejectionReasonDialog.jsx` | 1 | `ResponsiveFormDialog` | solo lectura del motivo |
| `ModalSolicitarModificacion` | `features/attendance/components/ModalSolicitarModificacion.jsx` | 1 | `Dialog` | pide motivo (equivalente a `ModalMotivo`) |
| `ResponsiveFormDialog` | `features/graduation/certificate-exceptions/components/ResponsiveFormDialog.jsx` | 4 | `Dialog`/`Sheet` responsivo | cascarón de formularios |
| `PlanVersionDialogShell` | `features/academic-structure/components/plan-versions/PlanVersionDialogShell.jsx` | 4 | `Dialog` | cascarón local |
| `WaitlistActionDialog`, `WaveActionDialog`, `TermActionDialog`, `PreceptorReplacementActionDialog`, `DecideExceptionDialog`, `CompleteRefundDialog`, `FailRefundDialog`, `RevokeDiscountDialog`, `CancelInvoiceDialog`, `ReversalDialog`, `DarDeBajaModal`, `DarDeBajaPersonalModal`, ... | `features/*` | uno c/u | `Dialog` | cada uno re-implementa «descripción + campo(s) + Cancelar / Confirmar con `loading`» |

Diferencias entre `ConfirmActionDialog` y `ModalMotivo`: primitivo distinto (`AlertDialog` con foco en Cancelar vs `Dialog`), idioma de las props, valor por defecto de `confirm*Variant` (`destructive` vs `primary`), nombre del estado de carga (`pending` vs `confirmando`), cierre (`onOpenChange(bool)` vs `onClose()`), exportación (default vs nombrada). Y 8 diálogos con función `confirm()` local propia (ver `buttons-and-actions.md` §4).

**Sheets**: `ChangeSectionSheet`, `SubjectDetailSheet` (lateral escritorio / inferior móvil con `useMediaQuery`, 384 px), `AuditDetailSheet`, `GradeStudentSheet`, `GradeCorrectionSheet`, `EquivalenceDetailSheet`, `TemplateHistorySheet`, etc.; el comportamiento responsivo «Dialog en escritorio / Sheet en móvil» está resuelto de forma local (`ResponsiveFormDialog`, `SubjectDetailSheet`) en vez de un componente compartido.

## 5. Estados de pantalla (carga / vacío / error)

Importados directamente por las 139 páginas: `Skeleton` 86, `EmptyState` 74, `LoadErrorState` 68, `Card` 118, `StatusPill` 70. Otras formas de carga: `<Skeleton className=...>` con alturas ad hoc (447 `<Skeleton` en total; ver `grep -rc '<Skeleton'`), `<Skeleton rows={n}/>` 17 veces con una prop inexistente (`components/Skeleton.jsx:5` solo recibe `className`).

## 6. Resumen de duplicados de esta sección

1. `ConfirmActionDialog` / `ModalMotivo` / `ModalAprobacion` / `ModalSolicitarModificacion` / `TypedConfirmDialog`: 5 cascarones de confirmación.
2. 11 envoltorios `Field`/`FormField`/`TextField`.
3. `ui/select` vs `ui/native-select` (31 vs 41 archivos).
4. `<label>` crudo (146) vs `<Label>` (137).
5. 4 chips seleccionables (`ChoiceChip`, `KpiFilterChip`, filas de `MonthPicker`, `InvoiceCoverageList`).
6. Cabecera: `PageContainer` + `action` (8) vs botón primario libre; `h1` a mano (15); migas en shell y en 8 páginas.
