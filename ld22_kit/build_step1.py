# LD-22 step 1: add the coded Hot Wheels safe_to_add rows (wiki-sourced) as HWyy-CODE. LOCAL build.
import json,hashlib,os,shutil,copy,re,sys,csv,collections
from pack import pack_line
from cat import load_site,dec_shard
from enc import encode
from lib69 import encode_line
ST=sys.argv[1] if len(sys.argv)>1 else 'repo'; OUT='site_out_step1'
SRC=os.path.join(os.path.dirname(os.path.abspath(__file__)),'PREPARED_hotwheels_safe_add_rows.csv')
idx_lines=open(ST+'/index.html',encoding='utf-8',newline='').read().split('\n')
IL=[i for i,l in enumerate(idx_lines) if l.startswith('<script>var APP_URL=')]; assert len(IL)==1; IL=IL[0]
m=re.search(r'APP_URL="p/(app-[0-9a-f]{12}\.js)";.*DETAIL_BLOCKS=(\d+),DETAIL_VER="([0-9a-f]{12})"',idx_lines[IL]); assert m
LB,NB0,VER0=m.group(1),int(m.group(2)),m.group(3)
L,o,rows,det,dicts=load_site(ST,LB); N0=len(rows); print('base',N0,LB)
livekeys={r['n'].upper() for r in rows}
hwlive=collections.defaultdict(set)
mk=collections.defaultdict(collections.Counter)
for r in rows:
    if 'Hot Wheels' in r['bs']:
        hwlive[r['n'].upper()].add(r.get('yr'))
        mk[r.get('t','').lower()][r['m']]+=1
P=list(csv.DictReader(open(SRC,encoding='utf-8')))
assert len(P)==877
new=[];skipped=[];dropped_nocode=0
for p in P:
    if p['tier']=='LD22_SAFE_NO_TOY_NUMBER' or not p['code'].strip():
        dropped_nocode+=1; continue
    code=p['code'].strip().upper(); yr=int(p['year'])
    key='HW%02d-%s'%(yr%100,code)
    if key.upper() in livekeys: skipped.append((key,'catalogue number already live')); continue
    if yr in hwlive.get(code,set()): skipped.append((key,'same code and year already live as '+code)); continue
    if key in {x['row']['n'] for x in new}: skipped.append((key,'duplicate inside the prepared file')); continue
    name=p['name'].strip(); title='Hot Wheels '+name
    mm=mk.get(title.lower()); make=mm.most_common(1)[0][0] if mm else 'Other'
    series=' / '.join(s.strip() for s in p['series'].split('|') if s.strip())
    br='Mainline' if 'mainline' in p['series'].lower() else 'Other'
    row={'n':key,'s':1,'k':0,'m':make,'v':0.0,'e':0,'sh':[],'br':br,'bs':['Hot Wheels'],'p':'hwwiki','t':title,'b':yr,'yr':yr}
    if series: row['fam']=series
    cols=[c.strip() for c in p['colours'].split('|') if c.strip()]
    if 'Mattel' in p['verification_status']:
        note='Source: the Hot Wheels fan wiki, with a saved Mattel shop listing for %s. Mattel code %s, %d.'%(code,code,yr)
    else:
        note='Source: the Hot Wheels fan wiki only (wiki-sourced), not yet confirmed by Mattel. Mattel code %s, %d.'%(code,yr)
    if cols: note+=' Colours on file: '+', '.join(cols)+'.'
    new.append({'row':row,'det':{'i':'','snote':note},'src':p})
print('new',len(new),'skipped',len(skipped),'dropped codeless',dropped_nocode)
rows2=[copy.deepcopy(r) for r in rows]+[copy.deepcopy(x['row']) for x in new]
det2=[copy.deepcopy(d) for d in det]+[dict(x['det']) for x in new]
N1=len(rows2); assert N1==N0+len(new) and len({r['n'].upper() for r in rows2})==N1
o2=encode_line(rows2,o); assert o2['n']==N1
lines=open(ST+'/p/'+LB,encoding='utf-8',newline='').read().split('\n')
CI=[i for i,l in enumerate(lines) if l.startswith("const CAT_SRC='")]; assert len(CI)==1
lines[CI[0]]=pack_line(o2); body='\n'.join(lines)
name=hashlib.sha256(body.encode()).hexdigest()[:12]
shutil.rmtree(OUT,ignore_errors=True); os.makedirs(OUT+'/p/d')
open(OUT+'/p/app-%s.js'%name,'w',encoding='utf-8',newline='').write(body)
D=ST+'/p/d/'; blocks=[];metas=[];tot=0;k=0
while tot<N0:
    r_,bb=dec_shard(D+'%d.json'%k,dicts); blocks.append(r_); metas.append(bb); tot+=len(r_); k+=1
allf=[]
for mm_ in metas:
    for f in mm_['f']:
        if f not in allf: allf.append(f)
newc=o2['c']['n']['v']; nb=(N1+249)//250; changed=[]
for k in range(nb):
    rws=det2[k*250:(k+1)*250]; n0=newc[k*250]
    if k<len(blocks) and rws==blocks[k] and n0==metas[k]['n0']: continue
    forder=(list(metas[k]['f'])+[f for f in allf if f not in metas[k]['f']]) if k<len(metas) else allf
    blk=encode(rws,forder,n0,dicts)
    open(OUT+'/p/d/%d.json'%k,'w',encoding='utf-8').write(json.dumps(blk,separators=(',',':'))); changed.append(k)
h=hashlib.sha256(json.dumps(dicts,separators=(',',':'),sort_keys=True).encode())
for k in range(nb):
    p_=OUT+'/p/d/%d.json'%k
    h.update(open(p_ if os.path.exists(p_) else D+'%d.json'%k,encoding='utf-8').read().encode())
ver=h.hexdigest()[:12]
l=idx_lines[IL]
idx_lines[IL]=l.replace('p/'+LB,'p/app-%s.js'%name).replace('DETAIL_VER="%s"'%VER0,'DETAIL_VER="%s"'%ver).replace('DETAIL_BLOCKS=%d'%NB0,'DETAIL_BLOCKS=%d'%nb)
open(OUT+'/index.html','w',encoding='utf-8',newline='').write('\n'.join(idx_lines))
pub=open(ST+'/catalogue_publish.txt',encoding='utf-8',newline='').read()
trail=pub.endswith('\n'); PL=pub.split('\n')
if trail: PL=PL[:-1]
def publine(r): return '|'.join([r['n'],r['br'],';'.join(r['bs']),r['m'],r.get('sc','1:64'),r.get('fam',''),'1','0','0','','','','0'])
PL+=[publine(x['row']) for x in new]
open(OUT+'/catalogue_publish.txt','w',encoding='utf-8',newline='').write('\n'.join(PL)+('\n' if trail else ''))
json.dump({'bundle':'app-%s.js'%name,'ver':ver,'nb':nb,'changed':changed,'rows':[N0,N1],'old':LB,'old_ver':VER0,'old_nb':NB0,'new':[x['row']['n'] for x in new],'skipped':skipped,'dropped_codeless':dropped_nocode},open('build_step1_out.json','w'),indent=1)
print('rows',N0,'->',N1,'bundle app-%s.js ver %s blocks %d changed %s'%(name,ver,nb,changed))
