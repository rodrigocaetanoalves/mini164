"""Turn two-shop confirmed rows into a publish csv. Usage: shop_batch.py out.csv Maker [Maker ...]"""
import csv,re,sys,json,collections
ROOT='/Users/rodrigocaetanoalves/Desktop/mini164/'
pub=[l.rstrip('\n').split('|') for l in open(ROOT+'catalogue_publish.txt') if l.strip()]
alnum=lambda s:re.sub(r'[^A-Z0-9]','',s.upper()); norm=lambda s:re.sub(r'[^a-z0-9]','',s.lower())
cat={alnum(p[0]) for p in pub}; catraw={p[0].upper() for p in pub}
ranges={(p[1],p[2],p[4]) for p in pub}; marques={p[3] for p in pub}
sh=json.load(open(ROOT+'builder/src/shelf.json'))['c']
have={(b[0] if b else '',norm(t)) for t,b in zip(sh['t']['v'],sh['bs']['v'])}
MK=['OttOmobile','Otto Mobile','OTTO','Otto','Model Car Group','MCG','GT Spirit','GT-Spirit','Cult Scale Models','Cult Models','LCD Models','LCD','BBR Models','BBR','Minichamps','Corgi','Vanguards','BM Creations','BMC','MotorHelix','Motorhelix','Solido','Norev','Hobby Japan','IXO Models','IXO','Ixo','AUTOart','Autoart','Pop Race','POP RACE','Inno64','INNO64','Inno Models','Tecnomodel','Spark','Schuco','Looksmart','Tarmac Works','Tarmac','Werk83','Kyosho','Almost Real',
 'Motormax','MotorMax','Motor Max','MOTORMAX','Bburago','BBURAGO','Burago','Jada Toys','Jada','JADA','Greenlight','GreenLight','GREENLIGHT','Maisto','MAISTO','Welly','WELLY','NEX','Johnny Lightning','M2 Machines','M2','Auto World','Autoworld','Sun Star','Diecast Masters','Ignition Model','Top Marques','Universal Hobbies','CMC','GCD','DCT','ACME','Tiny','Shadow','TopSpeed','Top Speed','Era Car','TSM','Micro Turbo','Matrix Scale Models','Matrix']
ALIAS={'Mercedes-Benz':['mercedes'],'Volkswagen':['vw','volkswagen'],'Citroën':['citro'],'Land Rover':['land rover','defender','discovery'],'MINI':['mini'],'Škoda':['skoda','škoda'],'Mercedes-AMG':['mercedes','amg'],'Chevrolet':['chevrolet','chevy'],'Rolls-Royce':['rolls'],'Red Bull':['red bull'],'Alfa Romeo':['alfa']}
DROP=re.compile(r'\b(display|show ?case|engine|platforma|castanho|kobber|gris|verde|azul|vermelho|preto|branco|cinzento|amarelo|rouge|noir|bleu|blanc|jaune|weiss|schwarz|rot|grün|blau|gelb|macheta|treinos|vencedor|accessor|figure set|figurine|wheel set|tyre set|decal|trailer and|rallye pack|pack|rali|rallye de|gp d[aeo]|grande pr[eê]mio|motorcycle|motorbike|keychain|key chain|helmet 1|puzzle|kit)\b',re.I)
OKACC=re.compile(r'citroën|škoda|nürburg|röhrl|coupé|rosé|räikkönen|hülkenberg|pérez|bodensee|zürich|jägermeister|séries|huracán|sián|countach',re.I)
def tidy(t,code):
    t=t.replace(code,' ')
    t=re.sub(r'\b1\s?[:/]\s?(12|18|24|32|36|43|64|87)\b(\s*scale)?',' ',t,flags=re.I)
    for m in MK: t=re.sub(r'(^|\s|-)'+re.escape(m)+r'(\s*-)?(?=\s|$)',' ',t)
    t=re.sub(r'\b(diecast|die-cast|resin)?\s*(scale\s*)?model\s*(car|truck)?s?\b',' ',t,flags=re.I)
    t=re.sub(r'\(?\b(pre-?order( 20\d\d)?|new|sealed|limited edition)\b\)?',' ',t,flags=re.I)
    t=re.sub(r'^\s*(Resin|Car|R)\s*-?\d*\s*-\s*','',t); t=re.sub(r'\(\s*Resin\s*\)|\bResin( Cast| Series)?\b|\blicensed\b|\s°','',t,flags=re.I)
    t=re.sub(r'\s+(por|-\w{2})$','',t); t=re.sub(r',\s*\(',' (',t); t=re.sub(r'\(\s*\)','',t)
    t=re.sub(r'\s+',' ',t).strip(' -–|,/'); t=re.sub(r'\s+(by|in|with|and|w/|-|–)$','',t)
    return t
makers=set(sys.argv[2:]); out=[]; why=collections.Counter(); seen=set()
for x in csv.DictReader(open('shops/confirmed_clean.csv')):
    mk=x['maker']; c=x['code']
    if mk not in makers: continue
    if alnum(c) in cat or c in seen: why['held already']+=1; continue
    m=re.match(r'^(.+)\.\d\d$',c.upper())
    if m and m.group(1) in catraw: why['suffix dup']+=1; continue
    if x['is_set'] in('1','yes'): why['set']+=1; continue
    if (x['range'],mk,x['scale']) not in ranges: why['range '+x['range']+' '+x['scale']]+=1; continue
    if x['marque'] not in marques or x['marque'] in('Other','Case'): why['marque']+=1; continue
    t=tidy(x['title_en'],c); al=ALIAS.get(x['marque'],[x['marque'].lower()])
    if not any(a in t.lower() for a in al) or not any(a in x['shop2_title'].lower() for a in al): why['make not in both titles']+=1; continue
    if len(t)<8 or DROP.search(t) or (re.search(r'[àáâãçéèêíóôõúüäößñ]',t.lower()) and not OKACC.search(t)): why['word or language']+=1; continue
    if (mk,norm(t)) in have: why['same title held']+=1; continue
    if t.upper()==t or t.lower()==t: t=' '.join(w if re.search(r'\d',w) or len(w)<=3 else w.capitalize() for w in t.split())
    if len(t)>=84 and not t[-1].isdigit() and t[-1]!=')': t=t.rsplit(' ',1)[0]
    seen.add(c); rs=x['release_state'].lower()
    out.append({'code':c,'brand':mk,'range':x['range'],'series':'','marque':x['marque'],'title':t,'scale':x['scale'],'released':'0' if 'pre' in rs or 'announc' in rs or 'pre-order' in (x['shop1_title']+x['shop2_title']).lower() else '1','photo_url':'','source_url':x['shop1_url'],'source2_url':x['shop2_url']})
w=csv.DictWriter(open(sys.argv[1],'w',newline=''),fieldnames=list(out[0]));w.writeheader();w.writerows(out)
print(len(out),collections.Counter(o['brand'] for o in out).most_common()); print(why.most_common(25))
