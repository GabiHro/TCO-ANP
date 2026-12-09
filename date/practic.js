/* Exerciții pentru proba practică la calculator (nivelul 1, Anexa 4, Anexa nr. 2)
   și pregătire pentru interviu (Anexa 4, Anexa nr. 1).
   Subiectele sunt scrise după tematica oficială; comisia își face propriile subiecte în ziua probei.
   Fiecare subiect: d = domeniul (a–e), t = titlul, p = pașii (max. 5, câte 2 puncte), cum = indicii. */
window.PRACTIC = {
calc: [
/* ---------- a. Utilizarea computerului și organizarea fișierelor ---------- */
{d:"a",t:"Structura de directoare pentru probă",p:[
 "Creați pe Desktop directorul „Concurs_NumePrenume”.",
 "În el creați subdirectoarele „Word”, „Excel” și „Prezentari”.",
 "Redenumiți „Prezentari” în „PowerPoint”.",
 "Creați pe Desktop o scurtătură (shortcut) către directorul „Concurs_NumePrenume”.",
 "Afișați conținutul directorului sortat după data modificării, în vizualizarea „Detalii”."],
 cum:"Clic dreapta › Nou › Folder (New › Folder); F2 = redenumire; clic dreapta pe folder › Afișare mai multe opțiuni › Trimitere către › Desktop (creare comandă rapidă) (Send to › Desktop (create shortcut)); Vizualizare › Detalii (View › Details), apoi clic pe coloana „Dată modificare”."},
{d:"a",t:"Captură de ecran și proprietățile unui fișier",p:[
 "Deschideți fereastra „Acest PC” (This PC) și maximizați-o.",
 "Capturați ecranul cu tasta Print Screen.",
 "Lipiți captura în Paint și salvați-o ca „captura.png” în directorul „Concurs_NumePrenume”.",
 "Afișați proprietățile fișierului „captura.png”.",
 "Scrieți într-un document Word dimensiunea fișierului (în KB) și tipul lui."],
 cum:"PrtScn copiază tot ecranul, Alt+PrtScn doar fereastra activă; în Paint Ctrl+V, apoi Fișier › Salvare ca › PNG; clic dreapta › Proprietăți (Properties). 1 MB = 1024 KB."},
{d:"a",t:"Ștergere, recuperare, arhivare",p:[
 "Copiați în directorul „Word” două fișiere create anterior.",
 "Ștergeți unul dintre ele și recuperați-l din Coșul de reciclare (Recycle Bin).",
 "Arhivați directorul „Word” într-un fișier „Word.zip”.",
 "Dezarhivați „Word.zip” într-un director nou, „Dezarhivat”.",
 "Căutați în directorul „Concurs_NumePrenume” toate fișierele cu extensia .docx."],
 cum:"Ctrl+C / Ctrl+V; Delete trimite în Recycle Bin, de acolo clic dreapta › Restaurare (Restore); clic dreapta › Comprimare în fișier ZIP (Compress to ZIP file); clic dreapta pe arhivă › Extragere totală (Extract All); în caseta de căutare din dreapta sus: *.docx."},
{d:"a",t:"Setările spațiului de lucru",p:[
 "Modificați imaginea de fundal a Desktopului.",
 "Setați protectorul de ecran (screen saver) să pornească după 5 minute.",
 "Adăugați tastatura „Română (standard)” și comutați între limbile de tastatură.",
 "Afișați informațiile de bază despre calculator (procesor, memorie RAM, sistem de operare).",
 "Reglați volumul la jumătate și afișați data și ora."],
 cum:"Clic dreapta pe Desktop › Personalizare (Personalize); screen saver: Personalizare › Ecran de blocare › Economizor de ecran; Setări › Oră și limbă › Limbă (Time & Language); Windows+Pause sau Setări › Sistem › Despre (About); Windows+Space comută tastatura."},
{d:"a",t:"Copie de siguranță și tipărire",p:[
 "Copiați directorul „Concurs_NumePrenume” pe un suport extern (stick USB).",
 "Schimbați discul de lucru curent pe stick și deschideți copia.",
 "Identificați tipul a cinci fișiere după extensie: .docx, .xlsx, .pptx, .jpg, .zip.",
 "Scrieți tipurile identificate într-un document Word.",
 "Tipăriți documentul la imprimanta indicată (sau „Microsoft Print to PDF”)."],
 cum:"Clic dreapta › Trimitere către › unitatea USB; extensiile se văd din Vizualizare › Afișare › Extensii nume fișier (File name extensions); Ctrl+P = Imprimare."},

/* ---------- b. Informație și comunicare ---------- */
{d:"b",t:"Navigare pe internet",p:[
 "Deschideți un browser și accesați adresa www.anp.gov.ro.",
 "Navigați, prin hyperlinkuri, la pagina cu anunțurile de concurs.",
 "Adăugați pagina la Favorite.",
 "Copiați adresa URL a paginii într-un document Word.",
 "Scrieți în document, pe scurt, ce înseamnă URL, hyperlink și ISP."],
 cum:"Ctrl+D = adăugare la favorite; clic în bara de adrese, Ctrl+C. URL = adresa unei resurse pe internet; hyperlink = legătură care te duce la altă resursă; ISP = furnizorul de servicii internet."},
{d:"b",t:"Căutare și descărcare",p:[
 "Folosind un motor de căutare, căutați expresia „Legea 254/2013 forma consolidată”.",
 "Deschideți rezultatul de pe legislatie.just.ro.",
 "Salvați (descărcați) pagina sau documentul în directorul „Concurs_NumePrenume”.",
 "Căutați o informație folosind o frază exactă, între ghilimele.",
 "Scrieți în Word diferența dintre Internet și World Wide Web."],
 cum:"Ctrl+S în browser = salvare pagină; „…” caută fraza exactă. Internetul este rețeaua de calculatoare; WWW este serviciul de pagini web care funcționează pe internet."},
{d:"b",t:"Mesaj nou în Outlook, cu atașament",p:[
 "Deschideți Microsoft Outlook și creați un mesaj nou.",
 "Completați destinatarul indicat de comisie și subiectul „Proba practică – NumePrenume”.",
 "Scrieți un mesaj de 3 rânduri, cu formulă de adresare și de încheiere.",
 "Atașați documentul Word creat anterior.",
 "Trimiteți mesajul și verificați-l în dosarul „Elemente trimise” (Sent Items)."],
 cum:"Ctrl+N = mesaj nou; Atașare fișier (Attach File); structura adresei: utilizator@domeniu.ro."},
{d:"b",t:"Răspuns și redirecționare",p:[
 "Deschideți un mesaj primit și citiți-l.",
 "Răspundeți expeditorului (Reply), cu un text scurt.",
 "Redirecționați (Forward) un alt mesaj către adresa indicată, adăugând o persoană la CC.",
 "Scrieți în Word trei avantaje ale poștei electronice.",
 "Scrieți în Word trei reguli de etichetă în rețea (netichetă)."],
 cum:"Ctrl+R = răspuns, Ctrl+F = redirecționare. Netichetă: subiect clar, ton politicos, fără majuscule continue, atașamente mici, răspuns în timp util."},
{d:"b",t:"Structura unei adrese de e-mail",p:[
 "Scrieți în Word o adresă de e-mail și marcați cu culori diferite numele utilizatorului, simbolul @ și domeniul.",
 "Explicați rolul fiecărei părți.",
 "Descărcați de pe internet o imagine și salvați-o în directorul de lucru.",
 "Trimiteți imaginea ca atașament, prin Outlook, la adresa indicată.",
 "Verificați, în mesajul trimis, că atașamentul există."],
 cum:"Clic dreapta pe imagine › Salvare imagine ca (Save image as)."},

/* ---------- c. Editoare de texte (Word) ---------- */
{d:"c",t:"Document nou cu pagina inițializată",p:[
 "Creați un document nou și setați: A4, orientare portret, margini de 2 cm.",
 "Scrieți titlul „Programul educativ «Educație pentru sănătate»”, Arial 14, aldin (bold), centrat.",
 "Scrieți un paragraf de cel puțin 4 rânduri, Times New Roman 12, aliniat stânga-dreapta.",
 "Folosiți diacriticele limbii române în tot textul.",
 "Salvați documentul ca „Program_educativ.docx” în directorul „Word”."],
 cum:"Aspect › Margini / Orientare / Dimensiune (Layout › Margins / Orientation / Size); Ctrl+E = centrat, Ctrl+J = stânga-dreapta; F12 = Salvare ca (Save As)."},
{d:"c",t:"Liste, culori și stiluri",p:[
 "Introduceți o listă numerotată cu 5 etape ale unui program educativ.",
 "Introduceți o listă cu marcatori cu 4 materiale necesare.",
 "Colorați titlul în albastru și aplicați un fundal galben unui cuvânt.",
 "Scrieți un cuvânt cursiv (italic) și unul subliniat.",
 "Anulați ultima operație și refaceți-o."],
 cum:"Pornire › Numerotare / Marcatori (Home › Numbering / Bullets); Culoare font, Culoare evidențiere text; Ctrl+I, Ctrl+U; Ctrl+Z = Anulare, Ctrl+Y = Refacere."},
{d:"c",t:"Tabel într-un document",p:[
 "Inserați un tabel cu 4 coloane și 6 rânduri.",
 "Completați capul de tabel: Nr. crt., Nume și prenume, Activitate, Data începerii.",
 "Completați 5 rânduri cu date fictive.",
 "Formatați capul de tabel: aldin, centrat, fundal gri.",
 "Aplicați borduri tuturor celulelor și potriviți lățimea coloanelor după conținut."],
 cum:"Inserare › Tabel (Insert › Table); Proiectare tabel › Umbrire / Borduri (Table Design › Shading / Borders); Aspect › Potrivire automată (Layout › AutoFit)."},
{d:"c",t:"Imagine, antet și subsol",p:[
 "Inserați o imagine în document.",
 "Redimensionați imaginea la 5 cm lățime, păstrând proporțiile.",
 "Setați încadrarea în text „Pătrat” și aliniați imaginea la dreapta.",
 "Introduceți în antet textul „SNPP Târgu Ocna”, aliniat la stânga.",
 "Introduceți în subsol numerotarea automată a paginilor, centrată."],
 cum:"Inserare › Imagini (Insert › Pictures); Format imagine › Dimensiune; Încadrare text › Pătrat (Wrap Text › Square); Inserare › Antet / Subsol / Număr pagină (Header / Footer / Page Number)."},
{d:"c",t:"Căutare, înlocuire, mutare, simboluri",p:[
 "Înlocuiți în tot documentul cuvântul „deținut” cu „persoană privată de libertate”.",
 "Copiați al doilea paragraf la sfârșitul documentului.",
 "Mutați titlul la începutul paginii a doua, apoi readuceți-l.",
 "Inserați simbolurile §, © și →.",
 "Selectați un cuvânt, un rând, un paragraf, apoi tot documentul."],
 cum:"Ctrl+H = Înlocuire (Replace); Ctrl+X decupare, Ctrl+V lipire; Inserare › Simbol (Insert › Symbol); dublu clic = cuvânt, triplu clic = paragraf, Ctrl+A = tot."},
{d:"c",t:"Examinare și tipărire",p:[
 "Deschideți documentul „Program_educativ.docx”.",
 "Examinați documentul înaintea imprimării.",
 "Tipăriți doar pagina 1, în 2 exemplare.",
 "Alegeți imprimanta indicată de comisie.",
 "Închideți documentul și aplicația Word."],
 cum:"Ctrl+P deschide examinarea și fereastra Imprimare; „Pagini: 1”, „Exemplare: 2”."},

/* ---------- d. Editoare de calcul tabelar (Excel) ---------- */
{d:"d",t:"Registru de evidență a notelor",p:[
 "Creați un registru nou și salvați-l ca „Evidenta_cursanti.xlsx” în directorul „Excel”.",
 "Introduceți capul de tabel: Nume, Disciplina, Nota 1, Nota 2, Media.",
 "Completați 6 rânduri cu date fictive.",
 "Calculați media cu formula =(C2+D2)/2 și copiați-o pe toate rândurile.",
 "Afișați mediile cu două zecimale."],
 cum:"Formula începe cu =; trageți de colțul din dreapta jos al celulei pentru copiere; Pornire › Mărire zecimale (Increase Decimal)."},
{d:"d",t:"Formatarea tabelului",p:[
 "Aplicați borduri tuturor celulelor tabelului.",
 "Formatați capul de tabel: aldin, fundal colorat, text centrat.",
 "Orientați textul din capul de tabel la 45°.",
 "Modificați lățimea coloanelor și înălțimea primului rând.",
 "Inserați un rând nou între rândurile 3 și 4 și o coloană „Observații” la final."],
 cum:"Pornire › Borduri › Toate bordurile (All Borders); Orientare (Orientation) › Rotire în sens invers acelor de ceasornic; clic dreapta pe antetul rândului › Inserare."},
{d:"d",t:"Formule aritmetice și logice",p:[
 "Creați coloanele: Ore planificate, Ore realizate, Diferența, Procent, Rezultat.",
 "Calculați diferența prin scădere.",
 "Calculați procentul de realizare: =C2/B2*100.",
 "Calculați cu o formulă logică: =IF(D2>=90;\"realizat\";\"nerealizat\") (în română DACĂ).",
 "Calculați totalul orelor realizate prin adunare."],
 cum:"Separatorul argumentelor depinde de setările regionale (; sau ,). Operatori: + − * /; comparații: >= <= <>."},
{d:"d",t:"Lucrul cu foile de calcul",p:[
 "Copiați tabelul din documentul Word în Foaia 1.",
 "Copiați conținutul în Foaia 2 și redenumiți-o „Activitati”.",
 "Mutați o celulă în altă poziție.",
 "Ștergeți o coloană și un grup de celule neadiacente.",
 "Salvați registrul."],
 cum:"Dublu clic pe numele foii = redenumire; selecție neadiacentă cu Ctrl apăsat; Ctrl+X și Ctrl+V pentru mutare."},
{d:"d",t:"Inițializarea paginii și tipărirea",p:[
 "Setați orientarea peisaj (landscape) și margini înguste.",
 "Selectați un grup de celule adiacente.",
 "Tipăriți doar selecția.",
 "Tipăriți foaia activă.",
 "Tipăriți întregul registru de calcul."],
 cum:"Aspect pagină › Orientare (Page Layout › Orientation); Ctrl+P › Setări: Imprimare selecție / foi active / registru întreg (Print Selection / Active Sheets / Entire Workbook)."},
{d:"d",t:"Calcul de cost",p:[
 "Creați tabelul: Material, Bucăți, Preț unitar, Valoare.",
 "Introduceți 5 materiale didactice cu prețuri.",
 "Calculați valoarea prin înmulțire: =B2*C2.",
 "Calculați valoarea totală și prețul mediu (prin împărțire la numărul de materiale).",
 "Formatați prețurile ca valori monetare în lei, cu font Calibri 12 roșu."],
 cum:"Pornire › Format număr › Monedă (Currency); butoanele Font, Dimensiune și Culoare font."},

/* ---------- e. Prezentări (PowerPoint) ---------- */
{d:"e",t:"Prezentare nouă",p:[
 "Creați o prezentare cu 4 diapozitive, cu titlul „Reintegrare socială”.",
 "Primul diapozitiv: titlu și subtitlu (nume și prenume).",
 "Diapozitivele 2–4: titlu și text cu marcatori.",
 "Folosiți diacriticele limbii române.",
 "Salvați ca „Prezentare.pptx” în directorul „PowerPoint”."],
 cum:"Ctrl+M = diapozitiv nou; Pornire › Aspect (Home › Layout)."},
{d:"e",t:"Imagini și contur",p:[
 "Inserați o imagine pe diapozitivul 2.",
 "Redimensionați imaginea și mutați-o în colțul din dreapta jos.",
 "Adăugați imaginii un contur albastru de 3 pt.",
 "Mutați imaginea pe diapozitivul 3.",
 "Ștergeți o casetă text goală."],
 cum:"Format imagine › Bordură imagine › Grosime (Picture Border › Weight); Ctrl+X pe diapozitivul 2 și Ctrl+V pe diapozitivul 3."},
{d:"e",t:"Copiere din Word și reorganizare",p:[
 "Copiați un paragraf din documentul Word în diapozitivul 3.",
 "Schimbați aspectul diapozitivului 4 (de exemplu „Comparație”).",
 "Duplicați diapozitivul 2.",
 "Mutați ultimul diapozitiv pe poziția a doua.",
 "Ștergeți diapozitivul duplicat."],
 cum:"Reordonare prin glisare în panoul din stânga sau în Vizualizare › Sortare diapozitive (Slide Sorter)."},
{d:"e",t:"Formatare și tranziții",p:[
 "Formatați titlurile: alt font, culoare, centrare.",
 "Redimensionați și mutați o casetă text.",
 "Aplicați o tranziție tuturor diapozitivelor.",
 "Porniți prezentarea pe ecran de la primul diapozitiv.",
 "Salvați modificările."],
 cum:"Tranziții › Aplicare la toate (Transitions › Apply To All); F5 = prezentare de la început."},
{d:"e",t:"Tipărirea diapozitivelor",p:[
 "Tipăriți toate diapozitivele, câte unul pe pagină.",
 "Tipăriți documente pentru auditoriu (handouts), 3 diapozitive pe pagină.",
 "Tipăriți doar diapozitivul 2.",
 "Tipăriți pagini de note (Notes Pages).",
 "Închideți prezentarea și aplicația."],
 cum:"Ctrl+P › „Diapozitive pagină completă” › alegeți formatul; în „Diapozitive” scrieți 2."}
],
interviu: {
 nota: "Profilul psihoprofesional al postului nu este public. Cerințele de mai jos sunt o estimare făcută pornind de la fișa postului (Anexa 3) și de la exemplele din Anexa 4 (capacitatea de a comunica, capacitatea de a lucra în echipă). Ideile de răspuns sunt repere, nu texte de învățat pe de rost: comisia urmărește exemple concrete din experiența ta.",
 etape: [
  "Comisia studiază dosarul tău înainte să intri (CV, studii, evaluări). Fii pregătit să explici orice element din el.",
  "Președintele prezintă membrii comisiei și modul de desfășurare.",
  "Ți se cere o autoprezentare: informațiile pe care le consideri relevante despre tine.",
  "Primești toate întrebările și spețele din ghid, cerință după cerință; pot urma întrebări suplimentare.",
  "La final poți adresa tu întrebări comisiei.",
  "Citești răspunsurile consemnate de secretar și semnezi; dacă ceva e consemnat greșit, formulezi obiecții în scris.",
  "Decizia ADMIS/RESPINS se ia după discuția comisiei, prin raportare la profilul postului, nu la ceilalți candidați. Proba nu se poate contesta."
 ],
 sfaturi: [
  "Comisia își notează impresia generală: ritmul vorbirii, ținuta, dacă îți argumentezi afirmațiile, cât de emoționat ești. Vorbește rar și clar.",
  "Întrebările sunt deschise. Răspunde structurat: situația, ce ai făcut tu, rezultatul, ce ai învățat.",
  "Leagă răspunsurile de post: predare, evaluare, dirigenție, activități extrașcolare, comisia metodică, formare continuă.",
  "La spețe, pornește de la regulă (lege, regulament, cod deontologic), apoi spune concret ce ai face și pe cine ai informa.",
  "Nu ai voie cu telefonul sau alte mijloace de înregistrare în sală. Ia actul de identitate: fără el ești declarat absent."
 ],
 autoprezentare: [
  "Cine ești: numele, gradul, unitatea și de câți ani lucrezi în sistem.",
  "Pregătirea: studiile relevante pentru post (pedagogie, modul psihopedagogic, specializarea).",
  "Experiența: 2–3 activități din munca de agent care te pregătesc pentru predare (instruiri, lucrul cu deținuții, proceduri).",
  "Motivația: de ce postul de ofițer profesor la SNPP Târgu Ocna.",
  "Încheiere: ce ai aduce catedrei, într-o frază. Durată: 1–2 minute."
 ],
 cerinte: [
  {n:"Capacitatea de a comunica",def:"Transmiți clar informații, adaptat celui care ascultă, asculți activ și verifici că ai fost înțeles.",
   q:["Cum i-ai explica unui elev agent fără experiență diferența dintre regimul semideschis și cel deschis?","Povestește o situație în care un mesaj al tău a fost înțeles greșit. Ce ai făcut?","Un cursant te întrerupe des și contestă ce predai. Cum comunici cu el?"],
   idei:["Pornești de la ce știe deja cursantul, folosești exemple din practică.","Verifici înțelegerea cu întrebări, nu cu „Ați înțeles?”.","Asculți obiecția, o reformulezi, răspunzi cu argumente din lege; discuția lungă o muți după oră.","Ton calm, fără ironii; comunicarea nonverbală congruentă cu mesajul."]},
  {n:"Capacitatea de a lucra în echipă",def:"Colaborezi cu colegii pentru un obiectiv comun, îți asumi partea de sarcină și sprijini grupul.",
   q:["Dă un exemplu de sarcină pe care ai rezolvat-o împreună cu alte compartimente.","Ce faci dacă un coleg din comisia metodică nu își face partea de sarcină?","Cum ai organiza o activitate extrașcolară împreună cu alți profesori?"],
   idei:["Exemplu real: o activitate cu sectorul educație, siguranță, medical.","Discuți întâi direct cu colegul, oferi sprijin; abia apoi informezi șeful de catedră.","Împarți rolurile după competențe, stabiliți termene, faceți o analiză la final."]},
  {n:"Stabilitate emoțională și rezistență la stres",def:"Îți păstrezi calmul și eficiența în situații tensionate sau sub presiunea timpului.",
   q:["Povestește o situație tensionată din activitatea de agent și cum ai gestionat-o.","Ai trei sarcini cu același termen și apare și o inspecție. Ce faci?","Cum reacționezi când o evaluare a activității tale este nefavorabilă?"],
   idei:["Situație, acțiunea ta, rezultat: arată că ai respectat procedura și ai rămas calm.","Prioritizezi după urgență și importanță, comunici din timp cu șeful.","Critica o tratezi ca feedback: ce ai schimbat concret după ea."]},
  {n:"Capacitatea de organizare și planificare",def:"Îți planifici activitatea, stabilești priorități și respecți termenele.",
   q:["Cum îți pregătești un modul de curs de la zero?","Cum ai organiza activitatea de diriginte pe un semestru?","Ce instrumente folosești ca să nu ratezi un termen?"],
   idei:["Planificare: programa, obiective, conținuturi, metode, evaluare, materiale.","Diriginte: portofoliul clasei, fișe de cunoaștere, ore de dirigenție, frecvența și purtarea.","Agendă, liste de sarcini, termene intermediare."]},
  {n:"Abilități didactice",def:"Știi să transmiți cunoștințe și să formezi deprinderi, să alegi metodele potrivite și să evaluezi corect.",
   q:["Cum ai preda unor elevi agenți procedura de primire a persoanelor private de libertate?","Ce metode interactive ai folosi la o lecție despre drepturile deținuților?","Cum te asiguri că evaluarea e obiectivă?"],
   idei:["Lecție: obiective operaționale, explicație, demonstrație, studiu de caz, simulare.","Metode: brainstorming, studiul de caz, jocul de rol, dezbaterea.","Evaluare cu barem și criterii anunțate dinainte; eviți efectul halo și eroarea de anticipație."]},
  {n:"Adaptabilitate și flexibilitate",def:"Te adaptezi la schimbări de sarcini, reguli sau context și găsești soluții noi.",
   q:["Cum ai reacționat la o schimbare de procedură care ți-a modificat activitatea?","Lecția nu merge cum ai planificat: cursanții nu au cunoștințele de bază. Ce faci?","Cum ai trece de la predarea în sală la predarea online?"],
   idei:["Arăți că ai înțeles motivul schimbării și ai învățat-o repede.","Reiei noțiunile de bază, adaptezi planul, recuperezi ulterior.","Platformă, materiale adaptate, activități scurte, verificarea participării."]},
  {n:"Integritate și respectarea normelor deontologice",def:"Respecți legea, regulamentele și codul deontologic, inclusiv când nu te vede nimeni.",
   q:["Un cursant îți oferă un cadou înaintea examenului. Ce faci?","Afli că un coleg divulgă date despre deținuți. Cum procedezi?","Ce înseamnă pentru tine imparțialitatea la evaluare?"],
   idei:["Refuzi politicos și explici regula (Codul deontologic, Legea 145/2019).","Informezi ierarhic, conform procedurii; nu acoperi abaterea.","Aceleași criterii pentru toți, fără favoritisme sau prejudecăți."]},
  {n:"Capacitatea de a lua decizii",def:"Analizezi informațiile disponibile și iei decizii la timp, asumându-ți consecințele.",
   q:["Povestește o decizie importantă pe care ai luat-o fără să ai toate informațiile.","Doi cursanți se ceartă în timpul orei. Ce decizie iei pe loc?","Când consideri că trebuie să ceri avizul șefului înainte să decizi?"],
   idei:["Ai analizat variantele, ai ales, ai urmărit rezultatul.","Oprești conflictul, îi separi, discuți cu ei după oră și consemnezi dacă e cazul.","Când decizia depășește competența ta sau are consecințe disciplinare."]},
  {n:"Motivație și dezvoltare profesională",def:"Ai motive clare pentru post și îți dezvolți constant competențele.",
   q:["De ce vrei să treci din corpul agenților în corpul ofițerilor, pe un post didactic?","Ce ai citit sau ce curs ai urmat recent pentru dezvoltarea ta profesională?","Unde te vezi peste cinci ani?"],
   idei:["Motive legate de post, nu doar de grad sau salariu: formarea viitorilor colegi.","Exemple concrete: cursuri, modulul psihopedagogic, lecturi din bibliografie.","Profesor cu experiență, implicat în comisia metodică și în formarea continuă."]}
 ]
}
};
