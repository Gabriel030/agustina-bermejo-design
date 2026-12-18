# Contrato visual

Comprueba que una pantalla implementada en la app se parece a la pantalla de referencia del prototipo, con evidencia reproducible. Herramienta: `visual-diff.mjs`.

## Cómo se corre

Requisitos: Node, `playwright-core` (se resuelve desde `PW_NODE_MODULES`, por defecto `node_modules` de la raíz del repo: `npm install`) y Google Chrome o chromium instalado (`CHROME_PATH` opcional).

```
# app real (frontend levantado en localhost:5173, backend con datos demo)
APP_PASSWORD=... node visual-diff.mjs \
  --ref-proto alumno --ref-hash pagos \
  --app-url http://localhost:5173/alumno/pagos --user alumno.demo \
  --mask "[data-dynamic],time" --name alumno-pagos

# validar la herramienta entre dos prototipos (no requiere app)
node visual-diff.mjs --ref-proto alumno --ref-hash pagos --app-proto alumno --app-hash pagos-deuda
```

La contraseña se pasa solo por la variable `APP_PASSWORD` (cuentas demo y contraseñas locales: `docs/context/test-users.md` de la app). Captura 1280×800 y 390×844, claro y oscuro (`--viewports`, `--modes` para acotar). El tema de la app se fuerza con `localStorage.tema` (clave de `ThemeContext.jsx:6`) y `data-theme`.

Salida en `resultados/<name>/`: `informe.md` y `informe.json`, y por captura `<vp>-<modo>-ref.png`, `-app.png`, `-diff.png` y `-sbs.png` (referencia | implementada | diferencia). Código de salida 0 = pasa, 1 = no pasa, 2 = error de ejecución.

## Qué mide

1. **Píxeles** con el texto enmascarado (todo el texto se pinta transparente en ambas capturas, más los selectores de `--mask`): porcentaje de píxeles que difieren en más de 32 de suma de canales RGB sobre el área común. Mide cajas, fondos, bordes, íconos y alineación sin que cuenten los datos.
2. **Estructura por componente** (DOM real de ambas pantallas, clasificado por tipo desde estilos computados y atributos `data-slot`/`role` de la app): cantidad por tipo (botón, pestaña, campo, píldora, aviso, tarjeta, tabla, encabezado de columna, título), pares de elementos con la misma etiqueta (los dígitos se normalizan, así "Cuota 3" y "Cuota 7" son la misma), orden de títulos, botones, pestañas, columnas y avisos, y por cada par alto, ancho (botones y píldoras), padding, radio, fondo, borde, tamaño, peso y color de fuente. Los colores se informan como token cuando coinciden con uno de `tokens-claro-oscuro.json`.
3. **Alto de la página** referencia vs implementada.

## Criterio de aceptación

Una pantalla pasa el contrato si, en las cuatro capturas (1280 claro, 1280 oscuro, 390 claro, 390 oscuro), se cumple todo esto:

| # | condición | umbral |
|---|---|---|
| 1 | Componentes faltantes: cada botón, pestaña, campo, píldora, aviso, encabezado de columna y título de la referencia existe en la implementada con la misma etiqueta | 0 faltantes |
| 2 | Misma cantidad de botones, pestañas, campos, píldoras, avisos, tarjetas, tablas, encabezados de columna y títulos | diferencia 0 por tipo |
| 3 | Mismo orden de títulos, botones, pestañas, columnas y avisos | 0 inversiones (tolerancia 16px de y) |
| 4 | Desvíos bloqueantes: alto de botón/pestaña/campo/píldora/tarjeta/aviso/columna distinto en más de 4px; radio distinto en 2px o más; fondo distinto (diferencia de canal mayor a 10); tamaño de fuente distinto en más de 1px | 0 |
| 5 | Desvíos mayores: alto distinto entre 2 y 4px, ancho de botón o píldora distinto en más de 8px, padding distinto en más de 6px, ancho o color de borde distinto, color de texto distinto, peso de fuente distinto en 200 o más | no más del 5% de los pares comparados |
| 6 | Píxeles distintos con texto enmascarado | no más de 6% |
| 7 | Alto de página | no más de 15% de diferencia |

Tolerancias de medida (menores, se informan pero no bloquean): tamaño ±2px, padding ±2px, radio ±1px, tamaño de fuente ±0.5px, color ±10 por canal.

## Qué se tolera

- Datos distintos: nombres, importes, fechas y cantidades. La normalización de dígitos y el enmascarado de texto los absorben. Si una etiqueta cambia por datos (por ejemplo el nombre del alumno) y aparece como faltante, se declara en el informe y se enmascara con `--mask` o se discute como desvío declarado; no se ignora en silencio.
- Fuentes de reemplazo: las medidas de texto pueden variar por la métrica de la fuente. Se tolera ±0.5px de tamaño computado y se enmascara el texto en el cálculo de píxeles; no se tolera cambiar la familia (Manrope cuerpo, Sora títulos).
- Filas repetidas: tablas y listas con más o menos filas que la referencia por datos distintos no cuentan en la cantidad de `td`, y los pares se comparan por posición.
- Elementos del prototipo que no son producto: el panel "Estados de demo".
- Estado de scroll: la herramienta quita el `overflow` de `#main-content` para capturar la página completa; sticky y barras fijas pueden aparecer en otra posición.

## Qué no se tolera

- Cambiar una variante (por ejemplo un botón relleno por uno de borde) aunque el alto coincida: lo detecta el fondo.
- Reemplazar un componente real por HTML propio con otro radio, alto o tipografía.
- Inventar controles que la referencia no tiene (suman a "sobran"; si cambian la cantidad por tipo, bloquean).
- Pasar tests y no el contrato: el contrato se corre contra la app, no contra Vitest.

## Desvío declarado

Si el componente real no puede producir lo que muestra el prototipo (por ejemplo `Notice` real no tiene borde ni ícono), la implementación NO inventa un patrón: usa el componente real, y reporta el desvío con la evidencia del informe (fila de la tabla y recorte del `-sbs.png`) para decidir si cambia el prototipo, el componente o se acepta. La lista de diferencias ya conocidas está en `../catalogo-componentes.md` sección "Desvíos prototipo ↔ componente real". La aceptación del desvío queda escrita en el informe de la tarea; la herramienta no la excluye automáticamente (no implementado).

## Pruebas de la propia herramienta

- `resultados/test-identico/`: la misma pantalla contra sí misma, 4 capturas: debe pasar con 0 en todo.
- `resultados/test-mutado/`: copia del prototipo con cambios conocidos (alto de botones, radio de píldoras, color del acento, un botón sin texto, orden invertido): debe fallar y listar cada cambio.

## Límites conocidos

- Contra la app real no está verificado en ejecución: no había frontend ni backend levantados al construir la herramienta (solo el puerto 8080 de Docker). El login (`login()` en `visual-diff.mjs`) replica los selectores de los scripts de captura previos y no se pudo probar.
- La clasificación de tarjetas se hace por estilos computados (borde, fondo opaco, radio 10-17px, ancho ≥ 160); un componente de la app con otro radio no se cuenta como tarjeta.
- Estados que requieren interacción (diálogos, menús, hover, foco) no se capturan.
