{
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const SIN=window.SINTEZE||{}, LEGI=window.LEGI||{docs:[],cloze:[]}, GRILE=(window.GRILE||[]).filter(Boolean).concat(Object.values(SIN).flatMap(s=>(s.grile||[]).map(g=>({s:s.id,r:g.r,q:g.q,o:g.o,a:g.a,e:g.e+" (Grilă din sinteza actului.)",sin:1})))), REZ=window.REZUMATE||[];
const CA=window.CAIET||null, ACC=window.ACCENTE||null;
const POST=window.POST||{};
const KEY=POST.key;
let S={read:{},cards:{},q:{},dosar:{},calc:{},notes:{},ex:null,exIst:[],ped:{},plan:null,slabe:{},ct:null,ctIst:[],inote:{},psi:{},sp:{},spCur:null,spF:""};
try{const v=JSON.parse(localStorage.getItem(KEY)||"null");if(v)S=Object.assign(S,v)}catch(e){}
/* tema: hârtie (implicit) sau seară; comună tuturor posturilor */
if(!S.hl)S.hl={};if(!S.grUlt)S.grUlt={};
const TEMA_K="anp-tema";
function setTema(t){if(t!=="seara")t="hartie";document.documentElement.dataset.tema=t;try{localStorage.setItem(TEMA_K,t)}catch(e){}
 /* bara de stare a telefonului ia culoarea temei */
 for(const m of document.querySelectorAll('meta[name="theme-color"]'))m.remove();
 const m=document.createElement("meta");m.name="theme-color";m.content=t==="seara"?"#1e1c19":"#f6f0e2";document.head.appendChild(m)}
setTema((()=>{try{return localStorage.getItem(TEMA_K)}catch(e){return null}})());
addEventListener("storage",e=>{if(e.key===TEMA_K){setTema(e.newValue);temaBtn()}}); /* alt tab sau alt post al aplicației a schimbat tema */
/* id-uri stabile: progresul nu mai depinde de poziția întrebărilor în fișierele de date */
const hsh=t=>{let h=5381;for(let i=0;i<t.length;i++)h=(h*33^t.charCodeAt(i))>>>0;return h.toString(36)};
const GID=GRILE.map(g=>"g"+hsh(g.s+"|"+g.q));
const BID=((window.EXAMEN||{}).banca||[]).map(s=>"b"+hsh(s.src+"|"+s.q)), BIX=Object.fromEntries(BID.map((id,i)=>[id,i]));
const CID=((window.LEGI||{}).cloze||[]).map(c=>"c:"+c.d+":"+c.n+":"+hsh(c.q));
function migreaza(x){
 if(!x||x.v>=2)return x;
 const q={};for(const k in x.q||{})q[/^\d+$/.test(k)&&GID[k]?GID[k]:k]=x.q[k];x.q=q;
 const sl={};for(const k in x.slabe||{})sl[/^\d+$/.test(k)&&BID[k]?BID[k]:k]=x.slabe[k];x.slabe=sl;
 const cd={};for(const k in x.cards||{}){let m;if(m=k.match(/^c:.*:(\d+)$/))cd[CID[m[1]]||k]=x.cards[k];else if(m=k.match(/^x:(\d+)$/))cd["x:"+(BID[m[1]]||m[1])]=x.cards[k];else cd[k]=x.cards[k]}x.cards=cd;
 x.v=2;return x;
}
migreaza(S);
const save=()=>{S.modAt=Date.now();if(window.APP&&APP.onSave)setTimeout(APP.onSave,0);if(!S.primaActiv&&(Object.keys(S.read).length||Object.keys(S.q).length||Object.keys(S.cards).length))S.primaActiv=Date.now();try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
/* pentru calcverif.js și sincron.js: starea, salvarea și înlocuirea ei cu progresul îmbinat de pe alt dispozitiv */
window.APP={get S(){return S},save:()=>save(),post:POST.id,onSave:null,
 set(nou){for(const k of Object.keys(S))delete S[k];Object.assign(S,nou);if(!S.hl||typeof S.hl!=="object")S.hl={};if(!S.grUlt||typeof S.grUlt!=="object")S.grUlt={};S.plan=null;save();try{syncExCards();fcCur=null;route()}catch(e){}}};
window.PSIHO_STARE={get S(){return S},save};
/* ---------- materia comună (aceleași articole în ambele bibliografii) ---------- */
const CM=window.COMUN||{docs:{},chei:{}};
const COM=new Set(Object.entries(CM.docs).flatMap(([d,a])=>a.map(n=>d+":"+n)));
const CHEIE2=Object.values(CM.chei||{}).find(k=>k&&k!==KEY);
const NUME2=POST.id==="pct"?"ofițer profesor":"ofițer PCT";
function altRead(){try{return (JSON.parse(localStorage.getItem(CHEIE2)||"null")||{}).read||{}}catch(e){return {}}}
function syncComun(id,v){if(!CHEIE2||!COM.has(id))return;try{const o=JSON.parse(localStorage.getItem(CHEIE2)||"null")||{};o.read=o.read||{};if(v)o.read[id]=true;else delete o.read[id];localStorage.setItem(CHEIE2,JSON.stringify(o))}catch(e){}}
{const r=altRead();let n=0;for(const id of COM)if(r[id]&&!S.read[id]){S.read[id]=true;n++}if(n)save()}
/* data primei probe: din anunț sau aleasă de tine (când nu există un concurs anunțat) */
const tintaImplicita=()=>{const d=new Date();d.setHours(0,0,0,0);d.setDate(d.getDate()+60);return d};
/* data estimată a primei probe, din concursurile TCO anterioare (date/estimare-proba.js) */
const zDin=s=>{const [y,m,d]=s.split("-").map(Number);return new Date(y,m-1,d)};
const dLung=d=>d.toLocaleDateString("ro-RO",{day:"2-digit",month:"2-digit",year:"numeric"});
const isoZi=d=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
const EST=(()=>{const E=window.ESTIMARE;if(!E||!E.serii)return null;
 const ok=E.serii.filter(s=>!s.exclus),zile=(a,b)=>Math.round((zDin(b)-zDin(a))/864e5);
 const g=ok.map(s=>zile(s.anunt,s.proba)).sort((x,y)=>x-y),gm=ok.map(s=>zile(s.minim,s.proba));
 const med=g.reduce((x,y)=>x+y,0)/g.length,mid=g.length%2?g[(g.length-1)/2]:(g[g.length/2-1]+g[g.length/2])/2;
 const A=zDin(E.curent.anunt),M=zDin(E.curent.minim),plus=(d,n)=>new Date(d.getFullYear(),d.getMonth(),d.getDate()+Math.round(n));
 return {medie:plus(A,med),mediana:plus(A,mid),devreme:plus(M,Math.min(...gm)),tarziu:plus(A,Math.max(...g)),minim:M,anunt:A,n:ok.length,zile:Math.round(med),zileMin:Math.min(...gm),zile2:zile}})();
let PRIMA_PROBA=POST.primaProba||(S.tinta?new Date(S.tinta):EST?EST.medie:tintaImplicita());
if(!POST.primaProba&&!S.tinta&&!EST){S.tinta=PRIMA_PROBA.getTime();save()}
let FINAL_CITIRE=new Date(PRIMA_PROBA.getTime()-10*864e5);
function setTinta(v){const d=new Date(v+"T00:00:00");if(isNaN(d))return;S.tinta=d.getTime();S.plan=null;PRIMA_PROBA=d;FINAL_CITIRE=new Date(d.getTime()-10*864e5);save()}
const valTinta=()=>{const d=PRIMA_PROBA;return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};
const zi=()=>{const d=new Date();d.setHours(0,0,0,0);return d.getTime()};
const ZI=864e5;

/* ---------- surse ---------- */
const SURSE=POST.surse||[];
const STARE={ok:'<span class="tag t-ok">Da</span>',warn:'<span class="tag t-warn">Parțial</span>',bad:'<span class="tag t-bad">Lipsește</span>'};
const docById=id=>LEGI.docs.find(d=>d.id===id);
const arts=d=>d?d.b.filter(b=>b.t==="a"):[];
const artId=(d,n)=>d+":"+n;
const supN=n=>esc(n).replace(/\^(\d+)/,"<sup>$1</sup>");
/*LEGE-TEXT*/
function legeExtras(doc,ref){
 const d=(typeof docById==="function")?docById(doc):null;if(!d||!ref)return [];
 const A=d.b.filter(b=>b.t==="a"),cheie=x=>{const m=String(x).match(/^(\d+)(?:\^(\d+))?/);return m?+m[1]+(m[2]?+m[2]/100:0):NaN};
 const rez=[];
 for(const bucata of String(ref).split(/\s*(?:\/|;)\s*/)){
  const ma=bucata.match(/art\.\s*(\d+(?:\^\d+)?)(?:\s*[-–]\s*(\d+(?:\^\d+)?))?/i);if(!ma)continue;
  const mal=bucata.match(/alin\.\s*\((\d+(?:\^\d+)?)\)(?:\s*[-–]\s*\((\d+(?:\^\d+)?)\))?/i);
  const ml=bucata.match(/lit\.\s*([a-z](?:\^\d+)?)\)(?:\s*[-–]\s*([a-z](?:\^\d+)?)\))?/i);
  const mp=bucata.match(/pct\.\s*(\d+(?:\^\d+)?)(?:\s*[-–]\s*(\d+(?:\^\d+)?))?/i);
  const k1=cheie(ma[1]),k2=ma[2]?cheie(ma[2]):k1;
  const sel=A.filter(a=>{const k=cheie(a.n);return k>=k1&&k<=k2});
  for(const a of sel){
   const P=(a.p||[]).filter(x=>!/^§/.test(x));
   let linii=P,eticheta="art. "+a.n;
   if(sel.length===1&&mal){
    const ai=P.map((x,i)=>[x,i]).filter(([x])=>/^\(\d+(?:\^\d+)?\)/.test(x));
    const idx=v=>ai.findIndex(([x])=>x.startsWith("("+v+")"));
    const i1=idx(mal[1]),i2=mal[2]?idx(mal[2]):i1;
    if(i1>=0&&i2>=i1){const st=ai[i1][1],en=i2+1<ai.length?ai[i2+1][1]:P.length;linii=P.slice(st,en);eticheta+=" alin. ("+mal[1]+")"+(mal[2]?"–("+mal[2]+")":"")}
   }
   const fil=(re,m,lab)=>{if(!m||sel.length!==1)return;const ord=x=>{const q=x.match(/^(\w+)(?:\^(\d+))?/);return q?(isNaN(+q[1])?q[1].charCodeAt(0):+q[1])+(q[2]?+q[2]/100:0):NaN};
    const o1=ord(m[1]),o2=m[2]?ord(m[2]):o1;const out=[];let incl=null,vazut=false;
    for(const x of linii){const q=x.match(re);if(q){vazut=true;const o=ord(q[1]);incl=o>=o1&&o<=o2;if(incl)out.push(x)}else if(/^\(\d/.test(x)&&vazut){incl=false}else if(!vazut){out.push(x)}else if(incl){out.push(x)}}
    if(out.some(x=>re.test(x))){linii=out;eticheta+=" "+lab+" "+m[1]+(lab==="lit."?")":"")+(m[2]?"–"+m[2]+(lab==="lit."?")":""):"")}};
   fil(/^([a-z](?:\^\d+)?)\)\s/,ml,"lit.");
   fil(/^(\d+(?:\^\d+)?)\.\s/,mp,"pct.");
   rez.push({n:a.n,ti:a.ti||"",eticheta,linii});
  }
 }
 return rez;
}
/*END-LEGE-TEXT*/
function legeHTML(doc,ref){
 const ex=legeExtras(doc,ref);if(!ex.length)return "";const d=docById(doc);
 return `<div class="lege"><div class="lbl">Textul legii · ${esc(d.scurt||d.titlu)}</div>`+ex.map(e=>`<p class="lege-et"><b>${supN(e.eticheta).replace(/^art\./,"Art.")}</b>${e.ti?` – ${esc(e.ti)}`:""} <a href="#citeste" data-goto="${esc(doc)}|${esc(e.n)}">deschide</a></p>`+e.linii.map(x=>`<p>${esc(x)}</p>`).join("")).join("")+`</div>`;
}
document.head.insertAdjacentHTML("beforeend",`<style>.exp.ok{border-left-color:var(--ok)}.lege{margin-top:10px;border:1px solid var(--line);border-radius:8px;padding:8px 12px;background:var(--bg);max-height:340px;overflow:auto}.lege p{margin:4px 0;line-height:1.5}.lege .lege-et{margin-top:8px}.lege .lege-et a{font-size:14px}</style>`);

/* ---------- carduri ---------- */
const CARDS=[];
for(const d of LEGI.docs)for(const a of arts(d)){const txt=a.p.filter(p=>!p.startsWith("§"));if(!txt.length||/^Abrogat/.test(txt[0]))continue;CARDS.push({id:"a:"+artId(d.id,a.n),s:d.id,t:"a",q:`${d.scurt} – art. ${a.n.replace("^","^")}${a.ti?" ("+a.ti+")":""}`,r:txt.join("\n")})}
LEGI.cloze.forEach((c,i)=>CARDS.push({id:CID[i],s:c.d,t:"c",q:c.q,r:c.r,ref:`${(docById(c.d)||{}).scurt||c.d}, art. ${c.n}`}));
const INTERV=[0,1,3,7,14,30];
const cardSt=id=>S.cards[id]||{b:0,due:0};
const known=id=>(S.cards[id]||{b:0}).b>=3;

/* ---------- acasă ---------- */
function zileP(t){const d=Math.ceil((t-Date.now())/ZI);return d}
function renderAcasa(){
 {let bx=$("#salvBox");const ZI7=7*864e5,acum=Date.now(),areProgres=!!(Object.keys(S.read).length||Object.keys(S.q).length||Object.keys(S.cards).length);
  const ref=S.ultimExport||S.primaActiv,trebuie=areProgres&&ref&&acum-ref>=ZI7&&acum>=(S.amanExport||0);
  if(!bx&&$("#azi")){bx=document.createElement("div");bx.id="salvBox";$("#azi").before(bx)}
  if(bx){if(!trebuie){bx.hidden=true;bx.innerHTML=""}else{const zile=Math.floor((acum-ref)/864e5);bx.hidden=false;bx.className="warnbox";bx.style.marginBottom="22px";
   bx.innerHTML=`<b>Salvează-ți progresul.</b> ${S.ultimExport?`Ultima salvare în fișier a fost acum ${zile} zile.`:`Nu ai salvat încă progresul în fișier, deși înveți de ${zile} zile.`} Progresul stă doar în acest browser: dacă se șterg datele browserului sau schimbi telefonul, îl pierzi. Acum ai: ${progRezumat(S)}.<div class="row" style="margin-top:10px"><button id="salvAcum">Salvează progresul acum</button><button class="ghost" id="salvAman">Amintește-mi peste 3 zile</button></div>`;
   $("#salvAcum").onclick=()=>{$("#progExp").click();setTimeout(renderAcasa,300)};
   $("#salvAman").onclick=()=>{S.amanExport=Date.now()+3*864e5;save();renderAcasa()}}}}
 const a=POST.termen?zileP(POST.termen.getTime()):0, b=zileP(PRIMA_PROBA.getTime());
 if($("#cd1"))$("#cd1").innerHTML=!POST.termen?"–":a>0?`${a}<small>zile rămase</small>`:'<span class="red" style="font-size:28px">termen expirat</span>';
 {const l2=$("#cd2").previousElementSibling;if(l2&&!POST.primaProba&&EST)l2.innerHTML=(S.tinta?"Prima probă (data aleasă): ":"Prima probă, estimare: ")+dLung(PRIMA_PROBA)+' · <a href="#concurs">de unde</a>'}
 $("#cd2").innerHTML=b>0?`${b}<small>zile de studiu</small>`:'<span style="font-size:28px">a început</span>';
 const qs=Object.values(S.q);const ok=qs.filter(x=>x.ok).length;
 $("#cd3").innerHTML=qs.length?`${Math.round(ok*100/qs.length)}%<small>din ${qs.length}</small>`:'0<small>încă nicio grilă</small>';
 $("#catalog tbody").innerHTML=SURSE.map(s=>{
  const d=docById(s.id), A=arts(d), r=A.filter(a=>S.read[artId(s.id,a.n)]).length;
  const cs=CARDS.filter(c=>c.s===s.id), ck=cs.filter(c=>known(c.id)).length;
  const gq=GRILE.map((g,i)=>[g,i]).filter(([g])=>g.s===s.id), gt=gq.filter(([,i])=>S.q[GID[i]]), go=gt.filter(([,i])=>S.q[GID[i]].ok).length;
  const pct=(x,y)=>y?Math.round(x*100/y):0;
  const cell=(x,y,lab)=>y?`${x}/${y} ${lab}<div class="bar"><i style="width:${pct(x,y)}%"></i></div>`:'<span class="muted">—</span>';
  return `<tr><td><b>${esc(s.nume)}</b>${CA&&d?` ${pctH(stapanit(s.id,A.map(a=>a.n)))}`:""}<div class="muted" style="font-size:14px">${esc(s.cer)}</div></td><td>${d?cell(r,A.length,"art."):REZ.find(x=>x.id===s.id)?(()=>{const R=REZ.find(x=>x.id===s.id);const n=R?R.sectiuni.length:0,dn=R?R.sectiuni.filter((_,i)=>S.ped[s.id+":"+i]).length:0;return cell(dn,n,"cap.")+' <a href="#citeste" data-open="'+s.id+'">rezumat</a>'})():'<span class="muted">—</span>'}</td><td>${cell(ck,cs.length,"")}</td><td>${gq.length?cell(go,gq.length,""):'<span class="muted">—</span>'}</td><td>${STARE[s.st]}</td></tr>`}).join("");
 const due=CARDS.filter(c=>cardSt(c.id).due<=zi()&&S.cards[c.id]).length;
 if($("#comunBox")){const tot=COM.size, r=[...COM].filter(id=>S.read[id]).length;
  $("#comunBox").innerHTML=`<h3 style="margin-top:0">Materia comună cu postul de ${NUME2}</h3><p style="margin:6px 0">${tot} articole cerute în ambele bibliografii: Legea 254/2013 (art. 30–42, 56–82, 98–104, 170–174), Legea 145/2019 (art. 104–105, 119–121, 133, 140–141) și Codul deontologic (art. 2, 6, 11). Ce bifezi aici ca citit apare citit și în meniul celuilalt post.</p><p style="margin:6px 0"><b>${r}/${tot}</b> citite<span class="bar" style="display:block;max-width:320px"><i style="width:${tot?Math.round(r*100/tot):0}%"></i></span></p><a href="#citeste" data-open="L254" data-comun="1">Citește materia comună</a> · <a href="#grile" data-grcomun="1">Grile din materia comună</a> · <a href="#carduri" data-fccomun="1">Flashcarduri</a>`}
 $("#sesInfo").textContent=`10 grile noi sau greșite + flashcarduri de repetat (${due} scadente azi)`;
}
$("#sesiune").onclick=()=>{location.hash="grile";startQuiz(pickSession(),"sesiune")};
function pickSession(){
 const idx=GRILE.map((g,i)=>i);
 const wrong=idx.filter(i=>S.q[GID[i]]&&!S.q[GID[i]].ok), fresh=idx.filter(i=>!S.q[GID[i]]);
 return shuffle(wrong).slice(0,5).concat(shuffle(fresh)).slice(0,10).concat(shuffle(idx)).filter((v,i,a)=>a.indexOf(v)===i).slice(0,10);
}
document.addEventListener("click",e=>{const o=e.target.closest("[data-open]");if(o){cur=o.dataset.open;if($("#qCom"))$("#qCom").checked=!!o.dataset.comun;setTimeout(renderCiteste,0)}
 const g=e.target.closest("[data-grcomun]");if(g&&$("#grSrc")){$("#grSrc").value="COMUN";simEticheta()}
 const f=e.target.closest("[data-fccomun]");if(f&&$("#fcSrc")){$("#fcSrc").value="COMUN";setTimeout(fcNext,0)}});

/* ---------- concurs ---------- */
const DOSAR=POST.dosar||[];
function renderEstimare(){
 const sec=$('section[data-v=concurs]');if(!EST||!sec)return;let bx=$("#estBox");
 if(!bx){const tb=[...sec.querySelectorAll("table")].find(t=>/Prima probă de concurs/.test(t.textContent))||[...sec.querySelectorAll(".warnbox,.box")].find(t=>/Prima probă/.test(t.textContent));if(!tb)return;
  const tr=tb.rows&&[...tb.rows].find(r=>/Prima probă de concurs/.test(r.textContent));if(tr)tr.insertAdjacentHTML("afterend",`<tr><td>Prima probă – estimare (media concursurilor TCO anterioare)</td><td class="n"><b>${dLung(EST.medie)}</b></td></tr>`);
  bx=document.createElement("div");bx.id="estBox";bx.className="box";bx.style.margin="18px 0";(tb.closest(".scroll")||tb).after(bx)}
 if(!bx)return;
 const E=window.ESTIMARE;
 bx.innerHTML=`<h3>Când va fi, probabil, prima probă</h3><div class="big" style="margin:4px 0 8px">${dLung(EST.medie)}</div>
 <p style="margin:0 0 8px">În ${EST.n} concursuri anterioare de trecere în corpul ofițerilor, prima probă (de fiecare dată proba practică la calculator) a venit <b>în medie la ${EST.zile} de zile după publicarea anunțului</b>. Aplicată anunțului din ${dLung(EST.anunt)}, media dă <b>${dLung(EST.medie)}</b>; mediana dă ${dLung(EST.mediana)}.</p>
 <p style="margin:0 0 8px">Cele mai rapide concursuri (2024–2025) au început la ${EST.zileMin} de zile după data minimă din anunț, adică pe la <b>${dLung(EST.devreme)}</b>; cel mai lent (fără concursul amânat) ar duce la ${dLung(EST.tarziu)}. E bine să fii pregătit de la jumătatea lui martie.</p>
 <p class="muted" style="margin:0 0 10px">Data exactă apare în „calendarul estimativ” al centrelor de concurs, pe anp.gov.ro, de obicei cu 1–2 săptămâni înainte. Este o estimare, nu o dată oficială.</p>
 <details><summary>Concursurile folosite la calcul</summary><div class="scroll"><table class="stack"><thead><tr><th>Anunț</th><th>Publicat</th><th>Nu mai devreme de</th><th>Prima probă</th><th>Zile de la anunț</th></tr></thead><tbody>${E.serii.map(s=>`<tr${s.exclus?' class="muted"':""}><td>${esc(s.nr)} · ${esc(s.loc)}</td><td class="n">${dLung(zDin(s.anunt))}</td><td class="n">${dLung(zDin(s.minim))}</td><td class="n">${dLung(zDin(s.proba))}</td><td class="n">${EST.zile2(s.anunt,s.proba)}${s.exclus?" – "+esc(s.exclus):""}</td></tr>`).join("")}</tbody></table></div><p class="muted" style="font-size:14px">Sursa: <a href="${esc(E.sursa)}" target="_blank" rel="noopener">anp.gov.ro – concursuri finalizate</a> (anunțurile și calendarele estimative ale centrelor de concurs).</p></details>`;
}
function renderConcurs(){
 renderEstimare();
 $("#dosar").innerHTML=DOSAR.map((t,i)=>`<label class="chk"><input type="checkbox" data-dos="${i}" ${S.dosar[i]?"checked":""}><span>${esc(t)}</span></label>`).join("");
 $("#biblio tbody").innerHTML=SURSE.map((s,i)=>`<tr><td class="n">${i+1}</td><td><b>${esc(s.nume)}</b><div class="muted" style="font-size:14px">${esc(s.cer)}</div></td><td>${STARE[s.st]}</td><td>${esc(s.obs)}</td></tr>`).join("");
}
document.addEventListener("change",e=>{
 const t=e.target;
 if(t.dataset.dos!==undefined){S.dosar[t.dataset.dos]=t.checked;save()}
 if(t.dataset.calc!==undefined){S.calc[t.dataset.calc]=t.checked;save();calcScore()}
});

/* ---------- citește ---------- */
let cur="L254", sinView=false;
const SIN_TEME=["Plângeri, contestații și căi de atac","Comisii, decizii și proceduri","Drepturile persoanelor private de libertate","Disciplină: recompense și sancțiuni","Regim, individualizare și liberare","Educație, asistență și reintegrare","Evidență, documente și comunicări","Personal și organizare","Infracțiuni, pedepse și răspundere","Prevenire, cooperare și raportări","Altele"];
/* ---------- caietul de învățat: stele, „pe înțeles”, teme, scheme, glosar, hărți, procent stăpânit, caietul tipăribil ---------- */
const STEA_T=["","de parcurs","important","foarte important"];
const stea=(d,n)=>CA?(CA.stele[d+":"+n]||1):0;
const steaH=v=>v?`<span class="stea s${v}" title="${STEA_T[v]}" aria-label="${v} din 3 stele: ${STEA_T[v]}">${"★".repeat(v)}${"☆".repeat(3-v)}</span>`:"";
function grArts(s,r){const d=docById(s);if(!d||!r)return [];const t=String(r).replace(/alin\.\s*\([^)]*\)(?:\s*[-–]\s*\([^)]*\))?/g,"").replace(/lit\.\s*[a-z]\)/g,""),out=[];
 for(const m of t.matchAll(/art\.\s*(\d+(?:\^\d+)?)(?:\s*[-–]\s*(\d+))?/g)){if(m[2]&&!m[1].includes("^"))for(let k=+m[1];k<=+m[2];k++)out.push(String(k));else out.push(m[1])}
 return [...new Set(out)].filter(n=>d.b.some(b=>b.t==="a"&&b.n===n))}
let GRA=null;
function grA(){if(GRA)return GRA;GRA=new Map();GRILE.forEach((g,i)=>{for(const n of grArts(g.s,g.r)){const k=g.s+":"+n;if(!GRA.has(k))GRA.set(k,[]);GRA.get(k).push(i)}});return GRA}
/* stăpânit = media dintre % articole citite și % grile corecte la ultima încercare (doar citit, dacă nu sunt grile) */
function stapanit(doc,ns){if(!ns.length)return null;const r=ns.filter(n=>S.read[artId(doc,n)]).length/ns.length;
 const gi=ns.flatMap(n=>grA().get(doc+":"+n)||[]);if(!gi.length)return Math.round(r*100);
 const ok=gi.filter(i=>S.q[GID[i]]&&S.q[GID[i]].ok).length/gi.length;return Math.round((r+ok)*50)}
function capitole(d){const L=[];let c={h:null,ns:[]};for(const b of d.b){if(b.t==="h"){if(c.ns.length)L.push(c);c={h:b,ns:[]}}else if(b.t==="a")c.ns.push(b.n)}if(c.ns.length)L.push(c);return L}
const pctH=p=>p==null?"":`<span class="pctSt" title="stăpânit: media dintre articolele citite și grilele corecte">${p}%</span>`;
const docScurt=id=>(docById(id)||{}).scurt||id;
const artLink=(doc,n,link,cuAct=true)=>{const t=`${cuAct?docScurt(doc)+", ":""}art. ${supN(n)}`;return link?`<a href="#" data-goto="${esc(doc)}|${esc(n)}">${t}</a>`:t};
const ROL={ce:"Ce",cum:"Cum",cine:"Cine"},ROLT={ce:"principiul, dreptul sau obligația",cum:"procedura, modul de lucru",cine:"cine decide sau face"};
const CA_PAG=[["TEME","Teme: lege → HG → regulament"],["SCHEME","Scheme de proceduri"],["GLOSAR","Glosar"]];
const cfmt=t=>sinFmt(t,false);
function temaHtml(t,i,link){
 return `<section class="cTema" id="tema-${esc(t.id)}"><h3>${i+1}. ${esc(t.titlu)}</h3><p class="cIntro">${cfmt(t.intro)}</p>
 <ol class="cFir">${t.fir.map(x=>`<li><span class="cRol r-${x.rol}" title="${ROLT[x.rol]}">${ROL[x.rol]}</span><div><b>${artLink(x.doc,x.art,link)}</b> – ${cfmt(x.txt)}</div></li>`).join("")}</ol>
 <div class="cRet"><b>De reținut</b><ul>${t.retine.map(r=>`<li>${cfmt(r)}</li>`).join("")}</ul></div>
 <div class="cQs"><b>Verifică-te</b>${link?t.intrebari.map(q=>`<details class="sQ"><summary>${cfmt(q.q)}</summary><p>${cfmt(q.r)}</p></details>`).join(""):`<ol>${t.intrebari.map(q=>`<li>${cfmt(q.q)}</li>`).join("")}</ol><p class="cNota">Răspunsurile sunt la sfârșitul caietului.</p>`}</div></section>`}
function pasiHtml(L,link){return `<ol class="cPasi">${L.map(p=>`<li><div class="cBx"><b>${esc(p.t)}</b>${p.txt?`<div>${cfmt(p.txt)}</div>`:""}${p.art?`<div class="cArt">${artLink(p.art.split(":")[0],p.art.split(":")[1],link)}</div>`:""}</div>${p.ramuri&&p.ramuri.length?`<div class="cRam" style="--n:${p.ramuri.length}">${p.ramuri.map(r=>`<div><div class="cEtR">${esc(r.eticheta)}</div>${pasiHtml(r.pasi,link)}</div>`).join("")}</div>`:""}</li>`).join("")}</ol>`}
const schemaHtml=(s,link)=>`<section class="cSch" id="sch-${esc(s.id)}"><h3>${esc(s.titlu)}</h3><p class="cNota">${esc(docScurt(s.doc))}</p>${s.intro?`<p class="cIntro">${cfmt(s.intro)}</p>`:""}${pasiHtml(s.pasi,link)}</section>`;
function glosarHtml(link){let lit="",h=`<dl class="cGl">`;
 for(const g of CA.glosar){const l=g.t[0].toUpperCase();if(l!==lit){lit=l;h+=`<div class="cLit">${esc(l)}</div>`}
  h+=`<div class="cTer"><dt>${esc(g.t)}</dt><dd>${cfmt(g.def)} <span class="cArt">(${g.refs.map(k=>artLink(k.split(":")[0],k.split(":")[1],link)).join("; ")})</span></dd></div>`}
 return h+`</dl>`}
const hartaHtml=h=>`<section class="cHarta"><div class="cCen">${esc(h.centru)}</div><div class="cRamuri">${h.ramuri.map(r=>`<div class="cRm"><b>${esc(r.t)}</b>${r.sub&&r.sub.length?`<ul>${r.sub.map(s=>`<li>${esc(s)}</li>`).join("")}</ul>`:""}</div>`).join("")}</div></section>`;
function caietPagina(id){
 if(id==="TEME")return `<h2>Teme: aceeași materie, de la lege la regulament</h2><p class="lede">Fiecare temă trece prin mai multe acte: <b>legea</b> spune ce, <b>HG-ul</b> și <b>regulamentul</b> spun cum și cine. Etichetele: <span class="cRol r-ce">Ce</span> ${ROLT.ce} · <span class="cRol r-cum">Cum</span> ${ROLT.cum} · <span class="cRol r-cine">Cine</span> ${ROLT.cine}. Apasă pe un articol ca să-l deschizi.</p><div class="row">${CA.teme.map((t,i)=>`<a class="ghost btnl" href="#tema-${esc(t.id)}" data-cjump="tema-${esc(t.id)}">${i+1}. ${esc(t.titlu)}</a>`).join("")}</div>`+CA.teme.map((t,i)=>temaHtml(t,i,true)).join("")+caietDl();
 if(id==="SCHEME")return `<h2>Scheme de proceduri</h2><p class="lede">Pașii, în ordine, cu cine decide și în ce termen. Încearcă să le redesenezi din memorie pe o foaie.</p>`+CA.scheme.map(s=>schemaHtml(s,true)).join("")+caietDl();
 if(id==="GLOSAR")return `<h2>Glosar</h2><p class="lede">${CA.glosar.length}${CA.glosar.length%100>=20||CA.glosar.length%100===0?" de":""} termeni pe care trebuie să-i poți defini. Apasă pe articol ca să-l citești.</p>`+glosarHtml(true)+caietDl();
 return ""}
const caietDl=()=>`<div class="dlBox"><div class="row"><b>Caietul de învățat</b> (esențialul, cu loc de scris):</div><div class="row"><button type="button" data-dl="caiet" data-dlm="0">⬇ Caietul (PDF)</button></div><p class="muted">Se deschide fereastra de printare: alege <b>Salvează ca PDF</b> sau imprimanta. Nu merge? <a href="#" data-dlh="caiet" data-dlm="0">descarcă fișierul</a>.</p></div>`;

/* ---------- lecțiile (date/lectii.js): explicații de profesor, câte o temă, tipăribile separat ---------- */
const LEC=(window.LECTII||[]).length?window.LECTII:null;
if(!S.lec)S.lec={};
let lecCur=0;   // 0 = lista lecțiilor, altfel numărul lecției deschise
const LIT_ABC="abcdefghij";
const lfmt=(t,link)=>sinFmt(String(t||"").replace(/\[\[([^\]]+)\]\]/g,"\u0001$1\u0002"),false).replace(/(\()?\u0001([^\u0002]+)\u0002((?:\s*\u0001[^\u0002]+\u0002)*)/g,(m,par,k,rest)=>{const L=[k,...[...rest.matchAll(/\u0001([^\u0002]+)\u0002/g)].map(x=>x[1])].map(k=>{const [d,n]=k.split(":");return artLink(d,n,link)}).join("; ");return par?"("+L:`<span class="lRef">(${L})</span>`});
function lecRaspunsuri(L){
 const g=L.grile.map((x,i)=>`<li><b>${i+1}.</b> ${x.a.map(j=>LIT_ABC[j]).join(", ")} – ${lfmt(x.e,false)}</li>`).join("");
 const b=L.intrebare?`<p><b>Baremul întrebării:</b></p><ul>${L.intrebare.barem.map(x=>`<li>${lfmt(x.el,false)} <span class="cNota">(${String(x.p).replace(".",",")} p)</span></li>`).join("")}</ul>`:"";
 const sp=L.speta?`<p><b>Rezolvarea speței:</b></p><ul>${L.speta.cerinte.map(c=>`<li><b>${lfmt(c.q,false)}</b> ${lfmt(c.r,false)}</li>`).join("")}</ul>`:"";
 return `<section class="lRasp"><h3>Răspunsuri – lecția ${L.nr}</h3><p><b>Grile:</b></p><ul>${g}</ul>${b}${sp}</section>`}
function lectieHtml(L,link){
 let h=`<article class="lec" id="lec-${L.nr}"><div class="lNr">Lecția ${L.nr}</div><h2>${esc(L.titlu)}</h2><p class="cNota">Acte: ${L.acte.map(docScurt).map(esc).join(" · ")}</p>
 <div class="lObj"><b>După lecție poți să:</b><ul>${L.obiective.map(o=>`<li>${lfmt(String(o).replace(/^(După (această )?lecție )?(vei )?poți să\s*/i,"").replace(/^\p{Ll}/u,c=>c),link)}</li>`).join("")}</ul></div>`;
 for(const x of L.sectiuni){h+=`<section class="lSec"><h3>${esc(x.h)}</h3>${x.p.map(p=>`<p>${lfmt(p,link)}</p>`).join("")}`;
  if(x.lista&&x.lista.length)h+=`<ul class="lLista">${x.lista.map(i=>`<li>${lfmt(i,link)}</li>`).join("")}</ul>`;
  if(x.tabel)h+=`<div class="scroll"><table class="lTab"><thead><tr>${x.tabel.cap.map(c=>`<th>${lfmt(c,false)}</th>`).join("")}</tr></thead><tbody>${x.tabel.rows.map(r=>`<tr>${r.map(c=>`<td>${lfmt(c,link)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
  if(x.exemplu)h+=`<div class="lEx"><b>Exemplu.</b> ${lfmt(x.exemplu,link)}</div>`;
  h+=`</section>`;if(!link)h+=lin(2,"Notițele mele")}
 h+=`<div class="lCap"><b>Capcane</b><ul>${L.capcane.map(c=>`<li>${lfmt(c,link)}</li>`).join("")}</ul></div>`;
 h+=`<div class="lPs"><b>Pe scurt</b><ul>${L.pescurt.map(c=>`<li>${lfmt(c,link)}</li>`).join("")}</ul></div>`;
 h+=`<section class="lVer"><h3>Verifică-te</h3><ol class="lGr">${L.grile.map((g,i)=>`<li><p>${lfmt(g.q,link)}</p><ol class="lOpt" type="a">${g.o.map(o=>`<li>${lfmt(o,link)}</li>`).join("")}</ol>${link?`<details class="sQ"><summary>Răspunsul</summary><p><b>${g.a.map(j=>LIT_ABC[j]).join(", ")}</b> – ${lfmt(g.e,link)}</p></details>`:""}</li>`).join("")}</ol>${link?`<p class="noprint"><button type="button" class="ghost" data-lecgr="${L.nr}">Exersează aceste grile în aplicație (se rețin greșelile) →</button></p>`:""}`;
 if(L.intrebare)h+=`<div class="lQ"><b>Subiect de tip proba scrisă.</b> ${lfmt(L.intrebare.q,link)}${link?`<details class="sQ"><summary>Baremul</summary><ul>${L.intrebare.barem.map(x=>`<li>${lfmt(x.el,link)} <span class="muted">(${String(x.p).replace(".",",")} p)</span></li>`).join("")}</ul></details>`:lin(7,"Răspunsul meu")}</div>`;
 if(L.speta)h+=`<div class="lSp"><b>Speță.</b> ${lfmt(L.speta.txt,link)}<ol class="lCer">${L.speta.cerinte.map(c=>`<li>${lfmt(c.q,link)}${link?`<details class="sQ"><summary>Rezolvarea</summary><p>${lfmt(c.r,link)}</p></details>`:lin(3,"")}</li>`).join("")}</ol></div>`;
 h+=`</section><p class="lRefs"><b>Citește integral:</b> ${L.refs.map(k=>{const [d,n]=k.split(":");return artLink(d,n,link)}).join("; ")}.</p>`;
 if(!link)h+=lin(10,"Notițele mele")+lecRaspunsuri(L);
 return h+`</article>`}
function lectiiPagina(){
 if(lecCur){const L=LEC.find(x=>x.nr===lecCur);if(L){const i=LEC.indexOf(L),pr=LEC[i-1],ur=LEC[i+1];
  const nav=`<div class="row lNav"><a href="#" data-lec="0">← Toate lecțiile</a>${pr?`<a href="#" data-lec="${pr.nr}">← Lecția ${pr.nr}</a>`:""}${ur?`<a href="#" data-lec="${ur.nr}">Lecția ${ur.nr} →</a>`:""}</div>`;
  return nav+lectieHtml(L,true)+`<div class="dlBox"><div class="row"><label class="chk" style="margin:0"><input type="checkbox" data-lecok="${L.nr}"${S.lec[L.nr]?" checked":""}><span>Am învățat lecția</span></label><button type="button" data-dl="lec:${L.nr}" data-dlm="0">⬇ Tipărește lecția (PDF)</button></div><p class="muted">Se deschide fereastra de printare: alege <b>Salvează ca PDF</b> sau imprimanta. Nu merge? <a href="#" data-dlh="lec:${L.nr}" data-dlm="0">descarcă fișierul</a>.</p></div>`+nav}}
 const n=LEC.filter(L=>S.lec[L.nr]).length;
 return `<h2>Lecții de legislație</h2><p class="lede">Fiecare lecție explică o temă din bibliografie ca la catedră: ce spune legea, de ce, cine decide, în ce termen; cu exemple, tabele, capcane, grile, un subiect de tip proba scrisă și o speță. Fiecare se tipărește separat. Ai învățat <b>${n}</b> din ${LEC.length}.</p>
 <ol class="lLst">${LEC.map(L=>`<li><label class="chk" style="margin:0" title="Am învățat-o"><input type="checkbox" data-lecok="${L.nr}"${S.lec[L.nr]?" checked":""}></label><a href="#" data-lec="${L.nr}"><b>Lecția ${L.nr}.</b> ${esc(L.titlu)}</a><span class="muted">${L.acte.map(docScurt).map(esc).join(" · ")}</span><button type="button" class="ghost" data-dl="lec:${L.nr}" data-dlm="0" title="Tipărește lecția">⬇ PDF</button></li>`).join("")}</ol>
 <div class="dlBox"><div class="row"><b>Toate lecțiile, într-un singur PDF</b> (fiecare începe pe pagină nouă):<button type="button" data-dl="lec:tot" data-dlm="0">⬇ PDF</button></div></div>`}
document.addEventListener("click",e=>{const a=e.target.closest("[data-lec]");if(!a)return;e.preventDefault();lecCur=+a.dataset.lec;renderReader();$("#reader").scrollIntoView({block:"start"})});
document.addEventListener("change",e=>{const c=e.target.closest("[data-lecok]");if(!c)return;if(c.checked)S.lec[c.dataset.lecok]=Date.now();else delete S.lec[c.dataset.lecok];save()});
function lectiiTipar(ce){
 const L=ce==="lec:tot"?LEC:LEC.filter(x=>"lec:"+x.nr===ce);
 const h=`<div class="tDoc tCaiet tLec">${L.map((x,i)=>`<div class="${i?"lPag":""}"><div class="tPost">${esc(numePost())} · lecții de legislație</div>${lectieHtml(x,false)}</div>`).join("")}</div>`;
 const box=document.createElement("div");box.innerHTML=h;
 return {box,nume:(L.length===1?`Lecția ${L[0].nr} – ${L[0].titlu}`:`Lecții de legislație – ${numePost()}`).replace(/[\/\\:*?"<>|]+/g,"-").replace(/\s+/g," ").trim()}}
document.addEventListener("click",e=>{const j=e.target.closest("[data-cjump]");if(j){e.preventDefault();const el=document.getElementById(j.dataset.cjump);if(el)el.scrollIntoView({block:"start"})}});

/* caietul tipăribil */
const lin=(n,et)=>`<div class="cScr">${et?`<div class="cEt">${et}</div>`:""}${'<div class="cLn"></div>'.repeat(n)}</div>`;
const cadru=(mm,et)=>`<div class="cFr" style="height:${mm}mm"><span>${et}</span></div>`;
function caietTipar(){
 const ord=[...LEGI.docs].sort((a,b)=>{const o=POST.ordine||[],i=o.indexOf(a.id),j=o.indexOf(b.id);return (i<0?99:i)-(j<0?99:j)});
 const n3=Object.values(CA.stele).filter(v=>v===3).length,n2=Object.values(CA.stele).filter(v=>v===2).length;
 let h=`<div class="tDoc tCaiet"><section class="tCov"><div class="tPost">${esc(numePost())} · caiet de învățat</div><h1>Caietul de învățat</h1>
 <p>Esențialul din bibliografie, explicat pe înțeles, cu loc de scris. Generat pe ${azi()}.</p>
 <p>${n3} articole ★★★ și ${n2} articole ★★ · ${CA.teme.length} teme · ${CA.scheme.length} scheme · ${CA.glosar.length} termeni în glosar${CA.harti.length?` · ${CA.harti.length} hărți de idei din cărți`:""}</p>
 <div class="tBox"><h2>Cum folosești caietul</h2><ul>
 <li><span class="stea">★★★</span> = foarte important (se cere des, a picat la examen); <span class="stea">★★☆</span> = important. Articolele cu o stea (<span class="stea">★☆☆</span>) nu sunt în caiet, ci doar în bibliografia integrală.</li>
 <li>Începe cu <b>temele</b>: vezi cum se leagă actele între ele (legea, hotărârea de guvern, regulamentul sau codul). Apoi învață articolele, act cu act.</li>
 <li>La articolele cu trei stele ai textul integral și explicația; la cele cu două stele ai explicația (textul lor e în bibliografia integrală, la Descarcă). Citește, închide și <b>rescrie cu cuvintele tale</b> pe liniile de dedesubt.</li>
 <li>La <b>scheme</b>, acoperă desenul și redesenează-l din memorie în chenarul gol.${CA.harti.length?" La fel la hărțile de idei.":""}</li>
 <li>Întrebările de la teme au răspunsurile la sfârșitul caietului. Răspunde întâi în scris.</li>
 <li>Marginea din dreapta e pentru notițe scurte.</li></ul></div></section>`;
 h+=`<section class="tToc"><h2>Cuprins</h2><ol><li><span>Situația mea</span></li><li><span>Teme</span></li>${CA.teme.map((t,i)=>`<li class="l2"><span>${i+1}. ${esc(t.titlu)}</span></li>`).join("")}<li><span>Articolele ★★★ și ★★</span></li>${ord.map(d=>`<li class="l2"><span>${esc(d.titlu)}</span></li>`).join("")}<li><span>Scheme de proceduri</span></li>${CA.scheme.map(s=>`<li class="l2"><span>${esc(s.titlu)}</span></li>`).join("")}<li><span>Glosar</span></li><li><span>Hărți de idei din cărți</span></li><li><span>Răspunsuri la întrebările de la teme</span></li></ol></section>`;
 // situația mea
 const gres=new Map();GRILE.forEach((g,i)=>{const x=S.q[GID[i]];if(!x||x.ok)return;for(const n of grArts(g.s,g.r)){const k=g.s+":"+n;gres.set(k,(gres.get(k)||0)+1)}});
 h+=`<section class="cSec"><h2>Situația mea la ${azi()}</h2><p class="cNota">Stăpânit = media dintre articolele bifate ca citite și grilele rezolvate corect la ultima încercare (doar citit, unde nu sunt grile).</p><table><thead><tr><th>Actul</th><th>Stăpânit</th><th>Capitolele cele mai slabe</th></tr></thead><tbody>${ord.map(d=>{const caps=capitole(d).map(c=>({c,p:stapanit(d.id,c.ns)})).sort((a,b)=>a.p-b.p).slice(0,3);return `<tr><td>${esc(d.scurt)}</td><td class="n">${stapanit(d.id,arts(d).map(a=>a.n))}%</td><td>${caps.map(x=>`${x.c.h?esc(x.c.h.k+" "+x.c.h.n):"(fără capitol)"} – ${x.p}%`).join("; ")}</td></tr>`}).join("")}</tbody></table>
 <h3>Articolele la care greșesc</h3>${gres.size?`<p class="cNota">Din grilele greșite la ultima încercare. Recitește-le primele.</p>${[...gres].sort((a,b)=>b[1]-a[1]).slice(0,40).map(([k,c])=>{const [d,n]=k.split(":"),b=(docById(d)||{b:[]}).b.find(x=>x.t==="a"&&x.n===n)||{};return `<div class="cGr"><b>${esc(docScurt(d))}, art. ${supN(n)}</b>${b.ti?" – "+esc(b.ti):""} ${steaH(stea(d,n))} <span class="cNota">(${c} ${c===1?"grilă greșită":"grile greșite"})</span>${lin(2)}</div>`}).join("")}`:`<p>Nicio greșeală încă: rezolvă grile în aplicație (Exersez → Grile), apoi tipărește din nou caietul și aici apar articolele de recitit.</p>${lin(6,"Notițele mele")}`}</section>`;
 // teme
 h+=`<section class="cSec"><h2>Teme: aceeași materie, de la lege la regulament</h2><p>Etichetele: <b>Ce</b> = ${ROLT.ce}; <b>Cum</b> = ${ROLT.cum}; <b>Cine</b> = ${ROLT.cine}.</p></section>`;
 CA.teme.forEach((t,i)=>{h+=`<div class="cPg">${temaHtml(t,i,false)}${lin(12,"Notițele mele / leagă tema cu cuvintele tale")}</div>`});
 // articolele
 for(const d of ord){const caps=capitole(d).map(c=>({c,ns:c.ns.filter(n=>stea(d.id,n)>=2)})).filter(x=>x.ns.length);if(!caps.length)continue;
  h+=`<section class="cPg cAct"><h2>${esc(d.titlu)}</h2><p class="cNota">${caps.reduce((x,c)=>x+c.ns.length,0)} articole ★★★ și ★★ din ${arts(d).length}.</p>`;
  for(const {c,ns} of caps){if(c.h)h+=`<h3 class="tH l2">${esc(c.h.k)} ${esc(c.h.n)}<small>${esc(c.h.x)}</small></h3>`;
   for(const n of ns){const b=d.b.find(x=>x.t==="a"&&x.n===n),v=stea(d.id,n),ex=CA.explic[d.id+":"+n];
    h+=`<div class="tA cA"><h4><span class="nr">Art. ${supN(n)}</span><span class="ti">${esc(b.ti||"")}</span><span class="cDoc">${esc(d.scurt)}</span>${steaH(v)}</h4>${v===3?(i=>b.p.slice(0,i<0?b.p.length:i))(b.p.findIndex(p=>/^Reproducem mai jos/i.test(p))).filter(p=>!p.startsWith("§")).map(p=>`<p class="${LIT.test(p)?"lit":/^\(\d/.test(p)?"alin":""}">${bold(p)}</p>`).join(""):""}${ex?`<div class="cPe"><b>Pe înțeles.</b> ${cfmt(ex)}</div>`:""}${lin(v===3?5:3,"Rescrie cu cuvintele tale")}</div>`}}
  h+=`</section>`}
 // scheme
 CA.scheme.forEach(s=>{h+=`<div class="cPg">${schemaHtml(s,false)}${cadru(85,"Redesenează schema din memorie")}</div>`});
 // glosar
 h+=`<section class="cPg"><h2>Glosar</h2>${glosarHtml(false)}</section><section class="cPg"><h2>Termenii mei</h2><p class="cNota">Termeni noi, deosebiri pe care le încurci, definiții rescrise.</p>${lin(24)}</section>`;
 // hărți
 if(CA.harti.length){h+=`<section class="cPg"><h2>Hărți de idei din cărți</h2><p class="cNota">Făcute din rezumatele din aplicație; citește capitolele în carte. Sub fiecare hartă: refă-o fără să te uiți.</p>`;
  let carte="";for(const x of CA.harti){const R=REZ.find(r=>r.id===x.carte);if(x.carte!==carte){carte=x.carte;h+=`<h3 class="tH">${esc(R?R.titlu:x.carte)}</h3>`}h+=`<div class="cHw"><h4>${esc(x.cap)}</h4>${hartaHtml(x)}${cadru(55,"Refă harta fără să te uiți")}</div>`}
  h+=`</section>`}
 // răspunsuri
 h+=`<section class="cPg"><h2>Răspunsuri la întrebările de la teme</h2>${CA.teme.map((t,i)=>`<h3>${i+1}. ${esc(t.titlu)}</h3><ol>${t.intrebari.map(q=>`<li><b>${cfmt(q.q)}</b> ${cfmt(q.r)}</li>`).join("")}</ol>`).join("")}</section></div>`;
 const box=document.createElement("div");box.innerHTML=h;
 return {box,nume:`Caietul de învățat – ${numePost()}`.replace(/[\/\\:*?"<>|]+/g,"-").replace(/\s+/g," ").trim()};
}
function renderDocList(){
 const items=LEGI.docs.map(d=>[d.id,d.scurt]).concat(REZ.map(r=>[r.id,(POST.rezNume||{})[r.id]||r.titlu])).concat(Object.keys(SIN).length?[["SINTOT","Sinteza bibliografiei"]]:[]).concat(CA?CA_PAG.filter(([id])=>id!=="TEME"||CA.teme.length).filter(([id])=>id!=="SCHEME"||CA.scheme.length).filter(([id])=>id!=="GLOSAR"||CA.glosar.length):[]).concat(LEC?[["LECTII","Lecții de legislație"]]:[]);
 const nc=id=>[...COM].filter(x=>x.startsWith(id+":")).length;
 $("#docList").innerHTML=items.map(([id,n])=>`<button data-doc="${id}" class="${id===cur?"on":""}">${esc(n)}${$("#qCom")&&$("#qCom").checked&&nc(id)?` <span class="tag t-ok">${nc(id)} comune</span>`:""}</button>`).join("");
}
$("#docList").addEventListener("click",e=>{const b=e.target.closest("[data-doc]");if(!b)return;cur=b.dataset.doc;lecCur=0;$("#q").value="";renderCiteste()});
$("#q").addEventListener("input",()=>renderReader());
if($("#qAcc")){if(!ACC)$("#qAccL").hidden=true;$("#qAcc").checked=S.acc!==false;$("#qAcc").addEventListener("change",()=>{S.acc=$("#qAcc").checked;save();hlRedesen()})}
if($("#qStea")){if(!CA)$("#caietCtl").hidden=true;$("#qStea").value=S.stFilt||"0";$("#qStea").addEventListener("change",()=>{S.stFilt=$("#qStea").value;save();renderReader()});$("#qPeInt").checked=S.peInt!==false;$("#qPeInt").addEventListener("change",()=>{S.peInt=$("#qPeInt").checked;save();renderReader()})}
if($("#caietAcasa")&&!CA)$("#caietAcasa").hidden=true;if($("#lecAcasa")&&!LEC)$("#lecAcasa").hidden=true;$("#qMarc").addEventListener("change",()=>renderReader());if($("#qCom"))$("#qCom").addEventListener("change",()=>{renderDocList();renderReader()});
function renderCiteste(){renderDocList();renderReader()}
function hl(text,q){const t=esc(text);if(!q)return t;const re=new RegExp("("+q.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+")","gi");return t.replace(re,'<mark class="mark">$1</mark>')}
function renderReader(){
 const s=SURSE.find(x=>x.id===cur), q=$("#q").value.trim();
 $("#docWarn").innerHTML=s&&s.st!=="ok"?`<div class="warnbox"><b>${(POST.eticheteStare||{bad:"Lipsește din dosar",warn:"Incomplet în dosar"})[s.st]}:</b> ${esc(s.obs)} Text oficial: <a href="https://legislatie.just.ro/">legislatie.just.ro</a>.</div>`:"";
 if(cur==="SINTOT"){$("#q").disabled=true;$("#reader").innerHTML=sinTotHtml(true)+dlBox("tot");return}
 if(CA&&CA_PAG.some(([id])=>id===cur)){$("#q").disabled=true;$("#reader").innerHTML=caietPagina(cur);return}
 if(LEC&&cur==="LECTII"){$("#q").disabled=true;$("#reader").innerHTML=lectiiPagina();return}
 const R=REZ.find(r=>r.id===cur);
 if(R){$("#q").disabled=true;$("#reader").innerHTML=`<h2>${esc(R.titlu)}</h2><p class="muted">${esc(R.nota)}</p>`+dlBox(R.id)+R.sectiuni.map((x,i)=>`<div class="hd">${esc(x.h)}</div><ul>${x.p.map(p=>`<li>${esc(p)}</li>`).join("")}</ul><label class="chk" id="a-${R.id}-${i}"><input type="checkbox" data-ped="${R.id}:${i}" ${S.ped[R.id+":"+i]?"checked":""}><span>Am citit capitolul în carte</span></label>`).join("");return}
 $("#q").disabled=false;
 const d=docById(cur);if(!d){$("#reader").innerHTML="";return}
 const m=q.match(/^art\.?\s*(\d+)/i);
 let out=`<h2>${esc(d.titlu)}</h2>`, n=0, total=arts(d).length, citite=arts(d).filter(a=>S.read[artId(d.id,a.n)]).length;
 out+=`<p class="muted">${citite} din ${total} articole bifate ca citite.${CA?` Stăpânit: <b>${stapanit(d.id,arts(d).map(a=>a.n))}%</b> (media dintre citite și grilele corecte).`:""} <span class="muted">Fișier: ${esc(d.fisier)}</span></p>`;
 const sn=SIN[d.id], sv=!!(sn&&sinView&&!q);
 if(sn)out+=`<div class="sinTog" role="tablist"><button type="button" role="tab" aria-selected="${!sv}" class="${sv?"":"on"}" data-sinv="0">Textul actului</button><button type="button" role="tab" aria-selected="${sv}" class="${sv?"on":""}" data-sinv="1">Sinteza de învățat</button></div>`;
 if(sv){$("#reader").innerHTML=out+sinHtml(sn,true,d.scurt)+dlBox(d.id);return}
 out+=dlBox(d.id);
 const fSt=CA&&$("#qStea")?+$("#qStea").value:0, CAP=CA?capitole(d):[], capP=new Map(CAP.map(c=>[c.h,stapanit(d.id,c.ns)])), capV=new Set(CAP.filter(c=>c.ns.some(n=>stea(d.id,n)>=fSt)).map(c=>c.h));
 for(const b of d.b){
  const fm=$("#qMarc").checked||($("#qCom")&&$("#qCom").checked);
  if(b.t==="h"){if(!q&&!fm&&(!fSt||capV.has(b)||!capP.has(b)))out+=`<div class="hd">${esc(b.k)} ${esc(b.n)} – ${esc(b.x)}${capP.has(b)?" "+pctH(capP.get(b)):""}</div>`;continue}
  if(b.t==="x"){if(!q&&!fm)out+=`<p class="muted">${esc(b.x)}</p>`;continue}
  const full=(b.ti+" "+b.p.join(" ")).toLowerCase();
  if(m){if(b.n.split("^")[0]!==m[1])continue}else if(q&&!full.includes(q.toLowerCase()))continue;
  const sub=EXART.has(d.id+":"+b.n), en=b.p.filter(p=>LIT.test(p)).length>=3;
  if($("#qMarc").checked&&!sub&&!en)continue;
  if(fSt&&stea(d.id,b.n)<fSt)continue;
  const com=COM.has(d.id+":"+b.n);if($("#qCom")&&$("#qCom").checked&&!com)continue;
  n++;const id=artId(d.id,b.n), rd=!!S.read[id];
  out+=`<div class="art ${rd?"read":""}" data-hk="${esc(d.id+"|"+b.n)}" id="a-${d.id}-${b.n.replace("^","_")}"><h4><span>Art. ${supN(b.n)}${CA?" "+steaH(stea(d.id,b.n)):""}${b.ti?" – "+hl(b.ti,m?"":q):""}${sub?' <span class="tag t-bad">subiect</span>':""}${en?' <span class="tag t-warn">enumerare</span>':""}${com?` <span class="tag t-ok" title="Cerut și în bibliografia pentru postul de ${NUME2}">comun</span>`:""}${b.y?` <span class="tag" style="background:var(--blue2);color:var(--blue)" title="Cerut doar în bibliografia din ${b.y}">${b.y}</span>`:""}</span><button class="ghost" data-read="${esc(id)}" style="min-height:36px;padding:4px 10px;font-size:14px">${rd?"Citit":"Marchează citit"}</button></h4>${b.p.map(p=>p.startsWith("§")?`<p class="nota">${esc(p.slice(1))}</p>`:`<p>${hl(p,m?"":q)}</p>`).join("")}${CA&&CA.explic[d.id+":"+b.n]&&S.peInt!==false?`<div class="peInt"><b>Pe înțeles.</b> ${sinFmt(CA.explic[d.id+":"+b.n],false)}</div>`:""}</div>`;
 }
 if(q&&!n)out+=`<p>Niciun articol nu conține „${esc(q)}”${fSt?" printre articolele cu "+"★".repeat(fSt)+(fSt<3?" și peste":"")+" (schimbă filtrul de stele ca să cauți în tot actul)":""}.</p>`;
 else if(sn&&!q&&n>3)out+=`<div class="sinEnd"><b>Ai ajuns la final.</b> Fixează ce ai citit cu sinteza: ideile de bază, capcanele, enumerările și întrebările de autoverificare. <button type="button" data-sinv="1">Citește sinteza →</button></div>`;
 else if(!n&&$("#qCom")&&$("#qCom").checked)out+=`<p>Documentul acesta nu are articole comune cu bibliografia pentru ${NUME2}. Materia comună e în: ${Object.keys(CM.docs).map(id=>(docById(id)||{}).scurt||id).join(", ")}.</p>`;
 $("#reader").innerHTML=out;
 accApply($("#reader"));hlApply($("#reader"));
}
$("#reader").addEventListener("click",e=>{const b=e.target.closest("[data-read]");if(!b)return;const id=b.dataset.read;S.read[id]=!S.read[id];if(!S.read[id])delete S.read[id];save();syncComun(id,!!S.read[id]);const art=b.closest(".art");art.classList.toggle("read",!!S.read[id]);b.textContent=S.read[id]?"Citit":"Marchează citit"});

/* ---------- flashcarduri ---------- */
let fcCur=null, fcShow=false;
const cardComun=c=>c.t==="a"?COM.has(c.id.slice(2)):c.t==="c"?COM.has(c.ref&&c.s+":"+(c.ref.match(/art\. ([\d^]+)/)||[])[1]):false;
function fcPool(){const s=$("#fcSrc").value,t=$("#fcTip").value;return CARDS.filter(c=>(s==="toate"||(s==="COMUN"?cardComun(c):c.s===s))&&(t==="toate"||c.t===t))}
function fcNext(){
 const pool=fcPool(), now=zi();
 const due=pool.filter(c=>S.cards[c.id]&&cardSt(c.id).due<=now), fresh=pool.filter(c=>!S.cards[c.id]);
 fcCur=(shuffle(due)[0])||(shuffle(fresh)[0])||null;fcShow=false;renderFc();
}
function renderFc(){
 const pool=fcPool(), now=zi();
 const nDue=pool.filter(c=>S.cards[c.id]&&cardSt(c.id).due<=now).length, nNew=pool.filter(c=>!S.cards[c.id]).length, nK=pool.filter(c=>known(c.id)).length;
 $("#fcStat").textContent=`${nDue} de repetat · ${nNew} noi · ${nK} știute din ${pool.length}`;
 if(!fcCur){$("#fc").innerHTML=`<div><h3>Gata pentru azi la această selecție.</h3><p class="muted">Revino mâine sau alege altă sursă.</p></div>`;return}
 const c=fcCur;
 const front=c.t==="b"?`<div class="lbl">Subiect oficial · ${esc(c.ref)}</div><div class="q"><b>${esc(c.q)}</b></div><p class="muted" style="font-size:14px">Spune elementele baremului cu formularea din lege, apoi verifică.</p>`:c.t==="x"?`<div class="lbl">Din examenul final · ${esc(c.ref)}</div><div class="q"><b>${esc(c.q)}</b></div><p class="muted" style="font-size:14px">Încearcă să enumeri toate elementele baremului, apoi verifică.</p>`:c.t==="c"?`<div class="lbl">Completează · ${esc(c.ref)}</div><div class="q">${esc(c.q).replace("____",'<b class="red">_____</b>')}</div>`:`<div class="lbl">Ce prevede?</div><div class="q"><b>${esc(c.q)}</b></div>`;
 const back=fcShow?`<div class="ans">${c.t==="c"?`<div class="big" style="font-size:30px">${esc(c.r)}</div>`:esc(c.r).split("\n").map(p=>`<p style="margin:4px 0">${p}</p>`).join("")}${c.go?`<p style="margin:10px 0 0"><a href="#citeste" data-goto="${c.go}">Deschide articolul în lege</a></p>`:""}</div>`:"";
 const btns=fcShow?`<div class="row"><button data-fc="0" class="ghost">Nu știam</button><button data-fc="1" class="ghost">Greu</button><button data-fc="2">Știam</button></div>`:`<div class="row"><button data-fc="show">Arată răspunsul</button></div>`;
 $("#fc").innerHTML=`<div>${front}</div>${back}${btns}`;
}
$("#fc").addEventListener("click",e=>{const b=e.target.closest("[data-fc]");if(!b)return;const v=b.dataset.fc;
 if(v==="show"){fcShow=true;renderFc();return}
 const st=cardSt(fcCur.id);let box=v==="0"?1:v==="1"?Math.max(1,st.b):Math.min(5,st.b+1);
 S.cards[fcCur.id]={b:box,due:v==="0"?zi():zi()+INTERV[box]*ZI};save();fcNext()});
document.addEventListener("keydown",e=>{if(location.hash!=="#carduri"||!fcCur||/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName))return;
 if(e.key===" "&&!fcShow){e.preventDefault();fcShow=true;renderFc()}else if(fcShow&&["1","2","3"].includes(e.key)){$(`[data-fc="${+e.key-1}"]`).click()}});

/* ---------- grile ---------- */
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
let Q=null, timer=null, grDerulez=false;
function grSus(){if(!grDerulez)return;grDerulez=false;const hd=document.querySelector("header"),hh=hd&&/sticky|fixed/.test(getComputedStyle(hd).position)?hd.getBoundingClientRect().bottom:0;$("#gr").style.minHeight=(innerHeight-hh-16)+"px";const top=$("#gr").getBoundingClientRect().top;if(top<hh||top>innerHeight*0.35)scrollTo({top:scrollY+top-hh-8,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"})}
const srcName=id=>(SURSE.find(s=>s.id===id)||{nume:id==="CONC"?"Despre concurs":id==="LEC"?"Lecții de legislație":id==="CONF"?"Confuziile periculoase":id}).nume;
const grilaComuna=g=>{const m=(g.r||"").match(/art\.\s*(\d+(?:\^\d+)?)/);return !!m&&COM.has(g.s+":"+m[1])};
function grPool(){const s=$("#grSrc").value;return GRILE.map((g,i)=>i).filter(i=>s==="toate"||(s==="COMUN"?grilaComuna(GRILE[i]):GRILE[i].s===s))}
$("#grAnt").onclick=()=>startQuiz(shuffle(grPool()),"ant");
const simN=()=>Math.min(30,grPool().length), simMin=n=>Math.max(5,Math.round(n*1.5));
function simEticheta(){const n=simN();$("#grSim").textContent=n?`Simulare: ${n} ${n>=20?"de ":""}întrebări, ${simMin(n)} min`:"Simulare";$("#grSim").disabled=!n}
$("#grSrc").addEventListener("change",simEticheta);
$("#grSim").onclick=()=>{const n=simN();if(n)startQuiz(shuffle(grPool()).slice(0,n),"sim")};
$("#grGres").onclick=()=>{const w=grPool().filter(i=>S.q[GID[i]]&&!S.q[GID[i]].ok);if(!w.length){$("#gr").innerHTML='<div class="box">Nu ai greșeli înregistrate la această selecție.</div>';return}startQuiz(shuffle(w),"ant")};
/* grile cu un singur răspuns (a: număr) sau cu mai multe (a: listă, ca în lecții) */
const multi=g=>Array.isArray(g.a);
const corect=(g,a)=>a!==undefined&&(multi(g)?Array.isArray(a)&&a.length===g.a.length&&g.a.every(x=>a.includes(x)):a===g.a);
const raspTxt=(g,a)=>a===undefined?"—":(Array.isArray(a)?a:[a]).map(k=>g.o[k]).join("; ");
const bunTxt=g=>(multi(g)?g.a:[g.a]).map(k=>g.o[k]).join("; ");
function startQuiz(list,mode){
 clearInterval(timer);
 Q={list,mode,i:0,ans:{},end:mode==="sim"?Date.now()+simMin(list.length)*60e3:0, order:{}};
 Q.sel={};list.forEach(i=>Q.order[i]=shuffle(GRILE[i].o.map((_,k)=>k)));
grDerulez=true;
 if(mode==="sim")timer=setInterval(()=>{const r=Q.end-Date.now();const el=$("#tm");if(el)el.textContent=fmt(r);if(r<=0){clearInterval(timer);finishSim()}},1000);
 renderQ();
}
const fmt=ms=>{ms=Math.max(0,ms);const m=Math.floor(ms/6e4),s=Math.floor(ms%6e4/1e3);return m+":"+String(s).padStart(2,"0")};
function renderQ(){
 if(!Q){$("#gr").innerHTML=`<div class="box"><h3>Alege un mod de lucru</h3><p class="muted">${GRILE.length} de întrebări, din ${new Set(GRILE.map(g=>g.s)).size} surse. ${POST.grileNota||""}</p></div>`;return}
 if(Q.i>=Q.list.length){Q.mode==="sim"?finishSim():finishAnt();return}
 const gi=Q.list[Q.i], g=GRILE[gi], ord=Q.order[gi], a=Q.ans[gi], showFb=Q.mode!=="sim"&&a!==undefined, M=multi(g), ok=corect(g,a);
 const selN=M?(Q.mode==="sim"?(a||[]):(Q.sel[gi]||[])):null;
 const head=`<div class="row" style="justify-content:space-between"><span class="lbl">Întrebarea ${Q.i+1} din ${Q.list.length} · ${esc(srcName(g.s))} · ${esc(g.r)}${M?" · pot fi corecte mai multe variante":""}</span>${Q.mode==="sim"?`<span class="lbl">Timp: <b id="tm">${fmt(Q.end-Date.now())}</b></span>`:""}</div>`;
 const opts=ord.map(k=>{let cl="opt";const ales=M?(showFb?a.includes(k):selN.includes(k)):a===k;if(showFb){if(M?g.a.includes(k):k===g.a)cl+=" ok";else if(ales)cl+=" bad"}else if((Q.mode==="sim"||M)&&ales)cl+=" sel";return `<button class="${cl}" data-opt="${k}" ${Q.mode==="sim"||M?`aria-pressed="${ales}"`:""} ${showFb?"disabled":""}>${M?(ales?"☑ ":"☐ "):""}${esc(g.o[k])}</button>`}).join("");
 const ver=M&&Q.mode!=="sim"&&!showFb?`<div class="row" style="margin-top:10px"><button data-verif="1" ${selN.length?"":"disabled"}>Verifică răspunsul</button></div>`:"";
 const fb=showFb?`<div class="exp${ok?" ok":""}"><b class="${ok?"":"red"}">${ok?"Corect.":"Greșit."}</b> ${M&&!ok?`Corecte: <b>${esc(bunTxt(g))}</b>. `:""}${esc(g.e)}${legeHTML(g.s,g.r)}${CA&&!ok?grArts(g.s,g.r).slice(0,2).map(n=>`<button type="button" class="ghost" style="margin-top:10px" data-goto="${esc(g.s)}|${esc(n)}">Citește art. ${supN(n)} în Învăț →</button>`).join(" "):""}${rapBtn(gi)}</div>`:"";
 const nav=`<div class="row" style="margin-top:12px">${Q.i>0&&Q.mode==="sim"?'<button class="ghost" data-nav="-1">Înapoi</button>':""}${Q.mode==="sim"&&Q.i===Q.list.length-1?"":`<button data-nav="1" ${Q.mode!=="sim"&&a===undefined?"disabled":""}>${Q.i===Q.list.length-1?"Termină":"Următoarea"}</button>`}${Q.mode==="sim"?'<button class="ghost" data-nav="fin">Predă lucrarea</button>':""}</div>`;
 $("#gr").innerHTML=`<div class="box">${head}<h3 style="margin-top:10px;font-size:19px">${esc(g.q)}</h3><div class="opts">${opts}</div>${ver}${fb}${nav}</div>`;
 grSus();
}
/*RAPORT*/
function rapBtn(gi){const r=S.rap&&S.rap[GID[gi]];return `<div class="row" style="margin-top:10px"><button class="ghost" data-rap="${gi}" title="Marchează întrebarea ca îndoielnică">${r?"Raportată ✓ (modifică)":"Raportează o greșeală"}</button></div>`}
function rapAdd(gi){const g=GRILE[gi],id=GID[gi],v=S.rap&&S.rap[id];const c=prompt("Ce pare greșit la această întrebare? (opțional; lasă gol și apasă OK)",v?v.c:"");if(c===null)return;S.rap=S.rap||{};S.rap[id]={s:g.s,r:g.r,q:g.q,c:c.trim(),t:Date.now()};save();if(Q)renderQ()}
function rapText(){return Object.values(S.rap||{}).sort((a,b)=>a.t-b.t).map((x,i)=>`${i+1}. [${srcName(x.s)} · ${x.r}] ${x.q}${x.c?"\n   Observație: "+x.c:""}`).join("\n\n")}
function rapLista(){Q=null;clearInterval(timer);const L=Object.entries(S.rap||{}).sort((a,b)=>a[1].t-b[1].t);
 $("#gr").innerHTML=L.length?`<div class="box"><h3>Întrebări raportate (${L.length})</h3><p class="muted">Lista stă în acest browser. Copiaz-o și trimite-o celui care întreține aplicația, ca întrebările să fie verificate și corectate.</p><div class="row" style="margin:10px 0"><button id="rapCopy">Copiază lista</button><span class="muted" id="rapMsg"></span></div>${L.map(([id,x])=>`<div class="exp" style="margin-top:10px"><span class="lbl">${esc(srcName(x.s))} · ${esc(x.r)}</span><div style="margin:4px 0">${esc(x.q)}</div>${x.c?`<div class="muted">Observație: ${esc(x.c)}</div>`:""}<button class="ghost" data-rapdel="${id}" style="margin-top:6px">Șterge din listă</button></div>`).join("")}</div>`:'<div class="box">Nu ai raportat nicio întrebare. Când o grilă ți se pare greșită, apasă „Raportează o greșeală” sub explicație.</div>';
 const b=$("#rapCopy");if(b)b.onclick=async()=>{try{await navigator.clipboard.writeText(rapText());$("#rapMsg").textContent="Copiat."}catch(e){const t=document.createElement("textarea");t.value=rapText();t.style.width="100%";t.rows=8;b.parentNode.after(t);t.select();$("#rapMsg").textContent="Selectează textul de mai jos și copiază-l."}};grSus()}
{const gb=$("#grGres");if(gb){const rb=document.createElement("button");rb.id="grRap";rb.className="ghost";rb.textContent="Raportările mele";gb.after(rb);rb.onclick=()=>{grDerulez=true;rapLista()}}}
/*END-RAPORT*/
$("#gr").addEventListener("click",e=>{
 const o=e.target.closest("[data-opt]"), n=e.target.closest("[data-nav]");
 const rp=e.target.closest("[data-rap]");if(rp){rapAdd(+rp.dataset.rap);return}
 const rd=e.target.closest("[data-rapdel]");if(rd){delete S.rap[rd.dataset.rapdel];save();rapLista();return}
 const vb=e.target.closest("[data-verif]");if(vb&&Q){const gi=Q.list[Q.i];if(Q.ans[gi]!==undefined)return;Q.ans[gi]=(Q.sel[gi]||[]).slice();S.q[GID[gi]]={ok:corect(GRILE[gi],Q.ans[gi]),t:Date.now()};save();renderQ();return}
 if(o&&Q){const gi=Q.list[Q.i],g=GRILE[gi],k=+o.dataset.opt;if(Q.mode!=="sim"&&Q.ans[gi]!==undefined)return;
  if(multi(g)){const tinta=Q.mode==="sim"?Q.ans:Q.sel,x=new Set(tinta[gi]||[]);x.has(k)?x.delete(k):x.add(k);tinta[gi]=[...x].sort((p,q)=>p-q);if(Q.mode==="sim"&&!tinta[gi].length)delete tinta[gi];renderQ();return}
  Q.ans[gi]=k;
  if(Q.mode!=="sim"){S.q[GID[gi]]={ok:corect(g,k),t:Date.now()};save()}renderQ()}
 if(n&&Q){const v=n.dataset.nav;if(v==="fin"){finishSim();return}Q.i+=+v;grDerulez=true;renderQ()}
 const r=e.target.closest("[data-restart]");if(r)renderQ();
});
function finishAnt(){
 const ok=Q.list.filter(i=>corect(GRILE[i],Q.ans[i])).length;
 $("#gr").innerHTML=`<div class="box"><h2>${ok} din ${Q.list.length} corecte</h2><p class="muted">Greșelile intră automat în „Greșelile mele”.</p></div>`;Q=null;renderAcasa();
}
function finishSim(){
 clearInterval(timer);if(!Q)return;
 const L=Q.list, ok=L.filter(i=>corect(GRILE[i],Q.ans[i])).length;
 L.forEach(i=>{if(Q.ans[i]!==undefined)S.q[GID[i]]={ok:corect(GRILE[i],Q.ans[i]),t:Date.now()}});save();
 const nota=(1+ok*9/L.length).toFixed(2);
 $("#gr").innerHTML=`<div class="box"><h2>Rezultat simulare: ${ok}/${L.length} · nota orientativă ${nota}</h2><p class="muted">Nota e calculată de aplicație (1 + 9 × proporția corectă), nu după baremul comisiei.</p>`+
  L.map((i,k)=>{const g=GRILE[i],a=Q.ans[i];return `<div class="art"><b>${k+1}. ${esc(g.q)}</b><p class="${corect(g,a)?"":"red"}">Răspunsul tău: ${esc(raspTxt(g,a))}</p>${corect(g,a)?"":`<p>Corect: <b>${esc(bunTxt(g))}</b></p>`}<p class="nota muted">${esc(g.e)}</p>${legeHTML(g.s,g.r)}</div>`}).join("")+`</div>`;
  grDerulez=true;Q=null;renderAcasa();grSus();
}

/* ---------- calculator ---------- */
const CALC=[["a. Computerul și fișierele",["Pornire/oprire/repornire corectă; autentificare cu utilizator și parolă","Desktop: dată și oră, volum, fundal, screen saver; Print Screen","Pictograme, ferestre, butonul Start, meniul System","Schimbarea limbii tastaturii","Medii de stocare, directoare, fișiere: proprietăți, unități de măsură","Creare, copiere, mutare, ștergere, Recycle Bin, căutare, redenumire, sortare","Scurtături (shortcut), tipuri de fișiere, arhivare/dezarhivare","Copie de siguranță pe suport extern; schimbarea discului/directorului curent; tipărire"]],
["b. Informație și comunicare",["Internet vs. WWW; URL, hyperlink, ISP","Browser: interfață, adresare pagini; motoare de căutare","Descărcarea informațiilor","E-mail: structura adresei, etichetă; Outlook: citire, scriere, răspuns, redirecționare","Atașarea fișierelor la mesaje"]],
["c. Editor de texte (Word)",["Deschidere/închidere aplicație și document; document nou; salvare","Inițializarea paginii; text, Anulare; simboluri și caractere speciale","Selectare; căutare și înlocuire; copiere, lipire, decupare","Font, dimensiune, bold, italic, subliniere; aliniere; culori text și fundal","Liste numerotate și cu marcatori","Tabele: inserare și formatare","Imagini: inserare, aliniere, dimensionare, încadrare în text","Antet și subsol, numerotarea paginilor","Examinare înaintea imprimării; fereastra Imprimare"]],
["d. Calcul tabelar (Excel)",["Deschidere/închidere; registru nou și salvare; inițializarea paginii","Introducere numere, text, simboluri; formatare text","Selectare celule adiacente/neadiacente, rânduri, coloane","Copiere/mutare între foi; copiere din Word","Ștergere și inserare rânduri/coloane; dimensiuni rânduri/coloane","Borduri (margini) pentru celule","Formule: adunare, scădere, înmulțire, împărțire, formule logice","Tipărirea unei zone, a foii active sau a registrului"]],
["e. Prezentări (PowerPoint)",["Pornire/închidere; creare, deschidere, salvare prezentare","Creare/ștergere diapozitive; aspect diapozitiv","Inserare text și imagini; copiere, decupare, lipire între prezentări","Reordonare diapozitive; formatare text; redimensionare casete","Proprietăți imagine, contur; efecte de tranziție","Prezentare pe ecran; tipărirea diapozitivelor în diferite formate"]]];
function renderCalc(){
 let k=0;$("#calc").innerHTML=`<div class="box" style="margin-bottom:16px"><div class="lbl">Elemente exersate</div><div class="big" id="calcSc">0</div><div class="bar"><i id="calcBar" style="width:0"></i></div></div>`+CALC.map(([h,items])=>`<h3 style="margin-top:20px">${esc(h)}</h3>`+items.map(t=>{const id=k++;return `<label class="chk"><input type="checkbox" data-calc="${id}" ${S.calc[id]?"checked":""}><span>${esc(t)}</span></label>`}).join("")).join("");
 calcScore();
}
function calcScore(){const tot=CALC.reduce((s,[,i])=>s+i.length,0), n=Object.values(S.calc).filter(Boolean).length;const el=$("#calcSc");if(!el)return;el.innerHTML=`${n}<small>din ${tot}</small>`;$("#calcBar").style.width=Math.round(n*100/tot)+"%"}

/* ---------- salvarea progresului în fișier ---------- */
const PROG_TIP=POST.progTip;
function progText(){S.ultimExport=Date.now();save();return JSON.stringify({tip:PROG_TIP,versiune:2,salvat:new Date().toISOString(),date:S})}
function progRezumat(x){return `${Object.keys(x.read||{}).length} articole citite, ${Object.keys(x.cards||{}).length} flashcarduri lucrate, ${Object.keys(x.q||{}).length} grile, ${(x.exIst||[]).length} examene finale`}
function progInfo(m){const el=$("#progInfo");if(el)el.textContent=m||(S.ultimExport?`Ultima salvare în fișier: ${new Date(S.ultimExport).toLocaleString("ro-RO",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"})}. Acum ai: ${progRezumat(S)}.`:`Nu ai salvat încă progresul în fișier. Acum ai: ${progRezumat(S)}.`)}
function progIncarca(txt){
 let o;try{o=JSON.parse(txt.trim())}catch(e){progInfo("Textul sau fișierul nu este un progres valid (nu se poate citi).");return}
 if(!o||o.tip!==PROG_TIP||typeof o.date!=="object"){progInfo("Fișierul nu este un progres salvat din această aplicație.");return}
 const cand=o.salvat?new Date(o.salvat).toLocaleString("ro-RO",{day:"2-digit",month:"2-digit",year:"numeric",hour:"2-digit",minute:"2-digit"}):"?";
 if(!confirm(`Încarci progresul salvat pe ${cand} (${progRezumat(o.date)}).\n\nProgresul de pe acest dispozitiv (${progRezumat(S)}) va fi înlocuit. Continui?`))return;
 migreaza(o.date);const nou=Object.assign({read:{},cards:{},q:{},dosar:{},calc:{},notes:{},ex:null,exIst:[],ped:{},plan:null,slabe:{},ct:null,ctIst:[],inote:{},hl:{},grUlt:{}},o.date);if(!nou.hl||typeof nou.hl!=="object")nou.hl={};if(!nou.grUlt||typeof nou.grUlt!=="object")nou.grUlt={};
 for(const k of Object.keys(S))delete S[k];Object.assign(S,nou);S.plan=null;save();syncExCards();fcCur=null;route();progInfo("Progres încărcat. "+progRezumat(S)+".");
}
/* în pagina publicată pe claude.ai salvarea trece prin vizualizator (capabilitatea downloads); local, printr-un link obișnuit */
let DL=null;
if(window.claude&&typeof window.claude.use==="function")window.claude.use("downloads").then(d=>{DL=d}).catch(()=>{});
$("#progExp").onclick=async()=>{
 const t=progText(), nume=`${POST.exportNume||"progres"}-${new Date().toISOString().slice(0,10)}.json`;
 if(DL){try{await DL.save({filename:nume,data:t});progInfo()}catch(e){const c=e&&e.code;
  progInfo(c==="declined"?"Ai renunțat la salvare.":c==="rate_limited"?"Așteaptă câteva secunde și încearcă din nou.":c==="host_unavailable"?"Aplicația aceasta nu poate salva fișiere. Deschide pagina în browser sau folosește „Copiază progresul” de mai jos.":"Salvarea în fișier nu merge aici. Folosește „Copiază progresul” de mai jos.")}return}
 if(window.claude){progInfo("Salvarea în fișier nu este disponibilă aici. Folosește „Copiază progresul” de mai jos.");return}
 const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([t],{type:"application/json"}));a.download=nume;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1000);progInfo()};
$("#progImpB").onclick=()=>$("#progImp").click();
$("#progImp").onchange=e=>{const f=e.target.files[0];if(!f)return;f.text().then(progIncarca);e.target.value=""};
$("#progCopy").onclick=async()=>{const t=progText();$("#progTxt").value=t;try{await navigator.clipboard.writeText(t);progInfo("Progresul a fost copiat. Lipește-l pe celălalt dispozitiv.")}catch(e){$("#progTxt").select();progInfo("Textul e în casetă: selectează-l și copiază-l manual (Ctrl+C).")}};
$("#progLoad").onclick=()=>progIncarca($("#progTxt").value);

/* ---------- test practic la calculator ---------- */
const PR=window.PRACTIC||{calc:[],interviu:null};
const DOM={a:"Windows și fișiere",b:"Internet și e-mail",c:"Word",d:"Excel",e:"PowerPoint"};
let ctTimer=null;
function ctNou(){const s=[];for(const d of "abcde"){s.push(...shuffle(PR.calc.map((x,i)=>x.d===d?i:-1).filter(i=>i>=0)).slice(0,2))}const m=+$("#ctTimp").value;S.ct={s,bif:{},start:Date.now(),end:m?Date.now()+m*6e4:0};save();renderCalcTest()}
function ctScor(){const st=S.ct;return st.s.reduce((t,i,k)=>t+PR.calc[i].p.filter((_,j)=>st.bif[k+"_"+j]).length*2,0)}
function renderCalcTest(){
 clearInterval(ctTimer);const el=$("#calcTest"),st=S.ct;
 const ist=S.ctIst.length?`<p class="muted" style="margin-top:10px">Testele tale: ${S.ctIst.slice(-8).map(x=>`${new Date(x.t).toLocaleDateString("ro-RO",{day:"2-digit",month:"2-digit"})}: <b>${x.p}</b>${x.p>=70?" ✓":""}`).join(" · ")}</p>`:"";
 if(!st){el.innerHTML=`<div class="row"><label for="ctTimp">Timp</label><select id="ctTimp" style="width:auto"><option value="60">60 de minute</option><option value="90">90 de minute</option><option value="0">fără limită</option></select><button id="ctStart">Începe un test</button></div>${ist}`;$("#ctStart").onclick=ctNou;return}
 el.innerHTML=`<div class="box" style="position:sticky;top:var(--hh,64px);z-index:3;margin-bottom:14px"><div class="row" style="justify-content:space-between"><div><span class="lbl">Punctaj</span> <b id="ctP" style="font-size:24px">${ctScor()}</b> / 100 <span id="ctV"></span></div><span id="ctTm" class="muted"></span></div></div>`+
 st.s.map((i,k)=>{const x=PR.calc[i];return `<div class="box" style="margin-bottom:12px"><div class="lbl">Subiectul ${k+1} · ${DOM[x.d]} · 10 puncte</div><h3 style="margin:4px 0 8px">${esc(x.t)}</h3>${x.p.map((p,j)=>`<label class="chk"><input type="checkbox" data-ct="${k}_${j}" ${st.bif[k+"_"+j]?"checked":""}><span>${esc(p)} <span class="muted">(2 p)</span></span></label>`).join("")}<details style="margin-top:6px"><summary class="muted">Cum se face</summary><p style="margin:6px 0 0">${esc(x.cum)}</p></details></div>`}).join("")+
 `<div class="row"><button id="ctSalv">Salvează rezultatul</button><button class="ghost" id="ctRen">Renunță</button></div>${ist}`;
 const v=()=>{const p=ctScor();$("#ctP").textContent=p;$("#ctV").innerHTML=p>=70?'<span class="tag t-ok">ADMIS</span>':'<span class="tag t-bad">sub 70</span>'};v();
 $("#ctSalv").onclick=()=>{S.ctIst.push({t:Date.now(),p:ctScor()});S.ct=null;save();renderCalcTest()};
 $("#ctRen").onclick=()=>{S.ct=null;save();renderCalcTest()};
 const tick=()=>{const tm=$("#ctTm");if(!tm||!st.end){clearInterval(ctTimer);return}const r=Math.max(0,st.end-Date.now());tm.textContent=r?`Timp rămas: ${Math.floor(r/6e4)} min ${String(Math.floor(r%6e4/1e3)).padStart(2,"0")} s`:"Timpul a expirat";if(!r)clearInterval(ctTimer)};
 tick();if(st.end)ctTimer=setInterval(tick,1000);
}
document.addEventListener("change",e=>{const t=e.target;if(t.dataset.ct!==undefined&&S.ct){S.ct.bif[t.dataset.ct]=t.checked;if(!t.checked)delete S.ct.bif[t.dataset.ct];save();const p=ctScor();$("#ctP").textContent=p;$("#ctV").innerHTML=p>=70?'<span class="tag t-ok">ADMIS</span>':'<span class="tag t-bad">sub 70</span>'}});

/* ---------- interviu: ghid după profilul psihoprofesional ---------- */
function renderGhid(){
 const I=POST.interviu||PR.interviu;if(!I){$("#intvGhid").innerHTML="";return}
 $("#intvGhid").innerHTML=`<h2>Cum se desfășoară (${POST.interviuAnexa||"Anexa 4"})</h2><ol style="padding-left:20px;display:grid;gap:4px">${I.etape.map(x=>`<li>${esc(x)}</li>`).join("")}</ol>
 <h2>Sfaturi</h2><ul style="padding-left:20px;display:grid;gap:4px">${I.sfaturi.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>
 <h2>Autoprezentarea</h2><div class="box" style="margin-bottom:12px"><ol style="padding-left:20px;margin:0 0 10px">${I.autoprezentare.map(x=>`<li>${esc(x)}</li>`).join("")}</ol><textarea data-inote="auto" placeholder="Scrie-ți autoprezentarea și cronometrează-te când o spui cu voce tare">${esc(S.inote.auto||"")}</textarea></div>
 <h2>Cerințe psihoprofesionale probabile</h2><div class="warnbox" style="margin-bottom:12px">${esc(I.nota)}</div>
 <h2>Simulare cu ceasul pornit</h2><div class="box" id="isim" style="margin-bottom:14px;scroll-margin-top:170px"></div>
 <div class="row" style="margin-bottom:14px"><button class="ghost" id="ghidSim">Arată doar un ghid de interviu</button><span class="muted">câte o întrebare din fiecare cerință, în ordinea în care o pune comisia</span></div><div id="ghidOut"></div>
 ${I.cerinte.map((c,ci)=>`<details class="box" style="margin-bottom:10px"><summary><b>${ci+1}. ${esc(c.n)}</b></summary><p class="muted" style="margin:8px 0">${esc(c.def)}</p>${c.q.map((q,qi)=>`<div style="margin:10px 0"><label for="iq${ci}_${qi}"><b>${esc(q)}</b></label><textarea id="iq${ci}_${qi}" data-inote="${ci}_${qi}" placeholder="Răspunsul tău: situația, ce ai făcut, rezultatul">${esc(S.inote[ci+"_"+qi]||"")}</textarea></div>`).join("")}<div class="ruled"><b>Idei de răspuns:</b><ul style="padding-left:20px;margin:6px 0 0">${c.idei.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></div></details>`).join("")}`;
 renderISim();
 $("#ghidSim").onclick=()=>{$("#ghidOut").innerHTML=`<div class="box" style="margin-bottom:16px"><div class="lbl">Ghid de interviu simulat</div><p>Începe cu autoprezentarea (1–2 minute), apoi răspunde cu voce tare, câte 2–3 minute pe întrebare.</p><ol style="padding-left:20px;display:grid;gap:8px">${I.cerinte.map(c=>`<li><span class="muted">${esc(c.n)}:</span> ${esc(shuffle(c.q)[0])}</li>`).join("")}</ol><p class="muted" style="margin-bottom:0">La final: „Aveți întrebări pentru comisie?”. Pregătește una despre post (de exemplu, ce module vei preda).</p></div>`};
}
/* ---------- simulare de interviu: autoprezentare + o întrebare pe cerință, cu ceas, apoi autoevaluare pe cerințe ---------- */
const ISUP=["De ce ai procedat așa și nu altfel?","Ce ai face diferit acum?","Cum ai ști că ai reușit?","Ce ai face dacă șeful tău ar fi de altă părere?","Ce te-ar face să renunți la această abordare?"];
const ICRIT=[["ex","Am dat un exemplu concret din experiența mea (situația, ce am făcut eu, rezultatul)"],["post","Am legat răspunsul de atribuțiile postului"],["arg","Mi-am argumentat afirmațiile (regulă, lege, procedură, consecințe)"],["timp","M-am încadrat în timp, fără să mă pierd în detalii"]];
const INIV=[["da","Convingător"],["partial","Parțial"],["nu","Neconvingător"]];
let IS=null,isTmr=null;
const mmss=ms=>{const t=Math.max(0,Math.round(ms/1000));return Math.floor(t/60)+":"+String(t%60).padStart(2,"0")};
function isStart(){const I=POST.interviu||PR.interviu;
 IS={pas:-1,t0:Date.now(),pasT0:Date.now(),dur:[],note:{},ev:{},q:I.cerinte.map(c=>shuffle(c.q)[0]),sup:I.cerinte.map(()=>Math.random()<0.5?shuffle(ISUP)[0]:null)};renderISim()}
function isUrm(){IS.dur[IS.pas+1]=Date.now()-IS.pasT0;IS.pas++;IS.pasT0=Date.now();renderISim();$("#isim").scrollIntoView({block:"start"})}
function renderISim(){
 const box=$("#isim");if(!box)return;const I=POST.interviu||PR.interviu;clearInterval(isTmr);
 const ist=(S.isim||[]).slice(-5);
 if(!IS){
  const slab={};for(const r of S.isim||[])for(const[k,v]of Object.entries(r.ev||{}))if(v!=="da")slab[k]=(slab[k]||0)+1;
  const top=Object.entries(slab).sort((a,b)=>b[1]-a[1]).slice(0,3);
  box.innerHTML=`<p style="margin-top:0">Ca la comisie: autoprezentarea (cel mult 2 minute), apoi câte o întrebare din fiecare cerință a profilului (${I.cerinte.length}), cu ceasul pornit, uneori cu o întrebare suplimentară. Răspunde <b>cu voce tare</b>, ca în sală; în casetă notează doar ideile, ca să le poți compara apoi. La final te evaluezi pe fiecare cerință, după criteriile la care se uită comisia.</p>
  <div class="row"><button id="isGo" type="button">Pornește simularea (~${2+I.cerinte.length*3} minute)</button></div>
  ${ist.length?`<p style="margin:12px 0 4px"><b>Simulările tale</b></p><ul style="padding-left:20px;margin:0">${ist.map(r=>{const n=Object.values(r.ev||{});return `<li>${new Date(r.t).toLocaleDateString("ro-RO",{day:"2-digit",month:"2-digit"})}: ${n.filter(v=>v==="da").length} convingătoare, ${n.filter(v=>v==="partial").length} parțial, ${n.filter(v=>v==="nu").length} neconvingătoare · ${mmss(r.dur)} min</li>`}).join("")}</ul>`:""}
  ${top.length?`<p style="margin:10px 0 0"><b>De lucrat:</b> ${top.map(([k,v])=>esc((I.cerinte[k]||{}).n||"")+` (${v}×)`).join(", ")}. Deschide cerința mai jos și scrie-ți un exemplu concret pentru ea.</p>`:""}`;
  $("#isGo").onclick=isStart;return}
 const n=I.cerinte.length;
 if(IS.pas<n){
  const auto=IS.pas<0,lim=auto?120000:180000;
  const c=auto?null:I.cerinte[IS.pas],k=auto?"auto":String(IS.pas);
  box.innerHTML=`<div class="lbl">${auto?"Autoprezentarea":`Cerința ${IS.pas+1} din ${n}: ${esc(c.n)}`}</div>
   <p style="font-size:19px;margin:8px 0"><b>${auto?"Vă rugăm să vă prezentați.":esc(IS.q[IS.pas])}</b></p>
   ${!auto&&IS.sup[IS.pas]?`<p class="muted" style="margin:4px 0">După răspuns, comisia întreabă: „${esc(IS.sup[IS.pas])}”</p>`:""}
   <p style="margin:8px 0;font-size:22px;font-family:monospace" id="isCeas"></p>
   <textarea id="isNota" placeholder="Ideile răspunsului tău (opțional)" style="min-height:80px">${esc(IS.note[k]||"")}</textarea>
   <div class="row" style="margin-top:8px"><button id="isNext" type="button">${IS.pas+1<n?"Am terminat, următoarea întrebare":"Am terminat, la evaluare"}</button><button class="ghost" id="isStop" type="button">Renunț</button></div>`;
  const ceas=()=>{const d=Date.now()-IS.pasT0,e=$("#isCeas");if(!e)return clearInterval(isTmr);e.textContent=mmss(d)+" / "+mmss(lim)+(d>lim?"  · ai depășit timpul":"");e.className=d>lim?"red":""};
  ceas();isTmr=setInterval(ceas,1000);
  $("#isNota").oninput=e=>{IS.note[k]=e.target.value};
  $("#isNext").onclick=isUrm;$("#isStop").onclick=()=>{if(confirm("Renunți la simulare? Nu se salvează."))IS=null,renderISim()};
  return}
 /* evaluarea */
 const durT=Date.now()-IS.t0;
 box.innerHTML=`<div class="lbl">Autoevaluare · durata totală ${mmss(durT)} min</div>
  <p class="muted" style="margin:6px 0 12px">Pentru fiecare cerință, recitește întrebarea și ideile tale, compară cu reperele, bifează criteriile îndeplinite și alege cum ar fi văzut comisia răspunsul. Fii sever: comisia decide prin raportare la profilul postului, nu la ceilalți candidați.</p>
  <div class="box" style="margin-bottom:10px"><b>Autoprezentarea</b> <span class="muted">(${mmss(IS.dur[0]||0)}${(IS.dur[0]||0)>120000?", prea lungă":""})</span>${IS.note.auto?`<p style="white-space:pre-wrap;margin:6px 0">${esc(IS.note.auto)}</p>`:""}<ul style="padding-left:20px;margin:6px 0 0">${I.autoprezentare.map(x=>`<li class="muted">${esc(x)}</li>`).join("")}</ul></div>
  ${I.cerinte.map((c,ci)=>`<div class="box" style="margin-bottom:10px"><b>${ci+1}. ${esc(c.n)}</b> <span class="muted">(${mmss(IS.dur[ci+1]||0)}${(IS.dur[ci+1]||0)>180000?", peste 3 minute":""})</span>
   <p style="margin:6px 0"><i>${esc(IS.q[ci])}</i></p>${IS.note[ci]?`<p style="white-space:pre-wrap;margin:6px 0">${esc(IS.note[ci])}</p>`:""}
   <details><summary class="muted">Repere de răspuns</summary><ul style="padding-left:20px;margin:6px 0">${c.idei.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></details>
   <div style="display:grid;gap:4px;margin:8px 0">${ICRIT.map(([id,t])=>`<label style="display:flex;gap:8px;align-items:flex-start"><input type="checkbox" data-iscr="${ci}|${id}" ${IS.ev[ci+"|"+id]?"checked":""}> <span>${t}</span></label>`).join("")}</div>
   <div class="row">${INIV.map(([v,t])=>`<label style="display:flex;gap:6px;align-items:center"><input type="radio" name="isn${ci}" value="${v}" data-isniv="${ci}" ${IS.ev[ci]===v?"checked":""}> ${t}</label>`).join("")}</div></div>`).join("")}
  <p class="red" id="isLipsa" style="margin:6px 0"></p>
  <div class="row"><button id="isGata" type="button">Salvează evaluarea</button><button class="ghost" id="isStop" type="button">Renunț</button></div><div id="isRez"></div>`;
 box.onchange=e=>{const t=e.target;if(t.dataset.iscr)IS.ev[t.dataset.iscr]=t.checked;if(t.dataset.isniv)IS.ev[t.dataset.isniv]=t.value;
  /* sugestie automată: 4 criterii → convingător, 2–3 → parțial */
  if(t.dataset.iscr){const ci=t.dataset.iscr.split("|")[0],k=ICRIT.filter(([id])=>IS.ev[ci+"|"+id]).length;const v=k===4?"da":k>=2?"partial":"nu";IS.ev[ci]=v;const r=box.querySelector(`input[name="isn${ci}"][value="${v}"]`);if(r)r.checked=true}};
 $("#isStop").onclick=()=>{if(confirm("Renunți? Evaluarea nu se salvează."))IS=null,renderISim()};
 $("#isGata").onclick=()=>{
  const lipsa=I.cerinte.map((c,ci)=>IS.ev[ci]?null:ci+1).filter(Boolean);
  if(lipsa.length){$("#isLipsa").textContent="Alege o apreciere la cerințele: "+lipsa.join(", ")+".";return}
  const ev={};I.cerinte.forEach((c,ci)=>ev[ci]=IS.ev[ci]);
  (S.isim=S.isim||[]).push({t:Date.now(),dur:durT,ev});S.isim=S.isim.slice(-30);save();
  const nu=I.cerinte.filter((c,ci)=>ev[ci]==="nu"),pa=I.cerinte.filter((c,ci)=>ev[ci]==="partial");
  IS=null;renderISim();
  $("#isim").insertAdjacentHTML("afterbegin",`<div class="${nu.length?"warnbox":"ruled"}" style="margin-bottom:12px">${nu.length?`<b>Comisia probabil nu ar fi convinsă la:</b> ${nu.map(c=>esc(c.n)).join(", ")}. Decizia ADMIS se ia doar dacă profilul e acoperit, deci acestea au prioritate.`:pa.length?`<b>Fără răspunsuri neconvingătoare.</b> De întărit, cu un exemplu concret: ${pa.map(c=>esc(c.n)).join(", ")}.`:"<b>Toate răspunsurile convingătoare.</b> Repetă simularea peste câteva zile: întrebările se schimbă."}</div>`)};
}
document.addEventListener("input",e=>{const t=e.target;if(t.dataset.inote!==undefined){S.inote[t.dataset.inote]=t.value;save()}});

/* ---------- interviu ---------- */
const INTV=POST.intv||[];
function renderIntv(){$("#intv").innerHTML=INTV.map((q,i)=>`<div class="box" style="margin-bottom:12px"><label for="n${i}"><b>${i+1}. ${esc(q)}</b></label><textarea id="n${i}" data-note="${i}" placeholder="Răspunsul tău, în câteva idei">${esc(S.notes[i]||"")}</textarea></div>`).join("")}
document.addEventListener("input",e=>{const t=e.target;if(t.dataset.note!==undefined){S.notes[t.dataset.note]=t.value;save()}});

/* ---------- examen final ---------- */
const EX=window.EXAMEN||{banca:[],variante:0,model:[]};
const LIT=/^[a-zăâîșțşţ]\)\s*/;
/* articolele din care se dau subiecte în Examen final */
const EXART=new Set();
for(const s of EX.banca){
 if(s.gen)EXART.add(s.gen.doc+":"+s.gen.art);
 if(s.gen2)s.gen2.forEach(g=>EXART.add(g.doc+":"+g.art));
 if(!s.gen&&!s.gen2&&docById(s.src)){const r=s.ref.replace(/alin\.\s*\([^)]*\)(?:-\([^)]*\))?/g,"");
  for(const m of r.matchAll(/(\d+)(?:\s*[-–]\s*(\d+))?/g)){const a=+m[1],z=m[2]?+m[2]:a;for(let k=a;k<=z;k++)EXART.add(s.src+":"+k)}}
}
function litItems(g){const d=docById(g.doc);const b=d&&d.b.find(b=>b.t==="a"&&b.n===g.art);if(!b)return [];const P=b.p.filter(p=>!p.startsWith("§"));let i=g.alin?P.findIndex(p=>p.startsWith("("+g.alin+")")):P.findIndex((p,k)=>!LIT.test(p)&&LIT.test(P[k+1]||""));if(i<0)return [];const out=[];for(let k=i+1;k<P.length&&LIT.test(P[k]);k++)out.push(P[k]);return out}
const itT=it=>Array.isArray(it)?it[0]:it, itP=it=>Array.isArray(it)?it[1]:null;
function exItems(s){if(s.mc)return s.mc.ok.map(i=>s.mc.o[i]);if(s.c)return s.c.flatMap(c=>c.items.map(itT));if(s.items)return s.items.map(itT);if(s.gen)return litItems(s.gen);if(s.gen2)return s.gen2.flatMap(g=>litItems(g).map(x=>g.pre+x.replace(LIT,"")));return []}
const PTS=0.9, fmt2=x=>x.toFixed(2).replace(".",",");
/* formatele probei: fiecare are sloturi cu punctajul lor; fără EX.formate, sloturile din bancă × 0,90 */
const FORMATE=EX.formate&&EX.formate.length?EX.formate:[{id:"",nume:"",sloturi:[...new Set(EX.banca.map(s=>String(s.slot)))].sort((a,b)=>a-b).map(x=>({s:x,p:PTS}))}];
const fmtById=id=>FORMATE.find(f=>f.id===id)||FORMATE[0];
const exSlots=f=>fmtById(f).sloturi.map(sl=>EX.banca.map((s,i)=>String(s.slot)===String(sl.s)?i:-1).filter(i=>i>=0));
function exVarianta(k,f){return exSlots(f).map(l=>l[k%l.length])}
function exAleatoriu(f){return exSlots(f).map(l=>l[Math.floor(Math.random()*l.length)])}
const exPts=(st,k)=>st.pts?st.pts[k]:PTS;
/* rândurile de barem ale unui subiect: [{t,p,ci}] – p=null înseamnă punctaj egal */
function exRows(s){if(s.c)return s.c.flatMap((c,ci)=>c.items.map(it=>({t:itT(it),p:itP(it),ci})));return exItems(s).map((t,j)=>({t,p:s.items?itP(s.items[j]):null,ci:-1}))}
function exScorSub(st,k){const s=EX.banca[st.s[k]],P=exPts(st,k);
 if(s.mc){const sel=new Set((st.mc&&st.mc[k])||[]),ok=new Set(s.mc.ok);let b=0,r=0;sel.forEach(i=>ok.has(i)?b++:r++);return Math.min(P,Math.max(0,b-r)*(s.mc.v||P/s.mc.ok.length))}
 const R=exRows(s),bif=j=>!!st.bif[k+"_"+j];
 const part=(rows,Pp,n)=>{if(rows.some(x=>x.r.p!=null))return Math.min(Pp,rows.reduce((t,x)=>t+(bif(x.j)?(x.r.p||0):0),0));const N=n||rows.length;return Math.min(N,rows.filter(x=>bif(x.j)).length)*Pp/N};
 const rows=R.map((r,j)=>({r,j}));
 if(s.c)return Math.min(P,s.c.reduce((t,c,ci)=>t+part(rows.filter(x=>x.r.ci===ci),c.p,c.n),0));
 return part(rows,P,s.n)}
const norm=t=>t.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[şș]/g,"s").replace(/[ţț]/g,"t");
const STOP=new Set("pentru acestea acesta aceasta care sunt dupa catre privind conform cazul toate fiecare persoanei persoanele persoanelor condamnate administratiei penitenciare sistemul conditiile prevazute efectul eroarea erorii principiul trebuinte trebuintele sprijinul regimul dreptului legii".split(" "));
const toks=t=>norm(t).split(/[^a-z0-9]+/).filter(w=>w.length>=4&&!STOP.has(w)).map(w=>w.slice(0,6));
function sugerat(item,ans){const k=[...new Set(toks(item.replace(LIT,"")).slice(0,10))];if(!k.length)return false;const A=new Set(toks(ans));const h=k.filter(w=>A.has(w)).length;return k.length<=2?h===k.length:h/k.length>=0.6}
let exTimer=null;
function renderEx(){
 clearInterval(exTimer);
 const st=S.ex;
 if(st&&!st.done)return exScrie();
 if(st&&st.done&&!st.salvat)return exCorectare();
 const varOpt=fid=>{const f=fmtById(fid),n=f.variante||EX.variante,et=f.eticheta||"Varianta";return Array.from({length:n},(_, k)=>`<option value="${k}">${esc(et)} ${k+1}</option>`).join("")+'<option value="r">Variantă generată aleatoriu</option>'};
 const opt=varOpt(S.exFmt&&FORMATE.some(f=>f.id===S.exFmt)?S.exFmt:FORMATE[0].id);
 const fopt=FORMATE.length>1?`<label>Modelul <select id="exFmt">${FORMATE.map(f=>`<option value="${f.id}">${esc(f.nume)}</option>`).join("")}</select></label>`:"";
 const ist=S.exIst.slice().reverse();
 $("#ex").innerHTML=`<div class="grid" style="margin-bottom:18px">
  <div class="box"><h3>Cum arată proba</h3><ul>${(POST.examenCum||[]).map(x=>`<li>${x}</li>`).join("")}</ul></div>
  <div class="box"><h3>Modele oficiale (anp.gov.ro)</h3><ul>${EX.model.map(m=>`<li><a href="${m.u}">${esc(m.t)}</a></li>`).join("")}</ul><p class="muted" style="font-size:14px">${POST.examenNota||""}</p></div>
 </div>
 <div class="box"><div class="row">${fopt}<label>Varianta <select id="exVar">${opt}</select></label><label>Timp <select id="exTimp"><option value="180">3 ore</option><option value="120">2 ore</option><option value="60">1 oră</option><option value="0">fără limită</option></select></label><button id="exStart">Începe examenul</button></div><p class="muted" id="exFmtD" style="margin:8px 0 0;font-size:14px"></p></div>
 ${ist.length?`<h2 style="margin-top:24px">Notele tale</h2><div class="scroll"><table class="stack"><thead><tr><th>Data</th><th>Varianta</th><th>Nota</th></tr></thead><tbody>${ist.map(x=>`<tr><td>${new Date(x.t).toLocaleString("ro-RO",{dateStyle:"short",timeStyle:"short"})}</td><td>${esc(x.v)}</td><td class="n"><b>${fmt2(x.nota)}</b></td></tr>`).join("")}</tbody></table></div>`:""}`;
 if($("#exFmt")){$("#exFmt").value=S.exFmt&&FORMATE.some(f=>f.id===S.exFmt)?S.exFmt:FORMATE[0].id;const d=()=>{const f=fmtById($("#exFmt").value);$("#exFmtD").innerHTML=f.descriere?esc(f.descriere):""};$("#exFmt").onchange=()=>{S.exFmt=$("#exFmt").value;save();$("#exVar").innerHTML=varOpt(S.exFmt);d()};d()}
 $("#exStart").onclick=()=>{const v=$("#exVar").value,m=+$("#exTimp").value,f=fmtById($("#exFmt")?$("#exFmt").value:""),fn=FORMATE.length>1?" · "+f.nume:"";S.ex={v:(v==="r"?"Aleatorie":(f.eticheta||"Varianta")+" "+(+v+1))+fn,f:f.id,pts:f.sloturi.map(x=>x.p),s:v==="r"?exAleatoriu(f.id):exVarianta(+v,f.id),a:{},mc:{},start:Date.now(),end:m?Date.now()+m*6e4:0,done:false,bif:{}};save();renderEx()};
}
const exTxt=t=>esc(t).replace(/\n/g,"<br>");
function exEnunt(s){return `<div class="exQ" style="font-weight:600;margin:6px 0">${exTxt(s.q)}</div>`+(s.cun?`<p style="margin:10px 0 4px"><b>Cunoscând prevederile:</b></p><ul style="margin:0 0 8px">${s.cun.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`:"")+(s.c?`<p style="margin:10px 0 4px"><b>Răspundeți la următoarele cerințe:</b></p>`:"")}
function exCampuri(s,k,st){
 if(s.mc){const sel=new Set((st.mc&&st.mc[k])||[]);return `<p class="muted" style="font-size:14px;margin:6px 0">Se acordă ${fmt2(s.mc.v||0)} p pentru fiecare variantă corectă identificată. Alegerea unei variante eronate duce la anularea punctajului acordat pentru identificarea unei variante corecte.</p>`+s.mc.o.map((o,i)=>`<label class="chk"><input type="checkbox" data-exmc="${k}_${i}" ${sel.has(i)?"checked":""}><span><b>${String.fromCharCode(65+i)}</b> – ${esc(o)}</span></label>`).join("")}
 if(s.c)return s.c.map((c,ci)=>`<div style="margin-top:12px"><label for="exa${k}_${ci}"><b>${esc(c.q)}</b><br><i class="muted">(se acordă ${fmt2(c.p)} puncte pentru rezolvarea completă a cerinței)</i></label><textarea id="exa${k}_${ci}" data-exa="${k}_${ci}" style="min-height:110px" placeholder="Răspunsul tău">${esc(st.a[k+"_"+ci]||"")}</textarea></div>`).join("");
 return `<textarea id="exa${k}" data-exa="${k}" style="min-height:130px" placeholder="Răspunsul tău">${esc(st.a[k]||"")}</textarea>`}
function exScrie(){
 const st=S.ex;
 $("#ex").innerHTML=`<div class="box" style="position:sticky;top:var(--hh,64px);z-index:3;margin-bottom:14px"><div class="row" style="justify-content:space-between"><b>${esc(st.v)} · ${st.s.length} subiecte · 1 punct din oficiu</b><span>${st.end?'Timp rămas: <b id="exTm"></b>':'Fără limită de timp'}</span><button id="exPreda">Predă lucrarea</button></div></div>`+
 st.s.map((bi,k)=>{const s=EX.banca[bi];return `<div class="box" style="margin-bottom:12px"><div class="lbl"><u>Subiectul nr. ${k+1}</u> (se acordă ${fmt2(exPts(st,k))} puncte pentru rezolvarea completă a subiectului)</div>${exEnunt(s)}${exCampuri(s,k,st)}</div>`}).join("")+`<button id="exPreda2">Predă lucrarea</button>`;
 const tick=()=>{if(!st.end)return;const r=st.end-Date.now();const el=$("#exTm");if(el){const x=Math.max(0,r),h=Math.floor(x/36e5),m=Math.floor(x%36e5/6e4),sec=Math.floor(x%6e4/1e3);el.textContent=(h?h+" h ":"")+String(m).padStart(2,"0")+" min "+String(sec).padStart(2,"0")+" s"}if(r<=0){clearInterval(exTimer);exPreda()}};
 tick();if(st.end)exTimer=setInterval(tick,1000);
 $("#exPreda").onclick=$("#exPreda2").onclick=exPreda;
}
function exPreda(){const st=S.ex;clearInterval(exTimer);st.done=true;st.s.forEach((bi,k)=>{const s=EX.banca[bi];
  if(s.mc){const sel=new Set((st.mc&&st.mc[k])||[]);s.mc.ok.forEach((i,j)=>{st.bif[k+"_"+j]=sel.has(i)});return}
  exRows(s).forEach((r,j)=>{st.bif[k+"_"+j]=sugerat(r.t,(r.ci>=0?st.a[k+"_"+r.ci]:st.a[k])||"")})});save();window.scrollTo(0,0);exCorectare()}
function exScor(){const st=S.ex;let tot=1;const per=st.s.map((bi,k)=>{const p=exScorSub(st,k);tot+=p;return p});return {tot,per}}
function exCorectare(){
 const st=S.ex,{tot,per}=exScor();
 $("#ex").innerHTML=`<div class="box" style="position:sticky;top:var(--hh,64px);z-index:3;margin-bottom:14px"><div class="row" style="justify-content:space-between"><b>Corectare – ${esc(st.v)}</b><span>Nota: <b class="big" style="font-size:30px" id="exNota">${fmt2(tot)}</b></span><button id="exSalv">Salvează nota</button></div><p class="muted" style="margin:6px 0 0;font-size:14px">Aplicația a bifat elementele pe care le-a recunoscut în răspunsul tău. Verifică fiecare bifă ca un corector: bifează doar ce ai scris corect și complet.</p></div>`+
 st.s.map((bi,k)=>{const s=EX.banca[bi],P=exPts(st,k);
  const head=`<div class="box" style="margin-bottom:12px"><div class="row" style="justify-content:space-between"><span class="lbl">Subiectul nr. ${k+1} · ${esc(srcName(s.src))}${s.ref?", "+esc(s.ref):""}</span><b id="exp${k}">${fmt2(per[k])} / ${fmt2(P)}</b></div>${exEnunt(s)}${s.verif?'<div class="warnbox" style="font-size:14px">Cartea nu este în dosar: baremul este orientativ, verifică formulările în carte.</div>':""}`;
  if(s.mc){const sel=new Set((st.mc&&st.mc[k])||[]),ok=new Set(s.mc.ok);return head+`<div class="lbl">Barem – ${fmt2(s.mc.v||0)} p pentru fiecare variantă corectă; o variantă greșită anulează una corectă</div>`+s.mc.o.map((o,i)=>`<div style="padding:4px 0">${ok.has(i)?'<span class="tag t-ok">corectă</span>':'<span class="tag t-bad">greșită</span>'} ${sel.has(i)?"<b>☑ ":"☐ "}${String.fromCharCode(65+i)} – ${esc(o)}${sel.has(i)?"</b>":""}</div>`).join("")+"</div>"}
  const R=exRows(s),line=(r,j)=>`<label class="chk"><input type="checkbox" data-exb="${k}_${j}" ${st.bif[k+"_"+j]?"checked":""}><span>${esc(r.t)}${r.p!=null?` <span class="muted">(${fmt2(r.p)} p)</span>`:""}</span></label>`;
  if(s.c)return head+s.c.map((c,ci)=>`<h4 style="margin:14px 0 4px">${esc(c.q)} <span class="muted">(${fmt2(c.p)} p)</span></h4><div class="ruled" style="white-space:pre-wrap;margin:6px 0">${esc(st.a[k+"_"+ci]||"(fără răspuns)")}</div><div class="lbl">Barem${c.n?` – oricare ${c.n} elemente`:""}</div>`+R.map((r,j)=>r.ci===ci?line(r,j):"").join("")).join("")+(s.capcane&&s.capcane.length?`<div class="lbl" style="margin-top:12px">Capcane – fapte legale sau justificate, care nu se punctează ca greșeli</div><ul style="margin:4px 0">${s.capcane.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`:"")+"</div>";
  const n=s.n||R.length,v=P/n;
  return head+`<div class="ruled" style="white-space:pre-wrap;margin:8px 0">${esc(st.a[k]||"(fără răspuns)")}</div><div class="lbl">Barem${R.some(r=>r.p!=null)?"":s.n&&s.n<R.length?` – oricare ${n} elemente, câte ${fmt2(v)} p`:` – câte ${fmt2(v)} p pe element`}</div>`+R.map(line).join("")+"</div>"}).join("")+`<div class="row"><button id="exSalv2">Salvează nota</button><button class="ghost" id="exRenunt">Renunță fără salvare</button></div>`;
 $("#exSalv").onclick=$("#exSalv2").onclick=()=>{const {tot}=exScor();S.exIst.push({t:Date.now(),v:st.v,nota:Math.round(tot*100)/100});exRetineGreseli(st);S.ex=null;save();renderEx();window.scrollTo(0,0)};
 $("#exRenunt").onclick=()=>{S.ex=null;save();renderEx()};
}
document.addEventListener("input",e=>{const t=e.target;if(t.dataset.exa!==undefined&&S.ex){S.ex.a[t.dataset.exa]=t.value;save()}});
document.addEventListener("change",e=>{const t=e.target;if(t.dataset.exb!==undefined&&S.ex){S.ex.bif[t.dataset.exb]=t.checked;save();const {tot,per}=exScor();$("#exNota").textContent=fmt2(tot);const k=t.dataset.exb.split("_")[0];$("#exp"+k).textContent=fmt2(per[k])+" / "+fmt2(exPts(S.ex,k))}
 if(t.dataset.exmc!==undefined&&S.ex){const [k,i]=t.dataset.exmc.split("_").map(Number);S.ex.mc=S.ex.mc||{};const a=new Set(S.ex.mc[k]||[]);t.checked?a.add(i):a.delete(i);S.ex.mc[k]=[...a];save()}});

/* ---------- subiecte oficiale (date la concursurile ANP, cu baremul din legea de azi) ---------- */
const OFA=(window.OFICIALE||[]).filter(o=>{const d=docById(o.doc);return d&&d.b.some(b=>b.t==="a"&&b.n===o.art)});
const OFT=(window.OFICIALE_TEXT||[]).filter(o=>o.tip==="speta"||(window.POST||{}).id==="prof");
const ofArt=o=>docById(o.doc).b.find(b=>b.t==="a"&&b.n===o.art);
const ofGet=k=>OFA.find(x=>x.k===k)||OFT.find(x=>x.k===k);
function ofRows(o){
 if(o.tip)return o.barem.map(b=>b.t);
 const lit=litItems({doc:o.doc,art:o.art,alin:o.alin});
 if(lit.length>=2)return lit;
 const P=ofArt(o).p.filter(p=>!p.startsWith("§"));
 if(o.alin){const i=P.findIndex(p=>p.startsWith("("+o.alin+")"));if(i>=0){const r=[P[i]];for(let k=i+1;k<P.length&&!/^\(\d/.test(P[k]);k++)r.push(P[k]);return r}}
 return P}
const ofN=o=>{const R=ofRows(o);return o.nr&&o.nr<R.length?o.nr:R.length};
const ofP=o=>o.p||(o.tip&&o.barem.some(b=>b.p)?Math.round(o.barem.reduce((t,b)=>t+(b.p||0),0)*100)/100:1);
const ofPtsT=o=>o.barem.some(b=>b.p!=null);
function ofScor(o,st){const R=ofRows(o);if(!R.length)return 0;
 if(o.tip&&ofPtsT(o))return Math.min(ofP(o),o.barem.reduce((t,b,j)=>t+(st.bif&&st.bif[j]?(b.p||0):0),0));
 const n=ofN(o),c=R.filter((r,j)=>st.bif&&st.bif[j]).length;return Math.min(n,c)*ofP(o)/n}
const ofOrd=(a,b)=>{const da=LEGI.docs.findIndex(d=>d.id===a.doc),db=LEGI.docs.findIndex(d=>d.id===b.doc);if(da!==db)return da-db;const x=parseInt(a.art),y=parseInt(b.art);return x!==y?x-y:a.art.localeCompare(b.art)};
let ofLim=20,ofDesch=null;
function ofTabs(cat){const n={lege:OFA.length,speta:OFT.filter(o=>o.tip==="speta").length,pedagogie:OFT.filter(o=>o.tip==="pedagogie").length};
 n.harta=OFA.length;
 return `<div class="row" style="gap:8px;margin-bottom:14px;flex-wrap:wrap">${[["harta","Harta subiectelor"],["lege","Din lege"],["speta","Spețe"],["pedagogie","Pedagogie"]].filter(([k])=>n[k]).map(([k,t])=>`<button class="${cat===k?"":"ghost"}" data-ofcat="${k}">${t} (${n[k]})</button>`).join("")}</div>`}
function renderOf(){
 const bx=$("#of");if(!bx)return;S.of=S.of||{};
 S.ofCat=S.ofCat||"lege";if(S.ofCat==="harta")return renderOfH();if(S.ofCat!=="lege")return renderOfT();
 if(!OFA.length){bx.innerHTML='<div class="box">Nu am găsit subiecte oficiale pentru bibliografia acestui post.</div>';return}
 const f=S.ofF||{doc:"",st:"",ord:"frecv",q:""};S.ofF=f;
 const docs=[...new Set(OFA.map(o=>o.doc))].sort((a,b)=>LEGI.docs.findIndex(d=>d.id===a)-LEGI.docs.findIndex(d=>d.id===b));
 const rez=OFA.filter(o=>S.of[o.k]&&S.of[o.k].gata),med=rez.length?rez.reduce((t,o)=>t+ofScor(o,S.of[o.k])/ofP(o),0)/rez.length:0;
 let L=OFA.filter(o=>(!f.doc||o.doc===f.doc)&&(!f.q||norm(o.q+" "+(o.qo||"")).includes(norm(f.q))));
 if(f.st==="nu")L=L.filter(o=>!(S.of[o.k]&&S.of[o.k].gata));
 if(f.st==="slab")L=L.filter(o=>S.of[o.k]&&S.of[o.k].gata&&ofScor(o,S.of[o.k])/ofP(o)<0.75);
 L=L.slice().sort(f.ord==="lege"?ofOrd:(a,b)=>b.n-a.n||ofOrd(a,b));
 bx.innerHTML=`${ofTabs("lege")}<div class="grid" style="margin-bottom:16px">
  <div class="box"><h3>Ce sunt</h3><p style="margin:0 0 6px">Subiecte date efectiv de ANP la concursuri (modelele cu barem publicate pe anp.gov.ro), alese doar pe cele a căror materie e în bibliografia ta. Lângă fiecare vezi de câte ori a fost dat.</p><p class="muted" style="margin:0;font-size:14px">Cerința e cea oficială. Baremul e luat din textul de azi al legii, din dosarul tău. Unde subiectul cita o lege abrogată (de exemplu Legea 293/2004, înlocuită de Legea 145/2019), cerința e actualizată și vezi formularea originală.</p></div>
  <div class="box"><h3>Progresul tău</h3><p style="margin:0"><b class="big" style="font-size:30px">${rez.length}</b> / ${OFA.length} subiecte rezolvate</p><p class="muted" style="margin:6px 0 0">${rez.length?`Media: ${Math.round(med*100)}% din punctaj`:"Încă niciun subiect rezolvat."}</p></div></div>
 <div class="box" style="margin-bottom:14px"><div class="row" style="gap:10px;flex-wrap:wrap">
  <label>Actul <select id="ofDoc"><option value="">Toate (${OFA.length})</option>${docs.map(d=>`<option value="${d}" ${f.doc===d?"selected":""}>${esc(numeDoc(d))} (${OFA.filter(o=>o.doc===d).length})</option>`).join("")}</select></label>
  <label>Arată <select id="ofSt"><option value="">toate</option><option value="nu" ${f.st==="nu"?"selected":""}>nerezolvate</option><option value="slab" ${f.st==="slab"?"selected":""}>sub 75% la rezolvare</option></select></label>
  <label>Ordine <select id="ofOrd"><option value="frecv">cele mai des date întâi</option><option value="lege" ${f.ord==="lege"?"selected":""}>ordinea din lege</option></select></label>
  <input id="ofQ" type="search" placeholder="Caută în cerințe" value="${esc(f.q)}" style="flex:1;min-width:160px">
  <button class="ghost" id="ofRnd">Un subiect la întâmplare</button></div>
  <p class="muted" style="margin:8px 0 0;font-size:14px">${L.length} subiecte</p></div>
 <div id="ofList">${L.slice(0,ofLim).map(ofCard).join("")}</div>
 ${L.length>ofLim?`<button class="ghost" id="ofMai">Arată încă ${Math.min(20,L.length-ofLim)}</button>`:""}`;
 const set=(k,v)=>{f[k]=v;ofLim=20;save();renderOf()};
 $("#ofDoc").onchange=e=>set("doc",e.target.value);$("#ofSt").onchange=e=>set("st",e.target.value);$("#ofOrd").onchange=e=>set("ord",e.target.value);
 $("#ofQ").onchange=e=>set("q",e.target.value.trim());
 if($("#ofMai"))$("#ofMai").onclick=()=>{ofLim+=20;renderOf()};
 $("#ofRnd").onclick=()=>{const P=L.filter(o=>!(S.of[o.k]&&S.of[o.k].gata));const A=P.length?P:L;if(!A.length)return;const o=A[Math.floor(Math.random()*A.length)];ofDesch=o.k;
  const i=L.indexOf(o);if(i>=ofLim)ofLim=i+1;renderOf();const el=document.getElementById("of-"+o.k.replace(/\W/g,"_"));if(el)el.scrollIntoView({block:"start"})};
}
const VECHI=/293\/2004|275\/2006|1897\/2006|2199\/C?\/?2011|433\/C?\/?2010/;
function renderOfT(){
 const bx=$("#of"),cat=S.ofCat,f=S.ofTF=S.ofTF||{st:"",q:""};
 const T=OFT.filter(o=>o.tip===cat),rez=T.filter(o=>S.of[o.k]&&S.of[o.k].gata);
 let L=T.filter(o=>!f.q||norm(o.enunt+" "+o.post).includes(norm(f.q)));
 if(f.st==="nu")L=L.filter(o=>!(S.of[o.k]&&S.of[o.k].gata));
 bx.innerHTML=ofTabs(cat)+`<div class="grid" style="margin-bottom:16px"><div class="box"><h3>${cat==="speta"?"Spețe":"Pedagogie"} din modelele ANP</h3><p style="margin:0 0 6px">${cat==="speta"?"Spețele date la concursurile ANP":"Subiectele de pedagogie date la concursurile ANP"}, transcrise exact cum sunt în modelele publicate pe anp.gov.ro: enunțul și baremul oficial, neschimbate.</p><p class="muted" style="margin:0;font-size:14px">Unele sunt din anii în care erau în vigoare acte abrogate între timp (Legea 293/2004, OMJ 2199/C/2011). Le-am lăsat așa, dar sunt marcate, ca să știi că baremul poate să nu mai corespundă legii de azi.</p></div>
 <div class="box"><h3>Progresul tău</h3><p style="margin:0"><b class="big" style="font-size:30px">${rez.length}</b> / ${T.length} rezolvate</p></div></div>
 <div class="box" style="margin-bottom:14px"><div class="row" style="gap:10px;flex-wrap:wrap"><label>Arată <select id="ofTSt"><option value="">toate</option><option value="nu" ${f.st==="nu"?"selected":""}>nerezolvate</option></select></label><input id="ofTQ" type="search" placeholder="Caută în enunțuri" value="${esc(f.q)}" style="flex:1;min-width:160px"><button class="ghost" id="ofTRnd">Un subiect la întâmplare</button></div><p class="muted" style="margin:8px 0 0;font-size:14px">${L.length} subiecte</p></div>
 <div id="ofList">${L.slice(0,ofLim).map(ofCard).join("")}</div>${L.length>ofLim?`<button class="ghost" id="ofMai">Arată încă ${Math.min(20,L.length-ofLim)}</button>`:""}`;
 $("#ofTSt").onchange=e=>{f.st=e.target.value;ofLim=20;save();renderOf()};$("#ofTQ").onchange=e=>{f.q=e.target.value.trim();ofLim=20;save();renderOf()};
 if($("#ofMai"))$("#ofMai").onclick=()=>{ofLim+=20;renderOf()};
 $("#ofTRnd").onclick=()=>{const P=L.filter(o=>!(S.of[o.k]&&S.of[o.k].gata));const A=P.length?P:L;if(!A.length)return;const o=A[Math.floor(Math.random()*A.length)];ofDesch=o.k;const i=L.indexOf(o);if(i>=ofLim)ofLim=i+1;renderOf();const el=document.getElementById("of-"+o.k.replace(/\W/g,"_"));if(el)el.scrollIntoView({block:"start"})};
}
function ofCard(o){
 const st=S.of[o.k]||{},id=o.k.replace(/\W/g,"_"),open=ofDesch===o.k,R=ofRows(o),n=ofN(o),v=ofP(o)/n;
 const sc=st.gata?ofScor(o,st):null;
 let h;
 if(o.tip){const vechi=(o.acte||[]).filter(x=>VECHI.test(x.replace(/\s/g,"")));
  h=`<div class="box" id="of-${id}" style="margin-bottom:12px"><div class="row" style="justify-content:space-between;gap:8px"><span class="lbl">${o.tip==="speta"?"Speță":"Pedagogie"} · ${esc(o.post)} · subiectul ${o.nr} · ${o.p?fmt2(ofP(o))+" "+(ofP(o)===1?"punct":"puncte"):"punctaj nespecificat"}</span>${st.gata&&R.length?`<span class="tag ${sc/ofP(o)>=0.75?"t-ok":"t-warn"}">${fmt2(sc)} / ${fmt2(ofP(o))}</span>`:st.gata?'<span class="tag t-ok">rezolvat</span>':""}</div>
  ${vechi.length?`<div class="warnbox" style="font-size:14px;margin:6px 0">Citează ${esc(vechi.join(", "))}, abrogat(e) între timp. Baremul e cel oficial de atunci.</div>`:""}
  <div class="exQ" style="font-weight:600;margin:6px 0;white-space:pre-wrap">${esc(o.enunt)}</div><p class="muted" style="font-size:13px;margin:0 0 6px">Model ANP: ${esc(o.m)}</p>`}
 else h=`<div class="box" id="of-${id}" style="margin-bottom:12px"><div class="row" style="justify-content:space-between;gap:8px"><span class="lbl">${esc(numeDoc(o.doc))}, art. ${supN(o.art)}${o.alin?` alin. (${esc(o.alin)})`:""} · dat în ${o.n} ${o.n===1?"concurs":"concursuri"} · ${fmt2(ofP(o))} ${ofP(o)===1?"punct":"puncte"}</span>${st.gata?`<span class="tag ${sc/ofP(o)>=0.75?"t-ok":"t-warn"}">${fmt2(sc)} / ${fmt2(ofP(o))}</span>`:""}</div>
 <div class="exQ" style="font-weight:600;margin:6px 0">${esc(o.q)}</div>`;
 if(o.qo)h+=`<details style="margin:4px 0 8px"><summary class="muted" style="font-size:14px">Formularea originală${o.old?` (cita ${esc(o.old)})`:""}</summary><p class="muted" style="font-size:14px;margin:6px 0 0">${esc(o.qo)}</p></details>`;
 if(!open)return h+`<button data-ofopen="${esc(o.k)}">${st.gata?"Rezolvă din nou":"Rezolvă"}</button></div>`;
 h+=`<textarea data-ofa="${esc(o.k)}" rows="6" style="width:100%;margin:6px 0" placeholder="Scrie răspunsul aici, ca la proba scrisă" ${st.bar?"readonly":""}>${esc(st.a||"")}</textarea>`;
 if(!st.bar)return h+`<div class="row"><button data-ofbar="${esc(o.k)}">Vezi baremul</button><button class="ghost" data-ofinch="${esc(o.k)}">Închide</button></div></div>`;
 if(o.tip){
  if(!R.length)return h+`<div class="warnbox" style="font-size:14px">Modelul publicat nu are barem pentru acest subiect. Compară răspunsul cu legea și cu bibliografia.</div><div class="row"><button data-ofsalv="${esc(o.k)}">Marchează rezolvat</button><button class="ghost" data-ofreia="${esc(o.k)}">Reia de la zero</button></div></div>`;
  const pt=ofPtsT(o);
  return h+`<div class="lbl" style="margin-top:8px">Barem oficial ${pt?"":`– câte ${fmt2(ofP(o)/R.length)} p pe element`} <span id="ofs-${id}" style="float:right">${fmt2(ofScor(o,st))} / ${fmt2(ofP(o))}</span></div>${o.baremNota?`<p class="muted" style="font-size:14px;margin:4px 0;white-space:pre-wrap">${esc(o.baremNota)}</p>`:""}<p class="muted" style="font-size:14px;margin:4px 0">Bifează elementele pe care le-ai atins în răspuns.</p>`+
  o.barem.map((b,j)=>`<label class="chk"><input type="checkbox" data-ofb="${esc(o.k)}|${j}" ${st.bif&&st.bif[j]?"checked":""}><span style="white-space:pre-wrap">${esc(b.t)}${b.p!=null?` <span class="muted">(${fmt2(b.p)} p)</span>`:""}</span></label>`).join("")+
  `<div class="row" style="margin-top:8px"><button data-ofsalv="${esc(o.k)}">Salvează punctajul</button><button class="ghost" data-ofreia="${esc(o.k)}">Reia de la zero</button></div></div>`}
 h+=`<div class="lbl" style="margin-top:8px">Barem – ${n<R.length?`oricare ${n} elemente, câte ${fmt2(v)} p`:`câte ${fmt2(v)} p pe element`} <span id="ofs-${id}" style="float:right">${fmt2(ofScor(o,st))} / ${fmt2(ofP(o))}</span></div>
 <p class="muted" style="font-size:14px;margin:4px 0">Aplicația a bifat ce a recunoscut în răspuns. Corectează bifele ca un corector.</p>`+
 R.map((r,j)=>`<label class="chk"><input type="checkbox" data-ofb="${esc(o.k)}|${j}" ${st.bif&&st.bif[j]?"checked":""}><span>${esc(r)}</span></label>`).join("")+
 `<p style="margin:8px 0"><a href="#citeste" data-goto="${esc(o.doc)}|${esc(o.art)}">Deschide articolul în lege</a></p><div class="row"><button data-ofsalv="${esc(o.k)}">Salvează punctajul</button><button class="ghost" data-ofreia="${esc(o.k)}">Reia de la zero</button></div></div>`;
 return h}
document.addEventListener("click",e=>{const c=e.target.closest("[data-ofcat]");if(c){S.ofCat=c.dataset.ofcat;ofLim=20;ofDesch=null;save();renderOf();return}});
document.addEventListener("click",e=>{const t=e.target.closest("[data-ofopen],[data-ofbar],[data-ofinch],[data-ofsalv],[data-ofreia]");if(!t)return;S.of=S.of||{};
 const k=t.dataset.ofopen||t.dataset.ofbar||t.dataset.ofinch||t.dataset.ofsalv||t.dataset.ofreia,o=ofGet(k);if(!o)return;
 const st=S.of[k]=S.of[k]||{};
 if(t.dataset.ofopen){ofDesch=k;if(st.gata){st.a="";st.bar=false;st.bif={};st.gata=false}}
 if(t.dataset.ofinch)ofDesch=null;
 if(t.dataset.ofbar){st.bar=true;st.bif={};ofRows(o).forEach((r,j)=>{if(sugerat(r,st.a||""))st.bif[j]=true})}
 if(t.dataset.ofsalv){st.gata=true;st.t=Date.now();st.sc=ofScor(o,st);ofDesch=null}
 if(t.dataset.ofreia){st.a="";st.bar=false;st.bif={};st.gata=false}
 save();renderOf();const el=document.getElementById("of-"+k.replace(/\W/g,"_"));if(el)el.scrollIntoView({block:"nearest"})});
document.addEventListener("input",e=>{const t=e.target;if(t.dataset.ofa!==undefined){S.of=S.of||{};(S.of[t.dataset.ofa]=S.of[t.dataset.ofa]||{}).a=t.value;save()}});
document.addEventListener("change",e=>{const t=e.target;if(t.dataset.ofb===undefined)return;const [k,j]=t.dataset.ofb.split("|"),o=ofGet(k),st=S.of[k];if(!o||!st)return;st.bif=st.bif||{};st.bif[j]=t.checked;save();
 const s=$("#ofs-"+k.replace(/\W/g,"_"));if(s)s.textContent=fmt2(ofScor(o,st))+" / "+fmt2(ofP(o))});

/* ---------- harta subiectelor oficiale: articolele, colorate după cât de des au fost date ---------- */
const OFMAX=Math.max(1,...OFA.map(o=>o.n));
const ofNiv=n=>n>=20?4:n>=10?3:n>=4?2:1;
const ofStare=o=>{const st=S.of&&S.of[o.k];if(!st||!st.gata)return "";return ofScor(o,st)/ofP(o)>=0.75?"ok":"sl"};
function renderOfH(){
 const bx=$("#of");S.of=S.of||{};
 const docs=LEGI.docs.filter(d=>OFA.some(o=>o.doc===d.id));
 const top=OFA.slice().sort((a,b)=>b.n-a.n||ofOrd(a,b)).slice(0,20),topR=top.filter(o=>ofStare(o)==="ok").length;
 bx.innerHTML=ofTabs("harta")+`<div class="grid" style="margin-bottom:16px">
  <div class="box"><h3>Ce arată harta</h3><p style="margin:0 0 6px">Fiecare articol din bibliografia ta din care ANP a dat subiecte, colorat după câte concursuri l-au cerut. Cu cât e mai închis, cu atât a fost dat mai des. Apasă pe articol ca să rezolvi subiectul.</p>
  <div class="hm" style="margin:6px 0 0"><button class="h1" tabindex="-1">1–3 ori</button><button class="h2" tabindex="-1">4–9</button><button class="h3" tabindex="-1">10–19</button><button class="h4" tabindex="-1">20 sau mai mult</button><button class="ok" tabindex="-1">rezolvat ≥75%</button><button class="sl" tabindex="-1">rezolvat sub 75%</button></div></div>
  <div class="box"><h3>Cele mai date 20</h3><p style="margin:0"><b class="big" style="font-size:30px">${topR}</b> / 20 rezolvate cu cel puțin 75%</p><p class="muted" style="margin:6px 0 0">${topR<20?"Începe cu ele: sunt subiectele cu cele mai mari șanse să reapară.":"Excelent: ai acoperit nucleul subiectelor date."}</p></div></div>
 <div class="box" style="margin-bottom:14px"><div class="lbl">Cele mai date 20</div><ol style="padding-left:22px;margin:8px 0 0;display:grid;gap:4px">${top.map(o=>`<li><a href="#" data-ofmap="${esc(o.k)}">${esc((docById(o.doc)||{}).scurt||o.doc)}, art. ${supN(o.art)}</a> <span class="muted">· ${o.n} concursuri</span> ${ofStare(o)==="ok"?'<span class="tag t-ok">rezolvat</span>':ofStare(o)==="sl"?'<span class="tag t-warn">sub 75%</span>':""}</li>`).join("")}</ol></div>
 ${docs.map(d=>{const L=OFA.filter(o=>o.doc===d.id).sort(ofOrd),tot=L.reduce((t,o)=>t+o.n,0);
  return `<div class="box" style="margin-bottom:12px"><div class="row" style="justify-content:space-between;gap:8px"><b>${esc(d.scurt)}</b><span class="muted" style="font-size:14px">${L.length} articole · ${tot} apariții în concursuri</span></div>
  <div class="hm">${L.map(o=>`<button type="button" class="h${ofNiv(o.n)} ${ofStare(o)}" data-ofmap="${esc(o.k)}" title="${esc(o.q)}">art. ${supN(o.art)}${o.alin?` (${esc(o.alin)})`:""}<small>${o.n}×</small></button>`).join("")}</div></div>`}).join("")}`;
}
document.addEventListener("click",e=>{const t=e.target.closest("[data-ofmap]");if(!t)return;e.preventDefault();const o=ofGet(t.dataset.ofmap);if(!o)return;
 S.ofCat="lege";S.ofF={doc:o.doc,st:"",ord:"frecv",q:""};ofDesch=o.k;ofLim=200;save();if(location.hash!=="#oficiale")location.hash="oficiale";renderOf();
 setTimeout(()=>{const el=document.getElementById("of-"+o.k.replace(/\W/g,"_"));if(el)el.scrollIntoView({block:"start"})},50)});

/* ---------- flashcarduri cu formulările exacte din barem (subiectele oficiale din lege) ---------- */
for(const o of OFA){const R=ofRows(o);if(!R.length)continue;const n=ofN(o);
 CARDS.push({id:"b:"+o.k,s:o.doc,t:"b",q:o.q,go:o.doc+"|"+o.art,ref:`${(docById(o.doc)||{}).scurt||o.doc}, art. ${o.art}${o.alin?` alin. (${o.alin})`:""} · dat în ${o.n} ${o.n===1?"concurs":"concursuri"}`,
  r:(n<R.length?`Barem: oricare ${n} din ${R.length} elemente.\n`:"")+R.map(x=>"• "+x).join("\n")})}

/* ---------- confuzii periculoase: termene și cifre asemănătoare, cu textul exact din lege ---------- */
const cfPar=x=>{const d=docById(x.d),b=d&&d.b.find(b=>b.t==="a"&&b.n===x.a);return b?b.p.find(p=>!p.startsWith("§")&&p.includes(x.f)):null};
const CONF=(window.CONFUZII||[]).filter(g=>g.it.every(cfPar));
const cfMark=x=>{const p=cfPar(x),i=p.indexOf(x.f);return esc(p.slice(0,i))+`<mark class="cfm">${esc(x.f)}</mark>`+esc(p.slice(i+x.f.length))};
for(const g of CONF){const V=[...new Set(g.it.map(x=>x.v))];
 for(const x of g.it){const q=`${x.q}`;GRILE.push({s:"CONF",cf:g.id,cd:x.d,ca:x.a,r:g.t,q,o:V.slice(),a:V.indexOf(x.v),e:`${(docById(x.d)||{}).scurt}, art. ${x.a}: „${x.f}”. Truc: ${g.tr}`});GID.push("g"+hsh("CONF|"+q))}}
function renderConf(){
 const bx=$("#conf");if(!bx)return;
 if(!CONF.length){bx.innerHTML='<div class="box">Nu sunt confuzii pregătite pentru bibliografia acestui post.</div>';return}
 const gr=g=>GRILE.map((x,i)=>i).filter(i=>GRILE[i].cf===g),gres=g=>gr(g).filter(i=>S.q[GID[i]]&&!S.q[GID[i]].ok).length,fac=g=>gr(g).filter(i=>S.q[GID[i]]).length;
 bx.innerHTML=`<div class="box" style="margin-bottom:14px"><p style="margin-top:0">${CONF.length} grupuri de termene și cifre care seamănă și se încurcă ușor la grile și la proba scrisă. Fiecare are textul exact din legea de azi și un truc de memorare.</p>
  <div class="row"><button data-cftest="">Testează-te pe toate (${CONF.reduce((t,g)=>t+g.it.length,0)} întrebări)</button>${CONF.some(g=>gres(g.id))?`<button class="ghost" data-cftest="!">Doar ce ai greșit</button>`:""}</div></div>
 ${CONF.map(g=>{const n=fac(g.id),gr2=gres(g.id);return `<details class="box" style="margin-bottom:10px"><summary><b>${esc(g.t)}</b> ${n?(gr2?`<span class="tag t-warn">${gr2} greșite</span>`:'<span class="tag t-ok">fără greșeli</span>'):""}</summary>
  <p class="muted" style="margin:8px 0">${esc(g.de)}</p>
  <table class="cf"><tbody>${g.it.map(x=>`<tr><td>${esc(x.e)}</td><td><b>${esc(x.v)}</b></td><td style="white-space:nowrap"><a href="#citeste" data-goto="${x.d}|${x.a}">${esc((docById(x.d)||{}).scurt)}, art. ${supN(x.a)}</a></td></tr>`).join("")}</tbody></table>
  <div class="ruled" style="margin:8px 0"><b>Truc:</b> ${esc(g.tr)}</div>
  <details style="margin:6px 0"><summary class="muted">Textul din lege</summary>${g.it.map(x=>`<p style="margin:8px 0;font-size:15px"><span class="muted">${esc((docById(x.d)||{}).scurt)}, art. ${supN(x.a)}:</span> ${cfMark(x)}</p>`).join("")}</details>
  <button class="ghost" data-cftest="${g.id}">Testează grupul</button></details>`}).join("")}`;
}
document.addEventListener("click",e=>{const t=e.target.closest("[data-cftest]");if(!t)return;const v=t.dataset.cftest;
 let l=GRILE.map((g,i)=>i).filter(i=>GRILE[i].s==="CONF"&&(!v||v==="!"||GRILE[i].cf===v));if(v==="!")l=l.filter(i=>S.q[GID[i]]&&!S.q[GID[i]].ok);
 if(!l.length)return;location.hash="grile";setTimeout(()=>startQuiz(shuffle(l),"ant"),60)});

/* ---------- tabloul punctelor slabe: unde pierzi puncte, pe acte și pe articole ---------- */
const artDin=r=>{const m=String(r||"").match(/art\.\s*(\d+(?:\^\d+)?)/);return m?m[1]:null};
function slabeDate(){
 const D={},A={};const d0=id=>D[id]=D[id]||{gr:0,grG:[],of:0,ofS:[],ex:0,fc:0};
 const a0=(doc,art)=>{const k=doc+"|"+art;return A[k]=A[k]||{doc,art,p:0,surse:new Set()}};
 GRILE.forEach((g,i)=>{const r=S.q[GID[i]],doc=g.cd||g.s;if(!r||!docById(doc))return;const x=d0(doc);x.gr++;if(!r.ok){x.grG.push(i);const a=g.ca||artDin(g.r);if(a){const y=a0(doc,a);y.p++;y.surse.add(g.cd?"confuzii":"grile")}}});
 for(const o of OFA){const st=S.of&&S.of[o.k];if(!st||!st.gata)continue;const x=d0(o.doc);x.of++;if(ofScor(o,st)/ofP(o)<0.75){x.ofS.push(o.k);const y=a0(o.doc,o.art);y.p+=2;y.surse.add("subiecte oficiale")}}
 for(const id in S.slabe){const s=EX.banca[BIX[id]];if(!s||!docById(s.src))continue;d0(s.src).ex++;const g=s.gen||(s.gen2&&s.gen2[0]);if(g){const y=a0(g.doc,g.art);y.p+=2;y.surse.add("examen final")}}
 for(const id in S.cards){const st=S.cards[id];if(!st||st.b>1)continue;const c=CARDS.find(c=>c.id===id);if(!c||!docById(c.s))continue;d0(c.s).fc++;
  const a=c.t==="a"?id.split(":").pop():c.t==="b"?(c.go||"").split("|")[1]:artDin(c.ref);if(a){const y=a0(c.s,a);y.p++;y.surse.add("flashcarduri")}}
 return {D,A};
}
function renderSlabe(){
 const bx=$("#slabe");if(!bx)return;const {D,A}=slabeDate();
 const rows=LEGI.docs.map(d=>{const x=D[d.id]||{gr:0,grG:[],of:0,ofS:[],ex:0,fc:0},ar=arts(d),rd=ar.filter(a=>S.read[artId(d.id,a.n)]).length,ofT=OFA.filter(o=>o.doc===d.id).length;
  const prob=x.grG.length+2*x.ofS.length+2*x.ex+x.fc,act=x.gr+x.of+rd;return {d,x,rd,n:ar.length,ofT,prob,act}});
 const neat=rows.filter(r=>!r.act&&r.n);
 const L=rows.filter(r=>r.prob).sort((a,b)=>b.prob-a.prob);
 const OFN=Object.fromEntries(OFA.map(o=>[o.doc+"|"+o.art,o.n]));
 const art=Object.values(A).map(y=>({...y,fr:OFN[y.doc+"|"+y.art]||0})).sort((a,b)=>(b.p+(b.fr?1:0))-(a.p+(a.fr?1:0))||b.fr-a.fr).slice(0,15);
 const ex=(S.exIst||[]).slice(-3),cv=Object.values(S.cv||{}).filter(x=>x&&x.p!=null),cvSl=cv.filter(x=>x.p<7).length;
 const isW={};for(const r of S.isim||[])for(const[k,v]of Object.entries(r.ev||{}))if(v!=="da")isW[k]=(isW[k]||0)+1;
 const I=POST.interviu||PR.interviu,isTop=Object.entries(isW).sort((a,b)=>b[1]-a[1]).slice(0,3);
 const nimic=!L.length&&!art.length;
 bx.innerHTML=`${nimic?`<div class="box" style="margin-bottom:14px"><p style="margin:0">Încă nu am din ce să-ți arăt punctele slabe. Rezolvă grile, subiecte oficiale sau un examen final și revino: aici se adună singure greșelile din toată aplicația.</p></div>`:""}
 ${L.length?`<h2>Pe acte: unde pierzi cele mai multe puncte</h2><div class="scroll"><table class="stack" style="width:100%"><thead><tr><th>Actul</th><th>Citit</th><th>Grile greșite</th><th>Subiecte oficiale sub 75%</th><th>Greșeli la examen</th><th>Carduri „nu știam”</th><th></th></tr></thead><tbody>
  ${L.map(r=>`<tr><td><b>${esc(r.d.scurt)}</b></td><td>${r.n?Math.round(r.rd/r.n*100)+"%":"–"}</td><td>${r.x.grG.length?`<b class="red">${r.x.grG.length}</b> din ${r.x.gr}`:r.x.gr?"0 din "+r.x.gr:"–"}</td><td>${r.x.ofS.length?`<b class="red">${r.x.ofS.length}</b> din ${r.x.of}`:r.x.of?"0 din "+r.x.of:"–"}</td><td>${r.x.ex||"–"}</td><td>${r.x.fc||"–"}</td>
   <td><div class="row" style="gap:6px">${r.x.grG.length?`<button class="ghost" data-slgr="${r.d.id}">Reia grilele greșite</button>`:""}${r.x.ofS.length?`<button class="ghost" data-slof="${r.d.id}">Reia subiectele slabe</button>`:""}</div></td></tr>`).join("")}</tbody></table></div>`:""}
 ${art.length?`<h2>Articolele la care greșești</h2><p class="muted">Ordonate după greșeli; cele date des la concursuri sunt marcate. Deschide articolul, recitește-l, apoi reia exercițiul.</p><ol style="padding-left:22px;display:grid;gap:6px">${art.map(y=>`<li><a href="#citeste" data-goto="${y.doc}|${y.art}">${esc((docById(y.doc)||{}).scurt)}, art. ${supN(y.art)}</a> <span class="muted">· ${[...y.surse].join(", ")}</span>${y.fr?` <span class="tag t-bad">dat în ${y.fr} concursuri</span>`:""}</li>`).join("")}</ol>`:""}
 <h2>Celelalte probe</h2><div class="grid" style="text-align:left">
  <div class="box"><h3>Examen final</h3><p style="margin:0">${ex.length?"Ultimele note: "+ex.map(e=>fmt2(e.nota)).join(", "):"Încă niciun examen final."}</p>${S.slabe&&Object.keys(S.slabe).length?`<p class="muted" style="margin:6px 0 0">${Object.keys(S.slabe).length} subiecte de reluat (intră și în flashcarduri, la „Greșeli din examenul final”).</p>`:""}</div>
  <div class="box"><h3>Proba la calculator</h3><p style="margin:0">${cv.length?`${cv.length} exerciții verificate, ${cvSl?`<b class="red">${cvSl} sub 7 din 10</b>`:"toate cu cel puțin 7 din 10"}.`:"Încă niciun exercițiu verificat automat."}</p><p style="margin:6px 0 0"><a href="#calculator">Deschide proba la calculator</a></p></div>
  <div class="box"><h3>Interviul</h3><p style="margin:0">${isTop.length&&I?"De lucrat: "+isTop.map(([k,v])=>esc((I.cerinte[k]||{}).n||"")+` (${v}×)`).join(", ")+".":(S.isim||[]).length?"Toate cerințele convingătoare la simulări.":"Încă nicio simulare de interviu."}</p><p style="margin:6px 0 0"><a href="#interviu">Deschide interviul</a></p></div>
  ${CONF.length?`<div class="box"><h3>Confuziile periculoase</h3><p style="margin:0">${(()=>{const l=GRILE.map((g,i)=>i).filter(i=>GRILE[i].s==="CONF"&&S.q[GID[i]]),g=l.filter(i=>!S.q[GID[i]].ok).length;return l.length?`${g} greșite din ${l.length} încercate.`:"Încă netestate."})()}</p><p style="margin:6px 0 0"><a href="#confuzii">Deschide confuziile</a></p></div>`:""}</div>
 ${neat.length?`<h2>Neatinse încă</h2><p>Nu ai citit, nici exersat nimic din: ${neat.map(r=>`<a href="#citeste" data-goto="${r.d.id}|${(arts(r.d)[0]||{}).n||1}">${esc(r.d.scurt)}</a>`).join(", ")}.</p>`:""}`;
}
document.addEventListener("click",e=>{const t=e.target.closest("[data-slgr],[data-slof]");if(!t)return;
 if(t.dataset.slgr){const l=(slabeDate().D[t.dataset.slgr]||{grG:[]}).grG;if(!l.length)return;location.hash="grile";setTimeout(()=>startQuiz(shuffle(l),"ant"),60)}
 else{S.ofCat="lege";S.ofF={doc:t.dataset.slof,st:"slab",ord:"frecv",q:""};ofLim=20;ofDesch=null;save();location.hash="oficiale"}});

/* ---------- greșeli din examen -> flashcarduri ---------- */
function syncExCards(){
 for(let i=CARDS.length-1;i>=0;i--)if(CARDS[i].t==="x")CARDS.splice(i,1);
 for(const id in S.slabe){const bi=BIX[id];const s=EX.banca[bi];if(!s)continue;const I=exItems(s),m=new Set(S.slabe[id].miss);
  const g=s.gen||(s.gen2&&s.gen2[0]);CARDS.push({id:"x:"+id,s:s.src,t:"x",q:s.q,go:g?g.doc+"|"+g.art:"",ref:`${srcName(s.src)}, ${s.ref}`,r:I.map((it,j)=>(m.has(j)?"✗ ":"✓ ")+it).join("\n")})}
}
function exRetineGreseli(st){
 st.s.forEach((bi,k)=>{const s=EX.banca[bi],I=exItems(s),n=s.c?I.length:s.n||I.length,id=BID[bi];const bif=I.map((_,j)=>!!st.bif[k+"_"+j]);
  if(bif.filter(Boolean).length>=n){if(S.slabe[id]){delete S.slabe[id];delete S.cards["x:"+id]}}
  else{S.slabe[id]={miss:I.map((_,j)=>j).filter(j=>!bif[j]),t:Date.now()};delete S.cards["x:"+id]}});
 syncExCards();fcSurse();
}

/* ---------- plan de studiu ---------- */
const ORDINE=POST.ordine||LEGI.docs.map(d=>d.id);
const zileIntre=(a,b)=>Math.round((b-a)/ZI);
const dKey=t=>{const d=new Date(t);return d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate()};
const zz=t=>new Date(t).toLocaleDateString("ro-RO",{day:"2-digit",month:"2-digit"});
function unitati(){
 const law=[],ped=[];
 for(const id of ORDINE){const d=docById(id);if(!d)continue;for(const a of arts(d)){const txt=a.p.filter(p=>!p.startsWith("§"));if(!txt.length||/^Abrogat/.test(txt[0]))continue;law.push({id:artId(id,a.n),doc:id,n:a.n})}}
 for(const R of REZ)R.sectiuni.forEach((x,i)=>ped.push({id:R.id+":"+i,doc:R.id,i,h:x.h}));
 return {law,ped};
}
function ped0(){const {ped}=unitati();return ped.find(u=>!S.ped[u.id])}
function planAzi(){
 const key=dKey(Date.now());
 if(S.plan&&S.plan.d===key)return S.plan;
 const {law,ped}=unitati(), L=law.filter(u=>!S.read[u.id]), P=ped.filter(u=>!S.ped[u.id]);
 const zr=zileIntre(zi(),FINAL_CITIRE.getTime());
 // capitolele de carte sunt mari: le împart uniform față de ziua în care ai început planul
 if(!S.planStart)S.planStart=zi();
 const D=Math.max(1,zileIntre(S.planStart,FINAL_CITIRE.getTime())), k=zileIntre(S.planStart,zi());
 const tinta=Math.ceil(ped.length*(k+1)/D), facute=ped.length-P.length, qP=zr>0?Math.max(0,Math.min(P.length,tinta-facute)):0;
 S.plan={d:key,recap:zr<=0,law:zr>0?L.slice(0,Math.ceil(L.length/zr)).map(u=>u.id):[],ped:P.slice(0,qP).map(u=>u.id)};
 save();return S.plan;
}
function grupeaza(ids){const g=[];for(const id of ids){const [doc,n]=id.split(":");const last=g[g.length-1];if(last&&last.doc===doc)last.n.push(n);else g.push({doc,n:[n]})}return g}
const numeDoc=id=>(docById(id)||{}).scurt||(REZ.find(r=>r.id===id)||{}).titlu||id;
function renderAzi(el){
 const P=planAzi(),now=zi();
 const dueC=CARDS.filter(c=>S.cards[c.id]&&cardSt(c.id).due<=now).length, nX=Object.keys(S.slabe).length;
 const sat=new Date().getDay()===6, zLa=zileIntre(now,PRIMA_PROBA.getTime());
 const li=[];
 for(const g of grupeaza(P.law)){const dn=g.n.filter(n=>S.read[g.doc+":"+n]).length;const prim=g.n.find(n=>!S.read[g.doc+":"+n])||g.n[0];
  li.push(`<li class="${dn===g.n.length?"muted":""}">${dn===g.n.length?"✓ ":""}<b>Citește ${esc(numeDoc(g.doc))}</b>, art. ${supN(g.n[0])}${g.n.length>1?"–"+supN(g.n[g.n.length-1]):""} <span class="muted">(${dn}/${g.n.length} bifate)</span> · <a href="#citeste" data-goto="${g.doc}|${prim}">deschide</a></li>`)}
 for(const id of P.ped){const [doc,i]=id.split(":");const R=REZ.find(r=>r.id===doc);const h=R?R.sectiuni[i].h:id;const dn=!!S.ped[id];
  li.push(`<li class="${dn?"muted":""}">${dn?"✓ ":""}<b>${esc((POST.rezScurt||{})[doc]||doc)}</b> – ${esc(h)} <span class="muted">(${(POST.rezLipsa||[]).includes(doc)?"cartea nu e în dosar":"citește în carte, apoi bifează la rezumat"})</span> · <a href="#citeste" data-goto="${doc}|${i}">rezumat</a></li>`)}
 if(!P.recap&&!P.ped.length){const R0=ped0();if(R0)li.push(`<li class="muted">Următorul capitol de carte (${esc(R0.h)}) vine în plan în zilele următoare; citește-l mai devreme dacă ai timp.</li>`)}
 if(P.recap)li.push(`<li><b>Recapitulare:</b> ${zLa%2?"dă un examen final complet":"lucrează greșelile din examen și grilele greșite"}.</li>`);
 li.push(`<li><b>Flashcarduri:</b> ${dueC} de repetat + până la 20 noi · <a href="#carduri">deschide</a></li>`);
 if(nX)li.push(`<li><b>Recapitulează ${nX===1?"un subiect":nX+" subiecte"}</b> la care ai pierdut puncte la examen · <a href="#carduri" data-fctip="x">deschide</a></li>`);
 if(!P.recap)li.push(sat?`<li><b>Azi e sâmbătă: dă un examen final complet</b> (3 ore) · <a href="#examen">începe</a></li>`:`<li class="muted">Examen final de probă: sâmbătă (${zz(now+((6-new Date().getDay()+7)%7)*ZI)})</li>`);
 el.innerHTML=`<div class="row" style="justify-content:space-between"><h2 style="margin:0">Azi, ${new Date().toLocaleDateString("ro-RO",{weekday:"long",day:"numeric",month:"long"})}</h2><span class="muted">${zLa>0?zLa+" zile până la prima probă":""}</span></div><ul style="margin:10px 0 0;padding-left:20px;display:grid;gap:6px">${li.join("")}</ul>`;
}
function renderPlan(){
 renderAzi($("#azi2"));
 const {law,ped}=unitati(), L=law.filter(u=>!S.read[u.id]), Pd=ped.filter(u=>!S.ped[u.id]);
 const zr=Math.max(0,zileIntre(zi(),FINAL_CITIRE.getTime()));
 let html=(POST.primaProba?"":`<div class="box" style="margin-bottom:18px"><label for="tinta"><b>Data primei probe, pentru plan</b></label><div class="row" style="margin-top:6px"><input type="date" id="tinta" value="${valTinta()}" style="width:auto">${EST?`<button type="button" class="ghost" data-tpre="medie">Media: ${dLung(EST.medie)}</button><button type="button" class="ghost" data-tpre="devreme">Cea mai devreme plauzibilă: ${dLung(EST.devreme)}</button>${S.tinta?`<button type="button" class="ghost" data-tpre="est">Urmează estimarea</button>`:""}`:""}</div><p class="muted" style="margin:8px 0 0">${EST?`ANP nu a publicat încă data; anunțul spune doar „nu mai devreme de ${dLung(EST.minim)}”. Implicit, planul ține de data medie din concursurile anterioare (<a href="#concurs">vezi calculul</a>). Dacă vrei să fii gata mai devreme, alege „cea mai devreme plauzibilă”. Când apare calendarul oficial, pune data din el.`:`Nu există încă un concurs anunțat pentru acest post. Alege o dată (implicit: peste 60 de zile); planul se recalculează.`}</p></div>`)+`<div class="grid" style="margin-bottom:18px"><div class="box"><div class="lbl">Articole rămase de citit</div><div class="big">${L.length}<small>din ${law.length}</small></div></div>${ped.length?`<div class="box"><div class="lbl">Capitole de carte rămase</div><div class="big">${Pd.length}<small>din ${ped.length}</small></div></div>`:""}<div class="box"><div class="lbl">Ritm necesar</div><div class="big">${zr?Math.ceil(L.length/zr):0}<small>art./zi</small></div></div></div>`;
 if(zr>0){
  const qL=Math.ceil(L.length/zr)||0,sapt=[];let iL=0,iP=0;
  for(let k=0;k<zr;k++){const t=zi()+k*ZI,d=new Date(t);const wk=k===0||d.getDay()===1?sapt.push({de:t,pana:t,law:[],ped:[]}):0;const w=sapt[sapt.length-1];w.pana=t;w.law.push(...L.slice(iL,iL+qL));const pn=Math.ceil(Pd.length*(k+1)/zr);w.ped.push(...Pd.slice(iP,pn));iL+=qL;iP=Math.max(iP,pn)}
  html+=`<h2>Calendarul citirii</h2><div class="scroll"><table class="stack"><thead><tr><th>Săptămâna</th><th>Legislație</th>${ped.length?"<th>Pedagogie</th>":""}</tr></thead><tbody>`+
  sapt.map(w=>`<tr><td class="n">${zz(w.de)}–${zz(w.pana)}</td><td>${grupeaza(w.law.map(u=>u.id)).map(g=>`${esc(numeDoc(g.doc))} art. ${supN(g.n[0])}–${supN(g.n[g.n.length-1])}`).join("; ")||'<span class="muted">—</span>'}</td>${ped.length?`<td>${w.ped.map(u=>esc((POST.rezScurt||{})[u.doc]||u.doc)+": "+esc(u.h)).join("; ")||'<span class="muted">—</span>'}</td>`:""}</tr>`).join("")+
  `<tr><td class="n">${zz(FINAL_CITIRE.getTime())}–${zz(PRIMA_PROBA.getTime()-ZI)}</td><td colspan="${ped.length?2:1}"><b>Recapitulare:</b> examene finale din două în două zile, greșelile din examen, grile greșite, flashcarduri.</td></tr></tbody></table></div>`;
 }
 $("#plan").innerHTML=html;
 const ti=$("#tinta");if(ti)ti.onchange=()=>{setTinta(ti.value);renderPlan()};
 $$("[data-tpre]").forEach(b=>b.onclick=()=>{if(b.dataset.tpre==="est"){delete S.tinta;S.plan=null;PRIMA_PROBA=EST.medie;FINAL_CITIRE=new Date(PRIMA_PROBA.getTime()-10*864e5);save()}else setTinta(isoZi(EST[b.dataset.tpre]));renderPlan()});
}
document.addEventListener("click",e=>{
 const g=e.target.closest("[data-goto]");if(g){e.preventDefault();const [doc,n]=g.dataset.goto.split("|");cur=doc;sinView=false;$("#q").value="";if($("#qStea"))$("#qStea").value="0";if(location.hash!=="#citeste")location.hash="citeste";else renderCiteste();setTimeout(()=>{renderCiteste();const el=document.getElementById("a-"+doc+"-"+n.replace("^","_"));if(el)el.scrollIntoView({block:"start"})},80)}
 const f=e.target.closest("[data-fctip]");if(f){$("#fcTip").value=f.dataset.fctip;fcCur=null;setTimeout(fcNext,60)}
});
document.addEventListener("change",e=>{const t=e.target;if(t.dataset.ped!==undefined){S.ped[t.dataset.ped]=t.checked;if(!t.checked)delete S.ped[t.dataset.ped];save()}});

/* ---------- surse în liste ---------- */
const optSurse=extra=>`<option value="toate">Toate sursele</option>`+(COM.size?`<option value="COMUN">Materia comună (și pentru ${NUME2})</option>`:"")+SURSE.filter(s=>extra(s.id)).map(s=>`<option value="${s.id}">${esc(s.nume)}</option>`).join("");
const fcSurse=()=>{const v=$("#fcSrc").value;$("#fcSrc").innerHTML=optSurse(id=>CARDS.some(c=>c.s===id));if([...$("#fcSrc").options].some(o=>o.value===v))$("#fcSrc").value=v};fcSurse();
/* grilele din lecțiile de legislație intră în exersare (sursa „LEC”), cu răspunsuri multiple */
{const pl=t=>String(t||"").replace(/\*\*/g,"").replace(/\[\[([^\]]+)\]\]/g,(m,k)=>"("+k.split(/\s*;\s*/).map(x=>{const [d,n]=x.split(":");return `art. ${n||""} din ${(docById(d)||{}).scurt||d}`}).join("; ")+")");
 for(const L of window.LECTII||[])for(const g of L.grile||[]){const x={s:"LEC",r:"Lecția "+L.nr,q:pl(g.q),o:g.o.map(pl),a:g.a.length===1?g.a[0]:g.a.slice(),e:pl(g.e)+` (Grilă din lecția ${L.nr}: ${pl(L.titlu)}.)`,lec:L.nr};GRILE.push(x);GID.push("g"+hsh("LEC|"+x.q))}}
$("#grSrc").innerHTML=optSurse(id=>GRILE.some(g=>g.s===id))+(GRILE.some(g=>g.s==="LEC")?`<option value="LEC">Grilele din lecții</option>`:"")+(GRILE.some(g=>g.s==="CONF")?`<option value="CONF">Confuziile periculoase</option>`:"")+(GRILE.some(g=>g.s==="CONC")?`<option value="CONC">Despre concurs</option>`:"");simEticheta();
document.addEventListener("click",e=>{const b=e.target.closest("[data-lecgr]");if(!b)return;e.preventDefault();const n=+b.dataset.lecgr,l=GRILE.map((g,i)=>i).filter(i=>GRILE[i].lec===n);if(!l.length)return;location.hash="grile";setTimeout(()=>startQuiz(l,"ant"),60)});
$("#fcSrc").onchange=$("#fcTip").onchange=fcNext;

/* ---------- testarea psihologică: exerciții de încălzire (generate, nu testele ANP) ---------- */
const PSI={
 bar:{t:"Atenție: barare",dur:90,d:"Un tabel de litere asemănătoare. Atinge toate literele-țintă, rând cu rând, de la stânga la dreapta. Contează și viteza, și greșelile."},
 sir:{t:"Șiruri de numere",dur:300,d:"10 șiruri. Găsește regula și alege numărul care urmează."},
 calc:{t:"Calcul mental",dur:120,d:"Cât mai multe operații corecte în 2 minute. Scrii rezultatul și apeși Enter."},
 rot:{t:"Rotirea figurilor",dur:240,d:"10 itemi. Alege figura care este modelul doar rotit, nu oglindit.",grup:"fig"}};
PSI.bar.grup="aten";PSI.sir.grup="num";PSI.calc.grup="num";Object.assign(PSI,window.PSIHO_TIPURI||{});
const PSIGR=[["fig","Figuri și spațiu"],["aten","Atenție, viteză și memorie"],["num","Numeric"],["verb","Verbal"],["pers","Personalitate, autocunoaștere și situații (fără cronometru)"]];
const psiGen=k=>!!(PSI[k]&&PSI[k].gen);
let PX=null,PXt=null;
const ri=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const psiIst=k=>(S.psi&&S.psi[k])||[];
function psiTimp(){if(!PX||!PX.end)return"";const r=Math.max(0,Math.ceil((PX.end-Date.now())/1000));return`${Math.floor(r/60)}:${String(r%60).padStart(2,"0")}`}
function psiTick(){clearInterval(PXt);PXt=setInterval(()=>{if(!PX||location.hash!=="#psihologic"){clearInterval(PXt);return}
 const el=$("#psiT");if(el)el.textContent=psiTimp();if(PX.faza==="mem"){const m=$("#psiMem");const r=Math.max(0,Math.ceil((PX.memEnd-Date.now())/1000));if(m)m.textContent=r;if(r<=0){psiMemGata()}return}if(PX.end&&Date.now()>=PX.end&&!PX.gata){psiGata()}},250)}
function psiMemGata(){if(!PX||PX.faza!=="mem")return;PX.faza="";if(PX.cuTimp)PX.end=Date.now()+PSI[PX.k].dur*1000;renderPsi()}

/* șiruri: regula se cunoaște, deci răspunsul e sigur */
function genSir(){
 const t=ri(0,5);let s=[],ex="";
 if(t===0){const d=ri(2,9),jos=Math.random()<.35,a=jos?ri(70,99):ri(1,30);for(let k=0;k<7;k++)s.push(a+(jos?-1:1)*k*d);ex=`Fiecare termen ${jos?"scade":"crește"} cu ${d}.`}
 if(t===1){const a=ri(1,4),r=ri(2,3);for(let k=0;k<7;k++)s.push(a*r**k);ex=`Fiecare termen se înmulțește cu ${r}.`}
 if(t===2){const a=ri(1,20),d=ri(1,4),inc=ri(1,3);let x=a,dd=d;for(let k=0;k<7;k++){s.push(x);x+=dd;dd+=inc}ex=`Diferențele cresc cu ${inc}: +${d}, +${d+inc}, +${d+2*inc}…`}
 if(t===3){const a=ri(1,10),d1=ri(2,5),b=ri(30,50),d2=ri(1,4);for(let k=0;k<7;k++)s.push(k%2?b-((k-1)/2)*d2:a+(k/2)*d1);ex=`Două șiruri întrețesute: pe pozițiile impare +${d1}, pe cele pare −${d2}.`}
 if(t===4){let x=ri(1,5),y=ri(2,7);s.push(x,y);while(s.length<7){s.push(s[s.length-1]+s[s.length-2])}ex="Fiecare termen este suma celor doi dinaintea lui."}
 if(t===5){const c=ri(1,5);let x=ri(2,6);for(let k=0;k<7;k++){s.push(x);x=k%2?x*2:x+c}ex=`Operațiile alternează: +${c}, apoi ×2.`}
 const ans=s[6],dif=s[6]-s[5];
 const cand=[ans+1,ans-1,ans+2,ans-2,s[5]+(s[5]-s[4]),ans+dif,ans+10,ans-10].filter(x=>x!==ans&&x>=0);
 const o=[ans,...shuffle([...new Set(cand)]).slice(0,3)];
 return{q:s.slice(0,6).join(", ")+", …",o:shuffle(o),a:ans,ex}}

/* figuri: pentomine fără simetrie de oglindire, deci oglinda nu coincide niciodată cu o rotire */
const PENTO=[[[0,0],[0,1],[0,2],[0,3],[1,3]],[[0,0],[0,1],[1,1],[1,2],[1,3]],[[0,0],[1,0],[0,1],[1,1],[0,2]],[[0,1],[1,0],[1,1],[1,2],[1,3]],[[1,0],[2,0],[0,1],[1,1],[1,2]]];
const fNorm=c=>{const mx=Math.min(...c.map(p=>p[0])),my=Math.min(...c.map(p=>p[1]));return c.map(([x,y])=>[x-mx,y-my]).sort((a,b)=>a[0]-b[0]||a[1]-b[1])};
const fRot=(c,n)=>{for(let i=0;i<n;i++)c=c.map(([x,y])=>[-y,x]);return fNorm(c)};
const fMir=c=>fNorm(c.map(([x,y])=>[-x,y]));
function fSvg(c,lbl){const z=18;return`<svg viewBox="-2 -2 ${4*z+4} ${4*z+4}" width="76" height="76" role="img" aria-label="${lbl}">${c.map(([x,y])=>`<rect x="${x*z}" y="${y*z}" width="${z}" height="${z}" fill="currentColor" stroke="var(--bg)" stroke-width="2"/>`).join("")}</svg>`}
function genRot(){
 const b=PENTO[ri(0,PENTO.length-1)],r0=ri(0,3);let r1=ri(0,3);while(r1===r0)r1=ri(0,3);
 const m=fMir(b),rs=shuffle([0,1,2,3]).slice(0,3);
 const o=shuffle([{c:fRot(b,r1),ok:1},...rs.map(r=>({c:fRot(m,r),ok:0}))]);
 return{model:fRot(b,r0),o,a:o.findIndex(x=>x.ok),ex:"Celelalte trei sunt imaginea în oglindă a modelului (rotită), oricât le-ai învârti nu se suprapun peste model."}}

function genCalc(){const t=ri(0,3);let a,b,q,r;
 if(t===0){a=ri(12,89);b=ri(12,89);q=`${a} + ${b}`;r=a+b}
 if(t===1){a=ri(30,99);b=ri(11,a-1);q=`${a} − ${b}`;r=a-b}
 if(t===2){a=ri(3,9);b=ri(6,19);q=`${a} × ${b}`;r=a*b}
 if(t===3){b=ri(3,9);r=ri(4,15);a=b*r;q=`${a} : ${b}`}
 return{q,r}}

function psiStart(k){
 const cuTimp=$("#psiCuTimp")?$("#psiCuTimp").checked:true;
 if(PSI[k].render){PX={k,start:Date.now(),end:0,gata:false};renderPsi();window.scrollTo(0,0);return}
 if(PSI[k].chest||PSI[k].sit){PX={k,start:Date.now(),end:0,gata:false};if(PSI[k].sit&&window.PSIHO)PSIHO.resetSit();renderPsi();window.scrollTo(0,0);return}
 PX={k,start:Date.now(),end:cuTimp&&PSI[k].dur?Date.now()+PSI[k].dur*1000:0,gata:false,cuTimp};
 if(psiGen(k)){const t=PSI[k];PX.ctx=t.prep?t.prep():{};PX.it=t.adapt?[t.gen(PX.ctx,0,2)]:Array.from({length:t.n},(_,i)=>t.gen(PX.ctx,i));PX.r={};if(t.prep){PX.faza="mem";PX.end=0;PX.memEnd=Date.now()+PX.ctx.sec*1000}}
 if(k==="bar"){const L=["b","d","p","q"],tinta=L[ri(0,3)];PX.tinta=tinta;PX.cel=Array.from({length:120},()=>L[ri(0,3)]);PX.m={}}
 if(k==="sir")PX.it=Array.from({length:10},genSir),PX.r={};
 if(k==="rot")PX.it=Array.from({length:10},genRot),PX.r={};
 if(k==="calc")PX.cur=genCalc(),PX.ok=0,PX.gr=0,PX.log=[];
 renderPsi();psiTick()}

const pl=(n,s,p)=>n===1?"o "+s:n+(n%100>=20||n%100===0&&n>0?" de ":" ")+p;
function psiScor(){const k=PX.k;
 if(k==="bar"){const idx=Object.keys(PX.m).map(Number);const ult=idx.length?Math.max(...idx):-1;let c=0,e=0,o=0,tot=0;
  PX.cel.forEach((l,i)=>{if(i>ult)return;const t=l===PX.tinta;if(t)tot++;if(PX.m[i]){t?c++:e++}else if(t)o++});
  return{p:tot?Math.max(0,Math.round(100*(c-e)/tot)):0,txt:`${pl(c,"țintă găsită","ținte găsite")}, ${pl(o,"țintă omisă","ținte omise")}, ${pl(e,"literă bifată greșit","litere bifate greșit")}; ai parcurs ${ult+1} din 120 de litere.`}}
 if(psiGen(k)&&PSI[k].adapt){let c=0,pt=0,mx=0;PX.it.forEach((x,i)=>{if(PX.r[i]===undefined)return;mx+=5;if(PX.r[i]===x.a){c++;pt+=x.niv}});const L=PX.it.filter((x,i)=>PX.r[i]!==undefined).slice(-5),med=L.length?(L.reduce((a,x)=>a+x.niv,0)/L.length).toFixed(1).replace(".",","):"–";return{p:mx?Math.round(100*pt/(PSI[k].n*5)):0,txt:`${pl(c,"răspuns corect","răspunsuri corecte")} din ${Object.keys(PX.r).length}${Object.keys(PX.r).length<PSI[k].n?` (testul are ${PSI[k].n} itemi)`:""}. Nivelul la care te-ai stabilizat (media ultimilor 5 itemi): ${med} din 5. Punctajul ține cont de dificultatea itemilor rezolvați.`}}
 if(psiGen(k)){let c=0;PX.it.forEach((x,i)=>{if(PX.r[i]===x.a)c++});const n=PX.it.length;return{p:Math.round(100*c/n),txt:`${pl(c,"răspuns corect","răspunsuri corecte")} din ${n}${Object.keys(PX.r).length<n?` (${n-Object.keys(PX.r).length} fără răspuns)`:""}.`}}
 if(k==="sir"||k==="rot"){let c=0;PX.it.forEach((x,i)=>{if(PX.r[i]!==undefined&&(k==="sir"?x.o[PX.r[i]]===x.a:PX.r[i]===x.a))c++});return{p:c*10,txt:`${pl(c,"răspuns corect","răspunsuri corecte")} din 10.`}}
 if(k==="calc")return{p:PX.ok,txt:`${pl(PX.ok,"operație corectă","operații corecte")}, ${pl(PX.gr,"greșită","greșite")}.`}}

function psiGata(){if(!PX||PX.gata)return;PX.gata=true;clearInterval(PXt);const r=psiScor();
 S.psi=S.psi||{};(S.psi[PX.k]=S.psi[PX.k]||[]).push({t:Date.now(),p:r.p});S.psi[PX.k]=S.psi[PX.k].slice(-20);save();renderPsi()}

function renderPsi(){
 const el=$("#psi");if(!el)return;
 const alege=`<div class="row" style="margin-bottom:12px">${Object.entries(PSI).map(([k,v])=>`<button class="${PX&&PX.k===k?"":"ghost"}" data-psi="${k}">${v.t}</button>`).join("")}</div>
  <label class="chk" style="border:0;max-width:320px"><input type="checkbox" id="psiCuTimp" ${PX&&!PX.end?"":"checked"}> Cu cronometru</label>`;
 if(!PX){el.innerHTML=`<label class="chk" style="border:0;max-width:320px"><input type="checkbox" id="psiCuTimp" checked> Cu cronometru (la testele de aptitudini)</label>`+PSIGR.map(([g,nume])=>{const L=Object.entries(PSI).filter(([k,v])=>(v.grup||"num")===g);if(!L.length)return"";return`<h2 style="margin-top:22px">${nume}</h2><div class="grid">${L.map(([k,v])=>{const h=psiIst(k);return`<div class="box"><h3>${esc(v.t)}</h3><p style="margin:0 0 8px">${esc(v.d)}</p><p class="muted" style="margin:0 0 8px">${v.dur?"Timp: "+(v.dur>=120?v.dur/60+" minute":v.dur+" de secunde")+(v.n?` · ${v.n} itemi`:""):"Fără cronometru"}${h.length?` · ultimele: ${h.slice(-5).map(x=>v.chest?x.p+(x.p===1?" semnal":" semnale"):x.p).join(", ")}`:""}</p><button data-psi="${k}">Începe</button></div>`}).join("")}</div>`}).join("");return}
 if(PSI[PX.k].render){PSI[PX.k].render(el);return}
 if(PSI[PX.k].chest){PSIHO.renderChest(el,PSI[PX.k].chest);return}
 if(PSI[PX.k].sit){PSIHO.renderSit(el);return}
 const k=PX.k,v=PSI[k];
 const bara=`<div class="box" style="position:sticky;top:var(--hh,64px);z-index:3;display:flex;gap:12px;flex-wrap:wrap;align-items:center;justify-content:space-between;margin-bottom:12px"><b>${v.t}</b>${PX.end&&!PX.gata?`<span>Timp rămas: <b id="psiT" style="font-variant-numeric:tabular-nums">${psiTimp()}</b></span>`:""}${PX.gata?"":`<button id="psiFin">Termină</button>`}</div>`;
 let corp="";
 if(PX.gata){const r=psiScor(),h=psiIst(k);
  corp=`<div class="ruled"><p style="margin:0 0 6px"><b>Rezultat: ${k==="calc"?pl(r.p,"operație corectă","operații corecte"):r.p+" din 100"}</b></p><p style="margin:0">${r.txt}</p>${h.length>1?`<p class="muted" style="margin:6px 0 0">Încercările tale: ${h.slice(-8).map(x=>x.p).join(" · ")}</p>`:""}</div>`;
  if(psiGen(k))corp+=`<h3 style="margin-top:16px">Rezolvări</h3>`+PX.it.map((x,i)=>{const rr=PX.r[i],ok=rr===x.a;return`<div class="art"><p style="margin:0 0 4px"><b>${i+1}.</b> ${x.niv&&v.adapt?`<span class="tag">nivel ${x.niv}</span> `:""}${esc(x.q||"")} ${ok?'<span class="tag t-ok">corect</span>':rr===undefined?'<span class="tag t-warn">fără răspuns</span>':'<span class="tag t-bad">greșit</span>'}</p>${x.model&&!x.scurt?`<div style="color:var(--blue)">${x.model}</div>`:x.model?x.model:""}<div class="row" style="gap:6px;margin:6px 0">${x.o.map((o,j)=>`<span class="opt${j===x.a?" sel":""}" style="padding:4px 8px;${j===rr&&!ok?"outline:2px solid var(--red,#c0392b)":""}">${x.text?o:o}</span>`).join("")}</div><p class="muted" style="margin:2px 0 0">${esc(x.ex)}</p></div>`}).join("");
  if(k==="sir"||k==="rot")corp+=`<h3 style="margin-top:16px">Rezolvări</h3>`+PX.it.map((x,i)=>{const rr=PX.r[i],ok=rr!==undefined&&(k==="sir"?x.o[rr]===x.a:rr===x.a);
   return`<div class="art"><p style="margin:0"><b>${i+1}.</b> ${k==="sir"?`${esc(x.q)} → <b>${x.a}</b>`:"Figura corectă: varianta "+(x.a+1)} ${ok?'<span class="tag t-ok">corect</span>':rr===undefined?'<span class="tag t-warn">fără răspuns</span>':'<span class="tag t-bad">greșit</span>'}</p><p class="muted" style="margin:2px 0 0">${esc(x.ex)}</p></div>`}).join("");
  corp+=`<div class="row" style="margin-top:14px"><button data-psi="${k}">Încă o rundă</button><button class="ghost" id="psiInapoi">Înapoi la exerciții</button></div>`;
 }else if(psiGen(k)&&PX.faza==="mem"){
  corp=`<div class="box">${PX.ctx.html}<p>Timp de memorare: <b id="psiMem">${Math.max(0,Math.ceil((PX.memEnd-Date.now())/1000))}</b> s</p><button id="psiMemOk">Am memorat, treci la întrebări</button></div>`;
 }else if(psiGen(k)){
  corp=(v.adapt?`<p class="muted">Itemul ${PX.it.length} din ${v.n} · nivel ${PX.it[PX.it.length-1].niv} din 5</p>`:"")+PX.it.map((x,i)=>v.adapt&&i!==PX.it.length-1?"":`<div class="box" style="margin-bottom:10px"><p style="margin:0 0 8px"><b>${i+1}.</b> ${esc(x.q||"")}</p>${x.model?`<div style="color:var(--blue);margin-bottom:8px;overflow-x:auto">${x.model}</div>`:""}<div class="row" style="gap:6px">${x.o.map((o,j)=>`<button class="opt${PX.r[i]===j?" sel":""}" data-pr="${i}:${j}" aria-pressed="${PX.r[i]===j}" style="padding:6px 10px;${x.text?"text-align:left;flex:1 1 220px":"color:var(--blue)"}">${x.text?"":`<span class="muted" style="font-size:13px;display:block">${j+1}</span>`}${o}</button>`).join("")}</div></div>`).join("");
 }else if(k==="bar"){
  corp=`<p>Atinge toate literele <b style="font-size:22px">${PX.tinta}</b>. A doua atingere anulează bifa.</p><div class="psiGrid" role="group" aria-label="Tabel de litere">${PX.cel.map((l,i)=>`<button class="pc${PX.m[i]?" on":""}" data-pc="${i}" aria-pressed="${PX.m[i]?"true":"false"}">${l}</button>`).join("")}</div>`;
 }else if(k==="sir"||k==="rot"){
  corp=PX.it.map((x,i)=>`<div class="box" style="margin-bottom:10px"><p style="margin:0 0 8px"><b>${i+1}.</b> ${k==="sir"?`<span style="font-size:19px;font-variant-numeric:tabular-nums">${esc(x.q)}</span>`:`Model:</p><div style="color:var(--blue)">${fSvg(x.model,"model")}</div><p style="margin:6px 0">Care variantă este modelul rotit?`}</p>
   <div class="${k==="sir"?"psiOpt":"row"}">${x.o.map((o,j)=>`<button class="opt${PX.r[i]===j?" sel":""}" data-pr="${i}:${j}" aria-pressed="${PX.r[i]===j}" style="${k==="rot"?"padding:6px 10px":"text-align:center;padding:8px 4px;font-variant-numeric:tabular-nums"}">${k==="sir"?o:`<span class="muted" style="font-size:13px">${j+1}</span>${fSvg(o.c,"varianta "+(j+1))}`}</button>`).join("")}</div></div>`).join("");
 }else if(k==="calc"){
  corp=`<div class="box" style="text-align:center"><p class="big" style="font-size:44px;margin:6px 0">${PX.cur.q} = ?</p><input id="psiIn" type="text" inputmode="numeric" autocomplete="off" aria-label="Rezultat" style="max-width:180px;text-align:center;font-size:24px;min-height:52px;width:100%;padding:8px 10px;border:1px solid var(--line);border-radius:8px;background:var(--bg);color:var(--ink)">
   <p class="muted" style="margin:8px 0 0">Corecte: <b>${PX.ok}</b> · greșite: ${PX.gr}${PX.log.length?` · ultima: ${esc(PX.log[PX.log.length-1])}`:""}</p></div>`;
 }
 el.innerHTML=bara+corp;
 const inp=$("#psiIn");if(inp){inp.focus();inp.onkeydown=e=>{if(e.key!=="Enter"||inp.value.trim()==="")return;const ok=+inp.value.trim()===PX.cur.r;ok?PX.ok++:PX.gr++;PX.log.push(`${PX.cur.q} = ${PX.cur.r}${ok?" ✓":" (tu: "+inp.value.trim()+")"}`);PX.cur=genCalc();renderPsi()}}
}
document.addEventListener("click",e=>{
 const b=e.target.closest("[data-psi]");if(b){psiStart(b.dataset.psi);return}
 if(e.target.closest("#psiFin")){psiGata();return}
 if(e.target.closest("#psiInapoi")){PX=null;renderPsi();window.scrollTo(0,0);return}
 if(e.target.closest("#psiMemOk")){psiMemGata();return}
 const c=e.target.closest("[data-pc]");if(c&&PX&&!PX.gata){const i=+c.dataset.pc;PX.m[i]?delete PX.m[i]:PX.m[i]=1;c.classList.toggle("on",!!PX.m[i]);c.setAttribute("aria-pressed",PX.m[i]?"true":"false");return}
 const r=e.target.closest("[data-pr]");if(r&&PX&&!PX.gata&&PSI[PX.k].adapt){const[i,j]=r.dataset.pr.split(":").map(Number);if(i!==PX.it.length-1||PX.r[i]!==undefined)return;PX.r[i]=j;const x=PX.it[i],t=PSI[PX.k];if(PX.it.length>=t.n){psiGata();return}const nv=Math.max(1,Math.min(5,x.niv+(j===x.a?1:-1)));PX.it.push(t.gen(PX.ctx,PX.it.length,nv));renderPsi();window.scrollTo(0,0);return}
 if(r&&PX&&!PX.gata){const[i,j]=r.dataset.pr.split(":").map(Number);PX.r[i]=j;r.parentElement.querySelectorAll("[data-pr]").forEach(x=>{const on=x===r;x.classList.toggle("sel",on);x.setAttribute("aria-pressed",on)});}
});

/* ---------- spețe ---------- */
const SP=window.SPETE||{TIPURI:{},MODELE:[],lista:[]};
const spMax=c=>{const P=c.b.map(x=>x[1]).sort((a,b)=>b-a);return (c.n?P.slice(0,c.n):P).reduce((a,b)=>a+b,0)};
const spCer=(st,ci,c)=>{const P=c.b.map((x,j)=>st.bif[ci+"_"+j]?x[1]:0).filter(Boolean).sort((a,b)=>b-a);return (c.n?P.slice(0,c.n):P).reduce((a,b)=>a+b,0)};
const spTot=x=>x.c.reduce((t,c)=>t+spMax(c),0);
const spSt=id=>S.sp[id]||(S.sp[id]={a:{},bif:{},faza:0});
const r2=x=>Math.round(x*100)/100;
function renderSp(){
 const el=$("#sp");
 if(S.spCur&&SP.lista.find(x=>x.id===S.spCur))return spDeschis(el);
 const L=SP.lista.filter(x=>!S.spF||x.tip===S.spF);
 const rez=SP.lista.filter(x=>S.sp[x.id]&&S.sp[x.id].p!=null).length;
 el.innerHTML=`<div class="grid" style="margin-bottom:18px">
  <div class="box"><h3>Cum lucrezi</h3><ul style="padding-left:20px;margin:0"><li>scrie răspunsul ca la examen: cu termenii legii și cu trimiterea la articol;</li><li>apasă „Vezi baremul” și bifează doar elementele scrise corect și complet;</li><li>la „oricare n elemente” se punctează cel mult n;</li><li>ai rezolvat <b>${rez}</b> din ${SP.lista.length} spețe.</li></ul></div>
  <div class="box"><h3>Modele oficiale (anp.gov.ro)</h3><ul style="padding-left:20px;margin:0;font-size:15px">${SP.MODELE.map(m=>`<li><a href="${m.u}">${esc(m.t)}</a></li>`).join("")}</ul><p class="muted" style="font-size:14px;margin:8px 0 0">Spețele din aplicație sunt scrise după aceste modele, nu sunt subiectele comisiei. ${POST.speteNota||""}</p></div>
 </div>
 <div class="spTip" role="group" aria-label="Tipul spețelor"><button class="${S.spF?"ghost":""}" data-spf="">Toate (${SP.lista.length})</button>${Object.entries(SP.TIPURI).map(([k,v])=>`<button class="${S.spF===k?"":"ghost"}" data-spf="${k}">${esc(v)} (${SP.lista.filter(x=>x.tip===k).length})</button>`).join("")}</div>
 <div class="row" style="margin-bottom:14px"><button id="spRand">Speță la întâmplare</button><span class="muted">alege una pe care nu ai rezolvat-o încă</span></div>
 <div class="spList">${L.map(x=>{const st=S.sp[x.id],T=spTot(x);const sc=st&&st.p!=null?`<span class="tag ${st.p>=T*0.7?"t-ok":st.p>=T*0.5?"t-warn":"t-bad"}">${fmt2(st.p)} / ${fmt2(T)} p</span>`:st&&(st.faza||Object.values(st.a).some(Boolean))?'<span class="tag t-warn">începută</span>':"";
  return `<button class="spItem" data-spo="${x.id}"><span class="lbl">${esc(SP.TIPURI[x.tip]||x.tip)}</span><b>${esc(x.t)}</b><span>${sc}</span></button>`}).join("")}</div>`;
}
function spDeschis(el){
 const x=SP.lista.find(y=>y.id===S.spCur),st=spSt(x.id),T=spTot(x);
 const tot=x.c.reduce((t,c,ci)=>t+spCer(st,ci,c),0);
 const hdr=`<div class="row" style="justify-content:space-between;margin-bottom:12px"><button class="ghost" id="spInapoi">← Toate spețele</button>${st.faza?`<span>Punctaj: <b id="spTot" style="font-size:22px">${fmt2(tot)}</b> / ${fmt2(T)}</span>`:`<span class="muted">${fmt2(T)} puncte</span>`}</div>`;
 const acte=x.cun||[...new Set(x.c.map(c=>(c.g||"").split("|")[0]).filter(Boolean))].map(id=>(SP.ACTE||{})[id]).filter(Boolean);
 const caz=`<div class="lbl">${esc(SP.TIPURI[x.tip]||"")}</div><h2 style="margin-top:4px">${esc(x.t)}</h2><p style="margin:8px 0 4px"><b>Citiți cu atenție cazul descris mai jos:</b></p><div class="ruled spCaz" style="margin-bottom:12px">${esc(x.caz)}</div>${acte.length?`<p style="margin:8px 0 4px"><b>Cunoscând prevederile:</b></p><ul style="margin:0 0 10px">${acte.map(a=>`<li>${esc(a)}</li>`).join("")}</ul>`:""}<p style="margin:8px 0"><b>Răspundeți la următoarele cerințe:</b></p>`;
 const cer=x.c.map((c,ci)=>{const M=spMax(c);
  if(!st.faza)return `<div class="box" style="margin-bottom:12px"><label for="spa${ci}"><b>${esc(c.q)}</b><br><i class="muted">(se acordă ${fmt2(M)} puncte pentru rezolvarea completă a cerinței)</i></label><textarea id="spa${ci}" data-spa="${ci}" style="min-height:110px" placeholder="Răspunsul tău">${esc(st.a[ci]||"")}</textarea></div>`;
  return `<div class="box" style="margin-bottom:12px"><div class="row" style="justify-content:space-between"><b>${esc(c.q)}</b><b id="spc${ci}">${fmt2(spCer(st,ci,c))} / ${fmt2(M)}</b></div>
  <div class="ruled" style="white-space:pre-wrap;margin:8px 0">${esc(st.a[ci]||"(fără răspuns)")}</div>
  <div class="row" style="justify-content:space-between"><span class="lbl">Barem${c.n?` – oricare ${c.n} elemente`:""}</span>${c.g?`<a href="#" data-goto="${c.g}">Citește articolul</a>`:""}</div>
  ${c.b.map((b,j)=>`<label class="chk"><input type="checkbox" data-spb="${ci}_${j}" ${st.bif[ci+"_"+j]?"checked":""}><span>${esc(b[0])} <span class="muted">(${fmt2(b[1])} p)</span></span></label>`).join("")}</div>`}).join("");
 const mod=(x.m||[]).length?`<p class="muted" style="font-size:14px">Tip de speță întâlnit în: ${x.m.map(i=>SP.MODELE[i]).filter(Boolean).map(m=>`<a href="${m.u}">${esc(m.t)}</a>`).join("; ")}</p>`:"";
 const btn=st.faza?`<div class="row"><button id="spSalv">Salvează punctajul</button><button class="ghost" id="spReia">Rezolvă din nou</button></div>`:`<div class="row"><button id="spBarem">Vezi baremul</button><span class="muted">răspunsurile se salvează automat</span></div>`;
 el.innerHTML=hdr+caz+cer+btn+mod;
 $("#spInapoi").onclick=()=>{S.spCur=null;save();renderSp();window.scrollTo(0,0)};
 if(!st.faza)$("#spBarem").onclick=()=>{st.faza=1;x.c.forEach((c,ci)=>c.b.forEach((b,j)=>{st.bif[ci+"_"+j]=sugerat(b[0],st.a[ci]||"")}));save();renderSp();window.scrollTo(0,0)};
 else{$("#spSalv").onclick=()=>{st.p=r2(x.c.reduce((t,c,ci)=>t+spCer(st,ci,c),0));st.t=Date.now();S.spCur=null;save();renderSp();window.scrollTo(0,0)};
  $("#spReia").onclick=()=>{S.sp[x.id]={a:{},bif:{},faza:0,p:st.p,t:st.t};save();renderSp();window.scrollTo(0,0)}}
}
document.addEventListener("click",e=>{const t=e.target.closest("[data-spf],[data-spo],#spRand");if(!t)return;
 if(t.id==="spRand"){const L=SP.lista.filter(x=>(!S.spF||x.tip===S.spF)&&!(S.sp[x.id]&&S.sp[x.id].p!=null));const P=L.length?L:SP.lista.filter(x=>!S.spF||x.tip===S.spF);S.spCur=shuffle(P)[0].id}
 else if(t.dataset.spf!==undefined)S.spF=t.dataset.spf;else S.spCur=t.dataset.spo;
 save();renderSp();if(S.spCur)window.scrollTo(0,0)});
document.addEventListener("input",e=>{const t=e.target;if(t.dataset.spa!==undefined&&S.spCur){spSt(S.spCur).a[t.dataset.spa]=t.value;save()}});
document.addEventListener("change",e=>{const t=e.target;if(t.dataset.spb===undefined||!S.spCur)return;const x=SP.lista.find(y=>y.id===S.spCur),st=spSt(x.id);st.bif[t.dataset.spb]=t.checked;save();
 const ci=+t.dataset.spb.split("_")[0];$("#spc"+ci).textContent=fmt2(spCer(st,ci,x.c[ci]))+" / "+fmt2(spMax(x.c[ci]));$("#spTot").textContent=fmt2(x.c.reduce((a,c,k)=>a+spCer(st,k,c),0))});

/* ---------- știai că ---------- */
const STI=(window.STIAI||[]).map(f=>Object.assign({},f,{id:"s"+hsh(f.d+"|"+f.r+"|"+f.t)}));
let stiI=null,stiLege=false;
const stiSursa=f=>`${esc((docById(f.d)||{}).scurt||f.d)}, ${supN(f.r)}`;
function stiLista(){const F=S.stiF||"";return STI.filter(f=>(!F||f.d===F)&&!(S.stiAsc&&S.sti&&S.sti[f.id]))}
function renderStiai(){const bx=$("#stiaiBox");if(!bx)return;S.sti=S.sti||{};
 if(!STI.length){bx.innerHTML='<p class="muted">Nu există încă fapte pentru acest post.</p>';return}
 if(S.stiF&&!STI.some(f=>f.d===S.stiF))S.stiF="";
 const L=stiLista(),docs=[...new Set(STI.map(f=>f.d))],stiu=STI.filter(f=>S.sti[f.id]).length;
 if(stiI==null||stiI>=L.length)stiI=L.length?Math.floor(Math.random()*L.length):0;
 const f=L[stiI];
 bx.innerHTML=`<div class="row" style="margin-bottom:12px;flex-wrap:wrap;gap:10px"><label>Actul: <select id="stiF"><option value="">Toate actele (${STI.length})</option>${docs.map(d=>`<option value="${esc(d)}"${S.stiF===d?" selected":""}>${esc((docById(d)||{}).scurt||d)} (${STI.filter(x=>x.d===d).length})</option>`).join("")}</select></label><label class="chk"><input type="checkbox" id="stiAsc"${S.stiAsc?" checked":""}><span>Ascunde ce știu deja</span></label><span class="muted">Știi ${stiu} din ${STI.length}</span></div>`+
 (f?`<div class="box"><div class="muted" style="font-size:14px">Faptul ${stiI+1} din ${L.length}</div><p style="font-size:19px;line-height:1.5;margin:8px 0 4px"><b>Știai că</b> ${esc(f.t)}</p><p class="muted" style="margin:0">${stiSursa(f)}</p>${stiLege?legeHTML(f.d,f.r):""}
  <div class="row" style="margin-top:14px;flex-wrap:wrap;gap:8px"><button class="ghost" id="stiLeg" aria-expanded="${stiLege}">${stiLege?"Ascunde textul legii":"Arată textul legii"}</button><button id="stiStiu">${S.sti[f.id]?"Știu ✓ (anulează)":"Știam deja ✓"}</button></div>
  <div class="row" style="margin-top:8px;flex-wrap:wrap;gap:8px"><button class="ghost" id="stiPrev">← Anterior</button><button class="ghost" id="stiRand">La întâmplare</button><button class="ghost" id="stiNext">Următorul →</button></div></div>`
 :`<div class="box"><p style="margin:0">Le știi pe toate din această selecție. Debifează „Ascunde ce știu deja” ca să le revezi.</p></div>`)+
 (L.length?`<details style="margin-top:18px"><summary>Toate faptele din selecție (${L.length})</summary><ol style="padding-inline-start:22px">${L.map((x,i)=>`<li style="margin:6px 0"><a href="#stiai" data-stii="${i}">Știai că ${esc(x.t)}</a> <span class="muted" style="font-size:14px">(${stiSursa(x)})${S.sti[x.id]?" ✓":""}</span></li>`).join("")}</ol></details>`:"");
 const muta=i=>{stiI=(i+L.length)%L.length;stiLege=false;renderStiai()};
 $("#stiF").onchange=e=>{S.stiF=e.target.value;stiI=null;stiLege=false;save();renderStiai()};
 $("#stiAsc").onchange=e=>{S.stiAsc=e.target.checked;stiI=null;stiLege=false;save();renderStiai()};
 if(!f)return;
 $("#stiLeg").onclick=()=>{stiLege=!stiLege;renderStiai()};
 $("#stiStiu").onclick=()=>{if(S.sti[f.id])delete S.sti[f.id];else S.sti[f.id]=Date.now();save();if(S.stiAsc&&S.sti[f.id]){stiLege=false;if(stiI>=L.length-1)stiI=0}renderStiai()};
 $("#stiPrev").onclick=()=>muta(stiI-1);$("#stiNext").onclick=()=>muta(stiI+1);
 $("#stiRand").onclick=()=>{if(L.length<2)return;let j;do j=Math.floor(Math.random()*L.length);while(j===stiI);muta(j)};
 for(const a of bx.querySelectorAll("[data-stii]"))a.onclick=e=>{e.preventDefault();muta(+a.dataset.stii);window.scrollTo(0,0)};
}
/* faptul zilei, pe pagina Acasă */
function renderStiZi(){if(!STI.length||!$("#azi"))return;let bx=$("#stiaiZi");
 if(!bx){bx=document.createElement("div");bx.id="stiaiZi";bx.className="box";bx.style.marginBottom="22px";$("#azi").after(bx)}
 const z=Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5),f=STI[z%STI.length];
 bx.innerHTML=`<div class="lbl">Faptul zilei</div><p style="margin:6px 0 4px;line-height:1.5"><b>Știai că</b> ${esc(f.t)}</p><p class="muted" style="margin:0 0 8px;font-size:14px">${stiSursa(f)}</p><a href="#stiai" id="stiZiLink">Vezi textul legii și alte fapte</a>`;
 $("#stiZiLink").onclick=()=>{S.stiF="";S.stiAsc=false;stiI=STI.indexOf(f);stiLege=true;save()}}

/* ---------- rutare ---------- */
const VIEWS=["acasa","stiai","plan","concurs","psihologic","citeste","marcaje","carduri","grile","spete","examen","oficiale","calculator","interviu","confuzii","slabe"];
const NUMEV={acasa:"Acasă",stiai:"Știai că?",plan:"Plan de studiu",concurs:"Concursul",psihologic:"Testare psihologică",citeste:"Citește",marcaje:"Evidențierile mele",carduri:"Flashcarduri",grile:"Grile",spete:"Spețe",examen:"Examen final",oficiale:"Subiecte oficiale",calculator:"Proba la calculator",interviu:"Interviu",confuzii:"Confuzii periculoase",slabe:"Punctele slabe"};
const IC={
 acasa:'<path d="M3 11.5 12 4l9 7.5M5.5 10v9.5h5v-6h3v6h5V10"/>',
 invat:'<path d="M3 5.5c3-1.3 6-1.3 9 .5 3-1.8 6-1.8 9-.5v13c-3-1.3-6-1.3-9 .5-3-1.8-6-1.8-9-.5z"/><path d="M12 6v13"/>',
 exersez:'<path d="M4 20h4l11-11-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>',
 simulez:'<circle cx="12" cy="13" r="7.5"/><path d="M12 9v4l2.5 2.5M9.5 2.5h5"/>',
 concursul:'<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>'};
const svg=k=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[k]}</svg>`;
const GRUPE=[
 {id:"acasa",t:"Acasă",v:["acasa"],d:""},
 {id:"invat",t:"Învăț",v:["citeste","marcaje","carduri","confuzii","stiai"],d:"Citește legile și marchează textul, flashcarduri, confuziile periculoase, „Știai că?”"},
 {id:"exersez",t:"Exersez",v:["grile","spete","oficiale","psihologic","calculator"],d:"Grile, spețe, subiecte oficiale, testare psihologică, proba la calculator"},
 {id:"simulez",t:"Simulez",v:["examen","interviu"],d:"Examen final cronometrat și interviul"},
 {id:"concursul",t:"Concursul meu",v:["concurs","plan","slabe"],d:"Anunțul, data estimată a primei probe, planul de studiu și punctele tale slabe"}];
const grupaDe=v=>(GRUPE.find(g=>g.v.includes(v))||GRUPE[0]);
if(!S.grUlt)S.grUlt={};
function renderNav(v){
 const g=grupaDe(v);if(g.id!=="acasa")S.grUlt[g.id]=v;
 $("#nav").innerHTML=`<div class="gnav">${GRUPE.map(x=>`<a href="#${x.id==="acasa"?"acasa":(S.grUlt[x.id]||x.v[0])}" data-g="${x.id}"${x.id===g.id?' aria-current="page"':""}>${svg(x.id)}<span>${esc(x.id==="concursul"?"Concursul":x.t)}</span></a>`).join("")}</div>`+
  `<div class="snav">${g.id==="acasa"?"":g.v.map(x=>`<a href="#${x}"${x===v?' aria-current="page"':""}>${esc(NUMEV[x])}</a>`).join("")}</div>`;
 temaBtn();
}
/* comutatorul zi/seară stă în antet, lângă file: vizibil pe orice pagină și în orice submeniu */
function temaBtn(){let b=$("#temaBtn");
 if(!b){const po=$(".posturi");if(!po)return;const rw=document.createElement("div");rw.className="hdrRow";po.before(rw);rw.appendChild(po);
  b=document.createElement("button");b.type="button";b.id="temaBtn";rw.appendChild(b);
  b.onclick=()=>{setTema(document.documentElement.dataset.tema==="seara"?"hartie":"seara");temaBtn()}}
 const s=document.documentElement.dataset.tema==="seara";b.innerHTML=s?"☀<span> Zi</span>":"☾<span> Seară</span>";
 b.setAttribute("aria-label",s?"Treci la modul de zi":"Treci la modul de seară");b.setAttribute("aria-pressed",String(s))}
function renderTiles(){const el=$("#tiles");if(!el)return;const az=$("#azi");if(az&&az.nextElementSibling!==el)az.after(el);el.innerHTML=GRUPE.slice(1).map(x=>`<a class="tile" href="#${S.grUlt[x.id]||x.v[0]}"><b>${svg(x.id)}${esc(x.t)}</b><span>${esc(x.d)}</span></a>`).join("")}
function route(){
 const v=VIEWS.includes(location.hash.slice(1))?location.hash.slice(1):"acasa";
 $$("section[data-v]").forEach(s=>s.classList.toggle("on",s.dataset.v===v));
 renderNav(v);save();
 if(v==="marcaje")renderMarcaje();
 if(v==="acasa"){renderAcasa();renderAzi($("#azi"));renderStiZi();progInfo();renderTiles()}if(v==="stiai")renderStiai();if(v==="plan")renderPlan();if(v==="concurs")renderConcurs();if(v==="psihologic")renderPsi();if(v==="citeste")renderCiteste();
 if(v==="carduri"&&!fcCur)fcNext();if(v==="grile"&&!Q)renderQ();if(v==="examen")renderEx();if(v==="oficiale")renderOf();if(v==="confuzii")renderConf();if(v==="slabe")renderSlabe();if(v==="spete")renderSp();if(v==="calculator"){renderCalcTest();renderCalc()}if(v==="interviu"){renderGhid();renderIntv()}
 window.scrollTo(0,0);
 const na=$('#nav .snav a[aria-current]');if(na)na.scrollIntoView({block:"nearest",inline:"nearest"});
}
syncExCards();
/* înălțimea antetului fix, pentru casetele „lipicioase” (cronometru, punctaj) */
const hdr=document.querySelector("header");if(hdr&&window.ResizeObserver)new ResizeObserver(()=>document.documentElement.style.setProperty("--hh",(hdr.offsetHeight+8)+"px")).observe(hdr);
addEventListener("hashchange",route);route();
if(!LEGI.docs.length||!window.POST)document.querySelector("main").insertAdjacentHTML("afterbegin",'<div class="warnbox"><b>Lipsesc fișierele aplicației.</b> Nu s-au putut încărca datele din folderul „date” (textele legale, grilele, configurarea postului), așa că termenele și cifrele de mai jos nu sunt corecte. Verifică dacă folderul „date”, cu subfolderele „pct” și „evid”, este lângă index.html (pe GitHub: în același loc cu index.html), apoi redeschide aplicația cu internet.</div>');


/* ---------- marcaje în textul de citit: evidențiere, subliniere, notă ----------
   S.hl["doc|art"]=[{id,q,i,c,u,n,t}]: q = textul marcat, i = a câta apariție a lui în articol,
   c = culoarea (g/v/r sau ""), u = subliniat, n = notă, t = momentul. Ancorat pe text, nu pe poziție. */
if(!S.hl)S.hl={};
const HLC={g:"Galben",v:"Verde",r:"Roz"};
function artNoduri(art){const out=[];for(const p of art.querySelectorAll("p")){const w=document.createTreeWalker(p,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode())out.push(n)}return out}
function artText(art){return artNoduri(art).map(n=>n.data).join("")}
function pozAp(t,q,i){let k=-1;for(let j=0;j<=i;j++){k=t.indexOf(q,k+1);if(k<0)return -1}return k}
function inveleste(art,s,e,m){
 let pos=0;for(const n of artNoduri(art)){const a0=pos,a1=pos+n.data.length;pos=a1;
  if(a1<=s||a0>=e)continue;
  let x=n;const from=Math.max(s,a0)-a0,to=Math.min(e,a1)-a0;
  if(to<x.data.length)x.splitText(to);if(from>0)x=x.splitText(from);
  const sp=document.createElement("span");sp.className="hl"+(m.c?" hl-"+m.c:"")+(m.u?" hl-u":"")+(m.n?" hl-n":"");sp.dataset.hid=m.id;if(m.n)sp.title=m.n;
  x.parentNode.insertBefore(sp,x);sp.appendChild(x)}
}
/* evidențierile profesorului (date/accente.js): [cat, text, a câta apariție]; cat b = îngroșat, u = subliniat, m = fundal.
   Ancorate pe textul alineatelor (fără notele §), ca marcajele mele; se aplică înaintea lor. */
function accNoduri(art){const out=[];for(const p of art.querySelectorAll(":scope > p:not(.nota)")){const w=document.createTreeWalker(p,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode())out.push(n)}return out}
function accApply(root){
 if(!ACC||S.acc===false)return;
 for(const art of root.querySelectorAll(".art[data-hk]")){const L=ACC[art.dataset.hk];if(!L)continue;
  for(const [c,q,i] of L){const t=accNoduri(art).map(n=>n.data).join(""),k=pozAp(t,q,i||0);if(k<0)continue;
   let pos=0;for(const n of accNoduri(art)){const a0=pos,a1=pos+n.data.length;pos=a1;if(a1<=k||a0>=k+q.length)continue;
    let x=n;const from=Math.max(k,a0)-a0,to=Math.min(k+q.length,a1)-a0;if(to<x.data.length)x.splitText(to);if(from>0)x=x.splitText(from);
    const sp=document.createElement("span");sp.className="acc acc-"+c;x.parentNode.insertBefore(sp,x);sp.appendChild(x)}}}
}
function hlApply(root){
 for(const art of root.querySelectorAll(".art[data-hk]")){const L=S.hl[art.dataset.hk];if(!L||!L.length)continue;
  for(const m of L){const t=artText(art),k=pozAp(t,m.q,m.i);if(k>=0)inveleste(art,k,k+m.q.length,m)}}
}
const hlBar=document.createElement("div");hlBar.id="hlBar";hlBar.hidden=true;document.body.appendChild(hlBar);
let hlSel=null;   // {art,hk,q,i} pentru o selecție nouă sau {hk,id} pentru un marcaj existent
function hlPoz(rect){const w=Math.min(innerWidth-16,340);hlBar.style.width=w+"px";let x=rect.left+rect.width/2-w/2;x=Math.max(8,Math.min(innerWidth-w-8,x));
 hlBar.style.visibility="hidden";hlBar.hidden=false;const h=hlBar.offsetHeight||60,jos=innerHeight-((innerWidth<=720)?80:8);
 let y=rect.bottom+40;if(y+h>jos)y=rect.top-h-56;if(y<8)y=Math.max(8,Math.min(jos-h,rect.bottom+40));
 hlBar.style.left=x+"px";hlBar.style.top=y+"px";hlBar.style.visibility=""}
function hlAscunde(){hlBar.hidden=true;hlSel=null}
function hlBtns(m){return `${Object.entries(HLC).map(([k,v])=>`<button type="button" data-hla="c:${k}" class="hlb hl-${k}${m&&m.c===k?" on":""}" aria-label="Evidențiază ${v.toLowerCase()}" title="${v}"></button>`).join("")}<button type="button" data-hla="u" class="hlt${m&&m.u?" on":""}" title="Subliniază"><u>S</u></button><button type="button" data-hla="n" class="hlt" title="Notă">✎</button>${m?`<button type="button" data-hla="x" class="hlt" title="Șterge marcajul">🗑</button>`:""}`}
function hlDinSelectie(){
 const sel=getSelection();if(!sel.rangeCount||sel.isCollapsed)return null;
 const r=sel.getRangeAt(0),cn=r.commonAncestorContainer,el=cn.nodeType===1?cn:cn.parentNode;
 const art=el.closest(".art[data-hk]");
 if(!art||!$("#reader").contains(art)){const multe=$("#reader").contains(el)&&[...$("#reader").querySelectorAll(".art[data-hk]")].filter(x=>r.intersectsNode(x)).length>1;
  return multe?{err:"Selectează textul dintr-un singur articol."}:null}
 let s=-1,e=-1,pos=0;
 for(const n of artNoduri(art)){
  if(r.intersectsNode(n)){const x=n===r.startContainer?r.startOffset:0,y=n===r.endContainer?r.endOffset:n.data.length;
   if(y>x){if(s<0)s=pos+x;e=pos+y}}
  pos+=n.data.length}
 if(s<0||e<=s)return null;
 const t=artText(art);let q=t.slice(s,e);const l=q.length-q.trimStart().length;q=q.trim();s+=l;if(q.length<2)return null;
 let i=0,k=-1;while((k=t.indexOf(q,k+1))>=0&&k<s)i++;
 return {art,hk:art.dataset.hk,q,i,rect:r.getBoundingClientRect()};
}
function hlArata(){const x=hlDinSelectie();if(!x){if(!(hlSel&&hlSel.id)&&!hlBar.matches(":hover"))hlAscunde();return}
 if(x.err){hlBar.innerHTML=`<span class="hlMsg">${esc(x.err)}</span>`;hlSel=null;hlPoz(getSelection().getRangeAt(0).getBoundingClientRect());return}
 hlSel=x;hlBar.innerHTML=hlBtns(null);hlPoz(x.rect)}
let hlT=0;
document.addEventListener("selectionchange",()=>{if(!$("section[data-v=citeste]").classList.contains("on"))return;clearTimeout(hlT);hlT=setTimeout(hlArata,250)});
hlBar.addEventListener("pointerdown",e=>e.preventDefault());
function hlGaseste(hk,id){return (S.hl[hk]||[]).find(m=>m.id===id)}
function hlRedesen(){const y=scrollY;renderReader();scrollTo(0,y)}
hlBar.addEventListener("click",e=>{
 const b=e.target.closest("[data-hla]");if(!b||!hlSel)return;const act=b.dataset.hla;
 let m=hlSel.id?hlGaseste(hlSel.hk,hlSel.id):null;
 if(!m){m={id:"h"+Date.now().toString(36),q:hlSel.q,i:hlSel.i,c:"",u:false,n:"",t:Date.now()};(S.hl[hlSel.hk]=S.hl[hlSel.hk]||[]).push(m)}
 if(act.startsWith("c:")){const c=act.slice(2);m.c=(m.c===c&&hlSel.id)?"":c}
 else if(act==="u")m.u=!m.u;
 else if(act==="n"){const v=prompt("Notă la textul marcat:",m.n||"");if(v!==null)m.n=v.trim()}
 else if(act==="x"){S.hl[hlSel.hk]=S.hl[hlSel.hk].filter(z=>z.id!==m.id)}
 if(act!=="x"&&!m.c&&!m.u&&!m.n)S.hl[hlSel.hk]=S.hl[hlSel.hk].filter(z=>z.id!==m.id);
 if(S.hl[hlSel.hk]&&!S.hl[hlSel.hk].length)delete S.hl[hlSel.hk];
 save();getSelection().removeAllRanges();hlAscunde();hlRedesen();
});
$("#reader").addEventListener("click",e=>{const sp=e.target.closest(".hl[data-hid]");if(!sp||!getSelection().isCollapsed)return;
 const hk=sp.closest(".art").dataset.hk,m=hlGaseste(hk,sp.dataset.hid);if(!m)return;
 hlSel={hk,id:m.id};hlBar.innerHTML=(m.n?`<div class="hlNota">${esc(m.n)}</div>`:"")+hlBtns(m);hlPoz(sp.getBoundingClientRect())});
document.addEventListener("pointerdown",e=>{if(!hlBar.hidden&&!hlBar.contains(e.target)&&!e.target.closest(".hl"))setTimeout(()=>{if(getSelection().isCollapsed)hlAscunde()},10)});
addEventListener("scroll",()=>{if(!hlBar.hidden&&hlSel&&hlSel.id)hlAscunde()},{passive:true});
function renderMarcaje(){
 const el=$("#marcList");const keys=Object.keys(S.hl).filter(k=>S.hl[k].length);
 if(!keys.length){el.innerHTML='<div class="box">Nu ai încă marcaje. În <a href="#citeste">Citește</a>, selectează cuvinte sau fraze din textul unui articol: apare o bară cu evidențiere (galben, verde, roz), subliniere și notă.</div>';return}
 const ord=d=>{const i=(POST.ordine||[]).indexOf(d);return i<0?99:i};
 keys.sort((x,y)=>{const [a1,b1]=x.split("|"),[a2,b2]=y.split("|");return ord(a1)-ord(a2)||a1.localeCompare(a2)||parseInt(b1)-parseInt(b2)});
 const tot=keys.reduce((s,k)=>s+S.hl[k].length,0);
 let h=`<p class="muted">${tot} ${tot===1?"marcaj":"marcaje"} în ${keys.length} ${keys.length===1?"articol":"articole"}.</p>`,docAnt="";
 for(const k of keys){const [doc,n]=k.split("|");
  if(doc!==docAnt){h+=`<h2 style="margin-top:22px">${esc(numeDoc(doc))}</h2>`;docAnt=doc}
  h+=`<div class="box marc"><a href="#citeste" data-goto="${esc(k)}"><b>Art. ${supN(n)}</b></a>${S.hl[k].map(m=>`<p><span class="hl${m.c?" hl-"+m.c:""}${m.u?" hl-u":""}">${esc(m.q)}</span>${m.n?`<br><span class="muted">✎ ${esc(m.n)}</span>`:""}</p>`).join("")}</div>`}
 el.innerHTML=h;
}



/* ---------- sinteze de învățat (date/…/sinteze.js): în Citește și la finalul PDF-ului ---------- */
function sinFmt(t,link){let h=esc(t||"").replace(/\*\*(.+?)\*\*/g,"<b>$1</b>");
 if(link)h=h.replace(/\b(art\.\s*)(\d+(?:\^\d+)?)(?![\d^])(?!\s*din\s+(?:Legea|HG|OMJ|Codul|Cod|Ordin|Decizia|Hotăr|Regulament))/g,(m,a,n)=>(docById(cur)||{b:[]}).b.some(b=>b.t==="a"&&b.n===n)?`<a href="#" data-sart="${n}">${a}${supN(n)}</a>`:a+supN(n));
 else h=h.replace(/\^(\d+)/g,"<sup>$1</sup>");
 return h}
function sinHtml(sn,link,titlu){
 const f=t=>sinFmt(t,link),A=a=>a?` <span class="sArt">(${f(a)})</span>`:"";
 let h=`<div class="tSin"><h2 class="sTit">Sinteza${titlu?" – "+esc(titlu):""}</h2><p class="sSub">Rezumatul de învățat: ideile de bază, comparații, exemple, capcane, enumerări și autoverificare. Fiecare afirmație are articolul de unde vine.</p>`;
 const sec=(t,c)=>c?`<section class="sSec"><h3>${t}</h3>${c}</section>`:"";
 h+=sec("Pe scurt",(sn.peScurt||[]).map(p=>`<p>${f(p)}</p>`).join(""));
 if((sn.harta||[]).length)h+=sec("Harta actului",`<table class="sTab"><thead><tr><th>Partea</th><th>Articole</th><th>Ce găsești</th></tr></thead><tbody>${sn.harta.map(x=>`<tr><td>${f(x.p)}</td><td class="n">${f(x.a)}</td><td>${f(x.x)}</td></tr>`).join("")}</tbody></table>`);
 if((sn.teme||[]).length)h+=sec("Ideile de bază",sn.teme.map(t=>`<div class="sTema"><h4>${f(t.h)}</h4>${(t.p||[]).map(p=>`<p>${f(p)}</p>`).join("")}${(t.l||[]).length?`<ul>${t.l.map(x=>`<li>${f(x)}</li>`).join("")}</ul>`:""}</div>`).join(""));
 if((sn.tabele||[]).length)h+=sec("Comparații",sn.tabele.map(t=>`<div class="sTabW"><h4>${f(t.h)}</h4><div class="sScroll"><table class="sTab"><thead><tr>${(t.cap||[]).map(c=>`<th>${f(c)}</th>`).join("")}</tr></thead><tbody>${(t.r||[]).map(r=>`<tr>${r.map(c=>`<td>${f(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>${t.nota?`<p class="sNota">${f(t.nota)}</p>`:""}</div>`).join(""));
 if((sn.exemple||[]).length)h+=sec("Exemple din practică",sn.exemple.map((e,i)=>`<div class="sEx"><p><b>Exemplul ${i+1}.</b> ${f(e.caz)}</p><p><b>Rezolvare:</b> ${f(e.rez)}${A(e.art)}</p></div>`).join(""));
 if((sn.capcane||[]).length)h+=sec("Capcane de examen",`<ul class="sCap">${sn.capcane.map(c=>`<li>${f(c.x)}${A(c.art)}</li>`).join("")}</ul>`);
 if((sn.enumerari||[]).length)h+=sec("Enumerări de știut",sn.enumerari.map(e=>`<div class="sEnu"><p><b>${f(e.ce)}</b>${A(e.art)} – ${(e.el||[]).length} elemente</p><ol>${(e.el||[]).map(x=>`<li>${f(x)}</li>`).join("")}</ol>${e.mnemo?`<p class="sMn">Ca să le ții minte: ${f(e.mnemo)}</p>`:""}</div>`).join(""));
 if((sn.termene||[]).length)h+=sec("Termene și cifre",`<table class="sTab"><thead><tr><th>Termenul</th><th>Pentru ce</th><th>Art.</th></tr></thead><tbody>${sn.termene.map(t=>`<tr><td class="n"><b>${f(t.t)}</b></td><td>${f(t.ce)}</td><td class="n">${f(t.art)}</td></tr>`).join("")}</tbody></table>`);
 if((sn.legaturi||[]).length)h+=sec("Legături cu alte acte",`<ul>${sn.legaturi.map(l=>`<li><b>${esc(l.act)}:</b> ${sinFmt(l.x,false)}</li>`).join("")}</ul>`);
 if((sn.intrebari||[]).length)h+=sec("Autoverificare",link?`<p class="sSub">Răspunde în gând, apoi deschide răspunsul.</p>`+sn.intrebari.map((q,i)=>`<details class="sQ"><summary>${i+1}. ${f(q.q)}</summary><p>${f(q.r)}${A(q.art)}</p></details>`).join("")
  :`<ol class="sQl">${sn.intrebari.map(q=>`<li>${f(q.q)}</li>`).join("")}</ol><h4>Răspunsuri</h4><ol class="sRl">${sn.intrebari.map(q=>`<li>${f(q.r)}${A(q.art)}</li>`).join("")}</ol>`);
 if((sn.grile||[]).length&&link)h+=`<p class="sSub">${sn.grile.length} grile făcute după această sinteză sunt în <b>Exersez → Grile</b>, la sursa actului.</p>`;
 return h+`</div>`;
}
/* sinteza întregii bibliografii: termenele din toate actele, pe teme, ca să nu le amesteci */
function sinTotHtml(link){
 const ord=LEGI.docs.filter(d=>SIN[d.id]);if(!ord.length)return "";
 const f=t=>sinFmt(t,false);
 let h=`<div class="tSin sinTot"><h2 class="sTit">Sinteza bibliografiei${link?"":" – "+esc(numePost())}</h2><p class="sSub">Termenele și cifrele din toate actele, grupate pe teme: aici se văd cele care seamănă și se confundă ușor.</p>`;
 for(const tm of SIN_TEME){const rows=[];for(const d of ord)for(const t of (SIN[d.id].termene||[]))if(t.tema===tm)rows.push([d,t]);if(!rows.length)continue;
  h+=`<section class="sSec"><h3>${esc(tm)} <span class="sCnt">${rows.length}</span></h3><table class="sTab"><thead><tr><th>Termenul</th><th>Pentru ce</th><th>Unde</th></tr></thead><tbody>${rows.map(([d,t])=>`<tr><td class="n"><b>${f(t.t)}</b></td><td>${f(t.ce)}</td><td class="n">${esc(d.scurt)}, ${f(t.art)}</td></tr>`).join("")}</tbody></table></section>`}
 const leg=ord.flatMap(d=>(SIN[d.id].legaturi||[]).map(l=>[d,l]));
 if(leg.length)h+=`<section class="sSec"><h3>Cum se leagă actele între ele</h3><ul>${leg.map(([d,l])=>`<li><b>${esc(d.scurt)} → ${esc(l.act)}:</b> ${f(l.x)}</li>`).join("")}</ul></section>`;
 if(link)h+=`<section class="sSec"><h3>Sintezele pe acte</h3><div class="row">${ord.map(d=>`<button type="button" class="ghost" data-sindoc="${esc(d.id)}">${esc(d.scurt)}</button>`).join("")}</div></section>`;
 return h+`</div>`;
}
document.addEventListener("click",e=>{
 const v=e.target.closest("[data-sinv]");if(v){e.preventDefault();sinView=v.dataset.sinv==="1";renderReader();$("#reader").scrollIntoView({block:"start"});return}
 const a=e.target.closest("#reader [data-sart]");if(a){e.preventDefault();sinView=false;$("#q").value="";renderReader();const el=document.getElementById(`a-${cur}-${a.dataset.sart.replace("^","_")}`);if(el){el.scrollIntoView({block:"start"});el.classList.add("flash");setTimeout(()=>el.classList.remove("flash"),1600)}return}
 const s=e.target.closest("[data-sindoc]");if(s){e.preventDefault();cur=s.dataset.sindoc;sinView=true;$("#q").value="";renderCiteste();$("#reader").scrollIntoView({block:"start"})}
});

/* ---------- bibliografie descărcabilă: document de învățat (PDF prin „Salvează ca PDF” sau fișier HTML), cu sau fără marcaje ---------- */
const TERMEN=/((?:\b\d+(?:[.,]\d+)?|\b(?:o|un|una|două|doi|trei|patru|cinci|șase|șapte|opt|nouă|zece|cincisprezece|douăzeci|treizeci))\s+(?:de\s+)?(?:zile(?:\s+lucrătoare|\s+calendaristice)?|zi(?:\s+lucrătoare)?|ore|oră|luni|lună|ani|an|săptămâni|săptămână|minute|lei)(?![\wăâîșțşţ]))/gi;
const TCSS=`.tDoc{font:11.5pt/1.55 Georgia,"Times New Roman",serif;color:#161310;background:#fff;-webkit-print-color-adjust:exact;print-color-adjust:exact;
 --hlg:#f7dc6f;--hlv:#b9e2b0;--hlr:#f4bfcf}
.tDoc *{box-sizing:border-box}
.tDoc h1,.tDoc h2,.tDoc h3,.tDoc h4{font-family:"Helvetica Neue",Arial,sans-serif;color:#161310;margin:0}
.tDoc .tCov{break-after:page;padding-top:30mm}
.tDoc .tCov .tPost{font:600 11pt Arial,sans-serif;letter-spacing:.06em;text-transform:uppercase;color:#5b5346}
.tDoc .tCov h1{font-size:26pt;line-height:1.15;margin:8px 0 18px}
.tDoc .tCov p{margin:0 0 8px}
.tDoc .tBox{border:1px solid #cfc6b4;border-radius:6px;padding:10px 14px;margin:14px 0}
.tDoc .tBox h2{font-size:12pt;margin:0 0 6px}
.tDoc .tBox ul{margin:4px 0 0;padding-left:18px}
.tDoc .tToc{break-after:page}
.tDoc .tToc h2,.tDoc .tSec>h2{font-size:18pt;margin:0 0 12px}
.tDoc .tToc ol{list-style:none;padding:0;margin:0}
.tDoc .tToc li{display:flex;gap:10px;justify-content:space-between;border-bottom:1px dotted #bbb;padding:5px 0}
.tDoc .tToc li.l2{padding-left:18px;font-size:10.5pt}
.tDoc .tToc li span:last-child{white-space:nowrap;color:#5b5346}
.tDoc .tH{font-size:14pt;margin:22px 0 8px;padding-top:6px;border-top:2px solid #161310;break-after:avoid}
.tDoc .tH.l2{font-size:12pt;border-top:1px solid #8a8070}
.tDoc .tH small{display:block;font-weight:400;font-size:.85em;color:#3b352c}
.tDoc .tX{font-size:10pt;color:#5b5346;font-style:italic}
.tDoc .tA{margin:0 0 14px;padding:10px 0 0;border-top:1px solid #e2dccf}
.tDoc .tA h4{font-size:12.5pt;display:flex;gap:10px;align-items:baseline;break-after:avoid;margin-bottom:4px}
.tDoc .tA h4 .nr{font-size:15pt;white-space:nowrap}
.tDoc .tA h4 .ti{flex:1}
.tDoc .tA h4 .ck{font:400 10pt Arial,sans-serif;white-space:nowrap;color:#5b5346}
.tDoc .tTags{margin:0 0 4px}
.tDoc .tg{display:inline-block;font:600 8pt Arial,sans-serif;text-transform:uppercase;letter-spacing:.04em;border:1px solid currentColor;border-radius:3px;padding:0 5px;margin-right:5px}
.tDoc .tg.s{color:#a9432f}.tDoc .tg.e{color:#7a5a00}.tDoc .tg.c{color:#2e6b3a}.tDoc .tg.y{color:#2e5a72}
.tDoc .tA p,.tDoc .tCov p,.tDoc .tRez li,.tDoc .tNote,.tDoc .tSin p,.tDoc .tSin li{text-align:justify;hyphens:auto;-webkit-hyphens:auto}
.tDoc .tA p{margin:3px 0;orphans:3;widows:3}
.tDoc .tA p.alin{margin-top:6px}
.tDoc .tA p.lit{padding-left:22px;text-indent:-16px;margin:1px 0 1px 8px}
.tDoc .tA p.nota{font-size:9.5pt;color:#5b5346}
.tDoc .tm{font-weight:700}
.tDoc .acc-b{font-weight:700;color:#14347a}.tDoc .acc-u{text-decoration:underline;text-decoration-color:#7b2cbf;text-decoration-thickness:1.6px;text-underline-offset:2px}.tDoc .acc-m{background:#ffd49a;border-radius:2px;-webkit-box-decoration-break:clone;box-decoration-break:clone}
.tDoc .hl{border-radius:2px;-webkit-box-decoration-break:clone;box-decoration-break:clone}
.tDoc .hl-g{background:var(--hlg)}.tDoc .hl-v{background:var(--hlv)}.tDoc .hl-r{background:var(--hlr)}
.tDoc .hl-u{text-decoration:underline;text-decoration-color:#a9432f;text-decoration-thickness:1.5px;text-underline-offset:2px}
.tDoc .hl-n::after{content:"✎";font-size:.7em;vertical-align:super;margin-left:1px}
.tDoc .tNote{border-left:3px solid #2e5a72;background:#f3f0e8;padding:6px 10px;margin:6px 0 0;font-size:10pt;break-inside:avoid}
.tDoc .tNote div+div{margin-top:4px}
.tDoc .tMarc{break-after:page}
.tDoc .tMarc h2{font-size:18pt;margin:0 0 10px}
.tDoc .tMarc .r{margin:0 0 8px;break-inside:avoid}
.tDoc .tMarc .r b{font-family:Arial,sans-serif;font-size:9.5pt;color:#5b5346;display:block}
.tDoc .tSec{break-before:page}
.tDoc table{width:100%;border-collapse:collapse;font-size:10pt}
.tDoc th,.tDoc td{text-align:left;vertical-align:top;border-bottom:1px solid #ddd5c5;padding:4px 6px}
.tDoc th{font-family:Arial,sans-serif;font-size:9pt;color:#5b5346}
.tDoc td.n{white-space:nowrap}
.tDoc .tEnu{margin:0 0 10px;break-inside:avoid}
.tDoc .tEnu b{font-family:Arial,sans-serif}
.tDoc .tEnu ol{margin:2px 0 0;padding-left:20px;list-style:none}
.tDoc .tDocSep{break-before:page}
.tDoc .tRez h3{font-size:13pt;margin:16px 0 6px;break-after:avoid}
.tDoc .tRez ul{margin:0 0 8px;padding-left:20px}
.tDoc a{color:inherit}
.tDoc .tSin .sTit{font-size:20pt;margin:0 0 4px}
.tDoc .tSin .sSub{color:#5b5346;font-size:10pt;margin:0 0 10px}
.tDoc .tSin .sSec{margin:0 0 6px}
.tDoc .tSin h3{font-size:14pt;margin:18px 0 8px;padding-top:6px;border-top:2px solid #161310;break-after:avoid}
.tDoc .tSin h4{font-size:11.5pt;margin:12px 0 4px;break-after:avoid}
.tDoc .tSin p{margin:4px 0}
.tDoc .tSin ul,.tDoc .tSin ol{margin:4px 0 8px;padding-left:22px}
.tDoc .tSin li{margin:2px 0}
.tDoc .tSin .sArt{color:#5b5346;font-size:.9em;white-space:nowrap}
.tDoc .tSin .sTab{margin:4px 0 8px}
.tDoc .tSin td.n{white-space:nowrap}
.tDoc .tSin .sEx{border-left:3px solid #2e5a72;padding:4px 10px;margin:8px 0;break-inside:avoid}
.tDoc .tSin .sCap li::marker{content:"⚠  "}
.tDoc .tSin .sEnu{margin:6px 0 10px;break-inside:avoid}
.tDoc .tSin .sMn{font-style:italic;color:#3b352c}
.tDoc .tSin .sNota{font-size:9.5pt;color:#5b5346}
.tDoc .tSin .sCnt{font:400 10pt Arial,sans-serif;color:#5b5346}
.tDoc .tSin .sRl{font-size:10pt}
.tDoc .tg.st{color:#161310;letter-spacing:0;font-size:9pt}
.tDoc .stea{font:400 11pt Arial,sans-serif;letter-spacing:1px;white-space:nowrap;color:#161310}
.tLec .lPag{break-before:page}.tLec .lNr{font:700 10pt Arial,sans-serif;text-transform:uppercase;letter-spacing:.08em;color:#14347a;margin-top:6px}
.tLec h2{font-size:19pt;margin:2px 0 4px}.tLec h3{font-size:13pt;margin:16px 0 5px;color:#14347a}
.tLec .lSec p,.tLec .lEx,.tLec .lCap li,.tLec .lPs li,.tLec .lRasp li{text-align:justify;hyphens:auto;-webkit-hyphens:auto}
.tLec .lSec p{margin:4px 0}.tLec .lLista{margin:4px 0 6px;padding-left:20px}
.tLec .lRef{color:#4a4a4a;font-size:.9em}.tLec .lObj{border:1.2pt solid #14347a;border-radius:6px;padding:6px 12px;margin:8px 0 4px;background:#eef3fc}.tLec .lObj ul{margin:3px 0 0;padding-left:18px}
.tLec .lEx{border-left:3pt solid #2f7d4f;background:#edf6f0;padding:5px 10px;margin:8px 0;break-inside:avoid}
.tLec .lCap{border:1.2pt solid #b3261e;border-radius:6px;padding:6px 12px;margin:12px 0;background:#fdf0ee;break-inside:avoid}.tLec .lCap b{color:#b3261e}
.tLec .lPs{border:1.2pt solid #7b2cbf;border-radius:6px;padding:6px 12px;margin:12px 0;background:#f6f0fc;break-inside:avoid}.tLec .lPs b{color:#7b2cbf}
.tLec .lCap ul,.tLec .lPs ul{margin:3px 0 0;padding-left:18px}
.tLec .lTab{border-collapse:collapse;width:100%;margin:8px 0;font-size:9.8pt;break-inside:auto}.tLec .lTab th,.tLec .lTab td{border:.7pt solid #8a8070;padding:3px 6px;vertical-align:top;text-align:left}.tLec .lTab th{background:#eef3fc;font-family:Arial,sans-serif}
.tLec .lGr{padding-left:20px}.tLec .lGr>li{margin:6px 0;break-inside:avoid}.tLec .lGr p{margin:0}.tLec .lOpt{margin:2px 0;padding-left:20px}
.tLec .lQ,.tLec .lSp{margin:12px 0}.tLec .lCer{padding-left:20px}
.tLec .lRefs{font:400 9.5pt Arial,sans-serif;color:#5b5346;margin:12px 0}
.tLec .lRasp{break-before:page;font-size:10pt}.tLec .lRasp ul{padding-left:18px}
.tDoc.tCaiet{page:caiet;font-size:10.5pt;line-height:1.5}
@page caiet{size:A4;margin:14mm 16mm 14mm 16mm}
.tCaiet .tA p{margin:2px 0}
.tCaiet .cPg,.tCaiet .cSec{break-before:page}
.tCaiet h2{font-size:18pt;margin:0 0 10px}
.tCaiet h3{font-size:13pt;margin:14px 0 6px}
.tCaiet .cNota{font:400 9.5pt Arial,sans-serif;color:#5b5346;margin:2px 0 8px}
.tCaiet .cIntro,.tCaiet .cFir div,.tCaiet .cRet li,.tCaiet .cPe,.tCaiet .cGl dd,.tCaiet .cBx div{text-align:justify;hyphens:auto;-webkit-hyphens:auto}
.tCaiet .cScr{margin:6px 0 4px;break-inside:avoid}
.tCaiet .cEt{font:italic 400 9pt Arial,sans-serif;color:#5b5346}
.tCaiet .cLn{height:8mm;border-bottom:.7pt solid #8a8070}
.tCaiet .cFr{border:1pt dashed #6b6255;border-radius:4px;margin:10px 0;position:relative;break-inside:avoid}
.tCaiet .cFr span{position:absolute;top:3px;left:8px;font:italic 400 9pt Arial,sans-serif;color:#5b5346}
.tCaiet .cFir{list-style:none;padding:0;margin:8px 0}
.tCaiet .cFir li{display:flex;gap:10px;align-items:flex-start;margin:0 0 7px;break-inside:avoid}
.tCaiet .cRol{flex:0 0 13mm;text-align:center;font:700 8.5pt Arial,sans-serif;text-transform:uppercase;border:1pt solid #161310;border-radius:3px;padding:1px 0}
.tCaiet .cRol.r-cum{border-style:dashed}.tCaiet .cRol.r-cine{border-style:double;border-width:3px}
.tCaiet .cRet{border:1pt solid #cfc6b4;border-radius:5px;padding:6px 12px;margin:10px 0;break-inside:avoid}
.tCaiet .cRet ul{margin:4px 0 0;padding-left:18px}
.tCaiet .cQs ol{margin:4px 0;padding-left:20px}
.tCaiet .cPe{border-left:3pt solid #161310;background:#f3f0e8;padding:5px 10px;margin:6px 0;font-size:10.5pt;break-inside:avoid}
.tCaiet .cA{break-inside:auto}
.tCaiet .cA h4{flex-wrap:wrap}
.tCaiet .cDoc{font:400 8.5pt Arial,sans-serif;color:#5b5346;white-space:nowrap}
.tCaiet .cPasi{list-style:none;padding:0;margin:8px 0}
.tCaiet .cPasi>li{break-inside:avoid}
.tCaiet .cPasi>li+li::before{content:"↓";display:block;text-align:center;font:700 14pt Arial,sans-serif;line-height:1.2}
.tCaiet .cBx{border:1.2pt solid #161310;border-radius:5px;padding:5px 10px;font-size:10.5pt}
.tCaiet .cBx b{font-family:Arial,sans-serif}
.tCaiet .cArt{font:400 9pt Arial,sans-serif;color:#5b5346}
.tCaiet .cRam{display:grid;grid-template-columns:repeat(var(--n),1fr);gap:8px;margin-top:4px}
.tCaiet .cRam>div{border-left:1pt dashed #6b6255;padding-left:6px}
.tCaiet .cRam>div::before{content:"↓";display:block;font:700 13pt Arial,sans-serif;line-height:1.1}
.tCaiet .cEtR{font:700 9pt Arial,sans-serif;text-transform:uppercase;margin:2px 0}
.tCaiet .cGl{columns:2;column-gap:8mm;margin:0}
.tCaiet .cTer{break-inside:avoid;margin:0 0 6px}
.tCaiet .cGl dt{font:700 10.5pt Arial,sans-serif}.tCaiet .cGl dd{margin:0;font-size:10pt}
.tCaiet .cLit{font:700 14pt Arial,sans-serif;border-bottom:1pt solid #161310;margin:8px 0 4px;break-after:avoid}
.tCaiet .cHw{break-inside:avoid;margin:0 0 6mm}
.tCaiet .cHarta .cCen{border:2pt solid #161310;border-radius:20px;padding:5px 12px;text-align:center;font:700 11pt Arial,sans-serif;margin:4px auto 8px;max-width:75%}
.tCaiet .cRamuri{display:grid;grid-template-columns:repeat(auto-fit,minmax(45mm,1fr));gap:6px}
.tCaiet .cRm{border:1pt solid #6b6255;border-radius:5px;padding:4px 8px;font-size:9.5pt}
.tCaiet .cRm ul{margin:2px 0 0;padding-left:14px}
.tCaiet .cGr{break-inside:avoid;margin:0 0 4px}
.tCaiet .cTema>h3{font-size:16pt;margin-top:0}`;
(()=>{const st=document.createElement("style");st.id="tiparCss";st.textContent=TCSS+`
#tipar{display:none}
@media print{body.tipar>*:not(#tipar){display:none!important}body.tipar #tipar{display:block}body.tipar{background:#fff!important}
 @page{size:A4;margin:16mm 40mm 16mm 16mm}}`;document.head.appendChild(st)})();
const numePost=()=>(document.querySelector('.posturi a[aria-current] span')?.childNodes[0]?.textContent||document.title).trim();
const azi=()=>new Date().toLocaleDateString("ro-RO",{day:"2-digit",month:"2-digit",year:"numeric"});
function bold(t){return esc(t).replace(TERMEN,'<b class="tm">$1</b>')}
function ctxTermen(p,i,len){let a=Math.max(0,i-70),b=Math.min(p.length,i+len+70);a=p.lastIndexOf(" ",a)+1;const e=p.indexOf(" ",b);b=e<0?p.length:e;return (a>0?"…":"")+p.slice(a,b).trim()+(b<p.length?"…":"")}
function marcajeDoc(id){return Object.keys(S.hl).filter(k=>k.split("|")[0]===id&&S.hl[k].length).sort((x,y)=>parseInt(x.split("|")[1])-parseInt(y.split("|")[1]))}
/* un act normativ → HTML; marcajele se aplică după, pe DOM (hlApply), pe același text ca în Citește */
function docTipar(d,marc,inTot){
 const s=SURSE.find(x=>x.id===d.id)||{},arts=d.b.filter(b=>b.t==="a"),toc=[],enu=[],ter=[];let body="",hi=0;
 for(const b of d.b){
  if(b.t==="h"){const l2=!/^(TITLUL|PARTEA|CARTEA)/i.test(b.k),id=`t-${d.id}-${hi++}`;toc.push({t:`${b.k} ${b.n}`,x:b.x,id,l2,a:null,z:null});
   body+=`<h3 class="tH${l2?" l2":""}" id="${id}">${esc(b.k)} ${esc(b.n)}<small>${esc(b.x)}</small></h3>`;continue}
  if(b.t==="x"){body+=`<p class="tX">${esc(b.x)}</p>`;continue}
  if(b.t!=="a")continue;
  const t=toc[toc.length-1];if(t){if(!t.a)t.a=b.n;t.z=b.n}
  const key=d.id+":"+b.n,hk=d.id+"|"+b.n,lits=b.p.filter(p=>LIT.test(p)),sub=EXART.has(key),en=lits.length>=3,com=COM.has(key),rd=!!S.read[artId(d.id,b.n)];
  if(en)enu.push({n:b.n,ti:b.ti,l:lits.map(p=>{const m=p.match(/^([a-zăâîșțşţ]\))\s*(.*)$/);const r=m?m[2]:p;return [m?m[1]:"",r.length>110?r.slice(0,r.lastIndexOf(" ",105))+" …":r]})});
  let ps="";
  for(const p of b.p){
   if(p.startsWith("§")){ps+=`<p class="nota">${esc(p.slice(1))}</p>`;continue}
   TERMEN.lastIndex=0;let m;while((m=TERMEN.exec(p)))ter.push({n:b.n,t:m[1],c:ctxTermen(p,m.index,m[1].length)});
   ps+=`<p class="${LIT.test(p)?"lit":/^\(\d/.test(p)?"alin":""}">${ACC&&S.acc!==false&&ACC[hk]?esc(p):bold(p)}</p>`}
  const tags=(CA?`<span class="tg st">${"★".repeat(stea(d.id,b.n))}${"☆".repeat(3-stea(d.id,b.n))}</span>`:"")+(sub?'<span class="tg s">picat la examen</span>':"")+(en?'<span class="tg e">enumerare</span>':"")+(com?'<span class="tg c">comun</span>':"")+(b.y?`<span class="tg y">${esc(b.y)}</span>`:"");
  const note=marc?(S.hl[hk]||[]).filter(x=>x.n):[];
  body+=`<section class="tA art" data-hk="${esc(hk)}"><h4><span class="nr">Art. ${supN(b.n)}</span><span class="ti">${esc(b.ti||"")}</span><span class="ck">${rd?"☑":"☐"} citit</span></h4>${tags?`<div class="tTags">${tags}</div>`:""}${ps}${note.length?`<div class="tNote">${note.map(x=>`<div><b>✎ Nota mea</b> la „${esc(x.q.length>80?x.q.slice(0,78)+"…":x.q)}”: ${esc(x.n)}</div>`).join("")}</div>`:""}</section>`;
 }
 const nSub=arts.filter(b=>EXART.has(d.id+":"+b.n)).length;
 let h=`<div class="${inTot?"tDocSep ":""}tOne">`;
 h+=`<section class="tCov"><div class="tPost">${esc(numePost())} · bibliografie de concurs</div><h1>${esc(d.titlu)}</h1>
 ${s.cer?`<p><b>Ce se cere în anunț:</b> ${esc(s.cer)}</p>`:""}
 <p>${arts.length} articole${nSub?` · ${nSub} au picat la examenele anterioare`:""} · ${enu.length} enumerări · document generat pe ${azi()}${marc?" · <b>cu marcajele mele</b>":""}</p>
 <p style="font-size:10pt">Textul: forma actualizată din aplicație${d.fisier&&/^https?:/.test(d.fisier)?` (sursa: ${esc(d.fisier)})`:""}${s.obs?`. ${esc(s.obs)}`:""}</p>
 <div class="tBox"><h2>Cum înveți din el</h2><ul><li>Citește un titlu sau un capitol odată; bifează „☐ citit” la fiecare articol.</li><li>Articolele <span class="tg s">picat la examen</span> au fost cerute la examenele anterioare: învață-le primele.</li><li>Cele cu <span class="tg e">enumerare</span> se pretează la „Enumerați…”: la final ai lista lor, pentru repetat.</li>${ACC&&S.acc!==false?`<li><b>Evidențierile profesorului:</b> <span class="acc acc-b">îngroșat</span> = ce se cere (noțiunea, elementele enumerării); <span class="acc acc-u">subliniat</span> = termene, cifre, cine decide; <span class="acc acc-m">fundal portocaliu</span> = capcane (excepții, „numai”, „nu”) și formulări cerute la examen.</li>`:"<li><b>Termenele și cifrele</b> sunt îngroșate.</li>"}${SIN[d.id]?"<li>La final ai <b>sinteza actului</b>: ideile de bază, comparații, exemple, capcane, enumerări, termene și întrebări de autoverificare cu răspunsuri.</li>":"<li>La final ai fișa termenelor și a enumerărilor, cu articolul.</li>"}<li>Marginea din dreapta e pentru notițele tale.</li></ul></div></section>`;
 if(marc){const ks=marcajeDoc(d.id),tot=ks.reduce((x,k)=>x+S.hl[k].length,0);
  h+=`<section class="tMarc"><h2>Ce am marcat</h2>${tot?`<p>${tot} ${tot===1?"marcaj":"marcaje"} în ${ks.length} ${ks.length===1?"articol":"articole"}.</p>`+ks.map(k=>S.hl[k].map(x=>`<div class="r"><b>Art. ${supN(k.split("|")[1])}</b><span class="hl${x.c?" hl-"+x.c:""}${x.u?" hl-u":""}">${esc(x.q)}</span>${x.n?`<div>✎ ${esc(x.n)}</div>`:""}</div>`).join("")).join(""):"<p>Nu ai încă marcaje în acest act. În aplicație, la Citește, selectează textul unui articol ca să-l evidențiezi, subliniezi sau să adaugi o notă.</p>"}</section>`}
 if(toc.length>1)h+=`<section class="tToc"><h2>Cuprins</h2><ol>${toc.map(t=>`<li class="${t.l2?"l2":""}"><span>${esc(t.t)} – ${esc(t.x)}</span><span>${t.a?`art. ${supN(t.a)}${t.z!==t.a?"–"+supN(t.z):""}`:""}</span></li>`).join("")}</ol></section>`;
 h+=`<section class="tBody"><h2 style="font-size:18pt;margin:0 0 6px">${esc(d.scurt||d.titlu)}</h2>${body}</section>`;
 if(SIN[d.id])h+=`<section class="tSec">${sinHtml(SIN[d.id],false,d.scurt||d.titlu)}</section>`;
 else if(ter.length||enu.length){h+=`<section class="tSec"><h2>Fișă de recapitulare – ${esc(d.scurt||d.titlu)}</h2>`;
  if(ter.length){const vaz=new Set();h+=`<h3 style="font-size:13pt;margin:6px 0">Termene și cifre</h3><table><thead><tr><th>Art.</th><th>Termenul</th><th>În text</th></tr></thead><tbody>${ter.filter(x=>{const k=x.n+"|"+x.c;if(vaz.has(k))return false;vaz.add(k);return true}).map(x=>`<tr><td class="n">${supN(x.n)}</td><td class="n"><b>${esc(x.t)}</b></td><td>${esc(x.c)}</td></tr>`).join("")}</tbody></table>`}
  if(enu.length)h+=`<h3 style="font-size:13pt;margin:16px 0 6px">Enumerări de știut</h3>${enu.map(x=>`<div class="tEnu"><b>Art. ${supN(x.n)}${x.ti?" – "+esc(x.ti):""}</b> <span style="color:#5b5346">(${x.l.length} elemente)</span><ol>${x.l.map(([l,t])=>`<li>${esc(l)} ${esc(t)}</li>`).join("")}</ol></div>`).join("")}`;
  h+=`</section>`}
 return h+`</div>`;
}
function rezTipar(R,inTot){
 return `<div class="${inTot?"tDocSep ":""}tOne"><section class="tCov"><div class="tPost">${esc(numePost())} · bibliografie de concurs</div><h1>${esc(R.titlu)}</h1><p>${esc(R.nota||"")}</p><p>Rezumat pe capitole, făcut pentru aplicație · document generat pe ${azi()}</p></section>
 <section class="tRez">${R.sectiuni.map((x,i)=>`<h3>${S.ped[R.id+":"+i]?"☑":"☐"} ${esc(x.h)}</h3><ul>${x.p.map(p=>`<li>${bold(p)}</li>`).join("")}</ul>`).join("")}</section></div>`;
}
function construiesteTipar(ce,marc){
 if(ce==="caiet"&&CA)return caietTipar();
 if(LEC&&String(ce).startsWith("lec:"))return lectiiTipar(ce);
 const docs=ce==="tot"?[...LEGI.docs].sort((a,b)=>{const o=POST.ordine||[],i=o.indexOf(a.id),j=o.indexOf(b.id);return (i<0?99:i)-(j<0?99:j)}):LEGI.docs.filter(d=>d.id===ce);
 const rez=ce==="tot"?REZ:REZ.filter(r=>r.id===ce);
 let h=`<div class="tDoc">`,first=true;
 for(const d of docs){h+=docTipar(d,marc,!first);first=false}
 for(const r of rez){h+=rezTipar(r,!first);first=false}
 if(ce==="tot"&&Object.keys(SIN).length)h+=`<div class="tDocSep tOne">${sinTotHtml(false)}</div>`;
 h+=`</div>`;
 const box=document.createElement("div");box.innerHTML=h;accApply(box);if(marc)hlApply(box);
 const d1=docs[0]||{},r1=rez[0]||{};
 const nume=(ce==="tot"?`Bibliografie ${numePost()}`:(d1.scurt||r1.titlu||d1.titlu||"Document"))+(marc?" – cu marcajele mele":"")+" – de învățat";
 return {box,nume:nume.replace(/[\/\\:*?"<>|]+/g,"-").replace(/\s+/g," ").trim()};
}
function tipareste(ce,marc){
 const {box,nume}=construiesteTipar(ce,marc);let t=$("#tipar");if(!t){t=document.createElement("div");t.id="tipar";document.body.appendChild(t)}
 t.replaceChildren(...box.childNodes);document.body.classList.add("tipar");const dt=document.title;document.title=nume;
 const fin=()=>{document.body.classList.remove("tipar");t.replaceChildren();document.title=dt;removeEventListener("afterprint",fin)};
 addEventListener("afterprint",fin);
 setTimeout(()=>{try{window.print()}catch(e){fin();descarcaHtml(ce,marc)}},60);
}
function descarcaHtml(ce,marc){
 const {box,nume}=construiesteTipar(ce,marc);
 const full=`<!DOCTYPE html><html lang="ro"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(nume)}</title><style>${TCSS}
body{margin:0;background:#fff}.tDoc{max-width:820px;margin:0 auto;padding:20px 18px 60px}.tDoc .tCov{padding-top:10px}
@media print{.tDoc{padding:0;max-width:none}@page{size:A4;margin:16mm 40mm 16mm 16mm}}</style></head><body>${box.innerHTML}</body></html>`;
 const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([full],{type:"text/html;charset=utf-8"}));a.download=nume+".html";document.body.appendChild(a);a.click();
 setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},4000);
}
function dlBox(id){
 const nM=id==="tot"?Object.values(S.hl).reduce((x,l)=>x+l.length,0):marcajeDoc(id).reduce((x,k)=>x+S.hl[k].length,0),rez=REZ.some(r=>r.id===id);
 return `<div class="dlBox"><div class="row"><b>Descarcă${id==="tot"?" toată bibliografia":" acest document"}:</b></div><div class="row"><button type="button" data-dl="${esc(id)}" data-dlm="0">⬇ PDF de învățat</button>${rez?"":`<button type="button" class="ghost" data-dl="${esc(id)}" data-dlm="1">⬇ PDF cu marcajele mele${nM?` (${nM})`:""}</button>`}</div><p class="muted">Se deschide fereastra de printare: la „Imprimantă” alege <b>Salvează ca PDF</b>. Nu merge? <a href="#" data-dlh="${esc(id)}" data-dlm="0">descarcă fișierul</a>${rez?"":` · <a href="#" data-dlh="${esc(id)}" data-dlm="1">cu marcajele mele</a>`} (se deschide în browser, se poate printa).</p>${id==="tot"?"":`<div class="row dlTot"><b>Toată bibliografia, într-un singur PDF:</b><button type="button" class="ghost" data-dl="tot" data-dlm="0">⬇ PDF</button><button type="button" class="ghost" data-dl="tot" data-dlm="1">⬇ cu marcajele mele</button></div>`}</div>`;
}
document.addEventListener("click",e=>{
 const b=e.target.closest("[data-dl]");if(b){e.preventDefault();tipareste(b.dataset.dl,b.dataset.dlm==="1");return}
 const h=e.target.closest("[data-dlh]");if(h){e.preventDefault();descarcaHtml(h.dataset.dlh,h.dataset.dlm==="1")}
});

/* ---------- raportare probleme: deschide o raportare nouă pe GitHub, cu contextul completat ---------- */
(function(){
 const REPO="https://github.com/GabiHro/TCO-ANP/issues/new";
 let ver="web",selTxt="",selT=0;
 if(window.caches&&caches.keys)caches.keys().then(k=>{const v=k.find(x=>/^concurs-anp-(?!fonturi)/.test(x));if(v)ver=v.replace("concurs-anp-","")}).catch(()=>{});
 document.addEventListener("selectionchange",()=>{const s=String(window.getSelection()||"").trim();if(s){selTxt=s.slice(0,500);selT=Date.now()}});
 const scurt=t=>String(t||"").replace(/\s+/g," ").trim().slice(0,300);
 function context(){
  const v=location.hash.slice(1)||"acasa",sec=document.querySelector(`section[data-v="${v}"]`);
  const L=[];
  L.push("Postul: "+((window.POST&&POST.id)||"?")+" – "+document.title);
  L.push("Secțiunea: "+(sec&&sec.querySelector("h1")?scurt(sec.querySelector("h1").textContent):v)+" (#"+v+")");
  try{if(v==="oficiale"&&typeof ofDesch!=="undefined"&&ofDesch){const o=ofGet(ofDesch);L.push("Subiect deschis: "+ofDesch+(o?" – "+scurt(o.q||o.enunt):""))}}catch(e){}
  try{if(v==="grile"&&Q&&Q.list&&Q.list.length){const g=GRILE[Q.list[Q.i]];if(g)L.push("Grila: "+GID[Q.list[Q.i]]+" · "+srcName(g.s)+", "+g.r+" – "+scurt(g.q))}}catch(e){}
  try{if(v==="examen"&&S.ex)L.push("Examen în lucru: "+S.ex.v)}catch(e){}
  try{if(v==="psihologic"&&typeof PX!=="undefined"&&PX&&PX.k)L.push("Test psihologic: "+PX.k)}catch(e){}
  const q=sec&&sec.querySelector(".exQ, .q, h2");if(q&&!L.some(x=>x.startsWith("Subiect")))L.push("Pe ecran: "+scurt(q.textContent));
  if(selTxt&&Date.now()-selT<120000)L.push("Text selectat: „"+scurt(selTxt)+"”");
  L.push("Versiunea: "+ver);
  L.push("Dispozitiv: "+scurt(navigator.userAgent).slice(0,160)+" · ecran "+innerWidth+"×"+innerHeight);
  return L}
 function link(){
  const C=context(),v=location.hash.slice(1)||"acasa";
  const titlu="Problemă: "+v+" – ";
  const corp="**Ce e greșit:**\n\n\n\n**Cum ar trebui să fie (dacă știi):**\n\n\n\n---\n_Completat automat de aplicație:_\n"+C.map(x=>"- "+x).join("\n");
  return REPO+"?title="+encodeURIComponent(titlu)+"&body="+encodeURIComponent(corp)}
 const st=document.createElement("style");
 st.textContent="#raport{position:fixed;right:12px;bottom:12px;z-index:50;display:inline-flex;align-items:center;gap:6px;padding:8px 12px;border-radius:999px;background:var(--bg,#111);color:inherit;border:1px solid currentColor;opacity:.85;font-size:14px;text-decoration:none;box-shadow:0 2px 10px rgba(0,0,0,.35)}#raport:hover,#raport:focus{opacity:1}@media (max-width:600px){#raport{padding:6px 10px;font-size:13px;right:8px;bottom:8px}}@media print{#raport{display:none}}";
 document.head.appendChild(st);
 const a=document.createElement("a");a.id="raport";a.target="_blank";a.rel="noopener";a.href=REPO;
 a.title="Raportează o greșeală sau o problemă. Dacă selectezi întâi textul greșit, îl trimit și pe acela.";
 a.innerHTML='<span aria-hidden="true">⚑</span> Raportează o problemă';
 const upd=()=>{a.href=link()};
 a.addEventListener("pointerdown",upd);a.addEventListener("focus",upd);a.addEventListener("click",upd);
 document.body.appendChild(a);
})();
}
