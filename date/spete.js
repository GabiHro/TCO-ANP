/* Spețe – situații practice după modelul probelor scrise ANP (ofițer educație, asistent social, ofițer profesor).
   Fiecare speță:
     id   – identificator stabil (progresul se salvează pe el)
     tip  – categoria (vezi TIPURI)
     t    – titlul scurt
     m    – indicii modelelor oficiale din MODELE care au inspirat tipul de speță
     caz  – situația prezentată
     c    – cerințele; fiecare are:
            q – cerința
            g – trimiterea pentru „Citește articolul” (doc|articol)
            n – (opțional) se punctează oricare n elemente din barem
            b – baremul: [element, puncte]
   Baremele sunt construite din textele legale din dosar (forma actualizată din aplicație). */
window.SPETE = {
/* actele afișate la „Cunoscând prevederile:” (după trimiterile cerințelor) */
ACTE: {
  L254: "Legii nr. 254/2013 privind executarea pedepselor și a măsurilor privative de libertate dispuse de organele judiciare în cursul procesului penal, cu modificările și completările ulterioare;",
  HG157: "H.G. nr. 157/2016 pentru aprobarea Regulamentului de aplicare a Legii nr. 254/2013;",
  OMJ1322: "Ordinului ministrului justiției nr. 1322/C/2017 – Regulamentul activităților educative, de asistență psihologică și asistență socială;",
  L213: "Legii nr. 213/2004 privind exercitarea profesiei de psiholog cu drept de liberă practică;",
  L198: "Legii nr. 198/2023 a învățământului preuniversitar;",
  L145: "Legii nr. 145/2019 privind statutul polițiștilor de penitenciare, cu modificările și completările ulterioare;",
  OMJ2794: "Ordinului ministrului justiției nr. 2794/C/2004 – Codul deontologic al personalului din sistemul administrației penitenciare;"
},
TIPURI: {
  regim: "Regimul de executare",
  cerere: "Cererea deținutului",
  erori: "Găsiți erorile",
  nevoi: "Caz: nevoi și demersuri",
  disciplina: "Abateri și sancțiuni",
  educatie: "Activitatea educativă",
  personal: "Polițistul de penitenciare și profesorul"
},
MODELE: [
  {t: "Ofițer educație – barem: deținut nou-depus, regim, caracteristici, comisie", u: "https://anp.gov.ro/wp-content/uploads/2017/04/educatie-13.pdf"},
  {t: "Ofițer educator – speță cu erori (Legea 254/2013), caz cu nevoi educaționale, cerere de studii universitare", u: "https://anp.gov.ro/wp-content/uploads/2017/04/Educatie-1.pdf"},
  {t: "Ofițer educație – caz: regim, nevoi educaționale, demersuri; cerere de școlarizare și muncă", u: "https://anp.gov.ro/wp-content/uploads/2017/04/Educatie-4.pdf"},
  {t: "Ofițer educator – efectul sancțiunii disciplinare asupra programului educativ", u: "https://anp.gov.ro/wp-content/uploads/2017/04/Educatie-8.pdf"},
  {t: "Ofițer educație – cerere de înscriere la universitate, regim semideschis", u: "https://anp.gov.ro/wp-content/uploads/2017/04/educatie-12.pdf"},
  {t: "Ofițer educație – tânăr analfabet: demersuri educative", u: "https://anp.gov.ro/wp-content/uploads/2017/04/educatie-12-1.pdf"},
  {t: "Ofițer asistent social – deținut transferat: nevoi de intervenție și recomandări", u: "https://anp.gov.ro/wp-content/uploads/2017/04/asistent-social-15.pdf"},
  {t: "Ofițer asistent social – condamnată cu copil mic: cine stabilește regimul și care este", u: "https://anp.gov.ro/wp-content/uploads/2017/04/asistent-social-16.pdf"},
  {t: "Ofițer asistent social – nevoi socio-familiale și regimul inițial", u: "https://anp.gov.ro/wp-content/uploads/2017/04/asistent-social-17.pdf"}
],
lista: [

/* ---------------- REGIMUL DE EXECUTARE ---------------- */
{id:"s-regim-deschis", tip:"regim", t:"Deținutul nou-depus cu pedeapsă sub un an", m:[0],
 caz:"Deținutul C.V., 42 de ani, a fost depus în penitenciar pentru executarea unei pedepse de 10 luni închisoare pentru conducerea unui vehicul fără permis. În timpul programului de adaptare vă cere, într-o convorbire individuală, să-i explicați cum se va stabili regimul în care va executa pedeapsa.",
 c:[
  {q:"a) Precizați regimul de executare în care va fi inclus inițial și temeiul legal.", g:"L254|38", b:[
    ["Regimul deschis",0.25],["se aplică inițial persoanelor condamnate la pedeapsa închisorii de cel mult un an (art. 38 alin. (1) din Legea nr. 254/2013)",0.25]]},
  {q:"b) Descrieți caracteristicile acestui regim.", g:"L254|38", b:[
    ["sunt cazați în comun",0.15],["se pot deplasa neînsoțiți în zone prestabilite din interiorul penitenciarului",0.15],
    ["pot presta muncă și pot desfășura activități educative, culturale, terapeutice, de consiliere, moral-religioase, instruire școlară și formare profesională în afara penitenciarului, fără supraveghere",0.2],
    ["sunt analizați în comisie numai dacă se impune schimbarea într-un regim mai sever (art. 38 alin. (4))",0.1]]},
  {q:"c) Precizați componența comisiei care stabilește regimul și momentul în care îl stabilește.", g:"L254|32", b:[
    ["directorul penitenciarului, președintele comisiei",0.15],["șeful serviciului/biroului pentru aplicarea regimurilor",0.15],
    ["șeful serviciului/biroului educație ori șeful serviciului/biroului asistență psihosocială",0.15],["secretariatul: șeful serviciului/biroului evidență",0.15],
    ["regimul se stabilește la prima întrunire a comisiei, după terminarea carantinei și observării (art. 39 alin. (1))",0.3]]}
 ]},

{id:"s-regim-mama", tip:"regim", t:"Condamnata cu un copil sub un an", m:[7],
 caz:"În penitenciar este depusă M.I., 31 de ani, condamnată definitiv la 15 ani închisoare pentru omor. Are în îngrijire un copil de 8 luni. Evaluarea din carantină nu a indicat un risc pentru siguranța penitenciarului.",
 c:[
  {q:"a) Precizați regimul în care ar fi fost inclusă inițial, după durata pedepsei, și regimul în care va executa pedeapsa. Argumentați răspunsul.", g:"L254|35", b:[
    ["după durata pedepsei (peste 13 ani): regimul de maximă siguranță (art. 34 alin. (1))",0.3],
    ["regimul de maximă siguranță nu se aplică femeilor care au în îngrijire un copil de până la un an (art. 35 alin. (1) lit. b))",0.3],
    ["execută pedeapsa în regim închis, pe perioada cât durează această cauză (art. 35 alin. (2))",0.3]]},
  {q:"b) Precizați ce se întâmplă la împlinirea de către copil a vârstei de un an.", g:"L254|35", b:[
    ["la încetarea cauzei, situația ei este analizată de comisie în condițiile art. 40 (art. 35 alin. (3))",0.5]]},
  {q:"c) Precizați ce s-ar fi întâmplat dacă ar fi fost evaluată ca prezentând risc pentru siguranța penitenciarului. Argumentați răspunsul.", g:"L254|35", b:[
    ["excepția nu se aplică persoanelor care prezintă risc pentru siguranța penitenciarului: ar fi fost inclusă în regimul de maximă siguranță (art. 35 alin. (4))",0.3]]},
  {q:"d) Enumerați sancțiunile disciplinare care nu i se pot aplica atât timp cât are copilul în îngrijire.", g:"L254|101", b:[
    ["suspendarea dreptului de a primi și cumpăra bunuri",0.1],["suspendarea dreptului de a primi vizite",0.1],["izolarea (art. 101 alin. (3))",0.1]]}
 ]},

{id:"s-regim-65", tip:"regim", t:"Deținutul care împlinește 65 de ani", m:[],
 caz:"Deținutul G.P. execută o pedeapsă de 18 ani închisoare în regim de maximă siguranță. Peste o lună împlinește 65 de ani. Vă întreabă ce se va schimba și când i se va analiza din nou situația.",
 c:[
  {q:"a) Precizați ce se întâmplă cu regimul de executare la împlinirea vârstei de 65 de ani. Argumentați răspunsul.", g:"L254|40", b:[
    ["comisia dispune schimbarea regimului de maximă siguranță în regim închis pentru persoanele care au împlinit 65 de ani (art. 40 alin. (3))",0.4],
    ["regimul de maximă siguranță nu se aplică persoanelor care au împlinit 65 de ani (art. 35 alin. (1) lit. a)), cu excepția celor care prezintă risc pentru siguranța penitenciarului (art. 35 alin. (4))",0.2]]},
  {q:"b) Precizați după ce fracțiune executată comisia are obligația să-i analizeze conduita și calculați-o pentru pedeapsa de 18 ani.", g:"L254|40", b:[
    ["după executarea unei cincimi din durata pedepsei cu închisoarea (art. 40 alin. (2))",0.3],["pentru 18 ani: 3 ani, 7 luni și aproximativ 6 zile",0.2],
    ["comisia întocmește un raport, adus la cunoștința persoanei condamnate sub semnătură",0.1]]},
  {q:"c) Precizați termenul de reanalizare care poate fi stabilit și calea de atac împotriva hotărârii comisiei.", g:"L254|40", b:[
    ["hotărârea comisiei cuprinde termenul de reanalizare, care nu poate fi mai mare de un an (art. 40 alin. (8))",0.25],
    ["plângere la judecătorul de supraveghere a privării de libertate",0.25],["în termen de 3 zile de la comunicarea hotărârii (art. 40 alin. (11))",0.15],
    ["judecătorul o soluționează în 10 zile, prin încheiere motivată (art. 40 alin. (13))",0.15]]}
 ]},

{id:"s-regim-plangere", tip:"regim", t:"Nemulțumit de regimul stabilit", m:[],
 caz:"Deținutul A.F., condamnat la 5 ani închisoare pentru tâlhărie, a fost repartizat în regim închis. Consideră că merita regimul semideschis, pentru că a muncit și s-a comportat bine în arestul preventiv. Vă cere să-i spuneți ce poate face.",
 c:[
  {q:"a) Enumerați 5 criterii avute în vedere de comisie la stabilirea regimului de executare.", g:"L254|39", n:5, b:[
    ["durata pedepsei",0.12],["gradul de risc",0.12],["antecedentele penale",0.12],["vârsta și starea de sănătate",0.12],
    ["conduita, pozitivă sau negativă, inclusiv în perioadele de detenție anterioare",0.12],
    ["nevoile identificate și abilitățile necesare includerii în programe",0.12],
    ["disponibilitatea de a munci și de a participa la activități",0.12]]},
  {q:"b) Explicați-i calea de atac.", g:"L254|39", b:[
    ["plângere la judecătorul de supraveghere a privării de libertate",0.2],["în termen de 3 zile de la comunicarea deciziei (art. 39 alin. (3))",0.2],
    ["plângerea nu suspendă executarea hotărârii comisiei (art. 39 alin. (4))",0.15],
    ["judecătorul soluționează în 10 zile: admite și modifică regimul, respinge (nefondată, tardivă, inadmisibilă) sau ia act de retragere (art. 39 alin. (6))",0.25],
    ["împotriva încheierii: contestație la judecătoria în a cărei circumscripție se află penitenciarul, în 3 zile de la comunicare (art. 39 alin. (10))",0.2]]},
  {q:"c) Precizați dacă poate fi inclus, de la început, în regimul semideschis și în ce condiții. Argumentați răspunsul.", g:"L254|36", b:[
    ["regimul închis se aplică inițial pedepselor de peste 3 ani și până la 13 ani (art. 36 alin. (1))",0.2],
    ["în mod excepțional, natura și modul de săvârșire a infracțiunii, persoana condamnatului și comportarea sa până la stabilirea regimului pot determina includerea în regimul imediat inferior sau superior (art. 36 alin. (2))",0.2]]}
 ]},

/* ---------------- CEREREA DEȚINUTULUI ---------------- */
{id:"s-cerere-univ", tip:"cerere", t:"Studentul repartizat în regim semideschis", m:[1,4],
 caz:"Deținutul M.A., condamnat definitiv la 3 ani închisoare pentru evaziune fiscală, execută pedeapsa în regim semideschis. La momentul arestării era student la zi, în anul al III-lea. Vă adresează, ca educator, o cerere prin care solicită continuarea studiilor la forma cu frecvență redusă, cu deplasare la facultate.",
 c:[
  {q:"a) Precizați propunerea pe care o faceți coordonatorului. Argumentați răspunsul.", g:"L254|91", b:[
    ["propun neaprobarea formei cu frecvență redusă care presupune deplasări",0.2],
    ["la frecvența redusă pot participa numai persoanele din regimul deschis (art. 91 alin. (2) din Legea 254/2013; art. 85 alin. (2) din OMJ 1322/C/2017)",0.3],
    ["poate continua studiile la forma de învățământ la distanță, indiferent de regim (art. 85 alin. (1) OMJ; art. 192 alin. (1)-(2) HG 157/2016)",0.3]]},
  {q:"b) Precizați cine aprobă și cum se inițiază demersul.", g:"OMJ1322|86", b:[
    ["aprobarea aparține directorului locului de deținere (art. 85 alin. (1))",0.2],
    ["deținutul adresează o cerere directorului (art. 86 alin. (1))",0.15],
    ["aprobarea se poate obține pe baza recomandărilor din planul individualizat (art. 86 alin. (2))",0.15]]},
  {q:"c) Precizați documentele pe care trebuie să le prezinte, cumulativ, și cine suportă cheltuielile.", g:"OMJ1322|86", b:[
    ["documentele de studii care certifică ultimul nivel absolvit",0.15],["avizul favorabil de înscriere al instituției de învățământ superior",0.15],
    ["chitanța de achitare a primei taxe școlare",0.15],["angajamentul scris de a suporta taxele, deplasările și examenele (art. 86 alin. (3))",0.15],
    ["cheltuielile sunt suportate de persoana condamnată sau de alte persoane fizice ori juridice (art. 91 alin. (3))",0.1]]}
 ]},

{id:"s-cerere-scoala", tip:"cerere", t:"Școală și muncă în același timp", m:[2],
 caz:"Deținutul B.T., 32 de ani, condamnat la 4 ani închisoare pentru furt calificat, regim închis, are 6 clase. Vă solicită să fie înscris la școală și să lucreze în paralel, pentru a câștiga zile.",
 c:[
  {q:"a) Precizați 5 condiții în care poate fi înscris la cursurile școlare.", g:"OMJ1322|71", n:5, b:[
    ["în funcție de posibilitățile penitenciarului (art. 79 din Lege)",0.12],["ținând cont de prioritizarea nevoilor educative și de recomandările din planul individualizat (art. 71 OMJ)",0.12],
    ["ținând cont de starea de sănătate, tipul regimului și măsurile de siguranță",0.12],["cu avizul medicului unității (art. 72 OMJ)",0.12],
    ["prezentând documentele care atestă nivelul de pregătire școlară anterior obținut (art. 195 HG 157/2016)",0.12],
    ["prin programul „A doua șansă” (art. 191 alin. (3) HG 157/2016)",0.12]]},
  {q:"b) Precizați dacă poate presta muncă în același timp și în ce condiție. Argumentați răspunsul.", g:"OMJ1322|68", b:[
    ["da, poate desfășura activități productive în perioada în care participă la cursuri",0.2],
    ["cu condiția ca cele două activități să nu depășească durata muncii prestate (art. 68 alin. (2) OMJ)",0.4]]},
  {q:"c) Precizați zilele considerate executate pentru instruirea școlară și pentru munca prestată.", g:"L254|96", b:[
    ["30 de zile executate pentru absolvirea unui an școlar (art. 96 alin. (1) lit. d))",0.25],
    ["muncă remunerată: 5 zile executate pentru 4 zile de muncă",0.15],["muncă neremunerată: 4 zile pentru 3 zile de muncă",0.1],["muncă de noapte: 3 zile pentru 2 nopți",0.1],
    ["reducerea nu poate fi revocată (art. 96 alin. (2))",0.1],["educatorul responsabil transmite situația promovaților la evidență, pentru acordarea zilelor câștig (art. 83 alin. (2) OMJ)",0.1]]}
 ]},

{id:"s-cerere-permisiune", tip:"cerere", t:"O săptămână acasă", m:[],
 caz:"Deținutul R.D., regim semideschis, participă constant la programe și nu are sancțiuni. Vrea să ceară o permisiune de ieșire de 7 zile ca să-și viziteze familia și vă întreabă cum să formuleze cererea.",
 c:[
  {q:"a) Precizați dacă îi pot fi acordate 7 zile. Argumentați răspunsul.", g:"L254|99", b:[
    ["nu: în regim semideschis permisiunea pentru menținerea relațiilor de familie este de cel mult 5 zile (art. 99 alin. (3))",0.3],
    ["această recompensă nu poate depăși 25 de zile pe an (art. 98 alin. (1) lit. f))",0.2]]},
  {q:"b) Precizați cine acordă permisiunea și în ce condiții.", g:"L254|98", b:[
    ["directorul general al ANP, la propunerea comisiei din penitenciar (art. 98 alin. (3))",0.25],
    ["comisia: directorul (președinte), directorul adjunct pentru siguranța deținerii și regim penitenciar, directorul adjunct pentru educație și asistență psihosocială (art. 98 alin. (2))",0.25],
    ["condiții: bună conduită și eforturi în muncă sau în activitățile educative, terapeutice etc. (art. 98 alin. (1))",0.2]]},
  {q:"c) Precizați ce trebuie să cuprindă cererea și ce altă permisiune ar putea primi și în regim închis.", g:"L254|99", b:[
    ["locul unde se deplasează",0.1],["itinerarul",0.1],["mijloacele financiare de care dispune (art. 99 alin. (6))",0.1],
    ["în regim închis: permisiune de o zi, pentru cazurile de la alin. (1) lit. a)-d) (art. 99 alin. (2))",0.25],
    ["pentru înhumarea unei rude apropiate: cel mult 5 zile, tuturor, cu excepția regimului de maximă siguranță (art. 99 alin. (5))",0.25]]}
 ]},

{id:"s-cerere-casatorie", tip:"cerere", t:"Căsătoria în penitenciar", m:[6],
 caz:"Deținutul S.O., regim închis, trăiește în concubinaj de 6 ani și are doi copii. Vrea să se căsătorească, „ca să aibă dreptul la vizită intimă”, și ar prefera să se căsătorească în localitatea de domiciliu.",
 c:[
  {q:"a) Precizați modul în care se poate încheia căsătoria.", g:"L254|75", b:[
    ["are dreptul să se căsătorească în penitenciar, în condițiile legii (art. 75 alin. (1))",0.3],
    ["consimțământul îl ia ofițerul de stare civilă al localității în a cărei rază se află penitenciarul",0.2],
    ["administrația penitenciarului asigură condițiile necesare (art. 75 alin. (2))",0.1]]},
  {q:"b) Precizați dacă se poate căsători în localitatea de domiciliu. Argumentați răspunsul.", g:"L254|75", b:[
    ["nu, cât timp este în regim închis: doar condamnații din regim semideschis sau deschis pot încheia căsătoria în localitatea de domiciliu (art. 75 alin. (6))",0.3],
    ["aceștia pot primi o permisiune de până la 5 zile, acordată de directorul general al ANP la propunerea comisiei (art. 75 alin. (6)-(7))",0.2]]},
  {q:"c) Precizați prevederile legale privind vizita intimă după încheierea căsătoriei și condițiile generale de acordare.", g:"L254|69", b:[
    ["după căsătorie, soții pot beneficia de vizită intimă de 48 de ore, cu acordul directorului (art. 75 alin. (3))",0.3],
    ["nu se aplică dacă soții divorțează și se recăsătoresc între ei (art. 75 alin. (4))",0.1],
    ["vizita intimă se poate acorda și pe baza unei relații de parteneriat similare celei dintre soți, existente înainte de primirea în penitenciar, dovedită prin declarație autentificată la notar (art. 69 alin. (1) lit. b), (3), (4))",0.3],
    ["condiții cumulative: fără permisiune de ieșire în ultimele 3 luni, fără sancțiuni în ultimele 6 luni, participare activă la activități sau la muncă (art. 69 alin. (1))",0.2]]}
 ]},

{id:"s-cerere-convorbire", tip:"cerere", t:"Convorbirea individuală cu mai multe probleme", m:[],
 caz:"La o convorbire individuală solicitată de el, deținutul P.L. vă spune că: vrea să se înscrie la un curs de calificare, are dureri de dinți de o săptămână, vrea să fie transferat mai aproape de familie și nu înțelege de ce nu a primit încă pachetul lunar.",
 c:[
  {q:"a) Precizați modul în care procedați cu aspectele semnalate. Argumentați răspunsul.", g:"OMJ1322|31", b:[
    ["selectați aspectele problematice și le rețineți spre soluționare pe cele care vă revin, conform domeniului și limitelor de competență (art. 31 alin. (1))",0.4],
    ["pentru aspectele care vă depășesc competența îl informați despre sectorul sau persoana abilitată (art. 31 alin. (2))",0.4],
    ["exemplu: cursul de calificare ține de educație; durerea de dinți – sectorul medical; transferul și pachetul – sectoarele competente",0.4]]},
  {q:"b) Definiți convorbirea individuală și precizați unde se consemnează.", g:"OMJ1322|30", b:[
    ["activitatea directă între specialist și persoana privată de libertate, la solicitarea uneia dintre părți, pentru informare sau cunoașterea realității din penitenciar (art. 30 alin. (1))",0.4],
    ["se consemnează în Registrul specialistului (art. 32)",0.4]]}
 ]},

/* ---------------- GĂSIȚI ERORILE ---------------- */
{id:"s-erori-254", tip:"erori", t:"Erori în aplicarea Legii 254/2013", m:[1],
 caz:"Identificați erorile din textul de mai jos și argumentați fiecare răspuns.\n\nÎn penitenciar a fost depus deținutul R.S., în vârstă de 74 de ani, condamnat definitiv la 15 ani pentru omor calificat. După o carantină de 14 zile, echipa multidisciplinară i-a stabilit regimul de maximă siguranță, deși evaluarea nu a arătat niciun risc pentru siguranța penitenciarului. Nemulțumit, deținutul a intrat în refuz de hrană, iar directorul penitenciarului i-a aplicat pentru aceasta sancțiunea suspendării dreptului de a primi și cumpăra bunuri pe 3 luni. Deținutul a făcut plângere direct la judecătorie. Ulterior, a cerut o permisiune de ieșire de 3 zile pentru analize medicale, aprobată de judecătorul de supraveghere a privării de libertate.",
 c:[
  {q:"Identificați 8 erori și indicați regula corectă.", g:"L254|35", n:8, b:[
    ["carantina și observarea durează 21 de zile, nu 14 (art. 44 alin. (1))",0.25],
    ["regimul nu îl stabilește echipa multidisciplinară, ci comisia prevăzută la art. 32, la prima întrunire după carantină (art. 39 alin. (1))",0.25],
    ["la 74 de ani, fără risc pentru siguranță, nu i se aplică regimul de maximă siguranță: execută în regim închis (art. 35 alin. (1) lit. a) și alin. (2))",0.25],
    ["refuzul de hrană nu este o abatere disciplinară: legea prevede o procedură proprie (art. 54-55), iar abaterile sunt cele din art. 81-82 raportate la art. 100",0.25],
    ["sancțiunile nu le aplică directorul, ci comisia de disciplină (art. 103 alin. (2) și (5))",0.25],
    ["suspendarea dreptului de a primi și cumpăra bunuri se aplică pe cel mult două luni, nu 3 (art. 101 alin. (1) lit. d))",0.25],
    ["plângerea împotriva sancțiunii se face la judecătorul de supraveghere a privării de libertate, în 3 zile, nu la judecătorie (art. 104 alin. (1))",0.25],
    ["permisiunea de ieșire nu se acordă pentru analize medicale: cazurile sunt limitative (art. 99 alin. (1))",0.25],
    ["permisiunea nu o aprobă judecătorul de supraveghere, ci comisia din penitenciar sau directorul general al ANP (art. 98 alin. (2)-(3)); în regim închis, cel mult o zi (art. 99 alin. (2))",0.25]]}
 ]},

{id:"s-erori-educatie", tip:"erori", t:"Erori în activitatea educativă", m:[1],
 caz:"Identificați erorile din textul de mai jos și argumentați fiecare răspuns.\n\nDeținutul T.M., 19 ani, nu știe să scrie și să citească. Pentru că nu putea fi inclus la cursurile școlare, educatorul l-a lăsat deocamdată fără activități educative. Colegul său de cameră, G.N., a fost înscris la clasa a V-a fără avizul medicului, doar pe baza cererii lui. La finalul anului școlar, educatorul i-a spus lui G.N. că școala nu-i aduce nicio zi considerată executată, iar în diploma lui s-a menționat că a fost obținută în penitenciar. În același penitenciar, un educator a proiectat un program educativ de 8 ședințe, câte 3 pe săptămână. Pentru prima ședință a formulat 6 obiective operaționale, de tipul „participanții vor înțelege importanța comunicării”.",
 c:[
  {q:"Identificați 8 erori și indicați regula corectă.", g:"OMJ1322|61", n:8, b:[
    ["cei care nu pot fi incluși la cursuri și nu știu să scrie și să citească intră în programul de alfabetizare, coordonat de un educator desemnat (art. 69 OMJ)",0.25],
    ["analfabeții și tinerii au prioritate la instruirea școlară (art. 194 HG 157/2016; art. 68 alin. (1) OMJ)",0.25],
    ["înscrierea la cursurile școlare se face cu avizul medicului unității (art. 72 OMJ)",0.25],
    ["înscrierea se face pe baza recomandărilor din planul individualizat și a prioritizării nevoilor, nu doar la cerere (art. 71 OMJ)",0.25],
    ["absolvirea unui an școlar aduce 30 de zile considerate executate (art. 96 alin. (1) lit. d) din Lege)",0.25],
    ["în diplomă nu se fac mențiuni despre absolvirea în perioada executării pedepsei (art. 90 alin. (3) din Lege; art. 191 alin. (7) HG)",0.25],
    ["un program educativ are minimum 12 ședințe (art. 47 OMJ)",0.25],
    ["frecvența este de maximum 2 ședințe pe săptămână (art. 47 OMJ)",0.25],
    ["pentru fiecare ședință se formulează maximum 4 obiective operaționale (art. 61 alin. (2) lit. d))",0.25],
    ["obiectivele operaționale descriu un comportament observabil și măsurabil, cu verbe de acțiune la conjunctiv prezent („să enumere”, „să identifice”), nu „vor înțelege” (art. 61 alin. (2) lit. b))",0.25]]}
 ]},

{id:"s-erori-traseu", tip:"erori", t:"Erori pe traseul execuțional", m:[],
 caz:"Identificați erorile din textul de mai jos și argumentați fiecare răspuns.\n\nLa Penitenciarul X, responsabilul programului de adaptare la condițiile privării de libertate este psihologul, iar programul durează, de regulă, 14 zile. Planul individualizat de evaluare și intervenție educativă și terapeutică este aprobat de directorul adjunct pentru educație și asistență psihosocială și se păstrează la dosar, fără să fie adus la cunoștința deținutului. Evaluarea educativă periodică se face o dată la doi ani. Programul de pregătire pentru liberare începe, de regulă, cu 6 luni înainte de analizarea în comisia de liberare condiționată, iar responsabilul lui este educatorul. Când un deținut refuză un program obligatoriu din plan, educatorul nu consemnează nimic, pentru că „nu are importanță”.",
 c:[
  {q:"Identificați 8 erori și indicați regula corectă.", g:"HG157|188", n:8, b:[
    ["responsabilul programului de adaptare este un educator (art. 25 alin. (1) OMJ)",0.25],
    ["programul de adaptare durează, de regulă, 21 de zile (art. 24 OMJ; art. 44 din Lege)",0.25],
    ["planul individualizat îl aprobă comisia prevăzută la art. 32 din Lege, la propunerea specialiștilor reintegrare socială (art. 188 alin. (3) HG)",0.25],
    ["planul se aduce la cunoștința deținutului, sub semnătură (art. 188 alin. (3) HG)",0.25],
    ["evaluarea periodică se face cel puțin o dată la 12 luni (art. 38 alin. (3) OMJ)",0.25],
    ["pregătirea pentru liberare începe, de regulă, cu până la 3 luni înainte de analizarea în comisia de liberare condiționată (art. 27 alin. (1) OMJ)",0.25],
    ["responsabilul pregătirii pentru liberare este, de regulă, asistentul social (art. 28 alin. (1) OMJ)",0.25],
    ["refuzul se consemnează într-un proces-verbal depus la dosarul individual și este avut în vedere la evaluarea conduitei (art. 187 alin. (5) HG)",0.25],
    ["programele obligatorii sunt cele recomandate în plan, aduse la cunoștință și asumate prin semnarea angajamentului de participare (art. 10 alin. (1) OMJ)",0.25]]}
 ]},

/* ---------------- CAZ: NEVOI ȘI DEMERSURI ---------------- */
{id:"s-nevoi-tanara", tip:"nevoi", t:"Tânăra fără școală și fără calificare", m:[1,2],
 caz:"În penitenciar a fost depusă D.R., 20 de ani, condamnată definitiv la 12 ani pentru trafic de persoane. A rămas orfană de mamă la 10 ani și a crescut cu bunica. A abandonat școala în clasa a VII-a, a avut doar munci de scurtă durată, fără calificare. Are un copil minor aflat într-un centru de plasament, de care nu s-a ocupat. La evaluarea inițială spune că nu vrea să participe la programe; singura ei pasiune este lucrul manual.",
 c:[
  {q:"a) Stabiliți regimul inițial și motivați.", g:"L254|36", b:[
    ["regimul închis",0.25],["se aplică inițial pedepselor de peste 3 ani și până la 13 ani (art. 36 alin. (1))",0.25]]},
  {q:"b) Identificați nevoile educaționale și de intervenție. (oricare 4)", g:"OMJ1322|36", n:4, b:[
    ["completarea studiilor (deficit educațional: clasa a VII-a neterminată)",0.15],["formare profesională / calificare",0.15],
    ["motivarea pentru participare și schimbare",0.15],["dezvoltarea abilităților parentale și refacerea relației cu copilul",0.15],
    ["ocuparea constructivă a timpului, valorificând interesul pentru lucrul manual",0.15],["dezvoltarea abilităților de viață independentă / de relaționare",0.15]]},
  {q:"c) Precizați demersurile din domeniul educațional pe traseul execuțional. (oricare 6)", g:"HG157|188", n:6, b:[
    ["evaluarea inițială în carantină, în programul de adaptare (art. 37 OMJ; art. 23 OMJ)",0.15],
    ["planul individualizat, aprobat de comisia art. 32, adus la cunoștință sub semnătură (art. 188 HG)",0.15],
    ["instruire școlară prin programul „A doua șansă” (art. 191 alin. (3) HG); tinerii au prioritate (art. 194 HG)",0.15],
    ["curs de calificare în funcție de opțiuni și aptitudini – lucrul manual (art. 92 alin. (1) din Lege; art. 193 HG)",0.15],
    ["activități educative ocupaționale și cultural-artistice (art. 100 OMJ)",0.15],
    ["consiliere educațională pentru conștientizarea resurselor și a oportunităților (art. 42-43 OMJ)",0.15],
    ["ca femeie și tânără, este persoană cu cerințe speciale: demers adaptat (art. 19 OMJ)",0.15],
    ["evaluare periodică, cel puțin o dată la 12 luni, și înainte de comisia de regim (art. 38 OMJ)",0.15],
    ["programul de pregătire pentru liberare (art. 26-28 OMJ)",0.15]]}
 ]},

{id:"s-nevoi-analfabet", tip:"nevoi", t:"Tânărul analfabet", m:[5],
 caz:"Un deținut de 19 ani, analfabet, condamnat la 4 ani pentru furt calificat, regim închis, a fost evaluat educațional. S-au identificat: analfabetism, deficit de comunicare și relaționare și lipsa unei calificări.",
 c:[
  {q:"a) Precizați prioritatea pe care o are la activitățile de instruire și documentul în care se consemnează.", g:"HG157|194", b:[
    ["persoanele analfabete și tinerii au prioritate la instruirea școlară; tinerii și la formarea profesională (art. 194 HG)",0.25],
    ["instruirea școlară a adulților analfabeți și a tinerilor este o prioritate consemnată în planul individualizat (art. 68 alin. (1) OMJ)",0.25]]},
  {q:"b) Precizați demersurile pe care le recomandați pentru fiecare nevoie identificată.", g:"OMJ1322|69", b:[
    ["analfabetism: programul de alfabetizare, coordonat de un educator desemnat (art. 69 OMJ), apoi instruire școlară („A doua șansă”)",0.3],
    ["comunicare: program educativ de dezvoltare a abilităților de comunicare și relaționare (minimum 12 ședințe, maximum 2 pe săptămână – art. 47 OMJ)",0.3],
    ["calificare: curs de formare profesională după opțiuni și aptitudini (art. 92 din Lege)",0.2]]},
  {q:"c) Precizați cine aprobă programele obligatorii și modul în care deținutul și le asumă.", g:"OMJ1322|10", b:[
    ["programele obligatorii se aprobă de comisia prevăzută la art. 32 din Lege (art. 187 alin. (4) HG)",0.2],
    ["sunt aduse la cunoștința deținutului și asumate prin semnarea angajamentului de participare (art. 10 alin. (1) OMJ)",0.2],
    ["dacă obiectivele nu au fost atinse, specialistul poate recomanda justificat repetarea demersului (art. 10 alin. (2) OMJ)",0.1]]},
  {q:"d) Precizați avantajele absolvirii, pentru liberarea condiționată și după liberare.", g:"L254|96", b:[
    ["30 de zile considerate executate pentru un an școlar și 20 pentru un curs de calificare (art. 96 lit. d), e))",0.1],
    ["diplomele și certificatele nu menționează că au fost obținute în penitenciar (art. 90 alin. (3), art. 92 alin. (2))",0.1]]}
 ]},

{id:"s-nevoi-socio", tip:"nevoi", t:"Nevoi socio-familiale și regimul inițial", m:[8,6],
 caz:"Deținutul M.N., 35 de ani, fără antecedente penale, este condamnat la 12 ani. Are 3 copii minori dintr-o uniune consensuală, aflați la fosta concubină. Pe fondul consumului de alcool devenea des agresiv cu familia, iar relația s-a încheiat după faptă. Nu are acte de identitate valabile.",
 c:[
  {q:"a) Identificați nevoile de intervenție. (oricare 4)", g:"OMJ1322|23", n:4, b:[
    ["dezvoltarea abilităților parentale",0.2],["prevenirea violenței în familie / gestionarea comportamentului agresiv",0.2],
    ["intervenție privind consumul de alcool",0.2],["restabilirea relațiilor cu mediul de suport",0.2],["refacerea actelor de identitate / stare civilă",0.2]]},
  {q:"b) Stabiliți regimul inițial și motivați.", g:"L254|36", b:[
    ["regimul închis",0.25],["pedeapsa este mai mare de 3 ani, dar nu depășește 13 ani (art. 36 alin. (1))",0.25]]},
  {q:"c) Precizați scopul programului din perioada de carantină și observare și cine răspunde de desfășurarea lui.", g:"OMJ1322|23", b:[
    ["evaluarea inițială a nevoilor, riscurilor și resurselor, din perspectivă educativă, psihologică și socială; recomandările intră în planul individualizat (art. 23 alin. (1) lit. a))",0.25],
    ["includerea în activități pentru echilibrare psihocomportamentală, compensarea deficitului educațional, orientare profesională și consolidarea relațiilor cu familia (lit. a^1))",0.25],
    ["informarea despre regulamentul de ordine interioară (lit. b))",0.1],["responsabil: un educator (art. 25 alin. (1))",0.1]]}
 ]},

/* ---------------- ABATERI ȘI SANCȚIUNI ---------------- */
{id:"s-disc-program", tip:"disciplina", t:"Sancțiunea care l-a scos din program", m:[3],
 caz:"Pe 1 februarie, deținutul L.D. a fost sancționat cu suspendarea dreptului de a participa la activități culturale, artistice și sportive pe o lună, pentru o atitudine necuviincioasă față de supraveghetorul secției. După ce sancțiunea a rămas definitivă, administrația l-a retras, pe durata ei, de la un program educativ de lungă durată la care participa.",
 c:[
  {q:"a) Identificați eroarea administrației.", g:"L254|101", b:[
    ["sancțiunea nu produce efecte asupra participării la programul educativ",0.4]]},
  {q:"b) Argumentați.", g:"OMJ1322|14", b:[
    ["sancțiunea suspendă doar dreptul de a participa la activități culturale, artistice și sportive (art. 101 alin. (1) lit. b))",0.3],
    ["programele educative sunt demersuri structurate, orientate spre compensarea nevoilor și riscurilor, distincte de activitățile culturale (art. 14 alin. (1) OMJ)",0.3],
    ["participarea la programe se face pe baza recomandărilor din planul individualizat (art. 18 alin. (1) OMJ)",0.2]]},
  {q:"c) Încadrați abaterea după gravitate și precizați calea de atac.", g:"L254|100", b:[
    ["abatere ușoară: încălcarea obligației de a avea o atitudine cuviincioasă (art. 81 lit. h); art. 100 alin. (3))",0.4],
    ["plângere la judecătorul de supraveghere a privării de libertate, în 3 zile; plângerea suspendă executarea sancțiunii (art. 104 alin. (1)-(2))",0.4]]}
 ]},

{id:"s-disc-clasificare", tip:"disciplina", t:"Clasificați abaterile", m:[],
 caz:"Într-o săptămână, în secția de deținere s-au constatat: (1) un deținut a fumat în sala de clasă; (2) un deținut a consumat băuturi alcoolice introduse la vizită; (3) un deținut nu a respectat programul zilnic; (4) un deținut s-a autoagresat; (5) un deținut a amenințat educatorul.",
 c:[
  {q:"a) Încadrați fiecare faptă după gravitate.", g:"L254|100", b:[
    ["(1) fumatul în alte locuri decât cele permise – abatere ușoară (art. 82 lit. v))",0.2],
    ["(2) consumul de băuturi alcoolice – abatere foarte gravă (art. 82 lit. d))",0.2],
    ["(3) nerespectarea programului zilnic – abatere gravă (art. 81 lit. f))",0.2],
    ["(4) autoagresiunea – abatere gravă (art. 82 lit. ț))",0.2],
    ["(5) amenințarea personalului – abatere foarte gravă (art. 82 lit. p))",0.2]]},
  {q:"b) Precizați efectul pe care îl poate avea o abatere foarte gravă asupra regimului de executare.", g:"L254|40", b:[
    ["schimbarea într-un regim mai sever se poate dispune oricând, dacă a fost sancționat pentru o abatere foarte gravă sau pentru mai multe abateri grave (art. 40 alin. (6))",0.4]]},
  {q:"c) Precizați regulile care limitează sancționarea disciplinară.", g:"L254|101", b:[
    ["sancțiunile colective și corporale sunt interzise",0.15],["pentru o abatere se aplică o singură sancțiune (art. 101 alin. (5))",0.15],
    ["mijloacele de imobilizare și orice mijloc degradant nu pot fi folosite ca sancțiuni (art. 101 alin. (6))",0.15],
    ["sancțiunea nu poate îngrădi dreptul la apărare, petiționare, vot, corespondență, asistență medicală, hrană, plimbare, odihnă (art. 101 alin. (2))",0.15]]}
 ]},

{id:"s-disc-procedura", tip:"disciplina", t:"Abaterea constatată de educator", m:[],
 caz:"Vineri seara, în timpul unei activități educative, un deținut rupe intenționat materialele de lucru și îl lovește pe un alt participant. Sunteți educatorul care a condus activitatea.",
 c:[
  {q:"a) Precizați documentul pe care îl întocmiți, unde îl depuneți și termenul.", g:"L254|102", b:[
    ["raport de incident (art. 102 alin. (1))",0.2],["se depune la șeful secției unde este deținut",0.1],
    ["în 24 de ore de la constatare; pentru sâmbătă, duminică și sărbători, cel târziu în prima zi lucrătoare (art. 102 alin. (2)-(3))",0.2]]},
  {q:"b) Descrieți pașii procedurii disciplinare.", g:"L254|103", b:[
    ["șeful secției declanșează procedura și înaintează raportul comisiei de disciplină în 24 de ore (art. 103 alin. (1))",0.15],
    ["comisia: directorul adjunct pentru siguranța deținerii (președinte), directorul adjunct pentru educație și asistență psihosocială și un ofițer desemnat de director (art. 103 alin. (2))",0.2],
    ["cercetarea prealabilă o fac persoane desemnate de director, altele decât supraveghetorii; deținutului i se aduce la cunoștință motivul și că poate propune probe (art. 103 alin. (3))",0.15],
    ["rezultatele cercetării: în 10 zile de la sesizarea comisiei; hotărârea: în 10 zile de la primirea lor (art. 103 alin. (4)-(5))",0.15],
    ["comisia ascultă deținutul și aplică o sancțiune sau clasează dosarul; hotărârea se comunică de îndată, cu calea de atac (art. 103 alin. (5), (7))",0.15]]},
  {q:"c) Încadrați faptele și precizați la ce ține seama comisia când stabilește sancțiunea.", g:"L254|103", b:[
    ["lovirea altei persoane condamnate – act de violență, abatere foarte gravă (art. 82 lit. a))",0.15],
    ["distrugerea bunurilor – abatere foarte gravă (art. 82 lit. h))",0.15],
    ["natura și modul de comitere, persoana și starea de sănătate, abaterile anterioare, atitudinea după abatere și în procedură (art. 103 alin. (6))",0.4]]}
 ]},

{id:"s-disc-foame", tip:"disciplina", t:"Refuzul de hrană", m:[],
 caz:"Deținutul V.C., regim semideschis, îi anunță pe agentul supraveghetor că refuză hrana, nemulțumit de soluția dată unei cereri.",
 c:[
  {q:"a) Precizați, în ordine, măsurile care se iau.", g:"L254|54", b:[
    ["agentul supraveghetor îl înștiințează de îndată pe șeful secției, care ascultă deținutul și ia măsurile din competența sa (art. 54 alin. (3))",0.25],
    ["dacă își menține hotărârea, șeful secției informează directorul și medicul",0.15],
    ["în regim semideschis, este cazat la infirmerie, pentru supraveghere și monitorizare medicală, fără alimente și tutun (art. 54 alin. (5))",0.25],
    ["dacă refuză 3 mese consecutive, șeful secției sesizează directorul (art. 54 alin. (6))",0.15],
    ["directorul îl ascultă și, dacă își menține hotărârea, înștiințează judecătorul de supraveghere (art. 54 alin. (7))",0.2]]},
  {q:"b) Precizați momentul din care se consideră că persoana se află în refuz de hrană și măsurile care se iau dacă îi este pusă grav în pericol sănătatea.", g:"L254|54", b:[
    ["din momentul înștiințării judecătorului de supraveghere a privării de libertate (art. 54 alin. (7))",0.3],
    ["transfer temporar într-o instituție medicală din rețeaua Ministerului Sănătății și înștiințarea familiei sau a unei persoane apropiate (art. 54 alin. (12))",0.3]]},
  {q:"c) Precizați cum se procedează dacă deținutul nu anunță refuzul de hrană, dar există indicii că nu se alimentează.", g:"L254|54", b:[
    ["agentul supraveghetor constată situația din oficiu (art. 54 alin. (2))",0.4]]}
 ]},

{id:"s-disc-intima", tip:"disciplina", t:"Vizita intimă după o sancțiune", m:[],
 caz:"Deținutul I.B., căsătorit, regim închis, participă activ la programe și nu a avut permisiuni de ieșire. Acum 4 luni a primit un avertisment. Cere o vizită intimă cu soția. Ca educator, considerați că merită o recompensă.",
 c:[
  {q:"a) Precizați dacă poate beneficia acum de vizita intimă. Argumentați răspunsul.", g:"L254|69", b:[
    ["nu: condiția este să nu fi fost sancționat disciplinar în ultimele 6 luni sau sancțiunea să fi fost ridicată (art. 69 alin. (1) lit. d))",0.4],
    ["fiind căsătorit, vizita intimă se poate acorda numai cu soția (art. 69 alin. (2))",0.2]]},
  {q:"b) Precizați recompensa care îi poate rezolva situația și cine o acordă.", g:"L254|98", b:[
    ["ridicarea sancțiunii disciplinare aplicate anterior (art. 98 alin. (1) lit. a))",0.4],
    ["o acordă comisia: directorul, directorul adjunct pentru siguranța deținerii, directorul adjunct pentru educație și asistență psihosocială (art. 98 alin. (2))",0.3],
    ["la propunerea personalului care lucrează direct cu deținuții, cu avizul șefului secției",0.3]]},
  {q:"c) Precizați alte 2 recompense pe care le-ar putea propune comisia.", g:"L254|98", n:2, b:[
    ["suplimentarea convorbirilor on-line",0.2],["suplimentarea pachetelor și/sau vizitelor",0.2],["suplimentarea vizitei intime",0.2],["permisiune de ieșire de o zi (maximum 15 zile pe an)",0.2]]}
 ]},

{id:"s-disc-minor", tip:"disciplina", t:"Minorul din centrul de detenție", m:[],
 caz:"Minorul A.P., 16 ani, execută măsura internării într-un centru de detenție pe 4 ani. A provocat un conflict în timpul unei activități sportive. Un membru al comisiei de disciplină propune izolarea pe 5 zile.",
 c:[
  {q:"a) Precizați regimul în care execută măsura educativă. Argumentați răspunsul.", g:"L254|149", b:[
    ["regimul închis: se aplică internării pentru o perioadă mai mare de 3 ani (art. 149 alin. (1))",0.3]]},
  {q:"b) Precizați dacă propunerea este legală și ce sancțiuni i se pot aplica. Argumentați răspunsul.", g:"L254|174", b:[
    ["nu: izolarea se poate aplica doar persoanelor internate majore (art. 174 alin. (2))",0.3],
    ["minorilor: avertismentul; suspendarea dreptului la activități culturale, artistice și sportive (max. o lună); suspendarea dreptului de a munci (max. o lună); suspendarea dreptului de a primi și cumpăra bunuri (max. două luni); separarea de colectiv (art. 174 alin. (1))",0.3],
    ["separarea de colectiv: cel mult 4 ore pe zi, cel mult 5 zile consecutive",0.2],
    ["suspendarea dreptului la activități sportive se poate aplica, fapta fiind comisă în timpul activității (art. 174 alin. (3))",0.2],
    ["sancțiunile de la lit. b) și c) sunt însoțite obligatoriu de ședințe de consiliere psihologică sau psihoterapie (art. 174 alin. (5))",0.2]]},
  {q:"c) Precizați ce măsură se poate dispune după împlinirea vârstei de 18 ani, dacă împiedică procesul de recuperare a celorlalți.", g:"L254|182", b:[
    ["administrația poate cere instanței continuarea executării măsurii într-un penitenciar (art. 182 alin. (1))",0.3],
    ["de exemplu, dacă inițiază acțiuni care duc la refuzul celorlalți de a participa la cursuri și programe (art. 182 alin. (2) lit. a))",0.2]]}
 ]},

/* ---------------- ACTIVITATEA EDUCATIVĂ ---------------- */
{id:"s-edu-regimuri", tip:"educatie", t:"Activitate comună pentru regimuri diferite", m:[],
 caz:"Pregătiți un concurs cultural și vreți să participe împreună deținuți din regimul închis și din regimul semideschis. O organizație neguvernamentală se oferă să vă ajute.",
 c:[
  {q:"a) Precizați dacă este posibil și în ce condiții. Argumentați răspunsul.", g:"HG157|187", b:[
    ["regula: la activități participă deținuții repartizați în același regim (art. 187 alin. (9) HG, modificat prin HG 850/2023)",0.3],
    ["excepțional, directorul locului de deținere poate aproba participarea din regimuri diferite",0.3],
    ["condiție: au o conduită corespunzătoare",0.2],["condiție: s-au luat măsurile de siguranță ale regimului mai sever",0.2]]},
  {q:"b) Precizați modul în care poate participa organizația.", g:"HG157|187", b:[
    ["pot participa colaboratori: consilieri de probațiune, voluntari, reprezentanți ai instituțiilor publice și ai ONG-urilor (art. 187 alin. (8) HG)",0.3],
    ["activitățile educative pot fi desfășurate de personal, de colaboratori sau în parteneriat (art. 100 alin. (2) OMJ)",0.2]]},
  {q:"c) Precizați condițiile în care se creditează participarea unui deținut.", g:"OMJ1322|101", b:[
    ["participarea se creditează numai dacă participă direct, ca actor, nu ca auditor (art. 101 alin. (2) OMJ)",0.5]]}
 ]},

{id:"s-edu-obiective", tip:"educatie", t:"Obiectivele operaționale ale unei ședințe", m:[0],
 caz:"Proiectați ședința „Gestionarea furiei în situații conflictuale”, din cadrul unui program educativ pentru tineri.",
 c:[
  {q:"a) Definiți obiectivele operaționale și precizați regulile de formulare.", g:"OMJ1322|61", b:[
    ["anticiparea rezultatelor la care trebuie să ajungă participanții la finalul ședinței (art. 61 alin. (1))",0.1],
    ["clare, explicite, câte o singură acțiune",0.15],["comportament observabil și măsurabil",0.15],["verbe de acțiune la conjunctiv prezent",0.1],
    ["accesibile majorității participanților și realizabile în timpul prevăzut",0.1],["maximum patru obiective pe ședință",0.1]]},
  {q:"b) Formulați 4 obiective operaționale. Bifați câte unul pentru fiecare obiectiv corect.", g:"OMJ1322|61", b:[
    ["obiectiv 1 (de ex.: să enumere trei semne fizice ale furiei)",0.25],["obiectiv 2 (de ex.: să identifice două situații care le declanșează furia)",0.25],
    ["obiectiv 3 (de ex.: să exerseze o tehnică de respirație în cadrul unui joc de rol)",0.25],["obiectiv 4 (de ex.: să formuleze un mesaj la persoana I într-o situație conflictuală)",0.25]]},
  {q:"c) Precizați 6 elemente pe care le cuprinde programul educativ din care face parte ședința.", g:"OMJ1322|50", n:6, b:[
    ["denumirea",0.05],["justificarea",0.05],["scopul",0.05],["obiectivele generale",0.05],["durata și frecvența",0.05],["grupul-țintă",0.05],
    ["metodologia de lucru",0.05],["resursele",0.05],["evaluarea și condițiile de creditare",0.05],["tematica",0.05],["descrierea fiecărei întâlniri",0.05],["fișele de lucru",0.05],["materialul-suport",0.05]]}
 ]},

{id:"s-edu-mapa", tip:"educatie", t:"La finalul programului educativ", m:[2],
 caz:"Ați încheiat un program educativ cu deținuții din secția repartizată. Urmează un control de specialitate.",
 c:[
  {q:"a) Enumerați documentele pe care trebuie să le conțină mapa documentară a programului.", g:"OMJ1322|64", b:[
    ["justificarea derulării programului",0.15],["tabelul nominal cu participanții",0.15],["orarul programului",0.1],["fișa de prezență",0.15],
    ["fișele de lucru",0.1],["fișele de evaluare",0.15],["raportul de evaluare finală (art. 64 alin. (1))",0.2]]},
  {q:"b) Precizați 6 documente în care se înregistrează demersurile educative.", g:"OMJ1322|35", n:6, b:[
    ["orarul individual",0.1],["registrul specialistului",0.1],["fișele din dosar și aplicația informatică",0.1],["fișele de consiliere individuală",0.1],
    ["mapa documentară",0.1],["proiectul de activitate",0.1],["documentele comisiilor",0.1],["documentele de planificare a instruirii școlare și formării profesionale",0.1]]},
  {q:"c) Precizați standardul care trebuia respectat la organizarea programului.", g:"OMJ1322|47", b:[
    ["minimum 12 ședințe",0.2],["maximum 2 ședințe pe săptămână (art. 47)",0.2]]}
 ]},

/* ---------------- POLIȚISTUL DE PENITENCIARE ȘI PROFESORUL ---------------- */
{id:"s-pers-conflict", tip:"personal", t:"Conflictul de interese la examen", m:[],
 caz:"Sunteți ofițer profesor la Școala Națională de Poliție Penitenciară și ați fost numit în comisia examenului de absolvire. Pe lista candidaților se află fiul dumneavoastră, iar în aceeași comisie a fost numită și soția dumneavoastră.",
 c:[
  {q:"a) Precizați dacă vă aflați în conflict de interese în fiecare dintre cele două situații. Argumentați răspunsul.", g:"L145|121", b:[
    ["da: sunteți chemat să luați decizii privind o rudă de gradul I (art. 121 alin. (1) lit. a) din Legea 145/2019)",0.3],
    ["da: participați într-o comisie din care face parte soția (art. 121 alin. (1) lit. b))",0.3]]},
  {q:"b) Precizați obligațiile pe care le aveți și măsurile pe care le ia conducerea.", g:"L145|121", b:[
    ["vă abțineți de la luarea deciziei",0.2],["îl informați de îndată pe șeful ierarhic direct (art. 121 alin. (3); art. 119 lit. m))",0.2],
    ["conducătorul unității, la propunerea șefului ierarhic, desemnează un alt polițist cu aceeași pregătire și experiență (art. 121 alin. (4))",0.2],
    ["nerespectarea poate atrage răspundere disciplinară, administrativă, civilă sau penală (art. 121 alin. (5))",0.2]]},
  {q:"c) Precizați interdicția privind raporturile ierarhice dintre soți.", g:"L145|121", b:[
    ["nu sunt permise raporturile ierarhice directe între polițiștii care sunt soți sau rude de gradul I (art. 121 alin. (2))",0.6]]}
 ]},

{id:"s-pers-deontologie", tip:"personal", t:"Permis sau interzis?", m:[],
 caz:"Analizați situațiile de mai jos și precizați, pentru fiecare, dacă este permis sau interzis și temeiul.\n(1) Părinții unui elev vă oferă o sumă de bani „pentru meditații”, înaintea examenului.\n(2) O universitate vă propune să predați un curs, cu plată.\n(3) Vreți să vă înscrieți într-un partid politic.\n(4) În timpul practicii elevilor într-un penitenciar, un deținut vă roagă să-i duceți o scrisoare familiei.\n(5) Aflați că fratele dumneavoastră a fost depus în penitenciarul în care lucrați.",
 c:[
  {q:"Rezolvați cele 5 situații.", g:"OMJ2794|11", b:[
    ["(1) interzis: primirea de bani sau alte valori în considerarea calității oficiale (art. 120 lit. b) Legea 145/2019; art. 11 lit. b) OMJ 2794/C/2004)",0.4],
    ["(2) permis: interdicția de a deține altă funcție retribuită nu privește funcțiile didactice, cercetarea științifică și creația literar-artistică (art. 11 lit. g) OMJ 2794)",0.4],
    ["(3) interzis: polițiștii nu pot face parte din partide sau formațiuni politice (art. 120 lit. e) Legea 145/2019)",0.4],
    ["(4) interzis: relații de altă natură cu persoanele private de libertate (art. 11 lit. d) OMJ 2794); comunicarea cu exteriorul se face doar în condițiile legale",0.4],
    ["(5) obligația de a-l informa pe șeful ierarhic despre rudele până la gradul II aflate în unitate (art. 119 lit. q) Legea 145/2019)",0.4]]}
 ]},

{id:"s-pers-profesor", tip:"personal", t:"Colegul abia numit ofițer profesor", m:[],
 caz:"Un coleg agent a fost numit, prin concurs din sursă internă, ofițer profesor la școală. Nu a absolvit niciun program de formare psihopedagogică și vă întreabă ce trebuie să știe despre noua funcție.",
 c:[
  {q:"a) Precizați obligația pe care o are privind pregătirea psihopedagogică.", g:"L198|206", b:[
    ["să absolve modulul psihopedagogic, programele de formare psihopedagogică de nivel I sau II sau masterul didactic",0.4],
    ["în termen de 3 ani de la numire, sub sancțiunea prevederilor statutare (art. 206 alin. (10) Legea 198/2023)",0.4]]},
  {q:"b) Precizați condițiile pe care a trebuit să le îndeplinească pentru încadrarea din sursă internă.", g:"L198|206", b:[
    ["licență în domeniul corespunzător modulului/disciplinei",0.2],["cel puțin 2 ani vechime în funcții de polițist de penitenciare",0.2],
    ["cel puțin calificativul „foarte bun” la ultimele 2 evaluări anuale (art. 206 alin. (9))",0.2]]},
  {q:"c) Precizați din ce decurg drepturile și îndatoririle sale și gradele funcției.", g:"L198|206", b:[
    ["din Legea 198/2023 și din calitatea de funcționar public cu statut special (art. 206 alin. (1))",0.2],
    ["„ofițer profesor” este funcția didactică specifică ANP (art. 206 alin. (2) lit. c))",0.2],
    ["se prevede în statele de organizare cu grade profesionale de poliție penitenciară (art. 206 alin. (3))",0.2]]}
 ]},

{id:"s-pers-sanctiuni", tip:"personal", t:"Absențele profesorului", m:[],
 caz:"Un ofițer profesor (funcție de execuție) a lipsit nemotivat de la mai multe ore și, o dată, a plecat în timpul programului, lăsând clasa nesupravegheată. Șeful lui propune revocarea din funcția de conducere.",
 c:[
  {q:"a) Încadrați faptele în abaterile disciplinare prevăzute de statut.", g:"L145|140", b:[
    ["absența nemotivată de la serviciu (art. 140 lit. f) Legea 145/2019)",0.3],
    ["părăsirea nejustificată a locului de muncă în timpul programului (art. 140 lit. g))",0.3],
    ["neglijență în îndeplinirea atribuțiilor (art. 140 lit. b)) și nerespectarea obligației de a respecta programul (art. 119 lit. k))",0.2]]},
  {q:"b) Precizați dacă propunerea este corectă și ce sancțiuni disciplinare se pot aplica. Argumentați răspunsul.", g:"L145|141", b:[
    ["nu: revocarea din funcția de conducere nu se poate aplica unei funcții de execuție",0.3],
    ["mustrarea scrisă",0.1],["diminuarea drepturilor salariale cu 5-10% pe 1-3 luni",0.1],["amânarea avansării pe 1-2 ani",0.1],
    ["trecerea într-o funcție inferioară",0.1],["eliberarea din funcție (art. 141)",0.1]]},
  {q:"c) Precizați obligația generală care a fost încălcată.", g:"L145|119", b:[
    ["să execute cu profesionalism și la termen atribuțiile din fișa postului (art. 119 lit. d))",0.4]]}
 ]},

{id:"s-pers-psiholog", tip:"personal", t:"Psihologul cu probleme", m:[],
 caz:"Analizați dacă psihologul cu drept de liberă practică poate exercita profesia în fiecare situație și indicați temeiul.\n(1) A fost condamnat definitiv pentru o infracțiune intenționată, săvârșită în legătură cu profesia.\n(2) Instanța i-a interzis exercitarea profesiei pe 2 ani.\n(3) Colegiul i-a suspendat avizul de exercitare, ca sancțiune disciplinară.\n(4) A folosit cu bună știință metode profesionale în defavoarea unui client.",
 c:[
  {q:"Rezolvați cele 4 situații.", g:"L213|20", b:[
    ["(1) nu poate exercita profesia (art. 20 lit. a) Legea 213/2004)",0.5],
    ["(2) nu poate exercita, pe durata stabilită prin hotărârea judecătorească (art. 20 lit. b))",0.5],
    ["(3) nu poate exercita, pe durata suspendării (art. 20 lit. c))",0.5],
    ["(4) incompatibilitate: folosirea cu bună știință a cunoștințelor sau metodelor în defavoarea persoanei sau în scop ilegal (art. 21 lit. c))",0.5]]}
 ]}
]
};
