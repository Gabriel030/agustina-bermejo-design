import re,os,sys,collections,json
root=sys.argv[1]
tags=[]
for d,_,fs in os.walk(root):
    for fn in fs:
        if not fn.endswith('.jsx') or '.test.' in fn: continue
        p=os.path.join(d,fn); t=open(p).read()
        for m in re.finditer(r'<Button\b',t):
            i=m.end();depth=0;q=None
            while i<len(t):
                c=t[i]
                if q:
                    if c==q: q=None
                elif c in '"\'`': q=c
                elif c=='{': depth+=1
                elif c=='}': depth-=1
                elif c=='>' and depth==0: break
                i+=1
            tag=t[m.start():i+1]
            ln=t[:m.start()].count('\n')+1
            tags.append((p.replace(root+'/',''),ln,tag))
V=collections.Counter();S=collections.Counter();VS=collections.Counter();L=0;AC=0;ICON=0;DIS=0;TYPE=0;NOV=0
dyn=0
for p,ln,tag in tags:
    v=re.search(r'variant="([^"]+)"',tag) or re.search(r"variant=\{'([^']+)'\}",tag)
    s=re.search(r'size="([^"]+)"',tag) or re.search(r"size=\{'([^']+)'\}",tag)
    if re.search(r'variant=\{(?!\')',tag): dyn+=1
    vv=v.group(1) if v else '(default)'; ss=s.group(1) if s else '(default)'
    V[vv]+=1;S[ss]+=1;VS[(vv,ss)]+=1
    if 'loading' in tag: L+=1
    if 'asChild' in tag: AC+=1
    if 'type="submit"' in tag: pass
print('total',len(tags),'dyn variant',dyn,'loading',L,'asChild',AC)
print('VARIANT',V.most_common())
print('SIZE',S.most_common())
print('PAIRS',[(f"{a}/{b}",n) for (a,b),n in VS.most_common(25)])
json.dump([(p,ln) for p,ln,t in tags],open(sys.argv[2],'w'))
