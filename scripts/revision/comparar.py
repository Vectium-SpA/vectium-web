import json,sys
a,b=[json.load(open(f'{x}/medidas.json')) for x in sys.argv[1:3]]; mal=0
for k in sorted(a):
    x,y=a[k],b[k]; dif=[(p,q) for p,q in zip(x['el'],y['el']) if p!=q]
    otros=[c for c in ('estado','url','titulo','html','alto','body') if x[c]!=y[c]]
    if dif or otros or len(x['el'])!=len(y['el']): mal+=1; print('DISTINTO',k,len(x['el']),len(y['el']),len(dif),otros,[ (x[c],y[c]) for c in otros][:2],dif[:2])
print(len(a),'comparadas;',mal,'distintas')
