import json,re
W='../wt-audit-ui/frontend/src/'
dt=json.load(open('datatable.json'))
def line(f):
    for i,l in enumerate(open(W+f),1):
        if '<DataTable' in l: return i
rows=[]
for o in dt:
    f=o['f']
    rows.append(f"| `{f.replace('features/','')}:{line(f)}` | {o['n']} | {'; '.join(o['pageSize']) or '-'}{' + Paginador servidor' if o['ServerPaginated'] and not o['pageSize'] else ''} | {'sí' if o['filterable'] else '-'} | {'sí' if o['isLoading'] else '-'} | {'sí' if o['emptyState'] else 'default'} | {'sí' if o['isError'] else '-'} | {'click' if o['rowClick'] else ''}{' expandible' if o['expand'] else ''} | {o['rightAlign'] or '-'} | {', '.join(o['dates']) or '-'} |")
open('dt_rows.md','w').write('\n'.join(rows)+'\n')
print(len(rows))
