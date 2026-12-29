
const DATA=_foldRows(unpackCat(JSON.parse(CAT_SRC)));
const $=s=>document.querySelector(s);


const CUR_INFO={GBP:["en-GB","£"],USD:["en-US","$"],EUR:["de-DE","€"],INR:["en-IN","₹"],
  AUD:["en-AU","A$"],CAD:["en-CA","C$"],JPY:["ja-JP","¥"],SGD:["en-SG","S$"],
  HKD:["en-HK","HK$"],CNY:["zh-CN","¥"],AED:["en-AE","AED"],BRL:["pt-BR","R$"],
  MXN:["es-MX","MX$"],ZAR:["en-ZA","R"],NZD:["en-NZ","NZ$"],CHF:["de-CH","CHF"],
  SEK:["sv-SE","kr"],PLN:["pl-PL","zł"],THB:["th-TH","฿"],MYR:["ms-MY","RM"],
  PHP:["en-PH","₱"]};
let CUR="GBP";
try{ const c=localStorage.getItem("mgt-cur"); if(c && RATES.rates[c]) CUR=c; }catch(_){}
function rateFor(c){ return (RATES.rates && RATES.rates[c]) || 1; }
/* Money boxes show the stored pound figure in the member's currency, the same
   way "Most you would pay" already does. A typed figure is divided by that
   rate and stored in pounds to 2 places. Storage stays GBP. */
function moneyBox(v){
  if(v==null || v==="") return "";
  const n = +v;
  if(!Number.isFinite(n)) return "";
  return (n * rateFor(CUR)).toFixed(2);
}
/* WHAT A TYPED AMOUNT MEANS (29 Dec 2026). The money boxes were type="number", which in most
   browsers drops a comma as it is typed: 6,99 was saved as 699. They are text boxes now and every
   one is read here. 6,99 and 6.99 are both 6.99; 1,234.56 and 1.234,56 are both 1234.56.
   undefined is an empty box. NaN is anything that could be read two ways (1,234) or is not a
   price: moneyRefused() says so and nothing is saved. A number already stored passes unchanged. */
function moneyTyped(v){
  if(v==null) return undefined;
  if(typeof v === "number") return v;
  const s = String(v).normalize("NFKC").replace(/\p{Sc}/gu, "").replace(/[\u2019']/g, " ").trim().replace(/\s+/g, " ");
  if(s==="") return String(v).trim()==="" ? undefined : NaN;
  if(/^\d+$/.test(s)) return +s;
  let m = /^(\d*)[.,](\d*)$/.exec(s);
  if(m && (m[1] || m[2]))                                    // one mark: pence, unless it could be thousands
    return (m[2].length===3 && !/^0*$/.test(m[1])) ? NaN : +((m[1]||"0") + "." + (m[2]||"0"));
  m = /^(\d{1,3}(?:([., ])\d{3})(?:\2\d{3})*|\d{1,2}(?:,\d{2})*,\d{3})(?:([.,])(\d{1,2}))?$/.exec(s);
  if(!m || (m[3] && m[1].includes(m[3]))) return NaN;        // thousands, and pence after the other mark
  return +(m[1].replace(/[., ]/g, "") + "." + (m[4] || "0"));
}
const MONEY_UNCLEAR = "That price is not clear, so it was not saved. Type it like 6.99 or 1234.56";
function moneyRefused(el){                                   // true, with a message, when a box cannot be read
  if(!el) return false;
  const bad = el.value !== el.defaultValue && Number.isNaN(moneyTyped(el.value));
  if(bad){ el.setAttribute("aria-invalid", "true"); if(typeof toast === "function") toast(MONEY_UNCLEAR, "bad", 6000); }
  else el.removeAttribute("aria-invalid");
  return bad;
}
function moneyAllClear(root){                                // before a Save button saves anything
  const bad = [...root.querySelectorAll("input[data-money]")].filter(moneyRefused);
  if(bad.length) bad[0].focus();
  return !bad.length;
}
function moneyFromBox(v){
  const n = moneyTyped(v);
  if(!Number.isFinite(n)) return undefined;
  return +(n / rateFor(CUR)).toFixed(2);
}
/* A typed price is kept as typed in pa/pc (paid) and va/vc (worth). pd and v
   stay the pound figures, converted once at save. While the member's currency
   is the typed currency, the box shows the typed amount exactly. */
function typedAmount(v){
  if(v==null || v==="") return "";
  const n = +v;
  if(!Number.isFinite(n)) return "";
  return String(n);
}
function moneyPaidBox(rec){
  if(!rec) return "";
  if(rec.pa!=null && rec.pc && rec.pc===CUR) return typedAmount(rec.pa);
  if(rec.pd!=null && rec.pd!=="") return moneyBox(rec.pd);
  return "";
}
function moneyWorthBox(rec){
  if(!rec) return "";
  if(rec.va!=null && rec.vc && rec.vc===CUR) return typedAmount(rec.va);
  if(rec.v!=null && rec.v!=="") return moneyBox(rec.v);
  return "";
}
function clearPaidTyped(rec){
  if(!rec) return;
  delete rec.pd; delete rec.pa; delete rec.pc;
}
function clearWorthTyped(rec){
  if(!rec) return;
  delete rec.v; delete rec.va; delete rec.vc;
}
function setPaidTyped(rec, typed){
  if(!rec) return;
  if(typed==null || String(typed).trim()===""){ clearPaidTyped(rec); return; }
  const n = moneyTyped(typed);
  if(Number.isNaN(n)) return;                                // unclear: what was there stays
  if(!Number.isFinite(n) || n<0){ clearPaidTyped(rec); return; }
  rec.pa = n;
  rec.pc = CUR;
  rec.pd = moneyFromBox(n);
}
function setWorthTyped(rec, typed){
  if(!rec) return;
  if(typed==null || String(typed).trim()===""){ clearWorthTyped(rec); return; }
  const n = moneyTyped(typed);
  if(Number.isNaN(n)) return;
  if(!Number.isFinite(n) || n<0){ clearWorthTyped(rec); return; }
  rec.va = n;
  rec.vc = CUR;
  rec.v = moneyFromBox(n);
}
function carryPriceFields(dst, src){
  if(!dst || !src) return dst;
  if(src.pd!=null) dst.pd = src.pd;
  if(src.pa!=null) dst.pa = src.pa;
  if(src.pc) dst.pc = src.pc;
  if(src.v!=null) dst.v = src.v;
  if(src.va!=null) dst.va = src.va;
  if(src.vc) dst.vc = src.vc;
  return dst;
}
/* Start from the stored copy so a save writes back every key the panel does
   not edit: shop, where it is kept, who it is loaned to, and any key added later. */
function keepCopy(c){
  return Object.assign({}, c && typeof c === "object" ? c : {c:"", x:""});
}
function moneyInCurrency(amount, cur){
  const c = cur || CUR || "GBP";
  const [loc] = CUR_INFO[c] || ["en-GB"];
  const zero = c==="JPY";
  try{
    return (+amount).toLocaleString(loc,{style:"currency",currency:c,
      minimumFractionDigits:zero?0:2,maximumFractionDigits:zero?0:2});
  }catch(e){
    return (CUR_INFO[c]?CUR_INFO[c][1]:c+" ")+(+amount).toFixed(zero?0:2);
  }
}
function privTyped(amount, cur){
  return moneyHidden ? MONEY_MASK : moneyInCurrency(amount, cur);
}
function paidBits(d){
  if(!d || !d.o) return [];
  const row = {pd:d.pd, pa:d.pa, pc:d.pc};
  if(!cpList(d)) return (num(d.pd) || d.pa!=null) ? [row] : [];
  const out=[]; let usedRow=false;
  for(const c of cpList(d)){
    if(c && ((c.pd!=null && num(c.pd)!=null) || c.pa!=null)) out.push(c);
    else if(!usedRow && (num(d.pd) || d.pa!=null)){ out.push(row); usedRow=true; }
  }
  return out;
}
function typedPaidSum(d){
  const bits = paidBits(d);
  if(!bits.length) return null;
  if(!bits.every(b => b && b.pa!=null && b.pc===CUR)) return null;
  return bits.reduce((s,b)=>s+(+b.pa),0);
}
function ownPaidText(d){
  const typed = typedPaidSum(d);
  if(typed!=null) return privTyped(typed, CUR);
  const gbpPaid = paidOf(d);
  return gbpPaid ? priv(gbpPaid) : "";
}
function worthBits(d){
  if(!d || !d.o) return [];
  if(!cpList(d)) return (d.va!=null || (d.user && d.v)) ? [{v:d.v, va:d.va, vc:d.vc}] : [];
  const out=[];
  for(const c of cpList(d)){
    if(c && (c.va!=null || (c.v!=null && num(c.v)!=null))) out.push(c);
    else return [];
  }
  return out;
}
function typedWorthSum(d){
  const bits = worthBits(d);
  if(!bits.length) return null;
  if(!bits.every(b => b && b.va!=null && b.vc===CUR)) return null;
  return bits.reduce((s,b)=>s+(+b.va),0);
}
function ownWorthText(d){
  const typed = typedWorthSum(d);
  if(typed!=null) return privTyped(typed, CUR);
  const gbpWorth = valOf(d);
  return gbpWorth ? priv(gbpWorth) : "";
}
function copyPaidText(cp){
  if(!cp) return "";
  if(cp.pa!=null && cp.pc===CUR) return moneyInCurrency(cp.pa, CUR);
  if(cp.pd!=null && num(cp.pd)!=null) return money(num(cp.pd));
  return "";
}
function paidSource(d){
  if(!d) return null;
  const cps = cpList(d);
  if(cps){
    const hit = cps.find(c => c && ((c.pd!=null && num(c.pd)!=null) || c.pa!=null));
    if(hit) return hit;
  }
  return d;
}
function worthSource(d){
  if(!d) return null;
  const cps = cpList(d);
  if(cps){
    const hit = cps.find(c => c && (c.va!=null || (c.v!=null && num(c.v)!=null)));
    if(hit) return hit;
  }
  if(d.va!=null || d.vc) return d;
  if(d.user && d.v) return d;
  return d;
}


function money(v, from){
  if(v==null) return "—";
  const src = from || RATES.base;
  const inBase = src===RATES.base ? v : v/rateFor(src);
  const out = inBase * rateFor(CUR);
  const [loc] = CUR_INFO[CUR] || ["en-GB"];
  const zero = CUR==="JPY";
  try{
    return out.toLocaleString(loc,{style:"currency",currency:CUR,
      minimumFractionDigits:zero?0:2,maximumFractionDigits:zero?0:2});
  }catch(e){
    return (CUR_INFO[CUR]?CUR_INFO[CUR][1]:CUR+" ")+out.toFixed(zero?0:2);
  }
}
 
function shopMoney(v, cur){
  const c = cur || "GBP";
  const [loc] = CUR_INFO[c] || ["en-GB"];
  try{ return v.toLocaleString(loc,{style:"currency",currency:c,
        minimumFractionDigits:2,maximumFractionDigits:2}); }
  catch(e){ return c+" "+v.toFixed(2); }
}
const gbp=money;                       



const MONEY_KEY  = "m164-money-private";


const MONEY_MASK = "\u2022\u2022\u2022\u2022\u2022\u2022";
let moneyHidden = false;


try{ moneyHidden = localStorage.getItem(MONEY_KEY) === "1"; }catch(_){}


try{
  if(typeof SUPA === "object" && SUPA && localStorage.getItem("m164-session")) moneyHidden = true;
}catch(_){}


function priv(v, from){ return moneyHidden ? MONEY_MASK : money(v, from); }
 
function privAmt(s){ return moneyHidden ? MONEY_MASK : s; }


function privIf(s, instead){ return moneyHidden ? (instead || "") : s; }
function moneyIsPrivate(){ return moneyHidden; }



function savePref(k, v){
  if(typeof window.setPref === "function"){ window.setPref(k, v); return; }
  try{ localStorage.setItem(k, v); }catch(_){}
}



 


function heldBack(d){
  return !!d && (!!d.hid || !!d.vof) && !(d.o || d.w || d.q || d.pd || d.user);
}
function isRelease(d){ return !!d && !d.k && !d.xc && !heldBack(d); }


function isMineable(d){ return !!d && !d.k && !heldBack(d); }
 
function countsAsCar(d){ return isRelease(d) || isCommitted(d); }


var _held164 = null;
function forget164(){ _held164 = null; }
function launch164(){
  if(_held164 === null) _held164 = DATA.some(d => d.hid && !d.vof);
  return _held164;
}
function isOwned(d){ return !!d && d.o === 1 && isMineable(d); }
function isIncoming(d){ return !!d && d.o === 2 && isMineable(d); }
function isCommitted(d){ return isOwned(d) || isIncoming(d); }
 
function piecesIn(list){ return list.reduce((s, d) => s + qtyOf(d), 0); }



function priceSource(d){
  if(!d || !paidOf(d)) return "none";
  

  if(d.pdk === "retail") return "retail";
  if(d.src === "RRP") return "retail";
  if(typeof RRP === "object" && RRP && RRP[d.n]) return "retail";
  return "receipt";
}
 
function paidReceipt(d){ return priceSource(d) === "receipt" ? paidOf(d) : 0; }
 
function paidRetail(d){ return priceSource(d) === "retail" ? paidOf(d) : 0; }



function ownedIn(list){ return (list || DATA).filter(isOwned); }
function incomingIn(list){ return (list || DATA).filter(isIncoming); }
function releasesIn(list){ return (list || DATA).filter(isRelease); }


function totalPaidOwned(list){ return ownedIn(list).reduce((s, d) => s + paidReceipt(d), 0); }
function totalPaidIncoming(list){ return incomingIn(list).reduce((s, d) => s + paidReceipt(d), 0); }
function totalRetailStandIn(list){ return ownedIn(list).reduce((s, d) => s + paidRetail(d), 0); }
function receiptCount(list){ return ownedIn(list).filter(d => paidReceipt(d) > 0).length; }
function retailCount(list){ return ownedIn(list).filter(d => paidRetail(d) > 0).length; }
function noPriceCount(list){ return ownedIn(list).filter(d => !paidOf(d)).length; }


let view="all", q="", marque="", sort="num", relOnly=false, chaseOnly=false, chaseMade=false, chaseHunt=false, showCanc=true, line="__all";    
let brand="__all";   


var PIN_KEY = "m164-pins";


var PIN_DEFAULT = ["TSM Model", "Tarmac Works"];
let collabOnly=false;  




var scalePick = new Set();


var scaleShowAll = false;
var scalesFor = "", scalesWait = 0;      // the view the scale counts were last made for


let noPreowned=false, noBoxes=false;
let excGroup="";     

let total,ownedA,onordA,mine,owned,onord,buyable,sealed,totVal,totPaid,withPaid,paidVal,dupA,dupes,dupeCopies;


var _scopeList = null, _scopeKey = "";


var _dataStamp = 0;
function touchedData(){ _dataStamp++; _scopeList = null; _scopeKey = ""; }


function _setKey(x){
  return (x && typeof x.size === "number") ? [...x].sort().join("\u0001") : "";
}
function _scopeKeyNow(){
  

  try{
    return [_dataStamp, brand, line, DATA.length,
            _setKey(collects), _setKey(rarPick),
            _setKey(segPick), _setKey(attrPick)].join("\u0000");
  }catch(e){
    return "";
  }
}
function scopeNow(){
  const k = _scopeKeyNow();
  if(k && _scopeList && _scopeKey === k) return _scopeList;
  _scopeList = DATA.filter(d => inLine(d) && !heldBack(d));
  _scopeKey = k;            
  return _scopeList;
}
function recount(){
  

  const P=scopeNow();
  
  
  
  

  const C=[];
  ownedA=[]; onordA=[]; mine=[]; dupA=[]; withPaid=[];
  buyable=0; sealed=0; dupeCopies=0; totVal=0; totPaid=0; paidVal=0;
  

  let nChaseHeld=0, nChaseMade=0, nCancelled=0, nCollab=0;
  for(const d of P){
    
    if(d.sh.length && !d.o) buyable++;
    if(copiesOf(d).some(c=>/chase/i.test(c.x||""))) nChaseHeld++;
    if(d.chase) nChaseMade++;
    if(d.xc) nCancelled++;
    if(d.cb || brandsOf(d).length>1) nCollab++;
    if(d.k || (d.xc && !d.o)) continue;   
    C.push(d);
    if(d.o===1) ownedA.push(d);
    else if(d.o===2) onordA.push(d);
    if(d.c==="SEALED") sealed++;
    

    const q=qtyOf(d);
    if(q>1){ dupA.push(d); dupeCopies+=q-1; }
    

    if(!isOwned(d)) continue;
    mine.push(d);
    const v=valOf(d);
    totVal+=v;
    

    

    const pd=paidReceipt(d);
    if(pd>0){ withPaid.push(d); paidVal+=v; totPaid+=pd; }
  }
  total=C.length;
  owned=ownedA.length; onord=onordA.length;
  dupes=dupA.length;
  

  const scope = line!=="__all" ? line : (brand!=="__all" ? brand : "");
  

  const official = !!scope && (typeof OFFICIAL_RANGES === "object" && OFFICIAL_RANGES)
                   && OFFICIAL_RANGES.indexOf(scope) > -1;
  const hasCat = C.some(d=>!d.o);          
  

  const completable = (!!scope && (official || hasCat)) || (line==="__all" && brand==="__all" && hasCat);
  /* Start-up: until the member's own cars have come from the account, and until today's shop prices have arrived, the figures that depend on them show a quiet placeholder instead of an old number that is about to change. */
  let _mineWait=false, _priceWait=false;
  try{ _mineWait = typeof SUPA==="object" && !!SUPA && !!SUPA.url && (syncState==="connecting" || (!window.__M164_SYNC_SEEN && !!localStorage.getItem("m164-session"))); }catch(e){}
  try{ _priceWait = !PRICES_READY; }catch(e){}
  const _ph="\u2026";
  $("#kpis").innerHTML=[
    ["",line==="__all"?"Models tracked":(completable?"Catalogue":"In your collection"),
        (completable||line==="__all")?total.toLocaleString():(_mineWait?_ph:owned)],
    ["own","Owned",_mineWait?_ph:owned],["ord","On order",_mineWait?_ph:onord],
    ["buy","Buyable now",(_priceWait||_mineWait)?_ph:buyable.toLocaleString()],
    ["dup","Duplicates",dupes],
    ["","Value",_mineWait?_ph:priv(totVal)]
  ].filter(([k])=>k!=="dup"||(dupes>0&&!_mineWait)).map(([k,l,v])=>{
      const tab={own:"own",ord:"order",buy:"buy",dup:"dupe"}[k] || (l==="Value"?"value":"");
      return `<div class="kpi ${k}${tab?" tap":""}"${tab?` data-tab="${tab}" role="button" tabindex="0" title="Show them"`:""}><b>${v}</b><i>${l}</i></div>`;
    }).join("");
  

  KPI_DEFAULT=$("#kpis").innerHTML;
  if(typeof destKpis==="function"){ const h=destKpis(); if(h) $("#kpis").innerHTML=h; }
  

  $("#kpis").onclick = e => {
    const k=e.target.closest(".kpi.tap"); if(!k) return;
    const t=k.dataset.tab;
    const btn=$("#tabs").querySelector(`[data-v="${t}"]`);
    if(!btn) return;
    [...$("#tabs").children].forEach(x=>x.classList.toggle("on",x===btn));
    view=t; render(); window.scrollTo({top:0,behavior:"smooth"});
  };
  $("#kpis").onkeydown = e => { if(e.key==="Enter"||e.key===" "){ const k=e.target.closest(".kpi.tap"); if(k){ e.preventDefault(); k.click(); } } };
  

  const dupBtn = $("#tabs") && $("#tabs").querySelector('[data-v="dupe"]');
  if(dupBtn){
    dupBtn.hidden = dupes===0;
    if(dupes===0 && view==="dupe"){
      view="all";
      [...$("#tabs").children].forEach(x=>x.classList.toggle("on",x.dataset.v==="all"));
    }
  }
  const bar=document.querySelector("#pa")?.parentNode?.parentNode;
  if(completable){
    if(bar) bar.style.display="";
    $("#pa").style.width=owned/total*100+"%"; $("#pb").style.width=onord/total*100+"%";
    

    $("#ppct").textContent=(owned/total*100).toFixed(1)
      + (official ? "% complete" : !scope ? "% of everything on file" : "% of the list")
      + (onord?` \u00b7 ${((owned+onord)/total*100).toFixed(1)}% with what is on the way`:"");
    const head = `${owned} owned${onord?" + "+onord+" on the way":""}, of ${total.toLocaleString()}`;
    $("#ptext").textContent = !scope
      ? head + ` cars on file across every catalogue. A car in two catalogues is counted once here, so this is fewer than the catalogues added together.`
      : official
      

      ? head + ` in the manufacturer's catalogue`
        

        + ((typeof gapsFor==="function" && gapsFor(scope)
            && !(typeof collects === "object" && collects && collects.size))
           ? `. ${gapsFor(scope)} numbers in the sequence were never issued, so they are gaps in the numbering, not cars you are missing.` : "")
      

      

      

      : isCross(scope)
      ? head + ` releases ${brand} put its name on with ${crossMaker(scope)}. They carry ${crossMaker(scope)}'s number and sit in its range; ${brand} is on the box too, so they are here as well. One release, counted once overall.`
      : (line==="__all" && COMPILED["#"+scope])
      ? head + ` ${scope} ` + COMPILED["#"+scope]
      : COMPILED[scope]
      ? head + ` ${scope} ` + COMPILED[scope]
      

      : COMPILED[String(scope).replace(/ 1\/\d+$/, "")]
      ? head + ` ${scope} ` + COMPILED[String(scope).replace(/ 1\/\d+$/, "")]
      

      : (_MEMBERS[scope] && _MEMBERS[scope].length)
      ? head + ` releases across the ${_MEMBERS[scope].length} catalogues ${scope} runs: `
        + _MEMBERS[scope].slice().sort((a,b)=>a.localeCompare(b)).join(", ")
        + `. Each numbers its own releases, so this is those lists added together rather than one maker's catalogue; pick a range above for a figure against the numbering it belongs to.`
      : head + ` ${scope} models your shops list. ${scope} publishes no full back catalogue, so this is what is findable, not everything ever made.`;
  }else{
    $("#pa").style.width="0%"; $("#pb").style.width="0%";
    $("#ppct").textContent="no completion target";
    $("#ptext").textContent = scope===""
      ? `${owned} owned + ${onord} on the way across every catalogue, worth about ${priv(totVal)}. Each car is counted once here however many catalogues it belongs to. Pick a catalogue above for a completion figure.`
      : isCross(scope)
      ? `${owned} of the releases ${brand} put its name on with ${crossMaker(scope)}, worth about ${priv(totVal)}.`
      : `${owned} models, worth about ${priv(totVal)}. These lines have no published catalogue, so there is no honest percentage to show.`;
  }
  

  paintScopeChrome();
  if(typeof paintNav==="function"){ paintNav(); paintDrawerCard(); paintHero();
 
queuePhotos(); }
   
  const chip=$("#chaseonly");
  if(chip){ chip.textContent = nChaseHeld ? `Chases you hold (${nChaseHeld})` : "Chases you hold";
            chip.style.opacity = nChaseHeld ? "" : ".45"; }
  const ct=$("#canctoggle");
  if(ct){ ct.style.display = nCancelled?"":"none"; ct.textContent = `Hide cancelled (${nCancelled})`; }
  const ce=$("#chaseexists");
  if(ce){ ce.textContent = nChaseMade ? `Has a chase (${nChaseMade})` : "Has a chase";
          ce.style.opacity = nChaseMade ? "" : ".45"; }
  const cc=$("#collabonly");
  if(cc){ cc.style.display = nCollab ? "" : "none";
          cc.textContent = `Collaborations (${nCollab})`; }
}

function shopN(){ const S=new Set(); for(const d of DATA){ for(const r of d.sh||[]) S.add(r[0]); for(const r of d.shx||[]) S.add(r[0]); } return S.size; }
const SHOP_CK={}; let SHOP_CK_LOADED=false; const SHOP_UNDATED_FALLBACK=new Set(["Gadsby's"]);
function shopUndated(nm){ return SHOP_CK_LOADED ? (nm in SHOP_CK && !SHOP_CK[nm]) : SHOP_UNDATED_FALLBACK.has(nm); }   






const LINES=["Mini GT","Kaido House","QubeCarz","Accessories","Mini GT Promotional","BBR"];





const _brandsCache = new WeakMap();
function brandsOf(d){
  if(d && typeof d === "object"){
    const hit = _brandsCache.get(d);
    if(hit && hit.bs === d.bs && hit.br === d.br) return hit.v;
  }
  

  const b=d&&d.bs;
  let out;
  if(Array.isArray(b)){
    const clean=b.filter(x=>typeof x==="string" && x.trim()).map(x=>x.trim());
    if(clean.length) out=[...new Set(clean)];
  }
  if(!out) out=[ (d && typeof d.br==="string" && d.br.trim()) || "Other" ];
  if(d && typeof d === "object") _brandsCache.set(d, {bs:d.bs, br:d.br, v:out});
  return out;
}


const _GROUP_OF = (typeof BRAND_GROUP === "object" && BRAND_GROUP) ? BRAND_GROUP : {};


const _MEMBERS = {};
Object.keys(_GROUP_OF).forEach(m => {
  (_MEMBERS[_GROUP_OF[m]] = _MEMBERS[_GROUP_OF[m]] || []).push(m);
});


function brandKeys(d){
  const bs = brandsOf(d);
  let gs = null;
  for(const b of bs){ const g = _GROUP_OF[b]; if(g){ (gs = gs || new Set()).add(g); } }
  return gs ? bs.concat([...gs]) : bs;
}




let BRANDS=[];
function refreshBrands(){
  const c={};
  DATA.forEach(d=>{ if(heldBack(d)) return;
                    brandKeys(d).forEach(b=>{ c[b]=(c[b]||0)+1; }); });
  

  

  const pin = (typeof pinnedBrands === "function") ? pinnedBrands() : [];
  const rank = b => { const i = pin.indexOf(b); return i < 0 ? pin.length : i; };
  

  const house = b => _GROUP_OF[b] || b;
  const depth = b => (_GROUP_OF[b] ? 1 : 0);
  BRANDS=Object.keys(c).sort((a,b)=>
      rank(a)-rank(b)
      || house(a).localeCompare(house(b))
      || depth(a)-depth(b)
      || a.localeCompare(b));
  if(brand!=="__all" && BRANDS.indexOf(brand)<0) brand = BRANDS[0] || "__all";
  return BRANDS;
}
refreshBrands();


const TW_LINES=["HOBBY64","HOBBY64+","HOBBY43","GLOBAL64","ROAD64","TRUCKS64","COLLAB64","SPECIAL EDITION","Tarmac Works 1/18"];
const PR_LINES=["Pop Race","Pop Race Enigma","Pop Race Dark Chrome","XCarToys"];


const SP_LINES=["Schuco","PARA64"];


const B6_LINES=["Inno64","Sparky","Kyosho","Bburago"];






const IXO_LINES=["IXO Truck Cabs","IXO Road Cars","IXO America Semi Trucks",
  "IXO America Trucks and Trailers","IXO America Pick-ups","IXO America Cars",
  "IXO America Road Cars","IXO America INDYCAR",
  "IXO Models","IXO America","IXO Buses","IXO Camping Cars","IXO Classic Rally Cars",
  "IXO Classic Road Cars","IXO Dumper Trucks","IXO Ferrari Collection","IXO Fire Trucks",
  "IXO Formula 1","IXO La Storia Collection","IXO Le Mans Classic","IXO Le Mans Modern",
  "IXO Le Mans Winners","IXO Modern GT Cars","IXO Modern Rally Cars","IXO Modern Road Cars",
  "IXO Museum","IXO Racing Cars","IXO Rally Cars","IXO Tractors","IXO Trailers","IXO Trucks",
  "IXO Trucks and Trailers",
  

  "IXO Road Cars 1/18","IXO Truck Cabs 1/43"];


const TOMICA_LINES=["Tomica","Tomica Long Type","Tomica Premium","Tomica Premium unlimited",
  "Tomica Limited","Tomica Limited Vintage","Tomica Limited Vintage NEO","Dream Tomica",
  "Disney Tomica","Cars Tomica","Tomica Foreign","Tomica Asia Limited","Tomica Shop",
  "Tomica Event Models",
  "Tomica Limited Vintage 43","Tomica Ebbro","Tomica World","Tomica Job Raver","Tomica Tunes",
  "Tomica Plus","First Tomica","Tomica Premium Racing"];


const HW_LINES=["Mainline","Mainline series","Car Culture","Fast & Furious","Pop Culture",
  "Boulevard","Team Transport","Retro Entertainment","Formula 1","Forza","Red Line Club",
  "Elite 64","Conventions","Flying Customs","Vintage Racing Club",
  "Hot Wheels id","Celebrations","Batman","Themed Automotive","Seasonal","HWC","Monster Trucks","Character Cars","Multi-packs",
  "Assortment cases","Other"];


const COMPILED={};
TW_LINES.concat(["Tarmac Works"]).forEach(k=>COMPILED[k]=
  "releases on file, from Tarmac Works' own store, the Tarmac Works wiki and two shops. Tarmac Works publishes no full back catalogue, so a few older releases may be missing."
);
PR_LINES.concat(["Pop Race","XCarToys"]).forEach(k=>COMPILED[k]=
  "releases on file, from six shops. Neither maker publishes a back catalogue, so this is what the shops list, not everything ever made."

);
COMPILED["Schuco"]=
  "releases on file, from Schuco's own listings and two shops, at 1:64 and Schuco's other scales. Schuco publishes no back catalogue, so this is not everything it has made."

;
COMPILED["PARA64"]=
  "releases on file, from Paragon's own pages and two shops. Most cars come in left- and right-hand drive under two numbers, and both are counted."

;
COMPILED["Inno64"]=
  "releases on file, from the shops, each with Inno64's own IN64 code. Inno64 publishes no back catalogue, so this is what is on sale or was recently."

;




const OCT9_SHOPS_ONLY=["LCD Models","PGM","FuelMe","DMH","One Model","YM Model",
  "Cars' Lounge","Looksmart","GFCC","Stance Hunters","Street Weapon","Racing Champions",
  "DCT","Triple9","Tecnomodel","Neo Scale Models","JKM","PosterCars"];
OCT9_SHOPS_ONLY.forEach(k=>COMPILED[k]=
  "releases on file, from specialist shops. This maker publishes no back catalogue, so this is what the shops carry, and every row names its shop."

);
 
COMPILED["GCD"]=
  "releases on file, from five shops, each with GCD's own KS- number. GCD publishes no back catalogue, so this is what the shops carry."


;
COMPILED["Hobby Japan"]=
  "releases on file, from six shops. Hobby Japan's Minicar Project line is included under the maker's name."

;
COMPILED["CM Model"]=
  "releases on file, from six shops. Not to be confused with Classic Metal Works, ICM or DCM."
;
COMPILED["BM Creations"]=
  "releases on file, from five shops. Not to be confused with B-Model.";
COMPILED["The Laboratory"]=
  "releases on file, from one shop. Joint releases with ZONZO are not included, because it is not clear which maker numbered them."
;
 
COMPILED["Make Up"]=
  "releases on file, from one shop. Make Up Co., Ltd of Japan makes mostly 1:43 and 1:18 resin models; its Eidolon, Vision and Titan64 lines are included under the maker's name."





;


COMPILED["Car-Nel"]=
  "releases, from the maker Hiko Seven's own site: 154 at 1:43 and 49 at 1:64. Most names are Japanese and are shown as the maker wrote them."




;
COMPILED["Modeler's"]=
  "releases on file, from one shop. Thirteen are two-car Initial D boxes, counted as boxes rather than single cars."

;
COMPILED["Error 404"]=
  "releases on file, from one shop, which lists the maker as 404ERROR. The maker publishes no back catalogue."


;


COMPILED["Maisto"]=
  "releases on file, from three shops. Maisto's own catalogue has not been added yet, so this is a large sample, not the whole range."
;
COMPILED["American Diorama"]=
  "releases on file, from four shops. The maker's own catalogue has not been added yet, so this is a sample, and most of the range is figures and accessories."

;
COMPILED["Sparky"]=
  "1:64 releases on file. Sparky is Spark's 1:64 range, numbered with a Y code. There is no Sparky back catalogue, so this is what the shops list."

;
COMPILED["Spark"]=
  "1:43 resin models, from Spark's own catalogue, numbered with an S code. Spark lists current stock, so older models may be missing."

;
COMPILED["#Spark"]=
  "releases across Spark's two ranges: the 1:43 resin line (S codes) and Sparky, its 1:64 line (Y codes)."

;


COMPILED["Bburago 1/64"]=
  "road cars, from Bburago's own 2025 and 2026 catalogues (assortment 18-59000). Anything dropped before 2025 is not here."


;
COMPILED["Bburago 1/64 Race"]=
  "licensed racing models, from Bburago's own 2026 catalogue and shop. This is what Bburago sells today, not every racing model it has made."


;





const IXO_RESEARCH_LINES=["IXO Buses","IXO Camping Cars","IXO Classic Rally Cars",
  "IXO Classic Road Cars","IXO Dumper Trucks","IXO Ferrari Collection","IXO Fire Trucks",
  "IXO Formula 1","IXO La Storia Collection","IXO Le Mans Classic","IXO Le Mans Modern",
  "IXO Le Mans Winners","IXO Modern GT Cars","IXO Modern Rally Cars","IXO Modern Road Cars",
  "IXO Museum","IXO Racing Cars","IXO Rally Cars","IXO Tractors","IXO Trailers","IXO Trucks",
  "IXO Trucks and Trailers"];
IXO_RESEARCH_LINES.forEach(k=>COMPILED[k]=
  "releases in this section of IXO's own catalogue. IXO lists current stock and moves models between sections, so older releases may be missing."

);



COMPILED["Trends Hobby"]=
  "releases on file, from the catalogue of Herpa, its distributor. Trends Hobby publishes no catalogue of its own, so a few cars the shops list may be missing."



;



["Tiny City","Tiny City 1/12","Tiny City 1/18","Tiny City 1/32","Tiny City 1/35",
 "Tiny City 1/43","Tiny City 1/50","Tiny City 1/64","Tiny City 1/72","Tiny City 1/76",
 "Tiny City 1/87","Tiny City 1/110","Tiny City 1/120","Tiny City 1/144","Tiny City 1/260",
 "Tiny City 1/375"].forEach(k=>COMPILED[k]=
  "releases at this scale, from Tiny's own catalogue. Scenery and figure sets are not included because they are not vehicles."



);



["Auto World","Johnny Lightning","First Gear","MotorHelix","Micro Turbo","Kengfai",
 "Kilo Works","Model 1","Werk83","Vitesse","GMP"].forEach(k=>COMPILED[k]=
  "releases on file, from the maker's own catalogue on 30 September 2026. It lists what is on sale now, so discontinued models are not here."



);



["Diecast Masters","Diecast Masters High Line","Diecast Masters Core Classics",
 "Diecast Masters Play & Collect","Diecast Masters HO Series","Diecast Masters Weathered",
 "Diecast Masters Vintage"].forEach(k=>COMPILED[k]=
  "releases in this line, from Diecast Masters' own catalogue on 30 September 2026. Most Diecast Masters models are 1:50 construction machines made under licence from Caterpillar."


);



["Signature Series","Presidential Series"].forEach(k=>COMPILED[k]=
  "releases in this series, from Lucky Die Cast's own catalogue on 30 September 2026. The rest of the brand is under Road Signature."
);
COMPILED["Road Signature"]=
  "releases on file, from Lucky Die Cast's own catalogue on 30 September 2026. Road Signature is the main line; Signature Series and Presidential Series have their own ranges."


;



["Shelby Collectibles","Shelby Collectibles 1/18","Shelby Collectibles 1/64"]
 .forEach(k=>COMPILED[k]=
  "releases at this scale, as ACME, the distributor, lists them. Shelby Collectibles publishes no catalogue of its own, so older models may be missing."


);
["Whelart","Whelart 1/18","Whelart 1/64"].forEach(k=>COMPILED[k]=
  "releases at this scale, from Whelart's own catalogue on 30 September 2026. This is everything that catalogue listed."

);






COMPILED["Ignition Model"]=
  "releases on file, from Ignition Model's own line-up, IG0001 onwards, with the scale the maker states."

;



COMPILED["Norev"]=
  "releases on file, from Norev's own catalogue. Norev's own ranges are not split out yet, so everything is in one list."

;

COMPILED["GT Spirit"]=
  "releases on file, from GT Spirit's own catalogue on 30 September 2026, including the 1:8 and 1:12 models."

;

["ACME","ACME Muscle Cars","ACME Dragsters","ACME Trading Company"].forEach(k=>COMPILED[k]=
  "releases in this line, from ACME's own catalogue on 30 September 2026. Muscle Cars and Dragsters are ACME's own lines; everything else is under the brand."


);

 



["Oxford Diecast","Oxford Diecast 1/18","Oxford Diecast 1/43","Oxford Diecast 1/76",
 "Oxford Diecast 1/87","Oxford Diecast 1/120","Oxford Diecast 1/148"].forEach(k=>COMPILED[k]=
  "releases at this scale, from Oxford Diecast's own store. Models Oxford no longer sells are not here."

);





COMPILED["HKM"]=
  "releases on file. HKM publishes no catalogue or product codes, so each number here is built from the model and the colour, and the list comes from collectors and shops."



;

COMPILED["Welly"]=
  "releases on file, from Welly's own catalogue. Most are built to fit a box rather than to a scale, so where Welly states no scale the card says so."


;



["Kinsmart","Kinsfun"].forEach(k=>COMPILED[k]=
  "releases in this line, from Kinsmart's own catalogue. Kinsfun is Kinsmart's sister brand. Most are sold by size in inches, so where no scale is stated the card says so."


);

["Peako","M2 Machines"].forEach(k=>COMPILED[k]=
  "releases on file, from the maker's own catalogue. Both makers produce far more than this; only what their own catalogue listed is here."


);



["Minichamps","Minichamps 1/2","Minichamps 1/6","Minichamps 1/8","Minichamps 1/12",
 "Minichamps 1/18","Minichamps 1/20","Minichamps 1/24","Minichamps 1/32","Minichamps 1/35",
 "Minichamps 1/43","Minichamps 1/64","Minichamps 1/72","Minichamps 1/87","Minichamps 1/90",
 "Minichamps 1/120","Minichamps 1/160","Maxichamps"].forEach(k=>COMPILED[k]=
  "releases at this scale, from Minichamps' own website. Helmets, figures and steering wheels are not included. Where the scale is worked out rather than stated, the card says so."



);

["KK Scale","Road Kings"].forEach(k=>COMPILED[k]=
  "releases on file, from KK-Scale's own catalogue. Road Kings is its truck line."

);

["Siku","Siku Super","Siku Farmer","Siku Control","Siku World","Style My Siku"]
 .forEach(k=>COMPILED[k]=
  "releases in this line, from Siku's own product pages, each with its barcode. About two thirds of Siku's range names no line and sits under the brand, and Super blister models state no scale."


);



["AUTOart","AUTOart 1/12","AUTOart 1/18","AUTOart 1/43","AUTOart 1/64"]
 .forEach(k=>COMPILED[k]=
  "releases at this scale, from AutoArt's German website, autoartmodels.de. Models only on its international site may be missing."

);
["Solido","Solido 1/18","Solido 1/24","Solido 1/43"].forEach(k=>COMPILED[k]=
  "releases at this scale, from Solido's own catalogue. Six releases Solido does not classify sit under the brand."

);
["Sun Star","Sun Star 1/12","Sun Star 1/18","Sun Star 1/24","Sun Star 1/43","Sun Star 1/64"]
 .forEach(k=>COMPILED[k]=
  "releases at this scale, from Sun Star's own store."

);



["Bburago 1/12","Bburago 1/18","Bburago 1/24","Bburago 1/32","Bburago 1/43","Bburago 1/50",
 "Bburago 1/60"].forEach(k=>COMPILED[k]=
  "models at this scale in Bburago's own 2025 catalogue (November 2024). Anything dropped before then is not here."

);



["Tomica World","Tomica Job Raver","Tomica Tunes","Tomica Plus","First Tomica",
 "Tomica Premium Racing","Tomica Ebbro"].forEach(k=>COMPILED[k]=
  "releases from Takara Tomy's and Tomytec's own product databases. There is no numbered back catalogue for this range and most have no English name, so the list may be incomplete."

);



["Majorette Color Changer","Majorette Farm","Majorette Giftpack","Majorette Japan Deluxe",
 "Majorette Limited Edition","Majorette Porsche","Majorette Premium Cars","Majorette Rescue",
 "Majorette Showroom"].forEach(k=>COMPILED[k]=
  "releases under this heading on Majorette's own site. Majorette lists only what it sells now."
);



COMPILED["IXO Models"]=
  "releases IXO lists outside its named catalogue sections. IXO lists current stock, so older releases may be missing."

;
COMPILED["IXO America"]=
  "releases from IXO America that are not in one of its named sections."

;


["Schuco 1/10","Schuco 1/12","Schuco 1/18","Schuco 1/32","Schuco 1/35","Schuco 1/43",
 "Schuco 1/87","Kyosho 1/12","Kyosho 1/18","Kyosho 1/43","Paragon 1/18","Inno64 1/18",
 "Tarmac Works 1/18","IXO Road Cars 1/18","IXO Truck Cabs 1/43"].forEach(k=>COMPILED[k]=
  "releases at this scale, from the maker's own catalogue. The maker lists only what it sells now, so older models may be missing."

);
COMPILED["Matchbox"]=
  "releases on file, from Mattel's own shop. Mattel publishes no back catalogue for Matchbox, so this is the current range, not everything made since 1953."

;


COMPILED["HOBBY43"]=
  "1:43 releases on file, from Tarmac Works' own store. There is no back catalogue, so older releases may be missing."
;
COMPILED["PARTS64"]=
  "wheel and parts sets on file, from Tarmac Works' own store. These are not cars and are counted separately."
;
COMPILED["#Bburago"]=
  "releases across Bburago's two 1/64 ranges: the licensed racing cars and the blister road cars."

;
COMPILED["Kyosho"]=
  "releases on file, from the shops and Kyosho's own listings. Kyosho publishes no back catalogue, so this is not everything it has made."

;
COMPILED["Kyosho Original"]=
  "releases in Kyosho's own KYOSHO ORIGINAL range, from Kyosho's own pages. It is not a numbered series, so older releases may be missing."

;


COMPILED["#Tomica"]=
  "releases across fourteen ranges. Takara Tomy makes most of them, and Tomytec makes Limited Vintage and Limited Vintage NEO. Most Tomica is box scale (sized to fit the box, from about 1/55 to past 1/150); Limited Vintage is a true 1/64. Each card shows the scale its release states."






;
COMPILED["Tomica"]=
  "releases in the numbered mainline, from the Tomica Wiki. Box scale: each car is sized to fit the box rather than to one ratio. Numbers are re-used every few years, so a number alone does not identify a release."




;
COMPILED["Tomica Long Type"]=
  "long-vehicle releases, No.121 up, from the Tomica Wiki. Box scale, often well past 1/100."

;
COMPILED["Tomica Premium"]=
  "releases, from the Tomica Wiki. Premium replaced Tomica Limited in 2015, with its own numbering, at roughly 1/50 to 1/70. Premium RS is 1/43 and is not here."

;
COMPILED["Tomica Premium unlimited"]=
  "releases, from the Tomica Wiki. Premium models of licensed vehicles such as Lupin III, Gundam and the Fast and the Furious."
;
COMPILED["Tomica Limited"]=
  "releases, from the Tomica Wiki. The 2001 to 2013 collector range, with rubber tyres and finer printing, numbered from 0001. Premium replaced it."
;
COMPILED["Tomica Limited Vintage"]=
  "releases, from Tomytec's own product database. 1/64 throughout: fifties and sixties Japanese cars, numbered LV-, each with its release month and barcode."


;
COMPILED["Tomica Limited Vintage NEO"]=
  "releases, from Tomytec's own product database and, for the oldest, the Tomica Wiki. 1/64 cars from the seventies to the nineties, numbered LV-N. 92 releases have no release code, so they are listed by barcode."






;


COMPILED["Tomica Limited Vintage 43"]=
  "releases, from Tomytec's own product database. Tomytec's 1/43 line, each with its release month and barcode."

;
COMPILED["Dream Tomica"]=
  "releases, from the Tomica Wiki. Character and licensed vehicles, mostly with no stated scale."
;
COMPILED["Disney Tomica"]=
  "releases, from the Tomica Wiki. Disney Tomica and Disney Motors, including models sold only at Tokyo Disney Resort. No stated scale."

;
COMPILED["Cars Tomica"]=
  "releases, from the Tomica Wiki. The Pixar Cars characters. No stated scale.";
COMPILED["Tomica Foreign"]=
  "releases, from the Tomica Wiki. The blue-box F series of imported cars, sold alongside the Japanese mainline until 1988."
;
COMPILED["Tomica Asia Limited"]=
  "releases, from the Tomica Wiki. Made for Asian markets outside Japan, numbered AO-."
;
COMPILED["Tomica Shop"]=
  "releases, from the Tomica Wiki. Sold only through the Tomica Shop stores.";


COMPILED["#IXO Models"]=
  "releases, in several scales, from IXO's own catalogue. IXO Models is mainly a 1:43 maker, with 1:64 American truck cabs and a small road-car line."

;
COMPILED["#IXO America"]=
  "releases, from IXO America's own shop. Most of IXO's 1:64 models are here: semi cabs, trucks and trailers, pick-ups, road cars and INDYCAR transporters."


;
COMPILED["IXO Truck Cabs"]=
  "releases. American truck cabs, numbered 64TR. A and B on a number are the same casting in two liveries."
;
COMPILED["IXO Road Cars"]=
  "releases. IXO Models' 1:64 road cars, numbered 64RC, with A and B liveries on one casting."
;
COMPILED["IXO America Semi Trucks"]=
  "cab-only releases, numbered U64TR. Trucks sold with their trailers are a separate range."
;
COMPILED["IXO America Trucks and Trailers"]=
  "releases, numbered U64TRTR for a truck with its trailer and U64OTR for a trailer on its own. A truck with its trailer is one product."
;
COMPILED["IXO America Pick-ups"]=
  "releases, numbered IA64, that IXO America files under Pick Up Truck: American pick-ups from the seventies and eighties."
;


COMPILED["IXO America Cars"]=
  "releases, numbered IA64, that IXO America files under Car: mostly American classics from the fifties to the eighties. A few pick-ups are here because IXO America files them here."



;
COMPILED["IXO America Road Cars"]=
  "releases, numbered U64RDC. Mostly Japanese classics; the ones ending -JC carry that line's own suffix."
;
COMPILED["IXO America INDYCAR"]=
  "releases, numbered IND64: INDYCAR and Indianapolis Motor Speedway transporters and the Indianapolis 500 winners."
;
COMPILED["Tomica Event Models"]=
  "releases, from the Tomica Wiki. Cars sold at events such as Tomica Expo and the Tomica Fair, for the length of the event."
;






COMPILED["Time Micro"]=
  "releases on file, each with Time Micro's own code, from a specialist shop, checked against another shop and the brand's own announcements. Each colour is listed as its own release."



;
COMPILED["AR Box"]=
  "releases on file. AR Box is Almost Real's 1:64 line, each with its nine-digit article number, from a specialist shop checked against a second shop. Listings with no article number are not included."



;








COMPILED["Mini Station"] =
  "releases on file, each with Mini Station's own code, from the one specialist shop that prints it. Releases listed only under a shop's stock number are not included."




;
COMPILED["GDO"] =
  "releases on file, each with GDO's own article number. GDO is a small studio. Seven of the nine are also Time Micro releases, counted once overall."



;
COMPILED["ModernArt"] =
  "releases on file, each with ModernArt's own code, from four specialist shops. Each version of a car (regular, with a figure, with its transporter) is its own release."





;
COMPILED["Era Car"] =
  "releases on file, each with Era Car's own article number, from three specialist shops. Listings with no article number are not included."





;


const GL_LINES = ["All-Terrain","Anniversary Collection","Barrett Jackson","Battalion 64",
  "Black Bandit","Blue Collar Collection","Busted Knuckle Garage","California Lowriders",
  "Club Vee-Dub","Detroit Speed Inc.","Down on the Farm","Dually Drivers","Estate Wagons",
  "Fire and Rescue","First Responders","Four-Post Lifts","Garbage Pail Kids","GreenLight Muscle",
  "H.D. Trucks","Hitch and Tow","Hitched Homes","Hobby Exclusives","Hollywood",
  "Hollywood Hitch and Tow","Hot Hatches","Hot Pursuit","IndyCar","Kings of Crunch",
  "La Carrera Panamericana","Mechanic's Corner","Mecum Auction","Norman Rockwell",
  "Racing Hitch and Tow","Route Runners","Running on Empty","S.D. Trucks","Shop Tool Accessories",
  "The Great Outdoors","The Hobby Shop","Vintage Ad Cars","Wheel and Tire Packs"];
COMPILED["Majorette Collection"]=
  "releases on file, from Majorette's own site. Majorette builds to fit a box, so the scale shown is the one Majorette states for that car. Models it no longer sells may be missing."





;


["TopSpeed"].forEach(k=>COMPILED[k]=
   "releases on file, from TopSpeed's own site, including sold-out models. Resin models at 1:18, with two at 1:43."



);
["TSM Model","TSM MasterCraft","TSM Velocity Series"].forEach(k=>COMPILED[k]=
   "releases on file, from TSM's own site. Models TSM no longer lists are not here."



);
COMPILED["BBR Competition Series"]=
   "releases on file: BBR's Competition Series at 1:18 and 1:43, as listed by TSM. BBR's own, much larger catalogue has not been added yet."

;



GL_LINES.concat(["Greenlight"]).forEach(k=>COMPILED[k]=
  "releases on file, from a specialist shop's 1:64 listing, because Greenlight publishes no list of the cars in its series. Sealed cases and assortments are not included."



);



COMPILED["Modelcollect"]=
  "releases on file: Modelcollect's whole 1:64 output, one casting (the RWB 930) in seventeen finishes."

;
COMPILED["Bburago"]=
  "1:64 releases on file. Bburago mostly makes 1:18 and 1:24 models, and its 1:64 range is this small."
;
HW_LINES.concat(["Hot Wheels"]).forEach(k=>COMPILED[k]=
  "listings on file, from the shops. Hot Wheels publishes no back catalogue, so this is what is on sale or was recently, not the full range."

);


if(typeof LINE_ORDER === "undefined" || !Array.isArray(LINE_ORDER) || !LINE_ORDER.length)
  var LINE_ORDER=[...LINES,...TW_LINES,...PR_LINES,...SP_LINES,...HW_LINES,
                  ...B6_LINES,...TOMICA_LINES,...IXO_LINES];
function inBrand(d){ return brand==="__all" || brandKeys(d).indexOf(brand)>-1; }




const CROSS_PREFIX = "__cross:";
const CROSS_LINE = CROSS_PREFIX;              
function isCross(l){ return typeof l === "string" && l.indexOf(CROSS_PREFIX) === 0; }
function crossMaker(l){ return isCross(l) ? l.slice(CROSS_PREFIX.length) : ""; }


function brandSpeaksFor(b){
  if(brand === b) return true;
  const mem = _MEMBERS[brand];
  return !!mem && mem.indexOf(b) > -1;
}


function rangeOwnerOf(d){
  const by = (typeof RANGE_OWNER_BY_BRAND === "object" && RANGE_OWNER_BY_BRAND)
             ? RANGE_OWNER_BY_BRAND : null;
  if(by){
    const bs = d.bs || [];
    for(let i = 0; i < bs.length; i++){
      const m = by[bs[i]];
      if(m && m[d.br]) return m[d.br];
    }
  }
  return (typeof RANGE_OWNER === "object" && RANGE_OWNER) ? RANGE_OWNER[d.br] : null;
}


function rangeOwnerByName(nm, cands){
  if(!nm) return null;
  const by = (typeof RANGE_OWNER_BY_BRAND === "object" && RANGE_OWNER_BY_BRAND)
             ? RANGE_OWNER_BY_BRAND : null;
  if(by && Array.isArray(cands)){
    for(let i = 0; i < cands.length; i++){
      const m = by[cands[i]];
      if(m && m[nm]) return m[nm];
    }
  }
  return (typeof RANGE_OWNER === "object" && RANGE_OWNER) ? RANGE_OWNER[nm] : null;
}


let _ctFrom = null, _ctMap = {};
function isContested(br){
  const l = (typeof RANGE_CONTESTED !== "undefined" && Array.isArray(RANGE_CONTESTED))
            ? RANGE_CONTESTED : null;
  if(l !== _ctFrom){
    _ctMap = {};
    if(l) for(let i = 0; i < l.length; i++) _ctMap[l[i]] = 1;
    _ctFrom = l;
  }
  return !!_ctMap[br];
}
function rangeIsForeign(d){
  if(brand === "__all") return false;
  const owner = rangeOwnerOf(d);
  return !!owner && !brandSpeaksFor(owner);
}
/* A range named only by its scale ("Minichamps 1/43", "Bburago 1/18 Race") is shown as the maker's
   range ("Minichamps", "Bburago Race"); the scale button does the splitting. The data keeps the full
   name, so scales, badges and search are unchanged (Rodrigo, 16 Dec 2026). */
function mergedLine(br){
  if(typeof br !== "string") return br;
  const m = /^(.*?) 1\/\d+(?: (.+))?$/.exec(br);
  return m ? m[1] + (m[2] ? " " + m[2] : "") : br;
}
function lineKeyOf(d){
  return rangeIsForeign(d) ? CROSS_PREFIX + rangeOwnerOf(d) : mergedLine(d.br);
}


let collects = new Set();





const ISS_SAYS = {
  L:   ["Left-hand drive",   "the left-hand drive issue of this release", 1],
  R:   ["Right-hand drive",  "the right-hand drive issue of this release", 1],
  MJ:  ["Mijo issue",        "also issued in a Mijo blister for the American market"],
  TRU: ["Toys\u2019R\u2019Us issue", "also issued for Toys\u2019R\u2019Us"],
  LB:  ["LBWK black card",   "also issued on the LBWK black card"],
  BL:  ["Blister issue",     "also issued on a blister card rather than in a box"],
  CH:  ["China edition",     "the China edition of this release"],
  AEON:["AEON issue",        "also issued for AEON"],
  SP:  ["Special issue",     "a special issue of this release"],
  D1:  ["D1 issue",          "issued for D1"],
  LM:  ["Le Mans issue",     "issued for Le Mans"]
};

 
const COLLECT_FLAGS = [
  {k:"bond",  lab:"007",                test:d=>!!d.bond,
   why:"released under the James Bond licence"},
  

  {k:"ex",    lab:"Exclusives",         test:d=>!!d.ex,
   why:"sold only in one market, or at one event, or through one shop"},
  {k:"prem",  lab:"Premium",            test:d=>!!d.hwprem,
   why:"the maker's premium line rather than its mainline"},
  {k:"tuner", lab:"Tuner or livery",    test:d=>!!d.tn,
   why:"wears a tuner's kit or a named livery"},
  {k:"ms",    lab:"Motorsport",         test:d=>!!d.ms,
   why:"a model of a particular car that raced"},
  

  {k:"nocode",lab:"Number unconfirmed", test:d=>!!d.nocode, minor:1,
   why:"no maker prints a number for this one, so none is claimed"}
];



const COLLECT_VALUE = [
  {p:"reg",  lab:v=>v,            group:"Sold only in",
   of:d=>(d.ex && d.ex.c && d.ex.c !== "?") ? d.ex.c : null, cap:40,
   why:v=>"sold only in " + v},
  {p:"tn",   lab:v=>v,            group:"Tuner or livery",
   of:d=>d.tn || null, cap:24, least:4,
   why:v=>"wears " + v},
  {p:"pack", lab:v=>v,            group:"Packaging",
   of:d=>d.pack || null, cap:8,
   why:v=>"comes in a " + String(v).toLowerCase()},
  

  {p:"fam",  lab:v=>v,            group:() => taxLabelHere("fam", "Family"),
   of:d=>d.fam || null, cap:20,
   why:v=>"part of " + v},
  

  {p:"msser", lab:v=>v,           group:"Raced in",
   of:d=>(d.ms && d.ms.series) || null, cap:26, least:3,
   why:v=>"raced in " + v},
  {p:"msev",  lab:v=>v,           group:"Raced at",
   of:d=>(d.ms && d.ms.event) || null, cap:32, least:4,
   why:v=>"a car that ran at " + v}
];





let _colCache = {sig:"", out:null};
function collectionsHere(){
  const sig = brand + "|" + line + "|" + DATA.length;
  if(_colCache.sig === sig && _colCache.out) return _colCache.out;
  const out = [], n = {}, brOf = {};
  const note = (k, d) => {
    n[k] = (n[k] || 0) + 1;
    const seen = brOf[k] || (brOf[k] = {});
    seen[d.br] = 1;
  };
  let total = 0;
  const ranges = {};
  for(const d of DATA){
    if(!inBrand(d) || !inLineOnly(d) || heldBack(d)) continue;
    total++;
    ranges[d.br] = (ranges[d.br] || 0) + 1;
    for(const f of COLLECT_FLAGS) if(f.test(d)) note(f.k, d);
    for(const i of (d.iss || [])) if(i && i.s) note("iss:" + i.s, d);
    for(const v of COLLECT_VALUE){
      const got = v.of(d);
      if(got != null && got !== "") note(v.p + ":" + got, d);
    }
  }
  if(!total){ _colCache = {sig, out:[]}; return _colCache.out; }
  for(const f of COLLECT_FLAGS)
    if(n[f.k]) out.push({k:f.k, lab:f.lab, n:n[f.k], why:f.why, group:"", minor:f.minor||0});
  for(const k of Object.keys(n)){
    if(k.indexOf("iss:") !== 0) continue;
    const code = k.slice(4);
    const say = ISS_SAYS[code] || [code + " issue", "issue code " + code + ", as the maker prints it"];
    out.push({k, lab:say[0], n:n[k], why:say[1], group:"Issued as", minor:say[2] || 0});
  }
  for(const v of COLLECT_VALUE){
    

    const mine = Object.keys(n).filter(k => k.indexOf(v.p + ":") === 0
                                            && !(v.least && n[k] < v.least));
    if(!mine.length || mine.length > v.cap) continue;
    for(const k of mine){
      const val = k.slice(v.p.length + 1);
      

      out.push({k, lab:v.lab(val), n:n[k], why:v.why(val),
                group: (typeof v.group === "function") ? v.group() : v.group, minor:0});
    }
  }
  

  const sameAsRange = c => {
    const seen = Object.keys(brOf[c.k] || {});
    return seen.length === 1 && ranges[seen[0]] === c.n;
  };
  _colCache = {sig, out: out.filter(c => c.n < total && !sameAsRange(c))};
  return _colCache.out;
}
function forgetCollections(){ _colCache = {sig:"", out:null}; }



function matchesCollection(d, k){
  if(k.indexOf("iss:") === 0){
    const code = k.slice(4);
    return (d.iss || []).some(i => i && i.s === code);
  }
  const at = k.indexOf(":");
  if(at > 0){
    const p = k.slice(0, at), val = k.slice(at + 1);
    const def = COLLECT_VALUE.find(v => v.p === p);
    return !!def && String(def.of(d)) === val;
  }
  const f = COLLECT_FLAGS.find(x => x.k === k);
  return !!f && f.test(d);
}
function inCollections(d){
  if(!collects.size) return true;
  for(const k of collects) if(!matchesCollection(d, k)) return false;
  return true;
}
function clearCollections(){
  if(!collects.size) return false;
  collects = new Set();
  return true;
}



function fillCollectionSheet(){
  const host = document.getElementById("collectall");
  if(!host) return;
  const list = collectionsHere();
  const keys = new Set(list.map(c => c.k));
  for(const k of collects) if(!keys.has(k)) list.push({k, lab:collectionLabel(k), n:0, why:"", group:""});
  if(!list.length){ host.innerHTML = '<span class="hint">Nothing in this catalogue to group by yet.</span>'; return; }
  const groups = [];
  for(const c of list){
    let g = groups.find(x => x.name === (c.group || ""));
    if(!g) groups.push(g = {name:c.group || "", items:[]});
    g.items.push(c);
  }
  groups.sort((a, b) => (a.name ? 1 : 0) - (b.name ? 1 : 0) || a.name.localeCompare(b.name));
  host.innerHTML = groups.map(g =>
    (g.name ? `<span class="fl cgrp">${esc(g.name)}</span>` : "")
    + g.items.sort((a,b) => (a.minor||0) - (b.minor||0) || (b.n - a.n) || a.lab.localeCompare(b.lab)).map(c =>
        `<button type="button" class="chip" aria-pressed="${collects.has(c.k)}"`
        + ` data-col="${esc(c.k)}" title="${esc(c.why || c.lab)}">`
        + `${esc(c.lab)} <i>${c.n}</i></button>`).join("")
  ).join("");
}



var rarPick = new Set();
function rarCountsHere(){
  

  const keep = rarPick; let c = {}, none = 0;
  try{
    rarPick = new Set();
    for(const d of subset()){
      if(d.rr == null){ none++; continue; }
      const b = rarBand(d.rr); c[b] = (c[b] || 0) + 1;
    }
  } finally { rarPick = keep; }
  return { bands: c, none };
}
function fillRarity(){
  const row = document.getElementById("rarrow"), lab = document.getElementById("rarlab");
  if(!row) return;
  const { bands, none } = rarCountsHere();
  const any = Object.keys(bands).length > 0;
  if(!any){
    row.innerHTML = ""; row.hidden = true; if(lab) lab.hidden = true; return;
  }
  row.hidden = false; if(lab) lab.hidden = false;
  const btn = (k, label, n, title) =>
    `<button type="button" class="chip${rarPick.has(k) ? " on" : ""}" data-rar="${esc(k)}"
      aria-pressed="${rarPick.has(k)}" title="${esc(title)}">${esc(label)} <b>${typeof n==="number"?n.toLocaleString():n}</b></button>`;
  row.innerHTML =
    RAR_BANDS.filter(b => bands[b]).map(b =>
      btn(b, b, bands[b], "how scarce the release is, not what it is worth")).join("")
    + (none ? btn("__none", "Not established", none,
        "no evidence on file about how scarce these are. Not a low score: no score.") : "");
}
document.getElementById("rarrow").onclick = e => {
  const b = e.target.closest("button[data-rar]"); if(!b) return;
  const k = b.dataset.rar;
  rarPick.has(k) ? rarPick.delete(k) : rarPick.add(k);
  fillRarity(); recount(); render(); paintFilters();
};
function inRarity(d){
  if(!rarPick.size) return true;
  if(d.rr == null) return rarPick.has("__none");
  return rarPick.has(rarBand(d.rr));
}



const TAX_FALLBACK = [{k:"br",lab:"Range"},{k:"fam",lab:"Series"}];
function taxLevels(maker){
  const T = (typeof TAXONOMY === "object" && TAXONOMY) ? TAXONOMY : {};
  const D_ = (typeof TAX_DEFAULT !== "undefined" && TAX_DEFAULT) ? TAX_DEFAULT : TAX_FALLBACK;
  return (maker && T[maker]) || D_;
}
function taxLabel(maker, k, fallback){
  const lv = taxLevels(maker).find(x => x.k === k);
  return lv ? lv.lab : (fallback || k);
}


function taxMaker(){ return brand === "__all" ? null : brand; }
function taxLabelHere(k, fallback){ return taxLabel(taxMaker(), k, fallback); }



function segOf(d){
  const M = (typeof HW_SEGMENT === "object" && HW_SEGMENT) ? HW_SEGMENT : {};
  return (d && M[d.br]) || null;
}
function segDef(k){
  const L = (typeof SEGMENTS !== "undefined" && Array.isArray(SEGMENTS)) ? SEGMENTS : [];
  return L.find(x => x[0] === k) || null;
}
function segName(k){ const d = segDef(k); return d ? d[1] : k; }
function segNote(k){ const d = segDef(k); return d ? d[2] : ""; }


function segWhy(br){
  const U = (typeof SEG_UNPLACED === "object" && SEG_UNPLACED) ? SEG_UNPLACED : {};
  return U[br] || "";
}
function makerHasSegments(){ return taxLevels(taxMaker()).some(l => l.k === "seg"); }

 
function attrsOf(d){ return (d && Array.isArray(d.hwa)) ? d.hwa : []; }
function attrDef(c){
  const A = (typeof TAX_ATTRS === "object" && TAX_ATTRS) ? TAX_ATTRS : {};
  return A[c] || null;
}


function attrWhy(d, c){
  const a = attrDef(c);
  if(!a) return "";
  const said = k => d && Array.isArray(d[k]) && d[k].indexOf(c) > -1;
  if(said("hwafn") && a.from_pos)    return a.from_pos;
  if(said("hwafp") && a.from_photo)  return a.from_photo;
  if(said("hwafr") && a.from_retire) return a.from_retire;
  return a.from_ || "";
}
function attrShort(c){ const a = attrDef(c); return a ? a.short : c.toUpperCase(); }
function attrName(c){ const a = attrDef(c); return a ? a.lab : c; }



function countsWithout(pick, bucket){
  const keep = [...pick]; pick.clear();
  try{
    const c = {}; let none = 0;
    for(const d of subset()){
      const ks = bucket(d);
      if(!ks || !ks.length){ none++; continue; }
      for(const k of ks) c[k] = (c[k] || 0) + 1;
    }
    return { c, none };
  } finally { keep.forEach(x => pick.add(x)); }
}
function chipRow(rowId, labId, entries, pick, none, noneLabel, noneTitle, dataKey){
  const row = document.getElementById(rowId), lab = document.getElementById(labId);
  if(!row) return;
  if(!entries.length){ row.innerHTML = ""; row.hidden = true; if(lab) lab.hidden = true; return; }
  row.hidden = false; if(lab) lab.hidden = false;
  const btn = (k, label, n, title) =>
    `<button type="button" class="chip${pick.has(k) ? " on" : ""}" data-${dataKey}="${esc(k)}"`
    + ` aria-pressed="${pick.has(k)}" title="${esc(title)}">${esc(label)} <b>${typeof n==="number"?n.toLocaleString():n}</b></button>`;
  row.innerHTML = entries.map(e => btn(e.k, e.lab, e.n, e.title)).join("")
    + (none ? btn("__none", noneLabel, none, noneTitle) : "");
}

var segPick = new Set(), attrPick = new Set();
function fillSegments(){
  const row = document.getElementById("segrow"), lab = document.getElementById("seglab");
  if(!row) return;
  if(!makerHasSegments()){
    segPick.clear();
    row.innerHTML = ""; row.hidden = true; if(lab) lab.hidden = true; return;
  }
  if(lab) lab.textContent = taxLabelHere("seg", "Segment");
  const { c, none } = countsWithout(segPick, d => { const k = segOf(d); return k ? [k] : []; });
  const L = (typeof SEGMENTS !== "undefined" && Array.isArray(SEGMENTS)) ? SEGMENTS : [];
  chipRow("segrow", "seglab",
    L.filter(x => c[x[0]]).map(x => ({ k: x[0], lab: x[1], n: c[x[0]], title: x[2] })),
    segPick, none, "Not placed",
    "the sources do not agree which tier these belong to, so none is claimed", "seg");
}
function fillAttrs(){
  const row = document.getElementById("attrrow"), lab = document.getElementById("attrlab");
  if(!row) return;
  const { c } = countsWithout(attrPick, attrsOf);
  const order = (typeof TAX_ATTR_ORDER !== "undefined" && Array.isArray(TAX_ATTR_ORDER))
    ? TAX_ATTR_ORDER : Object.keys(c);
  const entries = order.filter(k => c[k]).map(k => {
    const a = attrDef(k) || {};
    return { k, lab: a.lab || k, n: c[k], title: (a.note || "") + (a.from_ ? " Established because " + a.from_ + "." : "") };
  });
  if(!entries.length) attrPick.clear();
  

  chipRow("attrrow", "attrlab", entries, attrPick, 0, "", "", "attr");
}
(function(){
  const sr = document.getElementById("segrow");
  if(sr) sr.onclick = e => {
    const b = e.target.closest("button[data-seg]"); if(!b) return;
    const k = b.dataset.seg;
    segPick.has(k) ? segPick.delete(k) : segPick.add(k);
    fillSegments(); fillAttrs(); fillScales(); recount(); render(); paintFilters();
  };
  const ar = document.getElementById("attrrow");
  if(ar) ar.onclick = e => {
    const b = e.target.closest("button[data-attr]"); if(!b) return;
    const k = b.dataset.attr;
    attrPick.has(k) ? attrPick.delete(k) : attrPick.add(k);
    fillSegments(); fillAttrs(); fillScales(); recount(); render(); paintFilters();
  };
})();
function inSegment(d){
  if(!segPick.size) return true;
  const k = segOf(d);
  return k ? segPick.has(k) : segPick.has("__none");
}
function inAttrs(d){
  if(!attrPick.size) return true;
  const a = attrsOf(d);
  

  for(const k of attrPick) if(a.indexOf(k) < 0) return false;
  return true;
}



function collectionLabel(k){
  if(k.indexOf("iss:") === 0){
    const say = ISS_SAYS[k.slice(4)];
    return say ? say[0] : k.slice(4) + " issue";
  }
  const at = k.indexOf(":");
  if(at > 0){
    const def = COLLECT_VALUE.find(v => v.p === k.slice(0, at));
    return def ? def.lab(k.slice(at + 1)) : k.slice(at + 1);
  }
  const f = COLLECT_FLAGS.find(x => x.k === k);
  return f ? f.lab : k;
}

function linesOfBrand(){
  const seen=[];
  

  DATA.forEach(d=>{ if(inBrand(d) && !heldBack(d)){ const k=lineKeyOf(d); if(seen.indexOf(k)<0) seen.push(k); } });
  const order=LINE_ORDER;
  return seen.sort((a,b)=>{
     
    if(isCross(a) && isCross(b)) return crossMaker(a).localeCompare(crossMaker(b));
    if(isCross(a)) return 1;
    if(isCross(b)) return -1;
    const ia=order.indexOf(a), ib=order.indexOf(b);
    return (ia<0?99:ia)-(ib<0?99:ib) || a.localeCompare(b);
  });
}


function lineName(l){ return isCross(l) ? "\u00d7 " + crossMaker(l) : l; }
function inLineOnly(d){
  return line==="__all" ? true
       : isCross(line) ? (rangeIsForeign(d) && rangeOwnerOf(d) === crossMaker(line))
       : (mergedLine(d.br)===line && !rangeIsForeign(d));
}


function inLine(d){ return inBrand(d) && inLineOnly(d) && inCollections(d) && inRarity(d) && inSegment(d) && inAttrs(d); }


function gapsFor(l){
  if(typeof NOTISSUED==="undefined" || !NOTISSUED) return 0;
  if(typeof NOTISSUED==="number") return l==="Mini GT" ? NOTISSUED : 0;
  return NOTISSUED[l] || 0;
}


const cnt=b=>DATA.filter(d=>mergedLine(d.br)===b&&isOwned(d)).length;
const tot=b=>DATA.filter(d=>mergedLine(d.br)===b&&isRelease(d)).length;


const bcnt=b=>DATA.filter(d=>(b==="__all"||brandKeys(d).indexOf(b)>-1)&&isOwned(d)).length;
const btot=b=>DATA.filter(d=>(b==="__all"||brandKeys(d).indexOf(b)>-1)&&isRelease(d)).length;

function fillLines(){
  const mine=linesOfBrand();
  

  const {have,all,solo,boxes}=seriesCounts();
  const lab=b=>seriesLabel(b,solo);
  

  const n=b=>(have[b]||0), t=b=>(all[b]!==undefined ? all[b] : (boxes[b]||0));
  

  const known=b=>isCross(b)||LINE_ORDER.includes(b);
  const tracked=mine.filter(known);
  const loose=mine.filter(b=>!known(b));
  const label = brand==="__all" ? "Everything · " : "All of "+brand+" · ";
  $("#line").innerHTML=
    (tracked.length ? `<optgroup label="${brand==="__all"?"In the catalogue":esc(brand)+" series"}">`
      + tracked.map(b=>`<option value="${esc(b)}">${esc(lab(b))} (${n(b).toLocaleString()}/${t(b).toLocaleString()})</option>`).join("")
      + `</optgroup>` : "")
    + (loose.length ? `<optgroup label="Series you added">`
      + loose.map(b=>`<option value="${esc(b)}">${esc(lab(b))} (${n(b).toLocaleString()}/${t(b).toLocaleString()})</option>`).join("")
      + `</optgroup>` : "")
    + `<optgroup label="Combined">`
    + `<option value="__all">${label}${bcnt(brand).toLocaleString()}/${btot(brand).toLocaleString()}</option>`
    + `</optgroup>`;
  

  const _ll = document.getElementById("linelab");
  if(_ll) _ll.textContent = taxLabelHere("br", "Range");
  

  const oneline = brand!=="__all" && mine.length<=1;
  $("#line").style.display = oneline ? "none" : "";
  

  if(line!=="__all" && mine.indexOf(line)<0) line="__all";
  $("#line").value=line;
}
$("#line").onchange=e=>{line=e.target.value; recount(); render(); if(typeof drawStats==="function") drawStats();};





function seriesCounts(){
  const have={}, all={}, solo={}, boxes={};
  for(const d of DATA){
    if((d.xc && !d.o) || !inBrand(d) || heldBack(d)) continue;
    const k = lineKeyOf(d);
    

    if(d.k){ boxes[k]=(boxes[k]||0)+1; continue; }
    all[k]=(all[k]||0)+1;
    if(isOwned(d)) have[k]=(have[k]||0)+1;
    if(!d.cb) solo[k]=true;
  }
  return {have,all,solo,boxes};
}


function seriesLabel(b, solo){
  return lineName(b);
}
let _linesSig="";
function paintLines(){
  const box=document.getElementById("lines"); if(!box) return;
  const {have,all,solo,boxes}=seriesCounts();
  

  const mine=[...new Set([...Object.keys(all),...Object.keys(boxes)])].sort((a,b)=>{
    const ia=LINE_ORDER.indexOf(a), ib=LINE_ORDER.indexOf(b);
    return (ia<0?99:ia)-(ib<0?99:ib) || a.localeCompare(b);
  });
  

  if(brand==="__all" || mine.length<2){
    if(!box.hidden){ box.hidden=true; box.innerHTML=""; syncStickyTops(); }
    _linesSig="";
    return;
  }
  

  const sig=[brand,line,innerWidth<=760,mine.map(b=>b+have[b]+"/"+all[b]+"+"+(boxes[b]||0)).join()].join("|");
  if(sig===_linesSig && !box.hidden) return;
  _linesSig=sig;
  const was=box.hidden;
  box.hidden=false;
  const chip=(v,name,h,t,title)=>
    `<button type="button" aria-pressed="${v===line}" data-l="${esc(v)}" class="${v===line?"on":""}"`
    + ` title="${esc(title)}">${esc(name)} <i>${h}/${t}</i></button>`;
  const allName = brand==="__all" ? "Everything"
                : (innerWidth<=760 ? "All" : "All of "+brand);
  let out=chip("__all", allName, bcnt(brand), btot(brand),
               brand==="__all" ? "Every car on file, each counted once"
                               : "Every series in "+brand);
  

  

  out+=mine.map(b=>{
    const cars=all[b], bx=boxes[b]||0;
    if(cars===undefined && bx)
      return chip(b, seriesLabel(b,solo), have[b]||0, bx,
                  b+": "+bx+" boxes of cars. A box counts as nothing on its own; "
                  + "the cars inside it each count as one.");
    return chip(b, seriesLabel(b,solo), have[b]||0, cars,
        !isCross(b)
          ? b+": "+(have[b]||0)+" of "+cars+" owned or on the way"
          : "Releases "+brand+" put its name on with "+crossMaker(b)+". They carry "
            +crossMaker(b)+"'s number and sit in its range, and "+brand+" is on the box "
            +"too: "+(have[b]||0)+" of "+cars+" owned or on the way");
  }).join("");
  box.innerHTML=out;
  railChrome(box);
  if(was) syncStickyTops();
}
function toggleCollection(k){
  if(collects.has(k)) collects.delete(k); else collects.add(k);
  recount(); render(); paintFilters();
  fillCollectionSheet();
  if(typeof drawStats==="function" && view==="stats") drawStats();
}
document.getElementById("collectall").onclick=e=>{
  const b=e.target.closest("button[data-col]"); if(!b) return;
  toggleCollection(b.dataset.col);
};
document.getElementById("lines").onclick=e=>{
  const b=e.target.closest("button[data-l]"); if(!b) return;
  line=b.dataset.l;
  

  const sel=document.getElementById("line");
  if(sel && [...sel.options].some(o=>o.value===line)) sel.value=line;
  recount(); render(); paintFilters();
  if(typeof drawStats==="function") drawStats();
};





const BRANDCOL={"Mini GT":"var(--b-minigt)","Kaido House":"var(--b-minigt)","QubeCarz":"var(--b-minigt)",
  "Accessories":"var(--b-minigt)","Tarmac Works":"var(--b-tarmac)","Pop Race":"var(--b-poprace)",
  "XCarToys":"var(--b-xcartoys)","Schuco":"var(--b-schuco)","PARA64":"var(--b-para64)","BBR":"var(--b-bbr)",
  "Hot Wheels":"var(--b-hotwheels)"};
const _hueCache = {};
function brandColourName(b){
  if(BRANDCOL[b]) return BRANDCOL[b];
  if(!b) return "var(--b-other)";
  if(_hueCache[b]) return _hueCache[b];
  let h = 0;
  for(let i = 0; i < b.length; i++) h = (h * 31 + b.charCodeAt(i)) % 360;
  

  const hue = 95 + (h % 230);
  const dark = !document.documentElement.dataset.theme
               || document.documentElement.dataset.theme === "dark";
  return (_hueCache[b] = `hsl(${hue} ${dark ? "62% 62%" : "58% 38%"})`);
}


function forgetBrandColours(){ for(const k in _hueCache) delete _hueCache[k]; }


function brandColour(d){
  if(brand!=="__all") return brandColourName(brand);
  return brandColourName(brandsOf(d)[0]);
}



let _toastT=null;


function toast(msg,kind,ms){
  const el=document.getElementById("toast"); if(!el) return;
  el.textContent=msg; el.className="toast on"+(kind?" "+kind:"");
  clearTimeout(_toastT);
  if(ms === 0) return;
  _toastT=setTimeout(()=>{ el.className="toast"+(kind?" "+kind:""); }, ms || 2200);
}
 
function untoast(){
  const el=document.getElementById("toast"); if(!el) return;
  clearTimeout(_toastT);
  el.className = el.className.replace(/\bon\b/, "").trim();
}



const DEST=[
  {v:"all",  t:"Model directory", s:"Every release on file", c:"var(--b-minigt)",
   i:'<rect x="4" y="4" width="7" height="7" rx="1.6"/><rect x="13" y="4" width="7" height="7" rx="1.6"/><rect x="4" y="13" width="7" height="7" rx="1.6"/><rect x="13" y="13" width="7" height="7" rx="1.6"/>'},
  {v:"own",  t:"My garage",  s:"What is on the shelf", c:"var(--own)",
   i:'<path d="M4 10l8-5 8 5v9a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z"/><path d="M8 20v-6h8v6"/>'},
  {v:"order",t:"On the way", s:"Ordered, not arrived", c:"var(--order)",
   i:'<path d="M3 7h11v9H3z"/><path d="M14 10h4l3 3v3h-7z"/><circle cx="7" cy="18" r="1.6"/><circle cx="17" cy="18" r="1.6"/>'},
  {v:"want", t:"Want list",  s:"What you are chasing", c:"var(--b-poprace)",
   i:'<path d="M12 20s-7.5-4.6-7.5-9.4A4.1 4.1 0 0 1 12 8a4.1 4.1 0 0 1 7.5 2.6C19.5 15.4 12 20 12 20z"/>'},
  {v:"value",t:"Portfolio",  s:"What it cost, what it is worth", c:"var(--b-schuco)",
   i:'<circle cx="12" cy="12" r="8"/><path d="M12 4v8h8"/>'},
  {v:"stats",t:"Statistics", s:"How the collection is shaped", c:"var(--b-tarmac)",
   i:'<path d="M5 20V10M12 20V4M19 20v-7"/>'},
  {v:"miss", t:"Missing",    s:"Gaps in the catalogue", c:"var(--b-other)",
   i:'<circle cx="12" cy="12" r="8" stroke-dasharray="3 3"/>'},
  {v:"buy",  t:"In stock now", s:"On a shop shelf today", c:"var(--buy)",
   i:'<path d="M6 7h12l-1 13H7z"/><path d="M9 7a3 3 0 0 1 6 0"/>'},
  {v:"dupe", t:"Duplicates", s:"Cars you hold twice", c:"var(--b-xcartoys)",
   i:'<rect x="4" y="4" width="12" height="12" rx="2"/><path d="M8 20h10a2 2 0 0 0 2-2V8"/>'},
  {v:"exc",  t:"Exclusives", s:"Where a car was sold", c:"var(--b-para64)",
   i:'<path d="M12 3l2.5 5.5L20 9.5l-4 4 1 6-5-2.8L7 19.5l1-6-4-4 5.5-1z"/>'},
  {v:"badge",t:"Badges", s:"Milestones the collection has passed", c:"var(--gold)",
   i:'<path d="M12 3.2l6.9 4v7.9l-6.9 4-6.9-4V7.2z"/><circle cx="12" cy="11.1" r="2.8"/>'},
  

];


const DEST_GROUPS = [
  ["Yours",         ["own", "order", "want", "dupe"]],
  ["The catalogue", ["all", "miss", "buy", "exc"]],
  ["The figures",   ["value", "stats", "badge"]],
  ["Collectors",    ["club", "news"]]
];


const DEST_UNLISTED = [
  {v:"me", t:"Profile", s:"Who this collector is", c:"var(--b-schuco)",
   i:'<circle cx="12" cy="8.4" r="3.8"/><path d="M4.6 20c0-3.6 3.3-5.8 7.4-5.8s7.4 2.2 7.4 5.8"/>'},
  

  {v:"who", t:"Collector", s:"Another collector's page", c:"var(--b-schuco)",
   i:'<circle cx="12" cy="8.4" r="3.8"/><path d="M4.6 20c0-3.6 3.3-5.8 7.4-5.8s7.4 2.2 7.4 5.8"/>'},
  {v:"theirs", t:"Their collection", s:"What this collector holds", c:"var(--b-schuco)",
   i:'<path d="M4 10l8-5 8 5v9a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z"/><path d="M8 20v-6h8v6"/>'}
];


function curView(){
  if(typeof view!=="undefined" && view) return view;
  const b=$("#tabs").querySelector("button.on"); return b?b.dataset.v:"all";
}
function setView(v){
  const b=$("#tabs").querySelector(`[data-v="${v}"]`);
  if(b) b.click();
}


function destCounts(){
  const c={all:0,own:0,order:0,want:0,buy:0,miss:0,dupe:0,exc:0};
  for(let i=0;i<DATA.length;i++){
    const d=DATA[i];
    if(!countsAsCar(d)) continue;
    c.all++;
    if(isOwned(d)) c.own++; else if(isIncoming(d)) c.order++;
    if(d.w&&!d.o) c.want++;
    if(d.sh&&d.sh.length) c.buy++;
    if(!d.o) c.miss++;
    if(d.o&&qtyOf(d)>1) c.dupe++;
    if(d.ex||d.bond) c.exc++;
  }
  

  if(typeof badgeCount==="function"){ const n=badgeCount(); if(n) c.badge=n; }
  return c;
}


function drawerVisible(){
  return (typeof matchMedia==="function" && matchMedia("(min-width:1280px)").matches) || drawerOpen;
}
function paintNav(force){
  const box=document.getElementById("drnav"); if(!box) return;
  if(!force && !drawerVisible()){ NAV_STALE=true; return; }
  NAV_STALE=false;
  const v=curView(), counts=destCounts();
  const byV = {}; DEST.forEach(x => { byV[x.v] = x; });
  const row = x => {
    const n=(x.v in counts)?counts[x.v]:null;
    

    const sub = x.s;
    return `<button type="button" class="dr-item${x.v===v?" on":""}" data-v="${x.v}">
      <span class="ic" style="color:${x.c}"><svg viewBox="0 0 24 24">${x.i}</svg></span>
      <span class="lb"><b>${x.t}</b><i>${n===null?sub:n.toLocaleString()+" · "+sub}</i></span>
      ${x.v===v?'<span class="flag">HERE</span>':""}</span></button>`;
  };
  const placed = new Set();
  let html = "";
  for(const [head, vs] of DEST_GROUPS){
    const rows = vs.map(k => byV[k]).filter(Boolean);
    if(!rows.length) continue;
    rows.forEach(x => placed.add(x.v));
    html += `<p class="dr-sec">${head}</p>` + rows.map(row).join("");
  }
   
  const rest = DEST.filter(x => !placed.has(x.v));
  if(rest.length) html += `<p class="dr-sec">More</p>` + rest.map(row).join("");
  box.innerHTML = html;
}
let NAV_STALE=true;
 
function paintDrawerCard(force){
  if(!force && !drawerVisible()){ NAV_STALE=true; return; }
  const cur=document.getElementById("drcur"); if(cur) cur.textContent=(typeof CUR!=="undefined"?CUR:"GBP");
  const paid=document.getElementById("drpaid"), cnt=document.getElementById("drcount");
  if(!paid||!cnt) return;
  const own=ownedIn();
  const spent=own.reduce((s,d)=>s+paidReceipt(d),0);
  const pieces=piecesIn(own);
  paid.textContent=spent?priv(spent):"none";
  const k=document.querySelector(".dr-card-k");
  if(k) k.innerHTML='Total paid · <b>'+(typeof CUR!=="undefined"?CUR:"GBP")+'</b>';
  cnt.textContent=own.length.toLocaleString()+" cars · "+pieces.toLocaleString()+" pieces";
  /* LD-66: current value, the same sum Portfolio shows as "Collection value" */
  const valEl=document.getElementById("drvalue"), diffEl=document.getElementById("drdiff");
  if(valEl){
    const shelf=DATA.filter(d => isRelease(d)).filter(isOwned);   /* whole collection, like the card's total paid */
    const worth=shelf.reduce((s,d)=>s+valOf(d),0);
    valEl.textContent=shelf.length?(worth?priv(worth):"none"):"none";
    if(diffEl){
      diffEl.title=(shelf.length && worth && spent)?((worth-spent>=0?"Up":"Down")+" on total paid"):"";
      if(!shelf.length || !worth || !spent){ diffEl.textContent=""; diffEl.className="dr-diff"; }
      else{
        const dd=worth-spent, up=dd>=0;
        diffEl.className="dr-diff"+(moneyIsPrivate()?"":(up?" up":" dn"));
        diffEl.textContent=moneyIsPrivate()?privAmt(""):((up?"▲ +":"▼ −")+money(Math.abs(dd))
          +" "+(up?"up":"down"));
      }
    }
  }
  const note=document.getElementById("drnote");
  if(note) note.textContent="Brand totals overlap on purpose: a release sold under two names is one car, counted once overall.";
}
let drawerOpen=false, _drawerReturn=null;
function openDrawer(){
  drawerOpen=true; paintNav(true); paintDrawerCard(true);
  _drawerReturn=document.activeElement;
  document.getElementById("scrim").hidden=false;
  document.getElementById("drawer").classList.add("on");
  document.getElementById("navbtn").setAttribute("aria-expanded","true");
  document.body.style.overflow="hidden";
  const f=document.querySelector("#drnav .dr-item"); if(f) f.focus();
}
function closeDrawer(){
  if(!drawerOpen) return;
  drawerOpen=false;
  document.getElementById("scrim").hidden=true;
  document.getElementById("drawer").classList.remove("on");
  document.getElementById("navbtn").setAttribute("aria-expanded","false");
  document.body.style.overflow="";
  if(_drawerReturn&&_drawerReturn.focus) _drawerReturn.focus();
  _drawerReturn=null;
}
document.getElementById("navbtn").onclick=()=>{ drawerOpen?closeDrawer():openDrawer(); };
document.getElementById("scrim").onclick=closeDrawer;
document.getElementById("drnav").onclick=e=>{
  const b=e.target.closest(".dr-item"); if(!b) return;
  setView(b.dataset.v); closeDrawer();
};
document.getElementById("drport").onclick=()=>{ setView("value"); closeDrawer(); };
document.getElementById("drscan").onclick=()=>{ closeDrawer(); $("#scanbtn").click(); };
document.getElementById("drset").onclick=()=>{ closeDrawer(); setTimeout(()=>$("#skinbtn").click(),60); };
document.getElementById("drscan").onclick=()=>{ closeDrawer(); $("#scanbtn").click(); };
document.getElementById("drset").onclick=()=>{ closeDrawer(); setTimeout(()=>$("#skinbtn").click(),60); };



let KPI_DEFAULT="";
 


function fmtMonth(ym){
  const m = String(ym||"").match(/^(\d{4})-(\d{2})$/);
  if(!m) return String(ym||"");
  const MON=["January","February","March","April","May","June","July",
             "August","September","October","November","December"];
  const i = +m[2]-1;
  return (MON[i] ? MON[i] + " " + m[1] : String(ym));
}
function fmtDate(iso){
  const m=String(iso||"").match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if(!m) return esc(iso||"");
  const MON=["January","February","March","April","May","June","July",
             "August","September","October","November","December"];
  return (+m[3])+" "+MON[+m[2]-1]+" "+m[1];
}
function kpiHTML(list){
  return list.map(([k,l,v,t])=>
    `<div class="kpi ${k||""}"${t?` title="${esc(t)}"`:""}><b>${v}</b><i>${esc(l)}</i></div>`).join("");
}


function destKpis(){
  const v=curView();
  const live=d=>inLine(d)&&!d.k&&(!d.xc||d.o);
  if(v==="own"||v==="order"){
    const want=v==="own"?1:2;
    const mineL=DATA.filter(d=>live(d)&&d.o===want);
    const pieces=mineL.reduce((s,d)=>s+qtyOf(d),0);
    const cats=new Set(); mineL.forEach(d=>brandsOf(d).forEach(b=>cats.add(b)));
    

    const spend   = (v==="own" ? totalPaidOwned : totalPaidIncoming)(mineL);
    const standIn = v==="own" ? totalRetailStandIn(mineL) : 0;
    const priced  = mineL.filter(d => priceSource(d) === "receipt").length;
    return kpiHTML([
      [v==="own"?"own":"ord", v==="own"?"Cars owned":"On the way", mineL.length.toLocaleString(), "unique catalogue numbers"],
      ["","Pieces", pieces.toLocaleString(), "every copy counted"],
      ["","Catalogues", cats.size, [...cats].join(", ")],
      ["","Total paid", priv(spend), "what you actually paid, not an estimate"],
      ...(standIn?[["","Priced at retail", priv(standIn),
        "cars with no receipt anywhere, priced at what they sold for new. An estimate, kept out of Total paid."]]:[]),
      ["buy","Priced", mineL.length?Math.round(priced/mineL.length*100)+"%":"none",
        priced+" of "+mineL.length+" have a receipt on file"]
    ]);
  }
  if(v==="want"){
    const w=DATA.filter(d=>live(d)&&d.w&&!d.o);
    const byw=n=>w.filter(d=>d.w===n).length;
    const inStock=w.filter(d=>d.sh&&d.sh.length);
    const hits=inStock.filter(d=>d.mx!=null&&Math.min(...d.sh.map(z=>z[1]))<=d.mx).length;
    const cheapest=inStock.reduce((s,d)=>s+Math.min(...d.sh.map(z=>z[1])),0);
    return kpiHTML([
      ["","Wanted", w.length.toLocaleString()],
      ["ord","Priority", byw(2)],
      ["dup","Grail", byw(3)],
      ["buy","In stock now", inStock.length, "at a shop the page tracks"],
      ["own","Under your ceiling", hits, "a tracked shop is at or below the most you said you would pay"],
      

      ["","Cheapest all in", inStock.length?priv(cheapest):"none in stock", "buying every one of them at the lowest tracked price"]
    ]);
  }
  

  if(v==="badge" && typeof badgeState==="function"){
    const st=badgeState(), got=st.fams.filter(x=>x.earned);
    const tier=t=>got.filter(x=>x.cur.def.tier===t).length;
    const near=st.fams.filter(x=>!x.maxed&&!x.manual&&x.pct>0&&x.pct<1).sort((a,b)=>b.pct-a.pct)[0];
    return kpiHTML([
      ["own","Earned", got.length.toLocaleString(), "badges you have reached"],
      ["","On offer", st.fams.length.toLocaleString(), "badges you can earn"],
      ["","Gold and above", (tier("gold")+tier("platinum")+tier("signature")).toLocaleString()],
      ["ord", near?("Closest · "+near.title):"Closest",
        near?Math.round(near.pct*100)+"%":"none",
        near?(near.value.toLocaleString()+" of "+near.next.target.toLocaleString()+" "+near.next.def.unit)
            :"nothing in progress"]
    ]);
  }
  return null;
}



function emptyState(){
  const v=curView(), fs=activeFilters(), hasQ=(q||"").trim().length>0;
   
  const where = brand!=="__all" ? brand
    : (v==="theirs" ? ((window.CP_OWNER_POSS||"this collector\u2019s")+" collection")
      : ((v==="own"||v==="order"||v==="want"||v==="dupe") ? "your collection" : "the catalogue"));
  const act=(label,id)=>`<button type="button" class="btn sec" data-empty="${id}">${label}</button>`;
  let icon='<circle cx="12" cy="12" r="9" stroke-dasharray="3 4"/>', head="", body="", acts=[];
  if(hasQ){
    icon='<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>';
    head=`No car called \u201c${esc(q.trim())}\u201d`;
    body=`Nothing in ${esc(where)} matches that name or number.`;
    if(v==="own"||v==="order"||v==="want"||v==="dupe") acts.push(act("Search the catalogue","dir"));
    acts.push(act("Clear the search","q"));
    if(fs.filter(f=>f.k!=="q").length) acts.push(act("Clear the filters too","all"));
    if(brand!=="__all") acts.push(act("Look in every catalogue","brand"));
    

    if(typeof AUTH === "object" && AUTH) acts.push(act("Tell us it is missing","missing"));
  } else if(v==="want"){
    icon='<path d="M12 20s-7.5-4.6-7.5-9.4A4.1 4.1 0 0 1 12 8a4.1 4.1 0 0 1 7.5 2.6C19.5 15.4 12 20 12 20z"/>';
    head="Nothing on the want list yet";
    body="Tap the heart on any card and it turns up here, with the shops that have it and what they are asking.";
    acts.push(act("Browse the directory","dir"));
  } else if(v==="theirs"){
    

    icon='<path d="M4 10l8-5 8 5v9a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z"/><path d="M8 20v-6h8v6"/>';
    const _self = window.CP_OWNER_NAME === "You";
    const _any = !!(window.CP_THEIRS && window.CP_THEIRS.size);
    head = _any ? (_self ? "Nothing of yours matches" : "Nothing of theirs matches")
                : (_self ? "Nothing on your shelf here" : "Nothing on their shelf here");
    body = _any
      ? (_self ? "Your collection has cars in it, but none under the filters you have set."
               : "Their collection has cars in it, but none under the filters you have set.")
      : (_self ? "Register a car and it appears here."
               : "There is nothing in the part of their collection this page can show you.");
    if(fs.length) acts.push(act("Clear the filters","all"));
  } else if(v==="own"){
    icon='<path d="M4 10l8-5 8 5v9a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z"/><path d="M8 20v-6h8v6"/>';
    head=`Nothing from ${esc(where)} on the shelf`;
    body="Tap the tick on a card to put a car in the garage. It takes one press, and the price and condition can go in later.";
    acts.push(act("Browse the directory","dir"));
    if(brand!=="__all") acts.push(act("Look at every catalogue","brand"));
  } else if(v==="order"){
    head="Nothing on the way";
    body="Cars marked as ordered appear here until you mark them as arrived.";
    acts.push(act("Browse the directory","dir"));
  } else if(v==="dupe"){
    head="No duplicates";
    body="Every car you own is a single copy. Raise a car's quantity in its panel and it shows up here.";
  } else if(v==="buy"){
    head="Nothing in stock";
    body=`No shop the page tracks has a ${brand==="__all"?"car":esc(brand)+" car"} on the shelf under these filters.`;
    if(fs.length) acts.push(act("Clear the filters","all"));
  } else if(v==="exc"){
    head="Nothing in this group";
    body="No car matches the group you picked under the filters you have set.";
    if(fs.length) acts.push(act("Clear the filters","all"));
  } else if(fs.filter(f=>f.k!=="q").length){
    head="No car matches those filters";
    body=fs.filter(f=>f.k!=="q").map(f=>f.v).join(" \u00b7 ");
    acts.push(act("Clear the filters","all"));
  } else {
    head="Nothing here";
    body="There is nothing on file for this combination.";
  }
  return `<div class="es"><span class="es-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7">${icon}</svg></span>
    <h3>${head}</h3><p>${body}</p>${acts.length?`<div class="es-acts">${acts.join("")}</div>`:""}</div>`;
}
 
document.getElementById("value").addEventListener("click",e=>{
  const tr=e.target.closest("tr.upr"); if(!tr) return;
  const i=current.findIndex(x=>x.n===tr.dataset.n);
  if(i>-1) openCard(i);
  else { const d=byNum.get(tr.dataset.n); if(d){ current=[d]; openCard(0); } }
});
document.getElementById("heromore").onclick=()=>{
  const h=document.getElementById("hero"), b=document.getElementById("heromore");
  const on=h.classList.toggle("open");
  b.setAttribute("aria-expanded",String(on)); b.firstChild.nodeValue=on?"Less":"More";
};
document.getElementById("empty").onclick=e=>{
  const b=e.target.closest("[data-empty]"); if(!b) return;
  const w=b.dataset.empty;
  if(w==="q"||w==="all"){
    activeFilters().filter(f=>w==="q"?f.k==="q":true).forEach(f=>f.clear());
  }
  if(w==="brand"){ brand="__all"; line="__all"; }
  if(w==="dir"){ setView("all"); return; }
  if(w==="missing"){
    

    const typed = (q||"").trim();
    const looksLikeCode = /^[a-z]{2,6}[\s._-]*\d{2,6}[a-z0-9-]*$/i.test(typed);
    const pre = {};
    if(typed) pre[looksLikeCode ? "product_code" : "model"] = typed;
    

    if(brand && brand !== "__all"){
      const _isGroup = typeof _MEMBERS === "object" && _MEMBERS && _MEMBERS[brand];
      if(!_isGroup){
        pre.maker = brand;
      }else{
        const _own = (line !== "__all" && !isCross(line))
                     ? (rangeOwnerByName(line, _MEMBERS[brand]) || "") : "";
        if(_own) pre.maker = _own;
      }
    }
    

    const _ls = (typeof LINE_SCALE === "object" && LINE_SCALE)
                ? LINE_SCALE[line !== "__all" ? line : brand] : "";
    if(_ls) pre.scale = String(_ls).replace("/", ":");
    if(typeof openMissing === "function") openMissing(pre);
    return;
  }
  recount(); render(); paintFilters();
};

function paintHero(){
  const v=curView();
  const d=DEST.find(x=>x.v===v)||DEST_UNLISTED.find(x=>x.v===v)||DEST[0];
  const eb=document.getElementById("heroEyebrow"), ti=document.getElementById("heroTitle");
  const hero=document.getElementById("hero");
  if(hero) hero.style.setProperty("--bc", brand==="__all"?"var(--acc)":brandColourName(brand));
  const _x = (typeof EXTRA_VIEWS==="object" && EXTRA_VIEWS) ? EXTRA_VIEWS[v] : null;
  if(hero) hero.classList.toggle("hero-account", v==="badge"||v==="me"||!!_x);
  

  if(eb) eb.textContent = _x ? (_x.eyebrow || "")
                        : v==="badge" ? "Your milestones"
                        : v==="me" ? "Your profile"
                        : brand==="__all" ? "All catalogues" : brand;
  if(ti) ti.textContent = d.t;
  document.title = (v==="all"?"MYMINI164":d.t+" · MYMINI164");
   
  if(v==="me" && typeof displayName==="function"){
    const n = displayName();
    if(ti) ti.textContent = n;
    document.title = n + " · MYMINI164";
  }
}



let viewMode="grid";
try{ const m=localStorage.getItem("m164-viewmode"); if(m==="list"||m==="grid") viewMode=m; }catch(_){}
function paintViewMode(){
  const g=document.getElementById("grid"); if(g) g.classList.toggle("list", viewMode==="list");
  document.querySelectorAll("#viewtog button").forEach(b=>
    b.setAttribute("aria-pressed", String(b.dataset.m===viewMode)));
}
document.getElementById("viewtog").onclick=e=>{
  const b=e.target.closest("button"); if(!b) return;
  viewMode=b.dataset.m;
  savePref("m164-viewmode", viewMode);
  paintViewMode();
};



const SHEETS=[];


const DIALOGS = [];
function dialogTop(){ return DIALOGS.length ? DIALOGS[DIALOGS.length - 1] : null; }


function focusablesIn(el){
  if(!el) return [];
  return [...el.querySelectorAll(
    'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),'
    + 'textarea:not([disabled]),[tabindex]:not([tabindex="-1"])')]
    .filter(n => !n.hidden && n.offsetParent !== null);
}
function dialogOpen(panel, onClose, opener){
  if(!panel) return;
   
  const at = DIALOGS.findIndex(d => d.panel === panel);
  if(at > -1) DIALOGS.splice(at, 1);
  DIALOGS.push({panel, onClose, opener: opener || document.activeElement});
  document.body.style.overflow = "hidden";
  

  const f = focusablesIn(panel);
  try{ (f.length ? f[0] : panel).focus({preventScroll:true}); }
  catch(e){ try{ panel.focus(); }catch(_){} }
}
function dialogClose(panel){
  const at = DIALOGS.findIndex(d => d.panel === panel);
  if(at < 0) return false;
  const d = DIALOGS.splice(at, 1)[0];
  if(!DIALOGS.length && !drawerOpen && !$("#mask").classList.contains("on"))
    document.body.style.overflow = "";
  

  try{ if(d.opener && document.contains(d.opener)) d.opener.focus({preventScroll:true}); }catch(e){}
  return true;
}


addEventListener("keydown", e => {
  if(e.key !== "Tab") return;
  const top = dialogTop(); if(!top) return;
  const f = focusablesIn(top.panel);
  if(!f.length){ e.preventDefault(); try{ top.panel.focus(); }catch(_){} return; }
  const first = f[0], last = f[f.length - 1];
  const here = document.activeElement;
  if(!top.panel.contains(here)){ e.preventDefault(); (e.shiftKey ? last : first).focus(); return; }
  if(e.shiftKey && here === first){ e.preventDefault(); last.focus(); }
  else if(!e.shiftKey && here === last){ e.preventDefault(); first.focus(); }
}, true);

function openSheet(id){
  const m=document.getElementById(id+"mask");
  m.hidden=false;
  const sh=document.getElementById(id+"sheet");
  const btn=document.getElementById(id+"btn");
  if(btn) btn.setAttribute("aria-expanded","true");
  dialogOpen(sh || m, () => closeSheet(id), btn || document.activeElement);
}
function closeSheet(id){
  const m=document.getElementById(id+"mask");
  if(!m||m.hidden) return;
  m.hidden=true;
  const sh=document.getElementById(id+"sheet");
  dialogClose(sh || m);
  const btn=document.getElementById(id+"btn"); if(btn) btn.setAttribute("aria-expanded","false");
}


let FILTER_DEFAULTS=null;
function noteFilterDefaults(){ if(!FILTER_DEFAULTS) FILTER_DEFAULTS={line, brand}; }
function activeFilters(){
  const out=[];
  const defLine = !!(FILTER_DEFAULTS && brand===FILTER_DEFAULTS.brand && line===FILTER_DEFAULTS.line);
  if(defLine){
  } else if(line!=="__all"){
    const sel=document.getElementById("line");
    const opt=[...sel.options].find(o=>o.value===line);
    out.push({k:"line",lab:taxLabelHere("br","Range"),v:opt?opt.text.replace(/\s+\(\d+\/\d+\)$/,""):line,clear:()=>{line="__all";sel.value="__all";}});
  }
  

  for(const k of [...segPick])
    out.push({k:"seg:"+k, lab:taxLabelHere("seg","Segment"),
              v:k==="__none"?"Not placed":segName(k),
              clear:()=>{ segPick.delete(k); fillSegments(); }});
  for(const k of [...attrPick])
    out.push({k:"attr:"+k, lab:"Classification", v:attrName(k),
              clear:()=>{ attrPick.delete(k); fillAttrs(); }});
  

  for(const k of collects)
    out.push({k:"col:"+k, lab:"Collection", v:collectionLabel(k),
              clear:()=>{ collects.delete(k); }});
  if(marque) out.push({k:"marque",lab:"Marque",v:marque,clear:()=>{marque="";document.getElementById("marque").value="";}});
  

  for(const k of scalePick)
    out.push({k:"scale:"+k, lab:"Scale",
              v: k==="__none" ? "not stated" : k==="__box" ? "box scale" : k.replace("/",":"),
              clear:()=>{ scalePick.delete(k); fillScales(); }});
  if(relOnly) out.push({k:"rel",lab:"",v:"Released only",clear:()=>{relOnly=false;$("#relonly").classList.remove("on");}});
  if(chaseOnly) out.push({k:"chase",lab:"",v:"Chases you hold",clear:()=>{chaseOnly=false;$("#chaseonly").classList.remove("on");}});
  if(chaseMade) out.push({k:"chasex",lab:"",v:"Has a chase",clear:()=>{chaseMade=false;$("#chaseexists").classList.remove("on");}});
  if(chaseHunt) out.push({k:"chaseh",lab:"",v:"Chase still to find",clear:()=>{chaseHunt=false;$("#chasehunt").classList.remove("on");}});
  if(collabOnly) out.push({k:"collab",lab:"",v:"Collaborations",clear:()=>{collabOnly=false;$("#collabonly").classList.remove("on");}});
  

  for(const k of [...rarPick])
    out.push({k:"rar:"+k, lab:"Rarity",
              v: k === "__none" ? "Not established" : k,
              clear:()=>{ rarPick.delete(k); fillRarity(); }});
  if(noPreowned) out.push({k:"nopre",lab:"",v:"Pre-owned hidden",clear:()=>{noPreowned=false;$("#nopreowned").classList.remove("on");}});
  if(noBoxes) out.push({k:"nobox",lab:"",v:"Boxes hidden",clear:()=>{noBoxes=false;$("#noboxes").classList.remove("on");}});
  if(typeof showCanc!=="undefined"&&!showCanc) out.push({k:"canc",lab:"",v:"Cancelled hidden",clear:()=>{showCanc=true;$("#canctoggle").classList.remove("on");}});
  if((q||"").trim()) out.push({k:"q",lab:"Search",v:q.trim(),clear:()=>{q="";$("#q").value="";$("#qclear").classList.remove("on");}});
  return out;
}
function paintFilters(){
  const fs=activeFilters();
  const n=fs.filter(f=>f.k!=="q").length;
  const b=document.getElementById("filtn");
  if(b){ b.textContent=n; b.hidden=!n; }
  document.getElementById("filterbtn").classList.toggle("on", n>0);
  const box=document.getElementById("activef");
  if(box){
    box.innerHTML = fs.length<1 ? "" :
      fs.map((f,i)=>`<button type="button" class="fchip" data-f="${i}" aria-label="Remove filter ${esc(f.v)}">${f.lab?`<b>${esc(f.lab)}</b>`:""}${esc(f.v)}<span aria-hidden="true">×</span></button>`).join("")
      + (fs.length>1?`<button type="button" class="fchip clearall" data-f="-1">Clear all</button>`:"");
  }
  const sl=document.getElementById("sortlbl");
  if(sl){
    const o=[...document.getElementById("sort").options].find(o=>o.value===sort);
    sl.textContent=o?o.text.replace(/,.*$/,"").replace(/ A–Z$/,"").replace(/ release first$| first$/,"").trim():"Sort";
  }
}
document.getElementById("activef").onclick=e=>{
  const b=e.target.closest(".fchip"); if(!b) return;
  const i=+b.dataset.f, fs=activeFilters();
  if(i<0) fs.forEach(f=>f.clear()); else if(fs[i]) fs[i].clear();
  recount(); render(); paintFilters();
};


function drawBrandSheet(){
  const host = document.getElementById("brandlist"); if(!host) return;
  const qv = (document.getElementById("brandq")||{}).value || "";
  const want = qv.trim().toLowerCase();
  const have={}, all={};
  for(const d of DATA){
    if(!countsAsCar(d)) continue;
    

    for(const bn of brandKeys(d)){ all[bn]=(all[bn]||0)+1; if(isOwned(d)) have[bn]=(have[bn]||0)+1; }
  }
  const hit = b => !want || b.toLowerCase().includes(want);
  

  

  const houseOf = b => { const G = (typeof BRAND_GROUP === "object" && BRAND_GROUP) ? BRAND_GROUP : {};
    if(G[b]) return G[b];
    for(const k in G) if(G[k] === b) return b;
    return null; };
  const gkey = (b, n) => { const g = houseOf(b);
    if(!g) return [n[b]||0, b];
    let top = 0; for(const x of BRANDS) if(houseOf(x) === g) top = Math.max(top, n[x]||0);
    return [top, g, n[b]||0, b]; };
  const bySize = n => (a, c) => {
    const ka = gkey(a, n), kc = gkey(c, n);
    return (kc[0]||0) - (ka[0]||0)
        || String(ka[1]).localeCompare(String(kc[1]))
        || (kc[2]||0) - (ka[2]||0)
        || String(ka[3]||a).localeCompare(String(kc[3]||c));
  };
  

  const byName = (a, c) => String(a).localeCompare(String(c));
  const mine = BRANDS.filter(b => (have[b]||0) > 0 && hit(b)).sort(byName);
  const rest = BRANDS.filter(b => !(have[b]||0) && hit(b)).sort(byName);
  void bySize;
  

  let oAll = 0, oHave = 0;
  for(const d of DATA){ if(!countsAsCar(d)) continue; oAll++; if(isOwned(d)) oHave++; }
  const pick = (b, label, h, a) =>
      `<button type="button" class="brandpick${b===brand?" on":""}" data-b="${esc(b)}">`
    + `<b>${esc(label)}</b><i>${h.toLocaleString()}/${a.toLocaleString()}</i></button>`;
  const pins = pinnedBrands();
  

  const row = b => {
    const up = pins.indexOf(b) > -1;
    const tag = "";
    

    return `<div class="brandrow">`
      + `<button type="button" class="brandpick${b===brand?" on":""}" data-b="${esc(b)}">`
      + `<b>${esc(b)}${tag?`<span class="bgroup">${esc(tag)}</span>`:""}</b>`
      + `<i>${(have[b]||0).toLocaleString()}/${(all[b]||0).toLocaleString()}</i></button>`
      + `<button type="button" class="pinbtn${up?" on":""}" data-pin="${esc(b)}"`
      + ` aria-pressed="${up}"`
      + ` title="${up?"On the row. Tap to take it off.":"Pin it to the row."}">`
      + `<span aria-hidden="true">${up?"\u25C6":"\u25C7"}</span>`
      + `<span class="vh">${up?"Pinned to the row":"Pin to the row"}</span></button>`
      + `</div>`; };
  host.innerHTML =
    (hit("overall") || hit("everything") || !want
      ? `<div class="brandgrid">${pick("__all", "Overall collection", oHave, oAll)}</div>` : "")
    + (mine.length ? `<p class="fl">What you collect</p><div class="brandgrid">${mine.map(row).join("")}</div>` : "")
    + (rest.length ? `<p class="fl">${mine.length?"Everything else":"Every catalogue"}</p><div class="brandgrid">${rest.map(row).join("")}</div>` : "")
    + (!mine.length && !rest.length ? `<p class="hint">No catalogue here matches that.</p>` : "");
}
document.getElementById("brandx").onclick=()=>closeSheet("brand");
document.getElementById("brandmask").onclick=e=>{ if(e.target.id==="brandmask") closeSheet("brand"); };
document.getElementById("brandq").oninput=drawBrandSheet;


function pickBrand(b){
  if(!b) return false;
  

  if(b !== "__all" && BRANDS.indexOf(b) < 0
     && typeof _GROUP_OF === "object" && _GROUP_OF && _GROUP_OF[b]
     && BRANDS.indexOf(_GROUP_OF[b]) > -1){
    b = _GROUP_OF[b];
  }
  if(b !== "__all" && BRANDS.indexOf(b) < 0) return false;
  brand = b; line = "__all";
  closeSheet("brand");
  

  if(marque && !DATA.some(d => inBrand(d) && d.m === marque)) marque = "";
  fillLines(); paintBrands(); fillMarques(); recount(); render(); paintFilters();
  if(typeof drawStats === "function") drawStats();
  return true;
}
document.getElementById("brandlist").onclick=e=>{
  const pin=e.target.closest(".pinbtn");
  if(pin){ togglePin(pin.dataset.pin); return; }
  const b=e.target.closest(".brandpick"); if(!b) return;
  pickBrand(b.dataset.b);
};
document.getElementById("filterbtn").onclick=()=>{ fillCollectionSheet(); fillRarity(); fillSegments(); fillAttrs(); fillScales(true); openSheet("filter"); };
document.getElementById("filterx").onclick=()=>closeSheet("filter");
document.getElementById("filtermask").onclick=e=>{ if(e.target.id==="filtermask") closeSheet("filter"); };
document.getElementById("filterclear").onclick=()=>{
  activeFilters().filter(f=>f.k!=="q").forEach(f=>f.clear());
  recount(); render(); paintFilters();
  fillCollectionSheet(); fillRarity(); fillSegments(); fillAttrs();
  toast("Filters cleared");
};
document.getElementById("sortbtn").onclick=()=>{
  const sel=document.getElementById("sort");
  document.getElementById("sortlist").innerHTML=[...sel.options].map(o=>
    `<button type="button" class="sortopt${o.value===sort?" on":""}" data-s="${o.value}">${esc(o.text)}${o.value===sort?'<em>✓</em>':""}</button>`).join("");
  openSheet("sort");
};



const SRC_WORD = {
  OFFICIAL_MANUFACTURER:"the manufacturer", OFFICIAL_CATALOGUE:"the maker's own catalogue",
  OFFICIAL_ANNOUNCEMENT:"an official announcement", DISTRIBUTOR:"an authorised distributor",
  SPECIALIST_RETAILER:"a specialist retailer", COLLECTOR_DATABASE:"a collector database",
  AUCTION_RESULT:"an auction result", MARKETPLACE_SOLD:"completed sales",
  MARKETPLACE_LISTING:"a marketplace listing", COMMUNITY_SOURCE:"a community source",
  OWNER_RECORD:"your own records"
};


var RARWHY = null, _rwGot = null;
function rarWhyLoad(){
  if(_rwGot) return _rwGot;
  const loading = (document.readyState === "loading");
  if(typeof RARWHY_URL === "string" && RARWHY_URL){
    _rwGot = fetch(RARWHY_URL, {cache:"force-cache"})
      .then(r => r.ok ? r.json() : {}).then(j => { RARWHY = j || {}; }).catch(() => { RARWHY = {}; });
    return _rwGot;
  }
  const el = document.getElementById("raritydata");
  if(!el && loading) return Promise.resolve();
  RARWHY = {};
  if(el){ try{ RARWHY = JSON.parse(el.textContent) || {}; }catch(e){} }
  _rwGot = Promise.resolve();
  return _rwGot;
}
async function openWhy(n){
  const d = byNum.get(n); if(!d) return;
  let r = rarityOf(d); if(!r) return;
  openSheet("why");
  const _t0 = document.getElementById("whytitle");
  if(_t0) _t0.textContent = (d.t ? String(d.t) : n);
  document.getElementById("whybody").innerHTML = "<p class='whyhead'>Reading the evidence\u2026</p>";
  await rarWhyLoad();
  const w = (RARWHY && RARWHY[n]) || {};
  r = Object.assign({}, r, w);
  const ev = (r.e || []).map(x => `
    <div class="evrow"><b>${esc(x.w)}</b>
      <i>${esc(SRC_WORD[x.t] || "a source")}${x.n ? ": " + esc(x.n) : ""}</i>
      ${x.x ? `<div class="evnote">${esc(x.x)}</div>` : ""}
    </div>`).join("");
  const conflict = r.k ? `<div class="whywarn"><b>Sources disagree.</b> ${
      r.k.map(c => esc(c.source)).join(" and ")} give different production figures for this
      release. The more authoritative one leads and the disagreement is kept rather than
      tidied away, which is why the confidence above is lower than it would otherwise be.</div>` : "";
  const capped = (r.q === 0) ? `<div class="whywarn">Nobody has published how many of these were
      made. The score rests on what kind of release it is and how it was sold, which can
      say a great deal and cannot say a number, so it is held below the top of the
      scale however special the release.</div>` : "";
  document.getElementById("whybody").innerHTML =
    `<p class="whyhead"><b>${r.s} / 100 &middot; ${esc(r.b)}</b>, confidence ${esc(r.c.toLowerCase())}.<br>
     This is how scarce the release itself appears to be: how few were made, and how
     narrowly they were sold. It is <b>not</b> what one is worth, <b>not</b> how many
     MYMINI164 members own one, and <b>not</b> how badly people want one. Those are three
     separate figures and they sit in their own rows on the card.</p>
     ${ev || "<p class='whyhead'>No evidence recorded.</p>"}
     ${conflict}${capped}
     <p class="whyhead" style="margin:14px 0 0">Worked out by <code>${esc(r.a || "rarity-v1")}</code>.
     If the method changes, every score is recalculated rather than left as it was.</p>`;
}
document.getElementById("whyx").onclick = () => closeSheet("why");
document.getElementById("whymask").onclick = e => { if(e.target.id === "whymask") closeSheet("why"); };


document.addEventListener("click", e => {
  const b = e.target.closest && e.target.closest(".whybtn");
  if(b && b.dataset.why){ e.preventDefault(); openWhy(b.dataset.why); }
});

document.getElementById("sortx").onclick=()=>closeSheet("sort");
document.getElementById("sortmask").onclick=e=>{ if(e.target.id==="sortmask") closeSheet("sort"); };
document.getElementById("sortlist").onclick=e=>{
  const b=e.target.closest(".sortopt"); if(!b) return;
  const sel=document.getElementById("sort");
  sel.value=b.dataset.s;
  sel.dispatchEvent(new Event("change"));
  closeSheet("sort"); paintFilters();
};



function railChrome(box){
  const onBtn=box.querySelector("button.on");
  if(onBtn && box.scrollWidth>box.clientWidth+4){
    const l=onBtn.offsetLeft, r=l+onBtn.offsetWidth, pad=14;
    if(l-pad < box.scrollLeft || r+pad > box.scrollLeft+box.clientWidth)
      box.scrollLeft = Math.max(0, l-pad);
  }
  const fade=()=>{ box.classList.toggle("fade-l", box.scrollLeft>4);
                   box.classList.toggle("fade-r", box.scrollLeft+box.clientWidth < box.scrollWidth-4); };
  fade(); box.onscroll=fade;
}



function syncStickyTops(){
  const bar=document.querySelector(".appbar"), rail=document.querySelector(".railwrap");
  if(!bar||!rail) return;
  const top=Math.round(bar.getBoundingClientRect().height);
  const st=document.documentElement.style;
  st.setProperty("--rail-top", top+"px");
  st.setProperty("--toolbar-top", (top+Math.round(rail.getBoundingClientRect().height))+"px");
}
addEventListener("resize", syncStickyTops);


let _railT=null;
addEventListener("resize", () => {
  clearTimeout(_railT);
  _railT = setTimeout(() => {
    ["brands","lines"].forEach(id => {
      const box = document.getElementById(id);
      if(box && typeof railChrome === "function") railChrome(box);
    });
  }, 90);
});



function pinnedBrands(){
  let want = null;
  try{ const raw = localStorage.getItem(PIN_KEY); if(raw) want = JSON.parse(raw); }catch(e){}
  if(!Array.isArray(want)) want = PIN_DEFAULT;
  

  if(!Array.isArray(BRANDS) || !BRANDS.length) return want.slice();
  

  const keep = want.filter(b => BRANDS.indexOf(b) > -1);
  if(keep.length) return keep;
  return PIN_DEFAULT.filter(b => BRANDS.indexOf(b) > -1);
}
function setPinnedBrands(list){
  savePref(PIN_KEY, JSON.stringify(list));
  paintBrands();
  if(document.getElementById("brandsheet") &&
     document.getElementById("brandsheet").classList.contains("on")) drawBrandSheet();
}
function togglePin(b){
  if(!b || b === "__all" || BRANDS.indexOf(b) < 0) return;
  const now = pinnedBrands();
  const at = now.indexOf(b);
  if(at > -1){
    

    if(now.length === 1){ toast("Keep at least one catalogue on the row"); return; }
    now.splice(at, 1);
    toast(b + " taken off the row");
  } else {
    now.push(b);
    toast(b + " pinned to the row");
  }
  setPinnedBrands(now);
}

function paintBrands(){
  const box=$("#brands"); if(!box) return;
  refreshBrands();
  

  

  

  const _have={}, _all={}, _coming={};
  

  const _thSet = (curView()==="theirs" && window.CP_THEIRS && window.CP_THEIRS.size)
                 ? window.CP_THEIRS : null;
  for(const d of DATA){
    if(!countsAsCar(d)) continue;
    

    const bs=brandKeys(d);
    const got    = _thSet ? _thSet.has(d.n) : isOwned(d);
    const coming = _thSet ? false           : isIncoming(d);
    _all["__all"]=(_all["__all"]||0)+1;
    if(got) _have["__all"]=(_have["__all"]||0)+1;
    if(coming) _coming["__all"]=(_coming["__all"]||0)+1;
    for(const bn of bs){
      _all[bn]=(_all[bn]||0)+1;
      if(got) _have[bn]=(_have[bn]||0)+1;
      if(coming) _coming[bn]=(_coming[bn]||0)+1;
    }
  }
  let rail = pinnedBrands().slice();
  

  if(brand !== "__all" && rail.indexOf(brand) < 0) rail.push(brand);
  

  if(typeof _GROUP_OF === "object" && _GROUP_OF){
    const onRail = new Set(rail);
    rail = rail.filter(b => {
      const house = _GROUP_OF[b];
      if(house && onRail.has(house) && b !== brand) return false;      
      if(_MEMBERS[b] && _MEMBERS[b].some(m => onRail.has(m) && m === brand)) return false;
      return true;                                                     
    });
  }
  const hidden = BRANDS.length - rail.length;
  const opts=["__all",...rail];
  box.innerHTML=opts.map(b=>{
    

    const name = b==="__all" ? (innerWidth<=760 ? "Overall" : "Overall collection") : b;
    const on = b===brand;
    

    

    const have=_have[b]||0, all=_all[b]||0, coming=_coming[b]||0;
    const _whose = _thSet ? "on their shelf" : "owned";
    const what=`${have.toLocaleString()} of ${all.toLocaleString()} ${_whose}`
      + (coming ? `, ${coming.toLocaleString()} more on the way` : "");
    return `<button type="button" aria-pressed="${on}" data-b="${esc(b)}" class="${on?"on":""}"`
      + ` title="${b==="__all"?"Every car on file, each counted once: "+what:esc(b)+": "+what}">`
      + `${esc(name)} <i>${have}/${all}</i></button>`;
  }).join("")
  + (hidden > 0
     ? `<button type="button" class="brandmore" id="brandmore"`
       + ` title="Every catalogue on file, with a search box">`
       + `More <i>+${hidden}</i></button>`
     : "");
  railChrome(box);
  const note=$("#brandnote");
  if(note){
    const shared=DATA.filter(d=>brandsOf(d).length>1).length;   
    note.textContent = brand==="__all"
      ? (shared ? `${shared} of these are in two catalogues and are counted once here.` : "")
      : (shared ? `Brand totals overlap: ${shared} release${shared===1?" is":"s are"} in two catalogues, counted once in the overall figure.` : "");
  }
}
$("#brands").onclick=e=>{
   
  if(e.target.closest("#brandmore")){
    const box=document.getElementById("brandq"); if(box) box.value="";
    drawBrandSheet(); openSheet("brand");
    if(box) setTimeout(()=>box.focus(), 60);
    return;
  }
  const b=e.target.closest("button[data-b]"); if(!b) return;
  

  pickBrand(b.dataset.b);
};
fillLines(); paintBrands(); paintLines(); syncStickyTops();


const marques=[...new Set(DATA.map(d=>d.m))].sort((a,b)=>a.localeCompare(b));
function fillMarques(){
  

  const tot={}, own={};
  for(const d of DATA){
    if(!countsAsCar(d) || !inLine(d)) continue;
    const m=d.m; if(!m) continue;
    tot[m]=(tot[m]||0)+1;
    if(isOwned(d)) own[m]=(own[m]||0)+1;
  }
  

  const PAR = (typeof MARQUE_PARENT === "object" && MARQUE_PARENT) ? MARQUE_PARENT : {};
  const KIND = (typeof MARQUE_KIND === "object" && MARQUE_KIND) ? MARQUE_KIND : {};
  const ms=Object.keys(tot).sort((a,b)=>
     
    (PAR[a]||a).localeCompare(PAR[b]||b) || (PAR[a]?1:0)-(PAR[b]?1:0) || a.localeCompare(b));
  $("#marque").innerHTML=`<option value="">All marques</option>`+ms.map(m=>{
    const note = PAR[m] ? " · " + PAR[m] : KIND[m] === "constructor" ? " · race constructor" : "";
    return `<option value="${esc(m)}">${esc(m)}${esc(note)} (${own[m]||0}/${tot[m]})</option>`;
  }).join("");
  if(marque && !ms.includes(marque)){ marque=""; }
  

  $("#marque").value = marque || "";
  fillScales();
}


/* The scale counts belong to the list on screen, so they follow it when the view changes (29 Dec 2026).
   After the cars are drawn, and only if the filter panel is in sight: opening it makes them again anyway. */
function scalesFollow(){
  if(scalesFor === view || scalesWait) return;
  const row = document.getElementById("scalerow");
  if(!row || !row.parentElement.getClientRects().length) return;
  scalesWait = setTimeout(() => { scalesWait = 0; if(scalesFor !== view) fillScales(true); }, 60);
}
/* keep: a chosen scale stays chosen when this list has only one scale, or none. Passing through an
   empty want list must not take the member's filter away. */
function fillScales(keep){
  scalesFor = view;
  

  const { c, none } = countsWithout(scalePick, d => {
    const v = scaleOf(d).s;
    if(v) return [v];
    return scaleKindOf(d) === "box" ? ["__box"] : [];
  });
  

  const own = {};
  for(const d of DATA){
    if(!countsAsCar(d) || !inLine(d) || !isOwned(d)) continue;
    const v = scaleOf(d).s;
    const k = v || (scaleKindOf(d) === "box" ? "__box" : "__none");
    own[k] = (own[k] || 0) + 1;
  }
  

  const denom = v => { const m = String(v).match(/(\d+)\s*$/); return m ? +m[1] : 1e9; };
  const ratios = Object.keys(c).filter(k => k !== "__box")
    .sort((a, b) => denom(a) - denom(b) || a.localeCompare(b));
  const entries = ratios.map(v => ({
    k: v, lab: v.replace("/", ":"), n: c[v],
    title: (own[v] || 0) + " of " + c[v] + " in your collection at " + v.replace("/", ":")
  }));
  if(c.__box) entries.push({ k: "__box", lab: "box scale", n: c.__box,
    title: "built to fill a box rather than to a ratio, and the ratio this one works out "
         + "at is not printed. " + (own.__box || 0) + " of " + c.__box + " in your collection" });
  

  const TAIL = 10;
  const big = entries.filter(e => e.n >= TAIL || scalePick.has(e.k));
  const tail = entries.filter(e => !(e.n >= TAIL || scalePick.has(e.k)));
  const shown = scaleShowAll ? entries : big;
  

  const useful = entries.length + (none ? 1 : 0) > 1;
  if(!useful){
    if(!keep) scalePick.clear();
    const r = document.getElementById("scalerow"), l = document.getElementById("scalelab");
    if(r){ r.innerHTML = ""; r.hidden = true; }
    if(l) l.hidden = true;
    return;
  }
  chipRow("scalerow", "scalelab", shown, scalePick, none, "scale not stated",
          "no source states a scale for these, so none is claimed. "
          + (own.__none || 0) + " of " + none + " in your collection", "scale");
   
  const row = document.getElementById("scalerow");
  if(row && tail.length){
    const n = tail.length, held = tail.reduce((a, e) => a + e.n, 0);
    row.insertAdjacentHTML("beforeend",
      `<button type="button" class="chip chip-more" data-scalemore="1" title="${
        esc(scaleShowAll ? "fold the " + n + " scales with fewer than " + TAIL + " releases away again"
          : n + " more ratios, " + held + " releases between them. Mostly box-scale ranges, "
            + "where every release works out at its own ratio")}">${
        scaleShowAll ? "fewer" : "+" + n + " more"}</button>`);
  }
}
function inScale(d){
  if(!scalePick.size) return true;
  const v = scaleOf(d).s;
  if(v) return scalePick.has(v);
  return scalePick.has(scaleKindOf(d) === "box" ? "__box" : "__none");
}
fillMarques();
$("#sort").insertAdjacentHTML("beforeend",
   `<option value="val">Most valuable first</option>`+
   `<option value="new">Newest release first</option>`+
   `<option value="old">Oldest release first</option>`);



function esc(s){ return String(s==null?"":s)
  .replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")
  .replace(/"/g,"&quot;").replace(/'/g,"&#39;"); }
function relKey(d){ return d.yr ? (+d.yr)*100 + (d.mo||0) : 0; }   




const ETA_MON={JAN:1,FEB:2,MAR:3,APR:4,MAY:5,JUN:6,JUL:7,AUG:8,SEP:9,OCT:10,NOV:11,DEC:12};
function etaLate(v){
  const s=String(v||"").trim().toUpperCase();
  let m=s.match(/^Q([1-4])\s+(\d\d)$/), end;
  if(m) end=new Date(2000+ +m[2], +m[1]*3, 1);
  else{
    m=s.match(/^([A-Z]{3})\s+(\d\d)$/);
    if(!m||!ETA_MON[m[1]]) return false;
    end=new Date(2000+ +m[2], ETA_MON[m[1]], 1);
  }
  return end.getTime() <= Date.now();
}
 


var _scopeGen = 0;
var _scopeSig = "";


function paintScopeChrome(force){
  

  const sig = [brand, line, marque, [...scalePick].sort().join(","), typeof CUR === "string" ? CUR : "",
               _scopeGen].join("\u0000");
  if(!force && sig === _scopeSig) return;
  _scopeSig = sig;
  if(typeof fillLines==="function") fillLines();
  if(typeof paintBrands==="function") paintBrands();
  if(typeof fillMarques==="function") fillMarques();
}
function forgetScopeChrome(){ _scopeSig = ""; }
let _hayCache = new WeakMap();


let _numCache = new WeakMap();


let _hayWarmed = false;
let _words = null, _wordsPart = [], _tails = null;
let _warmRun = 0, _warmAgain = 0;   // the shop prices arrive after start-up and clear all this: prepare it again, or the first search pays for it
// With one car given (a tick, a note, a copy), only that car is read again; without, everything is.
function clearSearchCache(only){
  _tails = null; _qPlan = null;
  const one = !!(only && _words && _wordsFit());
  if(one){ _hayCache.delete(only); _numCache.delete(only); _words.dirty.add(only); }
  else{ _hayCache = new WeakMap(); _numCache = new WeakMap(); _words = null; _wordsPart = []; _hayWarmed = false; }
  if(_warmRun && !one){ _warmRun++; clearTimeout(_warmAgain); _warmAgain = setTimeout(() => warmSearchCache(0), 500); }
  

  

  

  _scopeGen = (_scopeGen || 0) + 1;
  

  if(typeof clearBadgeCache==="function") clearBadgeCache();
  if(typeof scheduleBadgeCheck==="function") scheduleBadgeCheck();
}


function _hayFor(d){
  let hay = _hayCache.get(d);
  if(hay === undefined){
    let s = "";
    const add = v => { if(v) s += "\u0000" + v; };
    add(d.t); add(d.n); add(d.x); add(d.m); add(d.br); add(d.src); add(d.note);
    add(d.col); add(d.tn); add(d.cb); add(d.ev); add(d.fam);
    

    add(d.jp); add(d.jan);
    

    if(d.ms){
      add(d.ms.driver); add(d.ms.builder); add(d.ms.team); add(d.ms.chassis);
      add(d.ms.series); add(d.ms.event); add(d.ms.livery);
      

      for(const who of (d.ms.crew || [])) add(who);
      for(const also of (d.ms.event_also || [])) add(also);
      add(d.ms.result); add(d.ms.role);
      if(d.ms.season) s += "\u0000" + d.ms.season;
      if(d.ms.no != null) s += "\u0000#" + d.ms.no + "\u0000no." + d.ms.no;
    }
    

    if(Array.isArray(d.hwa) && typeof attrDef === "function")
      for(const c of d.hwa){
        const a = attrDef(c);
        if(a){ add(a.lab); add(a.short); }
      }
    

    if(typeof segOf === "function"){
      const _sg = segOf(d);
      if(_sg && typeof segName === "function") add(segName(_sg));
    }
     
    const _sc = scaleOf(d).s;
    if(_sc) s += "\u0000" + _sc + "\u0000" + _sc.replace(":", "/");
    if(d.pnum) s += "\u0000no." + d.pnum;
    const bs = brandsOf(d);
    for(let i = 0; i < bs.length; i++) s += "\u0000" + bs[i];
    hay = s.toLowerCase().replace(/[\u2018\u2019\u02bc]/g, "'");
    _hayCache.set(d, hay);
  }
  return hay;
}




/* EVERY-WORD SEARCH (28 Dec 2026). "ford mustang 1967" finds a car when each typed word is found in it,
   in any order. The rule, the same for the website and both apps:
   1. Plain text: lower case, accents and apostrophes dropped, letters that are not an accent written
      plainly (\u00f8 is o, \u00e6 is ae, \u0153 is oe, \u0142 is l, \u0111 and \u00f0 are d, \u00fe is th, \u0131 is i, \u00df is ss), "&" becomes "and", everything else that is
      not a letter or a digit becomes a space. Before that, a scale is made one word ("1:64", "1/64" and
      "1-64" are 1x64) and a race number is spelt out ("#23" is no 23). The car's text is what search
      already read, plus its two years.
   2. A typed word loses its hyphens, dots and slashes ("GT-R" is gtr). Digits only, with a mark between
      them ("2.5"), stay as neighbours and must be found as those neighbours.
   3. A typed word is found when it starts a word of the car, or is two or more whole neighbouring words
      run together ("gtr" finds "GT-R", "landcruiser" finds "Land Cruiser"). A word that starts with a
      digit may also start straight after a letter ("34" finds "R34"), and so may a word of three or more
      characters that starts with a letter and ends with a digit ("r34" finds "BNR34"). A word that ends
      with a digit must not be followed by another digit ("f1" does not find "F12"), and a single digit
      must be a whole word ("formula 1" does not find every 1:64 Formula E car).
   4. A maker's name of two or more words, typed among others, must be found as that whole name ("mini gt
      porsche" does not find a Minichamps Porsche GT3).
   Number, barcode, retired-number and maker-name searches keep their own rules and never reach this. */
const _PLAIN_LETTERS = {"\u00f8":"o","\u00e6":"ae","\u0153":"oe","\u0142":"l","\u0111":"d","\u00f0":"d","\u00fe":"th","\u0131":"i","\u00df":"ss"};
function plainWords(t){
  let s = String(t == null ? "" : t).toLowerCase();
  if(s.includes("&")) s = s.replace(/&/g, " and ");
  if(s.includes("#")) s = s.replace(/#(?=[0-9])/g, " no ");
  s = s.replace(/(^|[^0-9a-z])1 ?[:\/-] ?([0-9]{1,3})(?![0-9a-z])/g, "$1 1x$2 ");
  if(/[^\x00-\x7f]/.test(s)) s = s.replace(/[\u00a0\u00d7\u2010-\u2015\u201c\u201d\u2026\u2605]/g, " ");   // the common marks, quickly
  if(/[^\x00-\x7f]/.test(s)){
    s = s.normalize("NFKD").replace(/[\u0300-\u036f\u2018\u2019\u02bc]/g, "").toLowerCase().replace(/[\u00f8\u00e6\u0153\u0142\u0111\u00f0\u00fe\u0131\u00df]/g, c => _PLAIN_LETTERS[c]);
    return s.replace(/'/g, "").replace(/[^\p{L}\p{N}\u3099\u309a]+/gu, " ").trim();
  }
  if(s.includes("'")) s = s.replace(/'/g, "");
  return s.replace(/[^a-z0-9]+/g, " ").trim();
}
function _wordsOf(d){ return " " + plainWords(_hayFor(d) + " " + (d.yr || "") + " " + (d.cyr || "")) + " "; }
// Still the same list of cars, perhaps with cars added at the end?
function _wordsFit(){ return _words.of === DATA && DATA.length >= _words.n && DATA[_words.n - 1] === _words.last; }
// Every car's words in one long text, a line each. Reading one text is several times quicker than 145,000 small ones.
function _wordsAll(){
  if(_words && _wordsFit()) return _words;
  const n = DATA.length, rows = _wordsPart.of === DATA && _wordsPart.length <= n ? _wordsPart : [];
  for(let i = rows.length; i < n; i++) rows.push(_wordsOf(DATA[i]));
  const at = new Uint32Array(n + 1);
  for(let i = 0; i < n; i++) at[i + 1] = at[i] + rows[i].length + 1;
  _words = {of: DATA, n, last: DATA[n - 1], dirty: new Set(), at, text: rows.join("\n") + "\n"};
  _wordsPart = [];
  return _words;
}
let _makerNames = null, _makerNamesFor = null;
function _longMakerNames(){
  const B = typeof BRANDS === "object" && Array.isArray(BRANDS) ? BRANDS : [];
  if(_makerNamesFor !== B || !_makerNames){
    _makerNamesFor = B;
    _makerNames = B.map(plainWords).filter(n => n.includes(" ")).sort((a, b) => b.length - a.length);
  }
  return _makerNames;
}
function typedWords(t){
  const out = [];
  let rest = String(t || "");
  const typed = " " + plainWords(rest) + " ";
  const maker = _longMakerNames().find(n => typed.includes(" " + n + " "));
  if(maker){ out.push({w: maker, near: " " + maker + " "}); rest = typed.replace(" " + maker + " ", " "); }
  for(const raw of rest.split(/\s+/)){
    const parts = plainWords(raw); if(!parts) continue;
    if(/^[0-9]+( [0-9]+)+$/.test(parts)){ out.push({w: parts, near: " " + parts + " "}); continue; }
    const w = parts.replace(/ /g, "");
    out.push({w, near: null, dig9: /[0-9]$/.test(w), one: /^[0-9]$/.test(w), inner: /^[0-9]./.test(w) || /^[a-z].+[0-9]$/.test(w),
              run: w.length > 1 && !/^[0-9]+$/.test(w)
                ? new RegExp(" " + Array.from(w).join(" ?") + " ", "gu") : null});
  }
  return out.sort((a, b) => b.w.length - a.w.length);
}
function _startsWord(W, i, t){
  const before = W.charCodeAt(i - 1), after = W.charCodeAt(i + t.w.length);
  if(t.one) return before === 32 && after === 32;
  return (before === 32 || (t.inner && before > 57)) && !(t.dig9 && after >= 48 && after <= 57);
}
function _wordHit(W, t){
  if(t.near) return W.includes(t.near);
  for(let i = W.indexOf(t.w); i > 0; i = W.indexOf(t.w, i + 1)) if(_startsWord(W, i, t)) return true;
  if(!t.run) return false;
  t.run.lastIndex = 0;
  return t.run.test(W);
}
// The cars that have every typed word: the longest word is looked for in the one long text, the others
// only in the cars that have it.
function carsWithWords(words){
  const {text, at, n, of, dirty} = _wordsAll(), first = words[0], rest = words.slice(1), out = new Set();
  let row = 0;
  const take = pos => {
    let lo = row, hi = n;
    while(hi - lo > 1){ const mid = (lo + hi) >> 1; if(at[mid] <= pos) lo = mid; else hi = mid; }
    row = lo;
    const d = of[row];
    if(!out.has(d) && (!rest.length || (() => { const W = text.slice(at[row], at[row + 1] - 1); return rest.every(t => _wordHit(W, t)); })())) out.add(d);
    return at[row + 1];   // on to the next car
  };
  const look = first.near || first.w;
  for(let i = text.indexOf(look); i >= 0; )
    i = text.indexOf(look, first.near || _startsWord(text, i, first) ? take(i) : i + 1);
  if(first.run){
    row = 0; first.run.lastIndex = 0;
    for(let m; (m = first.run.exec(text)); ) first.run.lastIndex = take(m.index);
  }
  // Cars changed since the text was made, and cars added after it, are read one by one.
  const again = d => { out.delete(d); const W = _wordsOf(d); if(words.every(t => _wordHit(W, t))) out.add(d); };
  dirty.forEach(again);
  for(let i = n; i < of.length; i++) again(of[i]);
  return out;
}
// What the last checks of matchesQ compare a search with: the hand, the source and the version codes.
function _tailValues(){
  if(!_tails || _tails.of !== DATA || _tails.n !== DATA.length){
    const v = new Set();
    for(const d of DATA){
      if(d.hand) v.add(d.hand.toLowerCase());
      if(d.p) v.add(d.p.toLowerCase());
      if(d.iss) for(const i of d.iss){ v.add(("-" + i.s).toLowerCase()); v.add((i.s || "").toLowerCase()); }
    }
    _tails = {of: DATA, n: DATA.length, v};
  }
  return _tails.v;
}


const _CONFUSE = {
  "\u0410":"A","\u0412":"B","\u0415":"E","\u0417":"3","\u041a":"K","\u041c":"M","\u041d":"H",
  "\u041e":"O","\u0420":"P","\u0421":"C","\u0422":"T","\u0423":"Y","\u0425":"X","\u0408":"J",
  "\u0405":"S","\u0406":"I","\u0430":"a","\u0435":"e","\u043e":"o","\u0440":"p","\u0441":"c",
  "\u0443":"y","\u0445":"x","\u0456":"i","\u0458":"j","\u0455":"s",
  

  "\u0431":"6","\u0437":"3","\u043a":"k","\u043c":"m","\u043d":"h","\u0442":"t","\u0432":"b",
  "\u03b5":"e","\u03b9":"i","\u03ba":"k","\u03bd":"v","\u03c4":"t","\u03c7":"x","\u03c5":"y",
  "\u03b7":"n","\u03b6":"z","\u03b2":"b","\u04bb":"h",
  "\u0391":"A","\u0392":"B","\u0395":"E","\u0396":"Z","\u0397":"H","\u0399":"I","\u039a":"K",
  "\u039c":"M","\u039d":"N","\u039f":"O","\u03a1":"P","\u03a4":"T","\u03a5":"Y","\u03a7":"X",
  "\u03bf":"o","\u03c1":"p","\uff0d":"-","\u3000":" "
};
for(let i = 0; i < 10; i++) _CONFUSE[String.fromCharCode(0xff10 + i)] = String(i);
for(let i = 0; i < 26; i++){
  _CONFUSE[String.fromCharCode(0xff21 + i)] = String.fromCharCode(65 + i);
  _CONFUSE[String.fromCharCode(0xff41 + i)] = String.fromCharCode(97 + i);
}
const _CONFUSE_RE = new RegExp("[" + Object.keys(_CONFUSE).join("") + "]", "g");


function deconfuse(t){
  const s = String(t == null ? "" : t);
  return s ? s.replace(_CONFUSE_RE, c => _CONFUSE[c]) : s;
}

/* OLD NUMBERS (29 Dec 2026). When a car's number changes, CAT_ALIAS keeps the old one, and a member may
   well type it from the box or an old list. Typed whole, with or without its marks ("64442-A-01",
   "64442a01"), it finds the car under its number of today. Old number without marks -> numbers of today.
   The start of an old number finds it too, once five characters with a digit among them are typed
   ("64442-A", "AD701"), so the car does not vanish while the last characters are still to come. Words
   ("porsche") and short numbers never reach this. */
let _oldNums = null;
function oldNumberCars(typed){
  if(typeof CAT_ALIAS !== "object" || !CAT_ALIAS) return null;
  if(!_oldNums || _oldNums.of !== CAT_ALIAS){
    const m = new Map();
    for(const k in CAT_ALIAS){
      const a = deconfuse(k.toLowerCase()).replace(/[^a-z0-9]/g, ""); if(!a) continue;
      const have = m.get(a); have ? have.add(CAT_ALIAS[k]) : m.set(a, new Set([CAT_ALIAS[k]]));
    }
    _oldNums = {of: CAT_ALIAS, m, keys: [...m.keys()].sort()};
  }
  const {m, keys} = _oldNums;
  if(typed.length < 5 || !/[0-9]/.test(typed)) return m.get(typed) || null;
  let lo = 0, hi = keys.length, out = null;
  while(lo < hi){ const mid = (lo + hi) >> 1; if(keys[mid] < typed) lo = mid + 1; else hi = mid; }
  for(let i = lo; i < keys.length && keys[i].startsWith(typed); i++){
    out = out || new Set();
    for(const n of m.get(keys[i])) out.add(n);
  }
  return out;
}
/* THE MAKER'S OWN NUMBER (29 Dec 2026). Where a maker's number is short or plain, the catalogue puts the
   maker's letters in front ("TRO-0024", "HER-020190"). A collector types what is printed on the box, so
   the part after the letters, typed whole with or without its marks, finds the row, and that row comes
   first. Only rows whose letters are in PRINTED_LETTERS and whose maker is the one those letters stand
   for. The model-number rule ("545" finds MGT00545) goes on working beside this one. */
let _printed = null;
function printedNumberCars(typed){
  if(typeof PRINTED_LETTERS !== "object" || !PRINTED_LETTERS || !typed) return null;
  if(!_printed || _printed.of !== DATA || _printed.n !== DATA.length){
    const m = new Map();
    for(const d of DATA){
      const n = String(d.n || ""), i = n.indexOf("-"); if(i < 1) continue;
      const maker = PRINTED_LETTERS[n.slice(0, i)];
      if(!maker || !String(d.br || "").startsWith(maker)) continue;
      const a = deconfuse(n.slice(i + 1).toLowerCase()).replace(/[^a-z0-9]/g, ""); if(!a) continue;
      const have = m.get(a); have ? have.add(d.n) : m.set(a, new Set([d.n]));
    }
    _printed = {of: DATA, n: DATA.length, m};
  }
  return _printed.m.get(typed) || null;
}
let _qPlan = null;
function queryPlan(){
  if(_qPlan && _qPlan.raw === q && _qPlan.n === DATA.length) return _qPlan;
  // Phone keyboards type a curly apostrophe; the catalogue writes a straight one ("Rai's") (26 Dec 2026).
  const ql = (q || "").trim().toLowerCase().replace(/[\u2018\u2019\u02bc]/g, "'");
   
  const qc = deconfuse(ql);
  

  const code = qc.match(/^(mgt|mgts|khmg|qz|mgtac|bbr|t64g|t64r|t64p|t64t|t64s|t64mc|t64k|t64|cwb64)?[\s._\-]*(?:tl)?0*(\d{1,5})$/);
  

  const canon = (() => {
    const u = qc.toUpperCase().replace(/\s+/g, "");
    const pad = n => String(parseInt(n, 10)).padStart(3, "0");
    let m;
    if((m = u.match(/^PR-?640-?(\d{1,4})$/))) return "PR640" + pad(m[1]);
    if((m = u.match(/^PR-?64-(\d{1,4})$/)))   return "PR640" + pad(m[1]);
    if((m = u.match(/^PRDC-?(\d{1,4})$/)))    return "PRDC"  + pad(m[1]);
    if((m = u.match(/^PRE-?(\d{2,4})$/)))     return "PRE"   + pad(m[1]);
    if((m = u.match(/^PRT-?(\d{2,4})$/)))     return "PRT"   + pad(m[1]);
    if((m = u.match(/^(?:XCT-?)?([A-Z]{1,3}\d{1,3}-\d{1,3})$/))) return "XCT-" + m[1];
    return null;
  })();
  const qa = qc.replace(/[^a-z0-9]/g, "");
  const plan = {raw: q, n: DATA.length, ql, code: null, canon, qa,
                 
                barcode: /^[0-9]{8,14}$/.test(qa) ? qa.replace(/^0+/, "") : null,
                numSearch: qa.length >= 4,
                kept: oldNumberCars(qa),
                printed: printedNumberCars(qa)};
  if(code){
    const want = +code[2];
    plan.code = {want, pre: code[1] || null,
                 

                 asWord: (!code[1] && String(want).length >= 2)
                   ? new RegExp("(^|[^0-9a-z])" + want + "(?![0-9])", "i") : null};
  }
  

  if(typeof CODE_SEEN === "object" && CODE_SEEN && P_ALIAS_OK(plan)){
    const t = CODE_SEEN[plan.qa];
    if(t){ plan.seenAs = String(t).toLowerCase().replace(/[^a-z0-9]/g, ""); plan.seenFor = t; }
  }
  // A search that is exactly a maker's name ("BBR", "Kess") matches it as a whole word, so cars of
  // other makers with those letters inside a word ("Ebbro", "Kessel") stay out (25 Dec 2026).
  if(ql.length >= 2 && Array.isArray(BRANDS) && BRANDS.some(b => String(b).toLowerCase() === ql))
    plan.makerWord = new RegExp("(^|[^0-9a-z])" + ql.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "(?![0-9a-z])", "i");
  // Every-word search only for ordinary words: a number, barcode, retired number or maker's name keeps its own rule.
  const retired = typeof CAT_ALIAS === "object" && CAT_ALIAS && (CAT_ALIAS[(q || "").trim()] || CAT_ALIAS[ql.toUpperCase()]);
  if(!plan.code && !plan.makerWord && !plan.seenAs && !retired && plan.barcode === null
     && !(typeof byNum === "object" && byNum && (byNum.has(ql.toUpperCase()) || byNum.has((q || "").trim()) || (canon && byNum.has(canon)))))
    { const tw = typedWords(ql); if(tw.length){ plan.words = tw; plan.cars = carsWithWords(tw); } }
  plan.tail = /^[0-9]{4}/.test(ql) || _tailValues().has(ql);
  _qPlan = plan;
  return plan;
}

 
function P_ALIAS_OK(plan){ return plan.qa && plan.qa.length >= 4; }

function _numFor(d){
  let n = _numCache.get(d);
  if(n === undefined){
    n = String(d.n || "").toLowerCase().replace(/[^a-z0-9]/g, "");
    _numCache.set(d, n);
  }
  return n;
}

function matchesQ(d){
  if(!q) return true;
  const P = queryPlan(), ql = P.ql;
  if(P.cars && P.cars.has(d)) return true;
  if(P.kept && P.kept.has(d.n)) return true;
  if(P.printed && P.printed.has(d.n)) return true;
  if(_verHostMatch(P, d)) return true;
  if(P.code){
    const want = P.code.want, pre = P.code.pre;
    if(d.b === want && (!pre || (d.n || "").toLowerCase().startsWith(pre))) return true;
    

    if(String(d.yr || "") === ql || String(d.cyr || "") === ql) return true;
    
    
    if(pre && _numFor(d).includes(P.qa)) return true;
    

    if(P.seenAs && _numFor(d) === P.seenAs) return true;
    // A car whose own number is the digits typed (rows with no sort number).
    if(_numFor(d) === P.qa) return true;
    if(pre || !P.code.asWord) return false;
    if(P.code.asWord.test(d.t || "")) return true;
    if(P.code.asWord.test(d.m || "")) return true;
    return false;
  }
  if(P.canon && String(d.n).toUpperCase() === P.canon) return true;
  

  if(P.numSearch && !(P.makerWord && !/\d/.test(ql)) && _numFor(d).includes(P.qa)) return true;
   
  if(P.seenAs && _numFor(d) === P.seenAs) return true;
  

  if(P.makerWord){
    if(P.makerWord.test(_hayFor(d)) || (d.bs || []).some(b => String(b).toLowerCase() === ql)) return true;
  } else if(_hayFor(d).includes(ql)) return true;
  

  if(P.barcode !== null){
    const qa = P.qa, bare = P.barcode;
    if((d.bcs || []).some(c => { const s = String(c).replace(/\D/g, "");
                                 return s === qa || s.replace(/^0+/, "") === bare; })) return true;
    if(typeof BARCODES === "object" && BARCODES){
      for(const t of [qa, qa.padStart(13, "0"), bare])
        if(BARCODES[t] === d.n) return true;
    }
  }
  if(!P.tail) return false;
  return (d.hand||"").toLowerCase()===ql
      ||(d.p||"").toLowerCase()===ql||(d.fs||"")===q
      ||String(d.yr||"")===q||String(d.cyr||"")===q
      ||(d.iss||[]).some(i=>("-"+i.s).toLowerCase()===ql||(i.s||"").toLowerCase()===ql);
}
function subset(){
  

  let a=scopeNow().slice();
  if(!showCanc) a=a.filter(d=>!d.xc || d.o);   
  

  if(noPreowned) a=a.filter(d=>!Array.isArray(d.hwc)||!d.hwc.length);
  

  if(noBoxes) a=a.filter(d=>!d.k);
  

  

  if(view==="theirs") a=a.filter(d=>!!(window.CP_THEIRS&&window.CP_THEIRS.has(d.n)));
  else if(view==="own") a=a.filter(isOwned);
  else if(view==="order") a=a.filter(isIncoming);
  else if(view==="want") a=a.filter(d=>d.w>0&&!d.o);
  else if(view==="miss") a=a.filter(d=>!d.o&&!d.xc);   
  else if(view==="buy") a=a.filter(d=>d.sh.length&&!d.o);
  else if(view==="dupe") a=a.filter(d=>qtyOf(d)>1&&countsAsCar(d));
  

  else if(view==="exc") a=a.filter(d=>isRelease(d) && (excGroup==="007" ? d.bond : (d.ex && (!excGroup || d.ex.c===excGroup))));
  if(view!=="own" && view!=="order" && view!=="want" && view!=="dupe" && view!=="theirs") a=a.filter(d=>!d.vof);
  if(marque) a=a.filter(d=>d.m===marque);
  if(relOnly) a=a.filter(d=>d.s===1);
  if(chaseOnly) a=a.filter(d=>copiesOf(d).some(c=>/chase/i.test(c.x||"")));
  if(chaseMade) a=a.filter(d=>d.chase);
  

  if(chaseHunt) a=a.filter(d=>d.chase && d.o===1 && !((byNum.get(d.n+"#chase")||{}).o===1) &&
    !copiesOf(d).some(c=>/chase/i.test(c.x||"")));
  

  if(collabOnly) a=a.filter(d=>d.cb || brandsOf(d).length>1);
  if(scalePick.size) a=a.filter(inScale);
  if(q) a=a.filter(matchesQ);
  if(view==="want" && sort==="num") return [...a].sort((x,y)=>(y.w||0)-(x.w||0)
    ||((x.so!=null?x.so:x.b)||1e15)-((y.so!=null?y.so:y.b)||1e15));
  

  

  const NONUM = 1e15;
  const sk=d=>{ const v=(d.so!=null?d.so:d.b); return (v==null||v===0)?NONUM:v; };
  const skd=d=>{ const v=(d.so!=null?d.so:d.b); return (v==null||v===0)?-NONUM:v; };
  

  

  

  const _rankOf = {};
  const rank=d=>{
    const br = d.br;
    if(isContested(br)){
      const i2 = LINE_ORDER.indexOf(br);
      return rangeIsForeign(d) ? LINE_ORDER.length + 1
           : (i2 < 0 ? LINE_ORDER.length : i2);
    }
    let r = _rankOf[br];
    if(r === undefined){
      const i = LINE_ORDER.indexOf(br);
      r = _rankOf[br] = rangeIsForeign(d) ? LINE_ORDER.length + 1
                      : (i < 0 ? LINE_ORDER.length : i);
    }
    return r;
  };
  const s={num:(x,y)=>rank(x)-rank(y)||sk(x)-sk(y)||x.n.localeCompare(y.n),
    numd:(x,y)=>rank(x)-rank(y)||skd(y)-skd(x)||y.n.localeCompare(x.n),

    name:(x,y)=>((x.t||"\uffff").localeCompare(y.t||"\uffff")),
    price:(x,y)=>(x.sh.length?Math.min(...x.sh.map(z=>z[1])):1e9)-(y.sh.length?Math.min(...y.sh.map(z=>z[1])):1e9),
    val:(x,y)=>(y.v||0)-(x.v||0),
    

    rare:(x,y)=>(y.rr==null?-1:y.rr)-(x.rr==null?-1:x.rr)||x.n.localeCompare(y.n),
    common:(x,y)=>(x.rr==null?101:x.rr)-(y.rr==null?101:y.rr)||x.n.localeCompare(y.n),
    new:(x,y)=>relKey(y)-relKey(x),
    old:(x,y)=>(relKey(x)||1e9)-(relKey(y)||1e9)}[sort];
  const out=[...a].sort(s);
  // A search that is a car's whole number puts that car first, in every sort (28 Dec 2026).
  if(q){
    const P=queryPlan();
    if(P.printed || (P.qa.length>=3 && /[0-9]/.test(P.qa))){
      const isIt=d=>{ const n=_numFor(d); return n===P.qa || (P.seenAs && n===P.seenAs) || (P.canon && String(d.n).toUpperCase()===P.canon) || (P.printed && P.printed.has(d.n)); };
      const first=out.filter(isIt);
      if(first.length && first.length<out.length) return first.concat(out.filter(d=>!isIt(d)));
    }
  }
  return out;
}



function setProgress(d){
  const parts=(d.parts||[]).map(n=>byNum.get(n)).filter(Boolean);
  if(!parts.length) return null;
  return {have:parts.filter(p=>p.o===1).length, coming:parts.filter(p=>p.o===2).length, n:parts.length};
}
 
function setsOf(d){
  return DATA.filter(x=>x.k && (x.parts||[]).includes(d.n));
}


function hl(text){
  const t=esc(text||"");
  const s=(q||"").trim();
  if(s.length<2) return t;
  try{
    const lit=x=>x.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");
    let re=new RegExp("("+lit(s)+")","ig");
    // Several words: mark each one where it stands when the phrase itself is not there.
    const P=queryPlan();
    if(P.words && P.words.length>1 && !re.test(t))
      re=new RegExp("(?<![a-z0-9&#])("+P.words.map(w=>Array.from(w.w.replace(/ /g,"")).map(lit).join("[-. ]?")).join("|")+")","ig");
    re.lastIndex=0;
    return t.replace(re,"<mark>$1</mark>");
  }catch(_){ return t; }
}



 
const RAR_BANDS = ["Common","Uncommon","Scarce","Rare","Very Rare","Exceptional"];


const RAR_EDGES = [0,20,40,60,80,95];
const RAR_CONF  = ["Low","Medium","High"];
function rarBand(sc){
  let i = 0;
  for(let k = 0; k < RAR_EDGES.length; k++) if(sc >= RAR_EDGES[k]) i = k;
  return RAR_BANDS[i];
}


function rarityOf(d){
  if(!d || d.rr == null) return null;
  return { s: d.rr, b: rarBand(d.rr), c: RAR_CONF[d.rc || 0] || "Low" };
}


function rarityChip(d){
  const r = rarityOf(d);
  if(!r || RAR_BANDS.indexOf(r.b) < 3) return "";
  return `<span class="rarchip r${RAR_BANDS.indexOf(r.b)}" title="${esc(r.b)}: rarity ${r.s} of 100, confidence ${esc(r.c.toLowerCase())}. How scarce the release is, not what it is worth.">${r.s}</span>`;
}



var SCAR = null, _scarGot = null;
const SCAR_DEFAULT = { min_relevant: 30, min_owners: 5, emerging: 30, reliable: 200, strong: 1000 };



const SCAR_ANCHORS = [[0.0005,99],[0.002,95],[0.005,90],[0.01,85],[0.02,78],
                      [0.05,66],[0.10,55],[0.20,40],[0.40,22],[0.70,8],[1.0,0]];
function scarScore(rate){
  if(!(rate > 0)) return null;
  const A = SCAR_ANCHORS;
  if(rate <= A[0][0]) return A[0][1];
  if(rate >= A[A.length-1][0]) return A[A.length-1][1];
  for(let i=0;i<A.length-1;i++){
    const [r1,s1]=A[i], [r2,s2]=A[i+1];
    if(rate>=r1 && rate<=r2){
      const t=(Math.log10(rate)-Math.log10(r1))/(Math.log10(r2)-Math.log10(r1));
      return Math.round(s1 + t*(s2-s1));
    }
  }
  return A[A.length-1][1];
}
function scarQuality(n, cfg){
  if(n < cfg.min_relevant) return "Insufficient data";
  if(n < cfg.reliable)     return "Emerging";
  if(n < cfg.strong)       return "Reliable";
  return "Strong sample";
}


function scarLoad(){
  if(_scarGot) return _scarGot;
  if(typeof AUTH !== "object" || !AUTH || typeof AUTH.restJSON !== "function"){
    _scarGot = Promise.resolve(null); return _scarGot;
  }
  _scarGot = (async () => {
    try{
      

      const [rel, brands, cfg] = await Promise.all([
        AUTH.restJSON("/release_ownership_public?select=car_number,unique_owners,wishlist_count,onway_owners,some_owners_withheld"),
        AUTH.restJSON("/brand_collectors_public?select=brand,relevant_collectors,below_threshold"),
        AUTH.restJSON("/scarcity_config?select=*&id=eq.1")
      ]);
      const R = {}; (rel||[]).forEach(r => { R[r.car_number] = r; });
      const B = {}; (brands||[]).forEach(b => { B[b.brand] = b.relevant_collectors || 0; });
      const c = (cfg && cfg[0]) || {};
      SCAR = { rel: R, brands: B, cfg: {
        min_relevant: c.min_relevant_collectors != null ? c.min_relevant_collectors : SCAR_DEFAULT.min_relevant,
        min_owners:   c.min_owners_to_disclose != null ? c.min_owners_to_disclose : SCAR_DEFAULT.min_owners,
        emerging: c.emerging_at || SCAR_DEFAULT.emerging,
        reliable: c.reliable_at || SCAR_DEFAULT.reliable,
        strong:   c.strong_at   || SCAR_DEFAULT.strong },
        at: c.computed_at || null };
      return SCAR;
    }catch(e){
      

      SCAR = null; _scarGot = null; return null;
    }
  })();
  return _scarGot;
}


function aggReset(){
  SCAR = null; _scarGot = null;
  MKT = null; _mktGot = null;
  CV = null; _cvGot = null;
}
function aggLoad(){
  if(typeof scarLoad !== "function") return Promise.resolve();
  return Promise.all([scarLoad(), mktLoad(), cvLoad()]).then(() => {
    if(typeof OPEN_AT !== "undefined" && OPEN_AT > -1 && typeof openCard === "function") openCard(OPEN_AT);
    if(typeof render === "function") render();
  }).catch(() => {});
}


function scarcityOf(d){
  if(!SCAR || !d) return null;
  const cfg = SCAR.cfg;
  const bs = brandsOf(d);
  let relevant = 0, from = null;
  bs.forEach(b => { const n = SCAR.brands[b] || 0; if(n > relevant){ relevant = n; from = b; } });
  if(relevant < cfg.min_relevant)
    return { state:"insufficient", relevant, brand: from || bs[0],
             quality: scarQuality(relevant, cfg) };
  const row = SCAR.rel[d.n];
  

  const withheld = !!(row && row.some_owners_withheld);
  if(withheld)
    return { state: "withheld", relevant, brand: from,
             quality: scarQuality(relevant, cfg) };
  const owners = row ? (row.unique_owners || 0) : 0;
  const rate = owners / relevant;
  return { state: "ok", owners, relevant, brand: from, rate,
           pct: rate * 100, score: owners ? scarScore(rate) : 100,
           disclose: true,
           wishlist: row ? (row.wishlist_count || 0) : 0,
           quality: scarQuality(relevant, cfg) };
}

 
var MKT = null, _mktGot = null;
function mktLoad(){
  if(_mktGot) return _mktGot;
  if(typeof AUTH !== "object" || !AUTH || typeof AUTH.restJSON !== "function"){
    _mktGot = Promise.resolve(null); return _mktGot;
  }
  _mktGot = (async () => {
    try{
      const rows = await AUTH.restJSON("/market_metrics?select=*");
      const M = {}; (rows||[]).forEach(r => { M[r.car_number] = r; });
      MKT = M; return M;
    }catch(e){ MKT = null; _mktGot = null; return null; }    
  })();
  return _mktGot;
}
function marketOf(d){ return (MKT && d && MKT[d.n]) || null; }


var CV = null, _cvGot = null;
const CV_TRACKS = ["boxed", "loose", "chase"];
const CV_WORD = { boxed:"Boxed", loose:"Loose", chase:"Chase" };
function cvTrackOfCopy(c){
  const x = (c && c.x) || "";
  if(/(^|[^a-z])chase([^a-z]|$)/i.test(x)) return "chase";
  if(/(^|[^a-z])loose([^a-z]|$)/i.test(x)) return "loose";
  return "boxed";
}
function cvLoad(){
  if(_cvGot) return _cvGot;
  if(typeof AUTH !== "object" || !AUTH || typeof AUTH.restJSON !== "function"){
    _cvGot = Promise.resolve(null); return _cvGot;
  }
  _cvGot = (async () => {
    try{
      const cfg = await AUTH.restJSON("/crowd_value_config?select=enabled,min_owners,window_days&id=eq.1");
      const c = (cfg && cfg[0]) || {};
      if(!c.enabled){ CV = { on:false }; return CV; }
      const rows = await AUTH.restJSON("/crowd_value_latest?select=*");
      const L = {}; (rows || []).forEach(r => { L[r.car_number + "|" + r.track] = r; });
      CV = { on:true, min:c.min_owners || 5, days:c.window_days || 90, latest:L, series:{}, snaps:null };
      return CV;
    }catch(e){ CV = null; _cvGot = null; return null; }      
  })();
  return _cvGot;
}
function cvOn(){ return !!(CV && CV.on); }
function cvRow(n, track){ return cvOn() ? (CV.latest[n + "|" + track] || null) : null; }


function cvFigure(r){
  if(!r) return null;
  if(r.median != null && !r.stale)
    return { v:+r.median, q1:+r.q1, q3:+r.q3, n:r.owners, basis:"now", as_of:r.as_of,
             change:r.change_pct != null ? +r.change_pct : null, trend:r.trend || null,
             prev:r.prev_median != null ? +r.prev_median : null };
  if(r.alltime_median != null)
    return { v:+r.alltime_median, q1:+r.alltime_q1, q3:+r.alltime_q3, n:r.alltime_owners, basis:"all",
             change:null, trend:null, prev:null };
  return null;
}
function cvMonth(s){
  try{ return new Date(s + "T00:00:00Z").toLocaleDateString("en-GB", { month:"short", year:"2-digit", timeZone:"UTC" }); }
  catch(e){ return s; }
}
function cvDay(s){
  try{ return new Date(s + "T00:00:00Z").toLocaleDateString("en-GB", { day:"numeric", month:"short", year:"numeric", timeZone:"UTC" }); }
  catch(e){ return s; }
}
function cvArrow(t){ return t === "up" ? "\u25B2" : t === "down" ? "\u25BC" : "\u25AC"; }

 
function cvChart(pts, o){
  o = o || {};
  if(!pts || pts.length < 2) return "";
  const W = 320, H = 132, pl = 44, pr = 8, pt = 8, pb = 20, fmt = o.fmt || (v => v.toFixed(2));
  const t0 = pts[0].t, t1 = pts[pts.length-1].t, span = Math.max(1, t1 - t0);
  let lo = Math.min(...pts.map(p => p.lo != null ? p.lo : p.m)), hi = Math.max(...pts.map(p => p.hi != null ? p.hi : p.m));
  if(hi - lo < 0.01){ hi += 1; lo = Math.max(0, lo - 1); }
  const pad = (hi - lo) * 0.12; lo = Math.max(0, lo - pad); hi += pad;
  const X = t => pl + (t - t0) / span * (W - pl - pr), Y = v => pt + (1 - (v - lo) / (hi - lo)) * (H - pt - pb);
  let g = "";
  for(let i = 0; i < 3; i++){
    const v = lo + (hi - lo) * i / 2, y = Y(v);
    g += `<line x1="${pl}" x2="${W-pr}" y1="${y.toFixed(1)}" y2="${y.toFixed(1)}" class="cvgrid"/><text x="${pl-5}" y="${(y+3.5).toFixed(1)}" text-anchor="end" class="cvax">${esc(fmt(v))}</text>`;
  }
  const hasBand = pts.every(p => p.lo != null && p.hi != null);
  const band = hasBand
    ? `<path class="cvband" d="M${pts.map(p => X(p.t).toFixed(1) + "," + Y(p.hi).toFixed(1)).join(" L")} L${[...pts].reverse().map(p => X(p.t).toFixed(1) + "," + Y(p.lo).toFixed(1)).join(" L")} Z"/>` : "";
  const line = `<polyline class="cvline" points="${pts.map(p => X(p.t).toFixed(1) + "," + Y(p.m).toFixed(1)).join(" ")}"/>`;
  const dots = pts.length <= 24 ? pts.map(p => `<circle class="cvdot" cx="${X(p.t).toFixed(1)}" cy="${Y(p.m).toFixed(1)}" r="2.2"/>`).join("") : "";
  const last = pts[pts.length-1];
  const lab = `<text x="${pl}" y="${H-5}" class="cvax">${esc(o.l0 || "")}</text><text x="${W-pr}" y="${H-5}" text-anchor="end" class="cvax">${esc(o.l1 || "")}</text>`;
  return `<svg class="cvsvg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(o.label || "Value over time")}">${g}${band}${line}${dots}<circle class="cvnow" cx="${X(last.t).toFixed(1)}" cy="${Y(last.m).toFixed(1)}" r="3.6"/>${lab}</svg>`;
}
const CV_RANGES = [["3M", 92], ["6M", 183], ["1Y", 366], ["ALL", 1e9]];
function cvInRange(points, key){
  const days = (CV_RANGES.find(r => r[0] === key) || CV_RANGES[2])[1];
  const cut = Date.now() - days * 86400000;
  return points.filter(p => p.t >= cut);
}

 
const CV_FOOT = "Worked out from the prices collectors record as paid. They are used anonymously: no one's name or own entry is ever shown, "
  + "only a typical price and a range, and prices that look like mistakes are left out. "
  + "It is what people paid, not an offer to buy or sell.";
function cvPanelHTML(d){
  if(!cvOn()) return "";
  return `<div class="cvp" id="cvp" data-n="${esc(d.n)}"></div>`;
}
function cvSeriesFor(n, track){
  const k = n + "|" + track;
  if(CV.series[k]) return CV.series[k];
  CV.series[k] = AUTH.restJSON("/crowd_value_points?select=point_on,owners,median,q1,q3&car_number=eq."
      + encodeURIComponent(n) + "&track=eq." + track + "&order=point_on.asc")
    .then(rows => (rows || []).map(r => ({ d:r.point_on, t:Date.parse(r.point_on + "T00:00:00Z"), m:+r.median, lo:+r.q1, hi:+r.q3, n:r.owners })))
    .catch(() => { delete CV.series[k]; return []; });
  return CV.series[k];
}
function cvWirePanel(d){
  const el = document.getElementById("cvp"); if(!el || !cvOn()) return;
  const st = { track:null, range:"1Y" };
  const have = CV_TRACKS.filter(t => cvFigure(cvRow(d.n, t)));
  st.track = have[0] || "boxed";
  const paint = async () => {
    const tab = have.length > 1
      ? `<div class="cvtabs" role="tablist">${have.map(t => `<button type="button" role="tab" aria-selected="${t === st.track}" class="${t === st.track ? "on" : ""}" data-t="${t}">${CV_WORD[t]}</button>`).join("")}</div>` : "";
    const fig = cvFigure(cvRow(d.n, st.track));
    let body;
    if(!fig){
      const mine = d.o && paidReceipt(d) > 0;
      body = `<p class="cvempty"><b>Not enough prices yet.</b> A collector value appears once at least ${CV.min} collectors have recorded what they paid for this car. `
        + (mine ? "What you paid is used anonymously." : (d.o ? "Add what you paid in Your copies above and it is used anonymously." : "")) + `</p>`;
    }else{
      const chg = fig.change != null
        ? `<span class="cvchg ${fig.trend}" title="Median price paid over the last ${CV.days} days against the ${CV.days} days before">${cvArrow(fig.trend)} ${fig.change > 0 ? "+" : fig.change < 0 ? "\u2212" : ""}${Math.abs(fig.change).toFixed(1)}%</span>`
        : `<span class="cvchg none" title="A change needs enough prices in both periods">no trend yet</span>`;
      const lab = fig.basis === "now" ? `typical price paid, last ${CV.days} days` : `typical price paid, all time (no recent trend)`;
      body = `<div class="cvhead"><b class="cvbig">${gbp(fig.v)}</b>${chg}</div><p class="cvlab">${lab}</p>
        <div class="cvgrid4">
          <div><i>Previous</i><b>${fig.prev != null ? gbp(fig.prev) : "n/a"}</b></div>
          <div><i>Collectors</i><b>${fig.n}</b></div>
          <div><i>Typical range</i><b>${gbp(fig.q1)} to ${gbp(fig.q3)}</b></div>
          <div><i>${fig.basis === "now" ? "As of" : "Basis"}</i><b>${fig.as_of ? cvDay(fig.as_of) : "all dates"}</b></div>
        </div>
        <div class="cvranges" role="group" aria-label="Chart range">${CV_RANGES.map(r => `<button type="button" class="${r[0] === st.range ? "on" : ""}" data-r="${r[0]}">${r[0]}</button>`).join("")}</div>
        <div id="cvchart" class="cvchart"><p class="cvlab">Loading the history…</p></div>`;
    }
    el.innerHTML = `<h3 class="cvh">Collector value <span class="cvtag">from collectors' receipts</span></h3>${tab}${body}
      <p class="cvfoot">${CV_FOOT}</p>`;
    if(fig){
      const pts = await cvSeriesFor(d.n, st.track);
      const box = document.getElementById("cvchart"); if(!box) return;
      const sel = cvInRange(pts, st.range);
      if(sel.length < 2){
        box.innerHTML = `<p class="cvlab">${pts.length < 2 ? "Only one point so far. The line grows by one point a month as more collectors record what they paid." : "Fewer than two points in this range. Try a longer one."}</p>`;
      }else{
        box.innerHTML = cvChart(sel, { fmt: v => gbp(v), l0: cvMonth(sel[0].d), l1: cvMonth(sel[sel.length-1].d),
                                       label: "Typical price paid over time, with the middle half of prices shaded" })
          + `<table class="cvmonths"><thead><tr><th>Month</th><th class="r">Typical</th><th class="r">Collectors</th></tr></thead><tbody>`
          + [...sel].reverse().slice(0, 6).map(p => `<tr><td>${cvMonth(p.d)}</td><td class="r">${gbp(p.m)}</td><td class="r">${p.n}</td></tr>`).join("")
          + `</tbody></table>`;
      }
    }
  };
  el.addEventListener("click", async e => {
    const t = e.target.closest("[data-t]"), r = e.target.closest("[data-r]");
    if(t){ st.track = t.dataset.t; paint(); }
    else if(r){ st.range = r.dataset.r; paint(); }
  });
  paint();
}

 
function cvCardPill(d){
  if(!cvOn()) return "";
  for(const t of CV_TRACKS){
    const f = cvFigure(cvRow(d.n, t));
    if(f && f.trend){
      return `<span class="pill p-cv ${f.trend}" title="${CV_WORD[t]} collector value: typical price paid over the last ${CV.days} days against the ${CV.days} days before, from ${f.n} collectors">${cvArrow(f.trend)} ${Math.abs(f.change).toFixed(1)}%</span>`;
    }
  }
  return "";
}

 


function cvPaidList(d){
  const cps = copiesOf(d);
  const retail = priceSource(d) === "retail";
  const rowPd = num(d.pd); let used = false;
  return cps.map(c => {
    if(retail) return null;
    const p = c.pd != null ? num(c.pd) : null;
    if(p != null) return p;
    if(!used && rowPd){ used = true; return rowPd; }
    return null;
  });
}
function cvPortfolio(shelf){
  let copies = 0, valued = 0, value = 0, paidOn = 0, valueOn = 0, withPaid = 0; const mv = [];
  for(const d of shelf){
    const cps = copiesOf(d), paid = cvPaidList(d);
    cps.forEach((c, i) => {
      copies++;
      const t = cvTrackOfCopy(c), f = cvFigure(cvRow(d.n, t));
      if(!f) return;
      valued++; value += f.v;
      if(paid[i] != null){ withPaid++; paidOn += paid[i]; valueOn += f.v; }
      if(f.trend && f.change != null) mv.push({ d, t, f });
    });
  }
  return { copies, valued, value, withPaid, paidOn, valueOn, movers:mv };
}
async function cvSnaps(){
  if(!cvOn()) return [];
  if(CV.snaps) return CV.snaps;
  try{
    const rows = await AUTH.restJSON("/portfolio_value_snapshots?select=snapshot_on,copies,valued_copies,crowd_value&order=snapshot_on.asc");
    CV.snaps = (rows || []).map(r => ({ d:r.snapshot_on, t:Date.parse(r.snapshot_on + "T00:00:00Z"), m:+r.crowd_value, v:r.valued_copies }));
  }catch(e){ CV.snaps = []; }
  return CV.snaps;
}
async function cvPaintPortfolio(shelf){
  const host = document.getElementById("value"); if(!host || !cvOn()) return;
  let box = document.getElementById("cvport");
  if(!box){
    box = document.createElement("div"); box.id = "cvport"; box.className = "cvport";
    const note = host.querySelector(".vnote:not(.privnote)");
    note ? note.insertAdjacentElement("afterend", box) : host.insertAdjacentElement("afterbegin", box);
  }
  const P = cvPortfolio(shelf);
  const diff = P.valueOn - P.paidOn, pc = P.paidOn ? diff / P.paidOn * 100 : 0;
  const cards = P.valued ? [
    ["", "Collector value", priv(P.value), `${P.valued} of ${P.copies} cop${P.copies === 1 ? "y" : "ies"} on your shelf have a collector value. The rest are left out, not counted as nothing.`],
    ["", "Paid on those", P.withPaid ? priv(P.paidOn) : "n/a", P.withPaid ? `${P.withPaid} of the ${P.valued} valued copies have a receipt.` : "No receipts on the valued copies yet."],
    [P.withPaid ? (diff >= 0 ? "up" : "dn") : "", "Change on those", P.withPaid ? privAmt((diff >= 0 ? "+" : "\u2212") + money(Math.abs(diff))) : "n/a",
      P.withPaid ? `Worth ${priv(P.valueOn)} against ${priv(P.paidOn)} paid, ${privAmt((pc >= 0 ? "+" : "\u2212") + Math.abs(pc).toFixed(1) + "%")}. Only copies with both figures.` : "Needs a receipt and a collector value on the same copy."]
  ].map(([k, l, v, s]) => `<div class="vc ${k}"><b>${v}</b><i>${l}</i><small>${s}</small></div>`).join("") : "";
  const ups = [...P.movers].sort((a, b) => b.f.change - a.f.change);
  const mvRow = m => `<tr><td class="r" style="color:var(--tx3)">${esc(m.d.n)}</td><td>${esc(m.d.t || "")}</td><td class="r">${gbp(m.f.v)}</td><td class="r" style="color:${m.f.trend === "down" ? "var(--danger)" : "var(--own)"}">${cvArrow(m.f.trend)} ${Math.abs(m.f.change).toFixed(1)}%</td></tr>`;
  box.innerHTML = `<h3 class="cvh">Collector value of your shelf <span class="cvtag">from collectors' receipts</span></h3>
    <p class="vnote">Worked out from what other collectors paid for the same cars, not from shop prices. Each copy is valued on its own track (boxed, loose or chase), and a car with too few recorded prices is left out. This sits beside Collection value below, which uses shop prices.</p>
    ${P.valued ? `<div class="stats" style="padding:0 0 10px">${cards}</div>
      <div id="cvsnaps"></div>
      ${ups.length ? `<div class="stats" style="padding:0"><div class="panel"><h3>Moving up</h3><table class="t"><tbody>${ups.filter(m => m.f.trend === "up").slice(0, 5).map(mvRow).join("") || '<tr><td class="est">Nothing is moving up right now.</td></tr>'}</tbody></table></div>
        <div class="panel"><h3>Moving down</h3><table class="t"><tbody>${[...ups].reverse().filter(m => m.f.trend === "down").slice(0, 5).map(mvRow).join("") || '<tr><td class="est">Nothing is moving down right now.</td></tr>'}</tbody></table></div></div>` : ""}`
      : `<p class="cvempty"><b>No car on your shelf has a collector value yet.</b> A car gets one once at least ${CV.min} collectors have recorded what they paid for it. Add what you paid in Your copies and it is used anonymously.</p>`}
    <p class="cvfoot">${CV_FOOT}</p>`;
  if(P.valued){
    const snaps = await cvSnaps();
    const host2 = document.getElementById("cvsnaps"); if(!host2) return;
    const pts = [...snaps, { d:new Date().toISOString().slice(0, 10), t:Date.now(), m:P.value }];
    host2.innerHTML = pts.length >= 3 && !moneyIsPrivate()
      ? `<div class="panel panelwide"><h3>Collector value over time</h3><p class="sub">One point a week, kept private to you. The last point is today.</p>${cvChart(pts, { fmt: v => money(v), l0: cvMonth(pts[0].d), l1: "today", label: "Collector value of your shelf over time" })}</div>`
      : `<p class="vnote">${moneyIsPrivate() ? "Financial values are hidden, so the chart is too." : "The chart appears after a few weeks of history. A point is saved once a week."}</p>`;
  }
}

const DEMAND_WORD = { low:"Low", moderate:"Moderate", high:"High", very_high:"Very high" };





function colourNote(d){
  if(!d || !d.col) return "";
  const name = (d.noname || !d.t) ? "" : String(d.t).trim();
  const c = String(d.col).trim();
  if(!c) return "";
  return name.toLowerCase().indexOf(c.toLowerCase()) < 0 ? c : "";
}
function photoAlt(d){
  if(!d) return "";
  const name = (d.noname || !d.t) ? "" : String(d.t).trim();
  const bits = [name || ("Release " + d.n)];
  const c = colourNote(d);
  if(c) bits.push(c);
  return bits.join(", ");
}


function packNum(d){
  if(!d || !d.pnum) return "";
  const p = String(d.pnum).trim();
  if(!p || p === String(d.n).trim()) return "";
  return `<span class="packnum" title="${esc(d.br === "Mainline" || (d.bs||[]).includes("Hot Wheels")
    ? "the collector number printed on the card. Hot Wheels re-uses these every year, so it names this car within its year rather than identifying it on its own"
    : "the number printed on the packaging. It is re-used, so it names this release within its run rather than identifying it on its own")}">no.${esc(p)}</span>`;
}
function card(d,idx){
  const _vst = _verStates(d);
  const cls=d.o===1?"own":d.o===2?"ord":(_vst && _vst.own)?"own":(_vst && _vst.ord)?"ord":d.xc?"canc":"miss";
  const _s=imgSrc(d);
  

  

  const img=_s?`<img loading="lazy" decoding="async" referrerpolicy="no-referrer" src="${_s}" data-remote="${remoteSrc(d)}" alt="${esc(photoAlt(d))}">`
              :detailKnown(d)?`<div class="noimg">no photo on file</div>`
              :`<div class="noimg pending" aria-hidden="true"></div>`;
  const pills=[];
  if(d.o===1){
    const t=tallies(d), multi=t.n>1;
    for(const [k,v] of Object.entries(t.cond))
      pills.push(`<span class="pill p-own">${k==="UNRECORDED"?"owned":k}${multi?` (${v})`:""}</span>`);
    for(const [k,v] of Object.entries(t.tag))
      pills.push(`<span class="pill p-chase">${k}${multi?` (${v})`:""}</span>`);
  }
  else if(d.o===2){
    pills.push(`<span class="pill p-ord">${d.ord?"ordered \u00b7 on the way":"on the way"}</span>`);
    

    if(d.w) pills.push(`<span class="pill p-want" title="this was on your want list and you have now ordered it">${["","want","priority","grail"][d.w]} \u2713</span>`);
  }
  else if(d.xc) pills.push(`<span class="pill p-canc">cancelled</span>`);
   
  if(d.xc && d.o) pills.push(`<span class="pill p-canc">cancelled</span>`);
  else if(d.w){
    

    

    const _sh = d.sh || [];
    const _low = _sh.length ? Math.min(..._sh.map(z=>z[1])) : null;
    const _hit = d.mx!=null && _low!=null && _low<=d.mx;
    pills.push(`<span class="pill p-want">${["","want","priority","grail"][d.w]}${d.mx?` ≤ ${priv(d.mx)}`:""}</span>`);
    

    if(_hit) pills.push(`<span class="pill p-buy">under your ceiling at ${fxApprox(d,_low)}${gbp(_low)}</span>`);
    else if(_low!=null) pills.push(`<span class="pill p-buy">buy ${fxApprox(d,_low)}${gbp(_low)}</span>`);
  }
  else if(d.sh && d.sh.length) pills.push(`<span class="pill p-buy">buy ${fxApprox(d,Math.min(...d.sh.map(z=>z[1])))}${gbp(Math.min(...d.sh.map(z=>z[1])))}</span>`);

  const money = d.o
    

    ? `<div class="money"><span class="v">${valOf(d) ? (ownWorthText(d) || priv(valOf(d))) : "<span class='est'>not valued</span>"}${d.e&&valOf(d)&&!moneyIsPrivate()?"<span class='est'> est</span>":""}${qtyOf(d)>1&&valOf(d)&&!moneyIsPrivate()?`<span class='est'> (${priv(valOf(d)/qtyOf(d))} each)</span>`:""}</span>${paidOf(d)?`<span class="p">paid ${ownPaidText(d)}${paidGaps(d)&&!moneyIsPrivate()?`<span class='est'> +${paidGaps(d)} unpriced</span>`:""}</span>`:`<span class="p">paid: not set</span>`}</div>`
    : "";
   
  { const _cv = cvCardPill(d); if(_cv) pills.push(_cv); }
  for(const _vp of versionCardPills(d)) pills.push(_vp);
  const q_=qtyOf(d);
  

  if(d.ex) pills.push(`<span class="pill p-exc" title="${esc(d.ex.w)}">${esc(d.ex.c==="?"?"market not recorded":d.ex.c)}</span>`);
  

  if(Array.isArray(d.hwc)){
    const WORD={preowned:"pre-owned", loose:"loose", damaged:"damaged box"};
    const TIP ={preowned:"the shop listed this one as second hand",
                loose:"the shop listed this one out of its packaging",
                damaged:"the shop listed this one with a damaged box"};
    d.hwc.forEach(k=>{ if(WORD[k]) pills.push(
      `<span class="pill p-used" title="${TIP[k]}">${WORD[k]}</span>`); });
  }
  

  

  

  for(const _c of attrsOf(d)){
    const _a = attrDef(_c) || {};
    const _why = attrWhy(d, _c);
    pills.push(`<span class="pill p-tax tx-${esc(_c)}" title="${esc((_a.note||"") + (_why?" Established because "+_why+".":""))}">${esc(_a.short||_c)}</span>`);
  }
  

  {
    const _c = colourNote(d);
    if(_c) pills.push(`<span class="pill p-col" title="the colour recorded for this release, which its name does not state">${esc(_c)}</span>`);
    

    else if(d.tnote) pills.push(`<span class="pill p-note" title="${esc(d.tnote)}">colour not stated</span>`);
    

     
    

    if(d.tvar) pills.push(`<span class="pill p-col" title="how Tomytec's own product name distinguishes this release from the one before it">${esc(d.tvar)}</span>`);
  }
  if(d.fam && !(!d.hwpos && d.br && line==="__all" && (brand==="__all" || mergedLine(d.br) !== brand)
      && mergedLine(d.br).toLowerCase().split(/\s+/).includes(String(d.fam).toLowerCase())))
    pills.push(`<span class="pill p-series" title="the family this one belongs to inside its range">${esc(d.fam)}${d.hwpos?" "+esc(d.hwpos):""}</span>`);
  if(d.hwbox){
    const WORD={case:"sealed case", pack:"multi-pack", set:"series set"};
    pills.push(`<span class="pill p-box" title="a box of cars rather than a car, so it counts as nothing on its own">${WORD[d.hwbox]||"box"}</span>`);
  }
  

  if(d.bond) pills.push(`<span class="pill p-bond" title="${brandsOf(d).includes("Mini GT")?"part of the Mini GT 007 line":"a car from the James Bond films"}">007</span>`);
  

  if(d.br && line==="__all" && (brand==="__all" || mergedLine(d.br) !== brand))
    pills.push(`<span class="pill p-series">${esc(mergedLine(d.br))}</span>`);
  

  if(brandsOf(d).length>1)
    pills.push(`<span class="pill p-collab" title="one release, sold in ${brandsOf(d).length} catalogues, counted once overall">${brandsOf(d).join(" × ")}</span>`);
  else if(d.cb)
    pills.push(`<span class="pill p-collab" title="collaboration">${esc(d.cb)}</span>`);
  

  if(d.tn)
    pills.push(`<span class="pill p-livery" title="wears ${esc(d.tn)}">${esc(d.tn)}</span>`);
  

  if(d.eta && !d.s){
    const late=etaLate(d.eta);
    pills.push(`<span class="pill p-eta${late?" p-late":""}" title="${late?"this estimate has already passed, so the car is running late":"estimated release, as quoted by the shops taking pre-orders"}">${esc(d.eta)}${late?" late":""}</span>`);
  }
  

  if(d.hand && /^(LHD|RHD|LHD\/RHD)$/i.test(String(d.hand).trim()))
    pills.push(`<span class="pill p-series" title="which side the steering wheel is on">${esc(d.hand.trim().toUpperCase())}</span>`);
  

  const ovl=[];
  if(q_>1) ovl.push(`<span class="pill p-set" title="you hold ${q_} copies">×${q_}</span>`);
  if(d.k){
    const sp=setProgress(d);
    if(sp) ovl.push(`<span class="pill p-set" title="how many of this set you have">set ${sp.have}/${sp.n}${sp.coming?` +${sp.coming}`:""}</span>`);
    else ovl.push(`<span class="pill p-set">set</span>`);
  }
  if(!d.s && !d.eta) ovl.push(`<span class="pill p-pre">pre-order</span>`);
  

  if(d.yr) ovl.push(`<span class="pill p-pre">${d.yr}</span>`);
  

  ovl.push(scalePill(d));
  

  if(d.cyr) ovl.push(`<span class="pill p-note" title="The year of the real car, not the year this model was sold.">car ${d.cyr}</span>`);
  if(d.fs) ovl.push(`<span class="pill p-pre" title="not a release date: the month a UK shop first listed it">~${String(d.fs).slice(0,4)}</span>`);
  const foot=[...ovl,...pills];

  const bc=brandColour(d);
  const marque=esc(d.m||brandsOf(d)[0]||"");
  const wantOn=d.w?" on":"", ownOn=d.o===1?" on":"";
  return `<article class="c ${cls}${editMode?" editing":""}" data-i="${idx}" data-n="${esc(d.n)}" style="--bc:${bc}" tabindex="0" role="button" aria-label="${d.noname ? (d.jp ? esc(d.jp) : "name not recorded") : esc(d.t)}, ${esc(d.vshow||d.n)}">
    <div class="ph">${rarityChip(d)}${d.chase?`<span class="chasedot" title="a chase version of this model was made. This mark does not mean you have one, or that this row is the chase">\u25c6</span>`:""}${img}</div>${d.o?`<div class="tick" title="${d.o===2?"on the way":"in your collection"}">✓</div>`:""}
    <div class="meta">
      <div class="marque">${marque}</div>
      <div class="t">${d.noname
        /* A NAME IN JAPANESE IS STILL A NAME.
           390 rows carried Kyosho's or Tomytec's own name for the release and showed "name not
           recorded, nobody has named it" over the top of it, because the English name is what
           this looked at. The maker HAS named them; it named them in Japanese, which is what a
           collector looking for one of those releases will type. So the maker's own name is
           shown, marked as the maker's rather than as a translation, and "not recorded" is
           kept for the rows where nothing anywhere has a name. */
        ? (d.jp
           ? `${hl(d.jp)} <span class="est">(the maker's own name; no English one is recorded)</span>`
           : `<span class="est">name not recorded: ${esc(d.nonamewhy || "no source on file names this one")}</span>`)
        : hl(d.t)}</div>
      <div class="numrow"><span class="num">${hl(d.vshow||d.n)}</span>${packNum(d)}
        <span class="act">
          <button type="button" class="a-own${ownOn}" data-act="own" aria-pressed="${d.o===1}" title="${d.o===1?"You have this one":"Mark as mine"}" aria-label="${d.o===1?"In your collection":"Add to your collection"}"><svg viewBox="0 0 24 24"><path d="M4 12.5l5.2 5.2L20 7"/></svg></button>
          <button type="button" class="a-want${wantOn}" data-act="want" aria-pressed="${!!d.w}" title="${d.w?"On your want list":"Add to your want list"}" aria-label="${d.w?"On your want list":"Add to your want list"}"><svg viewBox="0 0 24 24"><path d="M12 20s-7.5-4.6-7.5-9.4A4.1 4.1 0 0 1 12 8a4.1 4.1 0 0 1 7.5 2.6C19.5 15.4 12 20 12 20z"/></svg></button>
        </span>
      </div>
      <div class="foot">${foot.join("")}</div>${money}</div>${editBar(d)}<div class="edge"></div></article>`;
}

let current=[];


var _elsewhereTimer = 0;
function elsewhereNote(){
  const box=document.getElementById("elsewhere");
  if(!box) return;
  box.style.display="none"; box.innerHTML="";
  

  const scope = line!=="__all" ? line
              : (brand!=="__all" ? brand : "");
  if(!q || !scope) return;
  const here=current.length;
  

  const _mineSet = (view==="theirs" && window.CP_THEIRS) ? window.CP_THEIRS : null;
  const all=DATA.filter(d=>!heldBack(d) && matchesQ(d)
                            && (!_mineSet || _mineSet.has(d.n))).length;
  if(all<=here) return;
  const n=all-here;
  box.style.display="block";
  

  const word = n===1 ? "match" : "matches";
  box.innerHTML = `${n.toLocaleString()} ${here ? "more " : ""}${word} outside `
    + `<b>${esc(lineName(scope))}</b>. <button class="chip" id="seeall">Search every catalogue</button>`;
  document.getElementById("seeall").onclick=()=>{
    brand="__all"; line="__all";
    fillLines(); paintBrands(); fillMarques(); recount(); render();
  };
}
 






var _relIndex = null;
function relatedOf(n){
  if(_relIndex === null){
    _relIndex = {};
    const G = (typeof RELATED !== "undefined" && RELATED) ? RELATED : [];
    for(const g of G)
      for(const a of g.ns)
        for(const b of g.ns)
          if(a !== b) (_relIndex[a] = _relIndex[a] || []).push({n:b, r:g.r});
  }
  return _relIndex[n] || [];
}
 
const RELATED_SAYS = {
  drive:   ["The same release in the other drive",
            "Paragon numbers most PARA64 cars twice, left- and right-hand drive. Both are separate things to own."],
  shared: ["The same casting, from the other maker",
           "Pop Race and XCarToys share tooling, so a casting can be issued by each of them. These are separate releases of it and both are separate things to own. Matched on the name, because neither maker prints a number that carries the other's."],
  realcar: ["The same car, modelled by somebody else",
            "One car raced once, and more than one maker has made a model of it. These are separate releases of the same real machine: the same season, the same chassis, the same number on the nose."],
  hunt:    ["The same casting, in the ordinary run",
            "A Treasure Hunt is not a different car. It is this casting, run in a special finish and mixed into the same assortment at about one per seventy-two car case. Both are separate things to own. Matched on the casting and the year, and deliberately not on the collector number: modern hunts share the number with the mainline car and the 2000 to 2002 ones had a sequence of their own."],
  chase:   ["The chase, and the car it was short-packed against",
            "A premium set holds one short-packed car. These are the two releases of that casting in that set, and they are separate things to own. Matched on the casting, the year and the assortment."],
  casting: ["The same casting, issued again",
            "Tomytec numbers Limited Vintage by casting and then by variant, so these share their tooling and differ in colour or livery."]
};



function scaleOf(d){
  const kind = scaleKindOf(d);
  if(d.sc) return {s:String(d.sc), own:true, kind};
  

  if(d.scx) return {s:"", own:false, kind, disputed:true};
  const L = (typeof LINE_SCALE === "object" && LINE_SCALE) ? LINE_SCALE[d.br] : "";
  return L ? {s:L, own:false, kind} : {s:"", own:false, kind};
}


function scaleKindOf(d){
  if(!d) return "";
  const K = (typeof SCALE_KIND === "object" && SCALE_KIND) ? SCALE_KIND[d.br] : "";
  return K || "";
}
function scaleWhy(d, v){
  if(v.own){
    return v.kind === "box"
      ? (d.br || "this range") + " is built to fill a box rather than to a ratio, so this "
        + "is the scale this release works out at"
      : "the scale this release states";
  }
  return "every " + (d.br || "release in this range") + " is built to this scale";
}


function scaleWords(d){
  const v = scaleOf(d);
  if(v.s) return {text: v.s.replace("/", ":"), title: scaleWhy(d, v), known: true};
  if(v.kind === "box") return {text: "box scale", known: false,
    title: (d.br || "this range") + " is built to fill a box rather than to a ratio, and no "
         + "source states the ratio this release works out at"};
  

  if(d.scr) return {text: d.scr.replace("/", ":") + " per the shops", known: false,
    retail: true,
    title: d.scx
      ? "the shops that stock this print " + d.scr.replace("/", ":") + " in its title, and "
        + (d.br || "this range") + " is built to "
        + (((typeof LINE_SCALE === "object" && LINE_SCALE) ? LINE_SCALE[d.br] : "") || "another ratio")
        + " throughout. The two do not agree, so neither is printed as fact: most likely "
        + "this release is filed on the wrong range, because the maker really does build at "
        + "both ratios"
      : "the shops that stock this print " + d.scr.replace("/", ":") + " in its title. "
         + (d.br || "This maker") + " publishes no catalogue to check it against, so this is "
         + "the retailers' word and not the maker's, and the page does not treat it as a "
         + "scale the maker has stated"};
  return {text: "scale not stated", known: false,
    title: "no source states a scale for this one, so none is claimed"};
}
function scalePill(d){
  const w = scaleWords(d);
  return `<span class="pill p-scale${w.known ? "" : " p-scale-none"}" title="${esc(w.title)}">${esc(w.text)}</span>`;
}
function scaleChip(d){
  const w = scaleWords(d);
  return `<span class="scale${w.known ? "" : " noscale"}" title="${esc(w.title)}">${esc(w.text)}</span>`;
}


const EXALL = () => DATA.filter(d => isRelease(d) && inLine(d) && d.ex);
const BONDALL = () => DATA.filter(d => isRelease(d) && inLine(d) && d.bond);
function excGroups(){
  const m = new Map();
  for(const d of EXALL()){
    const c = d.ex.c;
    const g = m.get(c) || {c, n:0, have:0, coming:0};
    g.n++; if(d.o===1) g.have++; else if(d.o===2) g.coming++;
    m.set(c, g);
  }
   
  return [...m.values()].sort((a,b)=> (a.c==="?") - (b.c==="?") || b.n-a.n || a.c.localeCompare(b.c));
}
function excLabel(c){ return c==="?" ? "Market not recorded" : c; }
function drawExcBar(){
  const bar = $("#excbar");
  const groups = excGroups();
  const all = EXALL(), bond = BONDALL();
  const tally = rows => ({n:rows.length, have:rows.filter(d=>d.o===1).length,
                          coming:rows.filter(d=>d.o===2).length});
  const chip = (key, name, t, extra) =>
    `<button class="excg${extra||""}${excGroup===key?" on":""}" data-g="${esc(key)}">`
    + `<b>${esc(name)}</b><i>${t.have}/${t.n}${t.coming?" +"+t.coming:""}</i></button>`;
  if(!all.length && !bond.length){ bar.innerHTML=""; bar.style.display="none"; return; }
  

  let html = `<p class="exchead">By market and where it was sold</p>`;
  html += `<div class="excrow">` + chip("", "Every exclusive", tally(all))
        + groups.map(g => chip(g.c, excLabel(g.c), {n:g.n, have:g.have, coming:g.coming})).join("")
        + `</div>`;
  if(bond.length){
    html += `<p class="exchead">Licensed film line</p><div class="excrow">`
          + chip("007", "007 movie cars", tally(bond), " bond") + `</div>`;
  }
  

  const outside = DATA.filter(d => isRelease(d) && !inLine(d) && (d.ex || d.bond)).length;
  const scopedBy = line !== "__all" ? lineName(line) : (brand !== "__all" ? brand : "");
  if(outside && scopedBy){
    html += `<p class="excnote"><b>${outside}</b> more sit outside <b>${esc(scopedBy)}</b>. `
          + `<button class="chip" id="excall">Show every catalogue</button></p>`;
  }
  html += `<p class="excnote">A country here means the release was limited to that market or to an `
        + `event held there, not that the car wears its flag: a Macau GP livery sold worldwide is not `
        + `a Macau exclusive. Packaging variants are not counted either, so a car boxed for Toys’R’Us `
        + `or Mijo stays with the rest of the catalogue. The number on each chip is what you own out `
        + `of what exists, and +n is what is on the way.</p>`;
  bar.innerHTML = html;
  bar.style.display = "block";
  bar.onclick = e => {
    if(e.target.id === "excall"){
      line = "__all"; $("#line").value = "__all";
      brand = "__all";
      if(typeof clearCollections === "function") clearCollections();
      fillLines(); fillMarques(); if(typeof paintBrands === "function") paintBrands();
      recount(); render();
      return;
    }
    const b = e.target.closest(".excg"); if(!b) return;
    excGroup = b.dataset.g; render(); window.scrollTo({top:0, behavior:"smooth"});
  };
}



var EXTRA_VIEWS = (typeof EXTRA_VIEWS === "object" && EXTRA_VIEWS) ? EXTRA_VIEWS : {};
 
var RAIL_MODE = "mine";
function render(){
  $("#stats").style.display = view==="stats"?"grid":"none";
  $("#value").style.display = view==="value"?"block":"none";
   
  { const bx=document.getElementById("badges"); if(bx) bx.style.display = view==="badge"?"block":"none"; }
  { const px=document.getElementById("profile"); if(px) px.style.display = view==="me"?"block":"none"; }
  const extra = EXTRA_VIEWS[view] || null;
  for(const k in EXTRA_VIEWS){
    const el = document.getElementById(EXTRA_VIEWS[k].id);
    if(!el) continue;
    

    const live = (k===view) || (k==="who" && view==="theirs");
    el.style.display = live ? "block" : "none";
  }
  

  $("#grid").style.display  = (view==="stats"||view==="value"||view==="badge"||view==="me"||extra)?"none":"";
  $("#excbar").style.display = view==="exc"?"block":"none";
  

  const chartish = view==="stats"||view==="value"||view==="badge"||view==="me"||!!extra;
  const ctl=document.querySelector(".tb-ctl"); if(ctl) ctl.hidden=chartish;
  const af=document.getElementById("activef"); if(af) af.hidden=chartish;
  

  const ownScreen = view==="badge" || view==="me" || !!extra;
  for(const id of ["brands","lines","kpis"]){
    const el = document.getElementById(id);
    if(!el) continue;
    

    const off = ownScreen || (id==="kpis" && view==="theirs");
    if(off){ el.dataset.hidFor = "1"; el.style.display = "none"; }
    else if(el.dataset.hidFor){ delete el.dataset.hidFor; el.style.display = ""; }
  }
  const heroEl = document.querySelector(".hero");
  if(heroEl) heroEl.classList.toggle("bare", ownScreen);
  

  { const rw=document.querySelector(".railwrap"); if(rw) rw.classList.toggle("railempty", ownScreen); }
  if(typeof syncStickyTops==="function") syncStickyTops();
  if(view!=="exc" && excGroup) excGroup="";     
  

  { const _mode = (view==="theirs" && window.CP_OWNER) ? ("t:"+window.CP_OWNER) : "mine";
    if(RAIL_MODE !== _mode){ RAIL_MODE = _mode; if(typeof paintBrands==="function") paintBrands(); } }
  

  current=subset();
  if(view==="stats"){ $("#empty").style.display="none"; $("#count").textContent=""; return drawStats(); }
  if(view==="value"){ $("#empty").style.display="none"; $("#count").textContent=""; return drawValue(); }
  if(view==="me"){ $("#empty").style.display="none"; $("#count").textContent="";
    if(typeof drawProfile==="function") drawProfile();
    if(typeof paintHero==="function") paintHero();
    if(typeof destKpis==="function"){ const h=destKpis(); $("#kpis").innerHTML = h || ""; }
    return; }
  if(extra){ $("#empty").style.display="none"; $("#count").textContent="";
    if(typeof extra.draw==="function"){ try{ extra.draw(); }catch(e){ console.error(e); } }
    if(typeof paintHero==="function") paintHero();
    if(typeof destKpis==="function"){ const h=destKpis(); $("#kpis").innerHTML = h || ""; }
    return; }
  if(view==="badge"){ $("#empty").style.display="none"; $("#count").textContent="";
    if(typeof drawBadges==="function") drawBadges();
    if(typeof paintHero==="function") paintHero();
    if(typeof destKpis==="function"){ const h=destKpis(); $("#kpis").innerHTML = h || KPI_DEFAULT || ""; }
    return; }
  if(view==="exc") drawExcBar();
  scalesFollow();
  

  if(view==="dupe"){
    $("#count").textContent = current.length
      ? current.length.toLocaleString()+(current.length===1?" car":" cars")+" you hold more than once, "+dupeCopies+" spare "+(dupeCopies===1?"copy":"copies")
      : "no duplicates";
  } else if(view==="theirs"){
    

    const _all = (window.CP_THEIRS && window.CP_THEIRS.size) || 0;
    const _nm = window.CP_OWNER_POSS || "this collector\u2019s";
    $("#count").textContent = !_all
      ? "nothing of theirs is on this page"
      : (current.length === _all
         ? current.length.toLocaleString() + (current.length===1?" release":" releases") + " on " + _nm + " shelf"
         : current.length.toLocaleString() + " of " + _all.toLocaleString() + " on " + _nm + " shelf shown");
    $("#count").removeAttribute("title");
  } else if(view==="exc"){
    const have=current.filter(d=>d.o===1).length, coming=current.filter(d=>d.o===2).length;
    const what = excGroup==="007" ? "007 cars" : excGroup ? excLabel(excGroup)+" exclusives" : "exclusives";
    $("#count").textContent = current.length
      ? have.toLocaleString()+" of "+current.length.toLocaleString()+" "+what+(coming?", "+coming+" on the way":"")
      : "none";
  } else {
    

    

    

    (function(){
      let boxes = 0;
      for(const d of current) if(d.k) boxes++;
      const el = $("#count");
      

      const _seen = (typeof queryPlan === "function" && q) ? (queryPlan().seenFor || "") : "";
      el.textContent = current.length.toLocaleString() + " shown"
        + (_seen ? " \u00b7 " + esc(q.trim()) + " is filed here as " + esc(_seen) : "")
        + (boxes ? " \u00b7 " + boxes + (boxes === 1 ? " set box, counted as nothing"
                                                      : " set boxes, counted as nothing") : "");
      if(boxes) el.title = current.length.toLocaleString() + " cards on screen, "
        + boxes + " of which " + (boxes===1?"is a set box that counts":"are set boxes that count")
        + " as nothing on " + (boxes===1?"its":"their") + " own. The cars inside "
        + (boxes===1?"it":"them") + " each count as one.";
      else el.removeAttribute("title");
    })();
  }
  $("#empty").style.display=current.length?"none":"block";
  if(!current.length) $("#empty").innerHTML=emptyState();
  

  

  if(_elsewhereTimer) cancelAnimationFrame(_elsewhereTimer);
  _elsewhereTimer = requestAnimationFrame(() => { _elsewhereTimer = 0; elsewhereNote(); });
  if(typeof paintViewMode==="function") paintViewMode();
  if(typeof paintFilters==="function") paintFilters();
  if(typeof paintLines==="function") paintLines();
  if(typeof paintHero==="function") paintHero();
   
  if(typeof destKpis==="function"){
    const h=destKpis();
    if(h) $("#kpis").innerHTML=h;
    else if(KPI_DEFAULT) $("#kpis").innerHTML=KPI_DEFAULT;
  }
  paintGrid(true);
}



function pageStep(){
  

  try{ return window.matchMedia("(max-width:760px)").matches ? 90 : 600; }
  catch(e){ return 600; }
}
let shownN = 0;


const FIRST_PAINT = 120;


let _paintGen = 0;
function paintGrid(reset){
  const step = pageStep(), g = $("#grid");
  const gen = ++_paintGen;
  if(reset){
    shownN = Math.min(current.length, step);
    const first = Math.min(shownN, FIRST_PAINT);
    

    if(typeof needDetail === "function") needDetail(current.slice(0, shownN));
    

    g.innerHTML = current.slice(0, first).map((d, k) => card(d, k)).join("");
    if(first < shownN){
      

      const rest = () => {
        if(gen !== _paintGen) return;          
        const w = document.getElementById("morewrap"); if(w) w.remove();
        g.insertAdjacentHTML("beforeend",
          current.slice(first, shownN).map((d, k) => card(d, first + k)).join(""));
        if(typeof queuePhotos === "function") queuePhotos();
        moreButton(step);
      };
      if(typeof requestIdleCallback === "function") requestIdleCallback(rest, {timeout:400});
      else requestAnimationFrame(rest);
    }
  }else{
    

    const from = shownN;
    shownN = Math.min(current.length, shownN + step);
     
    if(typeof needDetail === "function") needDetail(current.slice(from, shownN));
    const w = document.getElementById("morewrap"); if(w) w.remove();
    g.insertAdjacentHTML("beforeend",
      current.slice(from, shownN).map((d, k) => card(d, from + k)).join(""));
  }
   
  if(shownN > 0 && typeof queuePhotos === "function") queuePhotos();
  moreButton(step);
}


function moreButton(step){
  const g = $("#grid");
  const old = document.getElementById("morewrap"); if(old) old.remove();
  const left = current.length - shownN;
  if(left <= 0) return;
  const next = Math.min(left, step || pageStep());
  g.insertAdjacentHTML("beforeend",
    `<div id="morewrap" style="grid-column:1/-1;text-align:center;padding:18px">` +
    `<button class="chip" id="more">Show ${next} more` +
    `<span style="opacity:.6;margin-left:8px">${left} still to come</span></button></div>`);
  $("#more").onclick = () => paintGrid(false);
}

 
function drawValue(){
  

  const POOLALL = DATA.filter(d => isRelease(d) && inLine(d));
  const shelf   = POOLALL.filter(isOwned);
  const coming  = POOLALL.filter(isIncoming);

  

  const shelfValue = shelf.reduce((s,d)=>s+valOf(d),0);
  const comingValue = coming.reduce((s,d)=>s+valOf(d),0);
  const spent   = shelf.reduce((s,d)=>s+paidReceipt(d),0);
  const standIn = shelf.reduce((s,d)=>s+paidRetail(d),0);
  const spentComing = coming.reduce((s,d)=>s+paidReceipt(d),0);
  const withReceipt = shelf.filter(d=>paidReceipt(d)>0);
  const withRetail  = shelf.filter(d=>paidRetail(d)>0);
  const noPrice     = shelf.filter(d=>!paidOf(d));
  

  const receiptValue = withReceipt.reduce((s,d)=>s+valOf(d),0);
  const diff = receiptValue - spent, pc = spent ? diff/spent*100 : 0;
  const est = shelf.filter(d=>d.e).length;
  

  const unsourced = shelf.filter(d => d.vu && (d.v || 0));
  const cards=[
    ["","Collection value",priv(shelfValue),
      `${shelf.length} release${shelf.length===1?"":"s"} on the shelf, ${piecesIn(shelf)} piece${piecesIn(shelf)===1?"":"s"}. ${shelf.length-est} priced from live UK stock, ${est} estimated${unsourced.length?`, and ${unsourced.length} carry a figure with no source on file`:""}. Anything still on its way is not counted here.`],
    ...(coming.length?[["ord","On the way",priv(comingValue),
      `${coming.length} paid for and not arrived${spentComing?`, ${priv(spentComing)} spent on them`:""}. Not part of the collection until they land.`]]:[]),
    ["","Total paid",priv(spent),
      `What you actually spent, from ${withReceipt.length} receipt${withReceipt.length===1?"":"s"}. ${noPrice.length} car${noPrice.length===1?" has":"s have"} no price on file${withRetail.length?` and ${withRetail.length} carry a retail price instead, which is not counted here`:""}.`],
    ...(withRetail.length?[["","Filled in at retail",priv(standIn),
      `${withRetail.length} car${withRetail.length===1?"":"s"} with no receipt anywhere, priced at what they sold for new. An estimate, kept out of Total paid.`]]:[]),
    [moneyIsPrivate()?"":(diff>=0?"up":"dn"),"Change on those "+withReceipt.length,
      privAmt((diff>=0?"+":"−")+money(Math.abs(diff))),
      `Worth ${priv(receiptValue)} against ${priv(spent)} paid, ${privAmt((pc>=0?"+":"−")+Math.abs(pc).toFixed(1)+"%")}. Only the cars with a receipt, because they are the only ones where both halves are real.`],
    ["","Average paid", withReceipt.length?priv(spent/withReceipt.length):"none",
        withReceipt.length?`Across the ${withReceipt.length} cars with a receipt. Dearest single purchase ${priv(Math.max(...withReceipt.map(d=>paidReceipt(d))))}.`
                   :"No receipts recorded for this catalogue yet."]
  ].map(([k,l,v,s])=>`<div class="vc ${k}"><b>${v}</b><i>${l}</i><small>${s}</small></div>`).join("");

  

  const POOL=POOLALL;
  const byM={};
  for(const d of POOL){
    const m=byM[d.m]||(byM[d.m]={n:d.m,tot:0,own:0,val:0,paid:0});
    m.tot++; if(isOwned(d)){m.own++; m.val+=valOf(d); m.paid+=paidReceipt(d);}
  }
  const brands=Object.values(byM).filter(m=>m.own>0).sort((a,b)=>b.val-a.val);
  for(const m of brands){
    const withP=POOL.filter(d=>d.m===m.n&&isOwned(d)&&paidReceipt(d)>0);
    m.paidVal=withP.reduce((s,d)=>s+valOf(d),0);
    m.paidSum=withP.reduce((s,d)=>s+paidReceipt(d),0);
  }
  const brandRows=brands.map(m=>{
    const g=m.paidVal-m.paidSum;
    const gc=m.paidSum? (moneyIsPrivate() ? MONEY_MASK
      : `<span style="color:${g>=0?'var(--own)':'#f87171'}">${g>=0?"+":"−"}${money(Math.abs(g))}</span>`) : "";
    return `<tr data-m="${m.n}"><td>${m.n}</td><td class="r">${m.own}/${m.tot}</td>`+
      `<td style="width:110px"><span class="minibar"><i style="width:${(m.own/m.tot*100).toFixed(1)}%"></i></span></td>`+
      `<td class="r">${priv(m.val)}</td><td class="r">${m.paidSum?priv(m.paidSum):"none"}</td>`+
      `<td class="r">${gc}</td><td class="r">${priv(m.val/m.own)}</td></tr>`;
  }).join("");

  const top=[...shelf].sort((a,b)=>(b.v||0)-(a.v||0)).slice(0,12).map(d=>`<tr>
    <td class="r" style="color:var(--tx3)">${esc(d.n)}</td><td>${esc(d.t)}</td>
    <td class="r">${priv(d.v)}${d.e?" <span class='est'>est</span>":""}</td>
    <td class="r">${paidReceipt(d)?ownPaidText(d):(paidRetail(d)?priv(paidRetail(d))+" <span class='est'>retail</span>":"none")}</td></tr>`).join("");

  

  const movers=withReceipt.map(d=>({...d,g:valOf(d)-paidReceipt(d),_paid:paidReceipt(d)})).sort((a,b)=>b.g-a.g);
  const mk=list=>list.map(d=>`<tr><td class="r" style="color:var(--tx3)">${esc(d.n)}</td><td>${esc(d.t)}</td>
    <td class="r">${ownPaidText(d)}</td><td class="r">${ownWorthText(d) || priv(valOf(d))}</td>
    <td class="r"${moneyIsPrivate()?"":` style="color:${d.g>=0?'var(--own)':'#f87171'}"`}>${moneyIsPrivate()?MONEY_MASK:((d.g>=0?"+":"−")+money(Math.abs(d.g)))}</td></tr>`).join("");

  

  const byCat={};
  for(const d of POOL){
    if(!isOwned(d)) continue;
    for(const b of brandsOf(d)){
      const c=byCat[b]||(byCat[b]={n:b,own:0,val:0,paid:0,priced:0});
      c.own++; c.val+=valOf(d); c.paid+=paidReceipt(d); if(paidReceipt(d)>0) c.priced++;
    }
  }
  const catRows=Object.values(byCat).sort((a,b)=>b.paid-a.paid).map(c=>
    `<tr><td><span class="cdot" style="background:${brandColourName(c.n)}"></span>${esc(c.n)}</td>
     <td class="r">${c.own}</td><td class="r">${c.paid?priv(c.paid):"none"}</td>
     <td class="r">${priv(c.val)}</td>
     <td class="r">${c.own?Math.round(c.priced/c.own*100):0}%</td></tr>`).join("");
  const dearest=[...withReceipt].sort((a,b)=>paidReceipt(b)-paidReceipt(a)).slice(0,10).map(d=>`<tr>
    <td class="r" style="color:var(--tx3)">${esc(d.n)}</td><td>${esc(d.t)}</td>
    <td class="r">${ownPaidText(d)}</td><td class="r">${d.src&&d.src!=="RRP"?esc(d.src):""}</td></tr>`).join("");
  const unpriced=noPrice;
  const unpricedRows=unpriced.slice(0,60).map(d=>`<tr class="upr" data-n="${esc(d.n)}">
    <td class="r" style="color:var(--tx3)">${esc(d.n)}</td><td>${esc(d.t)}</td>
    <td class="r"><span class="est">no price</span></td></tr>`).join("");

  $("#value").innerHTML=`${moneyIsPrivate()?`<p class="vnote privnote">Financial values are hidden. Everything on this page is still worked out from your real figures. Only the display is hidden. <button type="button" class="linkish" id="valshow">Show them</button></p>`:""}<div class="vcards">${cards}</div>
    <p class="vnote">Paid is what you actually spent, from your own receipts. A car with no receipt
      anywhere carries a retail price instead; that is an estimate, it is shown on its own and it is
      never added into Paid. Value is also an estimate, usually the cheapest price a tracked UK shop
      is asking today, and it is never treated as a sale price. Everything here counts what is on the
      shelf; anything still on its way has its own figure and is not part of the collection until it
      arrives.</p>
    <div class="stats" style="padding:0">
      <div class="panel"><h3>By catalogue</h3>
        <p class="sub">A car in two catalogues is counted once overall but appears under both here, which is why these rows add up to more than the collection.</p>
        <table class="t"><thead><tr><th>Catalogue</th><th class="r">Cars</th><th class="r">Paid</th><th class="r">Value</th><th class="r">Priced</th></tr></thead>
        <tbody>${catRows||'<tr><td colspan="5" class="est">Nothing owned in this scope yet.</td></tr>'}</tbody></table></div>
      <div class="panel"><h3>Dearest purchases</h3>
        <p class="sub">By what you actually paid, not by what it is worth now. Retail stand-ins are left out.</p>
        <table class="t"><thead><tr><th class="r">No.</th><th>Model</th><th class="r">Paid</th><th class="r">From</th></tr></thead>
        <tbody>${dearest||'<tr><td colspan="4" class="est">No purchase prices recorded yet.</td></tr>'}</tbody></table></div>
      <div class="panel"><h3>Missing a price <b class="cnt">${unpriced.length}</b></h3>
        <p class="sub">Cars on your shelf with no price on file at all. Tap one to fill it in.${withRetail.length?` A further ${withRetail.length} carry a retail price rather than a receipt.`:""}${unpriced.length>60?" First sixty shown.":""}</p>
        <table class="t"><tbody>${unpricedRows||'<tr><td class="est">Every car you own has a price recorded.</td></tr>'}</tbody></table></div>
      <div class="panel panelwide"><h3>By marque</h3>
        <p class="sub">Quantity and value of what you own, biggest holding first. Paid and Gain cover only the cars with a receipt.</p>
        <table class="t"><thead><tr><th>Marque</th><th class="r">Owned</th><th></th><th class="r">Value</th><th class="r">Paid</th><th class="r">Gain</th><th class="r">Avg</th></tr></thead>
        <tbody>${brandRows}</tbody></table></div>
      <div class="panel"><h3>Most valuable</h3><p class="sub">Top twelve cars you own.</p>
        <table class="t"><thead><tr><th class="r">No.</th><th>Model</th><th class="r">Value</th><th class="r">Paid</th></tr></thead><tbody>${top}</tbody></table></div>
      <div class="panel"><h3>Best buys</h3><p class="sub">Biggest gain over what you paid.</p>
        <table class="t"><thead><tr><th class="r">No.</th><th>Model</th><th class="r">Paid</th><th class="r">Value</th><th class="r">Gain</th></tr></thead><tbody>${mk(movers.slice(0,10))}</tbody></table></div>
      <div class="panel"><h3>Paid over the odds</h3><p class="sub">Where value sits below what you paid. Sealed and out-of-production cars often read low here because the estimate follows current retail.</p>
        <table class="t"><thead><tr><th class="r">No.</th><th>Model</th><th class="r">Paid</th><th class="r">Value</th><th class="r">Gain</th></tr></thead><tbody>${mk(movers.slice(-10).reverse())}</tbody></table></div>
    </div>`;
  if(typeof cvPaintPortfolio === "function") cvPaintPortfolio(shelf);
}

 
function bars(title,sub,items){
  return `<div class="panel"><h3>${title}</h3><p class="sub">${sub}</p>`+items.map(([lab,o,t])=>{
    const pc=t?o/t*100:0;
    return `<div class="row"><span class="lab">${lab}</span><span class="track"><i style="width:${pc.toFixed(1)}%"></i></span><span class="val">${o}/${t}</span></div>`;
  }).join("")+`</div>`;
}
function drawStats(){
  
  
  

  

  const P = scopeNow().filter(d => !d.k && (!d.xc || d.o));
  const myP = P.filter(isOwned);
  const comingP = P.filter(isIncoming);
  const lineLabel = line!=="__all" ? line
                  : brand==="__all" ? "your whole collection"
                  : "all of " + brand;
  

  const numbered = line!=="__all" ? P.filter(d=>d.b>0) : [];
  const bands=[];
  if(numbered.length){
    const top = Math.max(...numbered.map(d=>d.b));
    const step = top>600 ? 100 : top>200 ? 50 : 25;
    for(let s=0;s<=top;s+=step){
      const a=numbered.filter(d=>d.b>=s&&d.b<s+step);
      if(a.length) bands.push([`${s||1}–${s+step-1}`,a.filter(isOwned).length,a.length]);
    }
  }
  

  const _mk = new Map();
  for(const d of P){
    let e = _mk.get(d.m); if(!e) _mk.set(d.m, e = [d.m, 0, 0]);
    e[2]++; if(isOwned(d)) e[1]++;
  }
  const mk=[..._mk.values()].sort((x,y)=>(y[1]-x[1])||(y[2]-x[2])).slice(0,20);
  

  

  const _sc = new Map();
  for(const d of P){
    const v = scaleOf(d).s;
    const k = v || (scaleKindOf(d) === "box" ? "__box" : "__none");
    let e = _sc.get(k); if(!e) _sc.set(k, e = [k, 0, 0]);
    e[2]++; if(isOwned(d)) e[1]++;
  }
  const _den = v => { const m = String(v).match(/(\d+)\s*$/); return m ? +m[1] : 1e9; };
  const scales = [..._sc.values()]
    .filter(e => e[1] > 0)
    .sort((a, b) => _den(a[0]) - _den(b[0]) || String(a[0]).localeCompare(String(b[0])))
    .map(e => [e[0] === "__box" ? "box scale"
             : e[0] === "__none" ? "scale not stated"
             : String(e[0]).replace("/", ":"), e[1], e[2]]);
   
  const scaleWorth = scales.length > 1;

  const GRADES = ["SEALED","MINT","GOOD","FAIR"];
  const graded = myP.filter(d => GRADES.indexOf(d.c) > -1).length;
  const cond = GRADES.map(c=>[c,myP.filter(d=>d.c===c).length,myP.length])
    .filter(r=>r[1]>0);
  if(myP.length - graded > 0) cond.push(["Not recorded", myP.length - graded, myP.length]);
  

  let _relN = 0, _relOwn = 0, _preN = 0, _preOwn = 0;
  for(const d of P){
    const got = isOwned(d);
    if(d.s){ _relN++; if(got) _relOwn++; }
    else   { _preN++; if(got) _preOwn++; }
  }
  const rel=[["Released",_relOwn,_relN],["Pre-order",_preOwn,_preN]].filter(r=>r[2]>0);
  const owners=[["Owned",myP.length,P.length]];
  if(comingP.length) owners.push(["On the way",comingP.length,P.length]);
  

  

  const _cat = new Map();
  let _sharedN = 0, _uniqueN = 0;
  for(const d of DATA){
    if(!countsAsCar(d)) continue;
    _uniqueN++;
    const bs = brandsOf(d), got = isOwned(d);
    if(bs.length > 1) _sharedN++;
    for(const bn of bs){
      let e = _cat.get(bn); if(!e) _cat.set(bn, e = [bn, 0, 0]);
      e[2]++; if(got) e[1]++;
    }
  }
  

  const cats = BRANDS.map(b => _cat.get(b)).filter(r => r && r[2] > 0);
  const shared = { length: _sharedN };
  const uniqueAll = { length: _uniqueN };
  $("#stats").innerHTML=
    

    `<p class="sub" style="margin:0 0 14px">Except where a panel says otherwise, every figure below counts <b style="font-weight:600">${esc(lineLabel)}</b> only. Owned means on the shelf; anything still on its way is counted separately. Use the catalogue buttons and the line dropdown above to change what is counted.</p>`+
    (cats.length>1?bars("Across every catalogue, not just this one",
      `Owned against the size of each catalogue. ${uniqueAll.length.toLocaleString()} cars in total`
      + (shared.length?`, of which ${shared.length} belong to two catalogues and are counted once in that total and once in each catalogue below. The bars therefore add up to more than the collection does.`:"."),
      cats):"")+
    (bands.length?bars(`Completion by number band · ${lineLabel}`,"Owned against the number of models in that band. Where the collection is strong and where it thins out.",bands):"")+
    bars(`Completion by marque · ${lineLabel}`,"Owned against how many that marque has in this line. Top 20 by how many you own.",mk)+
    (scaleWorth?bars(`What you own, by scale · ${lineLabel}`,
      "Counted at the exact ratio each release states, never rounded into a neighbouring one: a range built to fill a box has a ratio that follows the real vehicle, so a 1:62 is a 1:62 and not a small 1:64. Owned against how many of that scale are in this line.",
      scales):"")+
    (cond.length?bars("Condition of what you own","Share of your collection in each grade.",cond):"")+
    (rel.length?bars("Released vs pre-order","Pre-orders are not yet buyable, so they are not really missing.",rel):"")+
    bars("Overall",`Your ${lineLabel} against the catalogue. Owned is what is on the shelf${comingP.length?"; on the way is counted on its own line":""}.`,owners)+
    rarityInsights(myP, lineLabel);
}



function rarityInsights(mine, lineLabel){
  const scored = mine.filter(d => d.rr != null && !d.k);
  if(!scored.length) return "";
  const dist = RAR_BANDS.map(b => [b, scored.filter(d => rarBand(d.rr) === b).length, scored.length])
                        .filter(r => r[1] > 0);
  const top = [...scored].sort((a, b) => b.rr - a.rr).slice(0, 5);
  const unknown = mine.filter(d => d.rr == null && !d.k).length;
  const line = d => {
    const r = rarityOf(d);
    return `<div class="evrow"><b>${esc(d.t || d.n)}</b>
      <i>${r.s} / 100 &middot; ${esc(r.b)} &middot; confidence ${esc(r.c.toLowerCase())}
      &middot; ${esc(brandsOf(d)[0] || "")}</i></div>`;
  };
  

  const distinct = new Set(top.map(d => d.rr)).size;
  const allSame = top.length > 1 && distinct === 1;
  const heading = allSame ? "The rarest you own, all scored the same"
                : top.length < 5 ? `The ${top.length === 1 ? "one" : top.length} rarest you own`
                : "The five rarest you own";
  const note = allSame
    ? `Every one of these scores the same, because they rest on the same single piece of evidence. There is nothing on file that would put one above another, and inventing a difference would be worse than showing none.`
    : `Rarity is about the release, not about what it cost you or what it is worth now.`;
  return bars(`Rarity of what you own \u00b7 ${lineLabel}`,
      `How scarce the releases on your shelf appear to be. ${scored.length} of your ${mine.filter(d=>!d.k).length} cars have evidence on file`
      + (unknown ? `; ${unknown} have none, which is not the same as being common: it means nobody publishes how many were made.` : "."),
      dist)
    + `<div class="panel"><h3>${heading}</h3>
       <p class="sub">${note}</p>
       ${top.map(line).join("")}</div>`;
}

 





async function photosOf(d){
  const shots = [];
  const first = imgSrc(d);
  if(first) shots.push(first);
  

  try{ await extraLoad(); }catch(e){}
  try{ await versionImgLoad(); }catch(e){}
  const inline = (typeof EXTRA!=="undefined") ? EXTRA[d.n] : null;
  if(inline) for(const u of inline) if(!shots.includes(u)) shots.push(u);
  return shots;
}


const GAL = {shots: [], at: 0, n: null};
function galBox(){ const big = document.getElementById("bigimg"); return big ? big.closest(".big") : null; }
function galShow(i){
  const shots = GAL.shots, big = document.getElementById("bigimg");
  if(!big || shots.length < 2) return;
  i = (i + shots.length) % shots.length;
  GAL.at = i;
  if(big.getAttribute("src") !== shots[i]){
    big.removeAttribute("data-remote");          
    big.src = shots[i];
  }
  const strip = document.getElementById("strip");
  if(strip) [...strip.children].forEach((x,k)=>{ x.classList.toggle("on", k===i);
    x.setAttribute("aria-pressed", k===i ? "true" : "false"); });
  const box = galBox();
  if(box){
    const dots = box.querySelector(".galdots");
    if(dots) [...dots.children].forEach((x,k)=>{ x.classList.toggle("on", k===i);
      if(k===i) x.setAttribute("aria-current","true"); else x.removeAttribute("aria-current"); });
    const cnt = box.querySelector(".galcount");
    if(cnt) cnt.textContent = (i+1) + " / " + shots.length;
  }
  
  [1, -1].forEach(s => { const u = shots[(i + s + shots.length) % shots.length];
    if(u && !GAL.pre) GAL.pre = new Set(); if(u && !GAL.pre.has(u)){ GAL.pre.add(u); const im = new Image(); im.decoding = "async"; im.src = u; } });
  const z = document.getElementById("galzoom");
  if(z && !z.hidden){ const zi = z.querySelector("img"); if(zi && zi.getAttribute("src") !== shots[i]) zi.src = shots[i];
    const zc = z.querySelector(".galcount"); if(zc) zc.textContent = (i+1) + " / " + shots.length; }
}
function galControls(box, count){
  box.querySelectorAll(".galnav,.galdots,.galcount").forEach(x => x.remove());
  if(count < 2) return;
  box.insertAdjacentHTML("beforeend",
    '<button type="button" class="galnav prev" aria-label="Previous photo">&#8249;</button>'
    + '<button type="button" class="galnav next" aria-label="Next photo">&#8250;</button>'
    + '<div class="galdots" aria-hidden="true">' + Array.from({length: count}, (_,k) => '<span class="galdot' + (k===0?" on":"") + '"></span>').join("") + '</div>'
    + '<span class="galcount" aria-live="polite">1 / ' + count + '</span>');
  box.querySelector(".galnav.prev").onclick = e => { e.stopPropagation(); galShow(GAL.at - 1); };
  box.querySelector(".galnav.next").onclick = e => { e.stopPropagation(); galShow(GAL.at + 1); };
}
function galZoomOpen(){
  if(GAL.shots.length < 1) return;
  let z = document.getElementById("galzoom");
  if(!z){
    z = document.createElement("div");
    z.id = "galzoom"; z.className = "galzoom"; z.hidden = true;
    z.setAttribute("role","dialog"); z.setAttribute("aria-modal","true"); z.setAttribute("aria-label","Photo full screen");
    z.innerHTML = '<button type="button" class="galzoomx" aria-label="Close full screen photo">&#10005;</button>'
      + '<img alt="" decoding="async">'
      + '<button type="button" class="galnav prev" aria-label="Previous photo">&#8249;</button>'
      + '<button type="button" class="galnav next" aria-label="Next photo">&#8250;</button>'
      + '<span class="galcount"></span>';
    document.body.appendChild(z);
    z.querySelector(".galzoomx").onclick = e => { e.stopPropagation(); galZoomClose(); };
    z.querySelector(".galnav.prev").onclick = e => { e.stopPropagation(); galShow(GAL.at - 1); };
    z.querySelector(".galnav.next").onclick = e => { e.stopPropagation(); galShow(GAL.at + 1); };
    z.addEventListener("click", e => { if(e.target === z || e.target.tagName === "IMG") galZoomClose(); });
    galSwipe(z, () => galShow(GAL.at + 1), () => galShow(GAL.at - 1));
  }
  z.querySelectorAll(".galnav").forEach(b => b.hidden = GAL.shots.length < 2);
  z.querySelector("img").src = GAL.shots[GAL.at];
  z.querySelector(".galcount").textContent = GAL.shots.length > 1 ? (GAL.at+1) + " / " + GAL.shots.length : "";
  z.hidden = false;
  document.documentElement.classList.add("galzoom-open");
  z.querySelector(".galzoomx").focus({preventScroll:true});
}
function galZoomClose(){
  const z = document.getElementById("galzoom");
  if(!z || z.hidden) return false;
  z.hidden = true;
  document.documentElement.classList.remove("galzoom-open");
  const big = document.getElementById("bigimg");
  if(big) try{ big.focus({preventScroll:true}); }catch(e){}
  return true;
}
function galSwipe(el, onLeft, onRight){
  let x0 = null, y0 = null, t0 = 0, moved = false;
  el.addEventListener("dragstart", e => { if(e.target && e.target.tagName === "IMG") e.preventDefault(); });
  el.addEventListener("pointerdown", e => {
    if(e.pointerType === "mouse" && e.button !== 0) return;
    x0 = e.clientX; y0 = e.clientY; t0 = Date.now(); moved = false;
  });
  el.addEventListener("pointermove", e => {
    if(x0 === null) return;
    if(Math.abs(e.clientX - x0) > 8) moved = true;
  });
  el.addEventListener("pointerup", e => {
    if(x0 === null) return;
    const dx = e.clientX - x0, dy = e.clientY - y0;
    x0 = null;
    if(Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.3 && Date.now() - t0 < 800){
      el.dataset.swiped = "1"; setTimeout(() => delete el.dataset.swiped, 350);
      if(dx < 0) onLeft(); else onRight();
    }
  });
  el.addEventListener("pointercancel", () => { x0 = null; });
}
document.addEventListener("keydown", e => {
  const z = document.getElementById("galzoom");
  if(z && !z.hidden){
    if(e.key === "Escape"){ e.preventDefault(); e.stopPropagation(); galZoomClose(); return; }
    if(e.key === "ArrowLeft"){ e.preventDefault(); galShow(GAL.at - 1); return; }
    if(e.key === "ArrowRight"){ e.preventDefault(); galShow(GAL.at + 1); return; }
    return;
  }
  const m = document.getElementById("modal");
  if(!m || !document.getElementById("bigimg") || GAL.shots.length < 2) return;
  if(!$("#mask") || !$("#mask").classList.contains("on")) return;
  const tag = (document.activeElement && document.activeElement.tagName) || "";
  if(tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
  if(e.key === "ArrowLeft"){ e.preventDefault(); galShow(GAL.at - 1); }
  if(e.key === "ArrowRight"){ e.preventDefault(); galShow(GAL.at + 1); }
}, true);
document.addEventListener("click", e => {
  const big = document.getElementById("bigimg");
  if(!big || e.target !== big) return;
  const box = galBox();
  if(box && box.dataset.swiped) return;
  galZoomOpen();
});


async function gallery(d, firstSrc){
  const strip = document.getElementById("strip"), big = document.getElementById("bigimg");
  if(!strip || !big) return;
  const shots = await photosOf(d);
  if(document.getElementById("bigimg") !== big) return;
  GAL.shots = shots; GAL.at = 0; GAL.n = d.n; GAL.pre = new Set();
  const box0 = galBox();
  if(box0){
    galControls(box0, shots.length);
    if(!box0.dataset.galswipe){
      box0.dataset.galswipe = "1";
      galSwipe(box0, () => galShow(GAL.at + 1), () => galShow(GAL.at - 1));
    }
  }
  galOnlyOne(shots.length);
  if(shots.length < 2){ strip.remove(); return; }
  galStrip(strip, shots);
}
function galStrip(strip, shots){
  strip.innerHTML = shots.map((u,i)=>
    `<button class="thumb${i===GAL.at?" on":""}" data-i="${i}" aria-label="Photo ${i+1} of ${shots.length}${i===GAL.at?", showing":""}" aria-pressed="${i===GAL.at}"><img loading="lazy" decoding="async" referrerpolicy="no-referrer" src="${u}" alt=""></button>`).join("");
  strip.onclick = e => {
    const b = e.target.closest(".thumb"); if(!b) return;
    galShow(+b.dataset.i);
  };
}
function galOnlyOne(count){
  document.querySelectorAll("#modal .onlyone").forEach(s => {
    s.textContent = count > 1
      ? count + " photos on file. Swipe, use the arrows or tap a thumbnail to see them all."
      : "Only one photo on file, so there is no gallery to swipe.";
  });
}
function galDrop(im){
  if(!GAL.shots || GAL.shots.length < 2 || !im) return false;
  const inGal = im.id === "bigimg" || (im.closest && (im.closest("#strip") || im.closest("#galzoom")));
  if(!inGal) return false;
  const cur = (typeof current !== "undefined" && typeof OPEN_AT !== "undefined" && OPEN_AT > -1) ? current[OPEN_AT] : null;
  if(!cur || cur.n !== GAL.n) return false;
  const k = GAL.shots.indexOf(im.getAttribute("src"));
  if(k < 0) return false;
  GAL.shots.splice(k, 1);
  const n = GAL.shots.length;
  if(GAL.at > k) GAL.at--;
  if(GAL.at >= n) GAL.at = n - 1;
  const box = galBox(); if(box) galControls(box, n);
  const strip = document.getElementById("strip");
  if(strip){ if(n < 2) strip.remove(); else galStrip(strip, GAL.shots); }
  galOnlyOne(n);
  const big = document.getElementById("bigimg");
  if(big && big.getAttribute("src") !== GAL.shots[GAL.at]){ big.removeAttribute("data-remote"); big.src = GAL.shots[GAL.at]; }
  if(n >= 2) galShow(GAL.at);
  const z = document.getElementById("galzoom");
  if(z && !z.hidden){
    z.querySelectorAll(".galnav").forEach(b => b.hidden = n < 2);
    const zi = z.querySelector("img"); if(zi && zi.getAttribute("src") !== GAL.shots[GAL.at]) zi.src = GAL.shots[GAL.at];
    const zc = z.querySelector(".galcount"); if(zc) zc.textContent = n > 1 ? (GAL.at+1) + " / " + n : "";
  }
  return true;
}



var OPEN_AT = -1;
function openCard(i){
  const d=current[i]; if(!d) return;
  OPEN_AT = i;
  

  if(typeof needDetail === "function" && typeof detailKnown === "function" && !detailKnown(d))
    needDetail([d]).then(() => { if(OPEN_AT === i && current[i] === d) openCard(i); });
  const _ms=imgSrc(d);
  const img=_ms?`<div class="big"><img id="bigimg" decoding="async" referrerpolicy="no-referrer" src="${_ms}" data-remote="${remoteSrc(d)}" alt="${esc(photoAlt(d))}"></div>
                 <div class="strip" id="strip"></div>`:"";
  const _bs=brandsOf(d);
  const rows=[
    

    

    

    ["Catalogue number", d.nocode
      ? (brandsOf(d).includes("Hot Wheels")
          ? `<span class='est'>not the maker's code: Mattel prints a toy number on the card, but the shops do not list it, so this key is built from the listing</span>`
          

          : String(d.n||"").startsWith("TLV-J")
          ? `<span class='est'>Tomytec gives this release no LV number, so the key here is the barcode it does print on the box, which is unique across its whole database</span>`
          : brandsOf(d).includes("Tomica")
          ? `<span class='est'>Tomica prints a box number rather than a code per release, and re-uses it, so this key is built from the name</span>`
          

          : brandsOf(d).includes("HKM")
          ? `<span class='est'>HKM prints no number on any release and no source carries one, so this key is built here from the model and the colour, so it is ours and not HKM's</span>`
          : `<span class='est'>not confirmed: no shop prints a number for this one</span>`)
      : esc(d.vshow||d.n)],
    

    ...(d.pcode ? [["Printed on the box as",
      `<span class='mono'>${esc(d.pcode)}</span> <span class='est'>the maker's own code. The number above is that code written in letters this catalogue can sort and search. It is the same release, spelled so it can be typed.</span>`]] : []),
    

    

    ...(d.pnum ? [["Number on the box", "No." + esc(d.pnum)
        + (d.pkind === "assortment"
           ? ` <span class='est'>the number the maker prints on the assortment, which holds more than one car. There is no number that means this one on its own</span>`
           : d.pkind === "item"
           ? ` <span class='est'>the maker's own number for this exact release</span>`
           : brandsOf(d).includes("Tomica")
           ? ` <span class='est'>Tomica re-uses its numbers, so this one has belonged to other cars in other years</span>`
           : d.yr ? ` <span class='est'>where this one sat in the ${d.yr} run</span>`
           : ` <span class='est'>printed on the packaging, not a product code</span>`)]] : []),
    

    ...(d.cat_years && d.cat_years.length ? (() => {
        const newest = Math.max.apply(null, d.cat_years.map(Number));
        const now = (typeof CAT_YEAR_NOW === "object" && CAT_YEAR_NOW)
                    ? CAT_YEAR_NOW[d.br] : null;
        return [["In the catalogue", d.cat_years.join(" and ")
          + (now && newest < now
             ? ` <span class='est'>and not in the ${now} one, so it has been dropped from the range</span>`
             : ` <span class='est'>the maker's own catalogues this number appears in</span>`)]];
      })() : []),
    

    ...(() => { const v = scaleOf(d);
      if(v.s) return [["Scale", esc(v.s) + ` <span class='est'>${esc(scaleWhy(d, v))}</span>`]];
      

      if(d.scr && d.scx){
        const L = (((typeof LINE_SCALE === "object" && LINE_SCALE) ? LINE_SCALE[d.br] : "") || "");
        return [["Scale", `<span class='est'>The shops that stock this one print ${esc(d.scr.replace("/", ":"))} in its title${L ? `, and every other release in ${esc(d.br)} is built to ${esc(L)}` : ""}. Those do not agree and no source settles it, so nothing is printed as this release's scale. The maker builds at both ratios, so the likely answer is that this release is filed on the wrong range, which is worth correcting at the source rather than here.</span>`]];
      }
      if(d.scr) return [["Scale", `<span class='est'>${esc(d.scr.replace("/", ":"))} according to the shops that stock it, which print it in the product title. ${esc(d.br || "This maker")} publishes no catalogue of its own, so nothing here confirms it and the page does not count it as a scale the maker has stated.</span>`]];
      return [["Scale", `<span class='est'>not stated: no source gives a ratio for this one, so none is invented here</span>`]]; })(),
    ...(d.era ? [["Vehicle from", esc(d.era)]] : []),
     
    ["Marque", esc(d.m||"") + (() => {
      const PAR = (typeof MARQUE_PARENT === "object" && MARQUE_PARENT) ? MARQUE_PARENT : {};
      if(PAR[d.m]) return ` <span class='est'>a ${esc(PAR[d.m])} sub-brand</span>`;
      if(d.mk === "constructor") return ` <span class='est'>the team that built this car, not a maker of road cars</span>`;
      return "";
    })()],
    

    

    ...(() => {
      const _mk = (brandsOf(d)[0] || null);
      if(!taxLevels(_mk).some(l => l.k === "seg")) return [];
      const _k = segOf(d);
      return _k
        ? [[taxLabel(_mk,"seg","Segment"), esc(segName(_k))
            + ` <span class='est'>${esc(segNote(_k))}</span>`]]
        : [[taxLabel(_mk,"seg","Segment"),
            `<span class='est'>not placed${segWhy(d.br) ? ": " + esc(segWhy(d.br)) : ""}</span>`]];
    })(),
    ...(d.fam ? [[taxLabel(brandsOf(d)[0]||null,"fam","Family"), esc(d.fam) + (d.hwpos ? " \u00b7 " + esc(d.hwpos) : "")
        + ` <span class='est'>the group it belongs to inside ${esc(d.br||"its range")}</span>`]] : []),
    

    ...attrsOf(d).map(c => { const a = attrDef(c) || {}; const _w = attrWhy(d, c);
      return [a.lab || c, `<b>yes</b> <span class='est'>${esc(a.note||"")}</span>`
        + (_w ? `<br><span class='est'>on file because ${esc(_w)}</span>` : "")]; }),
    

    [_bs.length>1?"Catalogues":"Catalogue",
     _bs.join(" and ")+(_bs.length>1?" <span class='est'>one release, counted once in the overall collection</span>":"")],
    

    ...(() => { const G = (typeof BRAND_GROUP === "object" && BRAND_GROUP) ? BRAND_GROUP : {};
       
      const up = [...new Set(_bs.map(b => G[b]).filter(Boolean))];
      if(up.length){
        const sibs = Object.keys(G).filter(b => up.includes(G[b]) && !_bs.includes(b));
        return [["Part of", esc(up.join(" and "))
          + ` <span class='est'>${esc(_bs.join(" and "))} is its arm`
          + (sibs.length ? `, alongside ${esc(sibs.join(" and "))}` : "") + `</span>`]];
      }
       
      const kids = Object.keys(G).filter(b => _bs.includes(G[b]));
      if(kids.length)
        return [["Also makes", esc(kids.join(" and "))
          + " <span class='est'>a separate catalogue out of the same house</span>"]];
      return [];
    })(),
    ...(d.br && !_bs.includes(mergedLine(d.br)) ? [["Range",mergedLine(d.br)]] : []),
    ...(d.cb ? [["Collaboration", esc(d.cb)
        + (d.cbnote ? ` <span class='est'>${esc(d.cbnote)}</span>` : "")]] : []),
    ["Release status",d.s?"Released":"Pre-order"],
    ["In your collection",d.o===1?("Yes"+(d.c?", "+d.c.toLowerCase():"")):d.o===2?"On the way":"No"],
    

    

    ["Market value", !d.v ? `<span class='est'>not recorded</span>` : gbp(d.v)+` <span class='est'>${
      d.vs ? (/secondary/i.test(d.vs) ? "from secondary listings"
             : /^(the|a) /.test(d.vs) ? d.vs : shopUndated(d.vs) ? "earlier "+d.vs+" price, date not recorded" : "live retail at "+d.vs)
      : (d.sh&&d.sh.length) ? "the cheapest of "+d.sh.length+" tracked shop"+(d.sh.length>1?"s":"")
      : "no source on file: carried forward from an earlier import and not a figure anybody has checked"}</span>`],
  ];
  

  if(d.o){
    const _p=paidOf(d), _v=valOf(d)||d.v||0, _gaps=paidGaps(d);
    const _paidShow = _p ? ownPaidText(d) : "";
    

    const _kind = priceSource(d);
    rows.push([_kind === "retail" ? "Retail price" : "Price paid", _p
      ? _paidShow+privIf(_v && _kind !== "retail" ?`  <span class='est'>${_v-_p>=0?"+":"−"}${money(Math.abs(_v-_p))}</span>`:"")
        +privIf(_gaps?`  <span class='est'>${_gaps} ${_gaps===1?"copy has":"copies have"} no price</span>`:"")
      : "not recorded in your app"]);
    if(_kind === "retail")
      rows.push(["About that price",
        ((typeof RRP!=="undefined" && RRP[d.n]) ? RRP[d.n] + ". " : "")
        + "No receipt for this one exists anywhere, so this is what it sold for new. It is not counted as money you spent."]);
  }
  if(d.x) rows.push(["Variant",esc(d.x.charAt(0).toUpperCase()+d.x.slice(1)+(d.xn?": "+d.xn:""))]);
  const MON=["","January","February","March","April","May","June","July",
             "August","September","October","November","December"];
  if(d.yr) rows.push(["Released",(d.mo?MON[d.mo]+" ":"")+d.yr]);
  if(d.cyr) rows.push(["The car",`${d.cyr} <span class='est'>the year of the real car, not the year this model was sold</span>`]);
  if(d.eta && !d.s){
    const QN={Q1:"January to March",Q2:"April to June",Q3:"July to September",Q4:"October to December"};
    const m=String(d.eta).match(/^(Q[1-4])\s+(\d\d)$/);
    const late=etaLate(d.eta);
    rows.push([late?"Was due":"Due", d.eta + (m ? ` <span class='est'>(${QN[m[1]]} 20${m[2]})</span>` : "")
      + (late ? " <span class='est'>that estimate has passed, so it is running late</span>"
              : " <span class='est'>the shops' estimate, not a confirmed date</span>")]);
  }
  

  if(d.lot) rows.push(["Limited to", (isNaN(+d.lot) ? esc(String(d.lot)) : (+d.lot).toLocaleString()+" pieces")]);
  if(d.hand && /^(LHD|RHD|LHD\/RHD)$/i.test(d.hand.trim())) rows.push(["Drive",d.hand]);
  if(d.col) rows.push(["Colour",d.col]);
  

  

  const _rel = relatedOf(d.n);
  if(_rel.length){
    const kinds = [...new Set(_rel.map(r => r.r))];
    for(const k of kinds){
      const mine = _rel.filter(r => r.r === k);
      const say = RELATED_SAYS[k] || ["Related releases", ""];
      const list = mine.map(r => {
        const o = byNum.get(r.n);
        const mark = !o ? "" : o.o === 1 ? ' <span class="pill p-own">yours</span>'
                   : o.o === 2 ? ' <span class="pill p-ord">on the way</span>' : "";
        return `<button type="button" class="chip relgo" data-n="${esc(r.n)}">${esc(r.n)}</button>${mark}`;
      }).join(" ");
      rows.push([say[0], list + (say[1] ? ` <span class='est'>${esc(say[1])}</span>` : "")]);
    }
  }
  if(d.jp) rows.push(["Name on the box",`<span class="jpname">${esc(d.jp)}</span>`]);
  if(d.jan) rows.push(["Barcode",`<span class="mono">${esc(d.jan)}</span> <span class='est'>the JAN printed on the box, as Tomytec publishes it</span>`]);
  if(d.tspec) rows.push(["Special series",`Limited Vintage special series <span class='est'>a numbered release outside the ordinary run</span>`]);
  if(d.tnote) rows.push(["About this name",`<span class='est'>${esc(d.tnote)}</span>`]);
   
   
  if(d.qnote) rows.push(["About this number",`<span class='est'>${esc(d.qnote)}</span>`]);
  if(d.tvar) rows.push(["How Tomytec tells it apart",`<span class='est'>${esc(d.tvar)}</span>`]);
  

  if(d.tn) rows.push(["Tuner or livery",esc(d.tn)]);
  

  if(d.ms){
    const M = d.ms, bits = [];
    if(M.season) bits.push(M.season);
    if(M.series) bits.push(M.series);
    if(bits.length) rows.push(["Raced in", esc(bits.join(" \u00b7 "))]);
    

    if(M.event) rows.push(["Race", esc(M.event)
      + ((M.event_also || []).length
          ? " <span class='est'>also called " + esc((M.event_also || []).join(", ")) + "</span>" : "")]);
    

    if(M.crew && M.crew.length > 1)
      rows.push([M.crew.length > 2 ? "Drivers" : "Crew", esc(M.crew.join(" \u00b7 "))
        + (M.no != null ? " <span class='est'>car " + esc(M.no) + "</span>" : "")]);
    else if(M.driver)
      rows.push(["Driver", esc(M.driver) + (M.no != null ? " \u00b7 car " + esc(M.no) : "")]);
    else if(M.no != null) rows.push(["Car number", esc(M.no)]);
    if(M.team) rows.push(["Entered by", esc(M.team)]);
    

    const car = [M.builder, M.chassis].filter(Boolean).join(" ");
    if(car) rows.push(["Car", esc(car)]);
    if(M.livery) rows.push(["Race livery", esc(M.livery)]);
    if(M.result) rows.push(["Result", esc(M.result)]);
     
    if(M.role) rows.push(["At the event as", esc(M.role)]);
    

    if(M.read)
      rows.push(["How the race is known", "<span class='est'>read from the maker's own "
        + "name for this release, not from a catalogue that states the entry</span>"]);
  }
  if(d.pack) rows.push(["Packaging", esc(d.pack)]);
  

  if(d.twn) rows.push(["Release notes", esc(d.twn)
      + " <span class='est'>as the Tarmac Works wiki records this release</span>"]);
  

  if(d.ownnote) rows.push(["Your row", "<span class='est'>" + esc(d.ownnote) + "</span>"]);
  if(d.cols && d.cols.length)
    rows.push(["Colours issued", esc(d.cols.join(", "))
      + " <span class='est'>the colours the maker's own catalogue prints against this number</span>"]);
  

  if(d.ver === "discovered")
    rows.push(["Verified", "<span class='est'>Not yet. This release has been found"
      + (d.src_name ? " on " + esc(d.src_name) : "")
      + ", but the maker does not list it, so nothing here is treated as confirmed.</span>"]);
  if(d.src_name)
    rows.push(["Source", esc(d.src_name)
      + (d.src_type ? " <span class='est'>" + esc(d.src_type) + "</span>" : "")]);
  if(d.user) rows.push(["Row added by hand",
      "the manufacturer catalogue does not carry this number, so it was typed in here. "
      + "<span class='est'>It is the only kind of row you can delete.</span>"]);
  if(d.ex) rows.push(["Exclusive to",
      `${esc(d.ex.c==="?"?"market not recorded":d.ex.c)} <span class='est'>${esc(d.ex.w)}</span>`]);
  if(d.bond) rows.push([brandsOf(d).includes("Mini GT")?"007 line":"James Bond",
      brandsOf(d).includes("Mini GT")
        ? `yes <span class='est'>one of the ${DATA.filter(x=>x.bond&&!x.k&&brandsOf(x).includes("Mini GT")).length} Mini GT James Bond cars</span>`
        : `yes <span class='est'>a James Bond film car, but not part of the Mini GT 007 line</span>`]);
  

  if(d.chase) rows.push(["Chase exists",
      (d.chase === 1 || d.chase === true
        ? `<b>Yes</b>`
        : `<b>Yes</b>, described as \u201c${esc(String(d.chase))}\u201d`)
      + ` <span class='est'>a chase version of this model was made. This is not a claim that you have one, and it does not mean this row is the chase.</span>`]);

  

  const _r = rarityOf(d);
  if(_r) rows.push(["Rarity",
      `<b>${_r.s} / 100</b> ${esc(_r.b)} <span class='est'>confidence ${esc(_r.c.toLowerCase())}</span>`
    + ` <button class="whybtn" data-why="${esc(d.n)}" type="button">Why this score?</button>`
    + `<br><span class='est'>how scarce the release appears to be, which is not what it is worth</span>`]);

  const _sc = (typeof scarcityOf === "function") ? scarcityOf(d) : null;
  if(_sc && _sc.state === "ok"){
    const pct = _sc.pct >= 10 ? _sc.pct.toFixed(0) : _sc.pct.toFixed(2);
    rows.push(["Collector scarcity here",
      (_sc.owners === 0
        ? `<b>No MYMINI164 collector owns one</b>`
        : `<b>${_sc.score} / 100</b> <span class='est'>owned by ${_sc.owners} of ${_sc.relevant.toLocaleString()} ${esc(_sc.brand)} collectors here, ${pct}%</span>`)
      + `<br><span class='est'>measured among MYMINI164 members, not a figure about world production. Sample: ${esc(_sc.quality.toLowerCase())}</span>`]);
  }else if(_sc && _sc.state === "withheld"){
    

    rows.push(["Collector scarcity here",
      `<span class='est'>fewer than ${SCAR.cfg.min_owners} MYMINI164 collectors own one, which is too few to put a number on without it being about a person rather than about the release</span>`]);
  }else if(_sc && _sc.state === "insufficient"){
    rows.push(["Collector scarcity here",
      `<span class='est'>not enough ${esc(_sc.brand||"")} collectors here yet to say anything honest about how uncommon this is (${_sc.relevant} so far)</span>`]);
  }else if(typeof AUTH !== "object" || !AUTH){
    

    rows.push(["Collector scarcity here",
      `<span class='est'>this copy is yours alone, so there is no collector population to measure against. The figure lives in the shared app, where it counts how many members own one, which is a different question from how many were made.</span>`]);
  }

  const _mk = (typeof marketOf === "function") ? marketOf(d) : null;
  if(_mk && _mk.value_typical != null){
    

    rows.push(["Estimated market value",
      `<b>${gbp(_mk.value_low)}\u2013${gbp(_mk.value_high)}</b>`
      + ` <span class='est'>typical ${gbp(_mk.value_typical)}, from ${_mk.usable_sample} completed sale${_mk.usable_sample===1?"":"s"}, confidence ${esc(_mk.confidence||"low")}</span>`
      + `<br><span class='est'>what one has actually changed hands for. Asking prices are recorded separately and are not part of this.</span>`]);
  }
  if(_mk && _mk.demand && _mk.demand !== "unknown"){
    rows.push(["Market demand",
      `<b>${esc(DEMAND_WORD[_mk.demand] || _mk.demand)}</b> <span class='est'>confidence ${esc(_mk.demand_confidence||"low")}</span>`
      + `<br><span class='est'>how hard people are currently trying to get one, which is not the same as what it costs</span>`]);
  }
  

  const _mysets=setsOf(d);
  if(_mysets.length) rows.push(["Part of", _mysets.map(x=>{
      const sp=setProgress(x)||{have:0,n:(x.parts||[]).length};
      return `<b>${x.n}</b> ${(x.t||"").replace(/"/g,"&quot;")} <span class='est'>you have ${sp.have} of ${sp.n}</span>`;
    }).join("<br>")]);
  if(d.k){
    const sp=setProgress(d);
    if(sp) rows.push(["Set progress",
      `<b>${sp.have} of ${sp.n}</b>${sp.coming?` <span class='est'>and ${sp.coming} on the way</span>`:""}`]);
  }
  

  if(d.iss && d.iss.length) rows.push([d.iss.length===1?"Issued as":"Issued as",
      d.iss.map(i=>{
        const what = [i.t || "", i.h ? i.h.toUpperCase() : "", i.c || ""]
          .map(x=>String(x).trim()).filter(Boolean).join(" \u00b7 ");
        const run = i.lot != null && i.lot !== "" && !isNaN(+i.lot)
          ? ` <span class='est'>${(+i.lot).toLocaleString()} made</span>`
          : (i.lot ? ` <span class='est'>${esc(String(i.lot))}</span>` : "");
        return `<b>-${esc(i.s)}</b>${what?" "+esc(what):""}${run}`;
      }).join("<br>")]);
  const PROV={mfr:["Manufacturer listing","high"],marque:["Manufacturer, marque page only","high"],
              set:["Manufacturer set contents","high"],shop:["Recovered from a retailer","medium"],
              you:["You told me","high"],shopcat:["Retailer catalogue","medium"],
              sheet:["Your master spreadsheet","high"]};
  if(d.p && PROV[d.p]) rows.push(["Where this record came from",
      `${PROV[d.p][0]} <span class='est'>confidence ${PROV[d.p][1]}</span>`]);
  if(d.fs) rows.push(["First seen at a UK shop",
      `${esc(fmtMonth(d.fs))} <span class='est'>when Modelmatic first listed it, not the factory release date</span>`]);
  

  if(d.ord){
    const o=d.ord, all=(typeof ORDERS!=="undefined"&&ORDERS[o.id])?ORDERS[o.id]:null;
    

    rows.push([o.st==="received"?"Arrived in":"On the way in",
      `<b>${esc(o.shop)}${o.noref?" purchase":" order #"+esc(o.id)}</b> <span class='est'>placed ${fmtDate(o.date)}</span>`
      + (all?`<br><span class='est'>${all.lines.length} item${all.lines.length===1?"":"s"} in that order${privIf(", "+money(all.total)+" in all")}</span>`:"")
      + (o.st==="received"?"":`<br><span class='est'>counted as on the way, not as part of the collection, until you mark it arrived</span>`)]);
    if(o.pd!=null) rows.push(["Price on the order", (o.pa!=null && o.pc===CUR ? privTyped(o.pa, CUR) : priv(o.pd))+(o.q>1?` <span class='est'>each, ${o.q} ordered</span>`:"")]);
  }
  

  

  if(d.src && d.src!=="RRP") rows.push(["Bought from",esc(d.src)]);
  if(d.note) rows.push(["Your note",esc(d.note)]);
  

  const _extra = (typeof EXTRA!=="undefined" && EXTRA[d.n]) ? EXTRA[d.n] : [];
  const _main = imgSrc(d);
  const _nshots = new Set([_main, ..._extra].filter(Boolean)).size;
  const _only = _nshots===1 ? " <span class='onlyone'>Only one photo on file, so there is no gallery to swipe.</span>" : "";
  if(typeof PHOTOSRC!=="undefined" && PHOTOSRC[d.n])
    rows.push(["Photo","Sourced from "+PHOTOSRC[d.n]+"."+_only]);
  else if(_only && imgSrc(d) && !d.imgfrom) rows.push(["Photo",_only.trim()]);
  else if(d.imgfrom) rows.push(["Photo", d.imgfrom==="MGTS0016"
    ? "Mini GT never sold these twenty separately and never photographed them separately, so the set photo is shown. Every car is in it, roof numbers up, and this one is #"+(((d.t||"").match(/#(\d+)/)||[])[1]||"?")+"."
    : "No photo of this car on its own, so the set's photo is shown."]);
  else if(!detailKnown(d)) rows.push(["Photo","Still arriving."]);
  else if(!d.i && !imgSrc(d)) rows.push(["Photo","Not on the manufacturer's listing, and no photo found yet."]);
  

  else if(d.i && !imgSrc(d)) rows.push(["Photo",
    "There is a photo of this one at the shop, "
    + "but it cannot be shown here."]);
  

  if(typeof PHOTOSHARED!=="undefined" && PHOTOSHARED[d.n])
    rows.push(["Photo shared","The shop used one picture for this and "+
      PHOTOSHARED[d.n].map(x=>(byNum.get(x)||{}).t||x).join(", ")+
      ", so it may not be this exact car."]);
  if(d.k) rows.push(["Set",(d.parts||[]).length
      ? `${d.parts.length} cars: ${d.parts.join(", ")}. The set itself counts as nothing; each car counts as one.`
      : "The set itself counts as nothing; the cars inside it each count as one. No contents list published for this one."]);
  const shops=(()=>{
    const _x=d.shx||[];
    const _hd='<h3 style="margin:20px 0 '+(d.sh.length?0:6)+'px;font-size:14px">Where to buy</h3>';
    const _fx=d.sh.some(r=>r[5]);
    const _in=[...d.sh].sort((a,b)=>a[1]-b[1]).map(([nm,pr,url,ck,fl,fx])=>
      `<a class="shop" href="${url}" target="_blank" rel="noopener"><span class="nm">${nm}${shopChecked(ck,fl)}</span><span class="pr"${fx?` title="${fxTitle(fx)}"`:""}>${shopMoney(pr,"GBP")}<span class="fxs" aria-hidden="true">${fx?"*":""}</span>${CUR!=="GBP"?`<span class='est'>≈ ${money(pr)}</span>`:""}</span><span class="go">open ↗</span></a>`).join("");
    const _out=_x.map(([nm,url,ck,fl])=>
      `<a class="shop off" href="${url}" target="_blank" rel="noopener"><span class="nm">${nm}<span class="chk">${fl==="old"?"not re-checked"+(ck?" since "+shopDay(ck):" lately")+", open the shop to see":"not in stock at last check"+(ck?", "+shopDay(ck):"")}</span></span><span class="pr">no price</span><span class="go">open ↗</span></a>`).join("");
    const _fn=_fx?`<p class="sub shopfx" style="font-size:11.5px;color:var(--tx3);margin:6px 0 0">* Converted to pounds from the shop's own currency</p>`:"";
    if(d.sh.length) return _hd+'<div class="shops">'+_in+_out+'</div>'+_fn;
    return _hd+`<p class="sub" style="font-size:12.5px;color:var(--tx2);margin:0">None of the ${shopN()} tracked shops has this in stock. ${d.s===1?"It is an eBay hunt.":"It is not released yet."}</p>`+(_out?'<div class="shops">'+_out+'</div>':"");
  })();
  const shopnote = d.x && d.sh.length
    ? `<p class="sub" style="font-size:12px;color:var(--tx2);margin:6px 0 0">These listings are for the standard release. Yours is the ${d.x}, which trades well above them.</p>` : "";
  

  const _bs2=brandsOf(d);
  const head=`<div class="mhead">
      <div class="mtag" style="--bc:${brandColour(d)}">${esc(_bs2[0])}${_bs2.length>1?` <span>+${_bs2.length-1}</span>`:""}</div>
      <div class="mono mnum">${d.nocode?"number not confirmed":esc(d.vshow||d.n)}</div>
      <h2>${d.noname
        ? (d.jp ? `${esc(d.jp)} <span class="est">(the maker's own name)</span>`
                : `<span class="est">name not recorded</span>`)
        : esc(d.t)}</h2>
      ${d.noname && d.nonamewhy ? `<p class="sub">${esc(d.nonamewhy)}</p>` : ""}
      <div class="mchips">
        ${scalePill(d)}
        ${d.m?`<span class="pill p-series">${esc(d.m)}</span>`:""}
        ${d.br&&!_bs2.includes(mergedLine(d.br))?`<span class="pill p-series">${esc(mergedLine(d.br))}</span>`:""}
        ${d.hand&&/^(LHD|RHD|LHD\/RHD)$/i.test(String(d.hand).trim())?`<span class="pill p-series">${esc(d.hand.trim().toUpperCase())}</span>`:""}
        ${d.o===1?'<span class="pill p-own">in your collection</span>':d.o===2?'<span class="pill p-ord">on the way</span>':""}
        ${d.w&&!d.o?`<span class="pill p-want">${["","want","priority","grail"][d.w]}</span>`:""}
        ${d.xc?'<span class="pill p-canc">cancelled</span>':""}
      </div>
    </div>`;
  $("#modal").innerHTML=img+`<div class="body"><button class="close" id="x" aria-label="Close">Close</button>
    ${head}</div>`;
  const _body=$("#modal").querySelector(".body");
  _body.insertAdjacentHTML("beforeend", collectionPanel(d));
  if(typeof variantPanel === "function") _body.insertAdjacentHTML("beforeend", variantPanel(d));
  variantFocus(d);
  _body.insertAdjacentHTML("beforeend", cvPanelHTML(d));
  _body.insertAdjacentHTML("beforeend",
    `<div class="mdet"><h3 class="mdh">Details</h3>
     <dl class="dl">${rows.map(([a,b])=>`<dt>${a}</dt><dd>${b}</dd>`).join("")}</dl>${shops}${shopnote}</div>`);
  gallery(d, _ms);
  

  _body.addEventListener("click", e => {
    const b = e.target.closest(".relgo"); if(!b) return;
    const n = b.dataset.n; const row = byNum.get(n); if(!row) return;
    close();
    brand = "__all"; line = "__all"; view = "all";
    q = n; const box = document.getElementById("q"); if(box) box.value = n;
    if(typeof fillLines === "function") fillLines();
    if(typeof paintBrands === "function") paintBrands();
    [...document.querySelectorAll("#tabs button")].forEach(x => x.classList.toggle("on", x.dataset.v === "all"));
    recount(); render();
    const at = current.findIndex(x => x.n === n);
    if(at > -1) openCard(at);
  });
  openModal(); $("#x").onclick=close;
  wirePanel(d);
  cvWirePanel(d);
}

 
const TAGS=["chase","blister","Mijo exclusive","Kaido exclusive","error","signed","damaged box","loose"];
function copyRow(cp, i){
  const tags=(cp.x||"").split(",").map(s=>s.trim()).filter(Boolean);
  const opt=(v,l,sel)=>`<option value="${v}" ${sel?"selected":""}>${l}</option>`;
  return `<div class="copy" data-i="${i}">
    <div class="top">
      <span class="lbl">Copy ${i+1}</span>
      <select class="c_cond">
        ${["","SEALED","MINT","GOOD","FAIR"].map(c=>opt(c,c||"condition?",cp.c===c)).join("")}
      </select>
      <input class="c_paid" type="text" inputmode="decimal" autocomplete="off" data-money placeholder="paid in ${CUR}" title="in ${CUR}" value="${moneyPaidBox(cp)}">
      <input class="c_val" type="text" inputmode="decimal" autocomplete="off" data-money placeholder="worth in ${CUR}" title="in ${CUR}" value="${moneyWorthBox(cp)}">
      <button class="rm" title="Remove this copy">×</button>
    </div>
    <div class="datepaid"><label>Date paid <input class="c_date" type="date" min="2015-01-01" max="${new Date().toISOString().slice(0,10)}" value="${esc(cp.pdt||"")}"></label><span>optional, and it helps collector values</span></div>
    <div class="tags">${TAGS.map(x=>
      `<span class="tag ${tags.includes(x)?"on":""}" data-x="${x}">${x}</span>`).join("")}</div>
  </div>`;
}

function collectionPanel(d){
  const cps=copiesOf(d);
  return `<div class="cpanel" id="cpanel">
    <h3>Your copies</h3>
    ${d.k?setNote(d):""}
    <div class="seg" id="segstatus">
      <button data-o="1" class="${d.o===1?"on":""}">✓ I have it</button>
      <button data-o="2" class="${d.o===2?"on":""}">On the way</button>
      <button data-o="0" class="${!d.o?"on":""}">Not mine</button>
    </div>
    <div id="wantbox" style="${d.o?"display:none":""}">
      <p class="sub" style="font-size:12px;color:var(--tx3);margin:10px 0 7px;line-height:1.5">
        Not yours yet. Set a ceiling and any shop at or under it is flagged on the card.</p>
      <div class="seg want" id="segwant">
        <button data-w="0" class="${!d.w?"on":""}">Not chasing</button>
        <button data-w="1" class="${d.w===1?"on":""}">Want</button>
        <button data-w="2" class="${d.w===2?"on":""}">Priority</button>
        <button data-w="3" class="${d.w===3?"on":""}">Grail</button>
      </div>
      <div class="fields" style="margin-top:10px">
        <div><label>Most you would pay</label>
          <input id="p_max" type="text" inputmode="decimal" autocomplete="off" data-money value="${d.mx!=null?(d.mx*rateFor(CUR)).toFixed(2):""}" placeholder="leave blank for market value"><span class="sub" style="font-size:11px;color:var(--tx3)">in ${CUR}</span></div>
      </div>
    </div>
    <div id="detail" style="${d.o?"":"display:none"}">
      <p class="sub" style="font-size:12px;color:var(--tx3);margin:0 0 9px;line-height:1.5">
        One row per physical car. Two of the same model with one a chase is two rows,
        each with its own condition, price and markings. Leave paid or worth blank to
        use the model's own figures. You can add what you paid while it is still on the way.</p>
      <div class="copies" id="copies">${cps.map(copyRow).join("")}</div>
      <button class="addcopy" id="addcopy">+ Add another copy</button>
      <div class="fields" style="margin-top:12px">
        <div><label>Bought from</label><input id="p_src" value="${esc(d.src)}" placeholder="Gadsby's, eBay…"></div>
        <div style="grid-column:1/-1"><label>Note</label><input id="p_note" value="${esc(d.note)}" placeholder="anything you want to remember"></div>
      </div>
    </div>
    <div class="saverow">
      <button class="btn pri" id="p_save">Save</button>
      <span class="saved" id="p_ok">Saved</span>
      <span class="sub" id="p_sum" style="font-size:12px;color:var(--tx3);margin-left:auto"></span>
    </div>
  </div>`;
}

function setNote(d){
  const parts=(d.parts||[]).map(n=>byNum.get(n)).filter(Boolean);
  if(!parts.length) return `<p class="sub" style="margin:-4px 0 10px;font-size:12.5px;color:var(--gold);line-height:1.5">
    This is a set. It stays marked as yours but counts as nothing on its own; the cars inside it each count as one.
    I do not have a contents list for this one, so add the numbers from the box yourself with <b>+ Add</b>.</p>`;
  const have=parts.filter(p=>p.o===1).length, coming=parts.filter(p=>p.o===2).length;
  const got = have===parts.length ? `You have all ${parts.length}.`
            : have||coming ? `You have ${have}${coming?`, with ${coming} on the way`:""}.`
            : "You have none of them yet.";
  return `<div style="margin:-4px 0 12px">
    <p class="sub" style="font-size:12.5px;color:var(--gold);line-height:1.5;margin:0 0 8px">
      This is a set, so it counts as nothing on its own. The ${parts.length} cars inside it each count as one.
      ${got} Whatever you pick here is applied to all ${parts.length}.</p>
    <div class="tagrow" style="margin:0">${parts.map(p=>
      `<span class="tag ${p.o===1?"on":""}" style="cursor:default;${p.o===2?"border-color:var(--order);color:var(--order)":""}"
        title="${(p.t||"name not recorded").replace(/"/g,"&quot;")}${p.o===2?" - on the way":p.o?"":" - not yours"}">${p.n}</span>`).join("")}</div>
  </div>`;
}

function wirePanel(d){
  const g=id=>document.getElementById(id);
  let o=d.o||0;
  let cps=copiesOf(d).map(c=>keepCopy(c));
  if((o===1||o===2) && !cps.length) cps=[{c:"",x:"",pd:undefined,v:undefined}];

  let w=d.w||0;
  let mxEdited=false;
  if(g("p_max")) g("p_max").addEventListener("input", ()=>{ mxEdited=true; });
  const paint=()=>{
    [...g("segstatus").children].forEach(b=>{
      const on = +b.dataset.o===o;
      b.classList.toggle("on", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");   
    });
    g("detail").style.display = o ? "" : "none";
    const wb=g("wantbox"); if(wb) wb.style.display = o ? "none" : "";
    const sw=g("segwant"); if(sw) [...sw.children].forEach(b=>{
      const on = +b.dataset.w===w;
      b.classList.toggle("on", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });
    g("copies").innerHTML = cps.map(copyRow).join("");
    const t={n:cps.length};
    g("p_sum").textContent = o===1
      ? `${cps.length} ${cps.length===1?"copy":"copies"}`
      : o===2 ? `${cps.length} ${cps.length===1?"copy":"copies"}, on the way` : "";
  };
  if(g("segwant")) g("segwant").onclick=e=>{
    const b=e.target.closest("button"); if(!b) return; w=+b.dataset.w; paint();
  };
  g("segstatus").onclick=e=>{
    const b=e.target.closest("button[data-o]"); if(!b) return;
    o=+b.dataset.o;
    if((o===1||o===2) && !cps.length) cps=[{c:"",x:"",pd:undefined,v:undefined}];
    paint();
  };
  g("addcopy").onclick=()=>{
    const last=cps[cps.length-1];
    cps.push({c:last?last.c:"", x:"", pd:undefined, v:undefined});   
    paint();
  };
  g("copies").addEventListener("click", e=>{
    const row=e.target.closest(".copy"); if(!row) return;
    const i=+row.dataset.i;
    if(e.target.classList.contains("rm")){
      cps.splice(i,1); if(!cps.length) o=0; paint(); return;
    }
    const tag=e.target.closest(".tag");
    if(tag){
      const set=new Set((cps[i].x||"").split(",").map(s=>s.trim()).filter(Boolean));
      const x=tag.dataset.x;
      set.has(x) ? set.delete(x) : set.add(x);
      cps[i].x=[...set].join(", ");
      tag.classList.toggle("on", set.has(x));
    }
  });
  g("copies").addEventListener("change", e=>{
    const row=e.target.closest(".copy"); if(!row) return;
    const i=+row.dataset.i;
    if(e.target.matches("[data-money]") && moneyRefused(e.target)) return;
    if(e.target.classList.contains("c_cond")) cps[i].c=e.target.value;
    if(e.target.classList.contains("c_paid")) setPaidTyped(cps[i], e.target.value);
    if(e.target.classList.contains("c_val"))  setWorthTyped(cps[i], e.target.value);
    if(e.target.classList.contains("c_date")) cps[i].pdt=e.target.value||undefined;   
  });

  g("p_save").onclick=()=>{
    if(!moneyAllClear(document.getElementById("cpanel") || document)) return;
    const clean=cps.map(c=>{
      const r=keepCopy(c);
      r.c=c.c||"";
      r.x=c.x||"";
      if(c.pdt) r.pdt=c.pdt; else delete r.pdt;
      return r;
    });
    const first=clean[0]||{};
    

    patch(d.n, {
      o, cp: o?clean:[],
      q: o?clean.length:0,
      c: first.c||"",                       
      x: [...new Set(clean.flatMap(c=>(c.x||"").split(",").map(s=>s.trim()).filter(Boolean)))].join(", ")||undefined,
      src: g("p_src").value.trim()||undefined,
      note: g("p_note").value.trim()||undefined,
      w: o?0:w,                                   
      mx: (o||!g("p_max")||g("p_max").value.trim()==="")?undefined
           : (!mxEdited && d.mx!=null ? d.mx : moneyFromBox(g("p_max").value))   
    });
    if(d.k && (d.parts||[]).length){
      for(const pn of d.parts){
        const p=byNum.get(pn); if(!p) continue;
        

        if(o===0){ if(p.o) patch(pn,{o:0}); }
        else if(o===2){ if(!p.o) patch(pn,{o:2, q:1, cp:[{c:"",x:""}]}); }
        else if(p.o!==1) patch(pn,{o:1, q:Math.max(1,qtyOf(p)||1),
                 cp:copiesOf(p).length?copiesOf(p):[{c:first.c||"",x:""}]});
      }
    }
    g("p_ok").classList.add("on");
    setTimeout(()=>g("p_ok").classList.remove("on"),1400);
    recount(); render();
    if(typeof variantRepaint==="function") variantRepaint();
    if(typeof paintBrands==="function") paintBrands();
     
    if(typeof toast==="function"){
      const nq=o?clean.length:0;
      toast(o===1 ? "Saved: "+d.n+" is in your garage"+(nq>1?" ("+nq+" copies)":"")
          : o===2 ? "Saved: "+d.n+" is on the way"+(nq>1?" ("+nq+" copies)":"")
          : w     ? "Saved: "+d.n+" is on your want list"
          :         "Saved: "+d.n+" is not in your collection", "good");
    }
  };
  paint();
}



let _lastFocus=null;
function openModal(){
  _lastFocus = document.activeElement;
  const m=$("#modal");
  $("#mask").classList.add("on");
  $("#mask").setAttribute("aria-hidden","false");
  dialogOpen(m, close, _lastFocus);
}
function close(){
  $("#mask").classList.remove("on");
  $("#mask").setAttribute("aria-hidden","true");
  OPEN_AT = -1;
  

  if(!dialogClose($("#modal")) && _lastFocus && document.contains(_lastFocus)){
    try{ _lastFocus.focus({preventScroll:true}); }catch(e){}
  }
  _lastFocus=null;
}
const closeModal=close;
$("#mask").onclick=e=>{ if(e.target.id==="mask") close(); };


$("#grid").onclick=e=>{
  const act=e.target.closest("[data-act]");
  const c=e.target.closest(".c"); if(!c) return;
  if(act){
    e.stopPropagation();
    const d=byNum.get(c.dataset.n); if(!d) return;
    if(act.dataset.act==="own"){
      const now=d.o===1?0:1;
      patch(d.n,{o:now, q:now?Math.max(1,qtyOf(d)):qtyOf(d)});
      toast(now?"Added to your garage: "+d.n:"Taken out of your garage: "+d.n, now?"good":"");
    }else{
      const now=d.w?0:1;
      patch(d.n,{w:now});
      toast(now?"On your want list: "+d.n:"Off your want list: "+d.n, now?"good":"");
    }
    act.classList.add("pulse");
    recount(); render(); if(typeof paintBrands==="function") paintBrands();
    return;
  }
  openCard(+c.dataset.i);
};
 
$("#grid").onkeydown=e=>{
  if(e.key!=="Enter"&&e.key!==" ") return;
  const c=e.target.closest(".c"); if(!c||e.target.closest("[data-act]")) return;
  e.preventDefault(); openCard(+c.dataset.i);
};

$("#value").onclick=e=>{
  const tr=e.target.closest(".panelwide tbody tr"); if(!tr) return;
  

  marque=tr.dataset.m; fillMarques(); $("#marque").value=marque;
  view="own"; [...$("#tabs").children].forEach(x=>x.classList.toggle("on",x.dataset.v==="own"));
  render(); window.scrollTo({top:0,behavior:"smooth"});
};
$("#tabs").onclick=e=>{ const b=e.target.closest("button"); if(!b)return;
  [...$("#tabs").children].forEach(x=>x.classList.toggle("on",x===b)); view=b.dataset.v;
  render(); if(typeof paintNav==="function"){ paintNav(); paintHero(); }
  

  if(typeof scrollTo==="function") scrollTo({top:0,behavior:"instant" in window?"auto":"auto"});
};


let _qDraw=0;
$("#q").oninput=e=>{ q=e.target.value.trim(); document.getElementById("qclear").classList.toggle("on",!!q);
  if(q && (view==="stats"||view==="value")){ setView("all"); return; }
  // Draw once the typing pauses, not on every letter: on a slow phone each draw holds the keyboard up.
  clearTimeout(_qDraw); _qDraw=setTimeout(()=>{ render(); paintFilters(); }, 250); };
document.getElementById("qclear").onclick=()=>{ clearTimeout(_qDraw); q=""; $("#q").value=""; document.getElementById("qclear").classList.remove("on"); $("#q").focus(); render(); };
$("#marque").onchange=e=>{ marque=e.target.value; render(); };
$("#sort").onchange=e=>{ sort=e.target.value; render(); };
$("#relonly").onclick=e=>{ relOnly=!relOnly; e.currentTarget.classList.toggle("on",relOnly); render(); };
$("#chaseonly").onclick=e=>{ chaseOnly=!chaseOnly; e.currentTarget.classList.toggle("on",chaseOnly); render(); };
$("#canctoggle").onclick=e=>{ showCanc=!showCanc; e.currentTarget.classList.toggle("on",!showCanc); recount(); render(); };


$("#chaseexists").onclick=e=>{ chaseMade=!chaseMade; e.currentTarget.classList.toggle("on",chaseMade); render(); };
$("#chasehunt").onclick=e=>{ chaseHunt=!chaseHunt; e.currentTarget.classList.toggle("on",chaseHunt); render(); };
$("#collabonly").onclick=e=>{ collabOnly=!collabOnly; e.currentTarget.classList.toggle("on",collabOnly); render(); };
(function(){ const sc=document.getElementById("scalerow");
  if(sc) sc.onclick=e=>{
    const more=e.target.closest("button[data-scalemore]");
    if(more){ scaleShowAll=!scaleShowAll; fillScales(); return; }
    const b=e.target.closest("button[data-scale]"); if(!b) return;
    const k=b.dataset.scale;
    scalePick.has(k) ? scalePick.delete(k) : scalePick.add(k);
    

    fillSegments(); fillAttrs(); fillScales(); recount(); render(); paintFilters();
  }; })();
$("#nopreowned").onclick=e=>{ noPreowned=!noPreowned; e.currentTarget.classList.toggle("on",noPreowned); render(); };
$("#noboxes").onclick=e=>{ noBoxes=!noBoxes; e.currentTarget.classList.toggle("on",noBoxes); render(); };


(function mirrorChipState(){
  const ids = ["editmode","relonly","chaseonly","chaseexists","chasehunt",
               "collabonly","canctoggle","nopreowned","noboxes"];
  const els = ids.map(i=>document.getElementById(i)).filter(Boolean);
  const sync = el => { try{ el.setAttribute("aria-pressed", el.classList.contains("on") ? "true" : "false"); }catch(e){} };
  els.forEach(sync);
  if(typeof MutationObserver !== "function") return;
  const mo = new MutationObserver(ms => { for(const m of ms) sync(m.target); });
  els.forEach(el => mo.observe(el, {attributes:true, attributeFilter:["class"]}));
})();



const SKINS=[
  {id:"",         name:"Garage",   sw:["#ff3b30","#1fd98a","#08080a"], note:"black and red, no orange in it"},
  {id:"amethyst", name:"Amethyst", sw:["#b14dff","#9bf03a","#08060f"], note:"purple and acid green"},
  {id:"nocturne", name:"Nocturne", sw:["#ffc61a","#2fd98a","#060708"], note:"charcoal and gold"},
  {id:"cobalt",   name:"Cobalt",   sw:["#1f7dff","#ffc800","#03081a"], note:"deep blue, gold and coral"},
  {id:"graphite", name:"Graphite", sw:["#e4e9ee","#2fcf94","#08090b"], note:"no colour drama"},
  {id:"signal",   name:"Signal",   sw:["#2e9bd6","#f0a500","#06080c"], note:"colour blind safe, the Okabe-Ito palette"}
];
const root=document.documentElement;
function applySkin(id){
  if(id) root.dataset.skin=id; else root.removeAttribute("data-skin");
  savePref("mgt-skin", id);
  if(typeof badgeAct==="function") badgeAct("skins", id||"garage");
  paintSkinUI();
}
function applyMode(m){
  root.dataset.theme=m;
  savePref("mgt-theme", m);
  

  if(typeof forgetBrandColours === "function") forgetBrandColours();
  paintSkinUI();
  if(typeof render === "function") render();
}
function paintSkinUI(){
  const cur=root.dataset.skin||"", s=SKINS.find(x=>x.id===cur)||SKINS[0];
  $("#skinname").textContent=s.name;
  $("#skindot").style.background=getComputedStyle(root).getPropertyValue("--acc").trim()||s.sw[0];
  [...document.querySelectorAll("#skinlist .skinopt")].forEach(b=>{
    const on=(b.dataset.skin||"")===cur;
    b.classList.toggle("on",on);
    b.querySelector(".tick").textContent=on?"✓":"";
  });
  const mode=root.dataset.theme||"dark";
  $("#tk-dark").textContent  = mode==="dark" ?"✓":"";
  $("#tk-light").textContent = mode==="light"?"✓":"";
  [...document.querySelectorAll('.skinmenu [data-mode]')].forEach(b=>
    b.classList.toggle("on", b.dataset.mode===mode));
}
$("#skinlist").innerHTML=SKINS.map(s=>`
  <button class="skinopt" data-skin="${s.id}" role="menuitem" title="${s.name}: ${s.note}" aria-label="${s.name}, ${s.note}">
    <span class="sw">${s.sw.map(c=>`<i style="background:${c}"></i>`).join("")}</span>
    <span class="swname">${s.name}</span>
    <span class="tick"></span>
  </button>`).join("");
$("#skinlist").onclick=e=>{ const b=e.target.closest("[data-skin]"); if(b) applySkin(b.dataset.skin); };
document.querySelectorAll('.skinmenu [data-mode]').forEach(b=>b.onclick=()=>applyMode(b.dataset.mode));
$("#skinbtn").onclick=e=>{ e.stopPropagation();
  const m=$("#skinmenu"); const on=m.classList.toggle("on");
  $("#skinbtn").setAttribute("aria-expanded",on?"true":"false"); };
document.addEventListener("click",e=>{
  if(!e.target.closest(".skinwrap")){ $("#skinmenu").classList.remove("on");
    $("#skinbtn").setAttribute("aria-expanded","false"); } });
addEventListener("keydown",e=>{ if(e.key==="Escape") $("#skinmenu").classList.remove("on"); });


function applyStoredAppearance(repaint){
  let sk = null, th = null;
  try{ sk = localStorage.getItem("mgt-skin"); th = localStorage.getItem("mgt-theme"); }catch(_){}
  

  if(sk) root.dataset.skin = sk; else delete root.dataset.skin;
  root.dataset.theme = (th === "light" || th === "dark") ? th : "dark";
  if(typeof forgetBrandColours === "function") forgetBrandColours();
  if(typeof paintSkinUI === "function") paintSkinUI();
  if(repaint && typeof render === "function") render();
}
applyStoredAppearance(false);
 
function paintCur(){
  const sel=document.getElementById("curpick"); if(!sel) return;
  const list=Object.keys(RATES.rates||{GBP:1}).filter(c=>CUR_INFO[c]);
  sel.innerHTML=list.map(c=>`<option value="${c}"${c===CUR?" selected":""}>${c} ${CUR_INFO[c][1]}</option>`).join("");
  const note=document.getElementById("curnote");
  if(note) note.textContent = CUR===RATES.base
    ? `Recorded in ${RATES.base}, the real figures.`
    : `Converted from ${RATES.base}, rate on ${RATES.fetched}.`;
}
const _cp=document.getElementById("curpick");
if(_cp) _cp.onchange=e=>{
  CUR=e.target.value;
  savePref("mgt-cur", CUR);
  paintCur(); recount(); render();
  if(view==="stats"&&typeof drawStats==="function") drawStats();
  if(view==="value"&&typeof drawValue==="function") drawValue();
};
paintCur();
/* Keep the baked-in rates current from the same source they were taken from.
   A failed read leaves the figures already in the page. */
(function refreshRates(){
  if(typeof fetch !== "function") return;
  fetch("https://open.er-api.com/v6/latest/GBP").then(function(r){ return r.json(); }).then(function(j){
    if(!j || j.result !== "success" || !j.rates || typeof j.rates !== "object") return;
    const keep = Object.keys(RATES.rates || {GBP:1});
    const next = {GBP:1};
    for(const c of keep){
      if(c === "GBP") continue;
      next[c] = (typeof j.rates[c] === "number" && j.rates[c] > 0) ? j.rates[c] : RATES.rates[c];
    }
    RATES.rates = next;
    if(j.time_last_update_unix) RATES.fetched = new Date(j.time_last_update_unix * 1000).toISOString().slice(0,10);
    paintCur();
    const ae = document.activeElement;
    const busy = (ae && /^(INPUT|SELECT|TEXTAREA)$/.test(ae.tagName))
      || (document.getElementById("mask") && document.getElementById("mask").classList.contains("on"));
    if(busy) return;
    if(typeof recount === "function") recount();
    if(typeof render === "function") render();
    if(view==="stats" && typeof drawStats==="function") drawStats();
    if(view==="value" && typeof drawValue==="function") drawValue();
  }).catch(function(){});
})();



function paintMoneyPrivacy(){
  const on = moneyHidden;
  document.documentElement.dataset.money = on ? "hidden" : "shown";
  const eye = document.getElementById("moneyeye");
  if(eye){
    eye.setAttribute("aria-pressed", on ? "true" : "false");
    

    const say = on ? "Show financial values" : "Hide financial values";
    eye.setAttribute("aria-label", say); eye.title = say;
  }
  const opt = document.getElementById("privopt");
  if(opt) opt.setAttribute("aria-checked", on ? "true" : "false");
  const say = document.getElementById("privsay");
  if(say) say.textContent = on ? "hidden" : "shown";
  const tk = document.getElementById("tk-priv");
  if(tk) tk.textContent = on ? "\u2713" : "";
}
function repaintMoney(){
  paintMoneyPrivacy();
  if(typeof paintDrawerCard === "function") paintDrawerCard(true);
  recount(); render();
  if(view === "stats" && typeof drawStats === "function") drawStats();
  if(view === "value" && typeof drawValue === "function") drawValue();
  

  const m = document.getElementById("mask");
  if(m && m.classList.contains("on") && typeof OPEN_AT !== "undefined" && OPEN_AT > -1
     && typeof openCard === "function"){ try{ openCard(OPEN_AT); }catch(e){} }
}


function setMoneyPrivate(on, persist){
  on = !!on;
  if(persist !== false) savePref(MONEY_KEY, on ? "1" : "0");
  if(on === moneyHidden){ paintMoneyPrivacy(); return; }
  moneyHidden = on;
  repaintMoney();
}
(function(){
  const eye = document.getElementById("moneyeye");
  if(eye) eye.onclick = e => { e.stopPropagation(); setMoneyPrivate(!moneyHidden); };
  const opt = document.getElementById("privopt");
  if(opt) opt.onclick = e => { e.stopPropagation(); setMoneyPrivate(!moneyHidden); };
  

  document.addEventListener("click", e => {
    if(e.target && e.target.id === "valshow") setMoneyPrivate(false);
  });
})();
paintMoneyPrivacy();

paintSkinUI();
addEventListener("keydown",e=>{ if(e.key==="Escape"){
    

    const top = dialogTop();
    if(top){ top.onClose ? top.onClose() : dialogClose(top.panel); return; }
    if(drawerOpen){ closeDrawer(); return; }
    close(); }
  if(e.key==="/"&&document.activeElement!==$("#q")){ e.preventDefault(); $("#q").focus(); } });

 
let imgFails=0, warned=false;
document.addEventListener("error", e=>{
  const im=e.target;
  if(!im || im.tagName!=="IMG" || im.dataset.failed) return;
  if(typeof galDrop === "function" && galDrop(im)) return;
  const wasLocal = im.src.indexOf("garage_images/")>-1;
  if(wasLocal){
    
    
    
    const step=(+im.dataset.ext||0)+1;
    if(step<IMG_EXT.length){
      im.dataset.ext=step;
      im.src=im.src.replace(/\.[^.\/]+$/,"."+IMG_EXT[step]);
      return;
    }
    if(im.dataset.remote){ const r=im.dataset.remote; im.removeAttribute("data-remote"); im.src=r; return; }
  }
  im.dataset.failed="1";
  
  
  if(!wasLocal || im.dataset.remote) imgFails++;
  const ph=im.parentNode;
  if(ph && ph.classList.contains("ph")) ph.innerHTML='<div class="noimg">photo unavailable</div>';
  

  else if(ph && ph.classList.contains("big")){
    ph.classList.add("noshot");
    ph.innerHTML='<div class="noimg">photo unavailable: it is hosted by the shop and needs an internet connection</div>';
  }
  if(imgFails>=25 && !warned){
    warned=true;
    document.getElementById("imgwarn").style.display="block";
  }
}, true);



const STORE_KEY = "minigt-garage-v1";


const EDIT_FIELDS = ["o","q","c","pd","pa","pc","v","va","vc","x","xn","cp","bcs","w","mx","src","note","t","br","m","b","user","bs","cb"];

/* WHAT A STORED ROW HOLDS THAT THIS PAGE DOES NOT EDIT (order details, a date, a field a newer app wrote).
   A save sends the whole row, so these are kept here and go back with it. A field in EDIT_FIELDS is never
   kept: when a member clears it, it goes. On a catalogue car the car's own facts are not the member's. */
const KEPT = new Map(), CAR_FACTS = ["s","sh","e","i","k","xc"];
function keepRest(n, body){
  const x = {};
  for(const k of Object.keys(body || {}))
    if(k !== "n" && !EDIT_FIELDS.includes(k) && (body.user || !CAR_FACTS.includes(k))) x[k] = body[k];
  if(Object.keys(x).length) KEPT.set(n, Object.assign(KEPT.get(n) || {}, x));
}

let EDITS = {patches:{}, added:[], removed:[]};
let dirty = false, editMode = false;
let DB = null, syncState = "local";      
const writeQ = new Map();                

const byNum = new Map();
function reindex(){
  if(typeof touchedData === "function") touchedData();
  byNum.clear(); DATA.forEach(d=>byNum.set(d.n,d)); clearSearchCache();
  

  if(typeof forgetCollections === "function") forgetCollections();
  if(typeof forget164 === "function") forget164();
  

  if(typeof applyDetail === "function") applyDetail(DATA);
  

  if(typeof forgetPhotoIndex === "function") forgetPhotoIndex();
}
reindex();


let _BASE = null;
function baseRows(){
  if(!_BASE) _BASE = (typeof CAT_SRC === "string") ? _foldRows(unpackCat(JSON.parse(CAT_SRC)))
                                                   : JSON.parse(JSON.stringify(DATA));
  return _BASE;
}



function num(v){ const n = typeof v === "number" ? v : parseFloat(v); return Number.isFinite(n) ? n : null; }
function normaliseEdits(raw){
  const out = {patches:{}, added:[], removed:[]};
  if(!raw || typeof raw !== "object" || Array.isArray(raw)) return out;
  const P = raw.patches;
  if(P && typeof P === "object" && !Array.isArray(P)){
    for(const [n, body] of Object.entries(P)){
      if(typeof n !== "string" || !n) continue;
      if(!body || typeof body !== "object" || Array.isArray(body)) continue;
      out.patches[n] = body;
    }
  }
  if(Array.isArray(raw.added))
    for(const row of raw.added)
      if(row && typeof row === "object" && !Array.isArray(row) && typeof row.n === "string" && row.n)
        out.added.push(row);
  if(Array.isArray(raw.removed))
    out.removed = raw.removed.filter(n => typeof n === "string" && n);
  return out;
}

 
function loadStore(){
  try{ const raw=localStorage.getItem(STORE_KEY); if(raw) return JSON.parse(raw); }catch(e){}
  return null;
}
function saveStore(){
  try{ localStorage.setItem(STORE_KEY, JSON.stringify(EDITS)); }catch(e){}
}



const FS_DB = "minigt-garage-fs", FS_KEY = "handle";
let FSH = null;                       
let fsState = "off";                  
let fsTimer = null, fsWriting = false, fsAgain = false;
const fsSupported = () => typeof window.showSaveFilePicker === "function";

function idb(){
  return new Promise((res, rej) => {
    const r = indexedDB.open(FS_DB, 1);
    r.onupgradeneeded = () => r.result.createObjectStore("h");
    r.onsuccess = () => res(r.result);
    r.onerror = () => rej(r.error);
  });
}
async function idbGet(){
  try{
    const db = await idb();
    return await new Promise((res) => {
      const rq = db.transaction("h").objectStore("h").get(FS_KEY);
      rq.onsuccess = () => res(rq.result || null);
      rq.onerror = () => res(null);
    });
  }catch(e){ return null; }
}
async function idbPut(v){
  try{
    const db = await idb();
    await new Promise((res) => {
      const rq = db.transaction("h", "readwrite").objectStore("h").put(v, FS_KEY);
      rq.onsuccess = rq.onerror = () => res();
    });
  }catch(e){}
}

function fsPayload(){
  const owned = DATA.filter(d => d.o === 1).length;
  return JSON.stringify({
    savedAt: new Date().toISOString(),
    note: "Written automatically by MYMINI164.",
    owned, edits: EDITS
  }, null, 1);
}



async function fsFlush(){
  if(!FSH || fsWriting) { if(FSH) fsAgain = true; return; }
  fsWriting = true;
  try{
    const w = await FSH.createWritable();
    await w.write(fsPayload());
    await w.close();
    setSync("file");
  }catch(e){
    setSync(e && e.name === "NotAllowedError" ? "fileask" : "error");
  }finally{
    fsWriting = false;
    if(fsAgain){ fsAgain = false; fsTimer = setTimeout(fsFlush, 150); }
  }
}
function fsQueue(){
  if(!FSH) return;
  clearTimeout(fsTimer);
  fsTimer = setTimeout(fsFlush, 400);
}

async function fsPick(){
  if(!fsSupported()){ alert("This browser cannot write files directly. Use Backup instead."); return; }
  try{
    const h = await window.showSaveFilePicker({
      suggestedName: "MYMINI164_collection.json",
      types: [{description: "MYMINI164 collection data", accept: {"application/json": [".json"]}}]
    });
    FSH = h; await idbPut(h);
    await fsFlush();
    const as = document.getElementById("autosave");
    if(as){ as.textContent = "Auto-save ✓"; as.title = "Every change is being written to your save file"; }
  }catch(e){
    

    if(e && e.name !== "AbortError")
      alert("This browser would not let the page choose a file (" + (e.name||"refused") +
            "). Your changes are still kept in this browser, and Backup still works.");
  }
}



function fsMerge(fileEdits){
  fileEdits = normaliseEdits(fileEdits);
  EDITS = normaliseEdits(EDITS);
  const out = {patches:{}, added:[], removed:[]};
  for(const [n,p] of Object.entries(EDITS.patches || {})) out.patches[n] = Object.assign({}, p);
  for(const [n,p] of Object.entries(fileEdits.patches || {}))
    out.patches[n] = Object.assign(out.patches[n] || {}, p);
  const seen = new Set();
  for(const r of [...(fileEdits.added||[]), ...(EDITS.added||[])]){
    if(!r || !r.n || seen.has(r.n)) continue;
    seen.add(r.n); out.added.push(r);
  }
  out.removed = [...new Set([...(fileEdits.removed||[]), ...(EDITS.removed||[])])];
  EDITS = out;
}

async function fsBoot(){
  if(DB) return;                       
  if(!fsSupported()){ fsState = "unsupported"; return; }
  const h = await idbGet();
  if(!h) return;
  let perm = "prompt";
  try{ perm = await h.queryPermission({mode:"readwrite"}); }catch(e){ perm = "prompt"; }
  if(perm !== "granted"){ FSH = h; fsState = "needs-permission"; setSync("fileask"); return; }
  FSH = h;
  try{
    const txt = await (await h.getFile()).text();
    if(txt.trim()){
      const j = JSON.parse(txt);
      fsMerge(j.edits);
      DATA.length = 0; baseRows().forEach(d => DATA.push(JSON.parse(JSON.stringify(d))));
      reindex(); applyEdits(); reapplyPrices(); saveStore(); markDirty(); recount(); render();
    }
    setSync("file");
  }catch(e){ setSync("fileask"); }
}

 
async function fsReconnect(){
  if(!FSH) return fsPick();
  try{
    const p = await FSH.requestPermission({mode:"readwrite"});
    if(p !== "granted") return;
    const txt = await (await FSH.getFile()).text();
    if(txt.trim()){
      const j = JSON.parse(txt);
      fsMerge(j.edits);
      DATA.length = 0; baseRows().forEach(d => DATA.push(JSON.parse(JSON.stringify(d))));
      reindex(); applyEdits(); reapplyPrices(); saveStore(); markDirty(); recount(); render();
    }
    setSync("file");
    fsFlush();
  }catch(e){ setSync("fileask"); }
}

 


function ensureRow(n, body){
  if(EDITS.removed.includes(n)) EDITS.removed = EDITS.removed.filter(x=>x!==n);
  let d = byNum.get(n);
  if(!d){
    d = Object.assign({n, b:(String(n).match(/(\d+)/)||[0,0])[1]|0, t:n, s:1, k:0, o:0,
                       c:"", m:"Other", i:"", v:0, e:1, pd:null, sh:[], q:0, user:1}, body||{});
    DATA.push(d); byNum.set(n, d);
  }
  return d;
}
/* WHICH CAR A WRITTEN NUMBER MEANS (29 Dec 2026), for the spreadsheet import and the emailed orders.
   A car this member already has stays the answer, on its own row, also when that row is hidden now.
   After that: a car on show, then the car a retired number leads to, then a version inside an entry.
   A hidden row nobody here holds is never the answer. null means that the member has to pick. */
function carForNumber(n){
  let k = String(n == null ? "" : n);
  for(let step = 0; step < 5; step++){
    const d = byNum.get(k);
    if(d && !heldBack(d)) return d;
    const to = typeof CAT_ALIAS === "object" && CAT_ALIAS && CAT_ALIAS[k];
    if(to && typeof to === "string"){ k = to; continue; }
    return d && d.vof ? d : null;
  }
  return null;
}
/* "1969" in a line is far more often a year than a catalogue number. A few makers do number that way
   (Siku 1941), so it counts only when the same line also names that car's maker. */
function onlyAYear(n, d, line){
  if(!/^(19|20)[0-9][0-9]$/.test(String(n).trim())) return false;
  const text = " " + plainWords(line) + " ";
  return !brandsOf(d).concat(d.br || []).map(plainWords).some(b => b && text.includes(" " + b + " "));
}
let BASE_BY = null, _appliedOnce = false;
function applyEdits(){
  

  const _first = !_appliedOnce;
  _appliedOnce = true;
  if(_first && !EDITS.added.length && !EDITS.removed.length
     && !Object.keys(EDITS.patches).length){
    DATA.forEach(d=>{ if(d.q==null) d.q = d.o?1:0; });
    reindex();
    return;
  }
  if(!BASE_BY) BASE_BY = new Map(baseRows().map(b=>[b.n,b]));
  for(let i=DATA.length-1;i>=0;i--) if(!BASE_BY.has(DATA[i].n)) DATA.splice(i,1);
  for(const d of DATA){
    const b = BASE_BY.get(d.n); if(!b) continue;
    for(const k of EDIT_FIELDS){
      const v = b[k];
      if(v === undefined) delete d[k];
      else d[k] = (v && typeof v === "object") ? JSON.parse(JSON.stringify(v)) : v;
    }
  }
  reindex();
  

  for(const row of EDITS.added) if(row && row.n) keepRest(row.n, row);
  for(const [n,p] of Object.entries(EDITS.patches)) keepRest(n, p);
  for(const [n,x] of KEPT){ const d=byNum.get(n); if(d) Object.assign(d,x); }
  for(const row of EDITS.added){ if(row && row.n) ensureRow(row.n, row); }
  for(const [n,p] of Object.entries(EDITS.patches)){ const d=byNum.get(n)||(typeof variantRowFor==="function"?variantRowFor(n):null); if(d) Object.assign(d,p); }
  for(const n of EDITS.removed){
    const i=DATA.findIndex(d=>d.n===n && d.user);
    if(i>-1){ byNum.delete(n); DATA.splice(i,1); }
  }
  DATA.forEach(d=>{ if(d.q==null) d.q = d.o?1:0; });
  reindex();
}

 
function bodyOf(d){
  const b=Object.assign({}, KEPT.get(d.n));
  for(const k of EDIT_FIELDS) if(d[k]!==undefined && d[k]!==null && d[k]!=="") b[k]=d[k];
  if(d.o===0) b.o=0;
  return b;
}


const unsaved = new Set(), saving = new Set();      // could not be sent; on its way now
const unsavedCount = () => new Set([...unsaved, ...saving]).size;
let _unsaidT = null;
function sayUnsaved(){
  clearTimeout(_unsaidT);
  

  _unsaidT = setTimeout(() => {
    const n = unsaved.size;
    if(!n) return;
    

    toast(n === 1
      ? "One change has not been saved. It is still on screen and will be sent again when the connection is back."
      : n + " changes have not been saved. They are still on screen and will be sent again when the connection is back.",
      "bad", 0);
  }, 900);
}
function retryUnsaved(){
  if(!unsaved.size) return;
  for(const n of [...unsaved]) queueWrite(n);
}
addEventListener("online", retryUnsaved);

async function writeOnce(n){
  const d = byNum.get(n);
  if(!d) await DB.doc("cars/" + n).delete();
  else   await DB.doc("cars/" + n).set(bodyOf(d));
}


function paywallOn(){ return typeof PAYWALL_UI !== "undefined" && PAYWALL_UI === true; }
function isCapReached(e){
  const m = String((e && e.message) || "");
  return /collection_cap_reached/.test(m) || (/\[23514\]/.test(m) && /cap/i.test(m));
}
const capPending = new Map();          
let _capT = null;


function capRevert(n, truth){
  const d = byNum.get(n); if(!d) return;
  if(d.user && !truth){
    

    const i = DATA.findIndex(r => r.n === n); if(i > -1) DATA.splice(i, 1);
    byNum.delete(n);
    EDITS.added = EDITS.added.filter(r => r.n !== n);
  }else{
    if(!d.user){
      if(!BASE_BY) BASE_BY = new Map(baseRows().map(b => [b.n, b]));
      const b = BASE_BY.get(n);
      for(const k of EDIT_FIELDS){
        const v = b ? b[k] : undefined;
        if(v === undefined) delete d[k];
        else d[k] = (v && typeof v === "object") ? JSON.parse(JSON.stringify(v)) : v;
      }
    }
    if(truth) Object.assign(d, truth);
    if(d.q == null) d.q = d.o ? 1 : 0;
  }
  delete EDITS.patches[n];
  if(typeof touchedData === "function") touchedData();
  reindex();
}
async function capHandle(n){
  unsaved.delete(n);
  const d0 = byNum.get(n);
  const title = d0 ? (d0.t || n) : n;
  let truth = null, known = false;
  try{ truth = await DB.peek(n); known = true; }catch(e){}
  if(known) capRevert(n, truth);
  capPending.set(n, { title, known });
  markDirty(); recount(); render();
  if(typeof paintBrands === "function") paintBrands();
  setSync(unsaved.size ? "error" : "synced");
  if(!unsaved.size){ clearTimeout(_unsaidT); untoast(); }
   
  clearTimeout(_capT); _capT = setTimeout(showLimitSheet, 250);
}
let _plansCache = null;
async function pwPrices(){
  if(_plansCache) return _plansCache;
  const out = { monthly: "£1.99", yearly: "£14.99" };
  try{
    const rows = await AUTH.restJSON("/paywall_plans?select=code,amount_minor,currency&active=eq.true");
    for(const r of rows || []){
      if((r.code === "monthly" || r.code === "yearly") && Number.isFinite(+r.amount_minor) && (r.currency || "gbp").toLowerCase() === "gbp")
        out[r.code] = "£" + (r.amount_minor / 100).toFixed(2);
    }
  }catch(e){}
  return (_plansCache = out);
}
function pwSay(t, kind){
  const m = document.getElementById("capmsg"); if(!m) return;
  m.textContent = t || ""; m.className = "gatemsg" + (t ? " on " + (kind || "bad") : "");
}
async function pwSubscribe(plan){
  pwSay("One moment…", "good");
  const r = (typeof AUTH === "object" && AUTH && AUTH.checkout) ? await AUTH.checkout(plan) : { error: "Subscriptions are not open yet." };
  if(r.url){ location.href = r.url; return; }
  pwSay(r.error);
}
function hideLimitSheet(){
  const box = document.getElementById("capmask"); if(!box || box.hidden) return;
  box.hidden = true;
  if(typeof dialogClose === "function") dialogClose(document.getElementById("capsheet"));
}
async function showLimitSheet(){
  const list = [...capPending.entries()]; capPending.clear();
  if(!list.length) return;
  const prices = await pwPrices();
  let box = document.getElementById("capmask");
  if(!box){
    box = document.createElement("div");
    box.className = "sheetmask"; box.id = "capmask"; box.hidden = true;
    box.innerHTML = `<div class="sheet" id="capsheet" role="dialog" aria-modal="true" aria-labelledby="capttl" tabindex="-1">
      <div class="sheethead"><b id="capttl">You have reached the free plan limit</b><button class="iconbtn" id="capx">Close</button></div>
      <div class="sheetbody">
        <p id="capwhat" style="margin:0 0 8px"></p>
        <p class="hint" id="capplan" style="margin:0 0 12px"></p>
        <p class="hint" id="capcode" style="margin:0 0 12px" hidden></p>
        <button type="button" class="gobtn" id="capmonthly" style="width:100%;min-height:42px"></button>
        <button type="button" class="iconbtn" id="capyearly" style="width:100%;min-height:42px;margin-top:8px"></button>
        <button type="button" class="iconbtn" id="capwish" style="width:100%;min-height:42px;margin-top:8px"></button>
        <div class="gatemsg" id="capmsg" role="status" aria-live="polite"></div>
      </div></div>`;
    document.body.appendChild(box);
    box.querySelector("#capx").onclick = hideLimitSheet;
    box.addEventListener("click", ev => { if(ev.target === box) hideLimitSheet(); });
    box.querySelector("#capmonthly").onclick = () => pwSubscribe("monthly");
    box.querySelector("#capyearly").onclick = () => pwSubscribe("yearly");
  }
  const q = s => box.querySelector(s);
  const names = list.map(([, v]) => v.title);
  const shown = names.slice(0, 4).map(esc).join(", ") + (names.length > 4 ? " and " + (names.length - 4) + " more" : "");
  q("#capwhat").innerHTML = names.length === 1
    ? "<b>" + shown + "</b> was not added to your garage."
    : "<b>" + names.length + " cars</b> were not added to your garage: " + shown + ".";
  const unknown = list.some(([, v]) => !v.known);
  q("#capplan").textContent = "The free plan holds up to 25 cars that you own or have on the way. Your want list is free and does not count. Subscribe for no limit."
    + (unknown ? " Reload the page to see your garage exactly as it is saved." : "");
  q("#capmonthly").textContent = "Subscribe monthly, " + prices.monthly;
  q("#capyearly").textContent = "Subscribe yearly, " + prices.yearly;
  const wishable = list.filter(([n]) => { const d = byNum.get(n); return d && d.o !== 1 && d.o !== 2; }).map(([n]) => n);
  const wb = q("#capwish"); wb.hidden = !wishable.length;
  wb.textContent = wishable.length === 1 ? "Put it on my want list instead" : "Put them on my want list instead";
  wb.onclick = () => {
    for(const n of wishable) patch(n, { w: 1, o: 0 });
    recount(); render(); if(typeof paintBrands === "function") paintBrands();
    toast(wishable.length === 1 ? "On your want list: " + wishable[0] : wishable.length + " cars are on your want list", "good");
    hideLimitSheet();
  };
  

  const cb = q("#capcode"); cb.hidden = true; cb.textContent = "";
  if(typeof REFERRAL_UI !== "undefined" && REFERRAL_UI === true) try{
    let code = "";
    try{ code = localStorage.getItem("m164_ref_code") || ""; }catch(e){}
    const rs = await AUTH.restJSON("/rpc/my_referral_summary", { method: "POST", body: "{}" });
    if(rs && rs.enabled){
      const c = rs.used_code ? rs.used_code.code : code;
      if(c){ cb.hidden = false; cb.textContent = "Shop code " + c + ": 10% off your first 6 months on the monthly plan, or 1 month free on the yearly plan."; }
    }
  }catch(e){}
  pwSay("");
  box.hidden = false;
  if(typeof dialogOpen === "function") dialogOpen(q("#capsheet"), hideLimitSheet);
}
function queueWrite(n){
  if(!DB) return;
  saving.add(n);
  const prev = writeQ.get(n) || Promise.resolve();
  const next = prev.then(async ()=>{
    let last = null;
    for(let attempt = 0; attempt < 3; attempt++){
      if(attempt) await new Promise(r => setTimeout(r, 400 * attempt));
      try{
        await writeOnce(n);
        unsaved.delete(n);
        

        setSync(unsaved.size ? "error" : "synced");
        if(unsaved.size) retryUnsaved();
        else { clearTimeout(_unsaidT); untoast(); }
        return;
      }catch(e){
        last = e;
        

        if(paywallOn() && isCapReached(e)){ try{ await capHandle(n); }catch(_e){} return; }
        

        if(e && (e.code === "invalid_argument" || /row-level security|not allowed|forbidden/i.test(e.message || "")))
          break;
      }
    }
    if(last && last.code === "invalid_argument"){ setSync("readonly"); return; }
    unsaved.add(n);
    setSync("error");
    sayUnsaved();
  }).catch(()=>{}).then(() => { if(writeQ.get(n) === next) saving.delete(n); });
  writeQ.set(n, next);
  return next;
}

function patch(n, changes){
  

  if(typeof touchedData === "function") touchedData();
  clearSearchCache(byNum.get(n));
  const d = byNum.get(n); if(!d) return;
  const wasOwned = d.o === 1;
  Object.assign(d, changes);
  

  if(changes.o === 1 && !wasOwned){ try{ document.dispatchEvent(new CustomEvent("m164:owned", { detail: { n } })); }catch(e){} }
  if(d.user){
    const row = EDITS.added.find(r=>r.n===n);
    if(row) Object.assign(row, changes);
  }else{
    EDITS.patches[n] = Object.assign(EDITS.patches[n]||{}, changes);
  }
  if(DB) queueWrite(n); else { dirty = true; saveStore(); fsQueue(); }
  markDirty();
}

function markDirty(){
  const n = Object.keys(EDITS.patches).length + EDITS.added.length + EDITS.removed.length;
  const b = document.getElementById("dirtyn");
  if(b) b.textContent = n ? "("+n+")" : "";
  paintSync();
}

 
function setSync(s){ const _was = syncState, _first = !window.__M164_SYNC_SEEN; window.__M164_SYNC_SEEN = true; syncState = s; paintSync(); if(_first || (_was!==s && (_was==="connecting" || s==="connecting"))){ try{ recount(); }catch(e){} } }
function paintSync(){
  const el = document.getElementById("syncdot"); if(!el) return;
  const map = {
    local:     ["", "Changes are kept in this browser."],
    file:      ["●", "Saved. Every change is written straight to your save file."],
    fileask:   ["●", "Click to reconnect your save file. A page cannot reopen it on its own."],
    connecting:["…", "Connecting to your collection…"],
    synced:    ["●", "Saved. Your phone and your laptop see the same collection."],
    readonly:  ["◌", "You can look but not change this copy."],
    error:     ["!", "Could not save. Still on screen, not stored."]
  };
  let [dot, tip] = map[syncState] || map.local;
  

  if(syncState === "error" && typeof unsaved === "object" && unsaved && unsaved.size)
    tip = (unsaved.size === 1 ? "One change is" : unsaved.size + " changes are")
        + " still on screen but not stored. They will be sent again when the connection"
        + " is back.";
  el.textContent = dot; el.title = tip;
  el.style.color = (syncState==="synced"||syncState==="file") ? "var(--own)"
                 : syncState==="fileask" ? "var(--gold)"
                 : syncState==="error" ? "var(--danger,#ef4444)"
                 : "var(--tx3)";
  el.style.display = dot ? "" : "none";
  el.style.cursor = syncState==="fileask" ? "pointer" : "";
}

 


/* An owned car (o 1) whose copies list was saved empty still holds q copies, at least
   one: the list was never filled in, the car is on the shelf (Rodrigo, 17 Dec 2026). A car
   on the way or not owned keeps the old reading. */
function cpList(d){
  if(!Array.isArray(d.cp)) return null;
  const a=d.cp.filter(c => c && typeof c === "object");
  return (a.length===0 && num(d.o)===1) ? null : a;
}
function copiesOf(d){
  

  if(cpList(d)) return cpList(d);
  if(!d.o) return [];
  

  const COPY_CAP = 999;
  const qn=num(d.q);
  const n=Math.min(COPY_CAP, Math.max(1, (qn!=null && qn>0) ? Math.floor(qn) : 1)), out=[];
  for(let i=0;i<n;i++) out.push({c:d.c||"", x:(i===0?(d.x||""):"")});
  return out;
}


function qtyOf(d){
  if(!d.o) return 0;
  const L=cpList(d); if(L) return L.length;
  const qn=num(d.q);
  return Math.min(999, Math.max(1, (qn!=null&&qn>0)?Math.floor(qn):1));
}
function valOf(d){
  const rv=num(d.v)||0;
  if(!d.o) return 0;
  if(!cpList(d)) return rv*qtyOf(d);       
  let t=0;
  for(const c of cpList(d)){
    const cv=(c.v!=null)?num(c.v):null; t+=(cv!=null?cv:rv); }
  return t;
}


function paidOf(d){
  

  if(!d.o) return 0;
  const rowPd=num(d.pd);
  if(!cpList(d)) return rowPd||0;          
  let t=0, usedRow=false;
  for(const c of cpList(d)){
    const cp = c.pd!=null ? num(c.pd) : null;
    if(cp!=null) t+=cp;
    else if(!usedRow && rowPd){ t+=rowPd; usedRow=true; }
  }
  return t;
}
function paidGaps(d){
  const cps=copiesOf(d); let n=0, usedRow=false;
  const rowPd=num(d.pd);
  for(const c of cps){
    if(c && c.pd!=null && num(c.pd)!=null) continue;
    if(!usedRow && rowPd){ usedRow=true; continue; }
    n++;
  }
  return n;
}
function tallies(d){
  const cps=copiesOf(d), cond={}, tag={};
  for(const c of cps){
    const k=(c.c||"").toUpperCase()||"UNRECORDED";
    cond[k]=(cond[k]||0)+1;
    for(const x of (c.x||"").split(",").map(s=>s.trim()).filter(Boolean))
      tag[x]=(tag[x]||0)+1;
  }
  return {n:cps.length, cond, tag};
}

 
function editBar(d){
  if(!editMode) return "";
  const q = qtyOf(d);
  return `<div class="editbar" data-n="${d.n}">
    <button data-a="own" class="${d.o===1?"on":""}" title="Owned">${d.o===1?"✓ owned":d.o===2?"on the way":"not owned"}</button>
    <button data-a="minus" ${q<=0?"disabled":""}>−</button>
    <span class="lab" style="min-width:2.4em;text-align:center;font-weight:700">${q}</span>
    <button data-a="plus">+</button>
    <span class="sp"></span>
    <button data-a="more">Edit…</button>
    ${d.user?`<button data-a="del" style="color:var(--danger,#b91c1c)">Delete</button>`:""}
  </div>`;
}

 
const LINE_OPTS = () => [...new Set(DATA.map(d=>d.br))].sort();
function formHTML(d){
  const v = (k,f)=> d && d[k]!=null ? String(d[k]) : (f||"");
  const isNew = !d;
  return `<div class="body"><button class="close" id="x">Close</button>
    <h2 style="margin:0 0 4px">${isNew?"Add a car":"Edit "+d.n}</h2>
    <p class="sub" style="margin:0 0 6px">${isNew
      ? "For anything the catalogue does not list. The number you give is how the photo is found, so name your photo file after it."
      : "Saved as soon as you press Save."}</p>
    <div class="form">
      <label>Catalogue number</label><input id="f_n" value="${v("n")}" ${isNew?"":"disabled"} placeholder="MGT01234">
      <div class="hint">A photo named after this number, e.g. ${v("n","MGT01234")}.jpg, shows up automatically on the desktop copy.</div>
      <label>Model</label><input id="f_t" value="${esc(v("t"))}" placeholder="Porsche 911 GT3 Shark Blue">
      <!-- The range defaults to where you are standing, not to the maker this app
           started life tracking. Adding a Tomica while browsing Tomica should not
           offer to file it under Mini GT. -->
      <label>Range</label><input id="f_br" list="lines" value="${v("br", line !== "__all" && !isCross(line) ? line : (brand !== "__all" ? brand : ""))}">
      <datalist id="lines">${LINE_OPTS().map(b=>`<option value="${b}">`).join("")}</datalist>
      <label>Catalogue</label>
      <div class="catpick" id="f_bs">${BRANDS.map(b=>{
          const on = d ? brandsOf(d).indexOf(b)>-1 : (brand!=="__all" && b===brand);
          return `<label class="cb"><input type="checkbox" value="${esc(b)}" ${on?"checked":""}> ${esc(b)}</label>`;
        }).join("")}<input id="f_bsx" placeholder="or another maker" value="${esc((d?brandsOf(d):[]).filter(x=>BRANDS.indexOf(x)<0).join(", "))}"></div>
      <div class="hint">A car sold under two names is still one car. Tick every catalogue it belongs to and it appears in each one while staying a single record.</div>
      <label>Collaboration</label><input id="f_cb" value="${esc(v("cb"))}" placeholder="Tarmac Works × Schuco">
      <label>Marque</label><input id="f_m" value="${v("m")}" placeholder="Porsche">
      <label>Status</label><select id="f_o">
        <option value="1" ${!d||d.o===1?"selected":""}>In your collection</option>
        <option value="2" ${d&&d.o===2?"selected":""}>On the way</option>
        <option value="0" ${d&&!d.o?"selected":""}>Not yours</option>
      </select>
      <label>Quantity</label><input id="f_q" type="number" min="0" step="1" value="${d?Math.max(1,qtyOf(d)||1):1}">
      <label>Condition</label><select id="f_c">
        ${["","SEALED","MINT","GOOD","FAIR"].map(c=>`<option ${d&&d.c===c?"selected":""} value="${c}">${c||"not recorded"}</option>`).join("")}
      </select>
      <label>Price paid, this purchase (in ${CUR})</label><input id="f_pd" type="text" inputmode="decimal" autocomplete="off" data-money value="${d?moneyPaidBox(paidSource(d)):""}" placeholder="0.00">
      <label>Market value, each (in ${CUR})</label><input id="f_v" type="text" inputmode="decimal" autocomplete="off" data-money value="${d&&(worthSource(d).va!=null||(d.user&&d.v)|| (cpList(d)&&worthSource(d)!==d))?moneyWorthBox(worthSource(d)):""}" placeholder="0.00">
      <label>Variant</label><input id="f_x" value="${v("x")}" placeholder="chase, blister, error…">
    </div>
    <div class="formrow">
      <button class="btn pri" id="f_save">${isNew?"Add to collection":"Save"}</button>
      ${!isNew?`<button class="btn sec" id="f_notown">Remove from collection</button>`:""}
      ${d&&d.user?`<button class="btn dan" id="f_del">Delete entirely</button>`:""}
      <button class="btn sec" id="f_cancel">Cancel</button>
    </div></div>`;
}

function openForm(d){
  $("#modal").innerHTML = formHTML(d);
  openModal();
  const g = id => document.getElementById(id);
  let pdEdited=false, vEdited=false;
  if(g("f_pd")) g("f_pd").addEventListener("input", ()=>{ pdEdited=true; });
  if(g("f_v")) g("f_v").addEventListener("input", ()=>{ vEdited=true; });
  const readForm = () => ({
    t: g("f_t").value.trim(),
    

    br: g("f_br").value.trim() || "Other",
    m: g("f_m").value.trim() || "Other",
    o: +g("f_o").value,
    q: Math.max(0, parseInt(g("f_q").value||"1",10)),
    

    cp: (()=>{ const want=Math.max(0,parseInt(g("f_q").value||"1",10));
               const cps=(d?copiesOf(d):[]).map(c=>keepCopy(c));
               while(cps.length>want) cps.pop();
               while(cps.length<want) cps.push({c:(cps[0]&&cps[0].c)||g("f_c").value||"",x:""});
               if(d && pdEdited){
                 const src=paidSource(d);
                 const at=src && src!==d ? copiesOf(d).indexOf(src) : -1;
                 if(at>-1 && at<cps.length){
                   if(g("f_pd").value==="") clearPaidTyped(cps[at]);
                   else setPaidTyped(cps[at], g("f_pd").value);
                 }
               }
               if(d && vEdited){
                 const src=worthSource(d);
                 const at=src && src!==d ? copiesOf(d).indexOf(src) : -1;
                 if(at>-1 && at<cps.length){
                   if(g("f_v").value==="") clearWorthTyped(cps[at]);
                   else setWorthTyped(cps[at], g("f_v").value);
                 }
               }
               return cps; })(),
    c: g("f_c").value,
    pd: !d
        ? (g("f_pd").value===""?null:moneyFromBox(g("f_pd").value))
        : (!pdEdited || (paidSource(d) && paidSource(d)!==d)
            ? d.pd
            : (g("f_pd").value===""?null:moneyFromBox(g("f_pd").value))),
    pa: !d
        ? (g("f_pd").value===""?undefined:moneyTyped(g("f_pd").value))
        : (!pdEdited || (paidSource(d) && paidSource(d)!==d)
            ? d.pa
            : (g("f_pd").value===""?undefined:moneyTyped(g("f_pd").value))),
    pc: !d
        ? (g("f_pd").value===""?undefined:CUR)
        : (!pdEdited || (paidSource(d) && paidSource(d)!==d)
            ? d.pc
            : (g("f_pd").value===""?undefined:CUR)),
    v: !d
        ? (g("f_v").value===""?0:moneyFromBox(g("f_v").value))
        : (!vEdited || (worthSource(d) && worthSource(d)!==d)
            ? d.v
            : (g("f_v").value===""?(d.user?0:d.v):moneyFromBox(g("f_v").value))),
    va: !d
        ? (g("f_v").value===""?undefined:moneyTyped(g("f_v").value))
        : (!vEdited || (worthSource(d) && worthSource(d)!==d)
            ? d.va
            : (g("f_v").value===""?undefined:moneyTyped(g("f_v").value))),
    vc: !d
        ? (g("f_v").value===""?undefined:CUR)
        : (!vEdited || (worthSource(d) && worthSource(d)!==d)
            ? d.vc
            : (g("f_v").value===""?undefined:CUR)),
    x: g("f_x").value.trim()||undefined,
    bs: (()=>{
      const picked=[...g("f_bs").querySelectorAll("input[type=checkbox]:checked")].map(c=>c.value);
      const extra=g("f_bsx").value.split(",").map(t=>t.trim()).filter(Boolean);
      const all=[...new Set(picked.concat(extra))];
      

      if(all.length) return all;
      if(brand !== "__all") return [brand];
      const _br = g("f_br").value.trim();
      const _own = rangeOwnerByName(_br, brand !== "__all" ? [brand] : null);
      return [_own || _br || "Other"];
    })(),
    cb: g("f_cb").value.trim()||undefined
  });
  g("f_save").onclick = () => {
    if(!moneyAllClear($("#modal"))) return;
    g("f_pd").value = g("f_pd").value.trim(); g("f_v").value = g("f_v").value.trim();
    const f = readForm();
    if(!f.t){ alert("Give the car a name."); return; }
    if(!d){
      const n = g("f_n").value.trim().toUpperCase();
      if(!n){ alert("Give it a catalogue number. It is how the photo is matched."); return; }
      if(!/^[A-Za-z0-9_.~:@+-]{1,60}$/.test(n)){ alert("Use letters, digits and - . _ only in a catalogue number."); return; }
      if(byNum.has(n)){ alert(n+" is already in the list. Search for it and edit it instead."); return; }
      const row = Object.assign({n, b:(n.match(/(\d+)/)||[0,0])[1]|0, s:1, k:0, i:"", e:1, sh:[], user:1}, f);
      if(!Array.isArray(row.bs) || !row.bs.length) row.bs = [row.br || "Other"];
      EDITS.added.push(row);
      ensureRow(n, row);
      if(DB) queueWrite(n); else { dirty=true; saveStore(); }
      markDirty();
    }else{
      patch(d.n, f);
    }
    closeModal(); recount(); render();
  };
  if(g("f_notown")) g("f_notown").onclick = () => {
    patch(d.n, {o:0, q:0, c:"", pd:null, pa:undefined, pc:undefined, va:undefined, vc:undefined});
    closeModal(); recount(); render();
  };
  if(g("f_del")) g("f_del").onclick = () => {
    if(!confirm("Delete "+d.n+" from the list completely? This only removes cars you added yourself.")) return;
    removeUserRow(d.n);
    closeModal(); recount(); render();
  };
  g("f_cancel").onclick = closeModal;
  g("x").onclick = closeModal;
}

function removeUserRow(n){
  KEPT.delete(n);
  const i=DATA.findIndex(r=>r.n===n); if(i>-1) DATA.splice(i,1);
  byNum.delete(n);
  EDITS.added = EDITS.added.filter(r=>r.n!==n);
  if(!EDITS.removed.includes(n)) EDITS.removed.push(n);
  if(DB) queueWrite(n); else { dirty=true; saveStore(); }
  markDirty();
}

 


let DL = undefined;
async function download(name, text, type){
  if(DL === undefined){ try{ DL = await claude.use("downloads"); }catch(e){ DL = null; } }
  if(DL){
    try{ await DL.save({filename:name, data:text}); return true; }
    catch(e){ if(e && e.code==="not_granted") return false; }
  }
  const b = new Blob([text], {type: type||"application/json"});
  const u = URL.createObjectURL(b);
  const a = document.createElement("a");
  a.href = u; a.download = name; document.body.appendChild(a); a.click();
  setTimeout(()=>{ URL.revokeObjectURL(u); a.remove(); }, 400);
  return true;
}
 


function csvCell(v){
  if(v === null || v === undefined) return "";
  let t = String(v);
  

  if(/^[=+\-@\t\r]/.test(t)) t = "'" + t;
  return /[",\n\r]/.test(t) ? '"' + t.replace(/"/g, '""') + '"' : t;
}
const CSV_COLS = [
  ["Number",        d => d.n],
  ["Name",          d => d.t],
  

  ["Catalogues",    d => brandsOf(d).join(" | ")],
  ["Line",          d => d.br],
  ["Collaboration", d => d.cb || ""],
  ["Drive",         d => d.hand || ""],
  ["Marque",        d => d.m],
  ["Released year",  d => d.yr || ""],
  ["Car year",       d => d.cyr || ""],
  ["Released",      d => d.xc ? "cancelled" : (d.s ? "yes" : "not yet")],
  ["Status",        d => d.o === 1 ? "owned" : d.o === 2 ? "on order" : "not owned"],
  ["Copies",        d => d.o ? qtyOf(d) : 0],
  ["Condition",     d => Object.entries(tallies(d).cond)
                           .map(([k, n]) => n > 1 ? k + " x" + n : k).join(", ")],
  ["Tags",          d => Object.keys(tallies(d).tag).join(", ")],
  ["Paid",          d => paidOf(d) ? paidOf(d).toFixed(2) : ""],
  ["Price is",      d => paidOf(d) ? (d.src === "RRP" ? "retail estimate" : "receipt") : ""],
  ["Bought from",   d => d.src && d.src !== "RRP" ? d.src : ""],
  

  ["Order",         d => d.ord ? (d.ord.noref ? d.ord.shop + " " + (d.ord.date || "")
                                                : d.ord.shop + " #" + d.ord.id) : ""],
  ["Ordered on",    d => d.ord ? d.ord.date : ""],
  ["Est value",     d => valOf(d) ? valOf(d).toFixed(2) : ""],
  ["In stock at",   d => cheapestShop(d) ? cheapestShop(d)[0] : ""],
  ["Best price",    d => cheapestShop(d) ? (cheapestShop(d)[5] ? "\u2248 " : "") + cheapestShop(d)[1].toFixed(2) : ""],
  ["Link",          d => cheapestShop(d) ? (cheapestShop(d)[2] || "") : ""],
  ["Shops in stock",d => (d.sh || []).length],
  ["Packaging",     d => (d.iss || []).map(i => i.s).filter(Boolean).join(", ")],
  ["Scale",         d => scaleOf(d).s || ""],
  

  ["Scale per the shops", d => (!scaleOf(d).s && d.scr) ? d.scr : ""],
  ["Number on the box", d => d.pnum ? "No." + d.pnum : ""],
  ["Family",        d => d.fam || ""],
  ["Tuner or livery", d => d.tn || ""],
  ["Barcode",       d => d.jan || ""],
  ["Racing series", d => (d.ms && d.ms.series) || ""],
  ["Season",        d => (d.ms && d.ms.season) || ""],
  ["Constructor",   d => (d.ms && d.ms.builder) || ""],
  ["Chassis",       d => (d.ms && d.ms.chassis) || ""],
  ["Driver",        d => (d.ms && d.ms.driver) || ""],
  ["Crew",          d => (d.ms && (d.ms.crew || []).join(" / ")) || ""],
  ["Car number",    d => (d.ms && d.ms.no != null ? d.ms.no : "")],
  ["Race",          d => (d.ms && d.ms.event) || ""],
  ["Entered by",    d => (d.ms && d.ms.team) || ""],
  ["Race livery",   d => (d.ms && d.ms.livery) || ""],
  ["Result",        d => (d.ms && d.ms.result) || ""],
  ["At the event as", d => (d.ms && d.ms.role) || ""],
  ["Race read from the name", d => (d.ms && d.ms.read) ? "yes" : ""],
  ["Exclusive to",  d => d.ex ? (d.ex.c === "?" ? "market not recorded" : d.ex.c) : ""],
  ["Exclusive why", d => d.ex ? d.ex.w : ""],
  ["007 line",      d => d.bond ? "yes" : ""],
  ["Chase exists",  d => d.chase ? "yes" : ""],
  ["Part of a set", d => d.k ? "this row is the set box" : setsOf(d).map(x => x.n).join(", ")],
  ["Want",          d => d.w ? ["", "want", "priority", "grail"][d.w] : ""],
  ["Ceiling",       d => d.mx != null ? (+d.mx).toFixed(2) : ""],
  ["Your note",     d => d.note || ""]
];
function cheapestShop(d){
  const sh = d.sh || []; if(!sh.length) return null;
  return sh.reduce((lo, z) => z[1] < lo[1] ? z : lo, sh[0]);
}


function buildCSV(rows){
  const head = CSV_COLS.map(c => /^(Paid|Est value|Best price|Ceiling)$/.test(c[0])
                                 ? c[0] + " (GBP)" : c[0]);
  const out = [head.map(csvCell).join(",")];
  for(const d of rows){
    out.push(CSV_COLS.map(c => { try{ return csvCell(c[1](d)); }catch(e){ return ""; } }).join(","));
  }
   
  return "﻿" + out.join("\r\n") + "\r\n";
}
function csvName(){
  const tab = {all:"all", own:"owned", order:"on-order", buy:"in-stock", miss:"missing",
               dupe:"duplicates", want:"want-list", value:"value", stats:"stats",
               exc:"exclusives"}[view] || String(view);
  

  const bits = [ brand==="__all" ? "garage" : brand.toLowerCase().replace(/[^a-z0-9]+/g,"-"), tab ];
  if(view === "exc" && excGroup)
    bits.push(excGroup === "007" ? "007" : excGroup.toLowerCase().replace(/[^a-z0-9]+/g, "-"));
  if(line !== "__all") bits.push(String(line).toLowerCase().replace(/[^a-z0-9]+/g, "-"));
  if(marque) bits.push(marque.toLowerCase().replace(/[^a-z0-9]+/g, "-"));
  if(q) bits.push(q.toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 24));
  bits.push(new Date().toISOString().slice(0, 10));
  return bits.filter(Boolean).join("_") + ".csv";
}
async function exportCSV(){
  

  if(curView() === "theirs"){
    if(typeof toast==="function") toast("Export is your own collection only", "bad");
    return;
  }
  

  let rows = current;
  if(!rows || !rows.length) rows = DATA.filter(d => inLine(d) && !d.k && !d.xc);
  const btn = $("#exportcsv"), was = btn ? btn.textContent : "";
  if(btn){ btn.textContent = "..."; btn.disabled = true; }
  try{
    const okDone = await download(csvName(), buildCSV(rows), "text/csv;charset=utf-8");
    if(typeof toast==="function") toast(okDone===false
      ? "The browser would not save the file"
      : rows.length.toLocaleString()+" rows exported", okDone===false?"bad":"good");
    if(btn) btn.textContent = okDone === false ? "blocked" : rows.length + " rows";
  }catch(e){
    if(btn) btn.textContent = "failed";
  }
  setTimeout(() => { if(btn){ btn.textContent = was || "CSV"; btn.disabled = false; } }, 1800);
}
if($("#exportcsv")) $("#exportcsv").onclick = exportCSV;



async function exportEverything(){
  const mine = DATA.filter(d => d.o || d.w);
  await download("mymini164_collection_" + new Date().toISOString().slice(0,10) + ".csv",
                 buildCSV(mine), "text/csv;charset=utf-8");
  if(typeof saveChanges === "function"){ try{ await saveChanges(); }catch(e){} }
  if(typeof toast === "function")
    toast(mine.length.toLocaleString() + " cars exported, plus a backup file", "good");
}

async function saveChanges(){
  const owned = DATA.filter(d=>d.o).map(d=>({
    n:d.n, t:d.t, br:d.br, m:d.m, q:qtyOf(d), c:d.c||"", pd:d.pd, v:d.v, x:d.x||"", user:d.user?1:0
  }));
  

  const ledger = {patches:{}, added:[...EDITS.added], removed:[...EDITS.removed]};
  const BASEBY = new Map(baseRows().map(d=>[d.n, d]));
  for(const d of DATA){
    

    if(d.user){ if(!ledger.added.some(r=>r.n===d.n)) ledger.added.push(Object.assign({n:d.n}, bodyOf(d))); continue; }
    const b = BASEBY.get(d.n); if(!b) continue;
    const diff = {};
    

    const blank = x => x===undefined || x===null || x==="" || x===0;
    for(const k of EDIT_FIELDS){
      const now = d[k], was = b[k];
      if(blank(now) && blank(was)) continue;
      if(k==="q" && now === (d.o?1:0) && blank(was)) continue;
      if(JSON.stringify(now===undefined?null:now) !== JSON.stringify(was===undefined?null:was)) diff[k]=now;
    }
    Object.assign(diff, KEPT.get(d.n));
    if(Object.keys(diff).length) ledger.patches[d.n]=diff;
  }
  const out = {
    

    format: "mini164-collection",
    formatVersion: 1,
    savedAt: new Date().toISOString(),
    note: "A snapshot of your collection. Restore it with the Load button.",
    

    totals: {models: owned.length, pieces: owned.reduce((s,r)=>s+r.q,0),
             value: +DATA.reduce((s,d)=>s+valOf(d),0).toFixed(2),
             paid: +totalPaidOwned(DATA).toFixed(2),
             pricedAtRetail: +totalRetailStandIn(DATA).toFixed(2)},
    edits: ledger, owned
  };
  const _ok = await download("collection.json", JSON.stringify(out,null,1));
  dirty = false; markDirty();
   
  if(typeof toast==="function") toast(_ok===false
    ? "The browser would not save the backup"
    : "Backup saved: "+owned.length+" cars, "+out.totals.pieces+" pieces", _ok===false?"bad":"good");
}


function looksLikeBackup(j){
  if(!j || typeof j !== "object" || Array.isArray(j)) return false;
  const e = j.edits;
  if(!e || typeof e !== "object" || Array.isArray(e)) return false;
  const shapeOK = (e.patches === undefined || (e.patches && typeof e.patches === "object" && !Array.isArray(e.patches)))
    && (e.added === undefined || Array.isArray(e.added))
    && (e.removed === undefined || Array.isArray(e.removed));
  if(!shapeOK) return false;
  

  const hasLedger = (e.patches && Object.keys(e.patches).length)
                 || (Array.isArray(e.added) && e.added.length)
                 || (Array.isArray(e.removed) && e.removed.length);
  const hasOwned = Array.isArray(j.owned);
  return !!(hasLedger || hasOwned || j.savedAt || j.format);
}
function countEdits(ed){
  const e = normaliseEdits(ed);
  return Object.keys(e.patches).length + e.added.length + e.removed.length;
}
function loadChanges(file){
  const r = new FileReader();
  r.onerror = () => alert("That file could not be read from disk.");
  r.onload = async () => {
    let j = null;
    try{ j = JSON.parse(r.result); }
    catch(e){
      alert("That file is not readable as JSON, so nothing has been changed.\n\n" + e.message);
      return;
    }
    if(!looksLikeBackup(j)){
      alert("That does not look like a collection.json saved from this page, so nothing has been changed.");
      return;
    }
    const incoming = countEdits(j.edits), mineNow = countEdits(EDITS);
    const ownedNow = DATA.filter(d=>d.o).length;
    if(mineNow){
      const okGo = confirm(
        "Restoring replaces what is on this page.\n\n" +
        "On the page now: " + ownedNow + " models, " + mineNow + " change" + (mineNow===1?"":"s") + ".\n" +
        "In the file: " + (Array.isArray(j.owned) ? j.owned.length : "an unknown number of") +
        " models, " + incoming + " change" + (incoming===1?"":"s") +
        (j.savedAt ? ", saved " + String(j.savedAt).slice(0,10) : "") + ".\n\n" +
        "Replace what is here?");
      if(!okGo) return;
    }
    try{
      EDITS = normaliseEdits(j.edits);
      DATA.length = 0; baseRows().forEach(d=>DATA.push(JSON.parse(JSON.stringify(d))));
      reindex(); applyEdits(); reapplyPrices();
      if(DB){ for(const n of new Set([...Object.keys(EDITS.patches), ...EDITS.added.map(x=>x.n), ...EDITS.removed])) queueWrite(n); }
      else { saveStore(); fsQueue(); }
      markDirty(); recount(); render();
      if(typeof paintFilters==="function"){ paintFilters(); paintNav(); paintDrawerCard(); }
      toast("Restored: " + DATA.filter(d=>d.o).length + " cars marked as yours", "good");
    }catch(e){
      alert("That file could not be applied, so nothing has been changed.\n\n" + e.message);
    }
  };
  r.readAsText(file);
}

 
function setEditMode(on){
  editMode = on;
  document.getElementById("editmode").classList.toggle("on", on);
  ["addcar","savechanges","loadchanges","autosave"].forEach(id=>{
    const e=document.getElementById(id); if(e) e.style.display = on ? "" : "none";
  });
  

  const as = document.getElementById("autosave");
  if(as){
    if(on && (DB || !fsSupported())) as.style.display = "none";
    as.textContent = FSH ? "Auto-save ✓" : "Auto-save";
    as.title = FSH ? "Every change is being written to your save file"
                   : "Keep every change in a file on this computer";
  }
  render();
}
document.getElementById("editmode").onclick = () => setEditMode(!editMode);
document.getElementById("addcar").onclick = () => openForm(null);


const _wire = (id, fn) => { const e = document.getElementById(id); if(e) e.onclick = fn; };
_wire("savechanges", saveChanges);
_wire("loadchanges", () => document.getElementById("loadfile").click());
_wire("autosave", () => (FSH ? fsReconnect() : fsPick()));
_wire("syncdot", () => { if(syncState==="fileask") fsReconnect(); });
const _lf = document.getElementById("loadfile");
if(_lf) _lf.onchange = e => { if(e.target.files[0]) loadChanges(e.target.files[0]); e.target.value=""; };

document.addEventListener("click", e => {
  const bar = e.target.closest(".editbar");
  if(!bar) return;
  e.stopPropagation();
  const n = bar.dataset.n, a = e.target.dataset.a, d = byNum.get(n);
  if(!d || !a) return;
  if(a==="own")   patch(n, d.o ? {o:0,q:0} : {o:1,q:Math.max(1,d.q||1)});
  if(a==="plus")  patch(n, {q:qtyOf(d)+1, o:1});
  if(a==="minus"){ const q=Math.max(0,qtyOf(d)-1); patch(n,{q, o:q?1:0}); }
  if(a==="more")  return openForm(d);
  if(a==="del"){ if(!confirm("Delete "+n+"?")) return; removeUserRow(n); }
  recount(); render();
}, true);

addEventListener("beforeunload", e => {
  if(DB ? !unsavedCount() : !dirty) return;
  e.preventDefault(); e.returnValue = "";
});

 
(function bootLocal(){
  const st = loadStore();
  if(st) EDITS = normaliseEdits(st);
  applyEdits();
  markDirty(); dirty = false;
})();

(async function bootSync(){
  

  if(typeof SUPA === "object" && SUPA && SUPA.url) return;
  setSync("connecting");
  

  let db = null;
  try{ db = await claude.use("db"); }catch(e){ db = null; }
  if(!db){ setSync("local"); return; }
  DB = db;
  
  
  
  
  const pending = normaliseEdits(EDITS);
  EDITS = {patches:{}, added:[], removed:[]};
  DATA.length = 0; baseRows().forEach(d=>DATA.push(JSON.parse(JSON.stringify(d))));
  DATA.forEach(d=>{ if(d.q==null) d.q = d.o?1:0; });
  reindex();
  let first = true;
  DB.collection("cars").onSnapshot(snap=>{
    for(const ch of snap.docChanges()){
      const n = ch.doc.id;
      if(ch.type==="removed"){
        const d=byNum.get(n);
        if(d && d.user){ const i=DATA.indexOf(d); if(i>-1) DATA.splice(i,1); byNum.delete(n); }
        else if(d){ const b=baseRows().find(x=>x.n===n); if(b) Object.assign(d, JSON.parse(JSON.stringify(b))); }
        continue;
      }
      const body = ch.doc.data() || {};
      const d = ensureRow(n, body);
      Object.assign(d, body);
      if(d.q==null) d.q = d.o?1:0;
    }
    if(first){
      first=false; setSync("synced");
      

      const hasPending = Object.keys(pending.patches).length || pending.added.length || pending.removed.length;
      if(hasPending){
        for(const row of pending.added) ensureRow(row.n, row);
        for(const [n, body] of Object.entries(pending.patches)){
          const d = byNum.get(n); if(d) Object.assign(d, body);
        }
        for(const n of pending.removed){
          const i = DATA.findIndex(d=>d.n===n && d.user);
          if(i>-1){ byNum.delete(n); DATA.splice(i,1); }
        }
        reindex();
        for(const n of new Set([...Object.keys(pending.patches),
                                ...pending.added.map(r=>r.n), ...pending.removed])) queueWrite(n);
        try{ localStorage.removeItem(STORE_KEY); }catch(e){}
      }
    }
    markDirty(); recount(); render();
  }, err=>{
    setSync(err && err.code==="revoked" ? "readonly" : "error");
  });
})();

 
(async function bootFile(){
  await new Promise(r => setTimeout(r, 1200));   
  try{ await fsBoot(); }catch(e){}
})();






let photosQueued = false;




function warmSearchCache(from, deadline, run){
  if(_hayWarmed || (from && run !== _warmRun)) return;
  if(!from) run = ++_warmRun;
  const now = () => (typeof performance === "object" ? performance.now() : Date.now());
  const start = now();
  const budget = deadline && typeof deadline.timeRemaining === "function"
    ? Math.max(10, Math.min(20, deadline.timeRemaining())) : 10;
  let i = from || 0;
  if(!_words && (_wordsPart.of !== DATA || _wordsPart.length !== i)){ i = from = 0; _wordsPart = []; _wordsPart.of = DATA; }
  for(; i < DATA.length; i++){
    if(!_words) _wordsPart.push(_wordsOf(DATA[i])); else _hayFor(DATA[i]);
    if((i & 255) === 0 && i > (from || 0) && now() - start > budget){ i++; break; }
  }
  if(i >= DATA.length){ _hayWarmed = true; if(!_words) _wordsAll(); return; }
  if(typeof requestIdleCallback === "function")
    requestIdleCallback(dl => warmSearchCache(i, dl, run), {timeout:2000});
  else if(typeof requestAnimationFrame === "function") requestAnimationFrame(() => warmSearchCache(i, null, run));
  else setTimeout(() => warmSearchCache(i, null, run), 16);
}

function queuePhotos(){
  if(photosQueued) return;
  photosQueued = true;
  const go = () => {
    

    

    

    const _aggs = () => { aggLoad(); };
    if(typeof requestIdleCallback === "function"){
      requestIdleCallback(() => warmSearchCache(0), {timeout:2500});
      requestIdleCallback(() => warmExtra(), {timeout:4000});
      requestIdleCallback(() => loadPhotos(), {timeout:6000});
      requestIdleCallback(_aggs, {timeout:8000});
    } else {
      setTimeout(() => warmSearchCache(0), 120);
      setTimeout(() => warmExtra(), 200);
      setTimeout(() => loadPhotos(), 300); setTimeout(() => versionImgLoad(), 350);
      setTimeout(_aggs, 400);
    }
  };
  if(typeof requestAnimationFrame === "function")
    requestAnimationFrame(() => requestAnimationFrame(go));
  else setTimeout(go, 100);
}



var EXTRA = (typeof EXTRA!=="undefined" && EXTRA) ? EXTRA : {};
var _extraGot = null;




function warmExtra(){
  const overTheWire = typeof EXTRA_URL === "string" && EXTRA_URL;
  if(!overTheWire) return extraLoad();
  try{ if(navigator.connection && navigator.connection.saveData) return; }catch(e){}
  setTimeout(() => { extraLoad().catch(() => {}); }, 15000);
}
function extraLoad(){
  if(_extraGot) return _extraGot;
  

  var loading = (document.readyState === "loading");
  if(typeof EXTRA_URL==="string" && EXTRA_URL)
     
    _extraGot = fetch(EXTRA_URL + ((typeof EXTRA_VER === "string" && EXTRA_VER) ? "?v=" + EXTRA_VER : ""),
                      {cache:"force-cache"})
      .then(r => r.ok ? r.json() : {})
      .then(j => { Object.assign(EXTRA, j); })
      .catch(() => {});
  else{
    var el = document.getElementById("extradata");
    if(!el && loading) return Promise.resolve();
    _extraGot = Promise.resolve();
    if(el){
      try{ Object.assign(EXTRA, JSON.parse(el.textContent)); el.textContent=""; }
      catch(e){}
    }
  }
  return _extraGot;
}





var DETAIL_DICTS = null;


var DETAIL_BY = new Map();


function detailKnown(d){
  if(typeof DETAIL_DIR !== "string" || !DETAIL_DIR) return true;
  return !!(d && DETAIL_BY && DETAIL_BY.has(d.n));
}
const _blockOf = new Map();          
const _blockGot = new Map();         
let _detailReady = 0;                



function _indexBlocks(){
  if(_blockOf.size || typeof DETAIL_BLOCK !== "number") return;
  _catOrder = new Array(DATA.length);
  for(let i = 0; i < DATA.length; i++){
    _blockOf.set(DATA[i].n, Math.floor(i / DETAIL_BLOCK));
    _catOrder[i] = DATA[i].n;
  }
}



function _unpackBlock(blk){
  if(!blk || typeof blk !== "object" || !blk.c) return [];
  for(const f in blk.c){
    const c = blk.c[f];
    if(c && c.dk && DETAIL_DICTS && DETAIL_DICTS[f]) c.d = DETAIL_DICTS[f];
  }
  return unpackCat(blk);
}



function _mergeDetail(num, det){
  if(!DETAIL_BY) DETAIL_BY = new Map();
  DETAIL_BY.set(num, det);
  const d = (typeof byNum !== "undefined" && byNum) ? byNum.get(num) : null;
  if(d) for(const k in det) if(d[k] === undefined) d[k] = det[k];
}


function applyDetail(rows){
  if(!DETAIL_BY || !DETAIL_BY.size) return;
  for(const d of rows){
    const det = DETAIL_BY.get(d.n);
    if(det) for(const k in det) if(d[k] === undefined) d[k] = det[k];
  }
}



function needDetail(rows){
  if(typeof DETAIL_DIR !== "string" || !DETAIL_DIR) return Promise.resolve();
  _indexBlocks();
  const want = new Set();
  for(const d of rows){
    const k = _blockOf.get(d && d.n);
    if(k !== undefined && !_blockGot.has(k)) want.add(k);
  }
  if(!want.size){
     
    const inflight = [];
    for(const d of rows){
      const k = _blockOf.get(d && d.n);
      if(k !== undefined) inflight.push(_blockGot.get(k));
    }
    return Promise.all(inflight).then(() => {});
  }
  const dicts = _dictsOnce();
  const jobs = [];
  for(const k of want){
    const job = dicts
      .then(() => _detailFetch(k))
      .then(blk => {
        if(!blk){
          

          const lo0 = k * DETAIL_BLOCK;
          for(let j = 0; j < DETAIL_BLOCK; j++){
            const base = _baseNumberAt(lo0 + j);
            if(base !== undefined && !(DETAIL_BY && DETAIL_BY.has(base))) _mergeDetail(base, {});
          }
          return;
        }
        const lo = k * DETAIL_BLOCK, rows2 = _unpackBlock(blk);
        for(let j = 0; j < rows2.length; j++){
          

          const base = _baseNumberAt(lo + j);
          if(base !== undefined) _mergeDetail(base, rows2[j]);
        }
        _detailReady++;
      })
      .catch(() => {});
    _blockGot.set(k, job);
    jobs.push(job);
  }
  return Promise.all(jobs).then(() => {
    if(typeof repaintPhotos === "function") repaintPhotos();
    if(typeof repaintDetail === "function") repaintDetail();
  });
}




function _detailQ(){ return (typeof DETAIL_VER === "string" && DETAIL_VER) ? "?v=" + DETAIL_VER : ""; }
function _detailFits(k, blk){
  if(!blk) return false;
  

  if(_detailQ()) return !!_catOrder && blk.n0 === _catOrder[k * DETAIL_BLOCK];
  return blk.n0 === undefined || !_catOrder || blk.n0 === _catOrder[k * DETAIL_BLOCK];
}
function _detailFetch(k){
  const url = DETAIL_DIR + k + ".json" + _detailQ();
  return fetch(url, {cache:"force-cache"})
    .then(r => r.ok ? r.json() : null)
    .then(blk => {
      if(_detailFits(k, blk)) return blk;
      if(!blk) return null;
      return fetch(url, {cache:"reload"}).then(r => r.ok ? r.json() : null)
        .then(b2 => _detailFits(k, b2) ? b2 : null);
    });
}
let _catOrder = null;
function _baseNumberAt(i){ return _catOrder ? _catOrder[i] : undefined; }
let _dictsGot = null;
function _dictsOnce(){
  if(_dictsGot) return _dictsGot;
  if(DETAIL_DICTS) return (_dictsGot = Promise.resolve());
  _dictsGot = fetch(DETAIL_DIR + "dicts.json" + _detailQ(), {cache:"force-cache"})
    .then(r => r.ok ? r.json() : {})
    .then(j => { DETAIL_DICTS = j || {}; })
    .catch(() => { DETAIL_DICTS = {}; });
  return _dictsGot;
}



function repaintDetail(){
  const g = document.getElementById("grid");
  if(!g) return;
  const idx = _photoIndex();
  for(const el of g.querySelectorAll(".c[data-n]")){
    const num = el.getAttribute("data-n");
    if(!DETAIL_BY || !DETAIL_BY.has(num)) continue;
    if(el.dataset.det === "1") continue;         
    const d = idx.get(num);
    if(!d) continue;
    const i = el.getAttribute("data-i");
    const html = card(d, i === null ? 0 : +i);
    el.outerHTML = html;
    const now = g.querySelector('.c[data-n="' + (window.CSS && CSS.escape ? CSS.escape(num) : num) + '"]');
    if(now) now.dataset.det = "1";
  }
}



function repaintPhotos(){
  const g = document.getElementById("grid");
  if(!g) return;
  const byN = _photoIndex();
  for(const el of g.querySelectorAll(".c[data-n]")){
    const d = byN.get(el.getAttribute("data-n"));
    if(!d) continue;
    const want = imgSrc(d);
    if(!want) continue;
    const img = el.querySelector(".ph img");
    if(img){
      if(img.getAttribute("src") !== want) img.setAttribute("src", want);
      continue;
    }
    const gap = el.querySelector(".ph .noimg");
    if(gap) gap.outerHTML = `<img loading="lazy" decoding="async" referrerpolicy="no-referrer"`
      + ` src="${want}" data-remote="${remoteSrc(d)}" alt="${esc(photoAlt(d))}">`;
  }
  

  if(typeof OPEN_AT !== "undefined" && OPEN_AT > -1
     && typeof openCard === "function" && typeof current !== "undefined"
     && current[OPEN_AT]){
    const d = current[OPEN_AT];
    const want = imgSrc(d);
    const img = document.getElementById("bigimg");
    if(want && !img){ try{ openCard(OPEN_AT); }catch(e){} }
    else if(want && img && img.getAttribute("src") !== want) img.setAttribute("src", want);
  }
}


var _photoIdx = null, _photoIdxLen = -1;
function _photoIndex(){
  if(_photoIdx && _photoIdxLen === DATA.length) return _photoIdx;
  _photoIdx = new Map(DATA.map(d => [String(d.n), d]));
  _photoIdxLen = DATA.length;
  return _photoIdx;
}
 
function forgetPhotoIndex(){ _photoIdx = null; _photoIdxLen = -1; }
async function loadPhotos(){
  if(typeof PHOTO_PARTS==="undefined" || !PHOTO_PARTS.length) return;
  let got=0, failed=0;
  for(const url of PHOTO_PARTS){
    try{
      const r=await fetch(url,{cache:"force-cache"});
      if(!r.ok){ failed++; continue; }
      const j=await r.json();
      for(const k in j) if(!IMG_DATA[k]){ IMG_DATA[k]=j[k]; got++; }
      

      repaintPhotos();
    }catch(e){ failed++; }
  }
  if(got){ repaintPhotos(); if(typeof drawStats==="function" && view==="stats") drawStats(); }
  if(failed && !got){
    const w=document.getElementById("imgwarn");
    if(w){ w.style.display="block";
      w.textContent="The photos are stored beside this page and did not load. Everything else works; reloading usually fixes it."; }
  }
}



if(brand !== "__all" && BRANDS.length && BRANDS.indexOf(brand) < 0) brand = BRANDS[0];
brand = "__all"; line = "__all";
noteFilterDefaults();
recount();
paintViewMode();
render();
paintFilters();
paintNav(); paintDrawerCard(); paintHero();



const SCAN = (()=>{
  const $$=id=>document.getElementById(id);
  const sheet=$$("scanmask"), stage=$$("scanstage"), vid=$$("scanvid"), msg=$$("scanmsg"),
        teach=$$("scanteach"), file=$$("scanfile");
  let stream=null, det=null, loop=0, lastMiss="";

  const say=(h,sub)=>{ msg.innerHTML = sub?`<b>${h}</b><br>${sub}`:h; };
  const hasDet = typeof window.BarcodeDetector!=="undefined";

  function learned(){
    const m={};
    DATA.forEach(d=>(d.bcs||[]).forEach(c=>m[c]=d.n));
    return m;
  }
  

  

  const NUMKEY=(()=>{ const m=new Map();
    DATA.forEach(d=>{ const k=String(d.n).toUpperCase().replace(/[^A-Z0-9]/g,""); if(!m.has(k)) m.set(k,d.n); });
    return m; })();
  function asProductCode(raw){
    

    raw = deconfuse(raw);
    const t=String(raw).toUpperCase().replace(/[^A-Z0-9]/g,"");
    if(!t) return null;
    if(NUMKEY.has(t)) return NUMKEY.get(t);
     
    const u=String(raw).toUpperCase().replace(/\s+/g,"");
    const pad=n=>String(parseInt(n,10)).padStart(3,"0");
    let c=null, mm;
    if((mm=u.match(/^PR-?640-?(\d{1,4})$/))) c="PR640"+pad(mm[1]);
    else if((mm=u.match(/^PR-?64-(\d{1,4})$/))) c="PR640"+pad(mm[1]);
    else if((mm=u.match(/^PRDC-?(\d{1,4})$/))) c="PRDC"+pad(mm[1]);
    else if((mm=u.match(/^PRE-?(\d{2,4})$/))) c="PRE"+pad(mm[1]);
    else if((mm=u.match(/^PRT-?(\d{2,4})$/))) c="PRT"+pad(mm[1]);
    else if((mm=u.match(/^(?:XCT-?)?([A-Z]{1,3}\d{1,3}-\d{1,3})$/))) c="XCT-"+mm[1];
    if(c && NUMKEY.has(c.replace(/[^A-Z0-9]/g,""))) return NUMKEY.get(c.replace(/[^A-Z0-9]/g,""));
    let m=t.match(/^(MGTS\d{4}|MGT\d{5}|KHMG\d{3})/);
    if(m) return m[1];
    m=t.match(/^(MGT|KHMG)0*(\d{1,5})$/);       
    if(m) return m[1]==="KHMG" ? "KHMG"+m[2].padStart(3,"0") : "MGT"+m[2].padStart(5,"0");
    return null;
  }
  function lookup(code){
    const p=asProductCode(code);
    if(p && byNum.get(p)) return p;
    const c=String(code).replace(/\D/g,"");
    if(!c) return null;
    const tries=[c, c.padStart(13,"0"), c.replace(/^0+/,"")];
    const L=learned();
    for(const t of tries){ if(BARCODES[t]) return BARCODES[t]; if(L[t]) return L[t]; }
    return null;
  }
  function found(code){
    const n=lookup(code);
    if(!n){ miss(code); return; }
    const d=byNum.get(n);
    if(!d){ miss(code); return; }
     
    if(typeof badgeAct==="function") badgeAct("scans", 1);
    stop(); close();
    

    q=""; $("#q").value=n; brand="__all"; line="__all";
    if(typeof clearCollections==="function") clearCollections();
    if(typeof fillLines==="function") fillLines();
      if(typeof paintBrands==="function") paintBrands();
    $("#line").value="__all";
    view="all"; [...$("#tabs").children].forEach(x=>x.classList.toggle("on",x.dataset.v==="all"));
    marque=""; relOnly=chaseOnly=chaseMade=chaseHunt=false;
    

    if(d.xc && !showCanc){ showCanc=true; $("#canctoggle").classList.remove("on"); }
    fillMarques(); $("#marque").value="";
    collabOnly=false;
    scalePick.clear(); fillScales();
    $("#relonly").classList.remove("on"); $("#chaseonly").classList.remove("on");
    $("#chasehunt").classList.remove("on");
    $("#chaseexists").classList.remove("on"); $("#collabonly").classList.remove("on");
    q=n; recount(); render();
    const i=current.findIndex(x=>x.n===n);
    if(i>-1) openCard(i);
  }
  function miss(code){
    const p=asProductCode(code);
    if(p){   
      say(`No car numbered ${p}.`, "Check the code on the blister. If it is right, add it with <b>+ Add</b> in Edit mode and it joins the catalogue.");
      teach.innerHTML=""; return;
    }
    lastMiss=String(code).replace(/\D/g,"");
    if(lastMiss.length<8){ say(`${code} is not a barcode or a product code.`,
      "A barcode is 12 or 13 digits. A product code looks like MGT01208-L."); teach.innerHTML=""; return; }
    say(`Scanned ${lastMiss}`, "That barcode is not on file yet. Search for the car and it will be remembered.");
    teach.innerHTML=`<input id="scanfind" placeholder="Name or number of the car in your hand"
      style="width:100%;background:var(--bg2);border:1px solid var(--line);border-radius:10px;
      color:var(--tx);padding:9px 11px;font:500 14px/1 Inter,sans-serif"><div class="hits" id="scanhits"></div>`;
    const inp=$$("scanfind"); inp.focus();
    inp.oninput=()=>{
      const t=inp.value.trim().toLowerCase();
      const hits = t.length<2 ? [] : DATA.filter(d=>
        

        d.n.toLowerCase().includes(t) || (d.t||"").toLowerCase().includes(t)).slice(0,25);
      $$("scanhits").innerHTML = hits.map(d=>
        `<div class="hit" data-n="${d.n}"><img loading="lazy" decoding="async" referrerpolicy="no-referrer" src="${imgSrc(d)}" alt=""><span>${d.t?esc(d.t):(d.jp?esc(d.jp):"<i>name not recorded</i>")}<b>${esc(d.n)}</b></span></div>`).join("")
        || (t.length<2?"":`<p class="sub" style="font-size:12.5px;color:var(--tx3)">Nothing matches that.</p>`);
      $$("scanhits").querySelectorAll(".hit").forEach(el=>el.onclick=()=>{
        const d=byNum.get(el.dataset.n); if(!d) return;
        const bcs=[...new Set([...(d.bcs||[]), lastMiss])];
        patch(d.n, {bcs});
        say(`Noted.`, `${lastMiss} now points at <b>${d.n}</b>. Scanning it again will find it straight away.`);
        teach.innerHTML="";
        setTimeout(()=>found(lastMiss), 700);
      });
    };
  }

  async function decodeFrom(src){
    if(!hasDet) return null;
    try{
      det = det || new window.BarcodeDetector({formats:["ean_13","upc_a","ean_8","upc_e","code_128"]});
      const res = await det.detect(src);
      return res.length ? res[0].rawValue : null;
    }catch(e){ return null; }
  }

  async function startCamera(){
    if(!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia){
      say("This browser will not give the page a camera.", "Take a photo instead, or type the digits."); return;
    }
    if(!hasDet){
      say("This browser has no barcode reader built in.",
          "Safari and iOS do not ship one. Type the digits below, or open this page in Chrome.");
      return;
    }
    try{
      stream = await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:"environment"}}});
    }catch(e){
      const why = /NotAllowedError|SecurityError|Permission/i.test(String(e.name||e))
        ? "The camera is blocked. Allow camera access for this site in your browser settings, or type the digits below."
        : String(e.message||e);
      say("No live camera.", why + " Take a photo instead, or type the digits.");
      return;
    }
    stage.classList.add("on");
    try{
      vid.srcObject=stream;
    }catch(e){
      stop();
      say("No live camera.", "The browser handed back a stream this page cannot show. Take a photo instead, or type the digits.");
      return;
    }
    await vid.play().catch(()=>{});
    say("Hold the barcode inside the frame.");
    const tick=async()=>{
      if(!stream) return;
      const code=await decodeFrom(vid);
      if(code){ found(code); return; }
      loop=requestAnimationFrame(()=>setTimeout(tick,120));
    };
    tick();
  }
  function stop(){
    if(loop) cancelAnimationFrame(loop), loop=0;
    if(stream){ stream.getTracks().forEach(t=>t.stop()); stream=null; }
    stage.classList.remove("on"); vid.srcObject=null;
  }
  function open_(){
    teach.innerHTML=""; $$("scantype").value=""; say("");
    sheet.classList.add("on");
    const n=Object.keys(BARCODES).length + Object.keys(learned()).length;
    $$("scancov").textContent = n.toLocaleString()+" barcodes on file. Anything missing, point at the car once and it is remembered.";
    startCamera();
    

    dialogOpen($$("scansheet"), close, $$("scanbtn"));
  }
  function close(){ stop(); sheet.classList.remove("on"); dialogClose($$("scansheet")); }

  file.onchange = async e => {
    const f=e.target.files[0]; e.target.value="";
    if(!f) return;
    if(!hasDet){ say("This browser has no barcode reader built in.",
      "Safari and iOS do not ship one, so a photo cannot be read here. Type the digits below."); return; }
    say("Reading the photo…");
    try{
      const bmp=await createImageBitmap(f);
      const code=await decodeFrom(bmp);
      if(code) found(code);
      else say("No barcode in that photo.", "Fill the frame with the barcode, hold steady, and try again.");
    }catch(err){ say("Could not read that photo.", String(err.message||err)); }
  };

  $$("scanbtn").onclick=open_;
  $$("scanx").onclick=close;
  sheet.onclick=e=>{ if(e.target.id==="scanmask") close(); };
  $$("scanphoto").onclick=()=>file.click();
  $$("scango").onclick=()=>{ const v=$$("scantype").value.trim(); if(v) found(v); };
  $$("scantype").onkeydown=e=>{ if(e.key==="Enter") $$("scango").click(); };
  return {open:open_, close, lookup, hasDet};
})();






var BADGE_TOMICA = "Tomica";
var BADGE_TOM_LV = ["Tomica Limited Vintage", "Tomica Limited Vintage NEO"];



const BADGE_TIERS = {
  steel:     {name:"Steel",     rank:1, a:"#9aa4b4", b:"#4e5765", e:"#c9d1dd"},
  chrome:    {name:"Chrome",    rank:2, a:"#f2f6fb", b:"#8b97ab", e:"#ffffff"},
  gold:      {name:"Gold",      rank:3, a:"#ffd875", b:"#a8700a", e:"#fff0c0"},
  platinum:  {name:"Platinum",  rank:4, a:"#bff0ff", b:"#2f6fc4", e:"#eafcff"},
  signature: {name:"Signature", rank:5, a:"#ffb27a", b:"#b8390a", e:"#ffd7b8"}
};
const BADGE_ENAMEL = {
  size:      {c:"#ff3b30", ink:"#ffffff"},
  garage:    {c:"#ffd60a", ink:"#241c00"},
  range:     {c:"#4d9bff", ink:"#041226"},
  series:    {c:"#16e08a", ink:"#04291a"},
  catalogue: {c:"#ff5f8f", ink:"#2b0713"},
  marque:    {c:"#b188ff", ink:"#1b0b33"},
  craft:     {c:"#2fe09a", ink:"#052a1c"},
  guild:     {c:"#ffcc17", ink:"#1f1802"},
  honours:   {c:"#ff8340", ink:"#2a0f02"}
};
const BADGE_TIER_ORDER = ["steel","chrome","gold","platinum","signature"];



const BADGE_GLYPHS = {
  car:'<path d="M4.2 14.9v-1.5l1.5-3.7a2.4 2.4 0 0 1 2.2-1.5h8.2a2.4 2.4 0 0 1 2.2 1.5l1.5 3.7v1.5"/><path d="M4.2 14.9h15.6"/><path d="M7.4 10.2h9.2"/><circle cx="8.1" cy="16.2" r="1.9"/><circle cx="15.9" cy="16.2" r="1.9"/>',
  stack:'<rect x="3.2" y="5.4" width="12" height="4.2" rx="1.2"/><rect x="5.6" y="10.2" width="12" height="4.2" rx="1.2"/><rect x="8" y="15" width="12" height="4.2" rx="1.2"/>',
  grid:'<rect x="4" y="4" width="6.6" height="6.6" rx="1.4"/><rect x="13.4" y="4" width="6.6" height="6.6" rx="1.4"/><rect x="4" y="13.4" width="6.6" height="6.6" rx="1.4"/><rect x="13.4" y="13.4" width="6.6" height="6.6" rx="1.4"/>',
  ring:'<circle cx="12" cy="12" r="8.2"/><circle cx="12" cy="12" r="4.4"/><path d="M12 3.8v3"/><path d="M12 17.2v3"/><path d="M3.8 12h3"/><path d="M17.2 12h3"/>',
  nut:'<path d="M12 3.4l7.4 4.3v8.6L12 20.6 4.6 16.3V7.7z"/><circle cx="12" cy="12" r="3.3"/>',
  key:'<circle cx="8" cy="8" r="3.6"/><path d="M10.6 10.6l8 8"/><path d="M15.4 15.4l2 2"/><path d="M17.6 13.2l2.2 2.2"/>',
  spanner:'<path d="M15.6 4.4a4.6 4.6 0 0 0-5.9 5.9L4.4 15.6a1.9 1.9 0 0 0 0 2.7l1.3 1.3a1.9 1.9 0 0 0 2.7 0l5.3-5.3a4.6 4.6 0 0 0 5.9-5.9l-2.7 2.7-2.6-.7-.7-2.6z"/>',
  globe:'<circle cx="12" cy="12" r="8.2"/><path d="M3.8 12h16.4"/><ellipse cx="12" cy="12" rx="3.6" ry="8.2"/>',
  flag:'<path d="M6 20.4V4.2"/><path d="M6 5.2h10.6l-1.9 3.3 1.9 3.3H6z"/>',
  crate:'<path d="M4 7.6l8-3.4 8 3.4v8.8l-8 3.4-8-3.4z"/><path d="M4 7.6l8 3.4 8-3.4"/><path d="M12 11v8.8"/>',
  truck:'<path d="M2.8 7.4h9.6v8.4H2.8z"/><path d="M12.4 10.2h3.6l3.2 3v2.6h-6.8z"/><circle cx="7" cy="17.4" r="1.7"/><circle cx="16.4" cy="17.4" r="1.7"/>',
  shop:'<path d="M4 9.4V19h16V9.4"/><path d="M3 9.4l1.6-4.2h14.8L21 9.4a2.4 2.4 0 0 1-4.2 1.5 2.4 2.4 0 0 1-4.3 0 2.4 2.4 0 0 1-4.3 0A2.4 2.4 0 0 1 3 9.4z"/>',
  ladder:'<path d="M7.6 3.6v16.8"/><path d="M16.4 3.6v16.8"/><path d="M7.6 8h8.8"/><path d="M7.6 12h8.8"/><path d="M7.6 16h8.8"/>',
  compass:'<circle cx="12" cy="12" r="8.2"/><path d="M15.2 8.8l-1.9 4.5-4.5 1.9 1.9-4.5z"/>',
  route:'<rect x="2.8" y="7.6" width="9.4" height="8.8" rx="1.6"/><path d="M2.8 11.2h9.4"/><path d="M15.4 12h5.4"/><path d="M18 9.4L20.8 12 18 14.6"/>',
  note:'<path d="M6 3.8h8.4L18.6 8v12.2H6z"/><path d="M14.2 3.8V8h4.4"/><path d="M8.8 12.6h6.6"/><path d="M8.8 16h4.4"/>',
  barcode:'<path d="M4 5.4v13.2"/><path d="M7 5.4v13.2"/><path d="M9.6 5.4v13.2"/><path d="M13 5.4v13.2"/><path d="M15.4 5.4v13.2"/><path d="M18 5.4v13.2"/><path d="M20.4 5.4v13.2"/>',
  seal:'<circle cx="12" cy="10" r="6"/><path d="M9.4 10.2l1.9 1.9 3.5-3.7"/><path d="M8.6 15.2l-1.2 5 4.6-2.2 4.6 2.2-1.2-5"/>',
  quill:'<path d="M4.4 19.6c5.6-.6 9-3 11.4-6.4 2-2.8 2.6-6 2.6-9-3.6 1.2-7 2.6-9.6 5.2-2.2 2.2-3.4 5-4.4 10.2z"/><path d="M4.4 19.6l6.2-6.2"/>',
  laurel:'<path d="M12 20.4c-4-1.6-6.2-5-6.2-9 0-3 1.2-5.6 2.6-7.4 1.4 2.2 2 4.6 2 7"/><path d="M12 20.4c4-1.6 6.2-5 6.2-9 0-3-1.2-5.6-2.6-7.4-1.4 2.2-2 4.6-2 7"/><path d="M12 13.6v6.8"/>',
  anvil:'<path d="M3.6 8.6h9.8v1.2c0 1.5 1.4 2.3 3.3 2.3h3.7c-.8 2.6-3.2 4.3-6.2 4.3H9.2c-3.1 0-5.6-1.9-5.6-4.6z"/><path d="M9.6 16.4v1.6H6.2v2.2h11.6v-2.2h-3.4v-1.6"/>',
  spark:'<path d="M12 3.2l2.2 6.6 6.6 2.2-6.6 2.2L12 20.8l-2.2-6.6L3.2 12l6.6-2.2z"/>',
  shield:'<path d="M12 3.6l7 2.6v5.4c0 4.4-3 7.6-7 9-4-1.4-7-4.6-7-9V6.2z"/>',
  pin:'<path d="M12 21c4-4.4 6.2-7.6 6.2-10.6A6.2 6.2 0 0 0 5.8 10.4C5.8 13.4 8 16.6 12 21z"/><circle cx="12" cy="10.4" r="2.4"/>',
  clock:'<circle cx="12" cy="12" r="8.2"/><path d="M12 7.2V12l3.2 2"/>',
  heart2:'<path d="M12 19.6C6.6 16 4 13.2 4 10.2A3.9 3.9 0 0 1 12 8a3.9 3.9 0 0 1 8 2.2c0 3-2.6 5.8-8 9.4z"/>',
  bookmark:'<path d="M6.4 3.8h11.2v16.4L12 16.4l-5.6 3.8z"/>',
  gauge:'<path d="M3.8 17.4a8.2 8.2 0 1 1 16.4 0"/><path d="M12 17.4l4.4-5.6"/><circle cx="12" cy="17.4" r="1.3"/>'
};

var _bArtId = 0;


const BADGE_FACE = {"series-half-1":"\u00bd", "series-3q-1":"\u00be"};
function badgeFace(def){
  if(def.manual) return null;                       
  if(BADGE_FACE[def.id] !== undefined) return BADGE_FACE[def.id];
  const t = def.target;
  if(!(t > 0)) return null;
  if(t >= 100000) return null;
  if(t >= 1000) return (t / 1000) + "K";
  return String(t);
}



function badgeArt(def, st, size){
  const t = BADGE_TIERS[def.tier] || BADGE_TIERS.steel;
  const en = BADGE_ENAMEL[def.cat] || BADGE_ENAMEL.size;
  const earned = !!(st && st.earned);
  const id = "bg" + (++_bArtId);
  const glyph = BADGE_GLYPHS[def.glyph] || BADGE_GLYPHS.car;
  const face = badgeFace(def);
  

  const _bw = face ? (face.length >= 4 ? 30 : face.length === 3 ? 27 : 24) : 0;
  

  const hex = def.cat !== "honours";

  

  const rimA = earned ? t.a : "#3a4150", rimB = earned ? t.b : "#20242c",
        rimE = earned ? t.e : "#4b5464";
  const faceA = earned ? "#2b3038" : "#191d24", faceB = earned ? "#0a0c10" : "#101318";
  const enC  = earned ? en.c : "#2a313c";
  const enInk = earned ? en.ink : "#78838f";
  const gl   = earned ? "#ffffff" : "#7b8598";

  

  const shape = hex
    ? '<polygon points="60,3 109.3,31.5 109.3,88.5 60,117 10.7,88.5 10.7,31.5"'
    : '<circle cx="60" cy="60" r="56"';
  const shapeIn = hex
    ? '<polygon points="60,14 100.4,37.3 100.4,82.7 60,106 19.6,82.7 19.6,37.3"'
    : '<circle cx="60" cy="60" r="46.5"';
  const dimples = hex
    ? [[60,10.5],[102.6,35.2],[102.6,84.8],[60,109.5],[17.4,84.8],[17.4,35.2]]
    : [];

  return '<svg class="bsvg" viewBox="0 0 120 120" width="' + (size||104) + '" height="' + (size||104) + '" '
   + 'role="img" aria-hidden="true" focusable="false">'
   + '<defs>'
   

   + '<linearGradient id="' + id + 'r" x1="0.18" y1="0" x2="0.82" y2="1">'
   +   '<stop offset="0" stop-color="' + rimE + '"/>'
   +   '<stop offset="0.28" stop-color="' + rimA + '"/>'
   +   '<stop offset="0.54" stop-color="' + rimB + '"/>'
   +   '<stop offset="0.78" stop-color="' + rimA + '"/>'
   +   '<stop offset="1" stop-color="' + rimE + '"/></linearGradient>'
   + '<radialGradient id="' + id + 'f" cx="0.34" cy="0.26" r="0.92">'
   +   '<stop offset="0" stop-color="' + faceA + '"/>'
   +   '<stop offset="1" stop-color="' + faceB + '"/></radialGradient>'
   + '<linearGradient id="' + id + 's" x1="0" y1="1" x2="0.6" y2="0">'
   +   '<stop offset="0" stop-color="#ffffff" stop-opacity="0"/>'
   +   '<stop offset="1" stop-color="#ffffff" stop-opacity="' + (earned ? "0.16" : "0.04") + '"/></linearGradient>'
   + '<clipPath id="' + id + 'c">' + shapeIn + '/></clipPath>'
   + '</defs>'
   + shape + ' fill="url(#' + id + 'r)"/>'
   + shape + ' fill="none" stroke="' + rimE + '" stroke-opacity="' + (earned ? "0.55" : "0.25") + '" stroke-width="1"/>'
   + shapeIn + ' fill="url(#' + id + 'f)"/>'
    
   + '<g clip-path="url(#' + id + 'c)">'
   +   '<polygon points="-6,92 126,26 126,52 -6,118" fill="url(#' + id + 's)"/>'
   + '</g>'
   + dimples.map(pt => '<circle cx="' + pt[0] + '" cy="' + pt[1] + '" r="2.3" fill="'
       + (earned ? "#0b0d11" : "#12151a") + '" opacity="0.8"/>').join("")
   + shapeIn + ' fill="none" stroke="#000000" stroke-opacity="0.45" stroke-width="1.4"/>'
   + (face
      ? '<g transform="translate(46 20) scale(1.17)" fill="none" stroke="' + gl + '" '
        + 'stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" '
        + 'opacity="' + (earned ? "0.95" : "0.5") + '">' + glyph + '</g>'
        + '<rect x="' + (60 - _bw) + '" y="62" width="' + (_bw * 2) + '" height="24" rx="12" '
        + 'fill="' + enC + '"/>'
        + '<rect x="' + (60 - _bw) + '" y="62" width="' + (_bw * 2) + '" height="24" rx="12" '
        + 'fill="none" stroke="#ffffff" stroke-opacity="' + (earned ? "0.32" : "0.1") + '" stroke-width="1"/>'
        + '<text x="60" y="79" text-anchor="middle" fill="' + enInk + '" '
        + 'font-family="\'JetBrains Mono\', ui-monospace, monospace" font-size="17" '
        + 'font-weight="700" letter-spacing="-0.5">' + esc(face) + '</text>'
      : '<circle cx="60" cy="60" r="27" fill="' + enC + '" opacity="' + (earned ? "0.92" : "1") + '"/>'
        + '<circle cx="60" cy="60" r="27" fill="none" stroke="#ffffff" stroke-opacity="'
        + (earned ? "0.3" : "0.08") + '" stroke-width="1"/>'
        + '<g transform="translate(36 36) scale(2)" fill="none" stroke="' + enInk + '" '
        + 'stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">' + glyph + '</g>')
   + '</svg>';
}



 
const BADGE_MIN_LINE = 12;


var _bctx = null, _bstate = null;
function clearBadgeCache(){ _bctx = null; _bstate = null; }



const BADGE_ACT_KEY = "m164-acts";
function badgeActs(){
  try{ const o = JSON.parse(localStorage.getItem(BADGE_ACT_KEY) || "{}");
       return (o && typeof o === "object") ? o : {}; }catch(e){ return {}; }
}
function badgeAct(key, value){
  const o = badgeActs();
  if(Array.isArray(o[key]) || value === undefined){
    const set = new Set(Array.isArray(o[key]) ? o[key] : []);
    if(value !== undefined) set.add(value);
    o[key] = [...set];
  } else if(typeof value === "string"){
    const set = new Set(Array.isArray(o[key]) ? o[key] : []); set.add(value); o[key] = [...set];
  } else {
    o[key] = (typeof o[key] === "number" ? o[key] : 0) + (value || 1);
  }
  try{ localStorage.setItem(BADGE_ACT_KEY, JSON.stringify(o)); }catch(e){}
  clearBadgeCache();
  if(typeof scheduleBadgeCheck === "function") scheduleBadgeCheck();
}


var BADGE_EXTRA = { subsAccepted:0, reportsAccepted:0, loaded:false };



var _bcat = null;
function badgeCatalogue(){
  if(_bcat && _bcat.n === DATA.length) return _bcat;
  const brandAll = new Map(), lineAll = new Map(), marqueAll = new Map();
  const tomRanges = new Set(), tomScales = new Set();
  let tomLV = 0;
  const bump = (m,k) => m.set(k, (m.get(k)||0)+1);
  for(let i=0;i<DATA.length;i++){
    const d = DATA[i];
    if(d.xc || d.k) continue;
    const bs = brandsOf(d);
    for(let j=0;j<bs.length;j++) bump(brandAll, bs[j]);
    if(d.br) bump(lineAll, d.br);
    if(d.m)  bump(marqueAll, d.m);
    

    if(bs.indexOf(BADGE_TOMICA) > -1){
      if(d.br) tomRanges.add(d.br);
      if(d.sc) tomScales.add(d.sc);
      if(BADGE_TOM_LV.indexOf(d.br) > -1) tomLV++;
    }
  }
  return _bcat = {n:DATA.length, brandAll, lineAll, marqueAll, tomRanges, tomScales, tomLV};
}

function badgeCtx(){
  if(_bctx) return _bctx;
  const cat = badgeCatalogue();
  const c = {
    owned:0, pieces:0, ordered:0, wanted:0, dupes:0, spares:0,
    brandOwned:new Map(), brandAll:cat.brandAll,
    lineOwned:new Map(), lineAll:cat.lineAll,
    marqueOwned:new Map(), marqueAll:cat.marqueAll,
    markets:new Set(), shops:new Set(), orders:new Set(),
    tomRanges:new Set(), tomScales:new Set(), tomLV:0,
    tomRangeAll:cat.tomRanges, tomScaleAll:cat.tomScales, tomLVAll:cat.tomLV,
    withCond:0, withNote:0, withPaid:0, ceilings:0,
    chases:0, customs:0, collabs:0, exclusives:0, bonds:0, sets:0,
    dates:[], datedOwned:0,
    rooms:0, scans:0, skins:0, exports:0
  };
  const bump = (m,k) => m.set(k, (m.get(k)||0)+1);
  for(let i=0;i<DATA.length;i++){
    const d = DATA[i];
    if(!isRelease(d) && !isCommitted(d)) continue;  
    if(isIncoming(d)) c.ordered++;
    if(d.w > 0 && !d.o) c.wanted++;
    if(d.w > 0 && d.mx != null) c.ceilings++;
    

    if(!isOwned(d)) continue;
    c.owned++;
    const q = qtyOf(d);
    c.pieces += q;
    if(q > 1){ c.dupes++; c.spares += q - 1; }
    const bs = brandsOf(d);
    for(const b of bs) bump(c.brandOwned, b);
    if(d.br) bump(c.lineOwned, d.br);
    if(d.m)  bump(c.marqueOwned, d.m);
    if(bs.indexOf(BADGE_TOMICA) > -1){
      if(d.br) c.tomRanges.add(d.br);
      if(d.sc) c.tomScales.add(d.sc);
      if(BADGE_TOM_LV.indexOf(d.br) > -1) c.tomLV++;
    }
    if(d.ex && d.ex.c && d.ex.c !== "?") c.markets.add(d.ex.c);
    if(d.ex) c.exclusives++;
    if(d.bond) c.bonds++;
    if(d.src && d.src !== "RRP") c.shops.add(String(d.src).trim().toLowerCase());
    if(d.ord && d.ord.id) c.orders.add(d.ord.id);
    if(d.c) c.withCond++;
    if(d.note && String(d.note).trim()) c.withNote++;
    

    if(paidReceipt(d) > 0) c.withPaid++;
    if(d.chase) c.chases++;
    if(d.user) c.customs++;
    if(d.cb || d.collab) c.collabs++;
    const dt = d.ord && d.ord.date;
    if(/^\d{4}-\d{2}-\d{2}$/.test(dt || "")){ c.dates.push(dt); c.datedOwned++; }
  }
  c.dates.sort();
  

  c.datesComplete = c.owned > 0 && c.datedOwned === c.owned;
  const acts = badgeActs();
  c.scans   = typeof acts.scans === "number" ? acts.scans : 0;
  c.exports = typeof acts.exports === "number" ? acts.exports : 0;
  c.rooms   = Array.isArray(acts.rooms) ? acts.rooms.length : 0;
  c.skins   = Array.isArray(acts.skins) ? acts.skins.length : 0;
  c.brandsOwnedCount  = c.brandOwned.size;
  c.linesOwnedCount   = c.lineOwned.size;
  c.marquesOwnedCount = c.marqueOwned.size;
  

  c.lineDone = 0; c.lineBest = 0; c.lineHalf = 0; c.lineThreeQ = 0;
  c.lines = [];
  for(const [ln, all] of c.lineAll){
    if(all < BADGE_MIN_LINE) continue;
    const own = c.lineOwned.get(ln) || 0;
    const pct = own / all;
    c.lines.push({line:ln, own, all, pct});
    if(pct >= 1) c.lineDone++;
    if(pct >= 0.5) c.lineHalf++;
    if(pct >= 0.75) c.lineThreeQ++;
    if(pct > c.lineBest) c.lineBest = pct;
  }
  c.lines.sort((a,b) => b.pct - a.pct || b.all - a.all);
  c.subsAccepted    = BADGE_EXTRA.subsAccepted || 0;
  c.reportsAccepted = BADGE_EXTRA.reportsAccepted || 0;
  return _bctx = c;
}



const BADGE_CATS = [
  {id:"size",      name:"The collection", blurb:"How many different cars are standing on the shelf."},
  {id:"garage",    name:"The garage",     blurb:"Copies, orders and the counters you buy across."},
  {id:"range",     name:"Range",          blurb:"How widely the collection reaches."},
  {id:"series",    name:"Series",         blurb:"Finishing what a maker numbered."},
  {id:"catalogue", name:"Catalogues",     blurb:"Depth inside one maker's own range."},
  {id:"marque",    name:"Marques",        blurb:"The car makers themselves, not the model makers."},
  {id:"craft",     name:"Record keeping", blurb:"Looking after the record as well as the cars."},
  {id:"guild",     name:"Contribution",   blurb:"Catalogue work that somebody checked and accepted."},
  {id:"honours",   name:"Honours",        blurb:"Given by hand. The engine never awards these."}
];
const BADGE_CAT_NAME = {};
BADGE_CATS.forEach(c => BADGE_CAT_NAME[c.id] = c.name);

function badgeSlug(s){
  return String(s||"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"") || "x";
}
function badgeTierFor(step, steps){
  const t = ["steel","chrome","gold","platinum"];
  return t[Math.min(t.length-1, Math.round(step / Math.max(1, steps-1) * (t.length-1)))];
}

const BADGE_STATIC = [
   
  {id:"size-1",    cat:"size", tier:"steel",    glyph:"car", target:1,
   name:"First off the line", blurb:"One car marked as yours.", unit:"cars owned",
   value:c=>c.owned, dated:true},
  {id:"size-10",   cat:"size", tier:"steel",    glyph:"car", target:10,
   name:"Ten on the shelf", blurb:"Ten different cars in the collection.", unit:"cars owned",
   value:c=>c.owned, dated:true},
  {id:"size-25",   cat:"size", tier:"chrome",   glyph:"car", target:25,
   name:"Quarter century", blurb:"Twenty-five different cars.", unit:"cars owned",
   value:c=>c.owned, dated:true},
  {id:"size-50",   cat:"size", tier:"chrome",   glyph:"car", target:50,
   name:"Half hundred", blurb:"Fifty different cars.", unit:"cars owned",
   value:c=>c.owned, dated:true},
  {id:"size-100",  cat:"size", tier:"gold",     glyph:"grid", target:100,
   name:"Century shelf", blurb:"A hundred different cars.", unit:"cars owned",
   value:c=>c.owned, dated:true},
  {id:"size-250",  cat:"size", tier:"gold",     glyph:"grid", target:250,
   name:"Deep stock", blurb:"Two hundred and fifty different cars.", unit:"cars owned",
   value:c=>c.owned, dated:true},
  {id:"size-500",  cat:"size", tier:"platinum", glyph:"stack", target:500,
   name:"Five hundred strong", blurb:"Five hundred different cars.", unit:"cars owned",
   value:c=>c.owned, dated:true},
  {id:"size-1000", cat:"size", tier:"platinum", glyph:"stack", target:1000,
   name:"Four figures", blurb:"A thousand different cars.", unit:"cars owned",
   value:c=>c.owned, dated:true},

   
  {id:"garage-pieces-100", cat:"garage", tier:"chrome", glyph:"crate", target:100,
   name:"Hundred pieces", blurb:"A hundred models counted copy by copy, not row by row.",
   unit:"pieces", value:c=>c.pieces},
  {id:"garage-pieces-500", cat:"garage", tier:"platinum", glyph:"crate", target:500,
   name:"Five hundred pieces", blurb:"Every copy of every car, five hundred of them.",
   unit:"pieces", value:c=>c.pieces},
  {id:"garage-dupe-1",  cat:"garage", tier:"steel", glyph:"stack", target:1,
   name:"Spare copy", blurb:"A second copy of a car you already had.",
   unit:"cars held more than once", value:c=>c.dupes},
  {id:"garage-dupe-10", cat:"garage", tier:"gold", glyph:"stack", target:10,
   name:"Ten spares", blurb:"Ten cars held more than once.",
   unit:"cars held more than once", value:c=>c.dupes},
  {id:"garage-order-1",  cat:"garage", tier:"steel", glyph:"truck", target:1,
   name:"First order logged", blurb:"One purchase recorded against an order.",
   unit:"orders on file", value:c=>c.orders.size},
  {id:"garage-order-10", cat:"garage", tier:"chrome", glyph:"truck", target:10,
   name:"Ten orders logged", blurb:"Ten separate orders on file.",
   unit:"orders on file", value:c=>c.orders.size},
  {id:"garage-order-50", cat:"garage", tier:"platinum", glyph:"truck", target:50,
   name:"Fifty orders logged", blurb:"Fifty separate orders on file.",
   unit:"orders on file", value:c=>c.orders.size},
  {id:"garage-shop-3",  cat:"garage", tier:"steel", glyph:"shop", target:3,
   name:"Three counters", blurb:"Cars bought from three different shops.",
   unit:"shops on file", value:c=>c.shops.size},
  {id:"garage-shop-8",  cat:"garage", tier:"gold", glyph:"shop", target:8,
   name:"Eight counters", blurb:"Cars bought from eight different shops.",
   unit:"shops on file", value:c=>c.shops.size},
  {id:"garage-incoming-5", cat:"garage", tier:"chrome", glyph:"route", target:5,
   name:"Five in transit", blurb:"Five cars on the way at the same time.",
   unit:"cars on order", value:c=>c.ordered},

   
  {id:"range-cat-3",  cat:"range", tier:"steel", glyph:"grid", target:3,
   name:"Three catalogues", blurb:"Cars from three different model makers.",
   unit:"catalogues", value:c=>c.brandsOwnedCount},
  {id:"range-cat-6",  cat:"range", tier:"chrome", glyph:"grid", target:6,
   name:"Six catalogues", blurb:"Cars from six different model makers.",
   unit:"catalogues", value:c=>c.brandsOwnedCount},
  {id:"range-cat-10", cat:"range", tier:"platinum", glyph:"grid", target:10,
   name:"Ten catalogues", blurb:"Cars from ten different model makers.",
   unit:"catalogues", value:c=>c.brandsOwnedCount},
  {id:"range-line-5",  cat:"range", tier:"steel", glyph:"ladder", target:5,
   name:"Five series", blurb:"Cars from five different series.",
   unit:"series", value:c=>c.linesOwnedCount},
  {id:"range-line-15", cat:"range", tier:"gold", glyph:"ladder", target:15,
   name:"Fifteen series", blurb:"Cars from fifteen different series.",
   unit:"series", value:c=>c.linesOwnedCount},
  {id:"range-marque-10", cat:"range", tier:"steel", glyph:"nut", target:10,
   name:"Ten marques", blurb:"Ten different car makers represented.",
   unit:"marques", value:c=>c.marquesOwnedCount},
  {id:"range-marque-25", cat:"range", tier:"chrome", glyph:"nut", target:25,
   name:"Twenty-five marques", blurb:"Twenty-five different car makers.",
   unit:"marques", value:c=>c.marquesOwnedCount},
  {id:"range-marque-50", cat:"range", tier:"platinum", glyph:"nut", target:50,
   name:"Fifty marques", blurb:"Fifty different car makers.",
   unit:"marques", value:c=>c.marquesOwnedCount},
  {id:"range-market-3", cat:"range", tier:"chrome", glyph:"globe", target:3,
   name:"Three markets", blurb:"Exclusives from three different markets.",
   unit:"markets", value:c=>c.markets.size},
  {id:"range-market-6", cat:"range", tier:"platinum", glyph:"globe", target:6,
   name:"Six markets", blurb:"Exclusives from six different markets.",
   unit:"markets", value:c=>c.markets.size},
  {id:"range-exc-10", cat:"range", tier:"chrome", glyph:"pin", target:10,
   name:"Ten exclusives", blurb:"Ten cars that were limited to one market or event.",
   unit:"exclusives", value:c=>c.exclusives},
  {id:"range-chase-1", cat:"range", tier:"gold", glyph:"spark", target:1,
   name:"Found a chase", blurb:"A chase car in the collection.",
   unit:"chase cars", value:c=>c.chases},
  {id:"range-collab-5", cat:"range", tier:"chrome", glyph:"nut", target:5,
   name:"Five collaborations", blurb:"Five releases made with another maker, a shop or an event.",
   unit:"collaborations", value:c=>c.collabs},

   
  {id:"series-half-1", cat:"series", tier:"steel", glyph:"ring", target:50,
   name:"Halfway through a series", blurb:"Half of one series on the shelf.",
   unit:"% of your best series", value:c=>Math.floor(c.lineBest*100)},
  {id:"series-3q-1", cat:"series", tier:"chrome", glyph:"ring", target:75,
   name:"Three quarters", blurb:"Three quarters of one series on the shelf.",
   unit:"% of your best series", value:c=>Math.floor(c.lineBest*100)},
  {id:"series-done-1", cat:"series", tier:"gold", glyph:"seal", target:1,
   name:"Series complete", blurb:"One series finished, every car on file.",
   unit:"series finished", value:c=>c.lineDone},
  {id:"series-done-3", cat:"series", tier:"platinum", glyph:"seal", target:3,
   name:"Three series complete", blurb:"Three series finished.",
   unit:"series finished", value:c=>c.lineDone},

   
  {id:"craft-cond-10", cat:"craft", tier:"steel", glyph:"note", target:10,
   name:"Condition noted", blurb:"Condition recorded on ten cars.",
   unit:"cars with a condition", value:c=>c.withCond},
  {id:"craft-cond-100", cat:"craft", tier:"gold", glyph:"note", target:100,
   name:"Condition throughout", blurb:"Condition recorded on a hundred cars.",
   unit:"cars with a condition", value:c=>c.withCond},
  {id:"craft-paid-25", cat:"craft", tier:"steel", glyph:"bookmark", target:25,
   name:"Receipts kept", blurb:"A receipt on file for twenty-five cars.",
   unit:"cars with a receipt", value:c=>c.withPaid},
  {id:"craft-paid-150", cat:"craft", tier:"gold", glyph:"bookmark", target:150,
   name:"Books in order", blurb:"A receipt on file for a hundred and fifty cars.",
   unit:"cars with a receipt", value:c=>c.withPaid},
  {id:"craft-note-5", cat:"craft", tier:"steel", glyph:"quill", target:5,
   name:"Margin notes", blurb:"A note of your own on five cars.",
   unit:"cars with a note", value:c=>c.withNote},
  {id:"craft-want-10", cat:"craft", tier:"steel", glyph:"heart2", target:10,
   name:"A want list", blurb:"Ten cars on the want list.",
   unit:"cars wanted", value:c=>c.wanted},
  {id:"craft-ceiling-5", cat:"craft", tier:"chrome", glyph:"gauge", target:5,
   name:"Ceilings set", blurb:"The most you will pay, set on five wanted cars.",
   unit:"ceilings set", value:c=>c.ceilings},
  {id:"craft-scan-1", cat:"craft", tier:"steel", glyph:"barcode", target:1,
   name:"First scan", blurb:"A car found by the barcode on its blister.",
   unit:"scans", value:c=>c.scans},
  {id:"craft-scan-25", cat:"craft", tier:"chrome", glyph:"barcode", target:25,
   name:"Scanner hand", blurb:"Twenty-five barcodes read.",
   unit:"scans", value:c=>c.scans},
  {id:"craft-rooms-8", cat:"craft", tier:"steel", glyph:"compass", target:8,
   name:"Full tour", blurb:"Every room in the application opened at least once.",
   unit:"rooms visited", value:c=>c.rooms},
  {id:"craft-custom-1", cat:"craft", tier:"chrome", glyph:"spanner", target:1,
   name:"Off catalogue", blurb:"A car added by hand that the catalogue did not have.",
   unit:"cars you added", value:c=>c.customs},

   
  {id:"guild-sub-1", cat:"guild", tier:"steel", glyph:"quill", target:1,
   name:"First find accepted", blurb:"A missing car you reported was checked and added.",
   unit:"accepted submissions", value:c=>c.subsAccepted, needsAccount:true},
  {id:"guild-sub-5", cat:"guild", tier:"chrome", glyph:"quill", target:5,
   name:"Five finds accepted", blurb:"Five missing cars you reported were added.",
   unit:"accepted submissions", value:c=>c.subsAccepted, needsAccount:true},
  {id:"guild-sub-20", cat:"guild", tier:"platinum", glyph:"quill", target:20,
   name:"Twenty finds accepted", blurb:"Twenty missing cars you reported were added.",
   unit:"accepted submissions", value:c=>c.subsAccepted, needsAccount:true},
  {id:"guild-fix-1", cat:"guild", tier:"steel", glyph:"seal", target:1,
   name:"First correction accepted", blurb:"A mistake you reported was checked and fixed.",
   unit:"accepted corrections", value:c=>c.reportsAccepted, needsAccount:true},
  {id:"guild-fix-5", cat:"guild", tier:"gold", glyph:"seal", target:5,
   name:"Five corrections accepted", blurb:"Five mistakes you reported were fixed.",
   unit:"accepted corrections", value:c=>c.reportsAccepted, needsAccount:true},

  

  {id:"honours-founder", cat:"honours", tier:"signature", glyph:"anvil", target:1,
   name:"Founder", blurb:"Here before the application had a front door.",
   unit:"", value:()=>0, manual:true},
  {id:"honours-early", cat:"honours", tier:"signature", glyph:"laurel", target:1,
   name:"Founding Collector", blurb:"One of the founding members of MYMINI164, who joined in its first days.",
   unit:"", value:()=>0, manual:true},
  {id:"honours-tester", cat:"honours", tier:"signature", glyph:"shield", target:1,
   name:"First tester", blurb:"Broke it early so nobody else had to.",
   unit:"", value:()=>0, manual:true},
  {id:"honours-curator", cat:"honours", tier:"signature", glyph:"key", target:1,
   name:"Curator", blurb:"Sustained work on the shared catalogue.",
   unit:"", value:()=>0, manual:true}
];



const BADGE_TOM_RANGE  = [{n:3,t:"steel"},{n:6,t:"chrome"},{n:10,t:"gold"}];
const BADGE_TOM_SCALE  = [{n:3,t:"steel"},{n:6,t:"chrome"},{n:10,t:"platinum"}];
const BADGE_TOM_LVSTEP = [{n:10,t:"steel"},{n:50,t:"chrome"},{n:150,t:"gold"},{n:400,t:"platinum"}];

function badgeTomica(c){
  const out = [];
  const ranges = c.tomRangeAll ? c.tomRangeAll.size : 0;
  const scales = c.tomScaleAll ? c.tomScaleAll.size : 0;
  if(!ranges) return out;
  for(const s of BADGE_TOM_RANGE){
    if(ranges < s.n) continue;
    out.push({
      id:"tom-range-" + s.n, cat:"range", tier:s.t, glyph:"ladder", target:s.n,
      name:"Tomica · " + s.n + " ranges",
      blurb:"A car from " + s.n + " different Tomica ranges. Tomica is not one line: "
        + "there are " + ranges + " on file here, from the numbered mainline to Limited "
        + "Vintage, and two different companies make them.",
      unit:"Tomica ranges owned from", group:"Tomica",
      value:x => x.tomRanges.size
    });
  }
  for(const s of BADGE_TOM_SCALE){
    if(scales < s.n) continue;
    out.push({
      id:"tom-scale-" + s.n, cat:"range", tier:s.t, glyph:"globe", target:s.n,
      name:"Box scale · " + s.n,
      blurb:"Tomica models at " + s.n + " different stated scales. Tomica is built to "
        + "fill the box rather than to one ratio, so the catalogue runs from about 1/50 "
        + "to past 1/150; " + scales + " different scales are stated on file.",
      unit:"stated Tomica scales owned", group:"Tomica",
      value:x => x.tomScales.size
    });
  }
  if(c.tomLVAll >= BADGE_TOM_LVSTEP[0].n){
    for(const s of BADGE_TOM_LVSTEP){
      if(c.tomLVAll < s.n) continue;
      out.push({
        id:"tom-lv-" + s.n, cat:"catalogue", tier:s.t, glyph:"seal", target:s.n,
        name:"Limited Vintage · " + s.n,
        blurb:s.n + " from Limited Vintage and Limited Vintage NEO together, the only "
          + "part of Tomica that is a true 1/64 throughout. " + c.tomLVAll.toLocaleString()
          + " are on file.",
        unit:"Limited Vintage cars owned", group:"Tomica",
        value:x => x.tomLV
      });
    }
  }
  return out;
}



const BADGE_BRAND_STEPS  = [{n:5,t:"steel"},{n:25,t:"chrome"},{n:100,t:"gold"},{n:300,t:"platinum"}];
const BADGE_MARQUE_STEPS = [{n:3,t:"steel"},{n:10,t:"chrome"},{n:25,t:"gold"},{n:60,t:"platinum"}];
const BADGE_MARQUE_SHOWN = 10;   

function badgeDynamic(c){
  const out = [];
  for(const [b, all] of c.brandAll){
    if(all < BADGE_BRAND_STEPS[0].n) continue;
    for(const s of BADGE_BRAND_STEPS){
      if(all < s.n) continue;
      out.push({
        id:"cat-" + badgeSlug(b) + "-" + s.n, cat:"catalogue", tier:s.t, glyph:"grid",
        target:s.n, name:b + " · " + s.n,
        blurb:s.n + " cars from the " + b + " catalogue, which has " + all.toLocaleString() + " on file.",
        unit:b + " cars owned", group:b,
        value:x => x.brandOwned.get(b) || 0
      });
    }
  }
  

  const owned = [], spare = [];
  for(const [m, all] of c.marqueAll){
    if(!m || m === "Other" || all < BADGE_MARQUE_STEPS[0].n) continue;
    ((c.marqueOwned.get(m) || 0) > 0 ? owned : spare).push([m, all]);
  }
  spare.sort((a,b) => b[1] - a[1]);
  const marques = owned.concat(spare.slice(0, BADGE_MARQUE_SHOWN));
  for(const [m, all] of marques){
    for(const s of BADGE_MARQUE_STEPS){
      if(all < s.n) continue;
      out.push({
        id:"mq-" + badgeSlug(m) + "-" + s.n, cat:"marque", tier:s.t, glyph:"nut",
        target:s.n, name:m + " · " + s.n,
        blurb:s.n + " " + m + " models, out of " + all.toLocaleString() + " in the catalogue.",
        unit:m + " owned", group:m,
        value:x => x.marqueOwned.get(m) || 0
      });
    }
  }
  

  for(const L of c.lines){
    if(!L.own) continue;
    const t = L.all >= 200 ? "platinum" : L.all >= 75 ? "gold" : L.all >= 25 ? "chrome" : "steel";
    out.push({
      id:"ser-" + badgeSlug(L.line), cat:"series", tier:t, glyph:"seal",
      target:L.all, name:L.line + " complete",
      blurb:"Every one of the " + L.all.toLocaleString() + " " + L.line + " releases on file.",
      unit:L.line + " cars owned", group:L.line,
      value:x => x.lineOwned.get(L.line) || 0
    });
  }
  return out;
}



function badgeState(){
  if(_bstate) return _bstate;
  const c = badgeCtx();
   
  if(BADGE_NOBODY) return _bstate = {defs:[], by:{}, list:[], fams:[], famBy:{}, famOf:{}, ctx:c};
  const defs = BADGE_STATIC.concat(badgeDynamic(c), badgeTomica(c));
  const by = {}, list = [];
  for(const d of defs){
    let v = 0;
    try{ v = Math.max(0, Number(d.value(c)) || 0); }catch(e){ v = 0; }
    const held = BADGES[d.id];
    

    const earned = !!held || (d.manual ? false : v >= d.target);
    const st = {def:d, value:v, target:d.target, earned:earned,
                pct: d.target ? Math.min(1, v / d.target) : 0,
                held: held || null};
    by[d.id] = st; list.push(st);
  }
  const F = badgeBuildFams(list);
  return _bstate = {defs, by, list, fams:F.fams, famBy:F.famBy, famOf:F.famOf, ctx:c};
}



const BADGE_FAM_STATIC = /^(size|garage-pieces|garage-dupe|garage-order|garage-shop|range-cat|range-line|range-marque|range-market|series-done|craft-cond|craft-paid|craft-scan|guild-sub|guild-fix)-\d+$/;
const BADGE_FAM_NAMES = {
  "size":"Cars on the shelf", "garage-pieces":"Pieces counted", "garage-dupe":"Spare copies",
  "garage-order":"Orders logged", "garage-shop":"Shops bought from",
  "range-cat":"Catalogues collected", "range-line":"Series reached", "range-marque":"Marques",
  "range-market":"Markets", "series-pct":"Series progress", "series-done":"Series complete",
  "craft-cond":"Condition noted", "craft-paid":"Receipts kept", "craft-scan":"Barcode scans",
  "guild-sub":"Finds accepted", "guild-fix":"Corrections accepted",
  "tom-range":"Tomica ranges", "tom-scale":"Tomica box scales", "tom-lv":"Limited Vintage"
};


function badgeFamKey(id){
  id = String(id || "");
  let m = /^((?:cat|mq)-.+)-\d+$/.exec(id); if(m) return m[1];
  m = /^(tom-(?:range|scale|lv))-\d+$/.exec(id); if(m) return m[1];
  if(id === "series-half-1" || id === "series-3q-1") return "series-pct";
  m = BADGE_FAM_STATIC.exec(id); if(m) return m[1];
  return id;
}
function badgeMetalName(t){ return (BADGE_TIERS[t] || {}).name || String(t || ""); }
 
function badgeFamSteps(key){
  if(/^cat-/.test(key)) return BADGE_BRAND_STEPS;
  if(/^mq-/.test(key)) return BADGE_MARQUE_STEPS;
  if(key === "tom-range") return BADGE_TOM_RANGE;
  if(key === "tom-scale") return BADGE_TOM_SCALE;
  if(key === "tom-lv") return BADGE_TOM_LVSTEP;
  return BADGE_STATIC.filter(d => badgeFamKey(d.id) === key)
           .sort((a,b) => a.target - b.target).map(d => ({n:d.target, t:d.tier, id:d.id}));
}
 
function badgeLevelOf(id){
  id = String(id || "");
  const key = badgeFamKey(id);
  if(key === id) return -1;
  const steps = badgeFamSteps(key);
  const m = /-(\d+)$/.exec(id);
  for(let i = 0; i < steps.length; i++){
    if(steps[i].id ? steps[i].id === id : (m && steps[i].n === +m[1])) return i;
  }
  return -1;
}
function badgeSlugWords(s){
  return String(s || "").replace(/^(?:cat|mq)-/, "").replace(/[-_]+/g, " ").trim()
    .replace(/\b[a-z]/g, c => c.toUpperCase());
}
 
function badgeNameFromSlug(key){
  try{
    const c = badgeState().ctx;
    const m = /^(cat|mq)-(.+)$/.exec(key); if(!m) return "";
    const src = m[1] === "cat" ? c.brandAll : c.marqueAll;
    for(const k of src.keys()) if(badgeSlug(k) === m[2]) return k;
  }catch(e){}
  return "";
}
 
function badgeFamBase(key, fallbackName){
  if(BADGE_FAM_NAMES[key]) return BADGE_FAM_NAMES[key];
  const M = "(?:" + Object.keys(BADGE_TIERS).map(badgeMetalName).join("|") + ")";
  const fb = String(fallbackName || "").replace(/\s*\u00b7\s*\d+\s*$/, "")
    .replace(new RegExp("^" + M + "\\s+", "i"), "").replace(new RegExp("\\s*\u00b7\\s*" + M + "$", "i"), "").trim();
  if(fb && !/^(?:cat|mq|tom|size|garage|range|series|craft|guild|honours)-/.test(fb)) return fb;
  return badgeNameFromSlug(key) || badgeSlugWords(key) || "Badge";
}


function badgeFamTitle(key, base, metal, levelled){
  if(!levelled || !metal) return base;
  return /^(?:cat|mq)-/.test(key) ? metal + " " + base : base + " \u00b7 " + metal;
}


function badgeSynthDef(id, tier, name){
  const key = badgeFamKey(id);
  const exact = BADGE_STATIC.find(d => d.id === id);
  if(exact) return exact;
  const steps = badgeFamSteps(key), i = badgeLevelOf(id);
  const n = i >= 0 && steps[i] ? steps[i].n : (+(/-(\d+)$/.exec(String(id))||[])[1] || 1);
  const t = (i >= 0 && steps[i] && steps[i].t) || tier || "steel";
  const cat = /^mq-/.test(key) ? "marque" : /^tom-range|^tom-scale/.test(key) ? "range" : "catalogue";
  const glyph = /^mq-/.test(key) ? "nut" : key === "tom-range" ? "ladder" : key === "tom-scale" ? "globe"
              : /^cat-/.test(key) ? "grid" : "seal";
  return {id:id, cat:cat, tier:t, glyph:glyph, target:n,
          name:badgeFamBase(key, name), blurb:"", unit:"", value:() => 0};
}


function badgeEventInfo(id, name, tier){
  const key = badgeFamKey(id), levelled = key !== String(id);
  const lv = badgeLevelOf(id);
  const steps = badgeFamSteps(key);
  const t = (lv >= 0 && steps[lv] && steps[lv].t) || tier || "";
  let base = null;
  try{ const f = badgeState().famBy[key]; if(f) base = f.base; }catch(e){}
  if(!base){
    const sd = BADGE_STATIC.find(d => d.id === String(id));
    base = levelled ? badgeFamBase(key, name) : (name || (sd && sd.name) || badgeSlugWords(id) || "Badge");
  }
  const metal = badgeMetalName(t);
  return {key:key, levelled:levelled, level:lv, tier:t, metal:metal, base:base,
          title:badgeFamTitle(key, base, metal, levelled)};
}
function badgeEventParts(id, name, tier, upgraded, third){
  const i = badgeEventInfo(id, name, tier);
  const up = i.levelled && ((typeof upgraded === "boolean") ? upgraded : i.level > 0);
  if(up) return third ? {pre:"upgraded their ", bold:i.base, post:" badge to " + i.metal}
                      : {pre:"Your ", bold:i.base, post:" badge upgraded to " + i.metal};
  return third ? {pre:"earned the ", bold:i.title, post:" badge"}
               : {pre:"You earned the ", bold:i.title, post:" badge"};
}
function badgeEventText(id, name, tier, upgraded, third){
  const p = badgeEventParts(id, name, tier, upgraded, third);
  return p.pre + p.bold + p.post;
}
 
function badgeFamRows(rows, idKey){
  idKey = idKey || "badge_id";
  const by = {}, out = [];
  for(const r of (rows || [])){
    const k = badgeFamKey(r[idKey]);
    const at = by[k];
    if(!at){ by[k] = {row:r, level:badgeLevelOf(r[idKey]), n:1, key:k}; out.push(by[k]); }
    else{
      at.n++;
      const lv = badgeLevelOf(r[idKey]);
      if(lv > at.level){ at.row = r; at.level = lv; }
    }
  }
  return out;
}

 
function badgeBuildFams(list){
  const fams = [], famBy = {}, famOf = {};
  for(const st of list){
    const key = badgeFamKey(st.def.id);
    let f = famBy[key];
    if(!f){ f = famBy[key] = {key:key, levels:[], cat:st.def.cat, levelled:key !== st.def.id}; fams.push(f); }
    f.levels.push(st); famOf[st.def.id] = f;
  }
  for(const f of fams){
    f.levels.sort((a,b) => a.target - b.target);
    let ci = -1;
    f.levels.forEach((x, i) => { if(x.earned) ci = i; });
    const first = f.levels[0];
    f.cur = ci >= 0 ? f.levels[ci] : null;
    f.next = f.levels[ci + 1] || null;
    f.earned = !!f.cur;
    f.maxed = f.levelled && f.earned && !f.next;
    f.lv = ci + 1;                       
    f.count = f.levels.length;           
    f.manual = !!first.def.manual;
    f.value = first.value;
    f.show = f.cur || first;             
    f.def = f.show.def;
    f.pct = f.next ? Math.min(1, f.value / f.next.target) : 1;
    f.held = f.cur ? f.cur.held : null;
    f.base = f.levelled ? ((/^(?:cat|mq)-/.test(f.key) ? first.def.group : null) || badgeFamBase(f.key, first.def.name))
                        : first.def.name;
    f.metal = f.cur ? badgeMetalName(f.cur.def.tier) : "";
    f.title = badgeFamTitle(f.key, f.base, f.metal, f.levelled);
  }
  return {fams:fams, famBy:famBy, famOf:famOf};
}
 
function badgeNextLabel(f){
  if(!f.next) return "";
  if(f.cur && f.cur.def.tier === f.next.def.tier) return "level " + (f.lv + 1);
  return badgeMetalName(f.next.def.tier);
}
 
function badgeFamOf(id){
  const S = badgeState();
  return S.famBy[id] || S.famOf[id] || S.famBy[badgeFamKey(id)] || null;
}
function badgeFamsEarned(){ return badgeState().fams.filter(f => f.earned); }




const BADGE_KEY = "m164-badges";
var BADGES = {};
var BADGE_REMOTE = false;          


var BADGE_NOBODY = false;

function loadBadgesLocal(){
  

  BADGE_NOBODY = false;
  try{
    const o = JSON.parse(localStorage.getItem(BADGE_KEY) || "{}");
    BADGES = (o && typeof o === "object") ? o : {};
  }catch(e){ BADGES = {}; }
  _bstate = null;
}
function saveBadgesLocal(){
  if(BADGE_REMOTE) return;         
  try{ localStorage.setItem(BADGE_KEY, JSON.stringify(BADGES)); }catch(e){}
}


function badgeDate(def, c){
  if(!def.dated) return null;
  if(c.dates.length < def.target) return null;
  const d = c.dates[def.target - 1] || null;
  if(!d) return null;
  

  return c.datesComplete ? d : {by:d};
}




function badgesEarned(){ return badgeState().list.filter(x => x.earned); }
function badgeCount(){
  

  try{ return badgeFamsEarned().length; }
  catch(e){ return badgeLedgerFamCount(); }
}


function badgeLedgerCount(){ return BADGES ? Object.keys(BADGES).length : 0; }
 
function badgeLedgerFamCount(){
  const seen = {};
  try{ Object.keys(BADGES || {}).forEach(k => { seen[badgeFamKey(k)] = 1; }); }catch(e){}
  return Object.keys(seen).length;
}

var _badgeTimer = null;


var BADGE_WOKEN = false;


function wakeBadges(now){
  if(BADGE_WOKEN) return;
  BADGE_WOKEN = true;
  const finish = () => { try{ evaluateBadges({backfill: badgeLedgerCount() === 0}); }catch(e){} };
  try{ badgeCatalogue(); }catch(e){}
  if(now === true || typeof requestIdleCallback !== "function") finish();
  else requestIdleCallback(finish, {timeout:1500});
}
function scheduleBadgeCheck(){
  if(!BADGE_WOKEN) return;          
  clearTimeout(_badgeTimer);
  _badgeTimer = setTimeout(() => {
    const run = () => { try{ evaluateBadges(); }catch(e){} };
    if(typeof requestIdleCallback === "function") requestIdleCallback(run, {timeout:2000});
    else run();
  }, 400);
}



function evaluateBadges(opts){
  opts = opts || {};
  

  const first = !!opts.backfill;
  const s = badgeState();
  const fresh = [];
  

  const had = {};
  Object.keys(BADGES || {}).forEach(k => { had[badgeFamKey(k)] = true; });
  for(const st of s.list){
    if(st.def.manual) continue;               
    if(!st.earned) continue;
    if(BADGES[st.def.id]) continue;
    

    BADGES[st.def.id] = {t:st.def.tier, on:badgeDate(st.def, s.ctx),
                         at:new Date().toISOString(), by:first ? "backfill" : "engine"};
    fresh.push(st);
  }
  if(!fresh.length) return fresh;
  _bstate = null;
  saveBadgesLocal();
  if(BADGE_REMOTE) fresh.forEach(st => pushBadgeRemote(st.def.id, BADGES[st.def.id]));
  paintBadgeCount();
  

  if(!opts.silent && !first) announceBadges(fresh, had);
  

  if(!first){ try{ document.dispatchEvent(new CustomEvent("m164:badges", { detail: { badges:
    badgeCollapse(fresh, had).map(c => ({ id: c.st.def.id, tier: c.st.def.tier || "", name: c.title,
      level: c.level, upgraded: c.upgraded, how: c.upgraded ? "up" : "new", fam: c.key })) } })); }catch(e){} }
  if(view === "badge" && typeof drawBadges === "function") drawBadges();
  return fresh;
}




function badgeCollapse(fresh, had){
  had = had || {};
  const S = badgeState(), out = [], at = {};
  for(const st of fresh){
    const key = badgeFamKey(st.def.id);
    const f = S.famBy[key];
    let c = at[key];
    if(!c){ c = at[key] = {st:st, key:key, fam:f}; out.push(c); }
    else if(st.target > c.st.target) c.st = st;
  }
  for(const c of out){
    c.level = badgeLevelOf(c.st.def.id);
    c.upgraded = !!had[c.key] && c.fam ? !!c.fam.levelled : false;
    c.title = c.fam && c.fam.levelled
      ? badgeFamTitle(c.key, c.fam.base, badgeMetalName(c.st.def.tier), true)
      : c.st.def.name;
  }
  return out;
}
function announceBadges(fresh, had){
  let host = document.getElementById("bcheer");
  if(!host){
    host = document.createElement("div");
    host.id = "bcheer"; host.className = "bcheer";
    host.setAttribute("role", "status");
    host.setAttribute("aria-live", "polite");
    document.body.appendChild(host);
  }
  const col = badgeCollapse(fresh, had);
  const c = col[0], st = c.st;
  const more = col.length > 1 ? " and " + (col.length - 1) + " more" : "";
  const p = c.fam && c.fam.levelled ? badgeEventParts(st.def.id, c.title, st.def.tier, c.upgraded) : null;
  host.innerHTML = '<div class="bcheer-art">' + badgeArt(st.def, st, 54) + '</div>'
    + '<div class="bcheer-tx"><i>' + (c.upgraded ? "Badge upgraded" : "Badge earned") + '</i><b>'
    + esc(c.upgraded ? p.pre + p.bold + p.post : c.title) + esc(more) + '</b></div>'
    + '<button type="button" class="bcheer-go" data-go="1">See it</button>'
    + '<button type="button" class="bcheer-x" aria-label="Dismiss">\u00d7</button>';
  host.classList.add("on");
  clearTimeout(host._t);
  host._t = setTimeout(() => host.classList.remove("on"), 7000);
  host.onclick = e => {
    if(e.target.closest("[data-go]")){ host.classList.remove("on"); if(typeof setView==="function") setView("badge"); }
    else if(e.target.closest(".bcheer-x")) host.classList.remove("on");
  };
}


 
async function pushBadgeRemote(id, rec){
  if(!BADGE_REMOTE || typeof AUTH !== "object" || !AUTH || !AUTH.me) return;
  try{
    await AUTH.rest("/user_badges?on_conflict=user_id,badge_id", {
      method:"POST",
      headers:{ "Prefer":"resolution=ignore-duplicates,return=minimal" },
      body: JSON.stringify({ user_id: AUTH.me.id, badge_id: id, tier: rec.t || "",
                             earned_on: (rec.on && typeof rec.on === "object") ? null : (rec.on || null),
                             earned_by_on: (rec.on && typeof rec.on === "object") ? rec.on.by : null,
                             awarded_by: (rec.by === "backfill" ? "backfill" : "engine") })
    });
  }catch(e){}
}


async function badgeSignIn(){
  if(typeof AUTH !== "object" || !AUTH || !AUTH.me) return;
  BADGE_NOBODY = false;
  BADGE_REMOTE = true;
  BADGES = {};
  try{
    

    const rows = await AUTH.restJSON(
      "/user_badges?select=badge_id,tier,earned_on,earned_by_on,awarded_by,created_at"
      + "&user_id=eq." + encodeURIComponent(AUTH.me.id));
    for(const r of (rows || [])){
      BADGES[r.badge_id] = {t:r.tier || "",
                            on: r.earned_on || (r.earned_by_on ? {by:r.earned_by_on} : null),
                            at:r.created_at || "", by:r.awarded_by || "engine"};
    }
  }catch(e){}
  await badgeLoadContributions();
  const empty = badgeLedgerCount() === 0;
  _bstate = null; _bctx = null;
  paintBadgeCount();
  

  try{ evaluateBadges({backfill: empty}); }catch(e){}
}
function badgeSignOut(){
  BADGE_REMOTE = false;
  BADGE_NOBODY = true;
  BADGES = {};
   
  try{ localStorage.removeItem(SHOWCASE_KEY); }catch(e){}
  BADGE_EXTRA = { subsAccepted:0, reportsAccepted:0, loaded:false };
  _bstate = null; _bctx = null;
  paintBadgeCount();
}


async function badgeLoadContributions(){
  if(typeof AUTH !== "object" || !AUTH || !AUTH.me) return;
  const count = async (table) => {
    try{
      

      const r = await AUTH.rest("/" + table + "?select=id&status=eq.accepted&user_id=eq."
                                + encodeURIComponent(AUTH.me.id), {
        headers:{ "Prefer":"count=exact", "Range-Unit":"items", "Range":"0-0" } });
      const cr = r.headers.get("content-range") || "";
      const m = cr.match(/\/(\d+)$/);
      if(m) return parseInt(m[1], 10) || 0;
      const rows = await r.json();
      return Array.isArray(rows) ? rows.length : 0;
    }catch(e){ return 0; }
  };
  BADGE_EXTRA.subsAccepted    = await count("catalogue_submissions");
  BADGE_EXTRA.reportsAccepted = await count("catalogue_reports");
  BADGE_EXTRA.loaded = true;
  _bctx = null; _bstate = null;
}


async function awardHonour(userId, badgeId, note){
  if(typeof AUTH !== "object" || !AUTH || !AUTH.isAdmin) throw new Error("not an admin");
  const def = BADGE_STATIC.find(d => d.id === badgeId && d.manual);
  if(!def) throw new Error("that is not an honour");
  const r = await AUTH.rest("/user_badges", {
    method:"POST", headers:{ "Prefer":"return=minimal" },
    body: JSON.stringify({ user_id:userId, badge_id:badgeId, tier:def.tier,
                           earned_on:null, awarded_by:"admin",
                           meta: note ? {note:String(note).slice(0,200)} : {} }) });
  if(!r.ok) throw new Error(await r.text());
}



const SHOWCASE_KEY = "m164-showcase";
const SHOWCASE_MAX = 3;
function showcaseIds(){
  try{
    const a = JSON.parse(localStorage.getItem(SHOWCASE_KEY) || "[]");
    return Array.isArray(a) ? a.filter(x => typeof x === "string").slice(0, SHOWCASE_MAX) : [];
  }catch(e){ return []; }
}


function showcaseKeys(){
  const out = [];
  for(const id of showcaseIds()){
    let k = badgeFamKey(id);
    try{ const f = badgeFamOf(id); if(f) k = f.key; }catch(e){}
    if(out.indexOf(k) < 0) out.push(k);
  }
  return out;
}
function showcaseToggle(id){
  const f = badgeFamOf(id);
  const key = f ? f.key : badgeFamKey(id);
  const cur = showcaseIds();
  const mine = cur.filter(x => { const g = badgeFamOf(x); return (g ? g.key : badgeFamKey(x)) === key; });
  if(mine.length){
    mine.forEach(x => cur.splice(cur.indexOf(x), 1));
  }
  else if(showcaseKeys().length >= SHOWCASE_MAX){
    if(typeof toast === "function")
      toast("Three at a time. Take one off the shelf first.");
    return false;
  }
  else cur.push(f && f.cur ? f.cur.def.id : (f ? f.levels[0].def.id : id));
  savePref(SHOWCASE_KEY, JSON.stringify(cur));
  paintBadgeProfile();
  return true;
}



var badgeFilter = "all";
const BADGE_FILTERS = [["all","Everything"],["earned","Earned"],["close","In progress"],["locked","Not started"]];

function badgeBucket(st){            
  if(st.earned) return "earned";
  if(st.pct > 0) return "close";
  return "locked";
}
function badgeWhen(st){
  const h = st.held;
  if(!h) return "";
  if(h.by === "admin") return "Given by hand";
  if(h.on && typeof h.on === "object" && h.on.by) return "Reached by " + fmtDate(h.on.by);
  if(h.on) return "Reached " + fmtDate(h.on);
   
  if(h.by === "backfill") return "Already earned when badges arrived";
  if(h.at){
    const d = new Date(h.at);
    if(!isNaN(d)) return "Earned " + fmtDate(d.toISOString().slice(0,10));
  }
  return "Date not on file";
}
function badgeNum(st){
  if(st.def.manual) return st.earned ? "Awarded" : "Not awarded";
  const v = Math.min(st.value, st.target);
  return v.toLocaleString() + " of " + st.target.toLocaleString() + (st.def.unit ? " " + st.def.unit : "");
}
function badgeShort(st){
  return Math.min(st.value, st.target).toLocaleString() + " of " + st.target.toLocaleString();
}




function badgeWhenShort(st){
  const h = st.held;
  if(!h) return "";
  if(h.by === "backfill") return "Earned earlier";
  if(h.by === "admin") return "Given by hand";
  if(h.on && typeof h.on === "object" && h.on.by) return "By " + fmtShort(h.on.by);
  if(h.on) return fmtShort(h.on);
  if(h.at){ const d = new Date(h.at); if(!isNaN(d)) return fmtShort(d.toISOString().slice(0,10)); }
  return "Date not on file";
}
function fmtShort(iso){
  const m = String(iso||"").match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if(!m) return String(iso||"");
  const MON = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  return (+m[3]) + " " + MON[+m[2]-1] + " " + m[1];
}


function badgeFamLine(f){
  if(f.manual) return f.earned ? badgeWhenShort(f.cur) : "Not awarded";
  if(!f.levelled) return f.earned ? badgeWhenShort(f.cur) : badgeShort(f.levels[0]);
  if(f.maxed) return "Maxed";
  return Math.min(f.value, f.next.target).toLocaleString() + " of " + f.next.target.toLocaleString()
       + " to " + badgeNextLabel(f);
}
function badgeFamAria(f){
  const pc = Math.round(f.pct * 100);
  let t = f.title + ". ";
  if(f.manual) t += f.earned ? "Awarded." : "Not awarded.";
  else if(!f.levelled) t += f.earned ? "Earned." : pc + " per cent of the way there.";
  else if(f.maxed) t += "Maxed. Level " + f.lv + " of " + f.count + ".";
  else if(f.earned) t += "Level " + f.lv + " of " + f.count + ". " + badgeFamLine(f) + ".";
  else t += "Not started. " + badgeFamLine(f) + ".";
  return t;
}
function badgeTile(f){
  if(!f.levels) f = badgeFamOf(f.def.id) || f;       
  const d = f.def, b = badgeBucket(f);
  const picked = showcaseKeys().indexOf(f.key) > -1;
  const bar = !f.manual && !f.maxed && (f.levelled || !f.earned);
  return '<button type="button" class="btile b-' + b + ' bt-' + d.tier + (f.levelled ? ' b-lv' : '') + '" data-badge="' + esc(f.key) + '" '
   + 'aria-label="' + esc(badgeFamAria(f)) + '">'
   + '<span class="bart">' + badgeArt(d, f.show, 104) + (picked
       ? '<span class="bstar" aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor">'
         + '<path d="M12 3.6l2.6 5.5 5.9.8-4.3 4.2 1.1 6-5.3-2.9-5.3 2.9 1.1-6L3.5 9.9l5.9-.8z"/></svg></span>'
       : '') + '</span>'
   + '<b class="bname">' + esc(f.title) + '</b>'
   + '<i class="bline">' + esc(badgeFamLine(f)) + '</i>'
   + (bar ? '<span class="bbar" role="presentation"><span style="width:' + Math.round(f.pct * 100) + '%"></span></span>' : '')
   + '</button>';
}



function openBadge(id){
  const f = badgeFamOf(id); if(!f) return;
  const d = f.def, st = f.show;
  const pc = Math.round(f.pct * 100);
  const picked = showcaseKeys().indexOf(f.key) > -1;
  const ti = document.getElementById("bdtitle");
  const bo = document.getElementById("bdbody");
  if(!ti || !bo) return;
  badgeFamCss();
  ti.textContent = f.title;
  const lead = (f.next || st).def;
  const rows = f.levelled ? f.levels.map((x, i) => {
    const on = x.earned;
    return '<li class="' + (on ? 'on' : (x === f.next ? 'nx' : '')) + '">'
      + '<span class="bl-m bt-' + x.def.tier + '"><i></i>' + esc(badgeMetalName(x.def.tier)) + '</span>'
      + '<span class="bl-n">' + x.target.toLocaleString() + '</span>'
      + '<span class="bl-w">' + (on ? esc(badgeWhenShort(x)) : (x === f.next ? 'Next' : '')) + '</span></li>';
  }).join("") : "";
  bo.innerHTML =
      '<div class="bdtop">' + badgeArt(d, st, 132) + '</div>'
    + '<p class="bdkind"><span class="bdcat bdc-' + d.cat + '">' + esc(BADGE_CAT_NAME[d.cat] || d.cat)
      + '</span><span class="bdtier">' + esc(f.levelled
          ? (f.earned ? badgeMetalName(f.cur.def.tier) + " \u00b7 level " + f.lv + " of " + f.count : "Not started")
          : (BADGE_TIERS[d.tier]||{}).name || d.tier) + '</span></p>'
    + '<p class="bdblurb">' + esc(lead.blurb) + '</p>'
    + (f.manual
       ? '<p class="bdnum">' + (f.earned ? "Awarded" : "Given by hand. The engine never awards one of these.") + '</p>'
       : f.maxed
         ? '<div class="bbar"><span style="width:100%"></span></div><p class="bdnum">Maxed \u00b7 ' + esc(badgeNum(f.cur)) + '</p>'
         : '<div class="bbar"><span style="width:' + pc + '%"></span></div>'
           + '<p class="bdnum">' + esc(f.levelled ? badgeFamLine(f) : badgeNum(st))
           + (f.earned && !f.levelled ? '' : ' \u00b7 ' + pc + '%') + '</p>')
    + (rows ? '<ol class="bdlv" aria-label="Levels">' + rows + '</ol>' : '')
    + (f.earned && !f.levelled ? '<p class="bdwhen">' + esc(badgeWhen(f.cur)) + '</p>' : '')
    + (f.earned
       ? '<button type="button" class="gobtn bdpick' + (picked ? ' on' : '') + '" data-pick="' + esc(f.key) + '">'
         + (picked ? 'Take off my profile' : 'Show on my profile') + '</button>'
       : '');
  openSheet("bd");
}


function badgeFamCss(){
  if(document.getElementById("bfam-css")) return;
  const el = document.createElement("style"); el.id = "bfam-css";
  el.textContent = ".bdlv{list-style:none;margin:14px 0 0;padding:0;display:flex;flex-direction:column;gap:6px}"
    + ".bdlv li{display:grid;grid-template-columns:1fr auto auto;gap:12px;align-items:center;padding:8px 12px;"
    + "border:1px solid var(--line);border-radius:10px;font-size:12.5px;color:var(--tx3)}"
    + ".bdlv li.on{color:var(--tx);border-color:var(--line2);background:var(--card2)}"
    + ".bdlv li.nx{border-style:dashed;color:var(--tx2)}"
    + ".bdlv .bl-m{display:inline-flex;align-items:center;gap:8px;font-weight:650}"
    + ".bdlv .bl-m i{width:10px;height:10px;border-radius:50%;background:#3a4150}"
    + ".bdlv li.on .bl-m.bt-steel i{background:#9aa4b4}.bdlv li.on .bl-m.bt-chrome i{background:#f2f6fb}"
    + ".bdlv li.on .bl-m.bt-gold i{background:#ffd875}.bdlv li.on .bl-m.bt-platinum i{background:#bff0ff}"
    + ".bdlv li.on .bl-m.bt-signature i{background:#ffb27a}"
    + ".bdlv .bl-n{font:600 12px 'JetBrains Mono',ui-monospace,monospace}"
    + ".bdlv .bl-w{min-width:74px;text-align:right;font-size:11.5px}"
    + ".pfbadge .pflv{display:block;margin-top:-4px;font-style:normal;font-size:10.5px;line-height:1.3;color:var(--tx3)}";
  document.head.appendChild(el);
}
try{ badgeFamCss(); }catch(e){}

function drawBadges(){
  const host = document.getElementById("badges"); if(!host) return;
  wakeBadges(true);          
  const s = badgeState();
  

  const earned = s.fams.filter(f => f.earned);
  const byTier = {};
  BADGE_TIER_ORDER.forEach(t => byTier[t] = 0);
  earned.forEach(x => { const t = x.cur.def.tier; byTier[t] = (byTier[t]||0) + 1; });
  const pct = s.fams.length ? Math.round(earned.length / s.fams.length * 100) : 0;

  

  const close = s.fams.filter(x => !x.manual && !x.maxed && x.pct > 0 && x.pct < 1)
                      .sort((a,b) => b.pct - a.pct).slice(0,3);

  

  let html = '<div class="bhead">'
   + '<div class="btiers">' + BADGE_TIER_ORDER.map(t =>
      '<span class="btchip bt-' + t + '"><i></i>' + esc(BADGE_TIERS[t].name) + ' <b>' + (byTier[t]||0) + '</b></span>'
     ).join("") + '</div>'
   + '<div class="bprog" role="img" aria-label="' + pct + ' per cent of the badges earned">'
   + '<span style="width:' + pct + '%"></span></div>'
   + '</div>';

  if(close.length){
    html += '<section class="bsec bnext"><h3>Closest to done</h3><div class="bgrid">'
          + close.map(badgeTile).join("") + '</div></section>';
  }

  html += '<div class="bfilters" role="group" aria-label="Which badges to show">'
        + BADGE_FILTERS.map(([k,l]) => {
            const n = k === "all" ? s.fams.length : s.fams.filter(x => badgeBucket(x) === k).length;
            return '<button type="button" class="chip' + (badgeFilter===k?" on":"") + '" data-bf="' + k + '" '
                 + 'aria-pressed="' + (badgeFilter===k) + '">' + esc(l) + ' <b>' + n + '</b></button>';
          }).join("") + '</div>';

  let shown = 0;
  for(const cat of BADGE_CATS){
    let rows = s.fams.filter(x => x.cat === cat.id);
    if(badgeFilter !== "all") rows = rows.filter(x => badgeBucket(x) === badgeFilter);
    if(!rows.length) continue;
    

    rows.sort((a,b) => (b.earned - a.earned)
      || (b.pct - a.pct)
      || ((BADGE_TIERS[a.def.tier]||{}).rank - (BADGE_TIERS[b.def.tier]||{}).rank)
      || a.show.target - b.show.target);
    const got = rows.filter(x => x.earned).length;
    shown += rows.length;
    html += '<section class="bsec"><h3>' + esc(cat.name)
          + ' <span class="bcount">' + got + ' of ' + rows.length + '</span></h3>'
          + '<p class="sub">' + esc(cat.blurb) + '</p>'
          + '<div class="bgrid">' + rows.map(badgeTile).join("") + '</div></section>';
  }
  if(!shown){
    html += '<p class="bempty">Nothing in that group yet. Try Everything.</p>';
  }

  html += '<p class="bfoot">Badges that come in levels are one badge each: it shows the highest level you '
        + 'have reached, how far the next one is, and upgrades in place when you get there. '
        + 'Badge progress is worked out from your own collection on this device and, '
        + 'when you are signed in, from your own account. One person’s badges never touch another’s. '
        + 'Contribution badges only count submissions that were checked and accepted, so sending in '
        + 'more of them earns nothing on its own. Dates come from the purchase dates on your receipts; '
        + 'where a date cannot be worked out from what is on file, the badge says so rather than '
        + 'inventing one. No figure here is a price, and nothing on this page says what anything cost.</p>';

  host.innerHTML = html;
  const fb = host.querySelector(".bfilters");
  if(fb) fb.onclick = e => {
    const b = e.target.closest("[data-bf]"); if(!b) return;
    badgeFilter = b.dataset.bf; drawBadges();
  };
  if(!host._wired){
    host._wired = true;
    host.addEventListener("click", e => {
      const t = e.target.closest("[data-badge]");
      if(t){ openBadge(t.dataset.badge); return; }
    });
  }
}



(function wireBadgeSheet(){
  const x = document.getElementById("bdx");
  if(x) x.onclick = () => closeSheet("bd");
  const m = document.getElementById("bdmask");
  if(m) m.onclick = e => { if(e.target === m) closeSheet("bd"); };
  const body = document.getElementById("bdbody");
  if(body) body.addEventListener("click", e => {
    const b = e.target.closest("[data-pick]"); if(!b) return;
    if(showcaseToggle(b.dataset.pick)){ openBadge(b.dataset.pick); drawBadges(); }
  });
  

})();



function paintBadgeCount(){
  const n = badgeCount();
  const el = document.getElementById("drbadgen");
  if(el) el.textContent = n ? n.toLocaleString() : "";
  if(typeof NAV_STALE !== "undefined") NAV_STALE = true;
  if(typeof paintNav === "function" && typeof drawerVisible === "function" && drawerVisible()) paintNav(true);
  paintBadgeProfile();
}


function paintBadgeProfile(){
  const host = document.getElementById("acctbadges"); if(!host) return;
  wakeBadges(true);
  const s = badgeState();
  const c = s.ctx;
  const earned = badgeFamsEarned();

  const fig = (v, l) => '<div class="pfig"><b>' + v + '</b><i>' + esc(l) + '</i></div>';
  let html = '<div class="pfigs">'
    + fig(c.owned.toLocaleString(), "models")
    + fig(c.pieces.toLocaleString(), "pieces")
    + fig(c.ordered.toLocaleString(), "on the way")
    + fig(c.wanted.toLocaleString(), "want list")
    + fig(c.brandsOwnedCount.toLocaleString(), "catalogues")
    + fig(c.marquesOwnedCount.toLocaleString(), "marques")
    + '</div>';

  if(!earned.length){
    host.innerHTML = html + '<p class="hint" style="margin:12px 0 0">No badges yet. They arrive on '
      + 'their own as the collection grows.</p>';
    return;
  }

  

  const picked = showcaseKeys().map(k => s.famBy[k]).filter(x => x && x.earned);
  const recent = earned.slice().sort((a,b) => {
    const A = (a.held && (a.held.on && a.held.on.by || a.held.on || a.held.at)) || "";
    const B = (b.held && (b.held.on && b.held.on.by || b.held.on || b.held.at)) || "";
    return String(B).localeCompare(String(A));
  });
  const show = (picked.length ? picked : recent).slice(0, 3);

  html += '<button type="button" class="bprofrow" id="acctbadgego" '
    + 'aria-label="' + esc(earned.length + " badges earned. Open the badges room.") + '">'
    + '<span class="bprofstack">' + show.map(st =>
        '<span class="bprofchip">' + badgeArt(st.def, st.show, 40) + '</span>').join("") + '</span>'
    + '<span class="bproftx"><b>' + earned.length.toLocaleString() + ' badges</b>'
    + '<i>' + (picked.length ? esc(show.map(x => x.title).join(" \u00b7 "))
                            : "pick up to three to show here") + '</i></span>'
    + '<span class="bprofgo" aria-hidden="true">\u203a</span></button>';

  host.innerHTML = html;
  const go = document.getElementById("acctbadgego");
  if(go) go.onclick = () => {
    const m = document.getElementById("acctmask"); if(m) m.hidden = true;
    document.body.style.overflow = "";
    if(typeof setView === "function") setView("badge");
  };
}



async function paintBadgeAdmin(){
  const host = document.getElementById("acctadmin"); if(!host) return;
  

  if(typeof AUTH !== "object" || !AUTH || !AUTH.isAdmin){ host.innerHTML = ""; return; }
  const honours = BADGE_STATIC.filter(d => d.manual);
  let people = [];
  

  try{ people = await AUTH.restJSON("/profiles?select=id,display_name&order=created_at"); }catch(e){}
  host.innerHTML =
    '<p class="fl">Give an honour</p>'
  + '<p class="hint" style="margin:0 0 8px">These four are the only badges that are not '
  + 'earned. Everything else arrives on its own.</p>'
  + '<div class="fld"><label for="hn-who">Account</label><select id="hn-who">'
  + people.map(p => '<option value="' + esc(p.id) + '">'
      + esc((p.display_name || "no name") + "  ·  " + String(p.id).slice(0,8)) + '</option>').join("")
  + '</select></div>'
  + '<div class="fld"><label for="hn-what">Honour</label><select id="hn-what">'
  + honours.map(d => '<option value="' + esc(d.id) + '">' + esc(d.name) + '</option>').join("")
  + '</select></div>'
  + '<div class="fld"><label for="hn-note">Why, in a line (optional)</label>'
  + '<input id="hn-note" type="text" maxlength="200"></div>'
  + '<button type="button" class="gobtn" id="hn-go">Give it</button>'
  + '<div class="gatemsg" id="hn-msg" role="status" aria-live="polite"></div>';
  const msg = document.getElementById("hn-msg");
  document.getElementById("hn-go").onclick = async () => {
    const who = document.getElementById("hn-who").value;
    const what = document.getElementById("hn-what").value;
    const note = document.getElementById("hn-note").value;
    msg.textContent = "Giving…"; msg.className = "gatemsg";
    try{
      await awardHonour(who, what, note);
      msg.textContent = "Given. It appears the next time they open the application.";
      msg.className = "gatemsg good";
      if(AUTH.me && who === AUTH.me.id) await badgeSignIn();
    }catch(e){
      msg.textContent = /duplicate|unique/i.test(String(e.message)) 
        ? "They already have that one."
        : "Could not give it. " + String(e.message || "").slice(0,140);
      msg.className = "gatemsg bad";
    }
  };
}



(function badgeBoot(){
  loadBadgesLocal();

  

  const tabs = document.getElementById("tabs");
  if(tabs){
    const orig = tabs.onclick;
    tabs.onclick = function(e){
      const out = orig ? orig.call(this, e) : undefined;
      const b = e.target && e.target.closest ? e.target.closest("button") : null;
      if(b && b.dataset && b.dataset.v) badgeAct("rooms", b.dataset.v);
      return out;
    };
  }
  const csv = document.getElementById("exportcsv");
  if(csv) csv.addEventListener("click", () => badgeAct("exports", 1), {passive:true});

  

  if(typeof requestIdleCallback === "function") requestIdleCallback(() => wakeBadges(), {timeout:12000});
  else setTimeout(wakeBadges, 3000);

  

  const navbtn = document.getElementById("navbtn");
  if(navbtn) navbtn.addEventListener("click", wakeBadges, {passive:true});
  const acct = document.getElementById("acctbtn");
  if(acct) acct.addEventListener("click", wakeBadges, {passive:true});
  const tabsEl = document.getElementById("tabs");
  if(tabsEl) tabsEl.addEventListener("click", e => {
    const b = e.target && e.target.closest ? e.target.closest("button") : null;
    if(b && b.dataset && b.dataset.v === "badge") wakeBadges();
  }, true);
})();



const NAME_KEY = "m164-name";
const AVATAR_KEY = "m164-avatar";


const DEFAULT_NAME = (typeof SUPA === "object" && SUPA) ? "Collector" : "maccimalist";

function storedName(){
  try{ const n = localStorage.getItem(NAME_KEY); if(n && n.trim()) return n.trim(); }catch(e){}
  return "";
}


function displayName(){
  const A = (typeof AUTH === "object" && AUTH) ? AUTH : null;
  if(A && A.profile && A.profile.display_name && String(A.profile.display_name).trim())
    return String(A.profile.display_name).trim();
  const local = storedName();
  if(local) return local;
  if(A && A.me && A.me.email) return String(A.me.email).split("@")[0];
  return DEFAULT_NAME;
}
function avatarSrc(){
  try{ const a = localStorage.getItem(AVATAR_KEY); if(a && a.slice(0,11) === "data:image/") return a; }catch(e){}
  return "";
}
function initialsOf(n){
  const parts = String(n || "").trim().split(/[\s._-]+/).filter(Boolean);
  if(!parts.length) return "M164";
  if(parts.length === 1) return parts[0].slice(0,2).toUpperCase();
  return (parts[0][0] + parts[parts.length-1][0]).toUpperCase();
}
function avatarHTML(size, cls){
  const src = avatarSrc(), n = displayName();
  return src
    ? '<img class="av ' + (cls||"") + '" src="' + esc(src) + '" alt="" width="' + size + '" height="' + size + '">'
    : '<span class="av av-txt ' + (cls||"") + '" style="width:' + size + 'px;height:' + size + 'px;'
      + 'font-size:' + Math.round(size/2.9) + 'px" aria-hidden="true">' + esc(initialsOf(n)) + '</span>';
}



const AVATAR_PX = 192, AVATAR_CAP = 140000;
function readAvatar(file){
  return new Promise((resolve, reject) => {
    if(!file || !/^image\//.test(file.type||"")) return reject(new Error("That is not a picture."));
    if(file.size > 25e6) return reject(new Error("That picture is too large. Try one under 25 MB."));
    const fr = new FileReader();
    fr.onerror = () => reject(new Error("That picture could not be read."));
    fr.onload = () => {
      const im = new Image();
      im.onerror = () => reject(new Error("That picture could not be read."));
      im.onload = () => {
        try{
          const s = Math.min(im.width, im.height);
          const c = document.createElement("canvas");
          c.width = c.height = AVATAR_PX;
          const x = c.getContext("2d");
          x.imageSmoothingQuality = "high";
          x.drawImage(im, (im.width-s)/2, (im.height-s)/2, s, s, 0, 0, AVATAR_PX, AVATAR_PX);
          let out = c.toDataURL("image/jpeg", 0.82);
          if(out.length > AVATAR_CAP) out = c.toDataURL("image/jpeg", 0.6);
          if(out.length > AVATAR_CAP) return reject(new Error("That picture would not compress small enough."));
          resolve(out);
        }catch(e){ reject(new Error("That picture could not be processed.")); }
      };
      im.src = fr.result;
    };
    fr.readAsDataURL(file);
  });
}
function setAvatar(dataUrl){
  try{
    if(dataUrl) (typeof savePref === "function" ? savePref : (k,v)=>localStorage.setItem(k,v))(AVATAR_KEY, dataUrl);
    else localStorage.removeItem(AVATAR_KEY);
  }catch(e){ if(typeof toast === "function") toast("This browser would not store that picture."); return false; }
  paintIdentity();
  try{ if(typeof window.M164_PUBLISH_AVATAR === "function") window.M164_PUBLISH_AVATAR(dataUrl || ""); }catch(e){}
  return true;
}


function setDisplayName(n){
  const v = String(n || "").trim().slice(0, 40);
  try{ if(v) (typeof savePref === "function" ? savePref : (k,x)=>localStorage.setItem(k,x))(NAME_KEY, v); else localStorage.removeItem(NAME_KEY); }catch(e){}
  const A = (typeof AUTH === "object" && AUTH) ? AUTH : null;
  if(A && A.me && typeof A.rename === "function") A.rename(v).catch(()=>{});
  paintIdentity();
  

  const nv = document.getElementById("a-nameval");
  if(nv) nv.textContent = v || "not set";
}

 
function paintIdentity(){
  const n = displayName();
  const who = document.getElementById("drwho");
  if(who) who.textContent = (typeof SUPA === "object" && SUPA) ? n : "@" + n;
  const av = document.getElementById("drav");
  if(av) av.innerHTML = avatarHTML(38);
  

  const mav = document.getElementById("meav");
  if(mav) mav.innerHTML = avatarHTML(30);
  const mnm = document.getElementById("menm");
  if(mnm) mnm.textContent = n;
  const mbt = document.getElementById("mebtn");
  if(mbt) mbt.setAttribute("aria-label", n + ", your profile");
  const since = document.getElementById("drsince");
  

  if(since) since.textContent = collectingSince() || "Collector";
  if(view === "me" && typeof drawProfile === "function") drawProfile();
  if(typeof paintHero === "function" && view === "me") paintHero();
}


function collectingSince(){
  const c = badgeCtx();
  if(!c.dates.length) return "";
  const m = c.dates[0].match(/^(\d{4})-(\d{2})/);
  if(!m) return "";
  const MON = ["January","February","March","April","May","June","July",
               "August","September","October","November","December"];
  return "Collecting since " + MON[+m[2]-1] + " " + m[1];
}



function profileFigures(c){
  const fig = (v, l, t) => '<div class="pfig"' + (t ? ' title="' + esc(t) + '"' : '') + '>'
    + '<b>' + v + '</b><i>' + esc(l) + '</i></div>';
  return '<div class="pfigs">'
    + fig(c.owned.toLocaleString(), "models", "different catalogue numbers on the shelf")
    + fig(c.pieces.toLocaleString(), "pieces", "every copy counted")
    + fig(c.ordered.toLocaleString(), "on the way")
    + fig(c.wanted.toLocaleString(), "want list")
    + fig(c.brandsOwnedCount.toLocaleString(), "catalogues")
    + fig(c.marquesOwnedCount.toLocaleString(), "marques")
    + '</div>';
}

function drawProfile(){
  const host = document.getElementById("profile"); if(!host) return;
  const c = badgeCtx();
  const s = badgeState();
  const earned = badgeFamsEarned();
  const picked = showcaseKeys().map(k => s.famBy[k]).filter(x => x && x.earned);
  const shown = (picked.length ? picked : earned.slice().sort((a,b) => {
      const A = (a.held && (a.held.on && a.held.on.by || a.held.on || a.held.at)) || "";
      const B = (b.held && (b.held.on && b.held.on.by || b.held.on || b.held.at)) || "";
      return String(B).localeCompare(String(A));
    })).slice(0, 3);

  

  let html = '<div class="pfhead">'
    + '<div class="pfav">' + avatarHTML(96) + '</div>'
    

    + '<div class="pfid"><b>' + esc(collectingSince() || "Collector") + '</b>'
    + '<i>' + esc(c.owned.toLocaleString() + " models across "
        + c.brandsOwnedCount + (c.brandsOwnedCount === 1 ? " catalogue" : " catalogues")) + '</i></div>'
    + '<button type="button" class="iconbtn" id="pfedit">Edit profile</button>'
    + '</div>';

  html += profileFigures(c);

   
  html += '<section class="pfsec"><h3>Badges <span class="pfcount">' + earned.length.toLocaleString()
        + ' of ' + s.fams.length.toLocaleString() + '</span></h3>';
  html += shown.length
    ? '<div class="pfbadges">' + shown.map(f =>
        '<button type="button" class="pfbadge" data-badge="' + esc(f.key) + '">'
        + badgeArt(f.def, f.show, 84)
        + '<b>' + esc(f.title) + '</b>'
        + (f.levelled ? '<i class="pflv">' + esc(f.maxed ? "Maxed" : badgeFamLine(f)) + '</i>' : '')
        + '</button>').join("")
      + '</div><p class="pfnote">'
      + (picked.length ? 'Your chosen three. Change them in the badges room.'
                       : 'Your three most recent. Pick your own in the badges room.')
      + '</p>'
    : '<p class="pfnote">No badges yet. They arrive on their own as the collection grows.</p>';
  html += '<button type="button" class="iconbtn" id="pfbadgego">Open the badges room</button></section>';

  

  const cats = [...c.brandOwned.entries()]
    .map(([b, n]) => ({b, n, all: c.brandAll.get(b) || 0}))
    .sort((x, y) => y.n - x.n);
  if(cats.length){
    html += '<section class="pfsec"><h3>Catalogues <span class="pfcount">' + cats.length + '</span></h3>'
      + '<div class="pfbars">' + cats.map(x => {
        const pc = x.all ? Math.min(100, Math.round(x.n / x.all * 100)) : 0;
        return '<button type="button" class="pfbar" data-brand="' + esc(x.b) + '">'
          + '<span class="pfbar-l">' + esc(x.b) + '</span>'
          + '<span class="pfbar-t"><i style="width:' + pc + '%"></i></span>'
          + '<span class="pfbar-n">' + x.n.toLocaleString() + '<em> / ' + x.all.toLocaleString() + '</em></span>'
          + '</button>';
      }).join("") + '</div></section>';
  }

  

  const marques = [...c.marqueOwned.entries()]
    .filter(([m]) => m && m !== "Other")
    .sort((a, b) => b[1] - a[1]).slice(0, 18);
  if(marques.length){
    html += '<section class="pfsec"><h3>Marques <span class="pfcount">'
      + c.marquesOwnedCount.toLocaleString() + '</span></h3><div class="pfchips">'
      + marques.map(([m, n]) => '<button type="button" class="chip" data-marque="' + esc(m) + '">'
          + esc(m) + ' <b>' + n + '</b></button>').join("")
      + '</div></section>';
  }

  

  const recent = DATA.filter(d => d.o === 1 && !d.k && d.ord
                                  && /^\d{4}-\d{2}-\d{2}$/.test(d.ord.date || ""))
    .sort((a, b) => String(b.ord.date).localeCompare(String(a.ord.date)))
    .slice(0, 8);
  if(recent.length){
    html += '<section class="pfsec"><h3>Latest on the shelf</h3><div class="pflatest">'
      + recent.map(d => {
        const src = (typeof imgSrc === "function") ? imgSrc(d) : "";
        return '<button type="button" class="pflat" data-num="' + esc(d.n) + '">'
          + (src ? '<img loading="lazy" src="' + esc(src) + '" alt="">'
                 : '<span class="pflat-no" aria-hidden="true"></span>')
          + '<b>' + esc(d.t || d.n) + '</b>'
          + '<i>' + esc(fmtDate(d.ord.date)) + '</i></button>';
      }).join("") + '</div></section>';
  }

  html += '<p class="pffoot">Your profile is yours alone: nothing here is shared with anybody '
        + 'else, and no price, total or valuation appears on it. What the collection cost lives '
        + 'in the portfolio.</p>';

  host.innerHTML = html;

  const ed = document.getElementById("pfedit");
  if(ed) ed.onclick = () => openProfileEditor();
  const go = document.getElementById("pfbadgego");
  if(go) go.onclick = () => setView("badge");
  if(!host._wired){
    host._wired = true;
    host.addEventListener("click", e => {
      const bg = e.target.closest("[data-badge]");
      if(bg && typeof openBadge === "function"){ openBadge(bg.dataset.badge); return; }
      const br = e.target.closest("[data-brand]");
      if(br){ brand = br.dataset.brand; line = "__all";
        if(typeof refreshBrands === "function") refreshBrands();
        setView("own");
        if(typeof fillLines === "function") fillLines();
        if(typeof paintBrands === "function") paintBrands();
        recount(); render(); return; }
      const mq = e.target.closest("[data-marque]");
      if(mq){ marque = mq.dataset.marque;
        const sel = document.getElementById("marque"); if(sel) sel.value = marque;
        brand = "__all"; line = "__all"; setView("own");
        if(typeof paintBrands === "function") paintBrands();
        recount(); render(); return; }
      

      const cd = e.target.closest("[data-num]");
      if(cd && typeof byNum !== "undefined"){
        const d = byNum.get(cd.dataset.num); if(!d) return;
        q = d.n; const qi = document.getElementById("q"); if(qi) qi.value = d.n;
        brand = "__all"; line = "__all"; marque = "";
        setView("all"); recount(); render();
        setTimeout(() => { if(typeof current !== "undefined" && current.length) openCard(0); }, 80);
      }
    });
  }
}



function openProfileEditor(){
  

  setTimeout(() => {
    const menu = document.getElementById("skinmenu");
    const btn = document.getElementById("skinbtn");
    if(menu && !menu.classList.contains("on") && btn) btn.click();
    paintProfileEditor();
    setTimeout(() => { const f = document.getElementById("pf-name"); if(f){ f.focus(); f.select(); } }, 60);
  }, 0);
}
function paintProfileEditor(){
  const av = document.getElementById("pf-av");
  if(av) av.innerHTML = avatarHTML(46);
  const f = document.getElementById("pf-name");
  if(f && document.activeElement !== f) f.value = storedName() || displayName();
  const rm = document.getElementById("pf-clear");
  if(rm) rm.hidden = !avatarSrc();
}
(function wireProfileEditor(){
  const f = document.getElementById("pf-name");
  const save = document.getElementById("pf-save");
  const file = document.getElementById("pf-file");
  const pick = document.getElementById("pf-pick");
  const clear = document.getElementById("pf-clear");
  const msg = document.getElementById("pf-msg");
  const say = (t, bad) => { if(msg){ msg.textContent = t || ""; msg.className = "pf-msg" + (bad ? " bad" : ""); } };
  if(save && f) save.onclick = () => {
    const v = f.value.trim();
    if(v.length > 40){ say("That name is too long. Forty characters at most.", true); return; }
    setDisplayName(v);
    say(v ? "Saved." : "Cleared.");
  };
  if(f) f.onkeydown = e => { if(e.key === "Enter"){ e.preventDefault(); save && save.click(); } };
  if(pick && file) pick.onclick = () => file.click();
  if(file) file.onchange = async e => {
    const x = e.target.files && e.target.files[0]; e.target.value = "";
    if(!x) return;
    say("Reading that picture…");
    try{
      const url = await readAvatar(x);
      if(setAvatar(url)){ paintProfileEditor(); say("Saved."); }
    }catch(err){ say(String(err.message || err), true); }
  };
  if(clear) clear.onclick = () => { setAvatar(""); paintProfileEditor(); say("Picture removed."); };
  const btn = document.getElementById("skinbtn");
  if(btn) btn.addEventListener("click", () => setTimeout(paintProfileEditor, 20), {passive:true});
})();



(function profileBoot(){
  const me = document.getElementById("drme");
  if(me) me.onclick = () => { setView("me"); if(typeof closeDrawer === "function") closeDrawer(); };
  

  const mb = document.getElementById("mebtn");
  if(mb) mb.onclick = () => { setView("me"); if(typeof closeDrawer === "function") closeDrawer(); };
  paintIdentity();
  paintProfileEditor();
})();




/* PRIVACY SAVES, ONE AT A TIME (29 Dec 2026). set_privacy writes five settings together, so two
   quick changes could put back what the other had just changed. Every screen that changes a
   privacy setting saves through here: a save waits for the one before it, starts from what the
   server holds, and ends by reading the server again. What a screen shows after a save is `row`,
   what the server holds, never what was asked for. */
const PRIVACY = {
  tail: Promise.resolve(), busy: 0,
  wait: ms => new Promise(done => setTimeout(done, ms)),
  /* A request without an answer for 20 seconds counts as lost: it must not hold up the next one. */
  async ask(path, opts){
    const stop = new AbortController(), t = setTimeout(() => stop.abort(), 20000);
    try{ return await AUTH.restJSON(path, Object.assign({ signal: stop.signal }, opts)); }
    finally{ clearTimeout(t); }
  },
  /* Always by the member's own id: an admin may read every member's row. */
  async read(id){
    const r = await this.ask("/user_privacy?select=*&user_id=eq." + encodeURIComponent(id) + "&limit=1", { method:"GET" });
    const row = Array.isArray(r) ? r[0] : r;
    if(!row || row.user_id !== id) throw new Error("Your settings could not be read. Check the connection and try again.");
    return row;
  },
  async idle(){ while(this.busy) await this.tail; },
  /* Gives { ok, sent, row }. No row after a save that was sent: nobody can say whether it was kept. */
  save(id, change){
    this.busy++;
    const turn = this.tail.then(() => this.one(id, change)).finally(() => { this.busy--; });
    this.tail = turn.catch(() => {});
    return turn;
  },
  async one(id, change){
    const told = () => { if(typeof window.NOTIFY_PRIVACY_CHANGED === "function") window.NOTIFY_PRIVACY_CHANGED(); };
    let now;
    try{ now = await this.read(id); }catch(e){ return { ok: false, sent: false, row: null }; }
    const next = Object.assign({}, now, change), keys = Object.keys(change);
    const kept = row => keys.every(k => row[k] === next[k]);
    let ok = false, row = null;
    told();
    try{
      if(keys.every(k => /^show_/.test(k))){
        await this.ask("/user_privacy?user_id=eq." + encodeURIComponent(id),
          { method:"PATCH", headers:{ "Prefer":"return=minimal" }, body: JSON.stringify(change) });
        ok = true;
      }else{
        const r = await this.ask("/rpc/set_privacy", { method:"POST", body: JSON.stringify({
          collection: next.collection_visibility, wishlist: next.wishlist_visibility, activity: next.activity_visibility,
          rankings: !!next.rankings_opt_in, value_rank: !!next.value_ranking_opt_in }) });
        ok = (Array.isArray(r) ? r[0] : r) === "ok";
      }
    }catch(e){ await this.wait(1000); }
    try{ row = await this.read(id); }catch(e){}
    if(!ok && !(row && kept(row))){       // the answer was lost: the save itself may still be on its way
      await this.wait(3000);
      try{ row = await this.read(id); }catch(e){ row = null; }
    }
    if(!row && ok) row = next;
    told();
    return { ok: ok || !!(row && kept(row)), sent: true, row: row };
  },
  words(r){
    return r.ok ? "Saved." : r.sent && !r.row
      ? "The connection dropped, so it is not certain that this was saved. Open this page again to check."
      : "Not saved. The setting is as it was.";
  }
};

(function(){
  if(!(typeof AUTH === "object" && AUTH)) return;

   
   
  async function rpc(name, args){
    return AUTH.restJSON("/rpc/" + name, { method:"POST", body: JSON.stringify(args || {}) });
  }
  const one = r => (Array.isArray(r) ? (r[0] || null) : r);
  const many = r => (Array.isArray(r) ? r : (r == null ? [] : [r]));

  

  

  const E = (typeof esc === "function") ? esc : (s => String(s == null ? "" : s)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&#39;"));
  const say = (m, k) => { if(typeof toast === "function") toast(m, k); };
  const g = id => document.getElementById(id);

   
  function day(d){
    if(!d) return "";
    const m = String(d).match(/^(\d{4})-(\d{2})-(\d{2})/);
    if(!m) return String(d);
    const MON = ["January","February","March","April","May","June","July",
                 "August","September","October","November","December"];
    return (+m[3]) + " " + MON[(+m[2]) - 1] + " " + m[1];
  }
  function span(a, b){
    if(!a) return "Date not announced";
    if(!b || b === a) return day(a);
    const A = a.split("-"), B = b.split("-");
    if(A[0] === B[0] && A[1] === B[1]) return (+A[2]) + " to " + day(b);
    return day(a) + " to " + day(b);
  }
  function ago(ts){
    if(!ts) return "";
    const s = (Date.now() - new Date(ts).getTime()) / 1000;
    if(s < 90) return "just now";
    if(s < 5400) return Math.round(s / 60) + " minutes ago";
    if(s < 129600) return Math.round(s / 3600) + " hours ago";
    return Math.round(s / 86400) + " days ago";
  }
  

  function who(r){
    return E((r && (r.display_name || r.username)) || "A collector");
  }
  function handle(r){ return r && r.username ? "@" + E(r.username) : ""; }
  

  const SAFE_AVATAR = /^(?:https:\/\/|data:image\/(?:png|jpeg|jpg|gif|webp|avif);base64,)/i;
  function avatarUrl(u){
    const v = String(u == null ? "" : u).trim();
    if(!SAFE_AVATAR.test(v)) return "";
    return v.replace(/["'()\\<>\s]/g, c => "%" + c.charCodeAt(0).toString(16).padStart(2, "0"));
  }
  function avatar(r, size){
    const s = size || 40;
    const url = avatarUrl(r && r.avatar_url);
    const initial = ((r && (r.display_name || r.username)) || "?").trim().charAt(0).toUpperCase();
    if(url) return `<span class="soc-av" style="width:${s}px;height:${s}px;background-image:url('${url}')"></span>`;
    return `<span class="soc-av soc-av-t" style="width:${s}px;height:${s}px;font-size:${Math.round(s*0.42)}px">${E(initial)}</span>`;
  }

   
  

  function makeRoom(id, label){
    let el = g(id);
    if(el) return el;
    el = document.createElement("section");
    el.id = id; el.setAttribute("aria-label", label);
    el.style.cssText = "display:none;padding:18px 0 60px";
    const main = document.querySelector("main.wrap");
    const empty = g("empty");
    if(main) main.insertBefore(el, empty || null);
    return el;
  }
  makeRoom("club", "Community");
  makeRoom("news", "News and events");

  if(typeof DEST !== "undefined" && Array.isArray(DEST)){
    DEST.push(
      {v:"club", t:"Community", s:"Collectors, rankings and friends", c:"var(--acc)",
       i:'<circle cx="9" cy="8.6" r="3.2"/><path d="M3 19c0-3.1 2.7-5 6-5s6 1.9 6 5"/><path d="M16 5.4a3.2 3.2 0 0 1 0 6.3"/><path d="M17.4 14.3c2.2.6 3.6 2.2 3.6 4.7"/>'},
      {v:"news", t:"News", s:"What the makers have announced", c:"var(--b-tarmac)",
       i:'<path d="M4 5h13v14H5a1 1 0 0 1-1-1z"/><path d="M17 9h3v8a2 2 0 0 1-2 2"/><path d="M7 8h7M7 11h7M7 14h4"/>'}
    );
  }
  const tabs = g("tabs");
  if(tabs){
    for(const [v, label] of [["club","Community"], ["news","News"]]){
      if(tabs.querySelector(`[data-v="${v}"]`)) continue;
      const b = document.createElement("button");
      b.dataset.v = v; b.textContent = label;
      tabs.appendChild(b);
    }
  }

   
  

  const CSS = `
  .soc-wrap{max-width:980px;margin:0 auto}
  .soc-sub{display:flex;gap:6px;flex-wrap:wrap;margin:0 0 18px;border-bottom:1px solid var(--line);padding-bottom:10px}
  .soc-sub button{appearance:none;border:1px solid transparent;background:transparent;color:var(--tx2);
    font:inherit;font-size:13.5px;font-weight:600;padding:8px 13px;border-radius:9px;cursor:pointer;min-height:38px}
  .soc-sub button:hover{background:var(--card)}
  .soc-sub button.on{background:var(--card);border-color:var(--line);color:var(--tx)}
  .soc-card{border:1px solid var(--line);background:var(--card);border-radius:13px;padding:14px 16px;margin:0 0 10px}
  .soc-row{display:flex;align-items:center;gap:12px}
  .soc-row .soc-grow{flex:1;min-width:0}
  .soc-row b{display:block;font-size:14.5px;line-height:1.3;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .soc-row i{display:block;font-style:normal;color:var(--tx2);font-size:12.5px;line-height:1.5;margin-top:2px}
  .soc-av{display:inline-block;border-radius:50%;background-size:cover;background-position:center;
    background-color:color-mix(in srgb,var(--acc) 18%,var(--card));flex:none}
  .soc-av-t{display:inline-flex;align-items:center;justify-content:center;font-weight:700;color:var(--tx)}
  .soc-act{display:flex;gap:7px;flex-wrap:wrap;flex:none}
  .soc-btn{appearance:none;border:1px solid var(--line);background:var(--bg);color:var(--tx);font:inherit;
    font-size:12.5px;font-weight:600;padding:7px 12px;border-radius:9px;cursor:pointer;min-height:36px}
  .soc-btn:hover{border-color:var(--acc)}
  .soc-btn.pri{background:var(--acc);border-color:var(--acc);color:#fff}
  .soc-btn.warn{color:var(--bad,#c0392b)}
  .soc-btn[disabled]{opacity:.55;cursor:default}
  .soc-none{color:var(--tx2);font-size:13.5px;line-height:1.6;padding:16px 2px}
  .soc-h{font-size:12px;letter-spacing:.06em;text-transform:uppercase;color:var(--tx2);margin:22px 0 8px;font-weight:700}
  .soc-h:first-child{margin-top:0}
  .soc-in{width:100%;box-sizing:border-box;border:1px solid var(--line);background:var(--bg);color:var(--tx);
    font:inherit;font-size:14px;padding:10px 12px;border-radius:10px;min-height:42px}
  .soc-sel{border:1px solid var(--line);background:var(--bg);color:var(--tx);font:inherit;font-size:13px;
    padding:8px 10px;border-radius:9px;min-height:38px}
  .soc-rank{display:flex;align-items:center;gap:12px;padding:11px 14px;border-bottom:1px solid var(--line)}
  .soc-rank:last-child{border-bottom:0}
  .soc-rank.me{background:color-mix(in srgb,var(--acc) 9%,transparent)}
  .soc-pos{font-variant-numeric:tabular-nums;font-weight:700;width:2.4em;text-align:right;color:var(--tx2);flex:none}
  .soc-val{font-variant-numeric:tabular-nums;font-weight:700;flex:none}
  .soc-note{color:var(--tx2);font-size:12.5px;line-height:1.6;margin:10px 0 0}
  .soc-pill{display:inline-block;border:1px solid var(--line);border-radius:999px;padding:2px 9px;
    font-size:11.5px;font-weight:700;color:var(--tx2);margin:0 6px 0 0}
  .soc-news{display:flex;gap:14px;align-items:flex-start}
  .soc-news img{width:104px;height:78px;object-fit:cover;border-radius:9px;flex:none;background:var(--bg)}
  .soc-set{display:flex;align-items:flex-start;gap:12px;padding:13px 0;border-bottom:1px solid var(--line)}
  .soc-set:last-child{border-bottom:0}
  .soc-set .soc-grow b{display:block;font-size:14px}
  .soc-set .soc-grow i{display:block;font-style:normal;color:var(--tx2);font-size:12.5px;line-height:1.55;margin-top:3px}
  /* THE IDENTITY IS THE BUTTON. A name and a face are what somebody presses to open a
     person, so they are a real control with a focus ring and a hit area, and there is no
     second button beside them saying the same thing in words. */
  .soc-id{appearance:none;border:0;background:transparent;color:inherit;font:inherit;text-align:left;
    display:flex;align-items:center;gap:12px;flex:1;min-width:0;padding:4px;margin:-4px;border-radius:11px;cursor:pointer}
  .soc-id:hover{background:color-mix(in srgb,var(--acc) 8%,transparent)}
  .soc-id:focus-visible{outline:2px solid var(--acc);outline-offset:2px}
  .soc-id b{display:block;font-size:14.5px;line-height:1.3;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .soc-id i{display:block;font-style:normal;color:var(--tx2);font-size:12.5px;line-height:1.5;margin-top:2px}
  .soc-chip-c{display:inline-block;margin-left:7px;padding:1px 7px;border-radius:999px;font-size:10.5px;
    font-weight:700;letter-spacing:.04em;text-transform:uppercase;vertical-align:middle;
    color:var(--acc);border:1px solid color-mix(in srgb,var(--acc) 45%,transparent);
    background:color-mix(in srgb,var(--acc) 10%,transparent)}
  .soc-link{appearance:none;border:0;background:transparent;color:var(--tx2);font:inherit;font-size:inherit;
    padding:0;cursor:pointer;text-decoration:underline;text-underline-offset:2px}
  .soc-link:hover{color:var(--tx)}
  .soc-link:focus-visible{outline:2px solid var(--acc);outline-offset:2px;border-radius:4px}
  .soc-n{display:inline-block;min-width:1.5em;margin-left:5px;padding:0 5px;border-radius:999px;
    background:color-mix(in srgb,var(--acc) 16%,transparent);font-size:11px;font-weight:700}
  /* LIKES AND COMMENTS ON AN ACTIVITY LINE (draft 11 Dec). Quiet: a line is about the car. */
  .soc-react{display:flex;gap:14px;align-items:center;margin-top:6px;font-size:12.5px}
  .soc-like,.soc-ctog{appearance:none;border:0;background:transparent;color:var(--tx2);font:inherit;font-size:12.5px;
    font-weight:600;padding:4px 2px;cursor:pointer;min-height:30px;display:inline-flex;align-items:center;gap:5px}
  .soc-like:hover,.soc-ctog:hover{color:var(--tx)}
  .soc-like[aria-pressed="true"]{color:var(--acc)}
  .soc-like svg{width:15px;height:15px}
  .soc-like:focus-visible,.soc-ctog:focus-visible{outline:2px solid var(--acc);outline-offset:2px;border-radius:6px}
  .soc-cmts{margin:8px 0 2px;padding:8px 0 0;border-top:1px dashed var(--line)}
  .soc-cmt{display:flex;gap:9px;align-items:flex-start;padding:6px 0}
  .soc-cmt .soc-grow{flex:1;min-width:0;font-size:13px;line-height:1.5;overflow-wrap:anywhere}
  .soc-cmt .soc-grow b{display:inline;font-size:13px}
  .soc-cmt .soc-grow i{display:block;font-style:normal;color:var(--tx2);font-size:11.5px}
  .soc-cform{display:flex;gap:8px;align-items:flex-end;margin-top:6px}
  .soc-cform textarea{flex:1;min-height:38px;max-height:140px;resize:vertical}
  @media (max-width:560px){
    .soc-news img{width:74px;height:56px}
    .soc-row{flex-wrap:wrap}
    .soc-act{width:100%}
  }`;
  { const st = document.createElement("style"); st.textContent = CSS; document.head.appendChild(st); }

  

  

  const CLUB_TABS = [
    ["people",  "Find collectors"],
    ["friends", "People"],
    ["rank",    "Rankings"],
    ["feed",    "Activity"],
    ["privacy", "Privacy"]
  ];
  let clubTab = "people";
   
  let peopleList = "friends";
  let feedScope = "all";
  let CREATOR = null;
  

  const st = {
    q: "", rankMetric: "score", rankBrand: "", rankScope: "all",
    newsScope: "you", newsCat: "", eventsWhen: "upcoming"
  };

  

  async function creator(){
    if(CREATOR === null){
      try{ CREATOR = (await rpc("creator_id", {})) || ""; }catch(_){ CREATOR = ""; }
    }
    return CREATOR;
  }

  function clubShell(){
    return `<div class="soc-wrap">
      <div class="soc-sub" id="clubsub">${CLUB_TABS.map(([k, l]) =>
        `<button type="button" data-k="${k}"${k === clubTab ? ' class="on"' : ""}>${E(l)}</button>`).join("")}</div>
      <div id="clubbody"><p class="soc-none">Loading.</p></div>
    </div>`;
  }

  function drawClub(){
    const room = g("club"); if(!room) return;
    room.innerHTML = clubShell();
    g("clubsub").onclick = e => {
      const b = e.target.closest("button[data-k]"); if(!b) return;
      clubTab = b.dataset.k;
      [...g("clubsub").children].forEach(x => x.classList.toggle("on", x === b));
      paintClub();
    };
    paintClub();
  }

  

  async function into(host, work){
    const el = (typeof host === "string") ? g(host) : host;
    if(!el) return;
    

    const tok = el.__soctok = (el.__soctok || 0) + 1;
    el.innerHTML = `<p class="soc-none">Loading.</p>`;
    try{
      const html = await work();
      if(el.__soctok !== tok) return;
      el.innerHTML = html;
    }catch(err){
      if(el.__soctok !== tok) return;
      el.innerHTML = `<div class="soc-card"><b>That did not load.</b>
        <p class="soc-note">${E(err && err.message ? err.message : String(err))}</p>
        <div class="soc-act" style="margin-top:10px"><button type="button" class="soc-btn" data-retry="1">Try again</button></div></div>`;
      const r = el.querySelector("[data-retry]");
      if(r) r.onclick = () => into(el, work);
    }
  }

  function paintClub(){
    const body = g("clubbody"); if(!body) return;
    if(clubTab === "people")  return into(body, viewPeople);
    if(clubTab === "friends") return into(body, viewMyPeople);
    if(clubTab === "rank")    return into(body, viewRank);
    if(clubTab === "feed")    return into(body, viewFeed);
    if(clubTab === "privacy") return into(body, viewPrivacy);
  }

   
  

  function creatorChip(p){
    return p && p.is_creator ? '<span class="soc-chip-c" title="This is the account that made MYMINI164">Creator</span>' : "";
  }
  function identity(p, size){
    return `<button type="button" class="soc-id" data-open="${E(p.user_id)}">
      ${avatar(p, size || 44)}
      <span class="soc-grow"><b>${who(p)}${creatorChip(p)}</b><i>${handle(p)}</i></span></button>`;
  }
  function followBtn(p){
    if(p.friend_state === "self") return "";
    return p.i_follow
      ? `<button type="button" class="soc-btn" data-unfollow="${E(p.user_id)}">Following</button>`
      : `<button type="button" class="soc-btn" data-follow="${E(p.user_id)}">Follow</button>`;
  }
  function friendBtn(p){
    const s = p.friend_state;
    if(s === "self")     return "";
    if(s === "friends")  return `<button type="button" class="soc-btn" disabled>Friends</button>`;
    if(s === "sent")     return `<button type="button" class="soc-btn" disabled>Asked</button>`;
    if(s === "received") return `<button type="button" class="soc-btn pri" data-accept-from="${E(p.user_id)}">Accept</button>`;
    return `<button type="button" class="soc-btn" data-ask="${E(p.user_id)}">Add friend</button>`;
  }
  function personRow(p, actions){
    return `<div class="soc-card"><div class="soc-row">
      ${identity(p)}<span class="soc-act">${actions === undefined ? followBtn(p) + friendBtn(p) : actions}</span>
      </div></div>`;
  }

  async function searchInto(host){
    const rows = many(await rpc("find_collectors", { q: st.q || null, limit_n: 30, offset_n: 0 }));
    /* With fewer than two letters typed the server returns only your friends, the people you follow and pending requests, never the whole membership. */
    const short = String(st.q || "").trim().length < 2;
    if(short) return (rows.length ? `<p class="soc-note" style="margin:0 0 10px">Your friends and the people you follow. Type at least 2 letters to find another collector.</p>` + rows.map(p => personRow(p)).join("")
                                  : `<p class="soc-none">Type at least 2 letters of a name, a handle, or a make somebody collects.</p>`);
    return rows.length
      ? rows.map(p => personRow(p)).join("")
      : `<p class="soc-none">Nobody by that name. Try part of a name, a handle, or a make
         somebody collects.</p>`;
  }

  async function viewPeople(){
    const list = await searchInto();
    setTimeout(() => {
      const box = g("socq");
      if(!box) return;
      box.value = st.q;
      box.oninput = () => {
        st.q = box.value;
        clearTimeout(box._t);
        box._t = setTimeout(() => into("clubresults", searchInto), 300);
      };
    }, 0);
    return `<p class="soc-h">Find a collector</p>
      <input class="soc-in" id="socq" type="search" placeholder="A name, a handle, or a make they collect" maxlength="60">
      <p class="soc-note">Every collector here can be found by name. What they own is a separate
        question and stays theirs: finding somebody does not open their collection.</p>
      <div id="clubresults" style="margin-top:16px">${list}</div>`;
  }

   
  const PEOPLE_LISTS = [["friends","Friends"],["requests","Requests"],
                        ["following","Following"],["followers","Followers"]];

  async function viewMyPeople(){
    const me = AUTH.me && AUTH.me.id;
    const [fr, asks, fo, fers] = await Promise.all([
      rpc("my_friends", {}),
      rpc("my_friend_requests", {}),
      rpc("following_of", { owner: me, limit_n: 100, offset_n: 0 }),
      rpc("followers_of", { owner: me, limit_n: 100, offset_n: 0 })
    ]);
    const friends = many(fr), reqs = many(asks), following = many(fo), followers = many(fers);
    const inc = reqs.filter(r => r.direction === "in");
    const counts = { friends: friends.length, requests: reqs.length,
                     following: following.length, followers: followers.length };
    

    if(inc.length && peopleList === "friends") peopleList = "requests";

    const picker = `<div class="soc-sub" id="peoplesub" style="border:0;padding:0;margin:0 0 14px">${
      PEOPLE_LISTS.map(([k, l]) => `<button type="button" data-p="${k}"${k === peopleList ? ' class="on"' : ""}>${
        E(l)}${counts[k] ? ' <span class="soc-n">' + counts[k] + '</span>' : ""}</button>`).join("")}</div>`;

    let body = "";
    if(peopleList === "friends"){
      body = friends.length
        ? friends.map(p => personRow(Object.assign({ friend_state: "friends" }, p),
            (p.i_follow
              ? `<button type="button" class="soc-btn" data-unfollow="${E(p.user_id)}">Following</button>`
              : `<button type="button" class="soc-btn" data-follow="${E(p.user_id)}">Follow</button>`)
            + `<button type="button" class="soc-btn" data-compare="${E(p.user_id)}">Compare</button>`
            + `<button type="button" class="soc-btn warn" data-unfriend="${E(p.user_id)}">Remove</button>`)).join("")
        : `<p class="soc-none">No friends yet. Find a collector and ask; they decide.</p>`;
    } else if(peopleList === "requests"){
      const out = reqs.filter(r => r.direction === "out");
      body = `<p class="soc-h">Asked you</p>` + (inc.length
        ? inc.map(p => personRow(Object.assign({ user_id: p.other_id }, p),
            `<button type="button" class="soc-btn pri" data-yes="${E(p.id)}">Accept</button>
             <button type="button" class="soc-btn" data-no="${E(p.id)}">Decline</button>`)).join("")
        : `<p class="soc-none">Nothing waiting.</p>`)
        + `<p class="soc-h">You asked</p>` + (out.length
        ? out.map(p => personRow(Object.assign({ user_id: p.other_id }, p),
            `<button type="button" class="soc-btn" data-cancel="${E(p.id)}">Cancel</button>`)).join("")
        : `<p class="soc-none">You have not asked anybody.</p>`)
        + `<p class="soc-note">Declining is quiet: the person who asked is told the request is
           no longer outstanding, not that it was refused, and cannot ask again for thirty days.</p>`;
    } else if(peopleList === "following"){
      body = following.length
        ? following.map(p => personRow(p,
            `<button type="button" class="soc-btn" data-unfollow="${E(p.user_id)}">Following</button>` + friendBtn(p))).join("")
        : `<p class="soc-none">You are not following anybody yet.</p>`;
      body += `<p class="soc-note">Following is one way round and asks nothing of the other
        person. It does not open a collection they keep for friends.</p>`;
    } else {
      body = followers.length
        ? followers.map(p => personRow(p,
            followBtn(p) + `<button type="button" class="soc-btn warn" data-drop="${E(p.user_id)}">Remove</button>`)).join("")
        : `<p class="soc-none">Nobody is following you yet.</p>`;
    }

    setTimeout(() => {
      const sub = g("peoplesub");
      if(sub) sub.onclick = e => {
        const b = e.target.closest("button[data-p]"); if(!b) return;
        peopleList = b.dataset.p; paintClub();
      };
    }, 0);
    return picker + body;
  }

   
  

  const METRICS = [
    ["score",     "Collector score",   "Breadth, depth and rarity, weighted. Nothing financial goes into it."],
    ["unique",    "Releases",          "Distinct releases owned. A set box counts as none of its cars."],
    ["pieces",    "Pieces",            "Every copy counted, so five of one car is five pieces."],
    ["brands",    "Catalogues",        "How many different catalogues are represented."],
    ["marques",   "Marques",           "How many different makes of car."],
    ["ranges",    "Ranges completed",  "Ranges of five or more held in full."],
    ["rarity",    "Average rarity",    "Averaged over releases where rarity is established, and only with a sample of ten or more."],
    ["badges",    "Badges",            "Milestones the collection has passed."],
    ["value",     "Most valuable collections",
     "What the collection is estimated to be worth, at catalogue values. It is not what anybody spent, and this board is off until a collector turns it on for themselves."]
  ];
  const BRAND_METRICS = [
    ["unique",     "Releases held"],
    ["completion", "How complete"],
    ["pieces",     "Pieces"],
    ["rarity",     "Average rarity"]
  ];

  function ordinal(n){
    n = Number(n); const t = n % 100, u = n % 10;
    const sfx = (t >= 11 && t <= 13) ? "th" : u === 1 ? "st" : u === 2 ? "nd" : u === 3 ? "rd" : "th";
    return n.toLocaleString() + sfx;
  }
  

  function sharedPlaces(rows){
    const out = new Map(); let lastV = null, lastPos = 0;
    rows.forEach((r, i) => {
      const v = Number(r.value);
      const pos = (i > 0 && v === lastV) ? lastPos : Number(r.rank) || (i + 1);
      out.set(r.user_id, pos); lastV = v; lastPos = pos;
    });
    const count = new Map(); for(const p of out.values()) count.set(p, (count.get(p) || 0) + 1);
    return { pos: id => out.get(id), joint: id => (count.get(out.get(id)) || 0) > 1 };
  }
  let MYCC = null, MYCC_AT = 0;
  async function myCountryCode(){
    if(MYCC_AT && Date.now() - MYCC_AT < 60000) return MYCC;
    try{
      const r = await AUTH.restJSON("/member_settings?select=country&user_id=eq." + encodeURIComponent(AUTH.me.id));
      MYCC = (Array.isArray(r) && r[0] && /^[A-Z]{2}$/.test(r[0].country || "")) ? r[0].country : null;
    }catch(e){ MYCC = null; }
    MYCC_AT = Date.now();
    return MYCC;
  }
  function countryLabel(cc){
    const name = typeof window.m164CountryName === "function" ? window.m164CountryName(cc) : cc;
    const flag = typeof window.m164FlagCC === "function" ? window.m164FlagCC(cc) : "";
    return flag + E(name);
  }
  async function viewRank(){
    const brands = many(await rpc("ranking_brands", {}));
    const onBrand = !!st.rankBrand;
    const metrics = onBrand ? BRAND_METRICS : METRICS.map(m => [m[0], m[1]]);
    if(onBrand && !BRAND_METRICS.some(m => m[0] === st.rankMetric)) st.rankMetric = "unique";
    if(!onBrand && !METRICS.some(m => m[0] === st.rankMetric)) st.rankMetric = "score";

    const [rankCountries, myCountry] = await Promise.all([
      rpc("ranking_countries", {}).then(many, () => []),
      myCountryCode()
    ]);
    const countryOpen = !!(myCountry && rankCountries.some(c => c.country === myCountry));
    if(!countryOpen) st.rankCountry = null;
    const [board, mine, summary, published] = await Promise.all([
      rpc("leaderboard", { metric: st.rankMetric, brand_filter: st.rankBrand || null, limit_n: 50, offset_n: 0, p_country: st.rankCountry || null }),
      rpc("my_rank", { metric: st.rankMetric, brand_filter: st.rankBrand || null, p_country: st.rankCountry || null }),
      rpc("my_ranking_summary", {}),
      

      rpc("catalogue_is_published", {})
    ]);
    const rows = many(board), me = one(mine), sum = one(summary);
    const catalogued = one(published) !== false;
    const chosen = METRICS.find(m => m[0] === st.rankMetric);

    let head = `<div class="soc-card"><div class="soc-row" style="gap:10px;flex-wrap:wrap">
      <select class="soc-sel" id="rankmetric">${metrics.map(([k, l]) =>
        `<option value="${k}"${k === st.rankMetric ? " selected" : ""}>${E(l)}</option>`).join("")}</select>
      <select class="soc-sel" id="rankbrand"><option value="">Every catalogue</option>${
        brands.map(b => `<option value="${E(b.brand)}"${b.brand === st.rankBrand ? " selected" : ""}>${
          E(b.brand)} (${Number(b.releases).toLocaleString()} releases)</option>`).join("")}</select>
    </div>${chosen && !onBrand ? `<p class="soc-note">${E(chosen[2])}</p>` : ""}</div>`;

    

    let standing = "";
    if(sum && sum.rankings_opt_in === false){
      standing = `<div class="soc-card"><b>You have taken yourself off the boards.</b>
        <p class="soc-note">Nothing about your collection is counted or shown on any board while that is
        so. You can put yourself back at any time.</p>
        <div class="soc-act" style="margin-top:10px"><button type="button" class="soc-btn pri" data-go="privacy">Open Privacy</button></div></div>`;
    }else if(me && me.rank != null){
      const label = (metrics.find(m => m[0] === st.rankMetric) || [0, "Score"])[1];
       
      const tie = rows.find(r => Number(r.value) === Number(me.value) && Number(r.rank) < Number(me.rank));
      const place = tie ? Number(tie.rank) : Number(me.rank);
      const jointMe = !!tie || rows.some(r => !r.is_me && Number(r.value) === Number(me.value));
      standing = `<div class="soc-card"><b>You are ${jointMe ? "joint " : ""}${E(ordinal(place))} of ${
        Number(me.eligible).toLocaleString()} ${Number(me.eligible) === 1 ? "collector" : "collectors"}${st.rankCountry ? " in " + E(typeof window.m164CountryIn === "function" ? window.m164CountryIn(st.rankCountry) : st.rankCountry) : ""}</b><i class="soc-note" style="display:block">${
        E(label)}: ${Number(me.value).toLocaleString()}${st.rankBrand ? " in " + E(st.rankBrand) : ""}.</i></div>`;
    }else if(st.rankMetric === "value" && sum && sum.value_ranking_opt_in === false){
      standing = `<div class="soc-card"><b>You are not on the value board.</b>
        <p class="soc-note">Being in the rankings is not consent to this one. It is a separate switch,
        because this board says something about money.</p>
        <div class="soc-act" style="margin-top:10px"><button type="button" class="soc-btn" data-go="privacy">Open Privacy</button></div></div>`;
    }else if(st.rankMetric === "value" && sum && sum.value_eligible === false){
      standing = `<div class="soc-card"><b>Not enough of your collection has a value yet.</b>
        <p class="soc-note">This board asks for a value on at least ten releases and on most of the
        collection, so that a figure covering a tenth of a shelf is not stood next to one covering all of it.</p></div>`;
    }else if(!rows.length && st.rankBrand){
      standing = `<div class="soc-card"><b>No board for this catalogue.</b>
        <p class="soc-note">A completion figure against a short list says more about the list than the
        collector, so a catalogue needs twenty-five releases on file before it gets a board.</p></div>`;
    }

    const cid = await creator();
    

    const shown = st.rankScope === "friends" ? rows.filter(r => r.is_me || r.friend_state === "friends") : rows;
    const places = sharedPlaces(rows);
    const hasMgt = brands.some(b => b.brand === "Mini GT");
    const scope = `<div class="soc-sub" id="rankscope" style="border:0;padding:0;margin:0 0 10px">
      <button type="button" data-rs="all"${st.rankScope !== "friends" && !st.rankCountry ? ' class="on"' : ""}>Everyone</button>
      ${countryOpen ? `<button type="button" data-rs="country"${st.rankCountry && st.rankScope !== "friends" ? ' class="on"' : ""}>${countryLabel(myCountry)}</button>` : ""}
      <button type="button" data-rs="friends"${st.rankScope === "friends" ? ' class="on"' : ""}>Friends</button>
      ${hasMgt ? `<button type="button" data-rs="mgt"${st.rankBrand === "Mini GT" && st.rankMetric === "completion" ? ' class="on"' : ""}>Mini GT completeness</button>` : ""}</div>`;
    

    const scopeNote = st.rankScope === "friends" && rows.length
      ? `<p class="soc-note" style="margin:0 0 10px">Your friends among the top ${rows.length.toLocaleString()} on this board, with their places on the whole board.</p>`
      : "";
    const list = shown.length
      ? scopeNote + `<div class="soc-card" style="padding:0">${shown.map(r => `
          <div class="soc-rank${r.is_me ? " me" : ""}">
            <span class="soc-pos"${places.joint(r.user_id) ? ' title="Shared place: the same total as another collector"' : ""}>${
              places.joint(r.user_id) ? "=" : ""}${Number(places.pos(r.user_id)).toLocaleString()}</span>
            <button type="button" class="soc-id" data-open="${E(r.user_id)}">
              ${avatar(r, 34)}
              <span class="soc-grow"><b>${who(r)}${r.is_me ? " (you)" : ""}${
                r.user_id === cid ? '<span class="soc-chip-c">Creator</span>' : ""}</b>
              <i>${E(r.extra || "")}</i></span></button>
            <span class="soc-val">${Number(r.value).toLocaleString()}</span>
          </div>`).join("")}</div>`
      : st.rankScope === "friends" && rows.length
        ? `<p class="soc-none">None of your friends are in the top ${rows.length} on this board yet.</p>`
      : catalogued
        ? `<p class="soc-none">Nobody is on this board yet.</p>`
        

        : `<p class="soc-none">The catalogue has not been published yet, so there is nothing
             for these boards to count against. They will fill once it is.</p>`;

    setTimeout(() => {
      const m = g("rankmetric"), b = g("rankbrand");
      if(m) m.onchange = () => { st.rankMetric = m.value; paintClub(); };
      if(b) b.onchange = () => { st.rankBrand = b.value; paintClub(); };
      const sc = g("rankscope");
      if(sc) sc.onclick = e => {
        const x = e.target.closest("button[data-rs]"); if(!x) return;
        if(x.dataset.rs === "mgt"){ st.rankBrand = "Mini GT"; st.rankMetric = "completion"; }
        else if(x.dataset.rs === "country"){ st.rankCountry = myCountry; st.rankScope = "all"; }
        else { st.rankScope = x.dataset.rs; st.rankCountry = null; }
        paintClub();
      };
    }, 0);

    return head + scope + standing + list + `<p class="soc-note">Collectors with the same total share a place, shown with =.</p><p class="soc-note">A board shows a total and nothing else.
      A collector can stand at the top of one with a collection nobody can read: the boards are
      built from figures the server works out, never by reading anybody's collection into anybody's
      browser, and a place on a board is not a way into a shelf. Anyone who would rather not appear
      can say so in Privacy.</p>`;
  }

   
  

  const ACT = {
    

    added_car:      d => "added " + (d.car_number ? (titleOf(d.car_number) || d.car_number) : "a car"),
    added_showcase: () => "changed their showcase",
    earned_badge:   d => (d.meta && (d.meta.name || d.meta.badge)) ? badgeSaid(d.meta) : "earned a badge",
    completed_range:d => "completed " + ((d.meta && d.meta.range) ? d.meta.range : "a range"),
    milestone:      d => "passed a milestone",
    looking_for:    d => "is looking for " + (d.car_number ? (titleOf(d.car_number) || d.car_number) : "a car"),
    spare:          d => "has a spare " + (d.car_number ? (titleOf(d.car_number) || d.car_number) : "car")
  };
  

  function badgeSaid(m){
    try{
      if(m.badge && typeof badgeEventText === "function")
        return badgeEventText(m.badge, m.name, m.tier, typeof m.upgraded === "boolean" ? m.upgraded : undefined, true);
    }catch(_){}
    return "earned the " + (m.name || badgeLabel(m.badge)) + " badge";
  }
  function badgeLabel(id){
    try{
      if(typeof badgeState === "function"){
        const S = badgeState(); const x = S && S.by ? S.by[id] : null;
        if(x && x.def && x.def.name) return x.def.name;
      }
    }catch(_){}
    return String(id || "").replace(/[-_]/g, " ");
  }
  const FEED_SCOPES = [["all","Everyone you know"],["friends","Friends"],["following","Following"],["mine","You"]];

  

  const REACT = { on: null, by: new Map(), open: new Set() };
  const HEART = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" aria-hidden="true"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>';
  const HEART_ON = HEART.replace('fill="none"', 'fill="currentColor"');
  const missingFn = e => /PGRST202|Could not find the function|HTTP 404/.test(String(e && e.message || e));
  async function loadReactions(rows){
    REACT.by = new Map();
    if(REACT.on === false || !rows.length) return;
    try{
      const got = many(await rpc("activity_social", { ids: rows.map(r => r.id).filter(Boolean).slice(0, 100) }));
      REACT.on = true;
      for(const x of got) REACT.by.set(String(x.activity_id), x);
    }catch(e){ if(missingFn(e)) REACT.on = false; }
  }
  function likeBtn(id, x, mine){
    const n = Number((x && x.likes) || 0), on = !!(x && x.i_like);
    const word = n === 1 ? "1 like" : n.toLocaleString() + " likes";
    if(mine) return n ? `<span class="soc-like" style="cursor:default">${HEART} ${E(word)}</span>` : "";
    return `<button type="button" class="soc-like" data-like="${E(id)}" aria-pressed="${on}" aria-label="${on ? "Unlike" : "Like"}${n ? ", " + E(word) : ""}">${on ? HEART_ON : HEART}${n ? " " + n.toLocaleString() : " Like"}</button>`;
  }
  function reactRow(r){
    if(REACT.on !== true || !r.id) return "";
    const id = String(r.id), x = REACT.by.get(id) || { likes: 0, i_like: false, comments: 0 };
    const c = Number(x.comments || 0);
    return `<div class="soc-react" data-react="${E(id)}">${likeBtn(id, x, !!r.is_me)}
      <button type="button" class="soc-ctog" data-cmts="${E(id)}" aria-expanded="${REACT.open.has(id)}">${
        c ? (c === 1 ? "1 comment" : c.toLocaleString() + " comments") : "Comment"}</button></div>
      <div class="soc-cmts" id="cm-${E(id)}"${REACT.open.has(id) ? "" : " hidden"}></div>`;
  }
  async function paintComments(id){
    const host = g("cm-" + id); if(!host) return;
    host.hidden = false;
    host.innerHTML = `<p class="soc-note" style="margin:0">Loading.</p>`;
    let rows = [];
    try{ rows = many(await rpc("activity_comments", { p_activity: id, limit_n: 100 })); }
    catch(e){ host.innerHTML = `<p class="soc-note" style="margin:0">The comments did not load. ${E(e.message || "")}</p>`; return; }
    host.innerHTML = rows.map(c => `<div class="soc-cmt">
        <button type="button" class="soc-id" data-open="${E(c.user_id)}" style="flex:none;gap:0">${avatar(c, 26)}</button>
        <span class="soc-grow"><b>${who(c)}${c.is_me ? " (you)" : ""}</b> ${E(c.body)}<i>${E(ago(c.created_at))}${
          c.can_delete ? ` · <button type="button" class="soc-link" data-cdel="${E(c.id)}" data-cof="${E(id)}">Delete</button>` : ""}</i></span></div>`).join("")
      + `<form class="soc-cform" data-cform="${E(id)}">
          <label class="vh" for="ct-${E(id)}">Write a comment</label>
          <textarea class="soc-in" id="ct-${E(id)}" maxlength="500" rows="1" placeholder="Write a comment"></textarea>
          <button type="submit" class="soc-btn pri">Post</button></form>
        <p class="soc-note" style="margin:4px 0 0">Seen by whoever can see this line. Be kind: up to 500 characters.</p>`;
  }
  function setCount(id, kind, n){
    const row = document.querySelector(`[data-react="${window.CSS && window.CSS.escape ? window.CSS.escape(id) : id}"]`); if(!row) return;
    const x = REACT.by.get(id) || { likes: 0, i_like: false, comments: 0 };
    Object.assign(x, kind); REACT.by.set(id, x);
    if(kind.comments !== undefined){
      const t = row.querySelector("[data-cmts]"); const c = Number(x.comments || 0);
      if(t) t.textContent = c ? (c === 1 ? "1 comment" : c.toLocaleString() + " comments") : "Comment";
    }
    if(kind.likes !== undefined){
      const b = row.querySelector("[data-like]"); if(b) b.outerHTML = likeBtn(id, x, false);
    }
  }
  const CFRIENDLY = { empty: "Write something first.", too_long: "That is over 500 characters.",
    not_allowed: "You cannot comment on that line.", too_many: "That is a lot of comments at once. Try again in a few minutes." };
  document.addEventListener("click", async e => {
    const b = e.target.closest("[data-like],[data-cmts],[data-cdel]");
    if(!b || !b.closest("#club")) return;
    e.preventDefault();
    const d = b.dataset;
    if(d.cmts){
      const id = d.cmts, open = !REACT.open.has(id);
      if(open){ REACT.open.add(id); b.setAttribute("aria-expanded", "true"); await paintComments(id);
        const t = g("ct-" + id); if(t) t.focus(); }
      else { REACT.open.delete(id); b.setAttribute("aria-expanded", "false"); const h = g("cm-" + id); if(h) h.hidden = true; }
      return;
    }
    if(d.like){
      const id = d.like, on = b.getAttribute("aria-pressed") !== "true";
      b.disabled = true;
      try{
        const r = one(await rpc("activity_like", { p_activity: id, p_on: on }));
        if(r) setCount(id, { likes: Number(r.likes || 0), i_like: !!r.i_like });
        else { say("You cannot like that line."); b.disabled = false; }
      }catch(err){ b.disabled = false; say(err.message || String(err), "bad"); }
      return;
    }
    if(d.cdel){
      if(b.dataset.sure !== "1"){ b.dataset.sure = "1"; b.textContent = "Really delete?"; return; }
      try{
        const r = await rpc("activity_comment_delete", { p_id: d.cdel });
        if(r === "ok"){ const x = REACT.by.get(d.cof) || {}; setCount(d.cof, { comments: Math.max(0, Number(x.comments || 1) - 1) }); await paintComments(d.cof); }
        else say("That comment cannot be deleted.");
      }catch(err){ say(err.message || String(err), "bad"); }
    }
  }, false);
  document.addEventListener("submit", async e => {
    const f = e.target.closest && e.target.closest("form[data-cform]");
    if(!f || !f.closest("#club")) return;
    e.preventDefault();
    const id = f.dataset.cform, t = f.querySelector("textarea"), btn = f.querySelector("button[type=submit]");
    const body = String(t && t.value || "").trim();
    if(!body){ say(CFRIENDLY.empty); return; }
    if(body.length > 500){ say(CFRIENDLY.too_long); return; }
    btn.disabled = true;
    try{
      const r = await rpc("activity_comment_add", { p_activity: id, p_body: body });
      if(r === "ok"){ const x = REACT.by.get(id) || {}; setCount(id, { comments: Number(x.comments || 0) + 1 }); await paintComments(id); }
      else { say(CFRIENDLY[r] || String(r)); btn.disabled = false; }
    }catch(err){ btn.disabled = false; say(err.message || String(err), "bad"); }
  }, false);
   
  window.SOCIAL_OPEN_FEED = function(scope, openId){
    clubTab = "feed"; if(scope) feedScope = scope;
    if(openId) REACT.open.add(String(openId));
    if(typeof setView === "function") setView("club");
    setTimeout(() => { const sub = g("clubsub");
      if(sub){ [...sub.children].forEach(x => x.classList.toggle("on", x.dataset.k === "feed")); paintClub(); } }, 60);
  };

  async function viewFeed(){
    const [feed] = await Promise.all([
      rpc("activity_feed", { limit_n: 60, offset_n: 0, scope: feedScope }),
      myPrivacy().catch(() => null)
    ]);
    const rows = many(feed);
    await loadReactions(rows);
    setTimeout(() => { for(const id of REACT.open) if(g("cm-" + id)) paintComments(id); }, 0);
    const picker = `<div class="soc-sub" id="feedsub" style="border:0;padding:0;margin:0 0 14px">${
      FEED_SCOPES.map(([k, l]) => `<button type="button" data-f="${k}"${k === feedScope ? ' class="on"' : ""}>${E(l)}</button>`).join("")}</div>`;
    setTimeout(() => {
      const sub = g("feedsub");
      if(sub) sub.onclick = e => {
        const b = e.target.closest("button[data-f]"); if(!b) return;
        feedScope = b.dataset.f; paintClub();
      };
    }, 0);
    if(!rows.length){
      const shut = !PRIV_LAST || !PRIV_LAST.activity_visibility || PRIV_LAST.activity_visibility === "private";
      return picker + `<p class="soc-none">Nothing here yet. New cars and badges from the people
        you follow and your friends show here, where they share their activity.</p>` + (shut
        ? `<div class="soc-card"><b>Your own activity is set to Only me.</b>
            <p class="soc-note">Nothing you add is shown to anybody. Share it with friends or
            followers in Privacy if you want them to see your new cars.</p>
            <div class="soc-act" style="margin-top:10px"><button type="button" class="soc-btn" data-go="privacy">Open Privacy</button></div></div>`
        : "");
    }
    return picker + `<div class="soc-card" style="padding:4px 16px">${rows.map(r => {
      const line = (ACT[r.kind] || (d => String(d.kind).replace(/_/g, " ")))(r);
      const num = r.car_number ? String(r.car_number) : "";
      return `<div class="soc-set">
        <button type="button" class="soc-id" data-open="${E(r.user_id)}" style="flex:none;gap:9px">
          ${avatar(r, 32)}<span class="soc-grow"><b>${who(r)}${r.is_me ? " (you)" : ""}</b></span></button>
        <span class="soc-grow"><i>${E(line)}${
          num ? ` · <button type="button" class="soc-link" data-car="${E(num)}">Open</button>` : ""
        } · ${E(ago(r.created_at))}</i>${reactRow(r)}</span></div>`;
    }).join("")}</div>`;
  }

   
  

  const SWITCHES = [
    ["rankings_opt_in", "Show me in the community rankings",
     "Your totals are counted and your name can appear on a board. Nothing about a particular car goes with them, and a board never opens a collection: a collector can be first on it with a collection nobody can read.",
     true],
    ["value_ranking_opt_in", "Include me in Most Valuable Collections",
     "A separate choice on purpose, and off until you make it. That board is about what a collection is estimated to be worth. It is never what you paid, and nobody sees a price you entered.",
     false]
  ];
  const CHOICES = [
    ["collection_visibility", "Who can see my collection",
     [["private","Only me"],["friends","Friends"],["public","Any signed-in collector"]]],
    ["wishlist_visibility", "Who can see my want list",
     [["private","Only me"],["friends","Friends"],["public","Any signed-in collector"]]],
    ["activity_visibility", "Who can see what I have been adding",
     [["private","Only me"],["friends","Friends"],["followers","People who follow me"]]]
  ];

  let PRIV_LAST = null;
  async function myPrivacy(){
    await PRIVACY.idle();
    PRIV_LAST = await PRIVACY.read(AUTH.me.id);
    return PRIV_LAST;
  }

  async function viewPrivacy(){
    const p = await myPrivacy();
    const blocks = many(await rpc("my_blocks", {}));
    let h = `<p class="soc-h">Who can see what</p>`;
    h += `<div class="soc-card">` + CHOICES.map(([k, label, opts]) =>
      `<div class="soc-set"><span class="soc-grow"><b>${E(label)}</b></span>
        <span class="soc-act"><select class="soc-sel" data-set="${k}">${opts.map(([v, l]) =>
          `<option value="${v}"${(p[k] || "private") === v ? " selected" : ""}>${E(l)}</option>`).join("")}</select></span></div>`).join("") + `</div>`;
    h += `<p class="soc-note">"Any signed-in collector" means the people who have an account
      here. Nothing on these screens is served to the open internet, and nothing at all is
      served to somebody who is not signed in. Turning your activity to "Only me" also
      deletes the activity already recorded, rather than merely hiding it.</p>`;
    h += `<p class="soc-h">Community rankings</p>`;
    h += `<div class="soc-card">` + SWITCHES.map(([k, label, note]) =>
      `<div class="soc-set"><span class="soc-grow"><b>${E(label)}</b><i>${E(note)}</i></span>
        <span class="soc-act"><button type="button" class="soc-btn${p[k] ? " pri" : ""}" data-flip="${k}"
          aria-pressed="${p[k] ? "true" : "false"}">${p[k] ? "On" : "Off"}</button></span></div>`).join("") + `</div>`;
    h += `<p class="soc-h">Your profile</p>`;
    h += `<p class="soc-note">Your name, handle and picture can be found by any other collector,
      and there is no setting that hides you from the community while you are part of it.
      If somebody is bothering you, block them: that closes every route between you, in
      both directions, and ends any friendship and any following either way.</p>`;
    h += `<p class="soc-h">Blocked</p>`;
    h += blocks.length
      ? blocks.map(b => personRow(b, `<button type="button" class="soc-btn" data-unblock="${E(b.user_id)}">Unblock</button>`)).join("")
      : `<p class="soc-none">You have not blocked anybody.</p>`;
    h += `<p class="soc-note">Unblocking does not put a friendship or a follow back: those
      were ended, and getting one back is somebody asking again.</p>`;

    setTimeout(() => {
      const host = g("clubbody"); if(!host) return;
      const change = async (what, good) => {
        host.querySelectorAll("[data-flip],[data-set]").forEach(x => { x.disabled = true; });
        const r = await PRIVACY.save(AUTH.me.id, what);
        say(r.ok ? good : PRIVACY.words(r), r.ok ? undefined : "bad");
        if(clubTab === "privacy") paintClub();
      };
      host.querySelectorAll("[data-flip]").forEach(b => {
        b.onclick = () => { const on = b.getAttribute("aria-pressed") !== "true";
          change({ [b.dataset.flip]: on }, on ? "Turned on." : "Turned off."); };
      });
      host.querySelectorAll("[data-set]").forEach(sel => {
        sel.onchange = () => change({ [sel.dataset.set]: sel.value }, "Saved.");
      });
    }, 0);
    return h;
  }

  


  

  function ensureSheet(){
    if(g("socmask")) return;
    const wrap = document.createElement("div");
    wrap.className = "sheetmask"; wrap.id = "socmask"; wrap.hidden = true;
    wrap.innerHTML = `<div class="sheet" id="socsheet" role="dialog" aria-modal="true"
        aria-label="A collector" tabindex="-1">
      <div class="sheethead"><b id="soctitle">Collector</b>
        <button class="iconbtn" id="socx" type="button">Close</button></div>
      <div class="sheetbody" id="socbody"></div></div>`;
    document.body.appendChild(wrap);
    g("socx").onclick = () => closeSheet("soc");
    wrap.onclick = e => { if(e.target === wrap) closeSheet("soc"); };
  }

  

  const PAGE_N = 500, PAGE_MAX = 40;
  async function allPages(fn, id, args){
    const sizeFn = fn === "view_wishlist" ? "wishlist_size" : "collection_size";
    let total = null;
    try { total = one(await rpc(sizeFn, { owner: id })); } catch(e) { total = null; }
    if(total && typeof total === "object") total = total.collection_size ?? total.wishlist_size ?? null;
    const out = [];
    for(let page = 0; page < PAGE_MAX; page++){
      const got = many(await rpc(fn, Object.assign({}, args, { limit_n: PAGE_N, offset_n: page * PAGE_N })));
      out.push.apply(out, got);
      if(got.length < PAGE_N) break;                  
      if(total != null && out.length >= total) break;
    }
    return out;
  }

  

  const SHOW_ALL = new Set();
  

  let LAST = null;

  function drawCollector(){
    if(!LAST) return;
    g("socbody").innerHTML = collectorHtml(LAST.card, LAST.coll, LAST.wish, LAST.show, LAST.cmp);
  }

  async function openCollector(id){
    ensureSheet();
    g("soctitle").textContent = "Collector";
    g("socbody").innerHTML = `<p class="soc-none">Loading.</p>`;
    openSheet("soc");
    try{
      const card = one(await rpc("collector_card", { owner: id }));
      if(!card){
        g("socbody").innerHTML = `<p class="soc-none">This collector's page is not open to you.
          A collector is findable and readable only where they chose to be.</p>`;
        return;
      }
      g("soctitle").textContent = (card.display_name || card.username || "Collector");
      const [coll, wish, show, cmp] = await Promise.all([
        card.collection_visible ? allPages("view_collection", id,
                                    { owner: id, brand_filter: null }) : Promise.resolve([]),
        card.wishlist_visible   ? allPages("view_wishlist", id,
                                    { owner: id }) : Promise.resolve([]),
        rpc("view_showcase", { owner: id }),
        card.is_self ? Promise.resolve(null) : rpc("compare_summary", { other: id })
      ]);
       
      if(card.is_creator) g("soctitle").textContent += " · Creator";
      LAST = { id: id, card: card, coll: many(coll), wish: many(wish),
               show: many(show), cmp: one(cmp) };
      drawCollector();
    }catch(e){
      g("socbody").innerHTML = `<div class="soc-card"><b>That did not load.</b>
        <p class="soc-note">${E(e.message || String(e))}</p></div>`;
    }
  }

  

  function titleOf(n){
    try{
      if(typeof DATA !== "undefined" && Array.isArray(DATA)){
        const d = DATA.find(x => x && x.n === n);
        if(d && d.t) return d.t;
      }
    }catch(_){}
    return "";
  }
  function numRow(n, extra){
    const t = titleOf(n);
    return `<div class="soc-set"><span class="soc-grow"><b>${E(t || n)}</b>
      <i>${E(t ? n : "")}${extra ? (t ? " · " : "") + E(extra) : ""}</i></span>
      <span class="soc-act"><button type="button" class="soc-btn" data-car="${E(n)}">Open</button></span></div>`;
  }

  function collectorHtml(c, coll, wish, show, cmp){
    let h = `<div class="soc-row" style="margin:0 0 14px;align-items:flex-start">${avatar(c, 56)}
      <span class="soc-grow"><b style="font-size:17px">${who(c)}${creatorChip(c)}</b>
      <i>${handle(c)}${c.collector_since ? (handle(c) ? " · " : "") + "collecting since " + E(String(c.collector_since).slice(0,4)) : ""}</i>
      <i style="margin-top:4px">
        <button type="button" class="soc-link" data-people="followers" data-of="${E(c.user_id)}"><b>${Number(c.followers||0).toLocaleString()}</b> followers</button>
        · <button type="button" class="soc-link" data-people="following" data-of="${E(c.user_id)}"><b>${Number(c.following||0).toLocaleString()}</b> following</button>
        ${c.follows_me && !c.is_self ? ' · follows you' : ""}</i></span></div>`;
    if(c.bio) h += `<p class="soc-note" style="margin:0 0 14px">${E(c.bio)}</p>`;
    if(c.favourite_brands && c.favourite_brands.length)
      h += `<p style="margin:0 0 14px">${c.favourite_brands.map(b => `<span class="soc-pill">${E(b)}</span>`).join("")}</p>`;

    if(!c.is_self){
       
      h += `<div class="soc-act" style="margin:0 0 16px">`
         + followBtn(c) + friendBtn(c)
         + (c.friend_state === "friends"
            ? `<button type="button" class="soc-btn" data-compare="${E(c.user_id)}">Compare collections</button>
               <button type="button" class="soc-btn warn" data-unfriend="${E(c.user_id)}">Remove friend</button>` : "")
         + `<button type="button" class="soc-btn warn" data-block="${E(c.user_id)}">Block</button></div>`;
    }

    h += `<div class="soc-card"><div class="soc-row" style="gap:18px;flex-wrap:wrap">
      ${[["unique_releases","releases"],["physical_pieces","pieces"],["on_the_way","on the way"],
         ["brands_collected","catalogues"],["marques_collected","marques"],["badges","badges"]]
        .map(([k, l]) => `<span><b style="font-size:18px">${Number(c[k] || 0).toLocaleString()}</b>
          <i style="display:block;font-style:normal;color:var(--tx2);font-size:12px">${l}</i></span>`).join("")}
    </div></div>`;

    if(cmp){
      h += `<p class="soc-h">You and them</p><div class="soc-card"><div class="soc-row" style="gap:18px;flex-wrap:wrap">
        ${[["in_both","both have"],["only_mine","only you"],["only_theirs","only them"],
           ["my_wants_they_own","they own, you want"],["their_spares_i_want","their spares you want"]]
          .map(([k, l]) => `<span><b style="font-size:18px">${Number(cmp[k] || 0).toLocaleString()}</b>
            <i style="display:block;font-style:normal;color:var(--tx2);font-size:12px">${l}</i></span>`).join("")}
      </div>${cmp.shared_brands && cmp.shared_brands.length
        ? `<p class="soc-note">Both collect ${cmp.shared_brands.map(b => E(b)).join(", ")}.</p>` : ""}</div>`;
    }

    if(show.length){
      h += `<p class="soc-h">Their showcase</p><div class="soc-card" style="padding:4px 16px">${
        show.map(s2 => numRow(s2.car_number, s2.note || "")).join("")}</div>`;
    }

    

    h += `<p class="soc-h">Collection</p>`;
    if(!c.collection_visible){
      h += `<p class="soc-none">${
        c.collection_privacy === "private"
          ? "Private collection. Only " + who(c) + " can see what is on these shelves, and being friends or following does not change that."
          : c.friend_state === "friends"
            ? "Private collection."
            : "Kept for friends. Ask, and they decide."}</p>`;
    }else if(!coll.length){
      h += `<p class="soc-none">Nothing on the shelf yet.</p>`;
    }else{
      

      const SHOWN = SHOW_ALL.has(c.user_id) ? coll.length : 200;
      h += `<div class="soc-card" style="padding:4px 16px">${coll.slice(0, SHOWN).map(r =>
        numRow(r.car_number, [r.qty > 1 ? r.qty + " copies" : "", r.condition || "", r.spare ? "spare" : ""]
          .filter(Boolean).join(" · "))).join("")}</div>`;
      if(coll.length > SHOWN)
        h += `<p class="soc-note">Showing the first ${SHOWN.toLocaleString()} of
          ${coll.length.toLocaleString()}.
          <button type="button" class="soc-btn" data-showall="${E(c.user_id)}">Show all
          ${coll.length.toLocaleString()}</button></p>`;
      else if(coll.length > 200)
        h += `<p class="soc-note">All ${coll.length.toLocaleString()} of them.</p>`;
      h += `<p class="soc-note">What a collector paid, where they bought it and anything they wrote for
        themselves are not here, and are not in what the server sent.</p>`;
    }

    h += `<p class="soc-h">Want list</p>`;
    if(!c.wishlist_visible){
      h += `<p class="soc-none">${c.friend_state === "friends"
        ? "Kept to themselves."
        : "Kept for friends."}</p>`;
    }else if(!wish.length){
      h += `<p class="soc-none">Nothing on the want list.</p>`;
    }else{
      const WSHOWN = SHOW_ALL.has(c.user_id) ? wish.length : Math.min(wish.length, 200);
      h += `<div class="soc-card" style="padding:4px 16px">${wish.slice(0, WSHOWN).map(r =>
        numRow(r.car_number, r.looking_for ? "actively looking" : "")).join("")}</div>`;
      if(wish.length > WSHOWN)
        h += `<p class="soc-note">Showing the first ${WSHOWN.toLocaleString()} of
          ${wish.length.toLocaleString()}.
          <button type="button" class="soc-btn" data-showall="${E(c.user_id)}">Show all</button></p>`;
    }
    return h;
  }

   
  async function openPeopleList(kind, owner){
    ensureSheet();
    g("soctitle").textContent = kind === "followers" ? "Followers" : "Following";
    g("socbody").innerHTML = `<p class="soc-none">Loading.</p>`;
    openSheet("soc");
    try{
      const rows = many(await rpc(kind === "followers" ? "followers_of" : "following_of",
                                 { owner: owner, limit_n: 100, offset_n: 0 }));
      g("socbody").innerHTML = rows.length
        ? rows.map(p => personRow(p)).join("")
        : `<p class="soc-none">${kind === "followers" ? "Nobody yet." : "Not following anybody yet."}</p>`;
    }catch(e){
      g("socbody").innerHTML = `<div class="soc-card"><b>That did not load.</b>
        <p class="soc-note">${E(e.message || String(e))}</p></div>`;
    }
  }

  async function openCompare(id){
    ensureSheet();
    g("soctitle").textContent = "Compare";
    g("socbody").innerHTML = `<p class="soc-none">Loading.</p>`;
    openSheet("soc");
    try{
      const [sum, rows] = await Promise.all([
        rpc("compare_summary", { other: id }),
        rpc("compare_collections", { other: id, limit_n: 400 })
      ]);
      const s = one(sum), list = many(rows);
      const bucket = k => list.filter(r => r.bucket === k);
      const sec = (title, k, note) => {
        const rs = bucket(k);
        return `<p class="soc-h">${E(title)}</p>${rs.length
          ? `<div class="soc-card" style="padding:4px 16px">${rs.slice(0, 150).map(r => numRow(r.car_number, "")).join("")}</div>`
          + (rs.length > 150 ? `<p class="soc-note">Showing the first 150 of ${rs.length.toLocaleString()}.</p>` : "")
          : `<p class="soc-none">${E(note)}</p>`}`;
      };
      g("socbody").innerHTML =
        (s ? `<div class="soc-card"><div class="soc-row" style="gap:18px;flex-wrap:wrap">
          ${[["in_both","both have"],["only_mine","only you"],["only_theirs","only them"]]
            .map(([k, l]) => `<span><b style="font-size:18px">${Number(s[k] || 0).toLocaleString()}</b>
              <i style="display:block;font-style:normal;color:var(--tx2);font-size:12px">${l}</i></span>`).join("")}
        </div></div>` : "")
        + sec("They own, you do not", "theirs", "Nothing they have that you do not.")
        + sec("You own, they do not", "mine", "Nothing you have that they do not.")
        + sec("Both of you", "both", "Nothing in common yet.");
    }catch(e){
      g("socbody").innerHTML = `<div class="soc-card"><b>That did not load.</b>
        <p class="soc-note">${E(e.message || String(e))}</p></div>`;
    }
  }

  

  const NEWS_TABS = [["you","For you"],["all","Everything"],["events","Events"]];
  const CATS = [["", "Everything"],["upcoming_release","Announced"],["new_release","Out now"],
                ["collaboration","Collaborations"],["exclusive","Exclusives"],
                ["event","At a show"],["brand","From the makers"]];

  function newsShell(){
    return `<div class="soc-wrap">
      <div class="soc-sub" id="newssub">${NEWS_TABS.map(([k, l]) =>
        `<button type="button" data-k="${k}"${k === st.newsScope ? ' class="on"' : ""}>${E(l)}</button>`).join("")}</div>
      <div id="newsbody"><p class="soc-none">Loading.</p></div>
    </div>`;
  }
  function drawNews(){
    const room = g("news"); if(!room) return;
    room.innerHTML = newsShell();
    g("newssub").onclick = e => {
      const b = e.target.closest("button[data-k]"); if(!b) return;
      st.newsScope = b.dataset.k;
      [...g("newssub").children].forEach(x => x.classList.toggle("on", x === b));
      paintNews();
    };
    paintNews();
  }
  function paintNews(){
    const body = g("newsbody"); if(!body) return;
    if(st.newsScope === "events") return into(body, viewEvents);
    return into(body, viewNews);
  }

  async function viewNews(){
    const rows = many(await rpc("news_feed", {
      scope: st.newsScope === "you" ? "you" : "all",
      category_filter: st.newsCat || null, brand_filter: null, limit_n: 40, offset_n: 0 }));
    const filter = `<div class="soc-card"><div class="soc-row" style="gap:10px;flex-wrap:wrap">
      <select class="soc-sel" id="newscat">${CATS.map(([k, l]) =>
        `<option value="${k}"${k === st.newsCat ? " selected" : ""}>${E(l)}</option>`).join("")}</select>
      </div></div>`;
    setTimeout(() => { const c = g("newscat"); if(c) c.onchange = () => { st.newsCat = c.value; paintNews(); }; }, 0);

    if(!rows.length){
      return filter + `<p class="soc-none">${st.newsScope === "you"
        ? "Nothing yet for the catalogues you collect. Everything shows what has come in across all of them."
        : "Nothing yet. The sources are read once a day."}</p>`;
    }
    return filter + rows.map(n => {
      const when = n.published_on ? day(n.published_on) : "";
      const rel = n.release_on
        ? (n.release_precision === "exact" ? "Out " + day(n.release_on)
           : "Expected " + day(n.release_on).replace(/^\d+ /, ""))
        : "";
      return `<div class="soc-card"><div class="soc-news">
        ${n.image_url ? `<img src="${E(n.image_url)}" alt="" loading="lazy" referrerpolicy="no-referrer">` : ""}
        <span class="soc-grow">
          <b style="display:block;font-size:15px;line-height:1.35">${E(n.headline)}</b>
          ${n.summary ? `<i style="display:block;font-style:normal;color:var(--tx2);font-size:13px;line-height:1.55;margin-top:5px">${E(n.summary)}</i>` : ""}
          <span style="display:block;margin-top:8px">
            ${(n.brands || []).map(b => `<span class="soc-pill">${E(b)}</span>`).join("")}
            ${rel ? `<span class="soc-pill">${E(rel)}</span>` : ""}
            ${n.mentions > 1 ? `<span class="soc-pill">${n.mentions} sources</span>` : ""}
          </span>
          ${(n.car_numbers || []).length
            ? `<span style="display:block;margin-top:8px" class="soc-act">${(n.car_numbers || []).slice(0,6).map(c =>
                `<button type="button" class="soc-btn" data-car="${E(c)}">${E(titleOf(c) || c)}</button>`).join("")}</span>` : ""}
          <i style="display:block;font-style:normal;color:var(--tx2);font-size:12px;margin-top:9px">
            ${when ? E(when) + " · " : ""}Reported by ${E(n.source_name || "a source")} ·
            <a href="${E(n.source_url)}" target="_blank" rel="noopener noreferrer nofollow">read it there</a></i>
        </span></div></div>`;
    }).join("") + `<p class="soc-note">MYMINI164 records what was announced and points at whoever reported it.
      The report itself belongs to them, so it is read on their page, not copied onto this one.</p>`;
  }

  async function viewEvents(){
    const rows = many(await rpc("events_feed", {
      when_filter: st.eventsWhen, country_filter: null, limit_n: 60, offset_n: 0 }));
    const picker = `<div class="soc-card"><div class="soc-row" style="gap:10px;flex-wrap:wrap">
      <select class="soc-sel" id="evwhen">${[["upcoming","Coming up"],["past","Been and gone"],
        ["saved","Ones you saved"],["all","All of them"]].map(([k, l]) =>
        `<option value="${k}"${k === st.eventsWhen ? " selected" : ""}>${E(l)}</option>`).join("")}</select>
      </div></div>`;
    setTimeout(() => { const w = g("evwhen"); if(w) w.onchange = () => { st.eventsWhen = w.value; paintNews(); }; }, 0);

    if(!rows.length) return picker + `<p class="soc-none">Nothing listed. An event appears here only once a
      real date has been published by the people running it; nothing is guessed from last year's.</p>`;

    return picker + rows.map(e2 => {
      const where = [e2.venue, e2.city, e2.country].filter(Boolean).map(E).join(", ");
      const when = e2.date_precision === "exact" ? span(e2.starts_on, e2.ends_on)
                 : e2.starts_on ? "Around " + day(e2.starts_on) : "Date not announced";
      return `<div class="soc-card"><div class="soc-row" style="align-items:flex-start">
        <span class="soc-grow">
          <b style="font-size:15px">${E(e2.name)}</b>
          <i style="display:block;font-style:normal;color:var(--tx2);font-size:13px;line-height:1.6;margin-top:4px">
            ${E(when)}${where ? " · " + where : ""}</i>
          ${e2.summary ? `<i style="display:block;font-style:normal;color:var(--tx2);font-size:12.5px;line-height:1.55;margin-top:6px">${E(e2.summary)}</i>` : ""}
          <span style="display:block;margin-top:8px">
            <span class="soc-pill">${E(e2.status === "ongoing" ? "On now" : e2.status === "completed" ? "Finished" : e2.status)}</span>
            ${(e2.brands || []).map(b => `<span class="soc-pill">${E(b)}</span>`).join("")}
          </span>
          <i style="display:block;font-style:normal;color:var(--tx2);font-size:12px;margin-top:9px">
            ${e2.official_url ? `<a href="${E(e2.official_url)}" target="_blank" rel="noopener noreferrer nofollow">the organisers</a> · ` : ""}
            <a href="${E(e2.source_url)}" target="_blank" rel="noopener noreferrer nofollow">where this was read</a></i>
        </span>
        <span class="soc-act"><button type="button" class="soc-btn${e2.saved ? " pri" : ""}"
          data-save="${E(e2.id)}" data-on="${e2.saved ? "1" : "0"}">${e2.saved ? "Saved" : "Save"}</button></span>
      </div></div>`;
    }).join("");
  }

  

  

  function openCarByNumber(n, fromEl){
    n = String(n == null ? "" : n);
    const open = d => {
      closeSheet("soc");
      if(typeof current !== "undefined"){ current = [d]; openCard(0); return true; }
      return false;
    };
    try{
      if(typeof byNum !== "undefined" && byNum && typeof openCard === "function"){
        const d = byNum.get(n);
        if(d) return open(d);
        /* a version code such as MGT00900-007E opens the entry it lives inside */
        if(typeof variantIndex === "function"){
          const v = variantIndex().get(n);
          const host = v && byNum.get(v.host);
          if(host) return open(host);
        }
        /* a shop style suffix on a Mini GT or Kaido House number (MGT01414-L) opens the main entry */
        const m = /^((?:MGTS?|KHMG)\d+)-[A-Za-z0-9]{1,6}$/.exec(n);
        const base = m && byNum.get(m[1]);
        if(base){ const ok = open(base); say("Opened " + m[1] + ", the main entry for " + n + "."); return ok; }
      }
    }catch(_){}
    chipNotFound(n, fromEl);
    return false;
  }

  /* A news chip for a car the catalogue does not hold yet says so, with the source, instead of an error. */
  function chipNotFound(n, el){
    const card = (el && el.closest) ? el.closest(".soc-card") : null;
    const host = card ? card.querySelector(".soc-grow") : null;
    if(!host){ say("That car is not in this catalogue."); return; }
    let note = card.querySelector("[data-chipnote]");
    if(!note){
      note = document.createElement("span");
      note.setAttribute("data-chipnote", "1");
      note.setAttribute("role", "status");
      note.style.cssText = "display:block;margin-top:8px;font-size:12.5px;line-height:1.5;color:var(--tx2)";
      host.appendChild(note);
    }
    const a = card.querySelector('a[target="_blank"]');
    const href = a ? a.getAttribute("href") : "";
    note.innerHTML = E(n) + " is announced but not in the catalogue yet. "
      + (href ? '<a href="' + E(href) + '" target="_blank" rel="noopener noreferrer nofollow">See the source</a> \u00b7 ' : "")
      + '<button type="button" class="soc-btn" data-chipq="' + E(n) + '">Search the catalogue for it</button>';
  }
  function searchCatalogueFor(code){
    try{
      if(typeof q !== "undefined"){
        q = code; const qi = g("q"); if(qi) qi.value = code;
        if(typeof brand !== "undefined"){ brand = "__all"; line = "__all"; marque = ""; }
        closeSheet("soc");
        gotoView("all");
        return true;
      }
    }catch(_){}
    say("Search the catalogue for " + code + ".");
    return false;
  }

  async function act(fn, done){
    try{
      const r = await fn();
      const said = (typeof r === "string") ? r : (r && r.length ? r[0] : r);
      if(typeof said === "string" && said !== "ok"){
        const FRIENDLY = {
          sent: "Asked. They decide.",
          already_sent: "You have already asked.",
          already_friends: "You are already friends.",
          accepted_theirs: "They had asked you, so that is now a friendship.",
          declined_recently: "That request could not be sent.",
          blocked: "That request could not be sent.",
          too_many: "That is a lot of requests for one day. Try again tomorrow.",
          invalid: "That cannot be done.",
          no_such_user: "No such collector.",
          not_yours: "That is not yours to answer.",
          not_pending: "That has already been answered.",
          no_such_request: "That request is gone.",
          friends: "You are friends.",
          following: "Following.",
          unfollowed: "No longer following.",
          not_a_collector: "That is not a collector's account.",
          removed: "Removed.",
          declined: "Declined.",
          cancelled: "Cancelled.",
          removed: "Removed.",
          blocked_ok: "Blocked.",
          unblocked: "Unblocked."
        };
        say(FRIENDLY[said] || said);
      }
      if(done) done();
    }catch(e){ say(e.message || String(e), "bad"); }
  }

  document.addEventListener("click", async e => {
    const b = e.target.closest("[data-open],[data-ask],[data-yes],[data-no],[data-cancel],[data-unfriend],"
      + "[data-block],[data-unblock],[data-compare],[data-car],[data-accept-from],[data-save],[data-go],"
      + "[data-follow],[data-unfollow],[data-drop],[data-people],[data-showall],[data-chipq]");
    if(!b) return;
    const inOurs = b.closest("#club, #news, #socsheet");
    if(!inOurs) return;
    e.preventDefault();

    const d = b.dataset;
    

    if(d.showall){
      SHOW_ALL.add(d.showall);
      if(LAST && LAST.id === d.showall) drawCollector();    
      else await openCollector(d.showall);
      return;
    }
    if(d.chipq)      return void searchCatalogueFor(d.chipq);
    if(d.car)        return void openCarByNumber(d.car, b);
    

    if(d.open){
      if(window.openCollectorProfile) window.openCollectorProfile(d.open);
      else openCollector(d.open);
      return;
    }
    if(d.compare)    return void openCompare(d.compare);
    if(d.people)     return void openPeopleList(d.people, d.of);
    if(d.go){ clubTab = d.go;
      const sub = g("clubsub");
      if(sub) [...sub.children].forEach(x => x.classList.toggle("on", x.dataset.k === d.go));
      return void paintClub(); }

    b.disabled = true;
    const after = () => { if(g("socmask") && !g("socmask").hidden){   }
                          paintClub(); };
    

    if(d.follow || d.unfollow){
      const who2 = d.follow || d.unfollow;
      const on = !!d.follow;
      return void act(() => rpc(on ? "follow_user" : "unfollow_user", { target: who2 }), () => {
        b.disabled = false;
        b.textContent = on ? "Following" : "Follow";
        delete b.dataset.follow; delete b.dataset.unfollow;
        b.dataset[on ? "unfollow" : "follow"] = who2;
        b.classList.toggle("pri", false);
      });
    }
    if(d.drop)        return void act(() => rpc("remove_follower", { other: d.drop }), after);
    if(d.ask)         return void act(() => rpc("send_friend_request", { target: d.ask }), after);
    if(d.acceptFrom)  return void act(async () => {
        const rows = many(await rpc("my_friend_requests", {}));
        const r = rows.find(x => x.direction === "in" && x.other_id === d.acceptFrom);
        if(!r) return "That request is gone.";
        return rpc("accept_friend_request", { request_id: r.id });
      }, after);
    if(d.yes)      return void act(() => rpc("accept_friend_request", { request_id: d.yes }), after);
    if(d.no)       return void act(() => rpc("decline_friend_request", { request_id: d.no }), after);
    if(d.cancel)   return void act(() => rpc("cancel_friend_request", { request_id: d.cancel }), after);
    

    if(d.unfriend || d.block){
      if(b.dataset.sure !== "1"){
        b.dataset.sure = "1";
        b.dataset.was = b.textContent;
        b.textContent = d.block ? "Really block?" : "Really remove?";
        b.classList.add("warn");
        b.disabled = false;
        clearTimeout(b._sure);
        b._sure = setTimeout(() => {
          if(!b.isConnected) return;
          b.dataset.sure = "0"; b.textContent = b.dataset.was || "Remove";
        }, 6000);
        return;
      }
      clearTimeout(b._sure);
      if(d.unfriend)
        return void act(() => rpc("remove_friend", { other: d.unfriend }), () => { closeSheet("soc"); paintClub(); });
      return void act(() => rpc("block_user", { target: d.block }), () => { closeSheet("soc"); paintClub(); });
    }
    if(d.unblock)  return void act(() => rpc("unblock_user", { target: d.unblock }), after);
    if(d.save){
      const on = d.on === "1";
      return void act(async () => {
        if(on){
          await AUTH.rest("/event_saves?event_id=eq." + encodeURIComponent(d.save), { method:"DELETE" });
          return "Removed from your list.";
        }
        const me = AUTH.me && AUTH.me.id;
        await AUTH.rest("/event_saves", { method:"POST",
          headers:{ "Prefer":"resolution=ignore-duplicates" },
          body: JSON.stringify({ user_id: me, event_id: d.save }) });
        return "Saved.";
      }, () => paintNews());
    }
  }, false);

   
  EXTRA_VIEWS.club = { id:"club", eyebrow:"Community", draw: drawClub };
  EXTRA_VIEWS.news = { id:"news", eyebrow:"News and events", draw: drawNews };
  window.openCollector = openCollector;
})();



(function(){
  if(!(typeof AUTH === "object" && AUTH)) return;

   
  async function rpc(name, args){
    return AUTH.restJSON("/rpc/" + name, { method:"POST", body: JSON.stringify(args || {}) });
  }
  const one  = r => (Array.isArray(r) ? (r[0] || null) : r);
  const many = r => (Array.isArray(r) ? r : (r == null ? [] : [r]));
  const E = (typeof esc === "function") ? esc : (s => String(s == null ? "" : s)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&#39;"));
  const g = id => document.getElementById(id);
  const say = (m, k) => { if(typeof toast === "function") toast(m, k); };
  const nnum = v => Number(v || 0).toLocaleString();

  

  const SAFE_AVATAR = /^https:\/\/[A-Za-z0-9._~\-\/%:?#\[\]@!$&'()*+,;=]+$/;
  function avatarUrl(u){
    const v = String(u == null ? "" : u).trim();
    if(!SAFE_AVATAR.test(v)) return "";
    return v.replace(/["'()\\<>\s]/g, c => "%" + c.charCodeAt(0).toString(16).padStart(2, "0"));
  }
  function avatar(r, size){
    const s = size || 40;
    const url = avatarUrl(r && r.avatar_url);
    const initial = ((r && (r.display_name || r.username)) || "?").trim().charAt(0).toUpperCase();
    if(url) return `<span class="cp-av" style="width:${s}px;height:${s}px;background-image:url('${url}')"></span>`;
    return `<span class="cp-av cp-av-t" style="width:${s}px;height:${s}px;font-size:${Math.round(s*0.4)}px">${E(initial)}</span>`;
  }
  const who    = c => E((c && (c.display_name || c.username)) || "Collector");
  const handle = c => (c && c.username) ? "@" + E(c.username) : "";

  function day(d){
    if(!d) return "";
    const t = new Date(d); if(isNaN(t)) return "";
    return t.toLocaleDateString(undefined, {year:"numeric", month:"long"});
  }
  function ago(ts){
    if(!ts) return "";
    const t = new Date(ts); if(isNaN(t)) return "";
    const s = Math.max(0, (Date.now() - t.getTime()) / 1000);
    if(s < 90) return "just now";
    if(s < 5400) return Math.round(s/60) + " min ago";
    if(s < 172800) return Math.round(s/3600) + " hours ago";
    if(s < 2592000) return Math.round(s/86400) + " days ago";
    return day(ts);
  }

  

  

  const CP_EDITORS = true;

  /* MY PROFILE: AS ME AND AS OTHERS (29 Dec 2026, Rodrigo approved the mock-up). The owner can
     look at the page as another collector gets it. The owner's own rows are loaded once and then
     hidden by the server's rules, written out in MY_PROFILE_SPEC.md in the app's repository:
     can_view_collection, can_view_wishlist, view_activity, totals_visible, in_open_rankings,
     can_view_profile and profile_face. If one of those changes, change this too.
     see: "any" is neither friend nor follower, "follower" is not a friend, "friend" does not follow. */
  function cpSeenAs(card, priv, kind, see){
    const p = priv || {}, friend = see === "friend", follows = see === "follower";
    const open = v => v === "public" || (v === "friends" && friend);
    const coll = open(p.collection_visibility), want = open(p.wishlist_visibility);
    const act = (p.activity_visibility === "friends" && friend) || (p.activity_visibility === "followers" && follows);
    const boards = !!p.rankings_opt_in && !p.excluded_from_rankings && kind === "collector";
    const totals = coll || boards, t = v => totals ? v : null;
    return {
      open: friend || kind === "collector",
      score: p.show_score !== false && !!p.rankings_opt_in && !p.excluded_from_rankings,
      face: { show_score: p.show_score !== false, show_badge_count: p.show_badge_count !== false, show_honour: p.show_honour !== false },
      totals: totals,
      card: Object.assign({}, card, {
        is_self: false, is_friend: friend, friend_state: friend ? "friends" : "none", i_follow: follows, follows_me: false,
        collection_visible: coll, wishlist_visible: want, activity_visible: act,
        collection_privacy: p.collection_visibility || "private",
        unique_releases: t(card.unique_releases), physical_pieces: t(card.physical_pieces),
        brands_collected: t(card.brands_collected), marques_collected: t(card.marques_collected),
        badges: t(card.badges), on_the_way: coll ? card.on_the_way : null
      })
    };
  }
  /* What that person does not get, in words. x: { flag, country, photos } where they could be read. */
  function cpHidden(seen, priv, see, x){
    const p = priv || {}, c = seen.card, out = [], friend = see === "friend";
    if(!c.collection_visible) out.push("Collection");
    if(!c.wishlist_visible) out.push("Want list");
    if(!c.activity_visible) out.push("Activity");
    else if(!c.collection_visible) out.push("Activity about cars, because the collection is hidden");
    if(!seen.totals) out.push("Totals: releases, pieces, catalogues and badges");
    if(!seen.score) out.push("Collector score");
    if(p.show_badge_count === false) out.push("Badge count on phones");
    if(p.show_honour === false) out.push("Honour banner on phones");
    if(x && (x.flag === false || x.country === "")) out.push("Country flag");
    if(x && x.photos){
      const n = x.photos.filter(f => f.hidden_at || !f.checked_at || !(f.privacy === "everyone" || (f.privacy === "friends" && friend))).length;
      if(n) out.push(n === 1 ? "1 photo of your own" : n + " photos of your own");
    }
    if(!friend && p.message_privacy === "friends") out.push("The Message button");
    return out;
  }
  const CP_SEES = [["any", "Any collector"], ["follower", "A follower"], ["friend", "A friend"]];
  const CP_LEVELS = [
    ["collection_visibility", "Collection", [["private","Only me"],["friends","Friends"],["public","Any signed-in collector"]]],
    ["wishlist_visibility", "Want list", [["private","Only me"],["friends","Friends"],["public","Any signed-in collector"]]],
    ["activity_visibility", "Activity", [["private","Only me"],["friends","Friends"],["followers","People who follow me"]]]
  ];
  let CPSEE = "";          // "" is As me
  let CPTURN = 0, LOOKTURN = 0;   // an answer for a page, or a press, that is no longer the latest one is dropped

  let CP = null;           
  let CPTAB = "overview";
  let CPBACK = "club";     

  

  window.CP_THEIRS = new Set();
  

  window.CP_ROW = new Map();
  window.CP_OWNER = null;     
  

  window.CP_OWNER_NAME = null;     
  window.CP_OWNER_POSS = null;     

  

  const rawName = c => String((c && (c.display_name || c.username)) || "Collector");
  function cpName(card){
    const n = card && card.is_self ? "You" : rawName(card);
    window.CP_OWNER_NAME = n;
    window.CP_OWNER_POSS = (card && card.is_self) ? "your"
      : n + (/s$/i.test(n) ? "\u2019" : "\u2019s");
  }

  function cpClear(){
    ++CPTURN; ++TABSEQ; ++LOOKTURN;
    const hid = g("cp-hid"); if(hid) hid.innerHTML = "";
    window.CP_THEIRS = new Set();
    window.CP_ROW = new Map();
    window.CP_OWNER = null;
    window.CP_OWNER_NAME = null;
    window.CP_OWNER_POSS = null;
  }

  

  const PAGE_N = 500, PAGE_MAX = 40;
  async function allPages(fn, id, args){
    const sizeFn = fn === "view_wishlist" ? "wishlist_size" : "collection_size";
    let total = null;
    try { total = one(await rpc(sizeFn, { owner: id })); } catch(e) { total = null; }
    if(total && typeof total === "object") total = total.collection_size ?? total.wishlist_size ?? null;
    const out = [];
    for(let page = 0; page < PAGE_MAX; page++){
      const got = many(await rpc(fn, Object.assign({}, args, { limit_n: PAGE_N, offset_n: page * PAGE_N })));
      out.push.apply(out, got);
      if(got.length < PAGE_N) break;
      if(total != null && out.length >= total) break;
    }
    return out;
  }

  

  function ensureShell(){
    if(g("who")) return;
    const el = document.createElement("section");
    el.id = "who";
    el.className = "cp";
    el.style.display = "none";
    el.innerHTML = `<div class="cp-wrap">
        <div id="cp-head"></div>
        <div class="cp-tabs" id="cp-tabs" role="tablist" aria-label="This collector"></div>
        <div id="cp-body"></div>
        <div id="cp-hid"></div>
      </div>`;
    const grid = g("grid");
    if(grid && grid.parentNode) grid.parentNode.insertBefore(el, grid);
    else document.body.appendChild(el);
  }

  

  async function openCollectorProfile(idOrHandle, tab){
    ensureShell();
    const from = (typeof curView === "function") ? curView() : "club";
    if(from !== "who" && from !== "theirs") CPBACK = from;
    CPTAB = tab || "overview";
    CPSEE = ""; window.CP_SEEN = null;
    cpClear();
    CP = null;
    const turn = CPTURN, gone = () => turn !== CPTURN;
    g("cp-head").innerHTML = `<p class="cp-none">Loading.</p>`;
    g("cp-tabs").innerHTML = "";
    g("cp-body").innerHTML = "";
    gotoView("who");

    let id = String(idOrHandle || "").trim();
    try{
      

      if(id.charAt(0) === "@"){
        const hits = many(await rpc("find_collectors", { q: id.slice(1), limit_n: 8, offset_n: 0 }));
        if(gone()) return;
        const want = id.slice(1).toLowerCase();
        const hit = hits.find(h => String(h.username || "").toLowerCase() === want);
        if(!hit){
          g("cp-head").innerHTML = `<p class="cp-none">No collector by that name, or not one
            whose profile is open to you.</p>` + backBtn();
          return;
        }
        id = hit.user_id;
      }
      const card = one(await rpc("collector_card", { owner: id }));
      if(gone()) return;
      if(!card){
        

        g("cp-head").innerHTML = `<div class="cp-card"><b>This collector's page is not open to you.</b>
          <p class="cp-note">A collector is findable and readable only where they chose to be.</p></div>`
          + backBtn();
        return;
      }
      CP = { id: card.user_id, card: card, coll: null, wish: null, show: null,
             badges: null, acts: null, cmp: null, wants: null,
             own: card, priv: undefined, kind: "", x: {} };
      const cp = CP;
      window.CP_OWNER = card.user_id;
      if(card.is_self) cpOwnRules(cp);
      cpName(card);
      markHash(card);
      paintHead();
      

      try{ cp.show = many(await rpc("view_showcase", { owner: card.user_id })); }
      catch(e){ cp.show = null; }
      if(gone()) return;
      

      if(!card.is_self && Number(card.badges || 0) > 0){
        try{ cp.badges = many(await rpc("view_badges", { owner: card.user_id, limit_n: 300 })); }
        catch(e){ cp.badges = null; }
        if(gone()) return;
        if(cp.badges) paintHead();
      }
      paintTabs();
      await paintTab();
    }catch(e){
      if(gone()) return;
      g("cp-head").innerHTML = `<div class="cp-card"><b>That did not load.</b>
        <p class="cp-note">${E(e.message || String(e))}</p></div>` + backBtn();
    }
  }

  

  /* The owner's own settings, after any save still on its way. Null when they could not be read. */
  async function cpReadRules(cp){
    const id = encodeURIComponent(cp.id), soft = p => p.catch(() => undefined);
    const get = path => AUTH.restJSON(path, { method:"GET" });
    try{
      await PRIVACY.idle();
      const [priv, prof, flag, country, photos] = await Promise.all([
        PRIVACY.read(cp.id), get("/profiles?select=kind&id=eq." + id).then(one),
        soft(rpc("my_show_flag", {})), soft(rpc("my_country", {}).then(v => v || "")),
        soft(get("/user_photos?select=privacy,hidden_at,checked_at&user_id=eq." + id).then(many)) ]);
      if(!prof || !prof.kind) throw new Error("no profile row");
      return { priv: priv, kind: prof.kind, x: { flag: one(flag), country: one(country), photos: photos } };
    }catch(e){ return null; }
  }
  function cpTakeRules(cp, got){
    if(!got){ cp.priv = null; return; }
    cp.priv = got.priv; cp.kind = got.kind; cp.x = got.x; cp.own.collection_privacy = got.priv.collection_visibility;
  }
  async function cpOwnRules(cp){
    const got = await cpReadRules(cp);
    if(CP !== cp || CPSEE) return;
    cpTakeRules(cp, got);
    paintHead();
  }
  function cpSwitchHTML(){
    if(!CP.own.is_self) return "";
    const ready = !!CP.priv;
    return `<div class="cp-see" role="group" aria-label="Look at my profile">
        <button type="button" data-cpsee="" aria-pressed="${!CPSEE}">As me</button>
        <button type="button" data-cpsee="any" aria-pressed="${!!CPSEE}"${ready ? "" : " disabled"}>As others</button></div>`
      + (CPSEE ? `<div class="cp-see cp-see-w" role="group" aria-label="Seen by">${CP_SEES.map(([k, l]) =>
          `<button type="button" data-cpsee="${k}" aria-pressed="${CPSEE === k}">${l}</button>`).join("")}</div>`
        + (CPSEE === "friend" && CP.priv.activity_visibility === "followers"
          ? `<p class="cp-note cp-see-n">This is a friend who does not follow you. Your activity is for people who follow you.</p>` : "") : "");
  }
  function cpLevelsHTML(){
    if(!CP.own.is_self || CPSEE) return "";
    const p = CP.priv;
    return `<section class="cp-who"><h3>Who can see it</h3>${
      p ? CP_LEVELS.map(([k, l, opts]) => `<label><span>${l}</span><select data-cplevel="${k}"${PRIVACY.busy ? " disabled" : ""}>${opts.map(([v, t]) =>
            `<option value="${v}"${(p[k] || "private") === v ? " selected" : ""}>${t}</option>`).join("")}</select></label>`).join("")
        : `<p class="cp-note">${p === null ? "Your settings could not be read. Check the connection and open this page again." : "Loading."}</p>`
      }</section>`;
  }
  function cpPaintHidden(){
    const host = g("cp-hid"); if(!host) return;
    if(!CP || !CPSEE){ host.innerHTML = ""; return; }
    const seen = window.CP_SEEN, list = seen.open ? cpHidden(seen, CP.priv, CPSEE, CP.x) : ["The whole page"], miss = [];
    if(CP.x.flag === undefined || CP.x.country === undefined) miss.push("your flag");
    if(CP.x.photos === undefined) miss.push("your photos");
    host.innerHTML = `<section class="cp-card cp-hid"><b>${list.length ? "Hidden from this person" : "Nothing is hidden from this person"}</b>
      ${list.length ? `<ul>${list.map(t => `<li>${E(t)}</li>`).join("")}</ul>` : ""}
      ${CPSEE !== "friend" && CP.priv.message_privacy === "fof" ? `<p class="cp-note">Friends of your friends can also send you a message request.</p>` : ""}
      ${miss.length ? `<p class="cp-note">Could not check ${miss.join(" and ")}.</p>` : ""}
      <p class="cp-note">Only you see this box. What you paid, your notes and where you bought are never shown to anybody.</p></section>`;
  }
  /* A page that is not open to this person stays shut, whatever is still loading behind it. */
  const cpShut = () => !!(CPSEE && window.CP_SEEN && !window.CP_SEEN.open);
  function cpPaintShut(){
    ++TABSEQ; g("cp-tabs").innerHTML = "";
    g("cp-head").innerHTML = `<div class="cp-top"><button type="button" class="cp-btn" data-cpback="1">Back</button>
      <span class="cp-seen">My profile</span>${cpSwitchHTML()}</div>`;
    g("cp-body").innerHTML = `<div class="cp-card"><b>This collector's page is not open to you.</b>
      <p class="cp-note">A collector is findable and readable only where they chose to be.</p></div>`;
    cpPaintHidden();
  }
  /* Each press reads the settings again: they may have changed since the page opened. */
  async function cpLookAs(see){
    const cp = CP, turn = ++LOOKTURN;
    if(!cp || !cp.own.is_self || (see && !cp.priv)) return;
    if(see){
      const got = await cpReadRules(cp);
      if(CP !== cp || turn !== LOOKTURN) return;
      cpTakeRules(cp, got);
      if(!got){ see = ""; say("Your settings could not be read, so this cannot be shown. Check the connection.", "bad"); }
    }
    CPSEE = see; ++TABSEQ;
    window.CP_SEEN = see ? cpSeenAs(cp.own, cp.priv, cp.kind, see) : null;
    cp.card = see ? window.CP_SEEN.card : cp.own;
    if(typeof view !== "undefined" && view === "theirs") gotoView("who");
    cpName(cp.card);
    paintHead();
    if(cpShut()) return;
    paintTabs();
    const tab = paintTab();
    if(see && cp.badges === null){
      try{ cp.badges = many(await rpc("view_badges", { owner: cp.id, limit_n: 300 })); }catch(e){}
      if(CP !== cp || turn !== LOOKTURN) return;
      if(cp.badges) paintHead();
    }
    await tab;
  }
  async function cpSetLevel(sel){
    const cp = CP, k = sel.dataset.cplevel, v = sel.value, was = cp.priv[k] || "private";
    if(v === was) return;
    if(k === "activity_visibility" && v === "private"
       && !confirm("Turning your activity to \"Only me\" also deletes the activity already recorded, rather than merely hiding it. Carry on?")){
      sel.value = was; return;
    }
    const all = () => g("cp-head").querySelectorAll("[data-cplevel]");
    all().forEach(s => { s.disabled = true; });
    const r = await PRIVACY.save(cp.id, { [k]: v });
    say(PRIVACY.words(r), r.ok ? undefined : "bad");
    if(r.row){ cp.priv = r.row; cp.own.collection_privacy = r.row.collection_visibility; }
    else if(r.sent) cp.priv = null;                  // not known, so not shown
    if(k === "activity_visibility") cp.acts = null;
    if(CP !== cp || CPSEE || PRIVACY.busy) return;   // a page opened since then reads for itself
    if(!cp.priv) return paintHead();
    all().forEach(s => { s.value = cp.priv[s.dataset.cplevel] || "private"; s.disabled = false; });
    const same = [...all()].find(s => s.dataset.cplevel === k);
    if(same && document.activeElement === document.body) same.focus({ preventScroll: true });
  }
  document.addEventListener("change", e => {
    const s = e.target;
    if(s && s.dataset && s.dataset.cplevel && CP && CP.priv) cpSetLevel(s);
  });
  /* AS OTHERS SENDS NOTHING. First in line, before every other listener on the page: only the tabs,
     Back and the two switches work. Everything else on the page is there to be looked at. */
  window.addEventListener("click", e => {
    if(!CPSEE || !g("who") || g("who").style.display === "none") return;
    const b = e.target.closest && e.target.closest("#who button, #who a, #who [role=button]");
    if(!b || "cpsee" in b.dataset || b.dataset.cptab || b.dataset.cpback) return;
    e.preventDefault(); e.stopImmediatePropagation();
    say("This only shows how your page looks. Nothing was sent.");
  }, true);

  function gotoView(v){
    if(typeof view !== "undefined") view = v;
    const strip = g("tabs");
    if(strip) [...strip.children].forEach(x => x.classList.toggle("on", x.dataset.v === v));
    if(typeof render === "function") render();
    if(typeof paintNav === "function") paintNav();
    if(typeof paintHero === "function") paintHero();
  }

  

  

  const HANDLE = /^[A-Za-z][A-Za-z0-9_]{2,19}$/;
  function markHash(card){
    try{
      const u = card && card.username ? String(card.username) : "";
      const h = HANDLE.test(u) ? "#@" + u : "";
      if(h && location.hash !== h) history.replaceState(null, "", h);
      else if(!h && location.hash) history.replaceState(null, "", location.pathname + location.search);
    }catch(e){}
  }
  function backBtn(){
    return `<p style="margin:14px 0 0"><button type="button" class="cp-btn" data-cpback="1">Back</button></p>`;
  }

  

  function paintHead(){
    if(cpShut()) return cpPaintShut();
    const c = CP.card;
    const mine = !!c.is_self;
    const since = c.collector_since ? String(c.collector_since).slice(0, 4) : "";

    

    const rel = [];
    if(!mine){
      if(c.friend_state === "friends") rel.push("Friends");
      else if(c.friend_state === "sent") rel.push("Request sent");
      else if(c.friend_state === "received") rel.push("Wants to be friends");
      

      if(c.follows_me) rel.push("Follows you");
    }

    g("cp-head").innerHTML = `
      <div class="cp-top">
        <button type="button" class="cp-back" data-cpback="1" aria-label="Back">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button>
        ${mine ? `<span class="cp-mine">My profile</span>` : CPSEE ? `<span class="cp-seen">My profile</span>` : ""}
        ${cpSwitchHTML()}
      </div>
      <div class="cp-id">
        ${avatar(c, 72)}
        <div class="cp-idtx">
          <h2>${who(c)}${c.is_creator ? ` <span class="cp-chip cp-chip-c">Creator</span>` : ""}</h2>
          <p class="cp-meta">${[
              handle(c),
              since ? "collecting since " + E(since) : "",
              c.in_rankings ? "" : ""
            ].filter(Boolean).join(" · ")}</p>
          ${rel.length ? `<p class="cp-rel">${rel.map(r => `<span class="cp-chip">${E(r)}</span>`).join("")}</p>` : ""}
        </div>
      </div>
      ${c.bio ? `<p class="cp-bio">${E(c.bio)}</p>` : ""}
      ${(c.favourite_brands && c.favourite_brands.length)
        ? `<p class="cp-favs"><span class="cp-favl">Collects by choice</span>${
             c.favourite_brands.map(b => `<button type="button" class="cp-pill" data-cpbrand="${E(b)}">${E(b)}</button>`).join("")}</p>`
        : ""}
      ${actionsHTML(c)}
      <div class="cp-figs">${figuresHTML(c)}</div>
      <p class="cp-people">
        <button type="button" class="cp-link" data-cppeople="followers"><b>${nnum(c.followers)}</b> followers</button>
        <button type="button" class="cp-link" data-cppeople="following"><b>${nnum(c.following)}</b> following</button>
      </p>
      ${cpLevelsHTML()}`;
    cpPaintHidden();
  }

  

  

  function badgeFigure(c){
    try{
      if(c.badges == null) return null;
      if(c.is_self && typeof badgeCount === "function") return badgeCount();
      if(CP && CP.badges && typeof badgeFamRows === "function") return badgeFamRows(CP.badges).length;
    }catch(e){}
    return c.badges;
  }
  function figuresHTML(c){
    // Withheld is not nought: the server sends null for a total this person may not have.
    const fig = (v, l) => `<span class="cp-fig"><b>${v == null ? "\u2013" : nnum(v)}</b><i>${E(l)}</i></span>`;
    return fig(c.unique_releases, "releases")
         + fig(c.physical_pieces, "pieces")
         + fig(c.brands_collected, "catalogues")
         + fig(badgeFigure(c), "badges");
  }

  

  function actionsHTML(c){
    if(c.is_self){
      return `<div class="cp-acts">
        ${CP_EDITORS ? `<button type="button" class="cp-btn cp-btn-p" data-cpedit="1">Edit profile</button>
        <button type="button" class="cp-btn" data-cpshowcase="1">Showcase</button>` : ""}
        <button type="button" class="cp-btn" data-cpnumbers="1">My numbers</button>
        <button type="button" class="cp-btn" data-cpprivacy="1">Privacy</button>
        <button type="button" class="cp-btn" data-cpshare="1">Share profile</button>
      </div>`;
    }
    

    const friend =
      c.friend_state === "friends" || c.friend_state === "sent" ? "" :
      c.friend_state === "received"  ? `<button type="button" class="cp-btn cp-btn-p" data-cpaccept="1">Accept friend</button>` :
                                       `<button type="button" class="cp-btn cp-btn-p" data-cpfriend="1">Add friend</button>`;
    const follow = c.i_follow
      ? `<button type="button" class="cp-btn" data-cpunfollow="1" aria-pressed="true">Following</button>`
      : `<button type="button" class="cp-btn" data-cpfollow="1" aria-pressed="false">Follow</button>`;
    const m = CPSEE && CP.priv ? (c.is_friend ? "Message" : (CP.priv.message_privacy || "everyone") === "everyone" ? "Send a message request" : "") : "";
    return `<div class="cp-acts">${friend}${follow}${m ? `<button type="button" class="cp-btn">${m}</button>` : ""}
      <button type="button" class="cp-btn cp-more" data-cpmore="1"
        aria-haspopup="true" aria-expanded="false" aria-label="More about this collector">&#8943;</button>
      <div class="cp-menu" id="cp-menu" hidden role="menu">
        ${c.friend_state === "friends"
          ? `<button type="button" role="menuitem" data-cpunfriend="1">Remove friend</button>` : ""}
        ${c.friend_state === "sent"
          ? `<button type="button" role="menuitem" data-cpcancel="1">Cancel request</button>` : ""}
        <button type="button" role="menuitem" data-cpblock="1">Block this collector</button>
        <button type="button" role="menuitem" data-cpreport="1">Report</button>
      </div></div>`;
  }

  

  function tabList(){
    const c = CP.card, mine = !!c.is_self, t = [];
    t.push(["overview", "Overview"]);
    t.push(["collection", "Collection"]);
    

    if(mine || CP.show === null || CP.show.length) t.push(["showcase", "Showcase"]);
    if(!mine) t.push(["compare", "Compare"]);
    if(Number(c.badges || 0) > 0) t.push(["badges", "Badges"]);
    if(c.activity_visible) t.push(["activity", "Activity"]);
    if(c.wishlist_visible) t.push(["wants", "Want list"]);
    return t;
  }
  

  function paintTabs(refocus){
    if(cpShut()) return;
    const list = tabList();
    if(!list.some(([k]) => k === CPTAB)) CPTAB = "overview";
    g("cp-tabs").innerHTML = list.map(([k, l]) =>
      `<button type="button" role="tab" id="cp-tab-${k}"
         aria-selected="${k === CPTAB ? "true" : "false"}"
         aria-controls="cp-body" tabindex="${k === CPTAB ? "0" : "-1"}"
         class="cp-tab${k === CPTAB ? " on" : ""}" data-cptab="${k}">${E(l)}</button>`).join("");
    if(refocus){ const b = g("cp-tab-" + CPTAB); if(b) b.focus(); }
  }

  

  let TABSEQ = 0;
  async function paintTab(){
    if(cpShut()) return;
    const c = CP.card, body = g("cp-body");
    const seq = ++TABSEQ;
    const mine = () => seq === TABSEQ;
    

    if((CPTAB !== "collection" || CPSEE) && typeof view !== "undefined" && view === "theirs") gotoView("who");
    body.innerHTML = `<p class="cp-none">Loading.</p>`;
    

    const target = {
      set innerHTML(v){ if(mine()) body.innerHTML = v; },
      get innerHTML(){ return body.innerHTML; },
      querySelector: sel => body.querySelector(sel),
      querySelectorAll: sel => body.querySelectorAll(sel)
    };
    try{
      if(CPTAB === "overview")        await tabOverview(c, target);
      else if(CPTAB === "collection") await tabCollection(c, target);
      else if(CPTAB === "showcase")   await tabShowcase(c, target);
      else if(CPTAB === "compare")    await tabCompare(c, target);
      else if(CPTAB === "badges")     await tabBadges(c, target);
      else if(CPTAB === "activity")   await tabActivity(c, target);
      else if(CPTAB === "wants")      await tabWants(c, target);
    }catch(e){
      if(mine()) body.innerHTML = `<div class="cp-card"><b>That did not load.</b>
        <p class="cp-note">${E(e.message || String(e))}</p></div>`;
    }
  }

  

  function rowOf(n){
    try{ if(typeof byNum !== "undefined" && byNum) return byNum.get(n) || null; }catch(e){}
    return null;
  }
  function miniCard(n, extra){
    const d = rowOf(n);
    const src = (d && typeof imgSrc === "function") ? imgSrc(d) : "";
    const title = (d && d.t) || n;
    const sub = d ? [ (d.bs && d.bs.length ? d.bs.join(" · ") : d.br || ""),
                      (typeof scaleOf === "function" ? (scaleOf(d).s || "") : "") ]
                      .filter(Boolean).join(" · ")
                  : "not in this catalogue";
    return `<button type="button" class="cp-mini" data-cpcar="${E(n)}">
      ${src ? `<img loading="lazy" decoding="async" src="${E(src)}" alt="">`
            : `<span class="cp-mini-no" aria-hidden="true"></span>`}
      <b>${E(title)}</b><i>${E(sub)}</i>
      ${extra ? `<em>${E(extra)}</em>` : ""}</button>`;
  }

  

  function closedCollection(c){
    if(c.collection_privacy === "private")
      return `<div class="cp-shut"><b>${who(c)} keeps their collection private.</b>
        <p class="cp-note">Only they can see what is on these shelves. Being friends or
        following does not change that, and nothing here knows how many cars there are.</p></div>`;
    if(c.friend_state === "friends")
      return `<div class="cp-shut"><b>Private collection.</b></div>`;
    return `<div class="cp-shut"><b>Kept for friends.</b>
      <p class="cp-note">${who(c)} shares their collection with friends. Ask, and they decide.</p></div>`;
  }

  

  async function tabOverview(c, body){
    if(CP.coll === null && c.collection_visible){
      CP.coll = many(await allPages("view_collection", c.user_id,
                      { owner: c.user_id, brand_filter: null }));
      indexTheirs();
    }
    if(CP.show === null) CP.show = many(await rpc("view_showcase", { owner: c.user_id }));
    const coll = CP.coll || [];

    let h = "";

    

    if(c.collection_visible && coll.length){
      const shape = shapeOf(coll);
      h += `<section class="cp-sec"><h3>How the collection is shaped</h3>
        <p class="cp-note cp-calc">Counted from what they own, not chosen by them.</p>
        <div class="cp-shape">
          ${shape.top.length ? shape.top.map(([b, n]) =>
            `<button type="button" class="cp-bar" data-cpbrand="${E(b)}">
               <span class="cp-bar-l">${E(b)}</span>
               <span class="cp-bar-t"><i style="width:${Math.round(n / shape.top[0][1] * 100)}%"></i></span>
               <span class="cp-bar-n">${nnum(n)}</span></button>`).join("")
            : `<p class="cp-note">Nothing this catalogue can group yet.</p>`}
        </div>
        ${shape.scales.length ? `<p class="cp-sc">${shape.scales.map(([s, n]) =>
            `<span class="cp-pill cp-pill-q">${E(s)} <b>${nnum(n)}</b></span>`).join("")}</p>` : ""}
        ${shape.marques.length ? `<p class="cp-sc">${shape.marques.slice(0, 10).map(([m, n]) =>
            `<button type="button" class="cp-pill" data-cpmarque="${E(m)}">${E(m)} <b>${nnum(n)}</b></button>`).join("")}</p>` : ""}
      </section>`;
    }else if(!c.collection_visible){
      h += `<section class="cp-sec"><h3>Collection</h3>${closedCollection(c)}</section>`;
    }

    if(CP.show && CP.show.length){
      h += `<section class="cp-sec"><h3>On show</h3>
        <p class="cp-note">${c.is_self ? "The cars you chose to show." : who(c) + " chose these."}</p>
        <div class="cp-grid">${CP.show.map(s => miniCard(s.car_number, s.note || "")).join("")}</div></section>`;
    }

    

    if(c.collection_visible && coll.length){
      const recent = coll.filter(r => r.added_on)
        .sort((a, b) => String(b.added_on).localeCompare(String(a.added_on))).slice(0, 8);
      if(recent.length){
        h += `<section class="cp-sec"><h3>Lately on the shelf</h3>
          <div class="cp-grid">${recent.map(r => miniCard(r.car_number, day(r.added_on))).join("")}</div>
          <p class="cp-note">When each one joined the collection here. What it cost and where it
          came from are not on this page and were not in what the server sent.</p></section>`;
      }
    }

    if(!h) h = `<div class="cp-shut"><b>Not much here yet.</b>
      <p class="cp-note">${c.is_self
        ? "Add a bio, pick a few cars for your showcase, and this is where they will be."
        : who(c) + " has not filled in a profile yet."}</p></div>`;
    body.innerHTML = h;
  }

  

  function shapeOf(coll){
    const brands = new Map(), scales = new Map(), marques = new Map();
    for(const r of coll){
      const d = rowOf(r.car_number); if(!d) continue;
      for(const b of (d.bs && d.bs.length ? d.bs : [d.br].filter(Boolean)))
        brands.set(b, (brands.get(b) || 0) + 1);
      const s = (typeof scaleOf === "function") ? (scaleOf(d).s || "") : "";
      if(s) scales.set(s, (scales.get(s) || 0) + 1);
      if(d.m && d.m !== "Other") marques.set(d.m, (marques.get(d.m) || 0) + 1);
    }
    const srt = m => [...m.entries()].sort((a, b) => b[1] - a[1]);
    return { top: srt(brands).slice(0, 8), scales: srt(scales).slice(0, 6), marques: srt(marques) };
  }

  

  function indexTheirs(){
    const s = new Set(), m = new Map();
    for(const r of (CP.coll || [])){
      s.add(r.car_number);
      m.set(r.car_number, { qty: r.qty, condition: r.condition, spare: r.spare, added_on: r.added_on });
    }
    window.CP_THEIRS = s;
    window.CP_ROW = m;
    window.CP_OWNER = CP.id;
    cpName(CP.card);
  }

  async function tabCollection(c, body){
    if(!c.collection_visible){ body.innerHTML = closedCollection(c); return; }
    if(CP.coll === null){
      CP.coll = many(await allPages("view_collection", c.user_id,
                      { owner: c.user_id, brand_filter: null }));
      indexTheirs();
    }
    if(!CP.coll.length){
      body.innerHTML = `<div class="cp-shut"><b>Nothing on the shelf yet.</b>
        <p class="cp-note">${c.is_self ? "Register a car and it appears here."
          : who(c) + " has not registered any cars."}</p></div>`;
      return;
    }
    if(CPSEE){
      /* Not the catalogue grid: on the owner's own shelf that would show the owner's own ticks and prices. */
      body.innerHTML = `<p class="cp-note">${nnum(CP.coll.length)} ${CP.coll.length === 1 ? "release" : "releases"}.
        They can search, filter and sort these.${CP.coll.length > 60 ? " The first 60 are here." : ""}</p>
        <div class="cp-grid">${CP.coll.slice(0, 60).map(r => miniCard(r.car_number,
          [r.condition, Number(r.qty) > 1 ? r.qty + " pieces" : "", r.spare ? "spare" : ""].filter(Boolean).join(" \u00b7 "))).join("")}</div>`;
      return;
    }
    indexTheirs();
    body.innerHTML = `<div class="cp-browse">
      <p class="cp-note">${nnum(CP.coll.length)} ${CP.coll.length === 1 ? "release" : "releases"}
      on ${c.is_self ? "your" : who(c) + "&rsquo;s"} shelves. Search, the maker rail, the scale
      chips and the sort below are the catalogue&rsquo;s own and work here exactly as they do
      on yours. Nothing on this screen can change ${c.is_self ? "anything" : "their records"}.</p>
      ${c.is_self ? "" : `<p class="cp-note">What ${who(c)} paid, where they bought it and anything
      they wrote for themselves are not here, and are not in what the server sent.</p>`}
    </div>`;
    

    if(CPTAB === "collection") gotoView("theirs");
  }

  

  async function tabShowcase(c, body){
    if(CP.show === null) CP.show = many(await rpc("view_showcase", { owner: c.user_id }));
    if(!CP.show.length){
      body.innerHTML = `<div class="cp-shut"><b>No showcase yet.</b>
        <p class="cp-note">${c.is_self
          ? "Pick up to six cars you are pleased with and they appear at the top of your profile."
          : who(c) + " has not chosen any cars to show."}</p>
        ${c.is_self && CP_EDITORS ? `<p><button type="button" class="cp-btn cp-btn-p" data-cpshowcase="1">Choose cars</button></p>` : ""}</div>`;
      return;
    }
    

    const shown = CP.show.slice().sort((a, b) => (a.slot || 0) - (b.slot || 0));
    body.innerHTML = `<div class="cp-grid cp-grid-big">${
        shown.map(s => miniCard(s.car_number, s.note || "")).join("")}</div>
      ${c.is_self && CP_EDITORS ? `<p style="margin-top:14px"><button type="button" class="cp-btn" data-cpshowcase="1">Change these</button></p>` : ""}`;
  }

  

  async function tabCompare(c, body){
    if(CPSEE && c.collection_visible){
      body.innerHTML = `<div class="cp-shut"><b>Their cars next to yours.</b>
        <p class="cp-note">This part depends on what the other person owns, so it cannot be shown here.</p></div>`;
      return;
    }
    if(!c.collection_visible){
      body.innerHTML = `<div class="cp-shut"><b>Nothing to compare yet.</b>
        <p class="cp-note">A comparison reads both collections, and ${who(c)}&rsquo;s is not open
        to you. ${c.collection_privacy === "private"
          ? "They keep it private."
          : "They share it with friends."}</p></div>` ;
      return;
    }
    if(CP.cmp === null){
      const [sum, rows, wants] = await Promise.all([
        rpc("compare_summary", { other: c.user_id }),
        rpc("compare_collections", { other: c.user_id, limit_n: 400 }),
        c.wishlist_visible ? rpc("compare_wants", { other: c.user_id }) : Promise.resolve(null)
      ]);
      CP.cmp = { sum: one(sum), rows: many(rows) };
      CP.wants = one(wants);
    }
    const s = CP.cmp.sum, list = CP.cmp.rows;
    const bucket = k => list.filter(r => r.bucket === k);

    

    const fig    = (v, l, t) => figTxt(nnum(v), l, t);
    const figTxt = (v, l, t) => `<span class="cp-fig"${t ? ` title="${E(t)}"` : ""}><b>${E(v)}</b><i>${E(l)}</i></span>`;
    let h = "";
    if(s){
      const both = Number(s.in_both || 0), mineOnly = Number(s.only_mine || 0), theirs = Number(s.only_theirs || 0);
      const union = both + mineOnly + theirs;
      h += `<div class="cp-card"><div class="cp-figs">
          ${fig(both, "both have")}${fig(mineOnly, "only you")}${fig(theirs, "only them")}
          ${union ? figTxt(Math.round(both / union * 100) + "%", "overlap",
              "Releases you both own, out of every release either of you owns") : ""}
        </div>
        ${s.shared_brands && s.shared_brands.length
          ? `<p class="cp-note">You both collect ${s.shared_brands.map(b => E(b)).join(", ")}.</p>` : ""}
        <p class="cp-note cp-calc">A release is matched on its catalogue number, so the same car at
        two scales is two different releases and is not counted as something you both own.</p>
      </div>`;
      if(Number(s.my_wants_they_own || 0) || (CP.wants && Number(CP.wants.their_wants_i_own || 0))){
        h += `<p class="cp-h">Want lists</p><div class="cp-card"><div class="cp-figs">
          ${fig(s.my_wants_they_own, "they own, you want")}
          ${CP.wants ? fig(CP.wants.their_wants_i_own, "you own, they want") : ""}
        </div><p class="cp-note">Neither of these says anything is for sale or for trade. It is two
        want lists next to two shelves.</p></div>`;
      }
    }
    const sec = (title, k, none) => {
      const rs = bucket(k);
      return `<p class="cp-h">${E(title)} <span class="cp-count">${nnum(rs.length)}</span></p>`
        + (rs.length
            ? `<div class="cp-grid">${rs.slice(0, 60).map(r => miniCard(r.car_number, "")).join("")}</div>`
              + (rs.length > 60 ? `<p class="cp-note">The first 60 of ${nnum(rs.length)}.
                   <button type="button" class="cp-btn" data-cpcmpall="${E(k)}">Show them all</button></p>` : "")
            : `<p class="cp-none">${E(none)}</p>`);
    };
    h += sec("They own, you do not", "theirs", "Nothing they have that you do not.");
    h += sec("You own, they do not", "mine", "Nothing you have that they do not.");
    h += sec("Both of you", "both", "Nothing in common yet.");
    body.innerHTML = h;
  }

  

  async function tabBadges(c, body){
    if(CP.badges === null) CP.badges = many(await rpc("view_badges", { owner: c.user_id, limit_n: 300 }));
    if(!CP.badges.length){
      body.innerHTML = `<div class="cp-shut"><b>No badges yet.</b>
        <p class="cp-note">They arrive on their own as a collection grows.</p></div>`;
      return;
    }
    const S = (typeof badgeState === "function") ? badgeState() : null;
    

    const fam = famRows(CP.badges);
    const art = x => {
      const b = x.row;
      const st0 = S && S.by ? S.by[b.badge_id] : null;
      const def = st0 ? st0.def
                : (typeof badgeSynthDef === "function" ? badgeSynthDef(b.badge_id, b.tier, "")
                                                       : { id: b.badge_id, name: b.badge_id, target: 1 });
      const st = { def: def, earned: true, value: def.target || 1, target: def.target || 1,
                   pct: 1, held: { on: b.earned_on } };
      const picture = (typeof badgeArt === "function") ? badgeArt(def, st, 76)
                    : `<span class="cp-badge-no" aria-hidden="true"></span>`;
      const info = (typeof badgeEventInfo === "function") ? badgeEventInfo(b.badge_id, def.name, b.tier) : null;
      return `<div class="cp-badge">${picture}
        <b>${E(info ? info.title : (def.name || b.badge_id))}</b>
        <i>${[info && info.levelled ? "" : (b.tier ? b.tier : ""), b.earned_on ? day(b.earned_on) : ""].filter(Boolean).join(" · ")}</i></div>`;
    };
    const featKeys = new Set(CP.badges.filter(b => b.featured).map(b => famKeyOf(b.badge_id)));
    const picked = fam.filter(x => featKeys.has(x.key));
    const rest = fam.filter(x => !featKeys.has(x.key));
    let h = "";
    if(picked.length)
      h += `<p class="cp-h">${c.is_self ? "Your chosen" : "Chosen"}</p>
        <div class="cp-badges">${picked.map(art).join("")}</div>`;
    h += `<p class="cp-h">${picked.length ? "Everything else" : "Earned"}
        <span class="cp-count">${nnum(fam.length)}</span></p>
      <div class="cp-badges">${rest.map(art).join("")}</div>`;
    if(c.is_self && CP_EDITORS)
      h += `<p style="margin-top:14px"><button type="button" class="cp-btn" data-cpfeatured="1">
        Choose which to show</button></p>`;
    body.innerHTML = h;
  }

  

  

  const ACT_WORDS = {
    added_car: "added", added_showcase: "changed their showcase", earned_badge: "earned a badge",
    completed_range: "completed a range", milestone: "passed a milestone",
    looking_for: "started looking for", spare: "has a spare",
    added: "added", removed: "let go of", ordered: "ordered", arrived: "took delivery of",
    wanted: "started looking for", badge: "earned a badge", range: "completed a range",
    showcase: "put a car on show"
  };
  async function tabActivity(c, body){
    if(CP.acts === null) CP.acts = many(await rpc("view_activity", { owner: c.user_id, limit_n: 40, offset_n: 0 }));
    /* A line about a car goes only to somebody who may see the collection (view_activity). */
    const acts = CPSEE && !c.collection_visible ? CP.acts.filter(a => !a.car_number) : CP.acts;
    if(!acts.length){
      body.innerHTML = `<div class="cp-shut"><b>Nothing to show.</b>
        <p class="cp-note">${c.is_self
          ? "Your activity appears here as you register cars and earn badges."
          : "Either nothing has happened lately, or the parts that did are not open to you."}</p></div>`;
      return;
    }
    body.innerHTML = `<ul class="cp-acts-l">${acts.map(a => {
      let word = ACT_WORDS[a.kind] || String(a.kind || "did something").replace(/_/g, " ");
      const bm = a.meta || {};
      if(a.kind === "earned_badge" && (bm.name || bm.badge)){
        const def = bm.badge ? badgeDefOf(bm.badge) : null;
        word = (bm.badge && typeof badgeEventText === "function")
          ? badgeEventText(bm.badge, bm.name, bm.tier, typeof bm.upgraded === "boolean" ? bm.upgraded : undefined, true)
          : "earned the " + (bm.name || (def && def.name) || String(bm.badge).replace(/[-_]/g, " ")) + " badge";
      }
      const d = a.car_number ? rowOf(a.car_number) : null;
      const what = a.car_number
        ? `<button type="button" class="cp-link" data-cpcar="${E(a.car_number)}">${E((d && d.t) || a.car_number)}</button>`
        : "";
      return `<li><span class="cp-act-w">${E(word)}</span> ${what}
        <i>${E(ago(a.created_at))}</i></li>`;
    }).join("")}</ul>`;
  }

  

  async function tabWants(c, body){
    if(!c.wishlist_visible){
      body.innerHTML = `<div class="cp-shut"><b>${c.friend_state === "friends"
        ? "Kept to themselves." : "Kept for friends."}</b></div>`;
      return;
    }
    if(CP.wish === null) CP.wish = many(await allPages("view_wishlist", c.user_id, { owner: c.user_id }));
    if(!CP.wish.length){
      body.innerHTML = `<div class="cp-shut"><b>Nothing on the want list.</b></div>`;
      return;
    }
    const looking = CP.wish.filter(r => r.looking_for);
    let h = "";
    if(looking.length)
      h += `<p class="cp-h">Actively looking <span class="cp-count">${nnum(looking.length)}</span></p>
        <div class="cp-grid">${looking.slice(0, 60).map(r => miniCard(r.car_number, "looking")).join("")}</div>`;
    const rest = CP.wish.filter(r => !r.looking_for);
    if(rest.length)
      h += `<p class="cp-h">${looking.length ? "Also wanted" : "Wanted"}
          <span class="cp-count">${nnum(rest.length)}</span></p>
        <div class="cp-grid">${rest.slice(0, 120).map(r => miniCard(r.car_number, "")).join("")}</div>`;
    h += `<p class="cp-note">No ceiling price here: what somebody is willing to pay for a car they
      are chasing is a budget, and a budget is money.</p>`;
    body.innerHTML = h;
  }

  

  async function act(fn, done){
    try{ const r = await fn(); say(done || "Done."); return r; }
    catch(e){ say(e.message || String(e), "bad"); }
  }
  async function reopen(){
    const id = CP && CP.id; if(!id) return;
    const tab = CPTAB;
    CP = null; cpClear();
    await openCollectorProfile(id, tab);
  }

  document.addEventListener("click", async e => {
    if(!g("who") || g("who").style.display === "none") {
       
      const openAnywhere = e.target.closest("[data-cpopen]");
      if(openAnywhere){ e.preventDefault(); return void openCollectorProfile(openAnywhere.dataset.cpopen); }
      return;
    }
    const b = e.target.closest("button"); if(!b) return;
    const d = b.dataset;
    const c = CP && CP.card;

    if(d.cpback){
      try{ if(location.hash) history.replaceState(null, "", location.pathname + location.search); }catch(_){}
      cpClear(); CP = null; CPSEE = ""; window.CP_SEEN = null;
      return void gotoView(CPBACK || "club");
    }
    if("cpsee" in d){ const on = d.cpsee; if(on === CPSEE) return; await cpLookAs(on);
      const n = g("who").querySelector(`[data-cpsee="${on}"]`); if(n) n.focus({ preventScroll: true }); return; }
    if(d.cpnumbers){
      try{ if(location.hash) history.replaceState(null, "", location.pathname + location.search); }catch(_){}
      cpClear(); CP = null;
      return void gotoView("me");   // setView("me") leads back to this page (oneMeScreen)
    }
    if(d.cptab){
      

      const fromStrip = !!(document.activeElement && document.activeElement.dataset
                           && document.activeElement.dataset.cptab);
      CPTAB = d.cptab; paintTabs(fromStrip); return void paintTab();
    }
    

    if(d.cpopen){
      if(d.cpopen === (CP && CP.id)){ CPTAB = "overview"; paintTabs(); return void paintTab(); }
      return void openCollectorProfile(d.cpopen);
    }
    if(d.cpcar){
      const n = d.cpcar;
      if(typeof openCarByNumber === "function") return void openCarByNumber(n);
       
      if(typeof byNum !== "undefined" && byNum.get(n)){
        q = n; const qi = g("q"); if(qi) qi.value = n;
        if(typeof brand !== "undefined"){ brand = "__all"; line = "__all"; marque = ""; }
        gotoView("all");
        setTimeout(() => { if(typeof current !== "undefined" && current.length && typeof openCard === "function") openCard(0); }, 80);
      }
      return;
    }
    if(d.cpbrand){
      if(typeof brand !== "undefined"){ brand = d.cpbrand; line = "__all"; }
      if(typeof refreshBrands === "function") refreshBrands();
      CPTAB = "collection"; paintTabs(); return void paintTab();
    }
    if(d.cpmarque){
      if(typeof marque !== "undefined") marque = d.cpmarque;
      const sel = g("marque"); if(sel) sel.value = d.cpmarque;
      CPTAB = "collection"; paintTabs(); return void paintTab();
    }
    if(d.cpmore){
      const m = g("cp-menu"); if(!m) return;
      const open = m.hidden; m.hidden = !open;
      b.setAttribute("aria-expanded", open ? "true" : "false");
      return;
    }
    if(d.cppeople && c) return void openPeople(d.cppeople, c);
    if(d.cpcmpall && CP.cmp){
      const rs = CP.cmp.rows.filter(r => r.bucket === d.cpcmpall);
      const host = b.closest("p"); if(!host) return;
      host.outerHTML = `<div class="cp-grid">${rs.map(r => miniCard(r.car_number, "")).join("")}</div>`;
      return;
    }

    if(!c) return;
    if(d.cpfriend)   return void (await act(() => rpc("send_friend_request", { target: c.user_id, note: null }), "Request sent."), reopen());
    if(d.cpaccept){
      const reqs = many(await rpc("my_friend_requests", {}));
      const r = reqs.find(x => x.other_id === c.user_id && x.direction === "in");
      if(!r) return say("That request is no longer waiting.", "bad");
      return void (await act(() => rpc("accept_friend_request", { request_id: r.id }), "Friends."), reopen());
    }
    if(d.cpcancel){
      const reqs = many(await rpc("my_friend_requests", {}));
      const r = reqs.find(x => x.other_id === c.user_id && x.direction === "out");
      if(!r) return say("There is no request to cancel.", "bad");
      return void (await act(() => rpc("cancel_friend_request", { request_id: r.id }), "Cancelled."), reopen());
    }
    if(d.cpfollow)   return void (await act(() => rpc("follow_user",   { target: c.user_id }), "Following."), reopen());
    if(d.cpunfollow) return void (await act(() => rpc("unfollow_user", { target: c.user_id }), "Not following."), reopen());
    if(d.cpunfriend){
      if(!confirm("Remove " + ((c.display_name || c.username) || "this collector") + " as a friend?")) return;
      return void (await act(() => rpc("remove_friend", { other: c.user_id }), "Removed."), reopen());
    }
    if(d.cpblock){
      if(!confirm("Block this collector? They will not be able to find you, open your profile or see your collection.")) return;
      await act(() => rpc("block_user", { target: c.user_id }), "Blocked.");
      cpClear(); CP = null; return void gotoView(CPBACK || "club");
    }
    if(d.cpreport){
      

      const nm = c.username ? "@" + c.username : (c.display_name || "a collector");
      say("Reports go to support@mymini164.com. Your mail app should open with the collector named.");
      try{ location.href = "mailto:support@mymini164.com?subject=" + encodeURIComponent("Report: " + nm)
        + "&body=" + encodeURIComponent("Collector: " + nm + "\nWhat I saw:\n"); }catch(_){}
      return;
    }
    if(d.cpshare){
      

      const u = c.username && HANDLE.test(String(c.username)) ? String(c.username) : "";
      if(!u){
        say("Choose a handle first. It is the address of your page.");
        return void openFieldsEditor();
      }
      const url = location.origin + location.pathname + "#@" + u;
      

      const cpv = String(c.collection_privacy || "");
      const shows = cpv === "public" ? "Any signed-in collector who opens it sees your page and your collection."
        : cpv === "friends" ? "Collectors who open it see your page; only friends see your collection."
        : cpv === "private" ? "Your collection is set to Only me, so the link shows your page but not your collection."
        : "Collectors who open it see what your privacy settings allow.";
      const note = shows + " Anyone not signed in is asked to sign in or join first.";
      try{
        if(navigator.share){ await navigator.share({ title: "My collection on MYMINI164", url }); say("Shared. " + note); return; }
      }catch(_){   }
      try{ await navigator.clipboard.writeText(url); say("Link copied. " + note); }
      catch(_){ window.prompt("Copy the link to your page", url); }
      return;
    }
    if(d.cpprivacy){
      if(typeof setView === "function") setView("club");
       
      setTimeout(() => { const t = document.querySelector('#clubsub button[data-k="privacy"]'); if(t) t.click(); }, 60);
      return;
    }
    if(d.cpedit)     return void openFieldsEditor();
    if(d.cpshowcase) return void openShowcaseEditor();
    if(d.cpfeatured) return void openFeaturedEditor();
  });

   
  document.addEventListener("click", e => {
    const m = g("cp-menu"); if(!m || m.hidden) return;
    if(e.target.closest("#cp-menu") || e.target.closest("[data-cpmore]")) return;
    m.hidden = true;
    const t = document.querySelector("[data-cpmore]"); if(t) t.setAttribute("aria-expanded", "false");
  });

  

  document.addEventListener("keydown", e => {
    const t = e.target.closest && e.target.closest("[data-cptab]"); if(!t) return;
    if(e.key !== "ArrowRight" && e.key !== "ArrowLeft" && e.key !== "Home" && e.key !== "End") return;
    const all = [...document.querySelectorAll("[data-cptab]")];
    const i = all.indexOf(t);
    const j = e.key === "Home" ? 0 : e.key === "End" ? all.length - 1
            : e.key === "ArrowRight" ? Math.min(all.length - 1, i + 1) : Math.max(0, i - 1);
    e.preventDefault();
    

    if(all[j]) all[j].click();
  });

  async function openPeople(kind, c){
    const body = g("cp-body");
    CPTAB = "";
    const seq = ++TABSEQ;
    paintTabs();
    body.innerHTML = `<p class="cp-none">Loading.</p>`;
    try{
      const rows = many(await rpc(kind === "followers" ? "followers_of" : "following_of",
                                 { owner: c.user_id, limit_n: 100, offset_n: 0 }));
      if(seq !== TABSEQ) return;
      body.innerHTML = `<p class="cp-h">${kind === "followers" ? "Followers" : "Following"}
          <span class="cp-count">${nnum(rows.length)}</span></p>`
        + (rows.length
            ? `<div class="cp-people-l">${rows.map(p => `<button type="button" class="cp-person"
                 data-cpopen="${E(p.user_id)}">${avatar(p, 40)}
                 <span><b>${who(p)}</b><i>${handle(p) || "&nbsp;"}</i></span></button>`).join("")}</div>`
            : `<p class="cp-none">${kind === "followers" ? "Nobody yet." : "Not following anybody yet."}</p>`)
        + `<p style="margin-top:14px"><button type="button" class="cp-btn" data-cptab="overview">Back to the profile</button></p>`;
    }catch(e){
      if(seq !== TABSEQ) return;
      body.innerHTML = `<div class="cp-card"><b>That did not load.</b>
        <p class="cp-note">${E(e.message || String(e))}</p></div>`;
    }
  }


  


  

  function sheetOpen(title, inner){
    let mask = g("cp-ed");
    if(!mask){
      mask = document.createElement("div");
      mask.className = "sheetmask";
      mask.id = "cp-ed";
      document.body.appendChild(mask);
    }
    mask.hidden = false;
    mask.innerHTML = `<div class="sheet cp-ed-s" role="dialog" aria-modal="true"
        aria-label="${E(title)}" tabindex="-1">
      <div class="sheethead"><b>${E(title)}</b>
        <button type="button" class="iconbtn" data-cpedx="1">Close</button></div>
      <div class="cp-ed-b" id="cp-ed-body">${inner}</div>
      <p class="cp-ed-msg" id="cp-ed-msg"></p>
    </div>`;
    const sh = mask.querySelector(".sheet"); if(sh) sh.focus();
    return mask;
  }
  function sheetShut(){
    const mask = g("cp-ed"); if(!mask) return;
    mask.hidden = true; mask.innerHTML = "";
  }
  function edSay(m, bad){
    const el = g("cp-ed-msg"); if(!el) return;
    el.textContent = m || "";
    el.className = "cp-ed-msg" + (bad ? " bad" : "");
  }

  

  async function openFieldsEditor(){
    const c = CP && CP.card; if(!c || !c.is_self) return;
    

    let row = null;
    try{
      row = one(await AUTH.restJSON("/profiles?select=display_name,username,bio,collector_since,favourite_brands&id=eq."
                                    + encodeURIComponent(AUTH.me.id)));
    }catch(e){ return say(e.message || String(e), "bad"); }
    row = row || {};
    const favs = Array.isArray(row.favourite_brands) ? row.favourite_brands : [];
    

    const all = (typeof BRANDS !== "undefined" && Array.isArray(BRANDS)) ? BRANDS.slice() : favs.slice();
    all.sort((a, b) => String(a).localeCompare(String(b)));
    sheetOpen("Your profile", `
      <label class="cp-ed-l" for="cped-name">Display name</label>
      <input id="cped-name" class="cp-ed-i" type="text" maxlength="40"
        value="${E(row.display_name || "")}" autocomplete="off">
      <p class="cp-note">What other collectors see. Forty characters.</p>

      <label class="cp-ed-l" for="cped-user">Handle</label>
      <div class="cp-ed-row"><span class="cp-ed-at">@</span>
        <input id="cped-user" class="cp-ed-i" type="text" maxlength="20" spellcheck="false"
          value="${E(row.username || "")}" autocomplete="off"></div>
      <p class="cp-note">Three to twenty characters, starting with a letter: letters,
        numbers and underscores. This is the address of your page, so it can be changed
        once a month and no more, because people remember it. Empty it to have none.</p>

      <label class="cp-ed-l" for="cped-bio">A line about you</label>
      <textarea id="cped-bio" class="cp-ed-t" rows="3" maxlength="280">${E(row.bio || "")}</textarea>
      <p class="cp-note">280 characters. Plain text: anything that looks like markup is
        shown as the characters you typed, here and on your page.</p>

      <label class="cp-ed-l" for="cped-since">Collecting since</label>
      <input id="cped-since" class="cp-ed-i" type="date" max="${new Date().toISOString().slice(0,10)}"
        value="${E((row.collector_since || "").slice(0,10))}">
      <p class="cp-note">The month is all your page shows. Leave it empty and it reads
        the date of your first registered car instead.</p>

      <p class="cp-ed-l">Catalogues you collect <span id="cped-favn" class="cp-count"></span></p>
      <div class="cp-ed-favs" id="cped-favs">${
        all.map(b => `<button type="button" class="cp-pill${favs.indexOf(b) >= 0 ? " on" : ""}"
          data-cpfav="${E(b)}" aria-pressed="${favs.indexOf(b) >= 0}">${E(b)}</button>`).join("")
        || `<span class="cp-none">No catalogues on file.</span>`}</div>
      <p class="cp-note">Up to eight, and yours to pick. The bars on your Overview are
        counted from what you own, which is a different question.</p>

      <div class="cp-ed-acts">
        <button type="button" class="cp-btn cp-btn-p" data-cpedsave="1">Save</button>
        <button type="button" class="cp-btn" data-cpedx="1">Cancel</button>
      </div>`);
    paintFavCount();
  }

  function pickedFavs(){
    return [...document.querySelectorAll("#cped-favs .cp-pill.on")].map(b => b.dataset.cpfav);
  }
  function paintFavCount(){
    const el = g("cped-favn"); if(!el) return;
    const n = pickedFavs().length;
    el.textContent = n + " of 8";
  }

  async function saveFields(){
    const name  = (g("cped-name") || {}).value || "";
    const user  = ((g("cped-user") || {}).value || "").trim();
    const bio   = (g("cped-bio") || {}).value || "";
    const since = ((g("cped-since") || {}).value || "").trim();
    const favs  = pickedFavs();
    if(name.trim().length > 40) return edSay("That name is too long. Forty characters at most.", true);
    if(bio.length > 280)        return edSay("That line is too long. 280 characters at most.", true);
    if(favs.length > 8)         return edSay("Eight catalogues at most. Take one off first.", true);
    if(since){
      const d = new Date(since);
      if(isNaN(d)) return edSay("That date did not read as a date.", true);
      if(d.getTime() > Date.now()) return edSay("That date is in the future.", true);
    }
    edSay("Saving.");
    try{
      

      const before = (CP.card.username || "");
      if(user !== before){
        const verdict = String(one(await rpc("claim_username", { want: user })) || "");
        const words = {
          ok:        "",
          cleared:   "",
          bad_shape: "A handle starts with a letter and is three to twenty letters, numbers or underscores.",
          reserved:  "That handle is kept back by the site. Pick another.",
          taken:     "Somebody has that handle already.",
          too_soon:  "A handle can be changed once a month. Yours was set less than thirty days ago.",
          not_signed_in: "You are not signed in any more. Sign in and try again."
        };
        const msg = (verdict in words) ? words[verdict] : ("The handle was refused: " + verdict);
        if(msg) return edSay(msg, true);
      }
      

      await AUTH.restJSON("/profiles?id=eq." + encodeURIComponent(AUTH.me.id), {
        method: "PATCH", headers: { "Prefer": "return=minimal" },
        body: JSON.stringify({
          display_name:     name.trim() || null,
          bio:              bio.trim() || null,
          collector_since:  since || null,
          favourite_brands: favs
        })
      });
      

      if(typeof AUTH.paintAccount === "function") AUTH.paintAccount();
      sheetShut();
      say("Saved.", "good");
      await reopen();
    }catch(e){ edSay(e.message || String(e), true); }
  }

  

  async function openShowcaseEditor(){
    const c = CP && CP.card; if(!c || !c.is_self) return;
    if(CP.coll === null){
      try{
        CP.coll = many(await allPages("view_collection", c.user_id,
                        { owner: c.user_id, brand_filter: null }));
        indexTheirs();
      }catch(e){ return say(e.message || String(e), "bad"); }
    }
    if(!CP.coll.length) return say("Register a car first, then it can go on show.", "bad");
    if(CP.show === null){
      try{ CP.show = many(await rpc("view_showcase", { owner: c.user_id })); }
      catch(e){ CP.show = []; }
    }
    const chosen = CP.show.slice().sort((a, b) => (a.slot || 0) - (b.slot || 0));
    sheetOpen("On show", `
      <p class="cp-note">Up to six cars, in the order you set them. Anybody who can open
        your page can see what is on show, including somebody who cannot see the rest of
        your collection: putting a car on show publishes that one car on purpose. Nothing
        about what you paid for it goes with it.</p>
      <p class="cp-ed-l">Chosen <span class="cp-count" id="cped-shn">${chosen.length} of 6</span></p>
      <div class="cp-ed-chosen" id="cped-shc">${
        chosen.length ? chosen.map((x, i) => showRow(x, i, chosen.length)).join("")
                      : `<p class="cp-none">Nothing on show yet.</p>`}</div>
      <label class="cp-ed-l" for="cped-shq">Add from your collection</label>
      <input id="cped-shq" class="cp-ed-i" type="search" placeholder="Name or number"
        autocomplete="off" spellcheck="false">
      <div class="cp-ed-pool" id="cped-shp"></div>
      <div class="cp-ed-acts"><button type="button" class="cp-btn" data-cpedx="1">Done</button></div>`);
    paintShowPool("");
    const box = g("cped-shq");
    if(box) box.oninput = () => paintShowPool(box.value);
  }

  

  function showRow(x, i, n){
    const d = rowOf(x.car_number);
    return `<div class="cp-ed-chip cp-ed-chip-n" data-cpshrow="${E(x.car_number)}">
      <span class="cp-ed-chip-t">
        <b>${E((d && d.t) || x.car_number)}</b>
        <input class="cp-ed-n" type="text" maxlength="120" data-cpshnote="${E(x.car_number)}"
          placeholder="A line about it, if you like" value="${E(x.note || "")}"
          aria-label="A line about ${E((d && d.t) || x.car_number)}">
      </span>
      <span class="cp-ed-chip-a">
        <button type="button" class="iconbtn" data-cpshup="${E(x.car_number)}"
          ${i === 0 ? "disabled" : ""} aria-label="Move earlier">&uarr;</button>
        <button type="button" class="iconbtn" data-cpshdn="${E(x.car_number)}"
          ${i === n - 1 ? "disabled" : ""} aria-label="Move later">&darr;</button>
        <button type="button" class="iconbtn" data-cpshoff="${E(x.car_number)}"
          aria-label="Take off show">&times;</button>
      </span></div>`;
  }

  

  async function saveNote(num, text){
    const cur = (CP.show || []).find(r => r.car_number === num);
    const was = cur ? (cur.note || "") : "";
    const now = String(text || "").trim().slice(0, 120);
    if(now === was) return;
    try{
      await AUTH.restJSON("/showcase_releases?user_id=eq." + encodeURIComponent(AUTH.me.id)
                          + "&car_number=eq." + encodeURIComponent(num), {
        method: "PATCH", headers: { "Prefer": "return=minimal" },
        body: JSON.stringify({ note: now || null }) });
      if(cur) cur.note = now || null;
      edSay(now ? "Saved." : "Line removed.");
    }catch(e){ edSay(e.message || String(e), true); }
  }

  function paintShowPool(query){
    const host = g("cped-shp"); if(!host) return;
    const qq = String(query || "").trim().toLowerCase();
    const on = new Set((CP.show || []).map(x => x.car_number));
    const rows = (CP.coll || []).filter(r => {
      if(on.has(r.car_number)) return false;
      if(!qq) return true;
      const d = rowOf(r.car_number);
      return r.car_number.toLowerCase().indexOf(qq) >= 0
          || String((d && d.t) || "").toLowerCase().indexOf(qq) >= 0;
    });
    const full = (CP.show || []).length >= 6;
    host.innerHTML = full
      ? `<p class="cp-note">Six is the limit. Take one off to add another.</p>`
      : (rows.length
          ? rows.slice(0, 40).map(r => {
              const d = rowOf(r.car_number);
              return `<button type="button" class="cp-pill" data-cpshon="${E(r.car_number)}">
                ${E((d && d.t) || r.car_number)}</button>`;
            }).join("")
            + (rows.length > 40 ? `<p class="cp-note">The first 40 of ${nnum(rows.length)}.
               Type a name or a number to narrow it.</p>` : "")
          : `<p class="cp-none">${qq ? "Nothing of yours matches that." : "Everything you own is on show."}</p>`);
  }

  

  async function writeShowcase(nums, notes){
    const me = AUTH.me.id;
    const have = notes || new Map((CP.show || []).map(r => [r.car_number, r.note || null]));
    const body = nums.slice(0, 6).map((n, i) => ({
      user_id: me, car_number: n, slot: i + 1, note: have.get(n) || null }));
    await AUTH.restJSON("/showcase_releases?user_id=eq." + encodeURIComponent(me), { method: "DELETE" });
    if(body.length)
      await AUTH.restJSON("/showcase_releases", {
        method: "POST", headers: { "Prefer": "return=minimal" }, body: JSON.stringify(body) });
    CP.show = body.map(r => ({ car_number: r.car_number, slot: r.slot, note: r.note }));
  }

  async function showcaseChange(fn){
    const cur = (CP.show || []).slice().sort((a, b) => (a.slot || 0) - (b.slot || 0))
                  .map(x => x.car_number);
    const next = fn(cur);
    if(!next) return;
    edSay("Saving.");
    try{
      await writeShowcase(next);
      const chosen = (CP.show || []);
      const host = g("cped-shc");
      if(host) host.innerHTML = chosen.length
        ? chosen.map((x, i) => showRow(x, i, chosen.length)).join("")
        : `<p class="cp-none">Nothing on show yet.</p>`;
      const n = g("cped-shn"); if(n) n.textContent = chosen.length + " of 6";
      paintShowPool((g("cped-shq") || {}).value || "");
      edSay("Saved.");
    }catch(e){ edSay(e.message || String(e), true); }
  }

  

  async function openFeaturedEditor(){
    const c = CP && CP.card; if(!c || !c.is_self) return;
    if(CP.badges === null){
      try{ CP.badges = many(await rpc("view_badges", { owner: c.user_id, limit_n: 200 })); }
      catch(e){ return say(e.message || String(e), "bad"); }
    }
    if(!CP.badges.length) return say("No badges yet. They arrive on their own.", "bad");
    sheetOpen("Badges on your page", `
      <p class="cp-note">Six at most, and only badges you have earned. The rest stay on
        your Badges tab either way.</p>
      <p class="cp-ed-l">Chosen <span class="cp-count" id="cped-bgn"></span></p>
      <div class="cp-ed-favs" id="cped-bgs">${famRows(CP.badges).map(x => {
        /* one pill per badge, and what is saved is its highest level */
        const b = x.row;
        const on = CP.badges.some(r => r.featured && famKeyOf(r.badge_id) === x.key);
        const def = badgeDefOf(b.badge_id);
        const info = (typeof badgeEventInfo === "function") ? badgeEventInfo(b.badge_id, (def || {}).name, b.tier) : null;
        return `<button type="button" class="cp-pill${on ? " on" : ""}"
          data-cpbadge="${E(b.badge_id)}" aria-pressed="${on}">${
          E(info ? info.title : ((def && def.name) || b.badge_id))}</button>`;
      }).join("")}</div>
      <div class="cp-ed-acts">
        <button type="button" class="cp-btn cp-btn-p" data-cpbgsave="1">Save</button>
        <button type="button" class="cp-btn" data-cpedx="1">Cancel</button>
      </div>`);
    paintBadgeCount();
  }

  

   
  function famKeyOf(id){ return (typeof badgeFamKey === "function") ? badgeFamKey(id) : id; }
  function famRows(rows){
    return (typeof badgeFamRows === "function") ? badgeFamRows(rows)
         : (rows || []).map(r => ({ row: r, level: -1, n: 1, key: r.badge_id }));
  }
  function badgeDefOf(id){
    if(typeof badgeState !== "function") return null;
    try{
      const S = badgeState();
      const st = S && S.by ? S.by[id] : null;
      return st ? st.def : null;
    }catch(e){ return null; }
  }
  function pickedBadges(){
    return [...document.querySelectorAll("#cped-bgs .cp-pill.on")].map(b => b.dataset.cpbadge);
  }
  function paintBadgeCount(){
    const el = g("cped-bgn"); if(!el) return;
    el.textContent = pickedBadges().length + " of 6";
  }

  async function saveFeatured(){
    const picks = pickedBadges();
    if(picks.length > 6) return edSay("Six at most. Take one off first.", true);
    const earned = new Set((CP.badges || []).map(b => b.badge_id));
    if(picks.some(p => !earned.has(p)))
      return edSay("One of those is not a badge you have earned.", true);
    edSay("Saving.");
    const me = AUTH.me.id;
    try{
      await AUTH.restJSON("/featured_badges?user_id=eq." + encodeURIComponent(me), { method: "DELETE" });
      if(picks.length)
        await AUTH.restJSON("/featured_badges", {
          method: "POST", headers: { "Prefer": "return=minimal" },
          body: JSON.stringify(picks.map((b, i) => ({ user_id: me, badge_id: b, slot: i + 1 }))) });
      const pickKeys = picks.map(p => famKeyOf(p));
      CP.badges = CP.badges.map(b => Object.assign({}, b, { featured: pickKeys.indexOf(famKeyOf(b.badge_id)) >= 0 }));
      sheetShut();
      say("Saved.", "good");
      await reopen();
    }catch(e){ edSay(e.message || String(e), true); }
  }

  

  document.addEventListener("click", async e => {
    const mask = g("cp-ed");
    if(!mask || mask.hidden) return;
    if(e.target === mask) return void sheetShut();
    const b = e.target.closest("button"); if(!b || !mask.contains(b)) return;
    const d = b.dataset;
    if(d.cpedx)    return void sheetShut();
    if(d.cpedsave) return void saveFields();
    if(d.cpbgsave) return void saveFeatured();
    if(d.cpfav){
      const on = b.classList.toggle("on");
      if(on && pickedFavs().length > 8){ b.classList.remove("on"); return void edSay("Eight at most.", true); }
      b.setAttribute("aria-pressed", on ? "true" : "false");
      edSay(""); return void paintFavCount();
    }
    if(d.cpbadge){
      const on = b.classList.toggle("on");
      if(on && pickedBadges().length > 6){ b.classList.remove("on"); return void edSay("Six at most.", true); }
      b.setAttribute("aria-pressed", on ? "true" : "false");
      edSay(""); return void paintBadgeCount();
    }
    if(d.cpshon)  return void showcaseChange(cur => cur.length >= 6 ? null : cur.concat([d.cpshon]));
    if(d.cpshoff) return void showcaseChange(cur => cur.filter(n => n !== d.cpshoff));
    if(d.cpshup)  return void showcaseChange(cur => {
      const i = cur.indexOf(d.cpshup); if(i <= 0) return null;
      const n = cur.slice(); n[i-1] = cur[i]; n[i] = cur[i-1]; return n;
    });
    if(d.cpshdn)  return void showcaseChange(cur => {
      const i = cur.indexOf(d.cpshdn); if(i < 0 || i >= cur.length - 1) return null;
      const n = cur.slice(); n[i+1] = cur[i]; n[i] = cur[i+1]; return n;
    });
  });
  

  document.addEventListener("blur", e => {
    const t = e.target;
    if(!t || !t.dataset || !t.dataset.cpshnote) return;
    saveNote(t.dataset.cpshnote, t.value);
  }, true);
  document.addEventListener("keydown", e => {
    const t = e.target;
    if(e.key !== "Enter" || !t || !t.dataset || !t.dataset.cpshnote) return;
    e.preventDefault(); t.blur();
  });

   
  document.addEventListener("keydown", e => {
    if(e.key !== "Escape") return;
    const mask = g("cp-ed"); if(mask && !mask.hidden) sheetShut();
  });

  

  EXTRA_VIEWS.who = { id: "who", eyebrow: "Collector", draw: () => {} };

  

  window.openCollector = id => openCollectorProfile(id);
  window.openCollectorProfile = openCollectorProfile;
  

  window.CP_PEEK = () => CP ? JSON.parse(JSON.stringify({
    id: CP.id, show: CP.show, badges: CP.badges, tab: CPTAB })) : null;

  


  

  (function oneMeScreen(){
    const strip = g("tabs"); if(!strip) return;
    strip.addEventListener("click", e => {
      const b = e.target.closest && e.target.closest("button");
      if(!b || b.dataset.v !== "me") return;
      const me = AUTH && AUTH.me && AUTH.me.id;
      if(!me) return;
      e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
      if(typeof closeDrawer === "function") closeDrawer();
      openCollectorProfile(me);
    }, true);
  })();

  

  function fromHash(){
    const h = String(location.hash || "");
    if(h.charAt(0) !== "#" || h.charAt(1) !== "@" || !HANDLE.test(h.slice(2))) return;
    openCollectorProfile(h.slice(1));
  }
  window.addEventListener("hashchange", fromHash);
  setTimeout(fromHash, 400);
})();




(function(){
  if(!(typeof AUTH === "object" && AUTH)) return;
  const E = (typeof esc === "function") ? esc : (s => String(s == null ? "" : s)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&#39;"));
  const g = id => document.getElementById(id);
  const say = (m, k) => { if(typeof toast === "function") toast(m, k); };
  async function rpc(name, args){
    return AUTH.restJSON("/rpc/" + name, { method:"POST", body: JSON.stringify(args || {}) });
  }
  const many = r => (Array.isArray(r) ? r : (r == null ? [] : [r]));
  const meId = () => (AUTH.me && AUTH.me.id) || "";
   
  const missing = e => /PGRST202|Could not find the function|HTTP 404/i.test(String((e && e.message) || e));

  function ago(ts){
    if(!ts) return "";
    const s = (Date.now() - new Date(ts).getTime()) / 1000;
    if(!(s >= 0)) return "just now";
    if(s < 90) return "just now";
    if(s < 3600) return Math.round(s / 60) + " min ago";
    if(s < 86400) return Math.round(s / 3600) + " h ago";
    if(s < 86400 * 7) { const d = Math.round(s / 86400); return d === 1 ? "yesterday" : d + " days ago"; }
    const t = new Date(ts);
    return t.getDate() + " " + ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][t.getMonth()] + " " + t.getFullYear();
  }
  function badgeName(id, fallback){
    if(fallback) return String(fallback);
    try{
      if(typeof badgeState === "function"){
        const S = badgeState(); const st = S && S.by ? S.by[id] : null;
        if(st && st.def && st.def.name) return st.def.name;
      }
    }catch(e){}
    return String(id || "a badge").replace(/[-_]/g, " ");
  }
  

  function badgeLine(p){
    if(typeof badgeEventParts === "function" && p.badge){
      try{
        const m = /^(.*?)(?::(up|new))?$/.exec(String(p.tier || ""));
        const how = m && m[2] ? m[2] === "up" : undefined;
        const x = badgeEventParts(p.badge, p.name, m ? m[1] : p.tier, how);
        return E(x.pre) + "<b>" + E(x.bold) + "</b>" + E(x.post);
      }catch(e){}
    }
    return "You earned the <b>" + E(badgeName(p.badge, p.name)) + "</b> badge";
  }
  function carTitle(n){
    try{ const d = (typeof byNum !== "undefined" && byNum.get) ? byNum.get(n) : null; if(d && d.t) return d.t; }catch(e){}
    return n || "";
  }

   
  const NS = { mode: "unknown", items: [], unread: 0, waiting: null, open: false, loading: false, timer: null, queue: [] };
  window.NOTIFY = NS;   
  const LKEY = () => "m164-notes-" + meId();
  function lget(){ try{ const o = JSON.parse(localStorage.getItem(LKEY()) || "{}"); return { badges: o.badges || [], read: o.read || {} }; }catch(e){ return { badges: [], read: {} }; } }
  function lset(o){
     
    o.badges = (o.badges || []).slice(-60);
    const keys = Object.keys(o.read || {}); if(keys.length > 300) for(const k of keys.slice(0, keys.length - 300)) delete o.read[k];
    try{ localStorage.setItem(LKEY(), JSON.stringify(o)); }catch(e){}
  }

   
  const BELL = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.6 2H4.4z"/><path d="M10 20.5a2.1 2.1 0 0 0 4 0"/></svg>';
  const CSS = `
  .nbell{position:relative}
  .nbell-n{position:absolute;top:-5px;right:-5px;min-width:18px;height:18px;padding:0 5px;box-sizing:border-box;
    border-radius:999px;background:var(--acc);color:#fff;font-size:10.5px;font-weight:800;line-height:18px;
    text-align:center;font-variant-numeric:tabular-nums;box-shadow:0 0 0 2px var(--bg);pointer-events:none}
  .nbell-n[hidden]{display:none}
  /* ON A PHONE THE BAR HAS ONE MORE BUTTON THAN IT WAS DRAWN FOR, so the gaps close a
     little, the two round buttons go from 44 to 38 pixels, and the wordmark scales
     rather than sliding under your picture. Below 350 pixels the picture steps out of
     the bar: your profile is still the first thing in the menu. */
  @media (max-width:460px){
    .appbar-r{gap:4px}
    .appbar-r .nbell,.appbar-r #editmode{width:38px;min-width:38px;height:38px;min-height:38px;padding:0}
    .appbar .wordmark{min-width:0;flex:1 1 auto}
    .appbar .wordmark .m164logo{width:100%;max-width:95px;height:auto}
    .appbar .wordmark .m164logo svg{width:100%;height:auto}
  }
  @media (max-width:349px){ .appbar-r .mebtn{display:none} }
  .npanel{position:fixed;z-index:60;top:58px;right:12px;width:380px;max-width:calc(100vw - 16px);
    max-height:min(560px,calc(100vh - 80px));display:flex;flex-direction:column;
    background:var(--bg);color:var(--tx);border:1px solid var(--line);border-radius:14px;
    box-shadow:0 18px 50px rgba(0,0,0,.45);overflow:hidden}
  .npanel[hidden]{display:none}
  .nhead{display:flex;align-items:center;gap:8px;padding:12px 14px;border-bottom:1px solid var(--line)}
  .nhead b{flex:1;font-size:15px}
  .nbtn{appearance:none;border:1px solid var(--line);background:transparent;color:var(--tx);font:inherit;
    font-size:12.5px;font-weight:600;padding:6px 10px;border-radius:9px;cursor:pointer;min-height:34px}
  .nbtn:hover{border-color:var(--acc)}
  .nbtn.pri{background:var(--acc);border-color:var(--acc);color:#fff}
  .nbtn[disabled]{opacity:.5;cursor:default}
  .nlist{overflow-y:auto;-webkit-overflow-scrolling:touch;flex:1}
  .nrow{display:flex;gap:11px;align-items:flex-start;padding:12px 14px;border-bottom:1px solid var(--line);cursor:pointer}
  .nrow:last-child{border-bottom:0}
  .nrow:hover{background:var(--card)}
  .nrow:focus-visible{outline:2px solid var(--acc);outline-offset:-2px}
  .nrow.un{background:color-mix(in srgb,var(--acc) 8%,transparent)}
  .nico{flex:none;width:34px;height:34px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;
    background:color-mix(in srgb,var(--acc) 16%,var(--card));font-weight:700;font-size:13px}
  .nico svg{width:17px;height:17px}
  .ntx{flex:1;min-width:0;font-size:13.5px;line-height:1.45}
  .ntx i{display:block;font-style:normal;color:var(--tx2);font-size:12px;margin-top:2px}
  .ndot{flex:none;width:8px;height:8px;border-radius:50%;background:var(--acc);margin-top:7px}
  .ndot.off{background:transparent}
  .nacts{display:flex;gap:6px;margin-top:8px}
  .nnone{padding:28px 18px;color:var(--tx2);font-size:13.5px;line-height:1.6;text-align:center}
  @media (max-width:560px){
    .npanel{left:8px;right:8px;width:auto;top:56px;max-height:calc(100vh - 70px)}
  }`;
  { const st = document.createElement("style"); st.textContent = CSS; document.head.appendChild(st); }

  function mountBell(){
    if(g("nbell")) return g("nbell");
    const bar = document.querySelector(".appbar-r"); if(!bar) return null;
    const b = document.createElement("button");
    b.type = "button"; b.id = "nbell"; b.className = "chip iconcap nbell";
    b.setAttribute("aria-haspopup", "dialog"); b.setAttribute("aria-expanded", "false");
    b.setAttribute("aria-controls", "npanel"); b.title = "Notifications";
    b.innerHTML = BELL + '<span class="nbell-n" id="nbelln" hidden></span>';
    b.hidden = true;     
    const before = g("editmode") || null;
    if(before && before.parentNode === bar) bar.insertBefore(b, before); else bar.appendChild(b);
    b.onclick = e => { e.stopPropagation(); NS.open ? close() : openPanel(); };
    const p = document.createElement("div");
    p.id = "npanel"; p.className = "npanel"; p.hidden = true;
    p.setAttribute("role", "dialog"); p.setAttribute("aria-label", "Notifications");
    p.innerHTML = `<div class="nhead"><b>Notifications</b>
      <button type="button" class="nbtn" id="nall">Mark all read</button>
      <button type="button" class="nbtn" id="nx" aria-label="Close notifications">Close</button></div>
      <div class="nlist" id="nlist"></div>`;
    document.body.appendChild(p);
    p.addEventListener("click", onPanelClick);
    p.addEventListener("keydown", e => {
      if(e.key === "Escape"){ e.preventDefault(); close(true); }
      if((e.key === "Enter" || e.key === " ") && e.target.classList && e.target.classList.contains("nrow")){ e.preventDefault(); e.target.click(); }
    });
    document.addEventListener("click", e => { if(NS.open && !p.contains(e.target) && !b.contains(e.target)) close(); });
    return b;
  }
  function paintBell(){
    const b = mountBell(); if(!b) return;
    b.hidden = (NS.mode === "off" || NS.mode === "unknown");
    const n = g("nbelln");
    const u = NS.unread;
    if(n){ n.hidden = !u; n.textContent = u > 99 ? "99+" : String(u); }
    b.setAttribute("aria-label", u ? "Notifications, " + u + " unread" : "Notifications");
  }

   
  async function loadServer(){
    const [rows, count, reqs] = await Promise.all([ rpc("notif_list", { limit_n: 50 }), rpc("notif_unread", {}),
      rpc("my_friend_requests", {}).catch(() => null) ]);
    NS.items = many(rows).map(r => Object.assign({ src: "server" }, r));
    

    NS.waiting = reqs ? new Set(many(reqs).filter(x => x.direction === "in").flatMap(x => [String(x.id), "u:" + x.other_id])) : null;
    const c = Array.isArray(count) ? count[0] : count;
    NS.unread = (typeof c === "number") ? c : NS.items.filter(r => !r.read_at).length;
  }
  async function loadLocal(){
    const L = lget();
    let reqs = [];
    try{ reqs = many(await rpc("my_friend_requests", {})).filter(r => r.direction === "in"); }catch(e){ reqs = []; }
    NS.waiting = new Set(reqs.flatMap(x => [String(x.id), "u:" + x.other_id]));
    const items = reqs.map(r => ({ src: "local", id: "req:" + r.id, kind: "friend_request", actor_id: r.other_id,
      actor_name: r.display_name, actor_username: r.username, payload: { request_id: r.id },
      created_at: r.created_at, read_at: L.read["req:" + r.id] || null }));
    for(const x of L.badges) items.push(Object.assign({ src: "local", read_at: L.read[x.id] || null }, x));
    items.sort((a, b) => (String(a.created_at) < String(b.created_at) ? 1 : -1));
    NS.items = items;
    NS.unread = items.filter(r => !r.read_at).length;
  }
  async function refresh(){
    if(NS.loading || !meId()) return;
    NS.loading = true;
    try{
      if(NS.mode !== "local"){
        try{ await loadServer(); NS.mode = "server"; }
        catch(e){ if(missing(e)){ NS.mode = "local"; await loadLocal(); } else throw e; }
      } else await loadLocal();
    }catch(e){
      

    }finally{ NS.loading = false; }
    flushQueue();
    paintBell();
    if(NS.open) paintList();
  }

   
  const ICONS = {
    friend_request: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="10" cy="8" r="3.3"/><path d="M3.5 19c0-3.3 2.9-5.2 6.5-5.2"/><path d="M18 13v6M15 16h6"/></svg>',
    friend_accepted: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="10" cy="8" r="3.3"/><path d="M3.5 19c0-3.3 2.9-5.2 6.5-5.2"/><path d="M14.5 16.2l2 2 4-4.2"/></svg>',
    follow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="12" cy="8" r="3.3"/><path d="M5 19.5c0-3.4 3.1-5.5 7-5.5s7 2.1 7 5.5"/></svg>',
    badge: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><circle cx="12" cy="9.5" r="5.5"/><path d="M8.6 14l-1.6 7 5-2.6 5 2.6-1.6-7"/></svg>',
    news: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M4 5h13v14H5a1 1 0 0 1-1-1z"/><path d="M17 9h3v8a2 2 0 0 1-2 2"/><path d="M7 9h7M7 12.5h7"/></svg>',
    message_request: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.5c-4.9 0-8.5 3.4-8.5 7.7 0 2.4 1.1 4.5 3 5.9V20.5l3.2-1.8c.7.2 1.5.3 2.3.3 4.9 0 8.5-3.4 8.5-7.8S16.9 3.5 12 3.5z"/><path d="M8 12.6l2.6-2.7 2.3 1.9 3.1-3"/></svg>'
  };
  function who(r){ return "<b>" + E(r.actor_name || (r.actor_username ? "@" + r.actor_username : "A collector")) + "</b>"; }
  function line(r){
    const p = r.payload || {};
    switch(r.kind){
      case "friend_request":  return who(r) + " sent you a friend request";
      case "friend_accepted": return who(r) + " accepted your friend request";
      case "follow":          return who(r) + " started following you";
      case "badge":           return badgeLine(p);
       
      case "comment":         return p.activity
                                ? who(r) + " commented on your activity" + (p.car ? " about <b>" + E(carTitle(p.car)) + "</b>" : "") + (p.text ? ": " + E(String(p.text).slice(0, 120)) : "")
                                : who(r) + " commented on your page" + (p.text ? ": " + E(String(p.text).slice(0, 120)) : "");
      case "like":            return p.activity
                                ? who(r) + " liked " + (p.car ? "that you added <b>" + E(carTitle(p.car)) + "</b>" : "your activity")
                                : who(r) + " liked " + (p.car ? "<b>" + E(carTitle(p.car)) + "</b> in your showcase" : "your showcase");
      case "showcase_spare":  return who(r) + " has a spare " + (p.car ? "<b>" + E(carTitle(p.car)) + "</b>" : "car") + " from your want list";
      case "news":            return "News: " + E(p.headline || "something new from a maker you collect");
      case "event":           return "Event: " + E(p.name || "a new event near you");
      case "catalogue":       return E(p.text || "There is an update on a car you reported.");
      case "founding":        return "You are a <b>Founding Collector</b>. The free plan now holds " + E(p.free_cap || 25) + " cars, and your full access stays yours for life.";
      case "ranking":         return p.rank ? "You are now <b>number " + E(p.rank) + "</b> in the rankings" : "Your place in the rankings changed";
      case "message_request": return p.msg ? who(r) + " sent you a message" + (p.text ? ": " + E(String(p.text).slice(0, 80)) : "") : who(r) + " sent you a message request";
      default:                return "Something new in the community";
    }
  }
  function icon(r){
    if(ICONS[r.kind]) return ICONS[r.kind];
    if(r.kind === "founding") return ICONS.badge;
    if(r.kind === "catalogue") return ICONS.news;
    if(r.kind === "event" || r.kind === "ranking") return ICONS.news;
    return ICONS.follow;
  }
  function waiting(r){
    if(!NS.waiting) return !r.read_at;
    const id = r.payload && r.payload.request_id;
    return !!((id && NS.waiting.has(String(id))) || (!id && r.actor_id && NS.waiting.has("u:" + r.actor_id)));
  }
  function paintList(){
    const host = g("nlist"); if(!host) return;
    const all = g("nall"); if(all) all.disabled = !NS.unread;
    if(!NS.items.length){
      host.innerHTML = `<p class="nnone">Nothing yet. Friend requests, new followers and badges you earn will show here.</p>`;
      return;
    }
    host.innerHTML = NS.items.map((r, i) => {
      const un = !r.read_at;
      const acts = (r.kind === "friend_request" && waiting(r))
        ? `<div class="nacts"><button type="button" class="nbtn pri" data-nyes="${i}">Accept</button>
           <button type="button" class="nbtn" data-nno="${i}">Decline</button></div>` : "";
      return `<div class="nrow${un ? " un" : ""}" role="button" tabindex="0" data-ni="${i}">
        <span class="nico" aria-hidden="true">${icon(r)}</span>
        <span class="ntx">${line(r)}<i>${E(ago(r.created_at))}${un ? '<span class="vh"> · unread</span>' : ""}</i>${acts}</span>
        <span class="ndot${un ? "" : " off"}" aria-hidden="true"></span></div>`;
    }).join("");
  }
  function openPanel(){
    const p = g("npanel"), b = g("nbell"); if(!p || !b) return;
    NS.open = true; p.hidden = false; b.setAttribute("aria-expanded", "true");
    paintList();
    setTimeout(() => { const f = p.querySelector(".nrow") || g("nx"); if(f) f.focus(); }, 30);
    refresh();
  }
  function close(refocus){
    const p = g("npanel"), b = g("nbell"); if(!p) return;
    NS.open = false; p.hidden = true; if(b){ b.setAttribute("aria-expanded", "false"); if(refocus) b.focus(); }
  }

  async function markRead(ids){
    const now = new Date().toISOString();
    const set = ids ? new Set(ids) : null;
    for(const r of NS.items) if(!r.read_at && (!set || set.has(r.id))) r.read_at = now;
    NS.unread = NS.items.filter(r => !r.read_at).length;
    paintBell(); if(NS.open) paintList();
    if(NS.mode === "server"){
      try{ await rpc("notif_mark_read", { ids: ids || null }); }catch(e){}
    }else{
      const L = lget();
      for(const r of NS.items) if(r.read_at && (!set || set.has(r.id))) L.read[r.id] = L.read[r.id] || now;
      lset(L);
    }
  }

   
  function clickIn(sel){ const b = document.querySelector(sel); if(b){ b.click(); return true; } return false; }
  function goPeople(list){
    if(typeof setView === "function") setView("club");
    setTimeout(() => {
      clickIn('#clubsub button[data-k="friends"]');
      const t0 = Date.now();
      const tick = () => {
        if(clickIn('#peoplesub button[data-p="' + list + '"]')) return;
        if(Date.now() - t0 < 4000) setTimeout(tick, 120);
      };
      setTimeout(tick, 120);
    }, 60);
  }
  function go(r){
    const p = r.payload || {};
    if(typeof closeDrawer === "function") closeDrawer();
    switch(r.kind){
      case "friend_request": return goPeople("requests");
      case "message_request": if(typeof window.m164OpenChat === "function") return void window.m164OpenChat(p.conversation_id || null, r.actor_id || null); if(r.actor_id && typeof window.openCollector === "function") return void window.openCollector(r.actor_id); return;
      case "badge":          if(typeof setView === "function") setView("badge"); return;
      case "news": case "event": if(typeof setView === "function") setView("news"); return;
      case "like": case "comment":
        if(p.activity && typeof window.SOCIAL_OPEN_FEED === "function")
          return void window.SOCIAL_OPEN_FEED("mine", r.kind === "comment" ? p.activity : null);
        if(r.actor_id && typeof window.openCollector === "function") return void window.openCollector(r.actor_id);
        return;
      case "ranking":
        if(typeof setView === "function") setView("club");
        return void setTimeout(() => clickIn('#clubsub button[data-k="rank"]'), 60);
      default:
        if(r.actor_id && typeof window.openCollector === "function") return void window.openCollector(r.actor_id);
        if(p.car && typeof openCarByNumber === "function") return void openCarByNumber(p.car);
    }
  }
  async function answer(r, yes){
    try{
      

      const want = r.payload && r.payload.request_id;
      const reqs = many(await rpc("my_friend_requests", {})).filter(x => x.direction === "in");
      const m = reqs.find(x => want ? String(x.id) === String(want) : x.other_id === r.actor_id);
      const id = m && m.id;
      if(!id){ say("That request is no longer waiting."); await markRead([r.id]); await refresh(); return; }
      await rpc(yes ? "accept_friend_request" : "decline_friend_request", { request_id: id });
      say(yes ? "You are now friends." : "Declined.");
      await markRead([r.id]);
      await refresh();
    }catch(e){ say((e && e.message) || String(e), "bad"); }
  }
  function onPanelClick(e){
    e.stopPropagation();
    const t = e.target;
    if(t.closest("#nx")) return close(true);
    if(t.closest("#nall")) return void markRead(null);
    const y = t.closest("[data-nyes]"), n = t.closest("[data-nno]");
    if(y) return void answer(NS.items[+y.dataset.nyes], true);
    if(n) return void answer(NS.items[+n.dataset.nno], false);
    const row = t.closest("[data-ni]"); if(!row) return;
    const r = NS.items[+row.dataset.ni]; if(!r) return;
    if(!r.read_at) markRead([r.id]);
    close(); go(r);
  }

   
  

  function flushQueue(){
    if(NS.mode === "unknown") return;
    const q = NS.queue.splice(0);
    if(!q.length) return;
    if(NS.mode === "server"){
      Promise.all(q.map(b => rpc("notif_badge", { p_badge: b.id, p_tier: tierHow(b), p_name: b.name || "" }).catch(() => null)))
        .then(() => refresh());
    }else{
      const L = lget();
      for(const b of q){
        const key = "badge:" + b.id + ":" + (b.tier || "");
        if(L.badges.some(x => x.id === key)) continue;
        L.badges.push({ id: key, kind: "badge", actor_id: null, payload: { badge: b.id, tier: tierHow(b), name: b.name || "" },
                        created_at: new Date().toISOString() });
      }
      lset(L);
      loadLocal().then(() => { paintBell(); if(NS.open) paintList(); });
    }
  }
  

  function tierHow(b){ return (b.tier || "") + (b.how ? ":" + b.how : ""); }
  document.addEventListener("m164:badges", e => {
    const list = (e && e.detail && e.detail.badges) || [];
    for(const b of list) if(b && b.id) NS.queue.push(b);
    flushQueue();
    for(const b of list) logActivity("earned_badge", null, { badge: b.id, name: b.name || "", tier: b.tier || "",
      upgraded: b.upgraded === true });
  });

   
  

  let PRIV = null, PRIV_AT = 0;
  async function activityOpen(){
    if(PRIV && Date.now() - PRIV_AT < 300000) return PRIV.activity_visibility && PRIV.activity_visibility !== "private";
    try{
      const rows = await AUTH.restJSON("/user_privacy?select=activity_visibility&user_id=eq." + encodeURIComponent(meId()), { method:"GET" });
      PRIV = (Array.isArray(rows) ? rows[0] : rows) || {}; PRIV_AT = Date.now();
    }catch(e){ PRIV = {}; PRIV_AT = Date.now(); }
    return !!(PRIV.activity_visibility && PRIV.activity_visibility !== "private");
  }
  const AKEY = () => "m164-actlog-" + meId();
  function logged(){ try{ return JSON.parse(localStorage.getItem(AKEY()) || "[]"); }catch(e){ return []; } }
  let ACTQ = [], ACTT = null, BOOT = Date.now();
  function logActivity(kind, car, body){
    if(!meId()) return;
    ACTQ.push({ kind, car, body: body || {} });
    clearTimeout(ACTT);
    ACTT = setTimeout(flushActivity, 2500);
  }
  async function flushActivity(){
    const q = ACTQ.splice(0, 12); ACTQ = [];
    if(!q.length || !(await activityOpen())) return;
    const seen = logged();
    for(const a of q){
      const key = a.kind + ":" + (a.car || (a.body && a.body.badge) || "");
      if(seen.includes(key)) continue;
      try{ await rpc("log_activity", { k: a.kind, car: a.car, body: a.body }); seen.push(key); }
      catch(e){ if(missing(e)) break; }
    }
    try{ localStorage.setItem(AKEY(), JSON.stringify(seen.slice(-600))); }catch(e){}
  }
  window.NOTIFY_FLUSH_ACTIVITY = flushActivity;   
  window.NOTIFY_PRIVACY_CHANGED = () => { PRIV = null; };
  document.addEventListener("m164:owned", e => {
    const n = e && e.detail && e.detail.n;
     
    if(!n || Date.now() - BOOT < 4000) return;
    logActivity("added_car", n, {});
  });

   
  

  const FW = { ok: true, cache: new Map() };
  async function friendsWith(n){
    if(!FW.ok || !n) return [];
    const hit = FW.cache.get(n);
    if(hit && Date.now() - hit.at < 120000) return hit.rows;
    try{
      const rows = many(await rpc("friends_with_car", { car: n }));
      FW.cache.set(n, { at: Date.now(), rows });
      return rows;
    }catch(e){ if(missing(e)) FW.ok = false; return []; }
  }
  async function paintFriendsWith(d){
    if(!d || !d.n || !FW.ok) return;
    const rows = await friendsWith(d.n);
    const body = document.querySelector("#modal .body");
    if(!body || !rows.length) return;
    if(typeof OPEN_AT !== "undefined" && typeof current !== "undefined" && current[OPEN_AT] !== d) return;
    let box = g("nfw");
    if(!box){ box = document.createElement("div"); box.id = "nfw"; box.className = "nfw"; body.appendChild(box); }
    box.innerHTML = `<p class="nfw-h">Friends with this one</p><div class="nfw-l">${rows.slice(0, 12).map(r =>
      `<button type="button" class="nbtn" data-nfw="${E(r.user_id)}">${E(r.display_name || (r.username ? "@" + r.username : "A friend"))}${
        r.qty > 1 ? " · " + Number(r.qty) : ""}</button>`).join("")}</div>`;
    box.onclick = e => {
      const b = e.target.closest("[data-nfw]"); if(!b) return;
      if(typeof closeModal === "function") closeModal();
      else { const x = g("x"); if(x) x.click(); }
      if(typeof window.openCollector === "function") window.openCollector(b.dataset.nfw);
    };
  }
  { const st = document.createElement("style");
    st.textContent = ".nfw{margin:16px 0 0;padding:12px 0 0;border-top:1px solid var(--line)}"
      + ".nfw-h{font-size:12px;letter-spacing:.06em;text-transform:uppercase;color:var(--tx2);margin:0 0 8px;font-weight:700}"
      + ".nfw-l{display:flex;flex-wrap:wrap;gap:6px}";
    document.head.appendChild(st); }
  if(typeof window.openCard === "function"){
    const orig = window.openCard;
    window.openCard = function(i){
      const r = orig.apply(this, arguments);
      try{ const d = (typeof current !== "undefined") ? current[i] : null; if(d) setTimeout(() => paintFriendsWith(d), 50); }catch(e){}
      return r;
    };
  }

   
  

  /* PROFILE PICTURE: PUBLISH TO THE COLLECTORS LIST (draft 11 Dec 2026)
     The picture a person chooses lives in this browser (m164-avatar) and in their private
     account preferences. Neither is readable by other collectors, so Find collectors only
     ever showed initials. This copies a small version onto the person's own public profile
     row (profiles.avatar_url), which is what find_collectors returns.
     setAvatar() calls window.M164_PUBLISH_AVATAR; the old wrapper around window.setAvatar
     never ran, because setAvatar is not a window property. */
  const AVATAR_MAX = 16000;
  const AVATAR_TRIES = [[96, 0.78], [96, 0.6], [80, 0.5], [64, 0.45]];
  function smallAvatar(src, px, q){
    return new Promise(resolve => {
      const im = new Image();
      im.onload = () => {
        try{
          const c = document.createElement("canvas"); c.width = px; c.height = px;
          const x = c.getContext("2d"); const s = Math.min(im.width, im.height);
          x.drawImage(im, (im.width - s) / 2, (im.height - s) / 2, s, s, 0, 0, px, px);
          resolve(c.toDataURL("image/jpeg", q));
        }catch(e){ resolve(""); }
      };
      im.onerror = () => resolve("");
      im.src = src;
    });
  }
  async function fitAvatar(src){
    for(const [px, q] of AVATAR_TRIES){
      const v = await smallAvatar(src, px, q);
      if(v && v.length <= AVATAR_MAX && /^data:image\/jpeg;base64,/i.test(v)) return v;
    }
    return "";
  }
  let AVSEQ = 0;
  /* src "" clears the public picture. Returns "published", "cleared", "toolarge",
     "stale" (a newer change overtook this one) or "failed". */
  async function publishAvatar(src, quiet){
    const id = meId();
    if(!id) return "failed";
    const mine = ++AVSEQ;
    try{
      let v = null;
      if(src){
        v = await fitAvatar(src);
        if(mine !== AVSEQ) return "stale";
        if(!v){
          if(!quiet) say("Your picture is saved here, but it is too detailed to show to other collectors.");
          return "toolarge";
        }
      }
      await AUTH.restJSON("/profiles?id=eq." + encodeURIComponent(id), { method:"PATCH",
        headers:{ "Prefer":"return=minimal" }, body: JSON.stringify({ avatar_url: v }) });
      if(!quiet) say(src ? "Your picture now shows to other collectors." : "Your picture is off your profile.");
      return src ? "published" : "cleared";
    }catch(e){
      /* The picture stays saved in this browser; tell the person only if this change is still the latest one. */
      if(!quiet && mine === AVSEQ) say("Could not share your picture. Please try again.");
      return "failed";
    }
  }
  window.M164_PUBLISH_AVATAR = (src) => publishAvatar(src || "", false);

  /* On sign-in: if this browser holds a picture and the profile has none, publish it once.
     The account preferences may land a moment after sign-in, so look a few times. */
  let AVSYNC_FOR = "", AVSYNC_TRIES = 0, AVSYNC_BUSY = false;
  async function syncAvatarOnSignIn(){
    const id = meId();
    if(!id || id === AVSYNC_FOR || AVSYNC_BUSY) return "idle";
    AVSYNC_BUSY = true;
    try{
      let local = "";
      try{ local = localStorage.getItem("m164-avatar") || ""; }catch(e){}
      if(!local){
        if(++AVSYNC_TRIES >= 8){ AVSYNC_FOR = id; AVSYNC_TRIES = 0; }
        return "no-local";
      }
      let rows;
      try{ rows = await AUTH.restJSON("/profiles?select=avatar_url&id=eq." + encodeURIComponent(id), { method:"GET" }); }
      catch(e){ if(++AVSYNC_TRIES >= 8){ AVSYNC_FOR = id; AVSYNC_TRIES = 0; } return "read-failed"; }
      const row = Array.isArray(rows) ? rows[0] : rows;
      if(!row) return "no-row";
      AVSYNC_FOR = id; AVSYNC_TRIES = 0;
      if(row.avatar_url && String(row.avatar_url).trim()) return "already-set";
      if(meId() !== id || localStorage.getItem("m164-avatar") !== local) return "changed";
      return await publishAvatar(local, true);
    }finally{ AVSYNC_BUSY = false; }
  }
  setInterval(() => { syncAvatarOnSignIn(); }, 4000);
  setTimeout(() => { syncAvatarOnSignIn(); }, 1500);
   
  function start(){
    mountBell();
    refresh();
    clearInterval(NS.timer);
    NS.timer = setInterval(() => { if(document.visibilityState === "visible") refresh(); }, 90000);
  }
  document.addEventListener("visibilitychange", () => { if(document.visibilityState === "visible") refresh(); });
  window.NOTIFY_REFRESH = refresh;
  if(meId()) setTimeout(start, 300);
  else { const t0 = Date.now(); const w = setInterval(() => { if(meId()){ clearInterval(w); start(); } else if(Date.now() - t0 > 30000) clearInterval(w); }, 400); }
})();


/* ---- VERSIONS INSIDE AN ENTRY, EACH ONE TICKABLE (build3, 11 Dec 2026) ----------------
   A Mini GT entry lists its other issues (LHD, RHD, Mijo, Bond packaging, China store
   editions) as lines, and some carry a chase. A collector can now tick each of those on
   its own. A ticked version is stored in user_cars under its own key: the version's full
   code (MGT00159-MJ, MGT01349-BL) or, for a chase, the entry's code plus "#chase", which
   is never shown as a catalogue number. No schema change: the key is just another
   car_number, and the cap counts it as one car.
   The row for a version is made only when it is needed (ticked here, or found in the
   person's collection at sign-in). It is registered with the shipped base rows, so the
   rebuild at sign-in, applyEdits and capRevert all treat it as a catalogue car, and it is
   flagged hid so it stays off the shelf unless it is owned. A code that is already its
   own row in the catalogue (MGT01250-BL, the Peanuts -BL rows) keeps using that row. */
var _VAR_IDX = null;
function _varRoot(n){ const m = /^(MGTS?\d+|KHMG\d+)/.exec(String(n || "")); return m ? m[1] : String(n || "").split("-")[0]; }
function _varLabel(i){
  if(i && i.t) return String(i.t);
  const s = i && i.s ? String(i.s) : "";
  return s === "L" ? "LHD version" : s === "R" ? "RHD version" : s === "MJ" ? "Mijo exclusive (USA)" : "-" + s;
}
function _varChaseLabel(h){
  const c = h && h.chase;
  if(typeof c === "string" && c && !/^chase( variant exists)?$/i.test(c.trim())) return "Chase (" + c.trim() + ")";
  return "Chase";
}
function variantIndex(){
  if(_VAR_IDX) return _VAR_IDX;
  const m = new Map();
  for(const r of baseRows()){
    if(!r || r.vof || !Array.isArray(r.iss)) continue;
    const root = _varRoot(r.n);
    for(const i of r.iss){
      if(!i || !i.s) continue;
      const code = i.k ? String(i.k) : root + "-" + i.s;
      if(code === r.n || m.has(code)) continue;
      m.set(code, { host: r.n, line: i });
    }
  }
  return (_VAR_IDX = m);
}
function variantKeysOf(d){
  if(!d || d.vof || d.user) return [];
  const out = [], seen = new Set([d.n]);
  if(Array.isArray(d.iss)){
    const root = _varRoot(d.n);
    for(const i of d.iss){
      if(!i || !i.s) continue;
      const code = i.k ? String(i.k) : root + "-" + i.s;
      if(seen.has(code)) continue;
      seen.add(code);
      out.push({ key: code, label: _varLabel(i), sfx: "-" + i.s, kind: "iss", s: String(i.s) });
    }
  }
  if(d.chase && /^MGT/.test(d.n)) out.push({ key: d.n + "#chase", label: _varChaseLabel(d), sfx: "", kind: "chase" });
  return out;
}
function variantRowFor(n){
  n = String(n || "");
  if(typeof byNum !== "undefined" && byNum && byNum.has(n)) return byNum.get(n);
  let host = null, label = "", kind = "", line = null;
  if(/#chase$/.test(n)){
    const hn = n.slice(0, -6);
    host = (byNum && byNum.get(hn)) || baseRows().find(r => r.n === hn) || null;
    if(!host || host.vof || host.user || !host.chase || !/^MGT/.test(host.n)) return null;
    kind = "chase"; label = _varChaseLabel(host);
  }else{
    const v = variantIndex().get(n); if(!v) return null;
    host = (byNum && byNum.get(v.host)) || baseRows().find(r => r.n === v.host) || null;
    if(!host) return null;
    kind = "iss"; line = v.line; label = _varLabel(line);
  }
  if(typeof CAT_ALIAS === "object" && CAT_ALIAS && CAT_ALIAS[n]) return null;
  /* index the detail blocks before the first version row joins DATA, so no version row
     is ever mapped onto a shard position */
  if(typeof _indexBlocks === "function") _indexBlocks();
  const T = { n, vof: host.n, vkind: kind, vlab: label, hid: 1,
    t: (host.t || host.n) + " - " + label,
    s: host.s, k: 0, m: host.m, v: 0, e: host.e, sh: [], br: host.br, bs: Array.isArray(host.bs) ? host.bs.slice() : host.bs,
    b: host.b, p: host.p, ph: 0 };
  if(host.yr != null) T.yr = host.yr;
  if(host.mo != null) T.mo = host.mo;
  const col = (line && line.c) || host.col; if(col) T.col = col;
  const hd = line && /^(LHD|RHD)$/i.test(line.h || "") ? String(line.h).toUpperCase() : host.hand; if(hd) T.hand = hd;
  if(kind === "chase") T.vshow = host.n + " chase";
  baseRows().push(T);
  if(BASE_BY) BASE_BY.set(n, T);
  const d = JSON.parse(JSON.stringify(T));
  d.q = 0;
  DATA.push(d);
  if(byNum) byNum.set(n, d);
  if(VERSION_IMG[n]) IMG_DATA[n] = VERSION_IMG[n];
  else if(typeof PHOTO_DIR === "string" && PHOTO_DIR && host.ph) IMG_DATA[n] = PHOTO_DIR + host.n + ".webp";
  const hdet = (DETAIL_BY && DETAIL_BY.get(host.n)) || {};
  const det = { snote: (kind === "chase"
      ? "The chase of " + host.n + ", kept inside that entry. The chase shares the entry's number, so it has no catalogue number of its own; the photograph is the main release's."
      : "A version of " + host.n + " (" + label + "), kept inside that entry. " + (VERSION_IMG[n] ? "The photograph is this version's own, from MINI GT." : "The photograph is the main release's.")) };
  if(hdet.i) det.i = hdet.i;
  _mergeDetail(n, det);
  if(typeof touchedData === "function") touchedData();
  return d;
}
/* A main copy already marked chase or Mijo exclusive is the same car as the matching line
   below, so ticking the line as well would count it twice. Nothing is changed for the
   person: they see a note, and are asked once before the second car is added. */
function variantOverlap(host, v){
  if(!host || !v) return "";
  const re = v.kind === "chase" ? /chase/i : (v.kind === "iss" && v.s === "MJ") ? /mijo/i : null;
  if(!re) return "";
  if(!(host.o === 1 || host.o === 2)) return "";
  return copiesOf(host).some(c => re.test(c.x || "")) ? (v.kind === "chase" ? "chase" : "Mijo exclusive") : "";
}
/*base-version*/
/* The Standard line is the entry itself. A tick on it is the same record as "I have it" under Your
   copies (the entry's own user_cars row), so nothing is stored twice and nobody's totals change.
   Each ticked line, Standard included, lists one price box per copy (copy.pd), also while the
   line is marked On the way. */
function _bvPaidBoxes(r, key){
  const cps = copiesOf(r), rowPd = num(r.pd);
  let usedRow = false;
  return cps.map((c, i) => {
    let val = "";
    if(c && c.pd != null && num(c.pd) != null) val = moneyPaidBox(c);
    else if(!usedRow && rowPd){ val = moneyPaidBox(r); usedRow = true; }
    const lab = cps.length > 1 ? "Copy " + (i + 1) : "Paid";
    return '<label style="display:inline-flex;align-items:center;gap:4px;font-size:12px;color:var(--tx3)">' + lab +
      ' <input class="vpd" type="text" inputmode="decimal" autocomplete="off" data-money placeholder="paid in ' + esc(CUR) + '" value="' + esc(val) + '" data-vk="' + esc(key) + '" data-i="' + i +
      '" aria-label="Price paid in ' + esc(CUR) + (cps.length > 1 ? ", copy " + (i + 1) : "") + '" title="in ' + esc(CUR) + '" style="width:84px"></label>';
  }).join("");
}
function _bvLine(d, v, std){
  const r = std ? d : ((byNum && byNum.get(v.key)) || null);
  const o = r ? r.o : 0, q = r ? qtyOf(r) : 0;
  const st = o === 1 ? "on" : "";
  const ov = std ? "" : variantOverlap(d, v);
  const vimg = std ? (imgSrc(d) || "") : (VERSION_IMG[v.key] || ((r && r.ph) ? (imgSrc(r) || "") : ""));
  const lab = std ? "Standard (" + d.n + ")" : v.label;
  const k = esc(v.key);
  return '<div class="vline" data-vline="' + k + '" style="display:flex;align-items:center;gap:8px;margin:6px 0;flex-wrap:wrap">'
    + '<button type="button" class="vtick ' + st + '" data-vact="tick" data-vk="' + k + '" aria-pressed="' + (o === 1) + '" style="min-width:34px">' + (o === 1 ? "\u2713" : o === 2 ? "\u2026" : "\u25cb") + '</button>'
    + (vimg ? '<img class="vthumb" src="' + esc(vimg) + '" alt="' + esc(lab) + '" loading="lazy" decoding="async" style="width:56px;height:42px;object-fit:contain;border-radius:6px;background:#fff;flex:none">' : "")
    + '<span style="flex:1;min-width:160px">' + ((!std && v.sfx) ? '<span class="mono">' + esc(v.sfx) + '</span> ' : "") + esc(lab) + (o === 2 ? ' <span class="est">on the way</span>' : "")
    + (ov ? '<br><span class="est vdup">Your main copy is already marked as a ' + esc(ov) + '. If it is the same car, leave this line unticked, or it counts as two cars. Nothing has been changed.</span>' : "") + '</span>'
    + (o ? '<span class="vqty"><select class="vstat" data-vk="' + k + '" aria-label="Status of ' + esc(lab) + '" style="height:32px;min-height:32px;width:auto;padding:2px 24px 2px 8px;font-size:13px"><option value="1"' + (o === 1 ? " selected" : "") + '>I have it</option><option value="2"' + (o === 2 ? " selected" : "") + '>On the way</option></select> '
      + '<button type="button" data-vact="minus" data-vk="' + k + '" aria-label="One fewer">\u2212</button> <b class="vq">' + q + '</b> '
      + '<button type="button" data-vact="plus" data-vk="' + k + '" aria-label="One more">+</button> '
      + '<button type="button" data-vact="off" data-vk="' + k + '" aria-label="Not mine">\u00d7</button></span>' : "")
    + (o ? '<div class="vpaid" style="flex-basis:100%;display:flex;flex-wrap:wrap;gap:6px 12px;align-items:center;padding-left:42px">' + _bvPaidBoxes(r, v.key) + '</div>' : "")
    + '</div>';
}
function variantPanel(d){
  if(!d) return "";
  if(d.vof){
    return '<div class="cpanel vpanel" id="vpanel"><h3>Version</h3><p class="sub" style="font-size:12px;color:var(--tx3);line-height:1.5">' + esc(d.vlab || "") + ', a version inside ' + esc(d.vof) + '. Its tick and copies are the ones above.</p></div>';
  }
  const ks = variantKeysOf(d);
  if(!ks.length) return "";
  const lines = (d.k ? "" : _bvLine(d, { key: d.n, label: "Standard (" + d.n + ")", sfx: "", kind: "std" }, true)) + ks.map(v => _bvLine(d, v, false)).join("");
  return '<div class="cpanel vpanel" id="vpanel" data-host="' + esc(d.n) + '"><h3>Versions inside this entry</h3>'
    + '<p class="sub" style="font-size:12px;color:var(--tx3);margin:0 0 6px;line-height:1.5">Tick the ones you have. Each one counts as a car of its own. Standard is the main release itself, the same car as Your copies above. Enter what you paid for each copy, also while it is on the way.</p>' + lines + '</div>';
}
function variantTop(d){
  const p = document.getElementById("cpanel"), v = document.getElementById("vpanel");
  if(!p || !v || !d || d.vof || v.getAttribute("data-host") !== d.n) return;
  p.outerHTML = collectionPanel(d);
  wirePanel(d);
}
function variantPrice(key, i, val){
  const d = byNum && byNum.get(key); if(!d || !d.o) return;
  const cps = copiesOf(d).map(c => Object.assign({}, c));
  if(!(i >= 0 && i < cps.length)) return;
  const ch = {}, rowPd = num(d.pd);
  if(rowPd){
    const j = cps.findIndex(c => !(c.pd != null && num(c.pd) != null));
    if(j > -1) carryPriceFields(cps[j], { pd: d.pd, pa: d.pa, pc: d.pc });
    ch.pd = undefined; ch.pa = undefined; ch.pc = undefined;
  }
  const s = String(val == null ? "" : val).trim();
  if(Number.isNaN(moneyTyped(s))) return;
  setPaidTyped(cps[i], s);
  ch.cp = cps; ch.q = cps.length;
  patch(d.n, ch);
  recount(); render();
  if(typeof paintBrands === "function") paintBrands();
  if(!d.vof) variantTop(d);
}
function variantStatus(key, o){
  const d = byNum && byNum.get(key); if(!d || !d.o || (o !== 1 && o !== 2) || d.o === o) return;
  try{ if(document.activeElement && document.activeElement.blur) document.activeElement.blur(); }catch(e){}
  patch(d.n, { o });
  recount(); render();
  if(typeof paintBrands === "function") paintBrands();
  if(!d.vof) variantTop(d);
  variantRepaint();
}
document.addEventListener("change", e => {
  const t = e.target;
  if(!t || !t.closest || !t.closest("#vpanel")) return;
  if(t.classList.contains("vpd")){ if(!moneyRefused(t)) variantPrice(t.getAttribute("data-vk"), +t.getAttribute("data-i"), t.value); }
  else if(t.classList.contains("vstat")) variantStatus(t.getAttribute("data-vk"), +t.value);
}, true);
function variantRepaint(){
  const p = document.getElementById("vpanel"); if(!p) return;
  const ae = document.activeElement; if(ae && p.contains(ae) && /^(INPUT|SELECT)$/.test(ae.tagName)) return;
  const h = p.getAttribute("data-host"); if(!h) return;
  const d = byNum && byNum.get(h); if(!d) return;
  p.outerHTML = variantPanel(d);
  variantFocus(d, true);
}
function variantAct(key, act){
  const d = variantRowFor(key); if(!d) return;
  const chase = d.vkind === "chase" || /#chase$/.test(key);
  const one = () => ({ c: "", x: chase ? "chase" : "" });
  if(act === "tick" && d.o !== 1 && d.o !== 2){
    const hostRow = byNum && byNum.get(d.vof);
    const vk = variantKeysOf(hostRow).find(x => x.key === key);
    const ov = variantOverlap(hostRow, vk);
    if(ov && !window.confirm("Your main copy is already marked as a " + ov + ".\n\nIf it is the same car, adding this line counts it as a second car. Nothing in your records is changed either way.\n\nAdd this line as another car?")) return;
  }
  if(((act === "tick" && d.o === 1) || act === "off") && paidOf(d) > 0 && !window.confirm("This removes the copies and the price you entered for this one. Remove it?")) return;
  if(act === "tick"){
    if(d.o === 1) patch(d.n, { o: 0, q: 0, cp: [] });
    else if(d.o === 2) patch(d.n, { o: 1 });
    else patch(d.n, { o: 1, q: 1, cp: [one()] });
  }else if(act === "off"){
    patch(d.n, { o: 0, q: 0, cp: [] });
  }else if(act === "plus" || act === "minus"){
    if(!d.o) return;
    const cps = copiesOf(d).slice();
    if(act === "plus"){ if(cps.length >= 999) return; cps.push(one()); }
    else { if(cps.length <= 1) return; cps.pop(); }
    patch(d.n, { cp: cps, q: cps.length });
  }
  recount(); render();
  if(typeof paintBrands === "function") paintBrands();
  if(!d.vof) variantTop(d);
  variantRepaint();
  setTimeout(variantRepaint, 1200); setTimeout(variantRepaint, 3500);
}
document.addEventListener("click", e => {
  const b = e.target && e.target.closest ? e.target.closest("#vpanel [data-vact]") : null;
  if(!b) return;
  e.preventDefault(); e.stopPropagation();
  variantAct(b.getAttribute("data-vk"), b.getAttribute("data-vact"));
}, true);


/* ---- VERSIONS FOLD INTO THEIR ENTRY (11 Dec 2026) ------------------------------------
   An entry lists its versions in iss. Where a listed version is also a row of its own in the
   catalogue (MGT01349-BL, MGT01359-BL, MGT00024-MJ, MGT00103-MJ), that row is marked as a
   version of the entry (vof). It stays in the data, is found by search and counts when it is
   owned, but it is no longer a card of its own in the directory: the entry's card carries it.
   Nothing is deleted and nothing is hidden by scale. */
function _foldRows(rows){
  const by = new Map();
  for(const r of rows) if(r && r.n) by.set(r.n, r);
  for(const r of rows){
    if(!r || r.vof || !Array.isArray(r.iss)) continue;
    const root = _varRoot(r.n);
    for(const i of r.iss){
      if(!i || !i.s) continue;
      const code = i.k ? String(i.k) : root + "-" + i.s;
      if(code === r.n) continue;
      const v = by.get(code);
      if(!v || v === r || v.vof || v.user) continue;
      v.vof = r.n; v.vkind = "iss"; v.vlab = _varLabel(i);
    }
  }
  return rows;
}
var _VER_NORM = null;
function _verNorm(s){ return String(s || "").toLowerCase().replace(/[^a-z0-9]/g, ""); }
function _verHostMatch(P, d){
  if(!P || !P.qa || P.qa.length < 5 || !d || d.vof || !Array.isArray(d.iss) || !d.iss.length) return false;
  if(_VER_NORM === null){
    _VER_NORM = new Map();
    for(const [code, v] of variantIndex()){ const k = _verNorm(code); if(!_VER_NORM.has(k)) _VER_NORM.set(k, v.host); }
  }
  return _VER_NORM.get(P.qa) === d.n;
}
function _verSearchKey(d){
  if(!q || !d || d.vof || !Array.isArray(d.iss) || !d.iss.length) return null;
  const P = queryPlan(); if(!P || !P.qa || P.qa.length < 5) return null;
  return variantKeysOf(d).find(v => _verNorm(v.key) === P.qa) || null;
}
function _verStates(d){
  if(!d || d.vof || !Array.isArray(d.iss) || !d.iss.length) return null;
  let own = 0, ord = 0;
  for(const v of variantKeysOf(d)){
    const r = byNum && byNum.get(v.key); if(!r) continue;
    if(r.o === 1) own += (qtyOf(r) || 1); else if(r.o === 2) ord += (qtyOf(r) || 1);
  }
  return (own || ord) ? { own, ord } : null;
}
function versionCardPills(d){
  const out = [], st = _verStates(d);
  if(st && st.own) out.push(`<span class="pill p-own" title="versions of this entry that are in your collection">${st.own} version${st.own > 1 ? "s" : ""} owned</span>`);
  if(st && st.ord) out.push(`<span class="pill p-ord" title="versions of this entry that are on the way">${st.ord} version${st.ord > 1 ? "s" : ""} on the way</span>`);
  const k = _verSearchKey(d);
  if(k) out.push(`<span class="pill p-tax" style="outline:2px solid #f5b400" title="the version you searched for, inside this entry">version ${esc(k.key)}</span>`);
  return out;
}
function variantFocus(d, quiet){
  const k = _verSearchKey(d); if(!k) return;
  const el = document.querySelector('#vpanel .vline[data-vline="' + String(k.key).replace(/"/g, '') + '"]'); if(!el) return;
  el.classList.add("vfocus");
  el.style.background = "rgba(245,180,0,.14)"; el.style.outline = "1px solid rgba(245,180,0,.7)"; el.style.borderRadius = "8px"; el.style.padding = "4px 6px";
  if(!quiet){ try{ el.scrollIntoView({ block: "nearest" }); }catch(e){} }
}


/* EMAIL YOUR INVOICE (11 Dec 2026). Each member gets a private forwarding address. An order email
   or PDF invoice sent to it is read on the server (invoice-inbound) and waits here, on a check-and-
   confirm screen, until the member says yes. Nothing reaches the collection without that yes, and
   the cars go in through patch(), the same write path as every other change, so the free-plan
   limit and the server's cap trigger apply exactly as they do anywhere else. */
(function(){
  if(typeof AUTH !== "object" || !AUTH || !AUTH.restJSON) return;
  const INV_DOMAIN = "in.mymini164.com";
  const $i = id => document.getElementById(id);
  const api = (p, o) => AUTH.restJSON(p, o);
  const fmtD = s => { try{ return new Date(s + "T12:00:00Z").toLocaleDateString("en-GB", { day:"numeric", month:"short", year:"numeric" }); }catch(e){ return s || ""; } };
  const sym = c => ({ GBP:"£", EUR:"€", USD:"$", JPY:"¥", AUD:"A$", CAD:"C$", HKD:"HK$" })[c || "GBP"] || ((c || "") + " ");
  const amt = (v, c) => v == null ? "price not found" : sym(c) + Number(v).toFixed(c === "JPY" ? 0 : 2);
  const toGBP = (v, c) => { if(v == null) return undefined; if(!c || c === "GBP") return +(+v).toFixed(2);
    const r = (typeof RATES === "object" && RATES.rates && RATES.rates[c]) || null; return r ? +(v / r).toFixed(2) : +(+v).toFixed(2); };
  const LANG_RE = /\b(german|swedish|hungarian|chinese|japanese|french|italian|spanish|english|korean|thai|dutch|polish|czech|danish|finnish|norwegian|portuguese|arabic|turkish|greek|russian)\b[^\]]*\b(?:blister|packaging|card|box)/i;
  const carFor = n => carForNumber(n) || (byNum.has(n) ? null : variantRowFor(n));   // the last: a version not opened yet
  const rowFor = n => (typeof byNum !== "undefined" && byNum.get(n)) || (typeof variantRowFor === "function" ? variantRowFor(n) : null);

  /* ---------- fuzzy name match against the catalogue the page already holds ---------- */
  const STOP = new Set("the and with for of in on a an by new diecast die cast model car cars scale 1 64 1:64 164 limited edition exclusive collection collectors item pack premium blister boxed mint sealed free postage uk".split(" "));
  const toks = s => String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/1:64/g, " ").split(/[^a-z0-9]+/).filter(t => t && !STOP.has(t) && (t.length > 1 || /\d/.test(t)));
  let IDX = null;
  function index(){
    if(IDX) return IDX;
    IDX = []; const own = [];       // a hidden row this member holds goes first: on equal names it is the one meant
    for(const d of (typeof DATA !== "undefined" ? DATA : [])){
      if(!d || !d.n || d.user || (d.hid && !d.vof && heldBack(d))) continue;
      const brand = toks((d.bs && d.bs.join(" ")) || d.br || "");
      (d.hid && !d.vof ? own : IDX).push({ n: d.n, t: new Set(toks((d.t || "") + " " + (d.m || ""))), b: new Set(brand) });
    }
    if(own.length) IDX = own.concat(IDX);
    return IDX;
  }
  function fuzzy(name, limit){
    const q = toks(name); if(!q.length) return [];
    const qs = new Set(q), out = [];
    for(const r of index()){
      let hit = 0; for(const t of r.t) if(qs.has(t)) hit++;
      if(!hit) continue;
      let bh = 0; for(const t of r.b) if(qs.has(t)) bh++;
      const nonBrand = [...qs].filter(t => !r.b.has(t)).length || 1;
      const s = (2 * hit) / (nonBrand + r.t.size) + (bh ? 0.12 : 0);
      out.push({ n: r.n, s, h: hit });
    }
    out.sort((a, b) => b.s - a.s);
    return out.slice(0, limit || 1).map(x => ({ n: x.n, conf: Math.min(0.9, +x.s.toFixed(3)), hits: x.h }));
  }
  window.M164_INVOICE_FUZZY = fuzzy;

  /* ---------- the Account panel: the address ---------- */
  async function paintAddress(){
    const sheet = $i("acctsheet"); if(!sheet || !AUTH.me) return;
    let box = $i("acctinvoice");
    if(!box){
      box = document.createElement("div"); box.id = "acctinvoice";
      box.innerHTML = `<p class="fl">Email your invoices</p>
        <p class="hint" style="margin:0 0 8px">Forward an order confirmation, or an invoice PDF, to your own address below. We read the shop, the date, the cars and the price, and you check it before anything is added.</p>
        <div class="acctrow"><span class="v" id="a-invaddr" style="word-break:break-all;font-family:var(--mono,monospace)">…</span></div>
        <button type="button" class="gobtn" id="a-invcopy" style="width:100%;min-height:42px;margin-top:6px">Copy address</button>
        <button type="button" class="iconbtn" id="a-invreview" style="width:100%;min-height:42px;margin-top:8px" hidden></button>
        <button type="button" class="iconbtn" id="a-invrotate" style="width:100%;min-height:36px;margin-top:8px">Make a new address</button>
        <p class="hint" style="margin:6px 0 0">Keep it to yourself: anyone with it can send you orders to check. A new address stops the old one working.</p>
        <div class="gatemsg" id="invmsg" role="status" aria-live="polite"></div>`;
      const before = $i("acctreferral") || $i("acctadminlink");
      if(before && before.parentNode) before.parentNode.insertBefore(box, before); else sheet.querySelector(".sheetbody").appendChild(box);
      $i("a-invcopy").onclick = async () => {
        const a = $i("a-invaddr").textContent;
        try{ await navigator.clipboard.writeText(a); say("Copied.", "good"); }
        catch(e){ const r = document.createRange(); r.selectNodeContents($i("a-invaddr")); const s = getSelection(); s.removeAllRanges(); s.addRange(r); say("Selected. Copy it with your keyboard.", "good"); }
      };
      $i("a-invrotate").onclick = async () => {
        if(!confirm("Make a new address? The old one will stop working straight away.")) return;
        try{ const t = await api("/rpc/rotate_my_invoice_address", { method:"POST", body:"{}" }); $i("a-invaddr").textContent = "add-" + t + "@" + INV_DOMAIN; say("New address ready.", "good"); }
        catch(e){ say("Could not make a new address. Please try again."); }
      };
      $i("a-invreview").onclick = () => openImports();
    }
    try{ const t = await api("/rpc/my_invoice_address", { method:"POST", body:"{}" }); $i("a-invaddr").textContent = "add-" + t + "@" + INV_DOMAIN; }
    catch(e){ box.hidden = true; return; }
    box.hidden = false;
    const n = await pendingCount();
    const rb = $i("a-invreview"); rb.hidden = !n;
    rb.textContent = n === 1 ? "Check 1 emailed order" : "Check " + n + " emailed orders";
  }
  function say(t, k){ const m = $i("invmsg"); if(m){ m.textContent = t || ""; m.className = "gatemsg" + (t ? " on " + (k || "bad") : ""); } }
  async function pendingCount(){
    try{ const r = await api("/invoice_imports?select=id&status=eq.pending&user_id=eq." + encodeURIComponent(AUTH.me.id)); return (r || []).length; }catch(e){ return 0; }
  }

  /* ---------- the confirm screen ---------- */
  let IMPORTS = [];
  async function load(){
    const uid = encodeURIComponent(AUTH.me.id);
    const imps = await api("/invoice_imports?select=id,kind,shop,order_number,order_date,currency,total,subject,created_at,related_import_id,parse_notes&status=eq.pending&user_id=eq." + uid + "&order=created_at.desc&limit=20");
    if(!imps || !imps.length) return [];
    const ids = imps.map(i => i.id).join(",");
    const lines = await api("/invoice_import_lines?select=id,import_id,line_no,raw_name,raw_code,qty,unit_price,matched_car_number,confidence,match_method,include&user_id=eq." + uid + "&import_id=in.(" + ids + ")&order=line_no");
    for(const im of imps){
      im.lines = (lines || []).filter(l => l.import_id === im.id);
      for(const l of im.lines){
        if(l.matched_car_number){
          const was = l.matched_car_number, chosen = l.match_method === "user" || l.match_method === "order";
          let d = carFor(was);
          if(d && !chosen && onlyAYear(was, d, l.raw_name)) d = null;
          if(!d){ l.matched_car_number = null; l.confidence = null; l.match_method = null; }
          else if(d.n !== was){ l.matched_car_number = d.n; l._dirty = true; }
        }
        if(!l.matched_car_number){
          const f = fuzzy(l.raw_name, 1)[0];
          if(f && f.conf >= 0.5 && f.hits >= 2){ l.matched_car_number = f.n; l.confidence = f.conf; l.match_method = "name"; l._dirty = true; }
        }
        // A language blister or packaging version ("German Blister", "Hungarian Packaging"): use that
        // version's own entry when the catalogue has it; otherwise the main car, with the note kept.
        const lang = (l.raw_name.match(LANG_RE) || [])[1];
        if(lang && l.matched_car_number && l.match_method !== "user"){
          const host = rowFor(l.matched_car_number);
          const vs = (host && typeof variantKeysOf === "function") ? variantKeysOf(host) : [];
          const v = vs.find(x => new RegExp("\\b" + lang + "\\b", "i").test(x.label || ""));
          if(v && rowFor(v.key)){ l.matched_car_number = v.key; l._dirty = true; l._ver = ""; }
          else l._ver = lang.replace(/^\w/, c => c.toUpperCase()) + " version is not in the catalogue yet, so the main car is used and the version is kept in your note";
        }
        const pk = (l.raw_name.match(/\[([^\]]+)\]\s*$/) || [])[1]; l._pack = pk || "";
        l._on = l.include !== false && !!l.matched_car_number;
      }
    }
    return imps;
  }
  function ensureSheet(){
    let box = $i("invmask");
    if(box) return box;
    box = document.createElement("div"); box.className = "sheetmask"; box.id = "invmask"; box.hidden = true;
    box.innerHTML = `<div class="sheet" id="invsheet" role="dialog" aria-modal="true" aria-labelledby="invttl" tabindex="-1" style="max-width:720px">
      <div class="sheethead"><b id="invttl">Emailed orders to check</b><button class="iconbtn" id="invx">Close</button></div>
      <div class="sheetbody" id="invbody"></div></div>
      <style>
        #invbody .invord{border:1px solid var(--line2);border-radius:10px;padding:10px;margin:0 0 14px}
        #invbody .invline{display:grid;grid-template-columns:24px 56px 1fr auto;gap:8px;align-items:center;padding:8px 0;border-top:1px solid var(--line2)}
        #invbody .invline img,#invbody .invline .noimg{width:56px;height:42px;object-fit:contain;background:var(--bg);border-radius:6px}
        #invbody .invraw{font-size:12px;opacity:.7}
        #invbody .invconf{font-size:11px;opacity:.7}
        #invbody .invpick{grid-column:2 / -1}
        #invbody .invpick input{width:100%;min-height:36px}
        #invbody .invres button{display:block;width:100%;text-align:left;margin-top:4px}
        #invbody .invbtns{display:flex;gap:8px;margin-top:10px;flex-wrap:wrap}
        #invbody .invbtns button{flex:1;min-height:42px}
        @media(max-width:520px){ #invbody .invline{grid-template-columns:24px 44px 1fr} #invbody .invline .invp{grid-column:3} }
      </style>`;
    document.body.appendChild(box);
    const close = () => { box.hidden = true; if(typeof dialogClose === "function") dialogClose($i("invsheet")); };
    box.querySelector("#invx").onclick = close;
    box.addEventListener("click", ev => { if(ev.target === box) close(); });
    box._close = close;
    return box;
  }
  function lineHTML(im, l){
    const d = l.matched_car_number ? rowFor(l.matched_car_number) : null;
    const src = d && typeof imgSrc === "function" ? imgSrc(d) : "";
    const conf = l.match_method === "user" ? "you picked this" : l.match_method === "order" ? "from your order"
      : l.match_method === "name" ? "matched by name, " + Math.round((l.confidence || 0) * 100) + "% sure, please check"
      : l.matched_car_number ? "matched by code " + esc(l.raw_code || l.matched_car_number) : "";
    return `<div class="invline" data-l="${l.id}">
      <input type="checkbox" class="invon" ${l._on ? "checked" : ""} ${d ? "" : "disabled"} aria-label="Include this line">
      ${src ? `<img src="${esc(src)}" alt="" loading="lazy">` : `<span class="noimg"></span>`}
      <div>${d ? `<b>${esc(d.t || d.n)}</b> <span class="invconf">${esc(d.n)}</span>` : `<b>No match yet</b>`}
        <div class="invraw">On the ${im.kind === "shipping" ? "email" : "invoice"}: ${esc(l.raw_name)}</div>
        <div class="invconf">${conf}</div>${l._ver ? `<div class="invconf">${esc(l._ver)}</div>` : ""}</div>
      <div class="invp">${l.qty > 1 ? l.qty + " × " : ""}${esc(amt(l.unit_price, im.currency))}</div>
      <div class="invpick"><button type="button" class="iconbtn invchg" style="min-height:32px">${d ? "Change car" : "Pick the car"}</button>
        <div class="invsearch" hidden><input type="search" placeholder="Search by code or name" aria-label="Search the catalogue"><div class="invres"></div></div></div>
    </div>`;
  }
  function paint(){
    const body = $i("invbody");
    if(!IMPORTS.length){ body.innerHTML = `<p class="hint">Nothing waiting. Forward an order email to the address on your Account page and it will show up here.</p>`; return; }
    body.innerHTML = IMPORTS.map(im => {
      const unmatched = im.lines.filter(l => !l.matched_car_number).length;
      const ship = im.kind === "shipping";
      return `<div class="invord" data-i="${im.id}">
        <div><b>${esc(im.shop || "Unknown shop")}</b>${im.order_number ? " order #" + esc(im.order_number) : ""}</div>
        <div class="hint" style="margin:2px 0 6px">${im.order_date ? "Placed " + esc(fmtD(im.order_date)) : "Date not found"}${im.total != null ? ", " + esc(amt(im.total, im.currency)) + " in all" : ""}${im.currency && im.currency !== "GBP" ? ". Prices are saved in GBP at the site's rate." : ""}</div>
        <p class="hint" style="margin:0 0 4px">${ship ? "This order has shipped or arrived. Confirm to move these cars from On the way to I have it." : "Ticked cars are added as On the way, with the price you paid and the shop."}${unmatched ? " " + unmatched + " line" + (unmatched === 1 ? "" : "s") + " could not be matched: pick the car, or leave it out." : ""}</p>
        ${im.lines.map(l => lineHTML(im, l)).join("") || `<p class="hint">No cars found in this email.</p>`}
        <div class="invbtns"><button type="button" class="gobtn invok">${ship ? "Move to I have it" : "Add to my garage"}</button>
          <button type="button" class="iconbtn invno">Not now, discard</button></div>
        <div class="gatemsg invmsg" role="status" aria-live="polite"></div></div>`;
    }).join("");
  }
  function findLine(el){
    const o = el.closest(".invord"), r = el.closest(".invline");
    const im = IMPORTS.find(x => x.id === (o && o.dataset.i));
    return { im, l: im && r ? im.lines.find(x => x.id === r.dataset.l) : null, o };
  }
  function wire(){
    const body = $i("invbody");
    body.onchange = e => { if(e.target.classList.contains("invon")){ const { l } = findLine(e.target); if(l) l._on = e.target.checked; } };
    body.oninput = e => {
      if(!e.target.closest(".invsearch")) return;
      const q = e.target.value.trim(), res = e.target.parentNode.querySelector(".invres");
      if(q.length < 2){ res.innerHTML = ""; return; }
      const exact = carFor(q.toUpperCase()) || carFor(q);
      const hits = (exact ? [{ n: exact.n }] : []).concat(fuzzy(q, 8).filter(h => !exact || h.n !== exact.n)).slice(0, 8);
      res.innerHTML = hits.map(h => { const d = rowFor(h.n); return d ? `<button type="button" class="iconbtn invhit" data-n="${esc(d.n)}">${esc(d.n)}, ${esc(d.t || "")}</button>` : ""; }).join("") || `<p class="hint">Nothing found.</p>`;
    };
    body.onclick = async e => {
      const t = e.target;
      if(t.classList.contains("invchg")){ const s = t.parentNode.querySelector(".invsearch"); s.hidden = !s.hidden; if(!s.hidden) s.querySelector("input").focus(); return; }
      if(t.classList.contains("invhit")){ const { l } = findLine(t); if(!l) return; l.matched_car_number = t.dataset.n; l.confidence = 1; l.match_method = "user"; l._on = true; l._dirty = true; paint(); return; }
      if(t.classList.contains("invno")){ const { im, o } = findLine(t); if(!im) return; await decide(im, "dismissed", o); return; }
      if(t.classList.contains("invok")){ const { im, o } = findLine(t); if(!im) return; t.disabled = true; try{ await confirmImport(im, o); } finally{ t.disabled = false; } }
    };
  }
  async function saveMatches(im){
    for(const l of im.lines){
      const want = l._on;
      if(!l._dirty && want === (l.include !== false)) continue;
      try{ await api("/invoice_import_lines?id=eq." + l.id, { method:"PATCH", headers:{ Prefer:"return=minimal" },
        body: JSON.stringify({ matched_car_number: l.matched_car_number, confidence: l.confidence, match_method: l.match_method, include: want }) }); }catch(e){}
    }
  }
  async function decide(im, status, o){
    try{
      await saveMatches(im);
      await api("/invoice_imports?id=eq." + im.id, { method:"PATCH", headers:{ Prefer:"return=minimal" }, body: JSON.stringify({ status, decided_at: new Date().toISOString() }) });
      IMPORTS = IMPORTS.filter(x => x.id !== im.id); paint(); refreshButton();
      if(status === "dismissed") toast("Discarded. Nothing was added.", "good");
    }catch(e){ const m = o && o.querySelector(".invmsg"); if(m){ m.textContent = "Could not save that. Please try again."; m.className = "gatemsg invmsg on bad"; } }
  }
  async function confirmImport(im, o){
    const picked = im.lines.filter(l => l._on && l.matched_car_number && rowFor(l.matched_car_number));
    if(!picked.length){ const m = o.querySelector(".invmsg"); m.textContent = "Tick at least one car, or discard this email."; m.className = "gatemsg invmsg on bad"; return; }
    const shop = (im.shop || "").slice(0, 80) || undefined;
    const tag = "Emailed order" + (im.order_number ? " #" + im.order_number : "") + (im.order_date ? ", " + fmtD(im.order_date) : "");
    const touched = [];
    for(const l of picked){
      const n = rowFor(l.matched_car_number).n;
      let d = byNum.get(n);
      if(!d && typeof ensureRow === "function"){ try{ ensureRow(n, {}); }catch(e){} d = byNum.get(n); }
      if(!d) continue;
      if(im.kind === "shipping"){
        if(d.o === 2){ patch(n, { o: 1, q: Math.max(1, qtyOf(d) || 1), cp: copiesOf(d).length ? copiesOf(d) : [{ c:"", x:"" }] }); touched.push([n, l, 1]); }
        continue;
      }
      const pd = toGBP(l.unit_price, im.currency);
      const add = Array.from({ length: Math.max(1, l.qty || 1) }, () => { const c = { c:"", x:"" }; if(pd != null){ c.pd = pd; if(l.unit_price != null){ c.pa = +l.unit_price; c.pc = im.currency || "GBP"; } } if(im.order_date) c.pdt = im.order_date; return c; });
      const was = d.o === 1 ? 1 : (d.o === 2 ? 2 : 0);
      const cps = (was ? copiesOf(d) : []).concat(add);
      const due = ((im.parse_notes && im.parse_notes.notes) || []).find(x => /^balance due /.test(x));
      const tg = tag + (l._pack ? ", " + l._pack : "") + (due ? ", balance due " + fmtD(due.slice(12)) : "");
      const note = d.note ? (String(d.note).indexOf(tg) > -1 ? d.note : d.note + " · " + tg) : tg;
      patch(n, { o: was === 1 ? 1 : 2, cp: cps, q: cps.length, src: shop || d.src, note, w: 0 });
      touched.push([n, l, was === 1 ? 1 : 2, cps.length]);
    }
    recount(); render(); if(typeof paintBrands === "function") paintBrands();
    await Promise.all(touched.map(([n]) => (typeof writeQ !== "undefined" && writeQ.get(n)) || Promise.resolve()));
    // Anything the free-plan limit refused has been put back by capHandle; only what stuck is marked added.
    const stuck = touched.filter(([n, , o, k]) => { const d = byNum.get(n); return d && d.o === o && (k == null || qtyOf(d) >= k); });
    for(const l of im.lines){ l._dirty = true; l._on = !!stuck.find(s => s[1] === l); }
    for(const [, l] of stuck){ try{ await api("/invoice_import_lines?id=eq." + l.id, { method:"PATCH", headers:{ Prefer:"return=minimal" }, body: JSON.stringify({ added: true }) }); }catch(e){} }
    if(stuck.length) await decide(im, "confirmed", o);
    const left = touched.length - stuck.length;
    if(stuck.length) toast((im.kind === "shipping" ? "Moved to I have it: " : "Added as On the way: ") + stuck.length + (stuck.length === 1 ? " car" : " cars") + (left ? ". " + left + " not added, see the free plan note." : ""), left ? "bad" : "good", 4000);
  }
  async function refreshButton(){ if($i("acctinvoice") && AUTH.me) paintAddress().catch(()=>{}); }
  async function openImports(){
    if(!AUTH.me) return;
    const box = ensureSheet(); box.hidden = false;
    $i("invbody").innerHTML = `<p class="hint">Loading…</p>`;
    if(typeof dialogOpen === "function") dialogOpen($i("invsheet"), box._close);
    try{ IMPORTS = await load(); }catch(e){ IMPORTS = []; $i("invbody").innerHTML = `<p class="hint">Could not load your emailed orders. Please try again.</p>`; return; }
    paint(); wire();
  }
  window.M164_INVOICES = { open: openImports, paintAddress };

  /* Paint the address whenever the Account panel opens, and say once per visit if anything is waiting. */
  function hook(){
    const m = $i("acctmask"); if(!m || m._invHooked) return; m._invHooked = true;
    new MutationObserver(() => { if(!m.hidden) paintAddress().catch(()=>{}); }).observe(m, { attributes:true, attributeFilter:["hidden"] });
    if(!m.hidden) paintAddress().catch(()=>{});
  }
  let told = false;
  async function nudge(){
    if(told || !AUTH.me) return; told = true;
    const n = await pendingCount();
    if(n) toast(n === 1 ? "1 emailed order is waiting for you to check. Open Your account to see it." : n + " emailed orders are waiting for you to check. Open Your account to see them.", "good", 6000);
  }
  hook(); setTimeout(() => { hook(); nudge().catch(()=>{}); }, 2500);
})();

/*wtb-overlay*/
var PRICES_URL="p/prices.json";
var PRICES_READY=false, LAST_PRICES=null;
function _pricesReady(){ if(PRICES_READY) return; PRICES_READY=true; try{ recount(); }catch(e){} }
/* Called after the list of cars is rebuilt from the shipped catalogue (sign-in, restore), so today's shop prices are not lost. */
function reapplyPrices(){ try{ if(LAST_PRICES) applyPrices(LAST_PRICES); }catch(e){} }
(function(){
  if(document.getElementById("wtbcss")) return;
  const s=document.createElement("style"); s.id="wtbcss";
  s.textContent=
".shops .shop{display:grid;grid-template-columns:minmax(0,1fr) 6.25rem 3.75rem;align-items:center;column-gap:12px}"+
".shops .shop .nm{min-width:0;overflow-wrap:anywhere}"+
".shops .shop .pr{text-align:right;font-variant-numeric:tabular-nums;white-space:nowrap}"+
".shops .shop .pr .est{display:block;font-weight:400;font-size:10.5px}"+
".shops .shop .go{text-align:right;white-space:nowrap}"+
".shops .shop .chk{display:block;font-size:10.5px;font-weight:400;color:var(--tx3);margin-top:2px}"+
".shops .shop .chk.old{color:#d9a441}"+
".shops .shop.off .nm{color:var(--tx2)}"+
".shops .shop.off .pr{color:var(--tx3);font-weight:400;font-family:inherit;font-size:12px}"+
"@media (max-width:420px){.shops .shop{grid-template-columns:minmax(0,1fr) 5.25rem 3.4rem;column-gap:8px;padding:10px}}";
  document.head.appendChild(s);
})();
function shopDay(iso){
  const t=Date.parse(iso+"T12:00:00Z"); if(!isFinite(t)) return "";
  const yr=new Date(t).getUTCFullYear()!==new Date().getFullYear();
  return new Date(t).toLocaleDateString("en-GB",{day:"numeric",month:"short",year:yr?"numeric":undefined,timeZone:"UTC"});
}
function shopChecked(ck,fl){
  if(fl==="skip") return '<span class="chk old">'+(ck?"last checked "+shopDay(ck):"not re-checked lately")+", price may be out of date</span>";
  if(!ck) return "";
  const age=(Date.now()-Date.parse(ck+"T12:00:00Z"))/864e5;
  return '<span class="chk'+(age>14?" old":"")+'">checked '+shopDay(ck)+"</span>";
}
function fxApprox(d,low){ return (d.sh||[]).some(z=>z[1]===low&&z[5]) ? "\u2248 " : ""; }
function applyPrices(j){
  if(!j||!j.shops) return 0;
  let n=0;
  for(const shop of Object.keys(j.shops)){
    const s=j.shops[shop]||{};
    SHOP_CK[shop]=s.checked||null; SHOP_CK_LOADED=true;
    const usable=s.ok||(s.fx&&s.stale&&s.in);
    if(!usable){
      /* A shop that cannot be read and was last read over 30 days ago is no longer shown as in stock: its rows move to the not-in-stock list with their own wording, so they stop counting as buyable or cheapest. */
      const _asof=s.asof||s.checked||null;
      const _old=!_asof||(Date.now()-Date.parse(_asof+"T12:00:00Z"))/864e5>30;
      if(_old){
        for(const d of DATA){
          if(!d.sh||!d.sh.length||!d.sh.some(r=>r[0]===shop)) continue;
          const r0=d.sh.find(r=>r[0]===shop);
          d.sh=d.sh.filter(r=>r[0]!==shop);
          d.shx=(d.shx||[]).filter(r=>r[0]!==shop).concat([[shop,r0[2],_asof,"old"]]); n++;
        }
        continue;
      }
      for(const d of DATA){
        if(!d.sh||!d.sh.length) continue;
        if(d.sh.some(r=>r[0]===shop)){ d.sh=d.sh.map(r=>r[0]===shop?[r[0],r[1],r[2],s.asof||s.checked||null,"skip"]:r); n++; }
      }
      continue;
    }
    const ck=s.checked||null;
    const fl=(!s.ok&&s.stale)?"stale":undefined;
    for(const c of Object.keys(s.in||{})){
      const d=byNum.get(c); if(!d) continue;
      const v=s.in[c]; if(!(v[0]>0)) continue;
      const row=[shop,v[0],v[1],ck];
      if(fl) row[4]=fl;
      if(s.fx&&s.rate&&v.length>2){ row[4]=fl; row[5]={orig:v[2],cur:s.currency,rate:s.rate,date:s.rate_date}; }
      d.sh=(d.sh||[]).filter(r=>r[0]!==shop).concat([row]);
      d.shx=(d.shx||[]).filter(r=>r[0]!==shop); n++;
    }
    for(const c of Object.keys(s.out||{})){
      const d=byNum.get(c); if(!d) continue;
      d.sh=(d.sh||[]).filter(r=>r[0]!==shop);
      d.shx=(d.shx||[]).filter(r=>r[0]!==shop).concat([[shop,s.out[c],ck]]); n++;
    }
  }
  return n;
}
function _shSig(d){ const r=d.sh||[]; return r.length?r.length+":"+Math.min.apply(null,r.map(x=>x[1])):""; }
function loadPrices(){
  fetch(PRICES_URL,{cache:"no-cache"}).then(r=>r.ok?r.json():null).then(j=>{
    if(!j){ _pricesReady(); return; }
    LAST_PRICES=j;
    /* Live prices arrive after first paint. Keep the member where they are: no jump back to the top of a list they have scrolled or extended, and an open car page gets the new shop rows without losing what is typed, its place or its photo. */
    const g=document.getElementById("grid");
    const drawn=g?Array.from(g.querySelectorAll("article.c[data-i]")):[];
    const sig=new Map();
    try{ for(const el of drawn){ const d=current[+el.dataset.i]; if(d) sig.set(el,_shSig(d)); } }catch(e){}
    if(!applyPrices(j)){ _pricesReady(); return; }
    PRICES_READY=true;
    try{
      /* Not clearSearchCache(): what search reads and what the maker, range and marque lists count do not
         depend on a price, so making them all again only froze the page, a second or more on a phone
         (measured 29 Dec 2026). Only the scale counts do, and only while the list is "in stock".
         builder/test_price_freeze.mjs fails if one of the others starts to read a price. */
      if(typeof clearBadgeCache==="function") clearBadgeCache();
      if(typeof scheduleBadgeCheck==="function") scheduleBadgeCheck();
      const m=document.getElementById("mask");
      const openD=(m&&m.classList.contains("on")&&typeof OPEN_AT!=="undefined"&&OPEN_AT>-1)?current[OPEN_AT]:null;
      const deep=(typeof shownN!=="undefined"&&shownN>pageStep())||(window.scrollY||0)>600;
      recount();
      if(view==="buy"&&typeof fillScales==="function") fillScales();
      if(!deep&&!openD) render();
      else{
        let ch=0;
        for(const el of drawn){
          const i=+el.dataset.i, d=current[i];
          if(!d||!el.isConnected||d.n!==el.dataset.n||sig.get(el)===_shSig(d)) continue;
          el.outerHTML=card(d,i); ch++;
        }
        if(ch&&typeof queuePhotos==="function") queuePhotos();
      }
      paintFilters();
      if(openD){
        const typed=Array.from(m.querySelectorAll("input,textarea,select")).some(el=>el===document.activeElement||(typeof el.defaultValue==="string"&&el.type!=="checkbox"&&el.type!=="radio"&&el.value!==el.defaultValue));
        const i=current.indexOf(openD);
        if(!typed&&i>-1){
          const path=el=>{ const a=[]; while(el&&el!==m){ a.unshift(Array.prototype.indexOf.call(el.parentNode.children,el)); el=el.parentNode; } return a; };
          const tops=[m].concat(Array.from(m.querySelectorAll("*"))).filter(el=>el.scrollTop>0).map(el=>[path(el),el.scrollTop]);
          const at=GAL.n===openD.n?GAL.at:0;
          openCard(i);
          if(at>0&&GAL.n===openD.n&&at<GAL.shots.length) galShow(at);
          /* openCard fills the page in over the next few hundred ms, so put the place and the photo back a few times, and stop as soon as the member touches the page. */
          let live=true; const stop=()=>{ live=false; };
          ["wheel","touchstart","keydown","pointerdown"].forEach(ev=>m.addEventListener(ev,stop,{once:true,passive:true,capture:true}));
          const back=()=>{ if(!live||!m.classList.contains("on")||current[OPEN_AT]!==openD) return;
            if(at>0&&GAL.n===openD.n&&GAL.at!==at&&at<GAL.shots.length) galShow(at);
            for(const [pa,t] of tops){ let el=m; for(const k of pa){ el=el&&el.children[k]; } if(el&&el.scrollTop!==t) el.scrollTop=t; } };
          back(); [0,80,200,400,800].forEach(ms=>setTimeout(back,ms));
        }
      }
    }catch(e){ try{ console.warn("prices refresh",e); }catch(_){} }
  }).catch(()=>{ _pricesReady(); });
}
setTimeout(loadPrices,0);
setTimeout(_pricesReady,5000);

/*wtb-fx*/
function fxTitle(fx){
  if(!fx) return "";
  const sym={EUR:"\u20ac",USD:"US$",HKD:"HK$"}[fx.cur]||(fx.cur+" ");
  return "Shop price "+sym+Number(fx.orig).toFixed(2)+", converted at "+Number(fx.rate).toFixed(4)+" "+fx.cur+" per \u00a31"+(fx.date?", ECB rate of "+shopDay(fx.date):"");
}
(function(){
  if(document.getElementById("wtbfxcss")) return;
  const s=document.createElement("style"); s.id="wtbfxcss";
  s.textContent=".shops .shop .pr .fxs{display:inline-block;width:.55em;text-align:left;font-size:11px;vertical-align:super;line-height:0;color:var(--tx3);font-weight:400}";
  document.head.appendChild(s);
})();

(function(){
  const orig=shopChecked;
  shopChecked=function(ck,fl){
    if(fl==="stale") return '<span class="chk old">'+(ck?"last checked "+shopDay(ck):"not re-checked lately")+", not re-read today</span>";
    return orig(ck,fl);
  };
})();
;window.__M164_APP_COMPLETE = true;
