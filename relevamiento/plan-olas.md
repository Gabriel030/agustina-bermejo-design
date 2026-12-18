# Plan de olas de arreglos de UI (propuesto 16/12/2026)

Nada corre solo: cada ola se lanza con el OK de Gabriel, con el brief del skill `agent-brief`, máx. 3 agentes a la vez, sin ejecución nocturna, y cada PR adjunta la comparación lienzo | app (1280/390, claro/oscuro) y pasa la CI local completa antes de abrirse. Ventana de uso: se reanuda después de las 5:00.

Ya mergeados: #2173–#2176, #2182 (Próximos eventos), #2203 (criterios P1–P27 en `docs/context/ui-criterios.md`), #2206 (barra móvil). Pendiente de revisión: #2177 (Mis pagos, facturación: la revisa el orquestador).

## Ola A. Base común (primero, una sola vez; todo lo demás se apoya acá)

Se hace antes que las pantallas porque cada arreglo por pantalla depende de estos componentes y de otro modo se repite 100 veces.

| Paquete | Issues | Entrega |
|---|---|---|
| A1 Tabla estándar | #2197, #2134, #2135, #2141, #2148, #2143, #2153, #2155 | fila clicable con chevron, caja única con relleno de 16 px, buscador corto afuera, orden y filtro por columna, 10 por página, «Mostrando X–Y de N», tarjetas móviles con «Ordenar y filtrar» |
| A2 Barra superior | #2146, #2200 (parte común), #2208 (atajo de bandeja) | buscador que no se solapa, sin «Ctrl K» ni chevron de avatar, un solo indicador de campana, atajo de bandeja con contador |
| A3 Segmentado, pastillas y vacío | #2138, #2137, #2133, #2152, #2156 | segmentado relleno a la izquierda con contador, pastillas, estados vacíos con ícono lucide y variantes |
| A4 Barra de cambios y avisos | #2155 (P25), #2140, #2154 | barra única «Sin cambios por aplicar» y avisos/ⓘ |

| A5 Migas de pan | #2226 (P37), #2166, #2132, #2197 | componente único «Grupo > Pantalla» en toda pantalla dentro de un grupo del menú; el detalle suma un nivel; reemplaza a P16 |

También en A1: el pie «Mostrando X–Y de N» siempre visible y paginación (10 por página) en todas las tablas; hoy Presupuesto (#2231) y Períodos (#2233) no lo muestran o no paginan.

A1 y A2 pueden ir en paralelo; A3 y A4 después, porque tocan componentes que A1 define.

## Ola B. Pantallas ya revisadas (máx. 3 en paralelo, cada una con su issue)

| Grupo | Issues |
|---|---|
| Alumno | #2181, #2183, #2185, #2187, #2201, #2202, #2204, #2163 |
| Docente | #2188, #2189, #2205 |
| Preceptor | #2190, #2191, #2192, #2193 |
| Administrativo (tandas 1 y 2) | #2194, #2195, #2196 |
| Administrativo (tanda 3) | #2214 Alumnos, #2215 Personal, #2216 Solicitudes de ingreso, #2217 CRM Interesados, #2218 Estados de cuenta (P39), #2219 Precios |
| Administrativo (tanda 4) | #2220 Aprobaciones y menú (P33), #2221 Egresos, #2224 Preceptores (P36), #2225 Invitaciones, #2227 Comunicaciones, #2228 CRM Resumen (P38), #2229 CRM Tablero, #2230 CRM Mis tareas, #2231 CRM Presupuesto (P40), #2232 Alumnos en riesgo, #2233 Períodos (P41), #2234 Feriados (P42) |
| Administrativo (Financiero y Proyección) | #2199 (compartido con Director), #2222 Proyección de ingresos (P35; mockup pendiente de aprobación, plata: revisa el orquestador, motor de facturación en pausa) |
| Director | #2179, #2180, #2198, #2199, #2200, #2208, #2209, #2210, #2211, #2212, #2213 |
| Compartidas | #2207 (Mesas de examen), #2178 (cierre sobre #2182) |

Orden sugerido dentro de B: primero lo que depende solo de frontend (Docente, Preceptor, Alumno), luego Director y Administrativo, y al final lo que requiere backend (reglas por materia y habilitaciones de #2210, columnas del lote en #2213, Calendario Docente, bloques de Preceptor y Administrativo con endpoint por verificar).

## Ola C. Infraestructura aparte

- Backups cada hora por defecto con RPO de 1 h, documentación, tests y dimensionado de disco (#2209, rebanada de infra).
- Sembrar datos de demo que permitan recapturar: cierres en los 4 estados, lotes de importación en 7 estados, habilitaciones y reglas por materia, y retirar los restos de E2E de la base demo.

## Ola D. Cobertura de las pantallas que faltan revisar (~76 de 106)

Hoy hay ~31 pantallas con comparación hecha. Se revisan en tandas de ~10 (una pantalla a la vez con tu visto, como ahora), con lienzo ya existente:

1. Administrativo: tandas 3 y 4 completas (20 pantallas, issues #2214–#2234); quedan ~11 pendientes
2. Director (~33 pendientes)
3. Preceptor (~12 pendientes)
4. Alumno (1), y las pantallas de detalle de todos los roles (ficha del alumno, detalle de mesa, hoja de cierre).

Cada tanda produce sus issues y criterios nuevos antes de entrar en una ola.

## Cierre

- Actualizar los lienzos con las decisiones (Roles y permisos, tablas de Listas de espera y Corridas, menú, Backups en sus estados, vistas del calendario).
- Actualizar `plan-alineacion.md` y el seguimiento con #2183–#2213.
- Adjuntar capturas a las auditorías #2131–#2166 (pendiente de tu respuesta).
- Limpieza: parar backend/frontend/Docker `wtapp`, borrar worktrees `wt-app` y `wt-docs`, retirar lienzos v1/v2/v3.
