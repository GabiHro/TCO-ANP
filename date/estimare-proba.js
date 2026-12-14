/* Estimarea datei primei probe pentru concursul de trecere a agenților în corpul ofițerilor (TCO).
   Date din concursurile TCO finalizate de pe anp.gov.ro (anunțul, termenul de depunere, „prima probă nu mai
   devreme de”, data primei probe din calendarele estimative ale centrelor; prima probă a fost de fiecare dată
   proba practică la calculator). Strânse pe 14.12.2026. Pentru fiecare serie e data cea mai devreme găsită. */
window.ESTIMARE = {
 sursa: "https://anp.gov.ro/index.php/cariera/concursuri-din-sursa-externa/concursuri-finalizate/",
 curent: {anunt: "2026-12-03", termen: "2026-12-24", minim: "2027-01-18"},
 serii: [
  {nr: "52290/ANP", anunt: "2020-10-09", termen: "2020-10-30", minim: "2020-11-24", proba: "2021-05-05", loc: "Jilava"},
  {nr: "54825/ANP", anunt: "2021-10-15", termen: "2021-11-05", minim: "2021-11-30", proba: "2022-05-18", loc: "Aiud"},
  {nr: "37313/ANP", anunt: "2022-06-30", termen: "2022-07-21", minim: "2022-08-15", proba: "2023-01-09", loc: "Arad"},
  {nr: "30737/ANP", anunt: "2023-04-27", termen: "2023-05-19", minim: "2023-06-12", proba: "2025-03-31", loc: "Constanța-Poarta Albă", exclus: "concurs amânat aproape doi ani; nu intră în medie"},
  {nr: "40414/ANP", anunt: "2024-07-30", termen: "2024-08-22", minim: "2024-09-14", proba: "2024-11-18", loc: "Arad"},
  {nr: "53075/ANP", anunt: "2024-12-30", termen: "2025-01-27", minim: "2025-02-14", proba: "2025-04-09", loc: "Jilava"}
 ]
};
