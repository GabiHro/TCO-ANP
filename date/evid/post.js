/* Configurația postului: ofițer profesor – catedra teorie și practică penitenciară, evidență
   (anunț ANP nr. 49192/03.12.2026, SNPP „Constantin Brâncoveanu” Târgu Ocna; bibliografia din Anexa 2).
   Progresul se păstrează separat de celelalte posturi. Folosită de app.js. */
window.POST = {
id: "evid",
key: "anp-ofiter-evidenta-v1",
progTip: "anp-ofiter-evidenta-progres",
exportNume: "progres-ofiter-evidenta",
termen: new Date(2026,11,24,15,0),
minimProba: new Date(2027,0,18), /* „nu mai devreme de”; data folosită e estimarea din date/estimare-proba.js */
ordine: ["L254","HG157","OMJ2188","CP","CPP","D500165","L145","OMJ2794","L198"],
rezNume: {PAN:"Rezumat Pânișoară",CUC:"Rezumat Cucoș"},
rezScurt: {PAN:"Pânișoară",CUC:"Cucoș"},
rezLipsa: ["CUC"],
eticheteStare: {bad:"Nu este în aplicație", warn:"Incomplet"},
grileNota: "Grilele pe CP, CPP și OMJ 2188/C/2022 sunt scrise după textele actualizate de pe legislatie.just.ro. Întrebările „Cucoș” sunt de cultură psihopedagogică generală (cartea nu este în aplicație).",
examenCum: ["<b>model 2025</b>: 3 subiecte – Ghidul profesorului (Pânișoară) 2 p, Psihopedagogie (Cucoș) 1 p, speță de evidență cu cerințe a)–f) 6 p, plus 1 punct din oficiu","<b>model 2021–2022</b>: 10 subiecte × 0,90 puncte + 1 punct din oficiu = 10 (Legea 254/2013, Codul penal, Codul de procedură penală, OMJ 2188/C/2022, HG 157/2016, Legea 198/2023, Legea 145/2019, Codul deontologic, Pânișoară, Cucoș)","fiecare subiect are un barem cu elemente punctate separat; la „Precizați 6…” se punctează oricare 6 elemente corecte","spețele de evidență urmăresc activitatea structurii evidență deținuți: primirea, calculul pedepsei și al fracțiunilor, liberarea condiționată, punerea în libertate, întreruperea, evadarea, decesul"],
examenNota: "Subiectele sunt formulate de aplicație după modelele de mai sus. Baremul se ia din textele legale din aplicație. Nu sunt subiectele comisiei. Anunțul spune doar că modalitatea probei scrise o stabilește comisia, deci poate fi cu răspuns redactat (ca în modele) sau test-grilă. De aceea exersează și la Grile.",
speteNota: "Spețele de evidență sunt construite pe Codul penal, Codul de procedură penală, Legea 254/2013 și OMJ 2188/C/2022. Celelalte (regim, disciplină, polițistul de penitenciare) sunt cele comune cu postul de reintegrare socială.",
surse: [
 {id:"CP",nume:"Codul penal",cer:"art. 3–14; 53–60; 65–74; 99–106; 113–116; 124–134; 152–164; 172–187",st:"ok",obs:"Text actualizat de pe legislatie.just.ro, doar articolele din bibliografie."},
 {id:"CPP",nume:"Codul de procedură penală",cer:"art. 202–208; 223–244; 257–271; 277–279; 550–558; 583–601 (cu articolele ^1)",st:"ok",obs:"Text actualizat de pe legislatie.just.ro, doar articolele din bibliografie (din Partea specială, titlul V: art. 550–558 și cap. III–IV)."},
 {id:"L254",nume:"Legea 254/2013",cer:"integral",st:"ok",obs:"Forma consolidată de pe legislatie.just.ro."},
 {id:"L198",nume:"Legea 198/2023",cer:"titlul I: cap. I; cap. IV secțiunea a 7-a; cap. XII",st:"ok",obs:"Art. 1–11, 38–44, 204–206."},
 {id:"HG157",nume:"HG 157/2016 – Regulamentul de aplicare a Legii 254/2013",cer:"integral",st:"ok",obs:"Forma consolidată de pe legislatie.just.ro."},
 {id:"OMJ2188",nume:"OMJ 2188/C/2022 – Instrucțiunile privind evidența persoanelor private de libertate",cer:"integral",st:"ok",obs:"Textul Instrucțiunilor din Monitorul Oficial nr. 507 bis/2022, fără anexele 1–62 (formulare). În textul publicat lipsește eticheta „TITLUL VI”; aplicația o afișează la locul ei."},
 {id:"D500165",nume:"Decizia DG ANP nr. 500.165/2017 – organizarea muncii persoanelor private de libertate",cer:"integral",st:"warn",obs:"Pe legislatie.just.ro sunt publicate doar decizia de aprobare și actele de modificare (Decizia 363/2018, Decizia 1106/2021, Decizia 549/2023, Ordinul 267/2025). Le găsești în aplicație. Textul Instrucțiunilor din anexa deciziei (MO nr. 904 bis/2017) nu este publicat online. Cere-l la biroul de resurse umane, la biroul evidență sau la structura organizarea muncii din unitate."},
 {id:"L145",nume:"Legea 145/2019",cer:"art. 7–10, 104–105, 119–121, 133, 140–141",st:"ok",obs:"Complet."},
 {id:"OMJ2794",nume:"OMJ 2794/C/2004 – Codul deontologic",cer:"Anexa 1 – art. 2, 6, 11",st:"ok",obs:"Complet."},
 {id:"PAN",nume:"Pânișoară – Ghidul profesorului",cer:"partea a II-a, pag. 83–194",st:"ok",obs:"Cartea (PDF) este în dosarul „Ofițer profesor – reintegrare”. În aplicație găsești un rezumat de recapitulare și grile."},
 {id:"CUC",nume:"Cucoș – Psihopedagogie pentru examenele de definitivare și grade didactice",cer:"cap. „Personalitatea elevului”; cap. „Metodele de învățământ”",st:"bad",obs:"Cartea nu este în aplicație. Ai doar un rezumat orientativ și grile de cultură generală. Procur-o (bibliotecă, librărie) și verifică în ea răspunsurile."}
],
dosar: ["Cererea de înscriere (o singură opțiune), cu acordul pentru înregistrarea audio/video a interviului","Copia actului de identitate (pentru CEI: și certificatul de domiciliu)","Copia documentelor de schimbare a numelui (dacă e cazul)","Curriculum vitae – model european","Copia diplomei de licență și a foii matricole (sau adeverință valabilă)","Adeverința care atestă funcțiile ocupate și condițiile de la art. 96 alin. (2) lit. b)–d) din Legea 145/2019","Acordul privind prelucrarea datelor personale (inclus în cerere)","Alte documente care atestă condițiile (după caz)","Opisul completat olograf; documentele îndosariate în ordinea din anunț","Originalele, pentru certificarea copiilor la resurse umane"],
intv: ["De ce vrei să treci din categoria agenților în cea a ofițerilor, pe un post didactic la catedra de evidență?","Ce experiență din activitatea ta din penitenciar ai folosi la predarea modulului de evidență a persoanelor private de libertate?","Cum ai explica unor elevi-agenți diferența dintre fracțiunea obligatorie și fracțiunea totală pentru liberarea condiționată?","Cum ai proiecta o lecție despre primirea în penitenciar a unei persoane condamnate (documente, verificări, termene)?","Ce greșeli de evidență pot duce la o deținere nelegală? Cum i-ai învăța pe elevi să le evite?","Cum ai folosi studiile de caz și exercițiile de calcul al pedepsei la ore?","Cum evaluezi corect și obiectiv? Ce erori de evaluare cunoști și cum le eviți?","Un elev are rezultate slabe și pare demotivat. Ce faci, ca profesor și ca diriginte?","Un elev încalcă regulamentul școlii în timpul orei. Cum reacționezi?","Ce înseamnă confidențialitatea datelor cu caracter personal în activitatea de evidență? Dă un exemplu.","Cum îți vei completa pregătirea psihopedagogică în 3 ani de la numire?","Cum te descurci cu stresul și volumul de muncă (pregătire lecții, corectură, dirigenție)?"]
};
