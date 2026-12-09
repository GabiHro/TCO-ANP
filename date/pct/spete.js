/* Spețe – ofițer prevenirea criminalității și terorismului (PCT).
   Construite după subiectele practice din baremele ANP pentru PCT (vizită intimă refuzată,
   agresiune și examen medico-legal, conflict de interese, laptopuri „sponsorizate”,
   deținut de 65 de ani și telefon introdus de un supraveghetor, sesizarea unor indicii de terorism).
   Structura este aceeași ca la ofițer profesor (vezi date/spete.js). */
window.SPETE = {
/* actele afișate la „Cunoscând prevederile:” (după trimiterile cerințelor) */
ACTE: {
  L254: "Legii nr. 254/2013 privind executarea pedepselor și a măsurilor privative de libertate dispuse de organele judiciare în cursul procesului penal, cu modificările și completările ulterioare;",
  CP: "Legii nr. 286/2009 privind Codul penal, cu modificările și completările ulterioare;",
  L39: "Legii nr. 39/2003 privind prevenirea și combaterea criminalității organizate;",
  L535: "Legii nr. 535/2004 privind prevenirea și combaterea terorismului;",
  L143: "Legii nr. 143/2000 privind prevenirea și combaterea traficului și consumului ilicit de droguri;",
  L78: "Legii nr. 78/2000 pentru prevenirea, descoperirea și sancționarea faptelor de corupție;",
  L182: "Legii nr. 182/2002 privind protecția informațiilor clasificate;",
  HG585: "H.G. nr. 585/2002 pentru aprobarea Standardelor naționale de protecție a informațiilor clasificate în România;",
  HG781: "H.G. nr. 781/2002 privind protecția informațiilor secrete de serviciu;",
  ROFANP: "Regulamentului de organizare și funcționare a Administrației Naționale a Penitenciarelor, aprobat prin Ordinul ministrului justiției nr. 160/C/2018 (cap. X);",
  L145: "Legii nr. 145/2019 privind statutul polițiștilor de penitenciare, cu modificările și completările ulterioare;",
  OMJ2794: "Ordinului ministrului justiției nr. 2794/C/2004 – Codul deontologic al personalului din sistemul administrației penitenciare;",
  D321: "Deciziei directorului general al ANP nr. 321/2021 – Codul de conduită etică al personalului din sistemul administrației penitenciare;"
},
TIPURI: {
  detinut: "Drepturile și regimul deținutului",
  coruptie: "Corupție și integritate",
  conflict: "Conflict de interese și deontologie",
  clasificate: "Informații clasificate",
  terorism: "Radicalizare și terorism",
  organizat: "Criminalitate organizată și droguri"
},
MODELE: [
  {t: "Ofițer PCT – barem, Centrul de concurs Penitenciarul București-Jilava (publicat 10/2021)", u: "https://anp.gov.ro/wp-content/uploads/2021/10/Centrul-de-concurs-Penit.-Bucuresti-Jilava-7.pdf"},
  {t: "Ofițer PCT – barem, Centrul de concurs Penitenciarul București-Rahova (publicat 06/2022)", u: "https://anp.gov.ro/wp-content/uploads/2022/06/Centrul-de-concur-Penit.-Bucuresti-Rahova-2.pdf"},
  {t: "Ofițer/șef birou PCT – barem, Centrul de concurs Penitenciarul București-Rahova (publicat 03/2023)", u: "https://anp.gov.ro/wp-content/uploads/2023/03/Centrul-de-concurs-Penit.-Bucuresti-Rahova.pdf"}
],
lista: [

/* ---------------- DREPTURILE ȘI REGIMUL DEȚINUTULUI ---------------- */
{id:"p-65-telefon", tip:"detinut", t:"Deținutul de 65 de ani și telefonul introdus de supraveghetor", m:[2],
 caz:"Deținutul A.B. execută o pedeapsă de 16 ani închisoare pentru omor și a fost inclus inițial în regimul de maximă siguranță. Luna aceasta împlinește 65 de ani. Din informațiile obținute de biroul PCT rezultă că agentul de supraveghere C.D. i-a introdus un telefon mobil, primind în schimb 1.500 lei de la fiul deținutului.",
 c:[
  {q:"a) Precizați regimul în care a fost inclus inițial deținutul și temeiul legal.", g:"L254|34", b:[
    ["regimul de maximă siguranță",0.2],["se aplică inițial condamnaților la închisoare mai mare de 13 ani (art. 34 alin. (1) L254/2013)",0.3]]},
  {q:"b) Precizați regimul în care va executa pedeapsa după împlinirea vârstei de 65 de ani și excepția.", g:"L254|35", b:[
    ["regimul închis",0.2],["maxima siguranță nu se aplică celor care au împlinit 65 de ani (art. 35 alin. (1) lit. a), alin. (2))",0.3],
    ["excepție: dacă prezintă risc pentru siguranța penitenciarului, stabilit potrivit regulamentului (art. 35 alin. (4))",0.3]]},
  {q:"c) Precizați obligațiile și interdicțiile statutare încălcate de agent.", g:"L145|120", b:[
    ["interdicția de a primi bani sau alte valori în considerarea calității oficiale (art. 120 lit. b) L145/2019)",0.3],
    ["obligația de a respecta Constituția și legile (art. 119 lit. a))",0.15],["obligația de a executa cu profesionalism atribuțiile (art. 119 lit. d))",0.15],
    ["interdicția din Codul deontologic de a stabili relații cu persoanele private de libertate (art. 11 lit. b), d) OMJ 2794/C/2004)",0.2]]},
  {q:"d) Precizați infracțiunile săvârșite și pedeapsa prevăzută de Legea nr. 254/2013.", g:"L254|185", b:[
    ["introducerea ilicită de telefoane mobile în penitenciar (art. 185 L254/2013)",0.3],["săvârșită de personalul locului de deținere: închisoare de la un an la 5 ani (alin. (2))",0.3],
    ["luare de mită pentru agent (art. 289 CP) și dare de mită pentru fiul deținutului (art. 290 CP)",0.3]]},
  {q:"e) Precizați măsurile pe care le luați, ca ofițer PCT.", g:"ROFANP|89", b:[
    ["informați prompt și complet Direcția PCT și directorul unității (art. 89 alin. (2) ROF ANP)",0.3],
    ["sesizarea organelor de urmărire penală / cooperarea cu acestea (art. 88 alin. (2), art. 91 alin. (2) lit. e))",0.2]]}
 ]},

{id:"p-vizita-intima", tip:"detinut", t:"Cererea de vizită intimă după o permisiune de ieșire", m:[2],
 caz:"Condamnatul definitiv E.F., în regim semideschis, căsătorit de 10 ani, a beneficiat acum 7 săptămâni de o permisiune de ieșire de 5 zile. Muncește în bucătăria penitenciarului și nu are sancțiuni disciplinare. Solicită o vizită intimă cu soția. Cererea a ajuns la biroul PCT pentru verificări.",
 c:[
  {q:"a) Precizați dacă cererea poate fi aprobată și motivați.", g:"L254|69", b:[
    ["cererea nu poate fi aprobată",0.2],["a beneficiat de permisiune de ieșire în ultimele 3 luni anterioare solicitării (art. 69 alin. (1) lit. c))",0.4]]},
  {q:"b) Enumerați condițiile cumulative ale vizitei intime.", g:"L254|69", b:[
    ["condamnat definitiv și repartizat într-un regim / arestat preventiv în cursul judecății",0.15],["căsătorie dovedită prin copie legalizată sau parteneriat similar",0.15],
    ["fără permisiune de ieșire în ultimele 3 luni",0.15],["fără sancțiune disciplinară în ultimele 6 luni sau sancțiunea ridicată",0.15],
    ["participare activă la activități, programe educaționale, de asistență psihologică și socială ori la muncă",0.15]]},
  {q:"c) Precizați cum se dovedește relația de parteneriat și ce se întâmplă dacă, după aprobare, condamnatul nu mai îndeplinește condițiile.", g:"L254|69", b:[
    ["declarație pe propria răspundere, autentificată de notar (alin. (4))",0.2],["vizita intimă nu se acordă (alin. (4^1))",0.2]]}
 ]},

{id:"p-agresiune", tip:"detinut", t:"Deținutul care acuză agresiunea unui agent", m:[2],
 caz:"Deținutul G.H. se prezintă la cabinetul medical cu echimoze pe brațe și declară că a fost lovit de agentul I.J. în timpul unei percheziții corporale. Cere să fie văzut de un medic legist, dar nu are bani în contul personal.",
 c:[
  {q:"a) Precizați obligațiile medicului.", g:"L254|72", b:[
    ["consemnează în fișa medicală cele constatate și declarațiile deținutului privind agresiunea",0.3],["sesizează de îndată procurorul (art. 72 alin. (3))",0.3]]},
  {q:"b) Precizați drepturile deținutului și cine suportă costul examinării.", g:"L254|72", b:[
    ["are dreptul să fie examinat, în penitenciar, de un medic legist (alin. (4))",0.25],["certificatul se anexează la fișa medicală după ce deținutul a luat cunoștință de el, sub semnătură",0.15],
    ["costul îl avansează penitenciarul, pentru că deținutul nu are bani; sumele se recuperează ulterior (alin. (5))",0.3]]},
  {q:"c) Precizați interdicția pe care ar fi încălcat-o agentul și măsurile pe care le luați ca ofițer PCT.", g:"L145|120", b:[
    ["interdicția de a recurge la forță în alte condiții decât cele prevăzute de lege / de a aplica tratamente inumane sau degradante (art. 120 lit. a), d) L145/2019)",0.3],
    ["DPCT identifică și previne supunerea deținuților la tortură, tratamente inumane sau degradante (art. 88 alin. (1) lit. a) ROF ANP)",0.2],
    ["informați prompt Direcția PCT și directorul unității (art. 89 alin. (2))",0.2]]}
 ]},

{id:"p-regim-risc", tip:"detinut", t:"Deținut nou-depus cu legături în crima organizată", m:[0],
 caz:"În penitenciar este depus K.L., condamnat definitiv la 12 ani închisoare pentru constituirea unui grup infracțional organizat și trafic de droguri de mare risc. Din datele biroului PCT rezultă că, în arest, a încercat să transmită mesaje către membrii grupului aflați în libertate și i-a amenințat pe martori.",
 c:[
  {q:"a) Precizați regimul aplicabil inițial potrivit duratei pedepsei și situația în care se poate aplica unul mai sever.", g:"L254|34", b:[
    ["după durată: regim închis (pedeapsă mai mare de 3 ani, care nu depășește 13 ani – art. 36 alin. (1))",0.3],
    ["regimul de maximă siguranță se aplică și celor care prezintă risc pentru siguranța penitenciarului (art. 34 alin. (1))",0.3]]},
  {q:"b) Precizați atribuțiile structurii PCT în acest caz.", g:"ROFANP|88", b:[
    ["identifică deținuții care au avut sau au legături cu grupări de criminalitate organizată și informează instituțiile abilitate (art. 88 alin. (1) lit. d))",0.3],
    ["identifică faptele și situațiile periculoase pentru siguranța detenției (lit. c))",0.2],["informează prompt conducerea (lit. f)); cooperează cu organele de urmărire penală",0.2]]},
  {q:"c) Precizați interdicțiile condamnatului vizate de comportamentul semnalat.", g:"L254|82", b:[
    ["stabilirea de relații cu persoane din interior/exterior cu scopul de a împiedica înfăptuirea justiției (art. 82 lit. g))",0.2],
    ["comunicarea cu exteriorul în alte condiții decât cele legale (lit. o))",0.2],["amenințarea altor persoane (lit. p))",0.1]]}
 ]},

/* ---------------- CORUPȚIE ȘI INTEGRITATE ---------------- */
{id:"p-laptopuri", tip:"coruptie", t:"Laptopurile oferite șefului de logistică", m:[2],
 caz:"Administratorul unei firme care livrează alimente penitenciarului îi oferă șefului serviciului logistică două laptopuri „pentru acasă”, cu rugămintea de a urgenta recepția și plata facturilor restante. Șeful serviciului le primește. Un coleg semnalează situația biroului PCT.",
 c:[
  {q:"a) Precizați interdicția statutară încălcată de șeful serviciului.", g:"L145|120", b:[
    ["interdicția de a primi, solicita sau accepta, direct sau indirect, cadouri sau alte valori în considerarea calității oficiale (art. 120 lit. b) L145/2019)",0.4],
    ["interdicția din Codul de conduită etică privind cadourile și avantajele (art. 18 Decizia 321/2021)",0.2]]},
  {q:"b) Încadrați faptele celor doi și precizați pedepsele.", g:"CP|289", b:[
    ["șeful serviciului: luare de mită (art. 289 CP), închisoare de la 3 la 10 ani și interzicerea dreptului de a ocupa o funcție publică",0.4],
    ["administratorul: dare de mită (art. 290 CP), închisoare de la 2 la 7 ani",0.3],
    ["administratorul nu se pedepsește dacă denunță fapta înainte de sesizarea organului de urmărire penală (art. 290 alin. (3))",0.2],
    ["laptopurile se confiscă (art. 289 alin. (3))",0.1]]},
  {q:"c) Precizați obligația colegului și măsurile pe care le ia ofițerul PCT.", g:"L145|119", b:[
    ["colegul: să informeze în scris conducătorii ierarhici și autoritățile abilitate despre infracțiuni (art. 119 lit. f) L145/2019)",0.2],
    ["ofițerul PCT: informează prompt DPCT și directorul unității; sesizează organele de urmărire penală",0.2]]}
 ]},

{id:"p-influenta", tip:"coruptie", t:"Agentul care promite transferul unui deținut", m:[1],
 caz:"Agentul M.N. (care nu are atribuții privind transferurile) îi spune soției unui deținut că „are pile” la direcția din ANP care aprobă transferurile și că, pentru 3.000 lei, îl poate muta pe deținut într-un penitenciar mai aproape de casă. Femeia îi dă banii.",
 c:[
  {q:"a) Încadrați fapta agentului și a femeii.", g:"CP|291", b:[
    ["agentul: trafic de influență (art. 291 CP) – pretinde/primește bani lăsând să se creadă că are influență asupra unui funcționar public",0.4],
    ["femeia: cumpărare de influență (art. 292 CP)",0.3],["pedeapsa pentru ambele: închisoare de la 2 la 7 ani (la art. 292 și interzicerea unor drepturi)",0.2]]},
  {q:"b) Precizați prevederile statutare încălcate de agent.", g:"L145|120", b:[
    ["interdicția de a interveni pentru soluționarea unor cereri care nu sunt de competența sa (art. 120 lit. c))",0.3],
    ["interdicția de a primi bani în considerarea calității oficiale (art. 120 lit. b))",0.2],["abatere: intervenția pentru influențarea soluționării unei cereri (art. 140 lit. k))",0.2]]},
  {q:"c) Precizați ce se întâmplă cu banii primiți. Argumentați răspunsul.", g:"CP|292", b:[
    ["se confiscă; se restituie femeii doar dacă a denunțat fapta înainte de sesizarea organului de urmărire penală (art. 292 alin. (2)–(4))",0.4]]}
 ]},

{id:"p-delapidare", tip:"coruptie", t:"Gestionarul care folosește combustibilul unității", m:[0],
 caz:"Gestionarul depozitului de carburanți al penitenciarului alimentează lunar, timp de un an, mașina personală din rezervele unității, falsificând foile de parcurs. Directorul adjunct economic, care avea obligația de a verifica lunar consumurile, nu a efectuat verificările, din comoditate.",
 c:[
  {q:"a) Încadrați fapta gestionarului.", g:"CP|295", b:[
    ["delapidare (art. 295 CP): însușirea/folosirea de către un funcționar public a bunurilor pe care le gestionează",0.4],["închisoare de la 2 la 7 ani și interzicerea dreptului de a ocupa o funcție publică; tentativa se pedepsește",0.2]]},
  {q:"b) Încadrați fapta directorului adjunct.", g:"CP|298", b:[
    ["neglijență în serviciu (art. 298 CP): neîndeplinirea din culpă a unui act prevăzut de lege, cauzând o pagubă",0.4],["închisoare de la 3 luni la 3 ani sau amendă",0.2]]},
  {q:"c) Precizați abaterile disciplinare incidente.", g:"L145|140", b:[
    ["producerea de pagube materiale unității (art. 140 lit. h))",0.2],["neglijență și superficialitate în îndeplinirea atribuțiilor (art. 140 lit. b))",0.2]]}
 ]},

/* ---------------- CONFLICT DE INTERESE ȘI DEONTOLOGIE ---------------- */
{id:"p-conflict", tip:"conflict", t:"Ofițerul numit în comisie cu soția", m:[2],
 caz:"Ofițerul PCT O.P. este numit membru în comisia de cercetare administrativă a unui incident în care este implicată și agenta R.S., soția sa. În plus, fratele ofițerului deține firma care urmează să participe la licitația pentru furnizarea pâinii în penitenciar, iar O.P. este membru în comisia de evaluare a ofertelor.",
 c:[
  {q:"a) Identificați situațiile de conflict de interese și temeiul.", g:"L145|121", b:[
    ["participarea în comisie la cercetarea soției (art. 121 alin. (1) lit. a)–b) L145/2019)",0.3],
    ["interesele patrimoniale ale fratelui (rudă de gradul II) nu intră în lit. a) (gradul I), dar trebuie analizate ca risc de imparțialitate; dacă au legătură cu interesele lui patrimoniale – lit. c)",0.3]]},
  {q:"b) Precizați obligațiile ofițerului.", g:"L145|121", b:[
    ["să se abțină de la participarea la luarea deciziei (art. 121 alin. (3))",0.25],["să-l informeze de îndată pe șeful ierarhic direct",0.25],
    ["obligația statutară de a informa despre conflictul de interese (art. 119 lit. m)); obligația etică (art. 16 Codul de conduită etică)",0.2]]},
  {q:"c) Precizați măsurile pe care le ia șeful ierarhic și consecințele încălcării obligației.", g:"L145|121", b:[
    ["ia măsurile pentru exercitarea imparțială a funcției în cel mult 3 zile",0.2],["conducătorul unității, la propunerea șefului, desemnează alt polițist cu aceeași pregătire",0.2],
    ["încălcarea poate atrage răspundere disciplinară, administrativă, civilă ori penală (art. 121 alin. (5))",0.2]]}
 ]},

{id:"p-ruda-detinut", tip:"conflict", t:"Agentul al cărui cumnat este depus în penitenciar", m:[0],
 caz:"În penitenciar este depus cumnatul (fratele soției) agentului T.U., care lucrează ca supraveghetor în secția în care a fost repartizat acesta. Agentul nu anunță pe nimeni și îi aduce deținutului țigări și mâncare în afara pachetelor legale.",
 c:[
  {q:"a) Precizați obligația pe care o avea agentul la depunerea cumnatului său.", g:"L145|119", b:[
    ["să-l informeze pe șeful ierarhic despre existența în unitate a unei persoane private de libertate rudă până la gradul II cu soția sa (art. 119 lit. q))",0.4]]},
  {q:"b) Precizați interdicțiile condamnatului și abaterile agentului incidente.", g:"L145|140", b:[
    ["agentul: nerespectarea obligațiilor de la art. 119 constituie abatere (art. 140 lit. p))",0.2],
    ["agentul: interdicția de a stabili relații cu persoane private de libertate (art. 11 lit. d) OMJ 2794/C/2004)",0.2],
    ["deținutul: obținerea de avantaje materiale de la personal prin servicii, cadouri sau alte mijloace (art. 82 lit. n) L254)",0.2]]},
  {q:"c) Precizați măsurile pe care le propune biroul PCT.", g:"ROFANP|89", b:[
    ["informarea DPCT și a directorului; propunerea mutării agentului într-un alt sector sau a deținutului în altă secție",0.3]]}
 ]},

/* ---------------- INFORMAȚII CLASIFICATE ---------------- */
{id:"p-document-secret", tip:"clasificate", t:"Raportul PCT clasificat greșit", m:[2],
 caz:"Un agent nou din biroul PCT redactează o informare clasificată „secret” către DPCT. Pe document trece numărul de înregistrare 1234, marchează nivelul de secretizare doar pe prima pagină, nu numerotează paginile și nu trece numărul de exemplare. Ulterior, ia o copie acasă pentru a o termina.",
 c:[
  {q:"a) Precizați regulile de redactare încălcate.", g:"HG585|41", b:[
    ["în antet: unitatea emitentă, numărul și data înregistrării, clasa/nivelul de secretizare, numărul de exemplare și, după caz, destinatarul (art. 41 lit. a))",0.25],
    ["numărul de înregistrare trebuia precedat de un zero (0) – document secret (lit. b))",0.25],
    ["nivelul de secretizare se înscrie pe fiecare pagină (lit. d))",0.2],["pe fiecare pagină: numărul curent al paginii și numărul total de pagini (lit. e))",0.2]]},
  {q:"b) Precizați consecințele pe care le poate avea scoaterea documentului din unitate.", g:"HG781|8", b:[
    ["incident de securitate: acțiune contrară reglementărilor care poate determina compromiterea informației (art. 3 HG 585/2002)",0.2],
    ["abatere disciplinară: încălcarea normelor privind confidențialitatea (art. 140 lit. i) L145/2019)",0.2],
    ["poate atrage răspunderea penală (divulgarea/neglijența în păstrarea informațiilor)",0.1]]}
 ]},

/* ---------------- RADICALIZARE ȘI TERORISM ---------------- */
{id:"p-radicalizare", tip:"terorism", t:"Deținutul care distribuie materiale extremiste", m:[2],
 caz:"Deținutul W.Y., condamnat pentru tâlhărie, își schimbă brusc comportamentul: refuză contactul cu personalul feminin, se izolează de colegii de cameră care nu îi împărtășesc convingerile și distribuie pe ascuns foi cu texte care laudă atentate și „martiriul”. Un coleg de cameră relatează că W.Y. ar fi spus că „la ieșire va face ceva mare”.",
 c:[
  {q:"a) Definiți radicalizarea.", g:"L535|4", b:[
    ["procesul complex prin care o persoană ajunge să își pervertească convingerile, sentimentele și comportamentul",0.2],
    ["ca urmare a adoptării unei forme extremiste de gândire",0.1],
    ["în care violența și chiar sacrificiul de sine prin metode suicidare sunt forme legitime și dezirabile de apărare/satisfacere a intereselor entităților teroriste",0.2]]},
  {q:"b) Precizați atribuțiile Serviciului/structurii PCT.", g:"ROFANP|91", b:[
    ["identifică persoanele care intenționează acțiuni violente (art. 88 alin. (1) lit. e) ROF ANP)",0.2],
    ["sesizează de îndată SRI, prin CCOA, privind persoanele suspecte de săvârșirea sau favorizarea actelor de terorism (art. 91 alin. (2) lit. d))",0.3],
    ["acordă sprijin autorităților din SNPCT (art. 91 alin. (2) lit. c)); informează prompt DPCT și directorul",0.2]]},
  {q:"c) Precizați noțiunea legală care acoperă foile distribuite și interdicțiile condamnatului incidente.", g:"L535|4", b:[
    ["materiale de propagandă teroristă (art. 4 pct. 9^1 L535/2004)",0.2],
    ["acțiuni care urmăresc prejudicii / orice manifestare discriminatorie (art. 82 lit. t), x) L254)",0.1]]}
 ]},

{id:"p-sesizare-terorism", tip:"terorism", t:"Indicii despre finanțarea unui act terorist", m:[],
 caz:"La o percheziție de rutină, în camera deținutului C.D. se găsesc însemnări cu numele unor persoane din afara penitenciarului, sume de bani și schița unei clădiri publice. Un alt deținut îi spune ofițerului PCT că C.D. îi cere familiei să trimită bani „pentru frați” și că s-a documentat despre fabricarea unor explozibili din manualele aduse la vizită.",
 c:[
  {q:"a) Precizați obligațiile instituției și autoritatea căreia îi sesizează informațiile despre persoanele suspecte.", g:"L535|8", b:[
    ["obligația de a sesiza Serviciul Român de Informații cu privire la persoanele suspecte de săvârșirea sau favorizarea actelor de terorism (art. 8 L535/2004)",0.3],
    ["sesizarea de îndată a autorităților competente; permiterea accesului și sprijin la solicitare (art. 9)",0.2]]},
  {q:"b) Precizați faptele prevăzute de art. 33 din Legea nr. 535/2004 care ar putea fi incidente.", g:"L535|33", b:[
    ["însușirea prin autodocumentare de instrucțiuni privind fabricarea explozivilor (art. 33 alin. (1) lit. c))",0.2],
    ["culegerea sau deținerea, în scopul transmiterii, de date despre obiective vizate (art. 33 alin. (2) lit. b))",0.2],
    ["fapta comisă în scopurile de la art. 1 poate constitui act de terorism, cu limitele pedepsei majorate cu jumătate (art. 32)",0.1]]},
  {q:"c) Precizați măsurile pe care le ia ofițerul PCT în penitenciar.", g:"ROFANP|91", b:[
    ["informează prompt și complet directorul și Direcția PCT (ROF ANP, cap. X)",0.2],
    ["sesizează SRI, prin canalele stabilite, și acordă sprijin autorităților din SNPCT (art. 91 alin. (2) ROF ANP)",0.2],
    ["consemnează și păstrează informațiile cu respectarea regulilor privind informațiile clasificate",0.1]]}
 ]},

/* ---------------- CRIMINALITATE ORGANIZATĂ ȘI DROGURI ---------------- */
{id:"p-droguri", tip:"organizat", t:"Rețeaua care introduce droguri prin colete", m:[0],
 caz:"Biroul PCT identifică un grup de patru deținuți, condus de unul dintre ei, care primesc constant, prin pachete trimise de rude, comprimate de tip ecstasy (drog de mare risc) ascunse în ambalaje de dulciuri. Drogurile sunt vândute altor deținuți în schimbul cartelelor telefonice. Una dintre rude livrează și în Ungaria.",
 c:[
  {q:"a) Încadrați faptele și precizați pedepsele.", g:"L143|2", b:[
    ["trafic de droguri de mare risc (art. 2 alin. (2) L143/2000): închisoare de la 5 la 15 ani și interzicerea unor drepturi",0.4],
    ["constituirea unui grup infracțional organizat (art. 367 CP): închisoare de la 1 la 5 ani; de la 3 la 10 ani dacă infracțiunea-scop se pedepsește cu mai mult de 10 ani",0.3]]},
  {q:"b) Precizați dacă este un grup infracțional organizat și dacă are caracter transnațional. Argumentați răspunsul.", g:"L39|2", b:[
    ["da: grup structurat de cel puțin 3 persoane, constituit pentru o perioadă, care acționează coordonat (art. 367 alin. (6) CP)",0.2],
    ["are caracter transnațional, dacă grupul desfășoară activități în două sau mai multe state ori faptele se comit și în afara teritoriului (art. 2 lit. c) L39/2003)",0.2],
    ["traficul de droguri este infracțiune gravă (art. 2 lit. b) pct. 6 L39/2003)",0.1]]},
  {q:"c) Precizați interdicțiile condamnaților care sunt încălcate.", g:"L254|82", b:[
    ["introducerea, deținerea, comercializarea sau consumul de stupefiante (art. 82 lit. d) L254)",0.2],["obținerea de avantaje materiale de la alți condamnați prin promisiuni, servicii sau alte mijloace (lit. n))",0.1]]}
 ]},

]
};
