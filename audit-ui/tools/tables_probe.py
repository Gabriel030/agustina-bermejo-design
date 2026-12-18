import re,sys
for f in open(sys.argv[2]).read().split():
    p=sys.argv[1]+'/'+f
    try: t=open(p).read()
    except: continue
    def c(rx): return len(re.findall(rx,t))
    def first(rx):
        m=re.search(rx,t); return m.group(0)[:80] if m else ''
    d=dict(
     tanstack=c('useReactTable'),
     pag='Paginador' if 'Paginador' in t else ('slice' if re.search(r'\.slice\(',t) else ''),
     sort='sort' if re.search(r'useOrdenamiento|SortableColumnHeader|\.sort\(|sortBy|sorting',t) else '',
     filt='filter' if re.search(r'ColumnFilter|ColumnFilter|Buscador|\.filter\(',t) else '',
     empty='EmptyState' if 'EmptyState' in t else ('inline' if re.search(r'Sin |No hay|Todavía no',t) else ''),
     load='Skeleton' if 'Skeleton' in t else ('isLoading' if 'isLoading' in t or 'isPending' in t else ''),
     err='LoadErrorState' if 'LoadErrorState' in t else ('isError' if 'isError' in t else ''),
     money='formatMoney' if re.search(r'formatMoney|formatCurrency|formatARS|Intl\.NumberFormat|toLocaleString|formatAmount|formatCash',t) else '',
     date='fmt' if re.search(r'formatDate|toLocaleDateString|formatFecha|Intl\.DateTimeFormat|formatDateTime|format\(',t) else '',
     head=first(r'<TableHead[^>]*className="[^"]*"'),
     row=first(r'<TableRow[^>]*className=[^>]*'),
     cellnum=first(r'<TableCell[^>]*(tabular|text-right)[^>]*'),
    )
    print(f,d)
