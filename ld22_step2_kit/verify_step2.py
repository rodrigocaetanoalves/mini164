# Verify site_out_step2 against the base clone. python3 verify_step2.py <repo clone>
import json,os,sys,re,hashlib,csv,shutil,subprocess
from cat import load_site
HERE=os.path.dirname(os.path.abspath(__file__)); ST=sys.argv[1]; OUT=os.path.join(HERE,'site_out_step2')
R=json.load(open(os.path.join(HERE,'build_step2_out.json')))
M={r['old_number']:r['new_number'] for r in csv.DictReader(open(os.path.join(HERE,'step2_renumber_map.csv')))}
ok=0
def check(c,msg):
    global ok
    assert c,msg; ok+=1
# overlay tree
T=os.path.join(HERE,'_overlay'); shutil.rmtree(T,ignore_errors=True); os.makedirs(T+'/p/d')
for f in os.listdir(ST+'/p/d'): os.symlink(os.path.abspath(ST+'/p/d/'+f),T+'/p/d/'+f)
for f in os.listdir(OUT+'/p/d'): os.remove(T+'/p/d/'+f); shutil.copy(OUT+'/p/d/'+f,T+'/p/d/'+f)
shutil.copy(OUT+'/p/'+R['bundle'],T+'/p/'+R['bundle'])
L0,o0,r0,d0,_=load_site(ST,R['base_bundle']); L1,o1,r1,d1,_=load_site(T,R['bundle'])
check(len(r0)==len(r1),'row count'); check(d0==d1,'details identical')
hs=set(R['hidden']); nren=0; nhid=0
for a,b in zip(r0,r1):
    a2=dict(a)
    if a['n'] in M: a2['n']=M[a['n']]; nren+=1
    if a['n'] in hs: a2['hid']=1; nhid+=1
    check(a2==b,('row differs',a['n']))
check(nren==11347 and nhid==437,'rename/hide counts')
check(sum(1 for r in r1 if r.get('hid'))==437,'only 437 hidden')
check(len({r['n'] for r in r1})==len(r1),'unique numbers')
diff=[i for i,(x,y) in enumerate(zip(L0,L1)) if x!=y]; check(len(L0)==len(L1) and len(diff)==2,('bundle lines changed',diff))
live={r['n'] for r in r1}
l3=[l for l in L1 if l.startswith('var PHOTOSRC=')][0]
ca=json.loads(re.search(r'var CAT_ALIAS=(\{.*?\});var CODE_SEEN=',l3).group(1))
for k,v in M.items(): check(ca.get(k)==v,('alias',k))
bad=[(k,v) for k,v in ca.items() if v not in live]
check(not [x for x in bad if x[1] in M or x[0] in M],('alias into renamed number',bad[:5]))
print('aliases whose target is not a live number (pre-existing, not from this change):',len(bad),bad[:5])
check(not any(k in live for k in ca),'alias key is a live number')
p=subprocess.run(['node','--check',OUT+'/p/'+R['bundle']]); check(p.returncode==0,'node --check')
m0=json.load(open(ST+'/p/i.manifest.json')); m1=json.load(open(OUT+'/p/i.manifest.json'))
check(all(m1.get(k)==v for k,v in m0.items()),'old manifest entries kept')
add=set(m1)-set(m0); check(len(add)==R['photos_copied'],'manifest additions')
for k in add:
    b=open(OUT+'/p/i/%s.webp'%k,'rb').read(); check(hashlib.sha256(b).hexdigest()==m1[k][0] and len(b)==m1[k][1],('photo',k))
check(len(os.listdir(OUT+'/p/i'))==len(add),'photo files')
P0=open(ST+'/catalogue_publish.txt').read().split('\n'); P1=open(OUT+'/catalogue_publish.txt').read().split('\n')
check(len(P0)==len(P1),'publish lines')
i0=open(ST+'/index.html').read().split('\n'); i1=open(OUT+'/index.html').read().split('\n')
check(len(i0)==len(i1) and sum(1 for a,b in zip(i0,i1) if a!=b)==1,'index one line')
check(os.path.exists(ST+'/p/'+R['base_bundle']),'old bundle still in repo')
print('checks passed',ok)
shutil.rmtree(T)
