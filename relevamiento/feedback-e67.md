# E67 · Feedback desde cualquier pantalla (implementado)

Épica [#2541](https://github.com/Gabriel030/agustina-bermejo-app/issues/2541), entregada en el app con los PR #2672, #2728, #2736, #2748, #2980, #2993, #3001 y #3014. El lienzo `e67-feedback.dc.html` salió de `mockups/` (queda en el historial de git).

## Roles del instituto (Director, Subdirector, Administrativo, Preceptor, Docente, Alumno)
- Botón de feedback disponible en cualquier pantalla (escritorio y celular): comentario, etiqueta de tipo y captura de pantalla opcional.
- Ningún rol del instituto puede leer los envíos: viajan a la central de la plataforma.
- Los envíos del instituto se purgan a los 30 días.

## Admin de plataforma
- Entrada «Feedback» en el menú, ruta `/platform_admin/feedback`.
- Bandeja con todos los envíos de todos los institutos: filtros, detalle en panel lateral con adjuntos, cambio de estado (nuevo, visto, resuelto), notas internas y exportación CSV.
- Los envíos de la central se purgan a los 12 meses.

## Notas de diseño
- No existe prototipo del rol `platform_admin` en `prototipos/`, por eso la pantalla no se pasó a un prototipo: queda documentada acá hasta que se cree ese rol.
- Notas y marcador de imagen usan `bg-muted` (el guard `noHandMadeNoticeBox` del app rechaza las cajas de aviso hechas a mano).
