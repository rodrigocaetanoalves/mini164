import json
def encode(rows,fields,n0,dicts):
    n=len(rows); cols={}
    for f in fields:
        have=[i for i in range(n) if f in rows[i]]
        if not have: continue
        vals=[rows[i][f] for i in have]
        col={}
        dk = f in dicts
        if dk:
            dl=dicts[f]; idx={}
            for j,v in enumerate(dl):
                idx.setdefault(json.dumps(v,sort_keys=True),j)
            vals=[idx[json.dumps(v,sort_keys=True)] for v in vals]
        if f=='i':
            if len(have)==n: col['v']=vals
            else:
                col['v']=[rows[i].get(f,'') for i in range(n)]; col['m']=[i for i in range(n) if i not in set(have)]
        else:
            col['x']=have; col['v']=vals
        if dk: col['dk']=1
        cols[f]=col
    return {'n':n,'f':[f for f in fields if f in cols],'c':cols,'n0':n0}
