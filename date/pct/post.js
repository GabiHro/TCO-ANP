/* Configurația postului: ofițer prevenirea criminalității și terorismului (PCT).
   Concursul: Anunțul ANP nr. 49190/03.12.2026 – trecerea agenților în categoria ofițerilor,
   5 posturi unice. Dosare până la 24.12.2026, ora 15:00; prima probă nu mai devreme de 18.01.2027.
   Bibliografia: Anexa nr. 2 la anunț. Folosită de app.js. */
window.POST = {
id: "pct",
key: "anp-ofiter-pct-v1",
progTip: "anp-ofiter-pct-progres",
exportNume: "progres-ofiter-pct",
termen: new Date(2026,11,24,15,0),
interviuAnexa: "Anexa nr. 4 la anunțul nr. 49190/2026 (metodologia interviului)",
eticheteStare: {bad:"Nu este în aplicație", warn:"Atenție"},
minimProba: new Date(2027,0,18), /* „nu mai devreme de”; data folosită e estimarea din date/estimare-proba.js */
ordine: ["ROFANP","L145","OMJ2794","D321","L254","CP","L78","L39","L535","L143","L182","HG781","HG585"],
grileNota: "Grilele sunt formulate după textul actualizat al actelor din bibliografia anunțului nr. 49190/2026 (legislatie.just.ro).",
examenCum: [
 "anunțul nr. 49190/2026: probe – calculator (eliminatorie), interviu, proba scrisă; modalitatea probei scrise o stabilește comisia",
 "în concursurile PCT anterioare: 6–10 subiecte, cu punctaje diferite (0,5–3 puncte), plus 1 punct din oficiu; subiecte tipice: „Precizați…”, „Enumerați…”, „Definiți…” și o speță",
 "în aplicație, două modele: <b>6 subiecte</b> ca în baremele PCT (speță 2 p, definiție 1 p, enumerare 1,5 p, trei subiecte „Alegeți variantele corecte” A–J a câte 1,5 p, unde o variantă greșită anulează una corectă) sau <b>10 subiecte × 0,90 p</b>; plus 1 punct din oficiu"
],
examenNota: "Subiectele din aplicație sunt formulate de aplicație după baremele PCT din 2021–2023 și după bibliografia din 2026; baremul se ia din textele legale din aplicație. Nu sunt subiectele comisiei.",
speteNota: "Spețele urmează baremele PCT din 2021–2023, dar sunt limitate la articolele din bibliografia anunțului nr. 49190/2026.",
surse: [
 {id:"ROFANP",nume:"OMJ 160/C/2018 – ROF al ANP",cer:"cap. X (Direcția PCT, art. 87–92)",st:"ok",obs:"Text actualizat de pe legislatie.just.ro."},
 {id:"L145",nume:"Legea 145/2019 – statutul polițiștilor de penitenciare",cer:"art. 4–6, 104–105, 119–122, 133, 139–141",st:"ok",obs:"Principii și valori, drepturi și obligații, interdicții, răspunderea și abaterile disciplinare."},
 {id:"OMJ2794",nume:"OMJ 2794/C/2004 – Codul deontologic",cer:"Anexa 1 – art. 2, 6, 11",st:"ok",obs:"Complet."},
 {id:"D321",nume:"Decizia DG ANP 321/2021 – Codul de conduită etică",cer:"art. 1–21",st:"ok",obs:"Anexa (codul) de pe legislatie.just.ro."},
 {id:"L254",nume:"Legea 254/2013",cer:"art. 30–42, 56–82, 98–104, 170–174, 185–186",st:"ok",obs:"Regimurile, drepturile, recompensele și sancțiunile, infracțiunile (art. 185 – telefoane mobile)."},
 {id:"CP",nume:"Codul penal",cer:"art. 289–308, art. 367",st:"ok",obs:"Corupția și serviciul; grupul infracțional organizat. Fără notele de jurisprudență."},
 {id:"L78",nume:"Legea 78/2000 – faptele de corupție",cer:"art. 1, 10, 11",st:"ok",obs:"Complet pentru părțile cerute."},
 {id:"L39",nume:"Legea 39/2003 – criminalitatea organizată",cer:"art. 2",st:"ok",obs:"Definițiile (grup infracțional organizat, infracțiune gravă)."},
 {id:"L535",nume:"Legea 535/2004 – prevenirea și combaterea terorismului",cer:"art. 1, 4, 6–9, 32–33",st:"ok",obs:"Definiții, SNPCT, obligația de sesizare a SRI, actele de terorism și faptele asimilate. Art. 7^1, 7^2 și 33^1 sunt afișate pentru context."},
 {id:"L143",nume:"Legea 143/2000 – drogurile",cer:"art. 1–2, 4",st:"ok",obs:"Definițiile, traficul și deținerea pentru consum propriu."},
 {id:"L182",nume:"Legea 182/2002 – protecția informațiilor clasificate",cer:"integral",st:"ok",obs:"Complet."},
 {id:"HG781",nume:"HG 781/2002 – informațiile secrete de serviciu",cer:"integral",st:"ok",obs:"Complet."},
 {id:"HG585",nume:"HG 585/2002 – standardele naționale de protecție a informațiilor clasificate",cer:"cap. I – art. 3; cap. II și cap. III integral",st:"ok",obs:"Definițiile, clasificarea, accesul, regulile de redactare, evidență și transport (art. 3 și art. 4–82)."},
 {id:"OMJ2724",nume:"OMJ 2724/C/2018 – ROF al penitenciarelor",cer:"art. 37–40",st:"bad",obs:"Act nepublicat pe legislatie.just.ro. Cere-l la biroul de resurse umane sau la biroul PCT al unității; atribuțiile PCT sunt reluate și în ROF ANP, cap. X."}
],
dosar: [
 "a) Cererea de înscriere (o singură opțiune), cu acordul pentru înregistrarea audio/video a interviului – model: anexa 1b la OMJ 3065/2020",
 "b) Copia actului de identitate (pentru cartea electronică: și certificatul de domiciliu)",
 "c) Copia documentelor de schimbare a numelui, unde e cazul",
 "d) Curriculum vitae – model european",
 "e) Copia diplomei de licență și a foii matricole (sau adeverința valabilă), într-una dintre ramurile cerute",
 "f) Adeverința cu funcțiile ocupate și îndeplinirea condițiilor de la art. 96 alin. (2) lit. b)–d) din Legea 145/2019",
 "g) Acordul pentru prelucrarea datelor personale (inclus în cerere)",
 "h) Alte documente care atestă condițiile de participare, după caz",
 "Opisul completat olograf; dosarul se depune complet, cu documentele în ordinea de mai sus, cu originalele pentru certificare"
],
intv: [
 "De ce vrei să lucrezi în structura de prevenire a criminalității și terorismului?",
 "Ce ai face dacă afli că un coleg apropiat primește bani de la familia unui deținut?",
 "Cum gestionezi o informație primită de la un deținut, care poate fi falsă sau o încercare de manipulare?",
 "Care sunt semnele de radicalizare pe care le-ai urmări la un deținut?",
 "Cum păstrezi confidențialitatea activității față de colegii care te întreabă ce lucrezi?",
 "Povestește o situație în care ai respectat o regulă deși îți crea un dezavantaj.",
 "Cum colaborezi cu celelalte compartimente (siguranță, regim, educație) fără să compromiți informațiile?",
 "Ce faci dacă ți se cere să participi la o verificare care privește o rudă?",
 "Cum ai analiza o creștere a numărului de telefoane mobile găsite în penitenciar?",
 "Cum îți organizezi o informare scrisă către conducere, ca să fie promptă și completă?",
 "Ce înseamnă pentru tine loialitatea față de instituție, în raport cu loialitatea față de colegi?",
 "Cum reacționezi dacă un superior îți cere să nu raportezi un incident?"
],
interviu: {
 nota: "Profilul psihoprofesional al postului PCT nu este public. Cerințele de mai jos sunt o estimare pornind de la prezentarea postului (Anexa 3 la anunțul nr. 49190/2026) și de la metodologia interviului (Anexa 4 la același anunț). Ideile de răspuns sunt repere, nu texte de învățat.",
 etape: [
  "Comisia studiază dosarul înainte să intri. Fii pregătit să explici orice element din el.",
  "Președintele prezintă membrii comisiei și modul de desfășurare.",
  "Ți se cere o autoprezentare.",
  "Primești toate întrebările și spețele din ghidul extras, cerință după cerință; pot urma întrebări suplimentare.",
  "La final poți adresa tu întrebări comisiei.",
  "Citești răspunsurile consemnate de secretar și semnezi; obiecțiile le formulezi în scris.",
  "Decizia ADMIS/RESPINS se ia prin raportare la profilul postului. Proba nu se poate contesta."
 ],
 sfaturi: [
  "Postul cere discreție: nu da exemple care dezvăluie informații clasificate sau date despre persoane reale.",
  "La spețe, pornește de la regulă (lege, ROF ANP, cod deontologic), spune ce faci concret și pe cine informezi: prompt și complet, pe filiera DPCT și directorul unității.",
  "Arată că deosebești informația verificată de zvon și că nu acționezi în afara competenței.",
  "Răspunde structurat: situația, ce ai făcut, rezultatul, ce ai învățat.",
  "Nu ai voie cu telefonul în sală. Ia actul de identitate."
 ],
 autoprezentare: [
  "Cine ești: numele, gradul, unitatea și de câți ani lucrezi în sistem.",
  "Pregătirea: studiile (drept, științe juridice, ordine publică, sociologie, psihologie, comunicare etc.).",
  "Experiența: 2–3 situații din munca de agent care arată atenție la detalii, discreție și respectarea procedurilor.",
  "Motivația: de ce prevenirea criminalității și terorismului.",
  "Încheiere: ce ai aduce structurii PCT, într-o frază. Durată: 1–2 minute."
 ],
 cerinte: [
  {n:"Integritate și loialitate",def:"Respecți legea și regulile instituției chiar și sub presiune; nu tolerezi corupția.",
   q:["Un coleg îți propune să „închizi ochii” la un pachet al unui deținut. Ce faci?","Ce ai face dacă ai afla că un șef primește foloase de la un furnizor?","Ce înseamnă pentru tine să fii incoruptibil?"],
   idei:["Refuzi și informezi în scris pe filiera ierarhică și structura PCT (art. 119 lit. f) L145).","Sesizezi; nu investighezi pe cont propriu dincolo de competență.","Exemple concrete de reguli respectate, nu declarații generale."]},
  {n:"Discreție și păstrarea confidențialității",def:"Protejezi informațiile clasificate și datele de serviciu, în și în afara serviciului.",
   q:["Cum răspunzi unui coleg care te întreabă despre o verificare în curs?","Ce faci dacă descoperi un document clasificat lăsat pe un birou?","Cum folosești rețelele sociale, ca ofițer PCT?"],
   idei:["Principiul „nevoii de a cunoaște”; răspuns politicos, fără detalii.","Îl asiguri și anunți funcționarul de securitate.","Fără date despre locul de muncă, colegi, deținuți."]},
  {n:"Capacitate de analiză și sinteză",def:"Extragi din date disparate ce e relevant, identifici tendințe și riscuri.",
   q:["Cum ai analiza o serie de incidente aparent fără legătură dintr-o secție?","Ce informații ai pune într-o informare către director despre un risc de evadare?","Cum deosebești un fapt de o interpretare?"],
   idei:["Cronologie, actori, legături, frecvență; ipoteze verificabile.","Ce, cine, când, unde, cum s-a aflat, gradul de credibilitate, măsuri propuse.","Faptele se verifică; interpretările se marchează ca atare."]},
  {n:"Spirit de observație",def:"Remarci schimbări de comportament și detalii care pot semnala un risc.",
   q:["Ce schimbări de comportament ale unui deținut te-ar îngrijora?","Ce indicii pot arăta că un agent are o relație nepermisă cu un deținut?"],
   idei:["Izolare bruscă, schimbarea anturajului, bunuri nejustificate, discurs extremist, tensiuni în cameră.","Contacte frecvente nejustificate, favoruri, comunicare evitată în prezența colegilor."]},
  {n:"Stabilitate emoțională și rezistență la presiune",def:"Îți păstrezi calmul și judecata când ești presat, amenințat sau manipulat.",
   q:["Un deținut încearcă să te șantajeze cu informații despre familia ta. Ce faci?","Cum reacționezi când colegii te evită pentru că lucrezi la PCT?"],
   idei:["Nu negociezi; raportezi imediat, documentezi.","Profesionalism, respect, fără justificări; rolul structurii e preventiv."]},
  {n:"Capacitate de comunicare și cooperare",def:"Transmiți clar informații și colaborezi cu alte compartimente și instituții.",
   q:["Cum cooperezi cu organele de urmărire penală într-un caz din penitenciar?","Cum ai prezenta personalului o temă de prevenire a corupției?"],
   idei:["În limitele competenței, prin canalele oficiale, la solicitare sau din proprie inițiativă (art. 88 alin. (2) ROF).","Exemple concrete, consecințe legale, avertizarea de integritate (art. 19 Codul de etică)."]},
  {n:"Capacitatea de a lua decizii și de a-ți asuma responsabilitatea",def:"Decizi la timp, în limitele competenței, și îți asumi consecințele.",
   q:["Primești o informație urgentă despre o posibilă agresiune, dar șeful nu răspunde la telefon. Ce faci?","Când consideri că o informație e suficient de credibilă ca s-o raportezi?"],
   idei:["Informezi directorul unității / ofițerul de serviciu; urmezi procedura de urgență.","Orice indiciu privind siguranța se raportează prompt, cu precizarea gradului de verificare."]},
  {n:"Motivație",def:"Ai motive clare pentru post și înțelegi specificul lui.",
   q:["De ce PCT și nu alt post de ofițer?","Ce ai citit recent despre radicalizare sau corupție?"],
   idei:["Interes pentru prevenire, analiză, integritate; nu doar gradul.","Bibliografia (L535, L78, Codul de etică) și rapoarte publice ale instituțiilor."]}
 ]
}
};
