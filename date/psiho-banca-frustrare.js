/* Chestionar original „Reacții la frustrare” pentru exersarea testării psihologice ANP.
   Situațiile, reacțiile și scalele sunt scrise de la zero; nu reproduce niciun test protejat.
   Nu este o evaluare psihologică și nu are etaloane standardizate. Schema: skill teste-psihologice-anp/references/schema.md */
window.PSIHO_BANCA = window.PSIHO_BANCA || {chestionare: [], situatii: [], verbal: {cuvant: [], propozitie: []}};

PSIHO_BANCA.chestionare.push({
  id: "frust", grup: "personalitate",
  t: "Reacții la frustrare",
  d: "Fiecare situație descrie o frustrare de la serviciu sau din viața de zi cu zi. Alegi reacția cea mai apropiată de ce ai face sau ai simți cu adevărat, chiar dacă niciuna nu se potrivește perfect.",
  scala: {tip: "variante"},
  scale: [
    {id: "E", t: "Reacție îndreptată spre ceilalți (blamare, ostilitate)",
     d: "Psihologul urmărește impulsivitatea și autocontrolul sub provocare: dacă, frustrat, cauți imediat un vinovat și răspunzi cu reproș, sarcasm sau ton ridicat. În penitenciar, un deținut care provoacă intenționat mizează exact pe o astfel de reacție, iar un răspuns pe același ton poate escalada un incident.",
     sus: "Frustrarea se descarcă repede în exterior: iritare, reproșuri, ironie, căutarea vinovatului.",
     jos: "Rareori răspunzi cu ostilitate; nemulțumirea nu se transformă automat în atac asupra altora.",
     risc: {dir: "sus", prag: 45, txt: "Un procent mare de reacții de blamare sugerează că provocările te scot ușor din echilibru, ceea ce contează direct în relația cu deținuții și cu colegii. Se poate exersa real: o pauză de respirație de câteva secunde înainte de a răspunde, reformularea în gând a situației („mă provoacă intenționat, nu e despre mine”), debriefing cu colegii după incidente și, dacă iritarea apare des și în afara serviciului, consiliere sau un program de gestionare a furiei."}},
    {id: "I", t: "Reacție îndreptată spre sine (autoînvinovățire)",
     d: "Psihologul urmărește cum duci greutatea eșecurilor și a criticilor: dacă îți asumi echilibrat partea ta sau te învinovățești și pentru ce nu depinde de tine. În penitenciar critica, plângerile și incidentele sunt frecvente, iar autoînvinovățirea constantă erodează în timp încrederea în sine și autoritatea în fața deținuților.",
     sus: "Tendința de a căuta greșeala mai întâi la tine, chiar când cauza e externă; frustrarea se întoarce în vinovăție și nesiguranță.",
     jos: "Nu te învinovățești automat; atunci când chiar greșești, poate fi util să verifici dacă îți recunoști partea.",
     risc: {dir: "sus", prag: 50, txt: "Autoînvinovățirea frecventă poate semnala nesiguranță și un risc mai mare de epuizare într-o meserie cu multă critică și presiune. Se poate lucra real: debriefing după incidente, în care separi ce ai controlat de ce nu ai controlat; reformularea gândurilor de tip „e numai vina mea”; somn și mișcare regulată; consiliere psihologică, inclusiv prin serviciul de specialitate al unității, dacă vinovăția persistă."}},
    {id: "M", t: "Minimizare / evitare",
     d: "Psihologul urmărește dacă frustrarea este negată sau ocolită („nu contează”, „trece de la sine”). O doză de calm e utilă, dar evitarea sistematică înseamnă probleme neraportate, conflicte lăsate să mocnească și tensiune acumulată care poate izbucni mai târziu. În penitenciar, un incident minimizat poate deveni un risc de siguranță.",
     sus: "Preferi să treci peste, să nu reacționezi și să nu deschizi subiectul, chiar când situația ar cere o intervenție.",
     jos: "Nu ignori frustrările; le recunoști și reacționezi într-un fel sau altul.",
     risc: {dir: "sus", prag: 55, txt: "Un procent mare de minimizare poate însemna că eviți confruntarea cu problemele, iar în serviciu asta se traduce în incidente neconsemnate și tensiune acumulată. Se poate lucra real: obiceiul de a numi concret ce te-a deranjat, debriefing după ture grele, consemnarea la timp a evenimentelor și consiliere, dacă observi că tensiunea adunată iese la suprafață acasă sau prin oboseală."}},
    {id: "C", t: "Reacție orientată spre soluție",
     d: "Psihologul urmărește rezistența la frustrare: capacitatea de a trece rapid de la neplăcere la ce se poate face concret (clarificare, procedură, raportare, alternativă). E profilul de lucru așteptat de la un polițist de penitenciare, care trebuie să rezolve situații tensionate fără să le escaladeze și fără să le ignore.",
     sus: "Te orientezi repede spre pașii concreți: întrebi, verifici, propui alternative, folosești procedura.",
     jos: "Frustrarea tinde să rămână la nivel de emoție (iritare, vinovăție sau evitare) în loc să ducă la o acțiune utilă.",
     risc: {dir: "jos", prag: 25, txt: "Puține reacții orientate spre soluție sugerează că, sub frustrare, emoția preia controlul înaintea gândirii practice, ceea ce psihologul poate lega de rezistența scăzută la stres. Se poate exersa real: o pauză scurtă de respirație, apoi întrebarea „care e următorul pas concret?”; analiza incidentelor după tură, cu colegii sau cu șeful, pe ce s-ar fi putut face; consiliere, dacă blocajul apare des."}}
  ],
  itemi: [
    {q: "Un deținut te insultă pe hol, în fața altor deținuți, când îi refuzi o cerere nejustificată.", o: [
      {t: "Îi răspund tăios că nu-i permit să-mi vorbească așa și îl pun la punct.", s: "E"},
      {t: "Mă întreb dacă nu cumva am fost eu prea rigid când l-am refuzat.", s: "I"},
      {t: "Mă fac că n-am auzit și merg mai departe; nu merită atenție.", s: "M"},
      {t: "Îi spun calm că insulta va fi consemnată și cum poate face cererea corect.", s: "C"}]},
    {q: "Stai de douăzeci de minute la coadă la ghișeu, iar funcționara închide exact când îți vine rândul.", o: [
      {t: "Întreb politicos la ce ghișeu pot fi preluat sau când e mai liber.", s: "C"},
      {t: "Ridic din umeri și plec; mai vin altă dată, nu e mare lucru.", s: "M"},
      {t: "Îi spun cu reproș că ar fi putut anunța de la început, nu acum.", s: "E"},
      {t: "Mă cert în gând că n-am venit mai devreme; e vina mea.", s: "I"}]},
    {q: "Șeful te critică pentru un raport incomplet, de față cu colegii de tură.", o: [
      {t: "Mă simt prost și mă gândesc toată ziua că i-am dezamăgit pe toți.", s: "I"},
      {t: "Îi răspund că alții predau rapoarte mai slabe și nu le zice nimic.", s: "E"},
      {t: "Întreb exact ce lipsește, completez raportul și cer o discuție separată.", s: "C"},
      {t: "Zâmbesc și las să treacă; până mâine nimeni nu-și mai amintește.", s: "M"}]},
    {q: "Un prieten întârzie o oră la o întâlnire stabilită de o săptămână, fără să te anunțe.", o: [
      {t: "Îmi spun că nu contează, oricum n-aveam ceva mai bun de făcut.", s: "M"},
      {t: "Îl sun să aflu ce s-a întâmplat și stabilim altă oră, dacă e nevoie.", s: "C"},
      {t: "Mă întreb dacă nu cumva am înțeles eu greșit ora sau locul.", s: "I"},
      {t: "Când ajunge, îi spun sarcastic că sper că a meritat așteptarea mea.", s: "E"}]},
    {q: "La sfârșitul turei afli că trebuie să mai rămâi patru ore, pentru că un coleg nu s-a prezentat.", o: [
      {t: "Mă plâng apăsat că orele suplimentare cad mereu pe mine, nu pe alții.", s: "E"},
      {t: "Nu comentez și nu mă gândesc la asta; trec și orele astea.", s: "M"},
      {t: "Mă gândesc că probabil par omul care nu știe să spună nu.", s: "I"},
      {t: "Anunț acasă, mănânc ceva și întreb cum se compensează orele în plus.", s: "C"}]},
    {q: "Mașina de spălat se oprește la jumătatea programului, cu hainele ude înăuntru.", o: [
      {t: "Verific filtrul și siguranța, iar dacă nu pornește, sun la service.", s: "C"},
      {t: "Îmi reproșez că am încărcat-o prea mult și am stricat-o eu.", s: "I"},
      {t: "O las așa până mâine; nu vreau să-mi stric seara cu asta.", s: "M"},
      {t: "Mă enervez pe magazinul care mi-a vândut-o și pe garanția lor.", s: "E"}]},
    {q: "Un coleg îi spune șefului că tu ai omis o verificare la percheziție, deși sarcina era a lui.", o: [
      {t: "Încep să mă îndoiesc și mă întreb dacă nu chiar a fost greșeala mea.", s: "I"},
      {t: "Las lucrurile așa; nu vreau să stric relația cu colegul pentru atât.", s: "M"},
      {t: "Îi arăt șefului repartizarea sarcinilor și apoi discut direct cu colegul.", s: "C"},
      {t: "Îi reproșez colegului, de față cu ceilalți, că aruncă vina pe alții.", s: "E"}]},
    {q: "Ești blocat în trafic, iar un șofer îți intră brusc în față pe banda care se îngustează.", o: [
      {t: "Îl las să intre și dau radioul mai tare; nu-mi pasă.", s: "M"},
      {t: "Claxonez lung și îi fac semn că nu știe să conducă.", s: "E"},
      {t: "Mă gândesc că eu am fost prea lent și i-am lăsat loc.", s: "I"},
      {t: "Păstrez distanța, mă calmez și verific dacă există o rută mai liberă.", s: "C"}]},
    {q: "Cererea ta de concediu pentru perioada stabilită cu familia este respinsă din lipsă de personal.", o: [
      {t: "Spun în birou că aici nu contează niciodată ce are omul acasă.", s: "E"},
      {t: "Întreb ce perioade sunt posibile și caut un coleg dispus la schimb.", s: "C"},
      {t: "Îmi spun că nici nu-mi trebuia chiar atât de mult concediul.", s: "M"},
      {t: "Mă gândesc că trebuia să depun cererea mai devreme; e vina mea.", s: "I"}]},
    {q: "Comanda online sosește cu o zi întârziere și cu un produs greșit în colet.", o: [
      {t: "Fotografiez produsul și deschid imediat o cerere de retur pe site.", s: "C"},
      {t: "Mă gândesc că poate am bifat eu greșit ceva la comandă.", s: "I"},
      {t: "Las o recenzie acidă și le scriu ce cred despre serviciile lor.", s: "E"},
      {t: "Îl păstrez așa cum e; nu merită bătaia de cap cu returul.", s: "M"}]},
    {q: "La Școala de la Târgu Ocna, instructorul îți cere să reiei de la capăt un exercițiu de percheziție, deși crezi că l-ai făcut corect.", o: [
      {t: "Îl refac fără să mă gândesc prea mult; e doar un exercițiu.", s: "M"},
      {t: "Mă simt stângaci și mă tem că instructorul mă consideră slab.", s: "I"},
      {t: "Întreb ce anume a fost greșit și urmăresc acel pas la reluare.", s: "C"},
      {t: "Îi spun ironic că, după standardul lui, nimeni nu face nimic bine.", s: "E"}]},
    {q: "Telefonul se blochează și pierzi un document la care ai lucrat o oră.", o: [
      {t: "Îmi reproșez că n-am salvat din când în când, ca un om atent.", s: "I"},
      {t: "Îmi spun că oricum nu era cine știe ce și îl las baltă.", s: "M"},
      {t: "Trântesc telefonul pe pat și mă enervez pe producătorul lui.", s: "E"},
      {t: "Caut o copie salvată automat, iar apoi îl refac pe bucăți.", s: "C"}]},
    {q: "La apelul numeric, un deținut refuză să se ridice și te ironizează, iar ceilalți râd.", o: [
      {t: "Trec mai departe cu numărătoarea și mă prefac că nu s-a întâmplat nimic.", s: "M"},
      {t: "Îi repet calm dispoziția, consemnez refuzul și anunț șeful de tură.", s: "C"},
      {t: "Îi răspund pe același ton, ca să vadă ceilalți că nu mă las.", s: "E"},
      {t: "Simt că mi-am pierdut autoritatea și mă întreb ce fac greșit.", s: "I"}]},
    {q: "Vecinul de deasupra face zgomot după miezul nopții, iar a doua zi intri devreme în tură.", o: [
      {t: "Bat în tavan, iar a doua zi îi reproșez pe scară lipsa de respect.", s: "E"},
      {t: "Mă gândesc că poate sunt eu prea sensibil, ceilalți nu se plâng.", s: "I"},
      {t: "Urc să-i cer politicos să reducă zgomotul și stabilim o oră de liniște.", s: "C"},
      {t: "Îmi pun dopuri în urechi și îmi spun că nu e mare lucru.", s: "M"}]},
    {q: "Afli că un coleg mai nou a fost propus pentru o recompensă, deși tu ai lucrat mai mult la aceeași acțiune.", o: [
      {t: "Cer o discuție cu șeful ca să înțeleg criteriile și ce pot îmbunătăți.", s: "C"},
      {t: "Îmi spun că recompensele nu contează și îmi văd de treabă.", s: "M"},
      {t: "Mă gândesc că probabil munca mea nu e atât de bună pe cât credeam.", s: "I"},
      {t: "Le spun colegilor că aici avansează cine se laudă, nu cine muncește.", s: "E"}]},
    {q: "Trenul cu care pleci în concediu este anulat cu o oră înainte de plecare.", o: [
      {t: "Mă învinovățesc că n-am avut pregătită o variantă de rezervă.", s: "I"},
      {t: "Mă cert cu angajatul de la casă de parcă el ar fi anulat trenul.", s: "E"},
      {t: "Îmi spun că oricum nu țineam neapărat să plec azi.", s: "M"},
      {t: "Caut imediat alt tren, un autocar sau un loc într-o mașină.", s: "C"}]},
    {q: "O procedură la care ai lucrat o săptămână ți se întoarce a treia oară, cu observații noi.", o: [
      {t: "Mă gândesc că poate nu sunt făcut pentru munca asta de birou.", s: "I"},
      {t: "Adun toate observațiile, le iau pe rând și cer o discuție de clarificare.", s: "C"},
      {t: "Răspund înțepat, întrebând dacă observațiile se dau pe rând intenționat.", s: "E"},
      {t: "O pun deoparte câteva zile și nu mă mai gândesc la ea.", s: "M"}]},
    {q: "Bancomatul îți reține cardul, vineri seara.", o: [
      {t: "Plec acasă și las totul pe luni; nu are rost să mă agit.", s: "M"},
      {t: "Mă enervez și le spun tuturor că banca asta e o bătaie de joc.", s: "E"},
      {t: "Sun imediat la numărul afișat pe bancomat și cer blocarea cardului.", s: "C"},
      {t: "Mă gândesc că probabil am greșit eu codul sau am fost neatent.", s: "I"}]},
    {q: "Ești mutat în ultimul moment pe un post de pază exterioară, deși pregătiseși altă activitate pentru tura aceasta.", o: [
      {t: "Predau ce am pregătit unui coleg și mă informez despre consemnul postului.", s: "C"},
      {t: "Îi spun șefului de tură că la noi se schimbă mereu totul în ultima clipă.", s: "E"},
      {t: "Mă întreb dacă nu m-au mutat pentru că nu au încredere în mine.", s: "I"},
      {t: "Îmi spun că e totuna unde stau; tura trece oricum.", s: "M"}]},
    {q: "La restaurant aștepți mâncarea de 45 de minute, iar celor veniți după tine li se servește înainte.", o: [
      {t: "Mă gândesc că poate n-am fost destul de clar când am comandat.", s: "I"},
      {t: "Chem ospătarul, întreb unde e comanda și cât mai durează.", s: "C"},
      {t: "Aștept în continuare și îmi spun că nu sunt grăbit.", s: "M"},
      {t: "Îi spun ospătarului că așa ceva nu se vede nicăieri și nu las bacșiș.", s: "E"}]},
    {q: "La un control ți se reproșează că registrul de serviciu nu e completat la zi, după o tură foarte aglomerată.", o: [
      {t: "Nu comentez nimic; e doar o observație care se uită repede.", s: "M"},
      {t: "Mă rușinez și mă gândesc că sunt neglijent tocmai în lucrurile simple.", s: "I"},
      {t: "Răspund că cei care controlează n-au idee cum arată o tură reală.", s: "E"},
      {t: "Explic pe scurt situația și completez registrul imediat după control.", s: "C"}]},
    {q: "Un prieten anulează în ultima clipă, a treia oară, o ieșire pentru care ai renunțat la altceva.", o: [
      {t: "Îi scriu că mi-am pierdut răbdarea cu scuzele lui și nu mai contez pe el.", s: "E"},
      {t: "Îi răspund „nicio problemă” și nu mai deschid subiectul.", s: "M"},
      {t: "Îi spun deschis că mă deranjează și propun să planificăm altfel.", s: "C"},
      {t: "Mă întreb dacă nu cumva sunt eu o companie plictisitoare.", s: "I"}]},
    {q: "Un deținut depune o plângere împotriva ta, pe care o consideri complet nefondată.", o: [
      {t: "Redactez un raport exact al faptelor și indic martorii și înregistrările.", s: "C"},
      {t: "Le spun colegilor că deținutul ăsta caută doar pe cine să se răzbune.", s: "E"},
      {t: "Nu mă gândesc la ea; plângerile de felul ăsta se clasează oricum.", s: "M"},
      {t: "Încep să mă întreb dacă n-am greșit cu ceva în felul în care i-am vorbit.", s: "I"}]},
    {q: "Calculatorul începe o actualizare exact când trebuie să trimiți un formular cu termen azi.", o: [
      {t: "Mă enervez și spun că nimic din casa asta nu merge când ai nevoie.", s: "E"},
      {t: "Folosesc telefonul sau alt dispozitiv și trimit formularul de acolo.", s: "C"},
      {t: "Mă cert în gând că am lăsat totul pe ultima sută de metri.", s: "I"},
      {t: "Aștept să termine și îmi spun că poate se amână termenul.", s: "M"}]}
  ]
});
