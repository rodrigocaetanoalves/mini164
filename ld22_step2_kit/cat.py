import json
from pack import unpack_line,pack_line
MISSING=object()
def line_rows(o):
    n=o['n']; rows=[{} for _ in range(n)]
    for f,c in o['c'].items():
        d=c.get('d'); g=(lambda t:d[t]) if d is not None else (lambda t:t)
        if 'x' in c:
            for i,v in zip(c['x'],c['v']): rows[i][f]=g(v)
        else:
            gap=set(c.get('m',[]))
            for i,v in enumerate(c['v']):
                if i not in gap: rows[i][f]=g(v)
    return rows
def dec_shard(path,dicts):
    b=json.load(open(path)); n=b['n']; out=[{} for _ in range(n)]
    for f in b['f']:
        c=b['c'][f]; v=c['v']; dd=dicts[f] if c.get('dk') else None
        g=(lambda t: dd[t]) if dd is not None else (lambda t:t)
        if 'x' in c:
            for j,xx in enumerate(c['x']): out[xx][f]=g(v[j])
        elif 'm' in c:
            gap=set(c['m'])
            for j in range(n):
                if j not in gap: out[j][f]=g(v[j])
        else:
            for j in range(n): out[j][f]=g(v[j])
    return out,b
def load_site(root,bundle):
    L=open(root+'/p/'+bundle,encoding='utf-8',newline='').read().split('\n')
    CI=[i for i,l in enumerate(L) if l.startswith("const CAT_SRC='")]; assert len(CI)==1; o=unpack_line(L[CI[0]]); rows=line_rows(o)
    dicts=json.load(open(root+'/p/d/dicts.json'))
    det=[]
    k=0
    while len(det)<len(rows):
        r,b=dec_shard(root+'/p/d/%d.json'%k,dicts); assert b['n0']==rows[len(det)]['n'],(k,b['n0']); det+=r; k+=1
    assert len(det)==len(rows)
    return L,o,rows,det,dicts
