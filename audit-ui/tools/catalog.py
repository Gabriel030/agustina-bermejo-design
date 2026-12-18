import os,re,json,collections
FE='../wt-audit-ui/frontend/src'
srcfiles=[]
for d,_,fs in os.walk(FE):
    for f in fs:
        if f.endswith(('.jsx','.js')) and '.test.' not in f: srcfiles.append(os.path.join(d,f))
content={p:open(p).read() for p in srcfiles}
pages=set(x['file'].replace('src/','') for x in json.load(open('routes.json')) if x['file'])
comps=[p for p in srcfiles if '/components/' in p and p.startswith(FE+'/components/') and p.endswith('.jsx')]
rows=[]
for c in sorted(comps):
    rel=c[len(FE)+1:]            # components/Foo.jsx
    mod=rel[:-4]                 # components/Foo
    alias='@/'+mod
    base=os.path.basename(mod)
    imp=[]
    for p,t in content.items():
        if p==c: continue
        if re.search(r"from '"+re.escape(alias)+r"'",t) or (os.path.dirname(p)==os.path.dirname(c) and re.search(r"from '\./"+re.escape(base)+r"'",t)) or (mod.endswith('/index')):
            imp.append(p[len(FE)+1:])
    feats=set(i.split('/')[1] for i in imp if i.startswith('features/'))
    pg=[i for i in imp if i in pages]
    rows.append(dict(path=rel,n=len(imp),pages=len(pg),features=len(feats),loc=t.count('\n') if False else open(c).read().count('\n')+1,importers=imp[:3]))
json.dump(rows,open('catalog.json','w'),indent=1)
for r in rows: print(r['n'],r['pages'],r['features'],r['loc'],r['path'])
