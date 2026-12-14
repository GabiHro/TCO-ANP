/* Configurația postului: ofițer profesor – catedra teorie și practică penitenciară, reintegrare socială
   (anunț ANP nr. 49192/03.12.2026). Folosită de app.js. */
window.POST = {
id: "prof",
key: "anp-ofiter-profesor-v1",
progTip: "anp-ofiter-profesor-progres",
exportNume: "progres-ofiter-profesor",
termen: new Date(2026,11,24,15,0),
minimProba: new Date(2027,0,18), /* „nu mai devreme de”; data folosită e estimarea din date/estimare-proba.js */
ordine: ["OMJ2794","L145","L254","HG157","OMJ1322","L213","L198"],
rezNume: {PAN:"Rezumat Pânișoară",CUC:"Rezumat Cucoș"},
rezScurt: {PAN:"Pânișoară",CUC:"Cucoș"},
rezLipsa: ["CUC"],
grileNota: "Întrebările „Cucoș” sunt de cultură psihopedagogică generală (cartea lipsește din dosar).",
examenCum: ["<b>model 2025</b>: 3 subiecte – Ghidul profesorului (Pânișoară) 2 p, Psihopedagogie (Cucoș) 1 p, speță cu cerințe a)–f) pe legislație 6 p, plus 1 punct din oficiu","<b>model 2021–2022</b>: 10 subiecte × 0,90 puncte + 1 punct din oficiu = 10","fiecare subiect are un barem cu elemente punctate separat; la „Precizați 6…” se punctează oricare 6 elemente corecte","subiectele combină legislația din bibliografie cu pedagogia (Pânișoară, Cucoș)"],
examenNota: "Subiectele din aplicație sunt formulate de aplicație după aceste modele, cu baremul extras din textele legale din dosarul tău. Nu sunt subiectele comisiei. Anunțul spune doar că modalitatea probei scrise o stabilește comisia: poate fi cu răspuns redactat (ca în modelele de mai sus) sau test-grilă, așa că exersează și la Grile. Durata reală o stabilește tot comisia.",
speteNota: "Unele modele citează acte abrogate între timp (Legea 293/2004, OMJ 2199/C/2011); aici baremele folosesc actele din bibliografia ta.",
surse: [
 {id:"L254",nume:"Legea 254/2013",cer:"titlul III – executarea pedepselor; titlul V – măsuri educative privative de libertate",st:"ok",obs:"Complet: forma consolidată de pe legislatie.just.ro (fișierul 1). În aplicație apar doar titlurile III și V."},
 {id:"HG157",nume:"HG 157/2016",cer:"titlul III, cap. VII – activitățile educative, asistență psihologică și socială, instruire școlară, învățământ universitar, formare profesională",st:"ok",obs:"Complet (art. 187–203). Fișierul din dosar are textul din 2016; în aplicație am adăugat modificările din HG 850/2023 la art. 187, 191 și 193."},
 {id:"OMJ1322",nume:"OMJ 1322/C/2017",cer:"titlurile I, II, III, IV (cap. II–V), V, VI, VIII",st:"ok",obs:"Complet: forma consolidată a Regulamentului de pe legislatie.just.ro (fișierul 3). În aplicație apar doar titlurile cerute."},
 {id:"L213",nume:"Legea 213/2004",cer:"integral",st:"ok",obs:"Complet (art. 1–64)."},
 {id:"L198",nume:"Legea 198/2023",cer:"titlul I: cap. I; cap. IV secțiunea a 7-a; cap. XII",st:"ok",obs:"Corespunde (art. 1–11, 38–44, 204–206)."},
 {id:"L145",nume:"Legea 145/2019",cer:"art. 7–10, 104–105, 119–121, 133, 140–141",st:"ok",obs:"Complet."},
 {id:"OMJ2794",nume:"OMJ 2794/C/2004 – Codul deontologic",cer:"Anexa 1 – art. 2, 6, 11",st:"ok",obs:"Complet: textul oficial de pe legislatie.just.ro (fișierul 7). Fișierul vechi, greșit, e în „Versiuni vechi (inlocuite)”."},
 {id:"PAN",nume:"Pânișoară – Ghidul profesorului",cer:"partea a II-a, pag. 83–194",st:"ok",obs:"Cartea este în dosar (PDF). În aplicație: rezumat de recapitulare + grile."},
 {id:"CUC",nume:"Cucoș – Psihopedagogie pentru definitivat și grade didactice (ed. III, 2009)",cer:"cap. „Personalitatea elevului”; cap. „Metodele de învățământ”",st:"bad",obs:"Lipsește din dosar. În aplicație: doar rezumat orientativ și grile de cultură generală."}
],
dosar: ["Cererea de înscriere (o singură opțiune), cu acordul pentru înregistrarea audio/video a interviului","Copia actului de identitate (pentru CEI: și certificatul de domiciliu)","Copia documentelor de schimbare a numelui (dacă e cazul)","Curriculum vitae – model european","Copia diplomei de licență și a foii matricole (sau adeverință valabilă)","Adeverința care atestă funcțiile ocupate și condițiile de la art. 96 alin. (2) lit. b)–d) din Legea 145/2019","Acordul privind prelucrarea datelor personale (inclus în cerere)","Alte documente care atestă condițiile (după caz)","Opisul completat olograf; documentele îndosariate în ordinea din anunț","Originalele, pentru certificarea copiilor la resurse umane"],
intv: ["De ce vrei să treci din categoria agenților în cea a ofițerilor, pe un post didactic?","Ce experiență din activitatea ta de agent ai aduce în predarea modulului de reintegrare socială?","Cum ai proiecta o lecție despre programul de adaptare la condițiile privării de libertate (carantină, 21 de zile)?","Cum ai explica viitorilor agenți rolul planului individualizat de evaluare și intervenție educativă și terapeutică?","Ce metode de predare ai folosi cu o clasă de elevi-agenți adulți? De ce?","Cum evaluezi corect și obiectiv? Ce erori de evaluare cunoști și cum le eviți?","Un elev are rezultate slabe și pare demotivat. Ce faci, ca profesor și ca diriginte?","Un elev încalcă regulamentul școlii în timpul orei. Cum reacționezi?","Cum colaborezi cu ceilalți profesori în comisia metodică a catedrei?","Ce înseamnă confidențialitate și conflict de interese pentru un polițist de penitenciare? Dă un exemplu.","Cum îți vei completa pregătirea psihopedagogică în 3 ani de la numire?","Cum te descurci cu stresul și volumul de muncă (pregătire lecții, corectură, dirigenție)?"]
};
