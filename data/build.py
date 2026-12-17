import json,sys,collections,re,os
rows=[]
kc=[int(x) for x in open('data/kcal.txt').read().split()]
for f in ['data/a.txt','data/b.txt','data/c.txt','data/d.txt','data/e.txt','data/f.txt','data/g.txt']:
    for i,l in enumerate(open(f,encoding='utf-8'),1):
        l=l.rstrip('\n')
        if not l.strip(): continue
        p=l.split('|')
        if len(p)!=8: print('BAD',f,i,len(p),l[:50]); sys.exit(1)
        n,c,m,t,pr,cat,ing,st=p
        rows.append(dict(e=kc[len(rows)],n=n,c=c,m=m,t=int(t),p=float(pr),k=cat,i=[x.strip() for x in ing.split(';')],s=[x.strip() for x in st.split('~')]))
names=[r['n'] for r in rows]
d=[n for n,k in collections.Counter(names).items() if k>1]
print('total',len(rows),'dups',d)
print(collections.Counter(r['c'] for r in rows))
print(collections.Counter(r['k'] for r in rows))
print('b',sum('b' in r['m'] for r in rows),'l',sum('l' in r['m'] for r in rows),'d',sum('d' in r['m'] for r in rows))
for r in rows:
    sl=re.sub(r'[^a-z0-9]+','-',r['n'].lower()).strip('-'); r['sl']=sl
    if os.path.exists('photos/'+sl+'.jpg'): r['img']='photos/'+sl+'.jpg'
print('photos',sum('img' in r for r in rows))
with open('recipes.json','w',encoding='utf-8') as o:
    o.write('[\n'+',\n'.join(json.dumps(dict(id=i+1,**r),ensure_ascii=False) for i,r in enumerate(rows))+'\n]\n')
