/* Sincronizarea automată a progresului între dispozitive, printr-un cod secret.
   Pe fiecare dispozitiv se introduce același cod o singură dată. Progresul se trimite comprimat la /api/sync,
   sub o cheie = SHA-256 din cod (serverul nu vede codul). La fiecare sincronizare, progresul de pe server se
   îmbină cu cel local (nimic nu se pierde: articole citite, grile, flashcarduri, examene, evidențieri),
   apoi rezultatul se trimite înapoi. Se încarcă după app.js. */
(function(){
const A=window.APP;if(!A||!A.post)return;
const K="anp-sync-cod",API="api/sync",ALF="ABCDEFGHJKMNPQRSTUVWXYZ23456789";
const DOAR_LOCAL=new Set(["ex","ct","spCur","ultimExport","amanExport","plan"]);
const esc=t=>String(t==null?"":t).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const cod=()=>{try{return localStorage.getItem(K)||""}catch(e){return ""}};
const curat=c=>String(c||"").toUpperCase().replace(/[^A-Z0-9]/g,"");
const frumos=c=>curat(c).replace(/(.{4})(?=.)/g,"$1-");
function codNou(){const b=crypto.getRandomValues(new Uint8Array(16));return frumos([...b].map(x=>ALF[x%ALF.length]).join(""))}
async function idDin(c){const h=await crypto.subtle.digest("SHA-256",new TextEncoder().encode("tco-anp|"+curat(c)));return [...new Uint8Array(h)].map(x=>x.toString(16).padStart(2,"0")).join("")}
async function gz(txt){const s=new Blob([txt]).stream().pipeThrough(new CompressionStream("gzip"));const b=new Uint8Array(await new Response(s).arrayBuffer());let r="";for(let i=0;i<b.length;i+=0x8000)r+=String.fromCharCode.apply(null,b.subarray(i,i+0x8000));return btoa(r)}
async function gunz(b64){const bin=atob(b64),u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);const s=new Blob([u]).stream().pipeThrough(new DecompressionStream("gzip"));return await new Response(s).text()}

/* ---------- îmbinarea ---------- */
const obj=x=>x&&typeof x==="object"&&!Array.isArray(x);
const cheieEl=x=>obj(x)?(x.id!=null?"id:"+x.id:x.t!=null?"t:"+x.t+"|"+JSON.stringify(x):JSON.stringify(x)):JSON.stringify(x);
function imbina(a,b,bNou){
 if(a===undefined)return b;if(b===undefined)return a;
 if(Array.isArray(a)&&Array.isArray(b)){const m=new Map();for(const x of a)m.set(cheieEl(x),x);for(const x of b){const k=cheieEl(x);if(!m.has(k))m.set(k,x)}
  const r=[...m.values()];if(r.every(x=>obj(x)&&typeof x.t==="number"))r.sort((p,q)=>p.t-q.t);return r}
 if(obj(a)&&obj(b)){
  if(typeof a.t==="number"&&typeof b.t==="number")return a.t>=b.t?a:b;   /* înregistrare cu dată: rămâne cea mai nouă */
  const o=Object.assign({},a);for(const k of Object.keys(b))o[k]=k in a?imbina(a[k],b[k],bNou):b[k];return o}
 return bNou?b:a;
}
function imbinaStare(loc,dep,tsDep){
 const bNou=tsDep>(loc.modAt||0),o={};
 for(const k of new Set([...Object.keys(loc),...Object.keys(dep)])){
  if(DOAR_LOCAL.has(k)){if(k in loc)o[k]=loc[k];continue}
  o[k]=imbina(loc[k],dep[k],bNou)}
 if(loc.primaActiv&&dep.primaActiv)o.primaActiv=Math.min(loc.primaActiv,dep.primaActiv);
 return o;
}
const fara=s=>{const o={};for(const k of Object.keys(s))if(!DOAR_LOCAL.has(k)&&k!=="modAt")o[k]=s[k];return JSON.stringify(o)};

/* ---------- rețea ---------- */
let ocupat=false,maiTrebuie=false,ultim=0,stare="",tmr=null;
async function sincronizeaza(motiv){
 const c=cod();if(!c)return;if(!navigator.onLine){arata("Fără internet: progresul se trimite când revine conexiunea.");return}
 if(ocupat){maiTrebuie=true;return}ocupat=true;
 try{
  const id=await idDin(c),url=`${API}?id=${id}&post=${encodeURIComponent(A.post)}`;
  const r=await fetch(url,{cache:"no-store"});
  if(r.status!==404&&!r.ok)throw new Error("serverul a răspuns "+r.status);
  let schimbat=false;
  if(r.ok){
   /* dacă progresul de pe server nu se poate citi, nu trimitem nimic peste el */
   const d=JSON.parse(await r.text());if(!d||typeof d.z!=="string")throw new Error("răspuns necunoscut de la server");const dep=JSON.parse(await gunz(d.z));const loc=A.S;
   const nou=imbinaStare(loc,dep,d.ts);
   if(fara(nou)!==fara(loc)){schimbat=true;ignor=true;A.set(nou);ignor=false}
  }
  const corp=JSON.stringify({id,post:A.post,ts:Date.now(),z:await gz(JSON.stringify(A.S))});
  const p=await fetch(API,{method:"POST",headers:{"Content-Type":"application/json"},body:corp,keepalive:corp.length<60000});
  if(!p.ok)throw new Error("serverul a răspuns "+p.status);
  ultim=Date.now();arata(schimbat?"Am adus progresul de pe celălalt dispozitiv.":"");
 }catch(e){arata("Sincronizarea nu a reușit ("+(e&&e.message||e)+"). Reîncerc mai târziu.")}
 finally{ocupat=false;if(maiTrebuie){maiTrebuie=false;planifica(5000)}}
}
let ignor=false;
function planifica(ms){clearTimeout(tmr);tmr=setTimeout(()=>sincronizeaza("modificare"),ms)}
A.onSave=()=>{if(!ignor&&cod())planifica(15000)};
document.addEventListener("visibilitychange",()=>{if(!cod())return;if(document.visibilityState==="hidden"){clearTimeout(tmr);sincronizeaza("ascuns")}else sincronizeaza("vizibil")});
addEventListener("online",()=>{if(cod())sincronizeaza("online")});

/* ---------- interfața (în „Progresul tău pe mai multe dispozitive”) ---------- */
const prog=document.getElementById("prog");if(!prog)return;
const box=document.createElement("div");box.id="sincron";box.className="box";box.style.marginBottom="14px";prog.before(box);
function arata(m){if(m!=null)stare=m;render()}
function render(){
 const c=cod();
 box.innerHTML=c?`<h3 style="margin-top:0">Sincronizare automată: pornită</h3>
  <p style="margin:6px 0">Codul acestui dispozitiv: <b style="font-family:monospace;font-size:18px;letter-spacing:1px" id="sCod">${esc(c)}</b> <button class="ghost" id="sCopy" type="button">Copiază</button></p>
  <p class="muted" style="font-size:14px;margin:6px 0">Introdu același cod pe celălalt dispozitiv (telefon sau calculator). Progresul se trimite singur la câteva secunde după ce lucrezi și se aduce când deschizi aplicația. Păstrează codul doar pentru tine: cine îl are îți poate vedea progresul.</p>
  <p style="margin:6px 0;font-size:14px">${ultim?"Ultima sincronizare: "+new Date(ultim).toLocaleTimeString("ro-RO",{hour:"2-digit",minute:"2-digit"})+". ":""}${esc(stare)}</p>
  <div class="row"><button id="sAcum" type="button">Sincronizează acum</button><button class="ghost" id="sOpr" type="button">Oprește pe acest dispozitiv</button></div>`
 :`<h3 style="margin-top:0">Sincronizare automată între telefon și calculator</h3>
  <p style="margin:6px 0">Cu un cod secret, progresul de pe toate dispozitivele tale se păstrează la zi singur: articole citite, grile, flashcarduri, examene, evidențieri și notițe. Pe server nu se trimite numele tău, doar progresul, sub o cheie derivată din cod.</p>
  <div class="row" style="margin-top:8px"><button id="sNou" type="button">Pornește: creează un cod nou</button></div>
  <p style="margin:12px 0 4px"><b>Ai deja un cod de pe alt dispozitiv?</b></p>
  <div class="row"><input id="sIn" placeholder="ex. ABCD-EFGH-JKLM-NPQR" autocomplete="off" style="max-width:260px;font-family:monospace"><button class="ghost" id="sLeg" type="button">Folosește codul</button></div>
  <p class="red" style="margin:6px 0 0">${esc(stare)}</p>`;
 const $=id=>document.getElementById(id);
 if($("sNou"))$("sNou").onclick=()=>{try{localStorage.setItem(K,codNou())}catch(e){}stare="";render();sincronizeaza("pornire")};
 if($("sLeg"))$("sLeg").onclick=()=>{const v=curat($("sIn").value);if(v.length!==16){stare="Codul are 16 caractere (litere și cifre).";render();return}try{localStorage.setItem(K,frumos(v))}catch(e){}stare="";render();sincronizeaza("cod introdus")};
 if($("sAcum"))$("sAcum").onclick=()=>{stare="Sincronizez…";render();sincronizeaza("manual")};
 if($("sOpr"))$("sOpr").onclick=()=>{if(!confirm("Oprești sincronizarea pe acest dispozitiv? Progresul rămâne aici; pe celălalt dispozitiv sincronizarea continuă. Notează-ți codul dacă vrei să o repornești."))return;try{localStorage.removeItem(K)}catch(e){}stare="";render()};
 if($("sCopy"))$("sCopy").onclick=async()=>{try{await navigator.clipboard.writeText(cod());stare="Cod copiat."}catch(e){stare="Selectează codul și copiază-l."}render()};
}
render();
if(cod())setTimeout(()=>sincronizeaza("deschidere"),800);
window.SINCRON={imbinaStare,sincronizeaza};
})();
