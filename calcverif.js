/* Proba la calculator – exerciții cu verificare automată.
   Candidatul lucrează în Word / Excel / PowerPoint (sau arhivează un director), încarcă fișierul,
   iar aplicația îl deschide în browser (fișierele Office sunt arhive zip cu XML) și verifică
   fiecare cerință. Nimic nu pleacă de pe dispozitiv. Se încarcă după app.js (folosește S și save). */
(function(){
const box=document.getElementById("calcAuto");if(!box)return;
const esc=t=>String(t==null?"":t).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));

/* ---------- zip ---------- */
async function inflate(u8){const ds=new DecompressionStream("deflate-raw");const s=new Blob([u8]).stream().pipeThrough(ds);return new Uint8Array(await new Response(s).arrayBuffer())}
async function unzip(buf){
 const b=new Uint8Array(buf),dv=new DataView(buf);let e=-1;
 for(let i=b.length-22;i>=Math.max(0,b.length-66000);i--)if(dv.getUint32(i,true)===0x06054b50){e=i;break}
 if(e<0)throw new Error("nu este o arhivă zip / un fișier Office valid");
 const n=dv.getUint16(e+10,true);let p=dv.getUint32(e+16,true);const out={};
 for(let k=0;k<n;k++){
  if(dv.getUint32(p,true)!==0x02014b50)break;
  const fl=dv.getUint16(p+8,true),met=dv.getUint16(p+10,true),cs=dv.getUint32(p+20,true),nl=dv.getUint16(p+28,true),xl=dv.getUint16(p+30,true),cl=dv.getUint16(p+32,true),lo=dv.getUint32(p+42,true);
  const name=new TextDecoder("utf-8").decode(b.subarray(p+46,p+46+nl)).replace(/\\/g,"/");
  const ln=dv.getUint16(lo+26,true),lx=dv.getUint16(lo+28,true),st=lo+30+ln+lx;
  out[name]={met,data:b.subarray(st,st+cs)};p+=46+nl+xl+cl}
 const cache={};
 return {names:Object.keys(out),async bytes(nm){const f=out[nm];if(!f)return null;return f.met===0?f.data:await inflate(f.data)},
  async text(nm){if(!(nm in cache)){const x=await this.bytes(nm);cache[nm]=x?new TextDecoder("utf-8").decode(x):null}return cache[nm]},
  async xml(nm){const t=await this.text(nm);return t?new DOMParser().parseFromString(t,"application/xml"):null}};
}
/* ---------- XML ---------- */
const X=(el,n)=>el?[...el.getElementsByTagNameNS("*",n)]:[];
const X1=(el,n)=>X(el,n)[0]||null;
const kids=(el,n)=>el?[...el.children].filter(c=>c.localName===n):[];
const kid=(el,n)=>kids(el,n)[0]||null;
const at=(el,n)=>{if(!el)return null;for(const a of el.attributes)if(a.localName===n)return a.value;return null};
const norm=t=>String(t||"").replace(/[ş]/g,"ș").replace(/[ţ]/g,"ț").replace(/[Ş]/g,"Ș").replace(/[Ţ]/g,"Ț").replace(/\s+/g," ").trim().toLowerCase();
const fara=t=>norm(t).normalize("NFD").replace(/[̀-ͯ]/g,"");
const contine=(t,s)=>fara(t).includes(fara(s));

/* ---------- Word ---------- */
async function citesteWord(z){
 const doc=await z.xml("word/document.xml");if(!doc)throw new Error("fișierul nu este un document Word (.docx)");
 const sty=await z.xml("word/styles.xml"),num=await z.xml("word/numbering.xml");
 const styles={};X(sty,"style").forEach(s=>styles[at(s,"styleId")]=s);
 const defPara=X(sty,"style").find(s=>at(s,"type")==="paragraph"&&at(s,"default")==="1");
 const docDefR=X1(X1(sty,"rPrDefault"),"rPr"),docDefP=X1(X1(sty,"pPrDefault"),"pPr");
 const lantStil=id=>{const r=[];let s=styles[id],g=0;while(s&&g++<20){r.push(s);const b=kid(s,"basedOn");s=b?styles[at(b,"val")]:null}return r};
 const pStil=p=>{const ps=kid(kid(p,"pPr"),"pStyle");return ps?lantStil(at(ps,"val")):defPara?lantStil(at(defPara,"styleId")):[]};
 const runProp=(r,p,name)=>{
  const rp=kid(r,"rPr");let e=kid(rp,name);if(e)return e;
  const rs=kid(rp,"rStyle");if(rs)for(const s of lantStil(at(rs,"val"))){e=kid(kid(s,"rPr"),name);if(e)return e}
  for(const s of pStil(p)){e=kid(kid(s,"rPr"),name);if(e)return e}
  return kid(docDefR,name)};
 const parProp=(p,name)=>{let e=kid(kid(p,"pPr"),name);if(e)return e;for(const s of pStil(p)){e=kid(kid(s,"pPr"),name);if(e)return e}return kid(docDefP,name)};
 const on=e=>!!e&&!["0","false","off","none"].includes(at(e,"val"));
 const txt=el=>X(el,"t").map(t=>t.textContent).join("");
 const body=X1(doc,"body");const pars=X(body,"p");
 const runs=p=>X(p,"r").filter(r=>txt(r).trim());
 const font=(r,p)=>{const f=runProp(r,p,"rFonts");if(!f)return "";const v=at(f,"ascii")||at(f,"hAnsi");if(v)return v;const th=at(f,"asciiTheme")||"";return th.startsWith("major")?"implicit al temei pentru titluri":"implicit al temei (Aptos/Calibri)"};
 const marime=(r,p)=>{const e=runProp(r,p,"sz");return e?+at(e,"val")/2:null};
 const numFmt=p=>{const np=parProp(p,"numPr");if(!np||!num)return null;const id=at(kid(np,"numId"),"val"),lvl=at(kid(np,"ilvl"),"val")||"0";if(!id||id==="0")return null;
  const n=X(num,"num").find(x=>at(x,"numId")===id);if(!n)return null;const aid=at(kid(n,"abstractNumId"),"val");const an=X(num,"abstractNum").find(x=>at(x,"abstractNumId")===aid);
  const l=kids(an,"lvl").find(x=>at(x,"ilvl")===lvl);return at(kid(l,"numFmt"),"val")};
 const anteturi=[],subsoluri=[];for(const nm of z.names){if(/^word\/header\d*\.xml$/.test(nm))anteturi.push(await z.xml(nm));if(/^word\/footer\d*\.xml$/.test(nm))subsoluri.push(await z.xml(nm))}
 return {doc,body,pars,runs,txt,runProp,parProp,on,font,marime,numFmt,styles,lantStil,anteturi,subsoluri,sectPr:X(body,"sectPr").pop()};
}
const W=fn=>async z=>fn(await citesteWord(z));
const parCu=(w,s)=>w.pars.find(p=>contine(w.txt(p),s));
const twCm=v=>Math.round(+v/567*100)/100;
function tblStilProp(w,tbl,cale){/* proprietăți din stilul tabelului: ["tblPr","tblBorders"] sau firstRow */
 const ts=kid(kid(tbl,"tblPr"),"tblStyle");if(!ts)return null;
 for(const s of w.lantStil(at(ts,"val"))){let e=s;for(const c of cale){if(c.startsWith("firstRow")){e=kids(e,"tblStylePr").find(x=>at(x,"type")==="firstRow");}else e=kid(e,c);if(!e)break}if(e)return e}return null}
function primulRand(w,tbl){const tr=kids(tbl,"tr")[0];if(!tr)return {tr:null};const look=kid(kid(tbl,"tblPr"),"tblLook");
 const fr=look?(at(look,"firstRow")==="1"||((parseInt(at(look,"val")||"0",16)&0x20)>0)):false;return {tr,fr}}

/* ---------- Excel ---------- */
async function citesteExcel(z){
 const wb=await z.xml("xl/workbook.xml");if(!wb)throw new Error("fișierul nu este un registru Excel (.xlsx)");
 const rels=await z.xml("xl/_rels/workbook.xml.rels"),ssx=await z.xml("xl/sharedStrings.xml"),stx=await z.xml("xl/styles.xml");
 const sst=X(ssx,"si").map(si=>X(si,"t").map(t=>t.textContent).join(""));
 const tinta=id=>{const r=X(rels,"Relationship").find(x=>at(x,"Id")===id);if(!r)return null;const t=at(r,"Target");return t.startsWith("/")?t.slice(1):"xl/"+t.replace(/^\.\//,"")};
 const foi=[];for(const s of X(wb,"sheet")){const x=await z.xml(tinta(at(s,"id")));foi.push({nume:at(s,"name"),x})}
 const xfs=kids(kid(X1(stx,"styleSheet"),"cellXfs"),"xf"),fonts=kids(X1(stx,"fonts"),"font"),borders=kids(X1(stx,"borders"),"border");
 const fmts={};X(stx,"numFmt").forEach(f=>fmts[at(f,"numFmtId")]=at(f,"formatCode"));
 const celule=f=>{const m={};for(const c of X(f.x,"c")){const r=at(c,"r"),t=at(c,"t"),v=kid(c,"v"),fe=kid(c,"f");let val=v?v.textContent:null;
   if(t==="s"&&val!=null)val=sst[+val];else if(t==="inlineStr")val=X(c,"t").map(x=>x.textContent).join("");
   m[r]={r,val,num:t==="s"||t==="str"||t==="inlineStr"||t==="b"?NaN:parseFloat(val),f:fe?{text:fe.textContent,si:at(fe,"si"),t:at(fe,"t"),ref:at(fe,"ref")}:null,s:+(at(c,"s")||0)}}
  /* formulele partajate: textul de la prima celulă, cu rândurile/coloanele deplasate */
  const sh={};Object.values(m).forEach(c=>{if(c.f&&c.f.t==="shared"&&c.f.text)sh[c.f.si]=c});
  Object.values(m).forEach(c=>{if(c.f&&c.f.t==="shared"&&!c.f.text&&sh[c.f.si])c.f.text=deplaseaza(sh[c.f.si].f.text,sh[c.f.si].r,c.r)});return m};
 const stil=i=>{const x=xfs[i]||null;return {x,font:fonts[+at(x,"fontId")||0],border:borders[+at(x,"borderId")||0],fmt:at(x,"numFmtId")}};
 return {foi,celule,stil,fmts};
}
const colNr=s=>s.split("").reduce((a,c)=>a*26+c.charCodeAt(0)-64,0),colLit=n=>{let s="";while(n){const m=(n-1)%26;s=String.fromCharCode(65+m)+s;n=(n-m-1)/26}return s};
const desp=r=>{const m=/^([A-Z]+)(\d+)$/.exec(r);return [colNr(m[1]),+m[2]]};
function deplaseaza(f,de,la){const [c0,r0]=desp(de),[c1,r1]=desp(la);return f.replace(/(\$?)([A-Z]{1,3})(\$?)(\d+)/g,(m,dc,c,dr,r)=>(dc?dc+c:colLit(colNr(c)+c1-c0))+(dr?dr+r:(+r+r1-r0)))}
const E=fn=>async z=>fn(await citesteExcel(z));
const foaie=(e,n)=>e.foi.find(f=>fara(f.nume)===fara(n));
const areChenar=b=>!!b&&["left","right","top","bottom"].every(s=>{const e=kid(b,s);return e&&at(e,"style")&&at(e,"style")!=="none"});
const zona=(a,b)=>{const [c0,r0]=desp(a),[c1,r1]=desp(b),o=[];for(let r=r0;r<=r1;r++)for(let c=c0;c<=c1;c++)o.push(colLit(c)+r);return o};
const aprox=(a,b)=>Math.abs(a-b)<=Math.max(0.011,Math.abs(b)*0.002);

/* ---------- PowerPoint ---------- */
async function citestePpt(z){
 const pr=await z.xml("ppt/presentation.xml");if(!pr)throw new Error("fișierul nu este o prezentare PowerPoint (.pptx)");
 const rels=await z.xml("ppt/_rels/presentation.xml.rels");const sl=[];
 for(const s of X(pr,"sldId")){const rid=[...s.attributes].find(a=>a.localName==="id"&&a.namespaceURI&&a.namespaceURI.includes("relationships"));
  const rel=X(rels,"Relationship").find(x=>at(x,"Id")===(rid?rid.value:""));if(!rel)continue;
  const p="ppt/"+at(rel,"Target").replace(/^\.\//,"").replace(/^\/ppt\//,"");const x=await z.xml(p);
  const rp=p.replace("slides/","slides/_rels/")+".rels";const rx=await z.xml(rp);let layout=null;
  const lr=X(rx,"Relationship").find(r=>/slideLayout/.test(at(r,"Type")||""));if(lr){const lp="ppt/"+at(lr,"Target").replace(/^\.\.\//,"");const lx=await z.xml(lp);layout=at(X1(lx,"sldLayout"),"type")}
  sl.push({x,layout,text:X(x,"t").map(t=>t.textContent).join(" ")})}
 return {sl};
}
const P=fn=>async z=>fn(await citestePpt(z));
const titluShape=s=>X(s.x,"sp").find(sp=>{const ph=X1(sp,"ph");return ph&&/^(title|ctrTitle)$/.test(at(ph,"type")||"")});

/* ---------- exercițiile (nivel I, Anexa 4) ---------- */
const ok=(c,da,nu)=>({ok:!!c,why:c?da:nu});
const EXV=[
{id:"w1",d:"Word",t:"Cerere – pagina, titlul, fontul, alinierea, numerotarea paginilor",ext:".docx",
 date:"Textul de introdus:\nCERERE\nSubsemnatul Popescu Ion, agent principal de penitenciare, vă rog să-mi aprobați participarea la concursul pentru ocuparea postului de ofițer.\nData ………  Semnătura ………",
 p:["Inițializați pagina: format A4, orientare portret, toate marginile de 2 cm.","Titlul „CERERE”: centrat, aldin (bold), mărimea 14.","Paragraful care începe cu „Subsemnatul” are fontul Times New Roman, mărimea 12.","Paragraful care începe cu „Subsemnatul” este aliniat stânga-dreapta (Justify).","Inserați numărul paginii în subsolul paginii (footer)."],
 cum:"Aspect › Margini › Margini particularizate; Aspect › Dimensiune › A4 (Layout › Margins / Size). Pornire › Font / Paragraf (Home › Font / Paragraph). Inserare › Număr de pagină › Partea de jos a paginii (Insert › Page Number › Bottom of Page).",
 v:W(w=>{const s=w.sectPr,pg=kid(s,"pgSz"),m=kid(s,"pgMar"),T=parCu(w,"CERERE"),S1=parCu(w,"Subsemnatul");
  const A4=pg&&Math.abs(+at(pg,"w")-11906)<60&&Math.abs(+at(pg,"h")-16838)<60&&at(pg,"orient")!=="landscape";
  const mg=m?["top","bottom","left","right"].map(k=>twCm(at(m,k))):[];const mOk=mg.length&&mg.every(v=>Math.abs(v-2)<=0.06);
  const rT=T?w.runs(T):[],rS=S1?w.runs(S1):[];
  const jcT=T&&at(w.parProp(T,"jc"),"val"),jcS=S1&&at(w.parProp(S1,"jc"),"val");
  const fS=[...new Set(rS.map(r=>w.font(r,S1)))],zS=[...new Set(rS.map(r=>w.marime(r,S1)))],zT=[...new Set(rT.map(r=>w.marime(r,T)))];
  const pgNr=w.subsoluri.some(f=>f&&/\bPAGE\b/.test(X(f,"instrText").map(x=>x.textContent).join(" ")+" "+X(f,"fldSimple").map(x=>at(x,"instr")).join(" ")));
  return [ok(A4&&mOk,"A4 portret, margini de 2 cm.",!pg?"Nu găsesc setările paginii.":!A4?"Pagina nu este A4 portret.":`Marginile sunt ${mg.map(v=>String(v).replace(".",",")).join(" / ")} cm (sus/jos/stânga/dreapta), nu 2 cm.`),
   ok(T&&jcT==="center"&&rT.length&&rT.every(r=>w.on(w.runProp(r,T,"b")))&&zT.length===1&&zT[0]===14,"Titlul e centrat, aldin, 14.",!T?"Nu găsesc titlul „CERERE”.":jcT!=="center"?"Titlul nu este centrat.":!rT.every(r=>w.on(w.runProp(r,T,"b")))?"Titlul nu este aldin (bold).":`Titlul are mărimea ${zT.join(", ")||"implicită"}, nu 14.`),
   ok(S1&&fS.length===1&&fara(fS[0])==="times new roman"&&zS.length===1&&zS[0]===12,"Times New Roman 12.",!S1?"Nu găsesc paragraful „Subsemnatul…”.":`Paragraful are fontul ${fS.join(", ")} și mărimea ${zS.join(", ")}.`),
   ok(S1&&jcS==="both","Paragraful e aliniat stânga-dreapta.",!S1?"Nu găsesc paragraful „Subsemnatul…”.":`Alinierea este „${({left:"stânga",start:"stânga",center:"centrat",right:"dreapta",end:"dreapta"})[jcS]||"stânga (implicit)"}”, nu stânga-dreapta.`),
   ok(pgNr,"Subsolul conține numărul paginii.",w.subsoluri.length?"Subsolul nu conține câmpul cu numărul paginii.":"Documentul nu are subsol.")]})},
{id:"w2",d:"Word",t:"Tabel – inserare și formatare",ext:".docx",
 date:"Capul de tabel: Nr. crt. | Nume și prenume | Activitate | Data\nCompletați încă 5 rânduri cu date fictive.",
 p:["Inserați un tabel cu 4 coloane și 6 rânduri.","Primul rând conține: Nr. crt., Nume și prenume, Activitate, Data.","Textul din primul rând este aldin (bold).","Celulele din primul rând au fundal colorat (umbrire).","Tabelul are borduri la toate celulele."],
 cum:"Inserare › Tabel (Insert › Table); selectați rândul › Proiectare tabel › Umbrire (Table Design › Shading); Borduri › Toate bordurile (All Borders).",
 v:W(w=>{const T=X(w.body,"tbl")[0];if(!T)return Array(5).fill(ok(0,"","Documentul nu conține niciun tabel."));
  const tr=kids(T,"tr"),nc=Math.max(...tr.map(r=>kids(r,"tc").reduce((a,c)=>a+(+at(kid(kid(c,"tcPr"),"gridSpan"),"val")||1),0)));
  const {fr}=primulRand(w,T),cel=kids(tr[0],"tc"),texte=cel.map(c=>w.txt(c));
  const cap=["Nr. crt.","Nume și prenume","Activitate","Data"];const capOk=cap.every((c,i)=>texte[i]&&contine(texte[i],c));
  const rr=cel.flatMap(c=>X(c,"p").flatMap(p=>w.runs(p).map(r=>[r,p])));
  const boldStil=fr&&tblStilProp(w,T,["firstRow","rPr","b"]);
  const bold=rr.length&&rr.every(([r,p])=>w.on(w.runProp(r,p,"b"))||(boldStil&&w.on(boldStil)));
  const shdOk=e=>e&&at(e,"fill")&&!/^(auto|FFFFFF)$/i.test(at(e,"fill"));
  const umbra=cel.every(c=>shdOk(kid(kid(c,"tcPr"),"shd"))||X(c,"shd").some(shdOk))||(fr&&shdOk(tblStilProp(w,T,["firstRow","tcPr","shd"])));
  const bVal=b=>b&&["top","left","bottom","right","insideH","insideV"].every(s=>{const e=kid(b,s);return e&&!/^(nil|none)$/.test(at(e,"val")||"")});
  const chenar=bVal(kid(kid(T,"tblPr"),"tblBorders"))||bVal(tblStilProp(w,T,["tblPr","tblBorders"]))||tr.every(r=>kids(r,"tc").every(c=>{const b=kid(kid(c,"tcPr"),"tcBorders");return b&&["top","left","bottom","right"].every(s=>{const e=kid(b,s);return e&&!/^(nil|none)$/.test(at(e,"val")||"")})}));
  return [ok(tr.length===6&&nc===4,"Tabel 4 × 6.",`Tabelul are ${nc} coloane și ${tr.length} rânduri.`),
   ok(capOk,"Capul de tabel e corect.",`Primul rând conține: ${texte.map(t=>"„"+t+"”").join(", ")}.`),
   ok(bold,"Capul de tabel e aldin.","Nu tot textul din primul rând este aldin."),
   ok(umbra,"Primul rând are fundal colorat.","Nu toate celulele din primul rând au umbrire (fundal)."),
   ok(chenar,"Tabelul are borduri.","Nu găsesc borduri pe toate liniile tabelului.")]})},
{id:"w3",d:"Word",t:"Liste, imagine și antet",ext:".docx",
 date:"Lista numerotată (3 elemente): Programul de educație; Programul de asistență psihologică; Programul de asistență socială.\nLista cu marcatori (3 elemente): cursuri de școlarizare; formare profesională; activități culturale.",
 p:["O listă numerotată (1., 2., 3.) cu cele 3 programe.","O listă cu marcatori (buline) cu cele 3 activități.","Inserați o imagine (orice imagine de pe calculator).","Setați încadrarea imaginii în text „Pătrat” (Square) sau „Strâns” (Tight).","În antet (header) scrieți „Școala Națională de Poliție Penitenciară”."],
 cum:"Pornire › Numerotare / Marcatori (Home › Numbering / Bullets); Inserare › Imagini (Insert › Pictures); clic pe imagine › Încadrare text (Wrap Text); Inserare › Antet (Insert › Header).",
 v:W(w=>{const lst=f=>w.pars.filter(p=>{const x=w.numFmt(p);return x&&f(x)&&w.txt(p).trim()});
  const nr=lst(x=>x!=="bullet"&&x!=="none"),bl=lst(x=>x==="bullet");
  const img=X(w.body,"drawing").length+X(w.body,"pict").length,anc=X(w.body,"anchor");
  const wrap=anc.some(a=>X1(a,"wrapSquare")||X1(a,"wrapTight")||X1(a,"wrapThrough"));
  const ant=w.anteturi.some(h=>h&&contine(X(h,"t").map(t=>t.textContent).join(""),"Școala Națională de Poliție Penitenciară"));
  return [ok(nr.length>=3,"Lista numerotată are "+nr.length+" elemente.",nr.length?`Lista numerotată are doar ${nr.length} elemente.`:"Nu găsesc o listă numerotată."),
   ok(bl.length>=3,"Lista cu marcatori are "+bl.length+" elemente.",bl.length?`Lista cu marcatori are doar ${bl.length} elemente.`:"Nu găsesc o listă cu marcatori."),
   ok(img,"Documentul conține o imagine.","Nu găsesc nicio imagine."),
   ok(wrap,"Imaginea e încadrată în text.",img?"Imaginea e „în linie cu textul”; alegeți Pătrat sau Strâns.":"Nu există imagine."),
   ok(ant,"Antetul conține textul cerut.",w.anteturi.length?"Antetul nu conține „Școala Națională de Poliție Penitenciară”.":"Documentul nu are antet.")]})},
{id:"w4",d:"Word",t:"Formatarea textului, căutare și înlocuire",ext:".docx",
 date:"Textul de introdus (3 paragrafe):\nDeținutul are dreptul la educație. Este important ca deținutul să participe la programe.\nTermenul de înscriere este de 5 zile.\nFiecare deținut primește un plan individualizat.",
 p:["Cuvântul „important” este aldin și cursiv (bold + italic).","Cuvântul „Termenul” este subliniat.","Fraza „Termenul de înscriere este de 5 zile.” are culoarea roșie.","Paragraful al treilea („Fiecare…”) are spațierea rândurilor 1,5.","Înlocuiți peste tot „deținut” cu „persoană privată de libertate” (Căutare și înlocuire)."],
 cum:"Pornire › B / I / U, Culoare font (Home › Font Color); Paragraf › Spațiere linii › 1,5 (Line Spacing); Ctrl+H = Înlocuire (Replace) › Înlocuire totală (Replace All). Atenție la „Deținutul”: înlocuirea lasă „persoană privată de libertateul” – corectați de mână.",
 v:W(w=>{const rcu=s=>{for(const p of w.pars)for(const r of w.runs(p))if(contine(w.txt(r),s))return [r,p];return []};
  const [ri,pi]=rcu("important"),[rt,pt]=rcu("Termenul");
  const pr=parCu(w,"Termenul de"),rr=pr?w.runs(pr):[];
  const rosu=e=>{const v=(at(e,"val")||"").toUpperCase();if(!/^[0-9A-F]{6}$/.test(v))return false;const R=parseInt(v.slice(0,2),16),G=parseInt(v.slice(2,4),16),B=parseInt(v.slice(4,6),16);return R>=170&&G<=90&&B<=90};
  const p3=parCu(w,"plan individualizat"),sp=p3&&w.parProp(p3,"spacing"),ln=sp&&+at(sp,"line"),lr=sp&&(at(sp,"lineRule")||"auto");
  const tot=fara(w.pars.map(w.txt).join(" "));const nDet=(tot.match(/\bdetinut/g)||[]).length,nPpl=(tot.match(/persoana privata de libertate/g)||[]).length;
  return [ok(ri&&w.on(w.runProp(ri,pi,"b"))&&w.on(w.runProp(ri,pi,"i")),"„important” e aldin și cursiv.",!ri?"Nu găsesc cuvântul „important”.":"„important” nu este și aldin, și cursiv."),
   ok(rt&&w.on(w.runProp(rt,pt,"u")),"„Termenul” e subliniat.",!rt?"Nu găsesc cuvântul „Termenul”.":"„Termenul” nu este subliniat."),
   ok(rr.length&&rr.every(r=>rosu(w.runProp(r,pr,"color"))),"Fraza e roșie.",!pr?"Nu găsesc fraza cu „Termenul de înscriere”.":"Nu toată fraza are culoarea roșie."),
   ok(p3&&lr==="auto"&&ln===360,"Spațiere 1,5.",!p3?"Nu găsesc paragraful al treilea.":`Spațierea rândurilor este ${ln&&lr==="auto"?String(ln/240).replace(".",","):"alta decât multiplu"}, nu 1,5.`),
   ok(nDet===0&&nPpl>=3,"Înlocuirea e completă.",nDet?`Mai apare „deținut” de ${nDet} ori.`:`„persoană privată de libertate” apare de ${nPpl} ori, nu de 3.`)]})},
{id:"x1",d:"Excel",t:"Situația orelor – formule aritmetice, sumă, borduri",ext:".xlsx",
 date:"Foaia „Cursuri”. A1:D1 = Nume | Ore planificate | Ore efectuate | Procent\nRândurile 2–6: cinci nume cu orele planificate (ex. 40, 36, 50, 30, 44) și efectuate (ex. 38, 36, 41, 27, 44).\nRândul 7: în A7 „Total”.",
 p:["Redenumiți foaia de calcul „Cursuri”; capul de tabel A1:D1 ca mai sus.","În D2:D6, formula Ore efectuate / Ore planificate (pentru fiecare rând).","În B7 și C7, totalul coloanei cu funcția SUM (Însumare).","Coloana D este formatată ca procent (%).","Zona A1:D7 are borduri la toate celulele."],
 cum:"Dublu clic pe numele foii = redenumire. În D2: =C2/B2, apoi trageți de colț până la D6. În B7: =SUM(B2:B6). Pornire › % (Home › Percent Style). Pornire › Borduri › Toate bordurile (All Borders).",
 v:E(e=>{const f=foaie(e,"Cursuri");if(!f)return [ok(0,"",`Nu găsesc foaia „Cursuri” (foile: ${e.foi.map(x=>x.nume).join(", ")}).`),...Array(4).fill(ok(0,"","Fără foaia „Cursuri” nu pot verifica."))];
  const c=e.celule(f),v=r=>c[r]||{},cap=["Nume","Ore planificate","Ore efectuate","Procent"];
  const capOk=cap.every((t,i)=>contine(v("ABCD"[i]+"1").val,t));
  const rand=[2,3,4,5,6],div=rand.every(r=>{const x=v("D"+r);return x.f&&/C\$?\d+\s*\/\s*\$?B\$?\d+/i.test(x.f.text.replace(/\$/g,""))&&x.f.text.replace(/\$/g,"").includes("C"+r)&&x.f.text.replace(/\$/g,"").includes("B"+r)});
  const sum=["B","C"].every(k=>{const x=v(k+"7");return x.f&&new RegExp("SUM\\(\\$?"+k+"\\$?2:\\$?"+k+"\\$?6\\)","i").test(x.f.text)});
  const proc=rand.every(r=>{const s=e.stil(v("D"+r).s);const cod=e.fmts[s.fmt]||"";return s.fmt==="9"||s.fmt==="10"||cod.includes("%")});
  const chen=zona("A1","D7").every(r=>c[r]&&areChenar(e.stil(c[r].s).border));
  return [ok(capOk,"Foaia și capul de tabel sunt corecte.","Capul de tabel din A1:D1 nu corespunde."),
   ok(div,"Formulele de împărțire sunt corecte.","În D2:D6 nu găsesc formula =C/B pe fiecare rând (ex. =C2/B2)."),
   ok(sum,"Totalurile folosesc SUM.","B7 și C7 trebuie să conțină =SUM(B2:B6), respectiv =SUM(C2:C6)."),
   ok(proc,"Coloana D e în format procent.","Celulele D2:D6 nu au formatul procent."),
   ok(chen,"Toate celulele au borduri.","Nu toate celulele din A1:D7 au borduri pe toate laturile.")]})},
{id:"x2",d:"Excel",t:"Evaluare – formulă logică, aldin, lățimea coloanei, a doua foaie",ext:".xlsx",
 date:"Prima foaie: A1:C1 = Nume | Nota | Rezultat; în A2:B6 cinci nume și note (ex. 8,5; 6; 9,75; 4,5; 7).\nA doua foaie, numită „Rezumat”.",
 p:["În C2:C6, o formulă logică: „Admis” dacă nota este cel puțin 7, altfel „Respins”.","Capul de tabel A1:C1 este aldin (bold).","Lățimea coloanei A este mărită (cel puțin dublul celei implicite).","Inserați a doua foaie de calcul, numită „Rezumat”.","În foaia „Rezumat”, celula A1 preia printr-o formulă media notelor din prima foaie."],
 cum:"În C2: =IF(B2>=7;\"Admis\";\"Respins\") (în Excel în română, separatorul poate fi „;”); trageți până la C6. Dublu clic pe marginea coloanei sau Format › Lățime coloană. Butonul + de lângă foi = foaie nouă. În Rezumat!A1: =AVERAGE(Foaie1!B2:B6).",
 v:E(e=>{const f=e.foi[0],c=e.celule(f),v=r=>c[r]||{};const rz=foaie(e,"Rezumat");
  const iff=[2,3,4,5,6].every(r=>{const x=v("C"+r);if(!x.f||!/\bIF\(/i.test(x.f.text))return false;const n=v("B"+r).num;return isNaN(n)||(fara(x.val)===(n>=7?"admis":"respins"))});
  const bold=["A1","B1","C1"].every(r=>{const x=c[r];if(!x)return false;const fo=e.stil(x.s).font;const b=kid(fo,"b");return b&&at(b,"val")!=="0"});
  const col=X(f.x,"col").find(x=>+at(x,"min")<=1&&+at(x,"max")>=1),lat=col?+at(col,"width"):8.43;
  const ra=rz&&e.celule(rz).A1;const raOk=ra&&ra.f&&/AVERAGE\(/i.test(ra.f.text)&&ra.f.text.includes("!");
  return [ok(iff,"Formula IF dă rezultatul corect.","În C2:C6 nu găsesc o formulă IF care să dea „Admis” la nota ≥ 7 și „Respins” altfel."),
   ok(bold,"Capul de tabel e aldin.","A1:C1 nu sunt toate aldine."),
   ok(lat>=16.5,"Coloana A are lățimea "+String(Math.round(lat*10)/10).replace(".",",")+".",`Coloana A are lățimea ${String(Math.round(lat*10)/10).replace(".",",")} (implicit 8,43).`),
   ok(rz,"Foaia „Rezumat” există.",`Nu găsesc foaia „Rezumat” (foile: ${e.foi.map(x=>x.nume).join(", ")}).`),
   ok(raOk,"Rezumat!A1 calculează media din prima foaie.",!rz?"Lipsește foaia „Rezumat”.":"Rezumat!A1 trebuie să conțină o formulă AVERAGE cu trimitere la prima foaie (ex. =AVERAGE(Foaie1!B2:B6)).")]})},
{id:"x3",d:"Excel",t:"Necesar materiale – înmulțire, celule îmbinate, pagina",ext:".xlsx",
 date:"A1: „Necesar materiale didactice” (titlu). A2:D2 = Material | Cantitate | Preț unitar | Valoare\nA3:C6: patru materiale, cu cantități și prețuri. A7: „Total”.",
 p:["Titlul din A1 este pe celule îmbinate A1:D1 (Merge & Center).","Titlul are mărimea fontului 14.","În D3:D6, Valoare = Cantitate × Preț unitar.","În D7, totalul valorilor cu SUM.","Pagina este setată pe orientare peisaj (Landscape)."],
 cum:"Selectați A1:D1 › Îmbinare și centrare (Merge & Center). În D3: =B3*C3. Aspect pagină › Orientare › Peisaj (Page Layout › Orientation › Landscape).",
 v:E(e=>{const f=e.foi[0],c=e.celule(f),v=r=>c[r]||{};
  const mrg=X(f.x,"mergeCell").some(m=>at(m,"ref")==="A1:D1");
  const sz=c.A1&&+at(kid(e.stil(c.A1.s).font,"sz"),"val");
  const inm=[3,4,5,6].every(r=>{const x=v("D"+r),t=x.f?x.f.text.replace(/\$/g,""):"";return /\*/.test(t)&&t.includes("B"+r)&&t.includes("C"+r)});
  const tot=v("D7").f&&/SUM\(\$?D\$?3:\$?D\$?6\)/i.test(v("D7").f.text);
  const ps=X1(f.x,"pageSetup"),land=ps&&at(ps,"orientation")==="landscape";
  return [ok(mrg,"A1:D1 sunt îmbinate.","Nu găsesc îmbinarea A1:D1."),ok(sz===14,"Titlul are mărimea 14.",`Titlul are mărimea ${sz||"implicită (11)"}.`),
   ok(inm,"Formulele de înmulțire sunt corecte.","În D3:D6 trebuie =B3*C3 … =B6*C6."),ok(tot,"D7 = SUM(D3:D6).","D7 trebuie să conțină =SUM(D3:D6)."),
   ok(land,"Orientare peisaj.","Pagina nu este pe orientare peisaj.")]})},
{id:"p1",d:"PowerPoint",t:"Prezentarea unui program educativ",ext:".pptx",
 date:"Titlul primului diapozitiv: „Programul de educație pentru sănătate”.",
 p:["Prezentarea are cel puțin 4 diapozitive.","Primul diapozitiv are titlul „Programul de educație pentru sănătate”.","Un diapozitiv conține o imagine.","Imaginea are un contur (efect de contur).","Toate diapozitivele au un efect de tranziție."],
 cum:"Pornire › Diapozitiv nou (Home › New Slide); Inserare › Imagini (Insert › Pictures); Format imagine › Contur imagine (Picture Border); Tranziții › alegeți un efect › Se aplică la toate (Transitions › Apply To All).",
 v:P(p=>{const s=p.sl,pics=s.flatMap(x=>X(x.x,"pic"));
  const contur=pics.some(pc=>{const ln=X1(kid(pc,"spPr"),"ln");return ln&&!X1(ln,"noFill")&&(X1(ln,"solidFill")||X1(ln,"gradFill")||at(ln,"w"))});
  const tr=s.length&&s.every(x=>X(x.x,"transition").length);
  const t1=s[0]&&titluShape(s[0]),t1t=t1?X(t1,"t").map(t=>t.textContent).join(" "):(s[0]?s[0].text:"");
  return [ok(s.length>=4,`Are ${s.length} diapozitive.`,`Are doar ${s.length} diapozitive.`),
   ok(contine(t1t,"Programul de educație pentru sănătate"),"Titlul e corect.",`Titlul primului diapozitiv este „${t1t.trim()}”.`),
   ok(pics.length,"Există o imagine.","Nu găsesc nicio imagine."),ok(contur,"Imaginea are contur.",pics.length?"Imaginea nu are contur.":"Nu există imagine."),
   ok(tr,"Toate diapozitivele au tranziție.",`Tranziție pe ${s.filter(x=>X(x.x,"transition").length).length} din ${s.length} diapozitive.`)]})},
{id:"p2",d:"PowerPoint",t:"Ordinea și formatarea diapozitivelor",ext:".pptx",
 date:"Cinci diapozitive cu titlurile: Introducere, Obiective, Activități, Evaluare, Concluzii.",
 p:["Prezentarea are exact 5 diapozitive, iar „Concluzii” este ultimul.","Diapozitivul 3 are aspectul „Doar titlu” (Title Only).","Titlul diapozitivului 2 („Obiective”) este aldin (bold).","Pe diapozitivul 4 există un text cu mărimea 32.","Pe diapozitivul 4, textul de mărime 32 este centrat."],
 cum:"Reordonarea: trageți diapozitivul în panoul din stânga. Pornire › Aspect › Doar titlu (Home › Layout › Title Only). Pornire › Font: B, mărime 32; Centrare (Ctrl+E).",
 v:P(p=>{const s=p.sl;const tit=x=>{const t=titluShape(x);return t?X(t,"t").map(e=>e.textContent).join(" "):""};
  const t2=s[1]&&titluShape(s[1]);const r2=t2?X(t2,"r").filter(r=>X(r,"t").some(t=>t.textContent.trim())):[];
  const b2=r2.length&&r2.every(r=>at(X1(r,"rPr"),"b")==="1");
  const p4=s[3]?X(s[3].x,"p").filter(pp=>X(pp,"r").some(r=>at(X1(r,"rPr"),"sz")==="3200"&&X(r,"t").some(t=>t.textContent.trim()))):[];
  return [ok(s.length===5&&contine(tit(s[4])||s[4].text,"Concluzii"),"5 diapozitive, „Concluzii” ultimul.",s.length!==5?`Are ${s.length} diapozitive.`:"Ultimul diapozitiv nu este „Concluzii”."),
   ok(s[2]&&s[2].layout==="titleOnly","Diapozitivul 3 are aspectul „Doar titlu”.",s[2]?`Diapozitivul 3 are aspectul „${s[2].layout||"?"}”.`:"Nu există diapozitivul 3."),
   ok(b2,"Titlul diapozitivului 2 e aldin.","Titlul diapozitivului 2 nu este aldin."),
   ok(p4.length,"Există text de mărime 32.","Pe diapozitivul 4 nu găsesc text de mărime 32."),
   ok(p4.some(pp=>at(X1(pp,"pPr"),"algn")==="ctr"),"Textul de mărime 32 e centrat.",p4.length?"Textul de mărime 32 nu este centrat.":"Nu există text de mărime 32.")]})},
{id:"f1",d:"Windows",t:"Directoare și fișiere – structura, arhivarea",ext:".zip",
 date:"Pe Desktop: directorul „Concurs” cu subdirectoarele „Word”, „Excel”, „PowerPoint”.\nÎn „Word” salvați documentul „cerere.docx”; în „Excel” registrul „situatie.xlsx”; în „Concurs” un fișier text „nota.txt” (Notepad) cu textul „gata”.\nApoi: clic dreapta pe „Concurs” › Trimitere către › Folder comprimat (zip) și încărcați arhiva.",
 p:["Arhiva conține directorul „Concurs”.","„Concurs” are subdirectoarele Word, Excel și PowerPoint.","În Word se află „cerere.docx”.","În Excel se află „situatie.xlsx”.","În „Concurs” se află „nota.txt” cu textul „gata”."],
 cum:"Clic dreapta › Nou › Folder (New › Folder); F2 = redenumire; Fișier › Salvare ca (Save As) în directorul dorit; clic dreapta › Trimitere către › Folder comprimat (Send to › Compressed (zipped) folder).",
 v:async z=>{if(z.names.includes("[Content_Types].xml"))throw new Error("ați încărcat un document Office, nu arhiva .zip a directorului");
  const N=z.names.map(n=>n.replace(/^\/+/,"")),low=N.map(fara),rad=low.some(n=>n.startsWith("concurs/"));const pre=rad?"concurs/":"";
  const are=p=>low.some(n=>n===pre+p||n.startsWith(pre+p+"/"));const sub=["word","excel","powerpoint"].filter(d=>are(d));
  const nt=N.find(n=>fara(n)===pre+"nota.txt");const tx=nt?await z.text(nt):null;
  return [ok(rad,"Arhiva conține „Concurs”.","Arhiva nu începe cu directorul „Concurs” (ați arhivat conținutul, nu directorul?)."),
   ok(sub.length===3,"Toate cele 3 subdirectoare există.",`Găsesc doar: ${sub.join(", ")||"niciunul"}.`),
   ok(are("word/cerere.docx"),"cerere.docx e în Word.","Nu găsesc Word/cerere.docx."),ok(are("excel/situatie.xlsx"),"situatie.xlsx e în Excel.","Nu găsesc Excel/situatie.xlsx."),
   ok(tx!=null&&contine(tx.replace(/^﻿/,""),"gata"),"nota.txt conține „gata”.",nt?"nota.txt nu conține „gata”.":"Nu găsesc nota.txt direct în „Concurs”.")]}}
];
window.CALC_VERIF={EXV,unzip};

/* ---------- interfața ---------- */
const A=window.APP;A.S.cv=A.S.cv||{};
let rez={};
function scor(r){return r?r.reduce((a,x)=>a+(x.ok?2:0),0):0}
function total(){return EXV.reduce((a,x)=>a+((A.S.cv[x.id]||{}).p||0),0)}
function render(){
 const tot=total(),facute=EXV.filter(x=>A.S.cv[x.id]).length;
 box.innerHTML=`<div class="box" style="margin-bottom:14px"><div class="row" style="justify-content:space-between"><div><span class="lbl">Punctajul tău (ultima încercare la fiecare subiect)</span> <b style="font-size:24px">${tot}</b> / 100 ${facute===EXV.length?(tot>=70?'<span class="tag t-ok">ADMIS</span>':'<span class="tag t-bad">sub 70</span>'):`<span class="muted">(${facute} din ${EXV.length} subiecte lucrate)</span>`}</div></div>
 <p class="muted" style="margin:8px 0 0;font-size:14px">Fiecare subiect: lucrezi pe calculator în Word, Excel sau PowerPoint (sau în Windows), salvezi, apoi încarci fișierul aici. Aplicația îl deschide în browser și verifică fiecare cerință (2 puncte fiecare). Fișierul nu pleacă de pe dispozitiv. Ca la concurs: 10 subiecte, admis de la 70.</p></div>`+
 EXV.map((x,k)=>{const r=rez[x.id],u=A.S.cv[x.id];return `<details class="box" style="margin-bottom:10px" ${r?"open":""}><summary><b>${k+1}. ${esc(x.d)} – ${esc(x.t)}</b> ${u?`<span class="tag ${u.p>=7?"t-ok":"t-bad"}" style="margin-left:6px">${u.p}/10</span>`:'<span class="muted">· nelucrat</span>'}</summary>
  <ol style="margin:10px 0">${x.p.map((c,j)=>`<li>${r?(r[j].ok?'<span class="tag t-ok">✓ 2 p</span> ':'<span class="tag t-bad">✗ 0 p</span> '):""}${esc(c)}${r?`<div class="muted" style="font-size:14px">${esc(r[j].why)}</div>`:""}</li>`).join("")}</ol>
  ${x.date?`<div class="exp" style="white-space:pre-wrap;font-size:15px"><b>Date de lucru:</b>\n${esc(x.date)}</div>`:""}
  <details style="margin:8px 0"><summary class="muted">Cum se face</summary><p style="margin:6px 0 0">${esc(x.cum)}</p></details>
  <label class="row" style="margin-top:8px"><span><b>Încarcă fișierul (${esc(x.ext)})</b></span><input type="file" accept="${x.ext}" data-cvf="${x.id}"></label>
  ${r?`<p style="margin:8px 0 0"><b>Rezultat: ${scor(r)} / 10</b></p>`:""}<p class="red" id="cverr_${x.id}" style="margin:6px 0 0"></p></details>`}).join("")+
 (Object.keys(A.S.cv).length?`<button class="ghost" id="cvReset">Șterge punctajele (încep din nou)</button>`:"");
 const rb=document.getElementById("cvReset");if(rb)rb.onclick=()=>{if(!confirm("Ștergi punctajele de la exercițiile cu verificare automată?"))return;A.S.cv={};rez={};A.save();render()};
}
box.addEventListener("change",async e=>{const t=e.target;if(!t.dataset.cvf||!t.files[0])return;const x=EXV.find(y=>y.id===t.dataset.cvf),err=document.getElementById("cverr_"+x.id);
 try{if(typeof DecompressionStream==="undefined")throw new Error("browserul e prea vechi pentru verificare (lipsește DecompressionStream); actualizează-l");
  const z=await unzip(await t.files[0].arrayBuffer());const r=await x.v(z);rez[x.id]=r;A.S.cv[x.id]={p:scor(r),t:Date.now()};A.save();render()}
 catch(ex){err.textContent="Nu am putut verifica fișierul: "+(ex&&ex.message||ex)}});
render();
})();
