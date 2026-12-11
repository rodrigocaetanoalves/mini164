# LD-22 step 2: rename existing Hot Wheels rows to HWyy-CODE and hide the codeless/slug Hot Wheels rows.
# Run: python3 build_step2.py <repo clone>   (reads APP_URL etc from the clone's index.html; writes site_out_step2/)
import json,hashlib,os,shutil,copy,re,sys,csv,collections
from pack import pack_line
from cat import load_site
from lib69 import encode_line
HERE=os.path.dirname(os.path.abspath(__file__))
ST=sys.argv[1] if len(sys.argv)>1 else 'repo'; OUT=os.path.join(HERE,'site_out_step2')
MAP=[r for r in csv.DictReader(open(os.path.join(HERE,'step2_renumber_map.csv'),encoding='utf-8'))]
M={r['old_number']:r['new_number'] for r in MAP}; MY={r['old_number']:int(r['year']) for r in MAP}
assert len(M)==len(MAP)==len(set(M.values()))
idx_lines=open(ST+'/index.html',encoding='utf-8',newline='').read().split('\n')
IL=[i for i,l in enumerate(idx_lines) if l.startswith('<script>var APP_URL=')]; assert len(IL)==1; IL=IL[0]
m=re.search(r'APP_URL="p/(app-[0-9a-f]{12}\.js)";.*DETAIL_BLOCKS=(\d+),DETAIL_VER="([0-9a-f]{12})"',idx_lines[IL]); assert m
LB,NB,VER0=m.group(1),int(m.group(2)),m.group(3)
L,o,rows,det,dicts=load_site(ST,LB); N=len(rows); print('base',N,LB)
keys={r['n'] for r in rows}
for nw in M.values(): assert nw not in keys,('new number already live',nw)
# ---- classify every Hot Wheels row
cls=collections.Counter(); hidden=[]; untouched=[]; rows2=[]
for r in rows:
    r=copy.deepcopy(r)
    if 'Hot Wheels' in r['bs']:
        n=r['n']
        if n in M:
            assert r.get('yr')==MY[n],('year differs from map',n,r.get('yr'),MY[n])
            r['n']=M[n]; cls['renamed']+=1
        elif re.match(r'^HW\d\d[A-Z]?-?[A-Z0-9]',n) and not n.startswith('HW-'): cls['already HWyy']+=1
        elif n.upper().startswith('HW-') or r.get('nocode'):
            r['hid']=1; hidden.append(n); cls['hidden']+=1
        else: untouched.append((n,r.get('yr'))); cls['left unchanged']+=1
    rows2.append(r)
print(dict(cls))
assert cls['renamed']==len(M),('map rows missing from the catalogue',len(M)-cls['renamed'])
assert len({r['n'] for r in rows2})==N
o2=encode_line(rows2,o); assert o2['n']==N
# ---- bundle: catalogue line and the code-keyed tables on line 3
lines=open(ST+'/p/'+LB,encoding='utf-8',newline='').read().split('\n')
CI=[i for i,l in enumerate(lines) if l.startswith("const CAT_SRC='")]; assert len(CI)==1
lines[CI[0]]=pack_line(o2)
TI=[i for i,l in enumerate(lines) if l.startswith('var PHOTOSRC=')]; assert len(TI)==1; TI=TI[0]
l3=lines[TI]
pos=[(mm.group(1),mm.start(),mm.end()) for mm in re.finditer(r'var ([A-Z_0-9]+)=',l3)]
segs=[]
for j,(nm,a,b) in enumerate(pos):
    end=pos[j+1][1] if j+1<len(pos) else len(l3)
    segs.append([nm,l3[a:b],l3[b:end]])
def load_seg(txt):
    assert txt.endswith(';'); v=json.loads(txt[:-1])
    for ea in (False,True):
        if json.dumps(v,separators=(',',':'),ensure_ascii=ea)+';'==txt: return v,ea
    raise AssertionError('format not reproducible')
stats={}
for s in segs:
    nm=s[0]
    if nm not in ('CAT_ALIAS','CODE_SEEN','PHOTOSRC','RELATED'): continue
    v,ea=load_seg(s[2]); ch=0
    if nm=='CAT_ALIAS':
        for k in list(v):
            if v[k] in M: v[k]=M[v[k]]; ch+=1
        for k in v: assert k not in M,('alias key is a renamed row',k)
        add=0
        for old,nw in M.items():
            assert old not in v; v[old]=nw; add+=1
        stats['CAT_ALIAS']={'values_updated':ch,'pairs_added':add,'total':len(v)}
    elif nm=='CODE_SEEN':
        for k in list(v):
            if v[k] in M: v[k]=M[v[k]]; ch+=1
        stats['CODE_SEEN']={'values_updated':ch}
    elif nm=='PHOTOSRC':
        v={(M.get(k,k)):x for k,x in v.items()}; ch=sum(1 for k in v if k in M.values())
        stats['PHOTOSRC']={'keys_renamed':ch}
    elif nm=='RELATED':
        for g in v:
            ns=g.get('ns') or []
            for i2,x in enumerate(ns):
                if x in M: ns[i2]=M[x]; ch+=1
        stats['RELATED']={'numbers_updated':ch}
    s[2]=json.dumps(v,separators=(',',':'),ensure_ascii=ea)+';'
lines[TI]=''.join(s[1]+s[2] for s in segs)
body='\n'.join(lines)
name=hashlib.sha256(body.encode()).hexdigest()[:12]
shutil.rmtree(OUT,ignore_errors=True); os.makedirs(OUT+'/p/d'); os.makedirs(OUT+'/p/i')
open(OUT+'/p/app-%s.js'%name,'w',encoding='utf-8',newline='').write(body)
# ---- detail shards: contents unchanged, only n0 (first number of the block) can change
newc=o2['c']['n']['v']; changed=[]
for k in range(NB):
    p=ST+'/p/d/%d.json'%k; raw=open(p,encoding='utf-8',newline='').read()
    old0=json.loads(raw)['n0']; new0=newc[k*250]
    if old0==new0: continue
    a='"n0":%s'%json.dumps(old0); assert raw.count(a)==1,(k,a)
    raw2=raw.replace(a,'"n0":%s'%json.dumps(new0)); assert json.loads(raw2)['n0']==new0
    open(OUT+'/p/d/%d.json'%k,'w',encoding='utf-8',newline='').write(raw2); changed.append(k)
h=hashlib.sha256(json.dumps(dicts,separators=(',',':'),sort_keys=True).encode())
for k in range(NB):
    p=OUT+'/p/d/%d.json'%k
    h.update(open(p if os.path.exists(p) else ST+'/p/d/%d.json'%k,encoding='utf-8').read().encode())
ver=h.hexdigest()[:12]
# ---- photos: copy to the new name, never delete or move the old file
man=json.load(open(ST+'/p/i.manifest.json',encoding='utf-8')); nph=0
for old,nw in M.items():
    if old in man:
        src=ST+'/p/i/%s.webp'%old; assert os.path.exists(src),src
        assert nw not in man and not os.path.exists(ST+'/p/i/%s.webp'%nw),nw
        shutil.copyfile(src,OUT+'/p/i/%s.webp'%nw); man[nw]=list(man[old]); nph+=1
mraw=open(ST+'/p/i.manifest.json',encoding='utf-8').read()
json.dump(man,open(OUT+'/p/i.manifest.json','w',encoding='utf-8'))
# ---- rarity.json: keyed by number
rraw=open(ST+'/p/rarity.json',encoding='utf-8',newline='').read(); rr=json.loads(rraw)
fmt=None
for sep in ((',',':'),(', ',': ')):
    for ea in (False,True):
        if json.dumps(rr,separators=sep,ensure_ascii=ea)==rraw.rstrip('\n'): fmt=(sep,ea)
assert fmt,'rarity.json format'
rr2={M.get(k,k):v for k,v in rr.items()}; nr=sum(1 for k in rr if k in M)
open(OUT+'/p/rarity.json','w',encoding='utf-8',newline='').write(json.dumps(rr2,separators=fmt[0],ensure_ascii=fmt[1])+('\n' if rraw.endswith('\n') else ''))
# ---- index.html
l=idx_lines[IL]
idx_lines[IL]=l.replace('p/'+LB,'p/app-%s.js'%name).replace('DETAIL_VER="%s"'%VER0,'DETAIL_VER="%s"'%ver)
open(OUT+'/index.html','w',encoding='utf-8',newline='').write('\n'.join(idx_lines))
# ---- catalogue_publish.txt
pub=open(ST+'/catalogue_publish.txt',encoding='utf-8',newline='').read()
trail=pub.endswith('\n'); P=pub.split('\n')
if trail: P=P[:-1]
hs=set(hidden); pr=0; ph=0; P2=[]
for x in P:
    f=x.split('|')
    if f[0] in M: f[0]=M[f[0]]; pr+=1
    elif f[0] in hs: f[12]='1'; ph+=1
    P2.append('|'.join(f))
open(OUT+'/catalogue_publish.txt','w',encoding='utf-8',newline='').write('\n'.join(P2)+('\n' if trail else ''))
res={'base_bundle':LB,'bundle':'app-%s.js'%name,'detail_ver':[VER0,ver],'detail_blocks':NB,'shards_changed':len(changed),'photos_copied':nph,'rarity_keys_renamed':nr,'publish_renamed':pr,'publish_hidden':ph,'counts':dict(cls),'tables':stats,'hidden':hidden,'left_unchanged':untouched}
json.dump(res,open(os.path.join(HERE,'build_step2_out.json'),'w'),indent=1)
print(json.dumps({k:v for k,v in res.items() if k not in ('hidden',)},indent=0))
