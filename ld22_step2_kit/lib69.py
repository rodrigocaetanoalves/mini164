import json
from pack import unpack_line,pack_line
def jk(v): return json.dumps(v,sort_keys=True,ensure_ascii=False)
def fillers(o):
    F={}
    for f,c in o['c'].items():
        if 'x' not in c and 'm' in c and c['m']:
            vals={json.dumps(c['v'][i]) for i in c['m']}
            assert len(vals)==1,(f,vals); F[f]=c['v'][c['m'][0]]
        else: F[f]=None
    return F
def encode_line(rows,o):
    F=fillers(o); n=len(rows); out={'n':n,'f':list(o['f']),'c':{}}
    for f in o['f']:
        t=o['c'][f]; d=list(t['d']) if 'd' in t else None
        didx={}
        if d is not None:
            for j,v in enumerate(d): didx.setdefault(jk(v),j)
        def mp(v):
            if d is None: return v
            k=jk(v)
            if k not in didx: didx[k]=len(d); d.append(v)
            return didx[k]
        new={}
        if 'x' in t:
            xs=[i for i,r in enumerate(rows) if f in r]
            vs=[mp(rows[i][f]) for i in xs]
            for key in t:
                new[key]={'x':xs,'v':vs,'d':d}[key] if key in('x','v','d') else t[key]
        else:
            vs=[];ms=[]
            for i,r in enumerate(rows):
                if f in r: vs.append(mp(r[f]))
                else:
                    assert 'm' in t,(f,i); ms.append(i); vs.append(F[f])
            for key in t:
                new[key]={'v':vs,'m':ms,'d':d}[key] if key in('v','m','d') else t[key]
        out['c'][f]=new
    # keep top-level key order
    res={}
    for k in o:
        res[k]=out[k]
    return res
