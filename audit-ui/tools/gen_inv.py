import json,collections
rows=json.load(open('routes.json'))
o=[]
o.append("# Inventario de pantallas\n")
o.append("Fuente: `frontend/src/features/*/routes.jsx` en `origin/develop` (898067a60). Generado con `audit-ui/tools/inventory.py` (parsea cada entrada `{ roles, path, element }` y resuelve el `lazyPage(import(...))`).\n")
nroutes=len(rows);redir=[r for r in rows if not r['file']]
files=set(r['file'] for r in rows if r['file'])
byk=collections.Counter(r['kind'] for r in rows)
o.append(f"- Entradas de ruta: **{nroutes}** (`grep -c \"path:\" features/*/routes.jsx`), de las cuales {len(redir)} son `<Navigate>` puros (sin pantalla). Pantallas con ruta: **{nroutes-len(redir)}**; archivos de página distintos: **{len(files)}** (varias rutas/roles reutilizan el mismo archivo).")
o.append(f"- Por tipo: public={byk['public']}, shared={byk['shared']}, role={byk['role']}. Features con `routes.jsx`: 20 (de 22 carpetas en `features/`: `news` y `people-search` no tienen rutas propias).")
o.append("- Rol: sale del campo `roles` de la ruta. `ROLE_ROUTES` aplica `withSubdirectorInheritance` (`routes/featureRoutes.jsx:46-50`): toda ruta con `administrativo` suma `subdirector` salvo `excludeSubdirector`. Los permisos finos viven en `routes/screenPermissions.json`. Rutas `public` no requieren sesión; `shared` requieren sesión de cualquier rol.")
o.append("- Columna «Compartidos»: imports directos del archivo de página desde `@/components/*` (sin `ui/`). «UI»: imports directos de `@/components/ui/*`. No incluye lo que traen los componentes de dominio del feature (importación transitiva).\n")
fc=collections.defaultdict(list)
for r in rows: fc[r['feature']].append(r)
o.append("## Resumen por feature\n")
o.append("| Feature | Rutas | Páginas distintas | Roles que aparecen |\n|---|---|---|---|")
for f,rs in sorted(fc.items()):
    roles=sorted(set(x for r in rs for x in r['roles']))
    o.append(f"| {f} | {len(rs)} | {len(set(r['file'] for r in rs if r['file']))} | {', '.join(roles) or 'público/compartido'} |")
for f,rs in sorted(fc.items()):
    o.append(f"\n## {f}\n")
    o.append("| Tipo | Roles | Ruta | Módulo | Ruta en router | Archivo de página (LOC) | Compartidos (`components/`) | UI (`components/ui/`) |\n|---|---|---|---|---|---|---|---|")
    for r in rs:
        rf=r['routefile'].replace('src/features/','')
        pg=f"`{r['file'].replace('src/features/','')}` ({r['loc']})" if r['file'] else '(redirect `Navigate`)'
        o.append(f"| {r['kind']} | {', '.join(r['roles']) or '-'} | `{r['path']}` | {r['module'] or '-'} | `{rf}:{r['line']}` | {pg} | {', '.join(r['comps']) or '-'} | {', '.join(r['ui']) or '-'} |")
open('inventory.md','w').write('\n'.join(o)+'\n')
print(len('\n'.join(o)))
