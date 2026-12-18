import re,os,sys,glob,json
FE=sys.argv[1]
SRC=FE+'/src'
rows=[]
def imports(file):
    try: t=open(file).read()
    except: return [],[],0
    comps=set();ui=set();feat=set()
    for m in re.finditer(r"import\s+(?:[^;]*?)\s+from\s+'(@/components/[^']+)'",t,re.S):
        p=m.group(1)[len('@/components/'):]
        if p.startswith('ui/'): ui.add(p[3:])
        else: comps.add(p)
    return sorted(comps),sorted(ui),t.count('\n')+1
for rf in sorted(glob.glob(SRC+'/features/*/routes.jsx')):
    feat=rf.split('/')[-2]
    t=open(rf).read()
    lazy={}
    for m in re.finditer(r"const (\w+)\s*=\s*lazyPage\(\s*\(\) => import\('([^']+)'\)",t):
        lazy[m.group(1)]=m.group(2)
    for m in re.finditer(r"import \{([^}]*)\} from '(@/[^']+)'",t):
        for n in m.group(1).split(','):
            n=n.strip()
            if n: lazy.setdefault(n,m.group(2))
    for m in re.finditer(r"import \{?\s*(\w+)\s*\}? from '(@/[^']+)'",t):
        lazy.setdefault(m.group(1),m.group(2))
    kinds=[]
    for ln,line in enumerate(t.split('\n'),1):
        m=re.search(r"path: '([^']+)'",line)
        if not m: continue
        path=m.group(1)
        roles=re.search(r"roles: \[([^\]]*)\]",line)
        roles=[r.strip(" '") for r in roles.group(1).split(',')] if roles else []
        kind='role' if roles else ('public' if re.search(r'public:',t[:t.find(line)][-400:]) and False else '')
        mod=re.search(r"module: '([^']+)'",line)
        el=re.search(r"element: (.*)",line)
        tags=re.findall(r"<(\w+)",el.group(1)) if el else []
        elname=next((x for x in tags if x in lazy),tags[0] if tags else '')
        redirect = 'Navigate' in tags or 'Redirect' in elname
        f=lazy.get(elname,'')
        fp=''
        if f: 
            fp=f.replace('@/','src/')
            for ext in ('.jsx','.js'):
                if os.path.exists(FE+'/'+fp+ext): fp+=ext;break
        rows.append(dict(feature=feat,routefile=rf.replace(FE+'/',''),line=ln,path=path,roles=roles,module=mod.group(1) if mod else '',element=elname,file=fp,redirect=redirect))
# classify public/shared by position
for r in rows:
    if not r['roles']:
        t=open(FE+'/'+r['routefile']).read().split('\n')
        seg='\n'.join(t[:r['line']])
        i=max(seg.rfind('public:'),seg.rfind('shared:'),seg.rfind('role:'))
        r['kind']='public' if seg[i:i+7]=='public:' else ('shared' if seg[i:i+7]=='shared:' else 'role')
    else: r['kind']='role'
for r in rows:
    r['comps'],r['ui'],r['loc']=imports(FE+'/'+r['file']) if r['file'] else ([],[],0)
json.dump(rows,open(sys.argv[2],'w'),indent=1)
print(len(rows),sum(1 for r in rows if r['redirect']),sum(1 for r in rows if r['file']),len(set(r['file'] for r in rows if r['file'])))
