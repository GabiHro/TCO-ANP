/* ===== Testare psihologică extinsă: generatoare de figuri + chestionare cu profil =====
   Itemi originali, generați la fiecare încercare. Nu sunt testele ANP și nici copii ale unor teste comerciale.
   Se încarcă înaintea app.js; app.js adaugă window.PSIHO_TIPURI în PSI. */
(function () {
const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const SH = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] } return a };
const PK = a => a[Math.floor(Math.random() * a.length)];
const ST = () => window.PSIHO_STARE || { S: {}, save() {} };
const E = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const eq = (a, b) => JSON.stringify(a) === JSON.stringify(b);
/* variante unice: corectul + distractori diferiți între ei și de corect */
function variante(corect, cand, n, cheie = JSON.stringify) {
  const v = [corect], k = new Set([cheie(corect)]);
  for (const c of SH(cand)) { if (v.length >= n) break; const kk = cheie(c); if (!k.has(kk)) { k.add(kk); v.push(c) } }
  if (v.length < n) return null;
  const o = SH(v.map((x, i) => ({ x, ok: i === 0 })));
  return { o: o.map(z => z.x), a: o.findIndex(z => z.ok) };
}
/* încearcă până generatorul dă un item valid */
const sigur = f => (...a) => { for (let i = 0; i < 200; i++) { const r = f(...a); if (r) return r } throw new Error("generator fără item valid") };

/* ---------- forme ---------- */
const FORME = ["cerc", "patrat", "triunghi", "romb", "stea", "hexagon", "cruce"];
const FN = { cerc: "cerc", patrat: "pătrat", triunghi: "triunghi", romb: "romb", stea: "stea", hexagon: "hexagon", cruce: "cruce" };
const UMP = ["plin", "gol", "punct"];
function forma(k, cx, cy, r, u, rot = 0) {
  const st = `stroke="currentColor" stroke-width="${Math.max(1.4, r / 7)}" stroke-linejoin="round" fill="${u === "plin" ? "currentColor" : "none"}"`;
  const pol = (n, r0, off = -90, r1) => Array.from({ length: n * (r1 ? 2 : 1) }, (_, i) => { const rr = r1 && i % 2 ? r1 : r0, a = (off + i * 360 / (n * (r1 ? 2 : 1))) * Math.PI / 180; return (cx + rr * Math.cos(a)).toFixed(1) + "," + (cy + rr * Math.sin(a)).toFixed(1) }).join(" ");
  let s;
  if (k === "cerc") s = `<circle cx="${cx}" cy="${cy}" r="${r * .9}" ${st}/>`;
  else if (k === "patrat") s = `<rect x="${cx - r * .8}" y="${cy - r * .8}" width="${r * 1.6}" height="${r * 1.6}" ${st}/>`;
  else if (k === "triunghi") s = `<polygon points="${pol(3, r)}" ${st}/>`;
  else if (k === "romb") s = `<polygon points="${pol(4, r)}" ${st}/>`;
  else if (k === "stea") s = `<polygon points="${pol(5, r, -90, r * .45)}" ${st}/>`;
  else if (k === "hexagon") s = `<polygon points="${pol(6, r, 0)}" ${st}/>`;
  else if (k === "cruce") { const a = r * .32; s = `<polygon points="${[[-a, -r], [a, -r], [a, -a], [r, -a], [r, a], [a, a], [a, r], [-a, r], [-a, a], [-r, a], [-r, -a], [-a, -a]].map(([x, y]) => (cx + x) + "," + (cy + y)).join(" ")}" ${st}/>` }
  if (u === "punct") s += `<circle cx="${cx}" cy="${cy}" r="${r * .2}" fill="currentColor"/>`;
  return rot ? `<g transform="rotate(${rot} ${cx} ${cy})">${s}</g>` : s;
}
const svg = (w, h, c, lbl, px) => `<svg viewBox="0 0 ${w} ${h}" width="${px || w}" height="${(px || w) * h / w}" role="img" aria-label="${E(lbl || "figură")}" style="max-width:100%">${c}</svg>`;

/* ---------- 1. Matrici 3×3 ---------- */
function celula(a, x0, y0, z) {
  const n = a.n, P = n === 1 ? [[.5, .5]] : n === 2 ? [[.3, .3], [.7, .7]] : [[.5, .27], [.27, .72], [.73, .72]], r = n === 1 ? z * .3 : z * .19;
  return P.map(([px, py]) => forma(a.f, x0 + px * z, y0 + py * z, r, a.u)).join("");
}
const genMatrice = sigur((ctx, i, niv) => { // niv 1–5: câte reguli „latine” (mai greu de văzut) intră în joc
  const fs = SH(FORME).slice(0, 3), us = SH(UMP), regF = niv ? +(niv >= 3) : R(0, 1), regN = niv ? (niv >= 5 ? 2 : +(niv >= 2)) : R(0, 2), regU = niv ? +(niv >= 4) : R(0, 1);
  const at = (r, c) => ({ f: regF ? fs[(r + c) % 3] : fs[r], n: regN === 0 ? c + 1 : regN === 1 ? (r + c) % 3 + 1 : (r + 2 * c) % 3 + 1, u: regU ? us[(r + 2 * c) % 3] : us[c] });
  const corect = at(2, 2), cand = [];
  for (const f of FORME) cand.push({ ...corect, f });
  for (const n of [1, 2, 3]) cand.push({ ...corect, n });
  for (const u of UMP) cand.push({ ...corect, u });
  cand.push(at(2, 1), at(1, 2), at(0, 2));
  const v = variante(corect, cand.filter(c => !eq(c, corect)), 6); if (!v) return null;
  const z = 54;
  let g = "";
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) { g += `<rect x="${c * z}" y="${r * z}" width="${z}" height="${z}" fill="none" stroke="currentColor" stroke-opacity=".35"/>`; if (r < 2 || c < 2) g += celula(at(r, c), c * z, r * z, z); else g += `<text x="${c * z + z / 2}" y="${r * z + z / 2 + 9}" text-anchor="middle" font-size="28" fill="currentColor">?</text>` }
  const reg = [regF ? "forma se schimbă pe diagonală (fiecare formă apare o dată pe rând și o dată pe coloană)" : "forma e aceeași pe fiecare rând",
    regN === 0 ? "numărul de figuri crește pe coloane: 1, 2, 3" : "numărul de figuri (1, 2, 3) apare o dată pe fiecare rând și coloană",
    regU ? "umplerea (plin, gol, cu punct) apare o dată pe fiecare rând și coloană" : "umplerea depinde de coloană"];
  return { q: "Ce figură completează matricea?", niv, model: svg(3 * z, 3 * z, g, "matrice 3×3", 190), o: v.o.map((a, i) => svg(z, z, celula(a, 0, 0, z), "varianta " + (i + 1), 64)), a: v.a, ex: "Regula: " + reg.join("; ") + "." };
});

/* ---------- 2. Șirul de figuri ---------- */
const POZ = [[0, 0], [1, 0], [2, 0], [2, 1], [2, 2], [1, 2], [0, 2], [0, 1]];
function cadru(s, z) {
  const c = z / 3; let g = `<rect x="1" y="1" width="${z - 2}" height="${z - 2}" fill="none" stroke="currentColor" stroke-opacity=".5"/>`;
  const [px, py] = POZ[s.p]; g += `<circle cx="${px * c + c / 2}" cy="${py * c + c / 2}" r="${c * .28}" fill="currentColor"/>`;
  g += `<g transform="rotate(${s.r} ${z / 2} ${z / 2})"><line x1="${z / 2}" y1="${z / 2 + c * .7}" x2="${z / 2}" y2="${z / 2 - c * .7}" stroke="currentColor" stroke-width="2.4"/><polygon points="${z / 2},${z / 2 - c * .95} ${z / 2 - 5},${z / 2 - c * .55} ${z / 2 + 5},${z / 2 - c * .55}" fill="currentColor"/></g>`;
  for (let i = 0; i < s.n; i++) g += `<rect x="${z - 8 - i * 7}" y="${z - 9}" width="5" height="5" fill="currentColor"/>`;
  return g;
}
const genSirFig = sigur(() => {
  const p0 = R(0, 7), dp = PK([1, 2, 3, -1, -2]), r0 = PK([0, 90, 180, 270]), dr = PK([45, 90, -45, -90, 135]), n0 = R(0, 1), dn = PK([0, 1]);
  const st = k => ({ p: ((p0 + k * dp) % 8 + 8) % 8, r: ((r0 + k * dr) % 360 + 360) % 360, n: dn ? (n0 + k) % 4 : n0 });
  const corect = st(5), m = (x, d) => ({ ...corect, ...d });
  const cand = [m(0, { p: (corect.p + 1) % 8 }), m(0, { p: (corect.p + 7) % 8 }), m(0, { r: (corect.r + 90) % 360 }), m(0, { r: (corect.r + 180) % 360 }), m(0, { r: (corect.r + 45) % 360 }), m(0, { n: (corect.n + 1) % 4 }), st(4), st(6)];
  const v = variante(corect, cand.filter(c => !eq(c, corect)), 4); if (!v) return null;
  const z = 66;
  return { q: "Care figură urmează în șir?", model: `<div class="row" style="gap:6px">${[0, 1, 2, 3, 4].map(k => svg(z, z, cadru(st(k), z), "figura " + (k + 1), 62)).join("")}<span style="font-size:28px;align-self:center">→ ?</span></div>`,
    o: v.o.map((s, i) => svg(z, z, cadru(s, z), "varianta " + (i + 1), 62)), a: v.a,
    ex: `Punctul se mută cu ${Math.abs(dp)} ${Math.abs(dp) === 1 ? "căsuță" : "căsuțe"} ${dp > 0 ? "în sensul acelor de ceasornic" : "în sens invers acelor de ceasornic"}, săgeata se rotește cu ${Math.abs(dr)}° ${dr > 0 ? "spre dreapta" : "spre stânga"}${dn ? ", iar pătrățelele din colț cresc cu unul (după 3 revin la zero)" : ", iar numărul de pătrățele rămâne același"}.` };
});

/* ---------- 3–4. Construcții din cuburi: vederi și cuburi ascunse ---------- */
const S3 = Math.sqrt(3) / 2;
function hartaCub() { // 3×3, înălțimi 0–3, coloane pline; fiecare coloană (și fiecare loc gol) e vizibilă
  for (let t = 0; t < 400; t++) {
    const h = [0, 1, 2].map(() => [0, 1, 2].map(() => PK([0, 0, 1, 1, 2, 2, 3])));
    const tot = h.flat().reduce((a, b) => a + b, 0); if (tot < 6 || tot > 16 || new Set(h.flat()).size < 3) continue;
    let ok = true;
    for (let x = 0; x < 3 && ok; x++) for (let y = 0; y < 3 && ok; y++) { // raza spre privitor (+1,+1,+1)
      for (let k = .05; k < 4; k += .05) { const X = x + .5 + k, Y = y + .5 + k, Z = h[x][y] + k, xi = Math.floor(X), yi = Math.floor(Y); if (xi > 2 || yi > 2) break; if (Z < h[xi][yi]) { ok = false; break } }
    }
    if (ok) return h;
  }
  return null;
}
function desenCub(h, z = 26, sageti = true) {
  const W = z * S3, ox = 3 * W + 30, oy = 3 * z + 12; const P = (x, y, k) => [ox + (x - y) * W, oy + (x + y) * z / 2 - k * z];
  const cub = []; for (let x = 0; x < 3; x++) for (let y = 0; y < 3; y++) for (let k = 0; k < h[x][y]; k++) cub.push([x, y, k]);
  cub.sort((a, b) => (a[0] + a[1] + a[2]) - (b[0] + b[1] + b[2]) || a[2] - b[2]);
  const poly = (pts, f) => `<polygon points="${pts.map(p => p.map(v => v.toFixed(1)).join(",")).join(" ")}" fill="${f}" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/>`;
  let g = poly([P(0, 0, 0), P(3, 0, 0), P(3, 3, 0), P(0, 3, 0)], "none").replace('stroke-width="1.2"', 'stroke-width="1" stroke-dasharray="3 3" stroke-opacity=".5"');
  for (const [x, y, k] of cub) {
    g += poly([P(x, y, k + 1), P(x + 1, y, k + 1), P(x + 1, y + 1, k + 1), P(x, y + 1, k + 1)], "var(--psiA,#dbe7f5)");
    g += poly([P(x, y + 1, k), P(x + 1, y + 1, k), P(x + 1, y + 1, k + 1), P(x, y + 1, k + 1)], "var(--psiB,#9db8d9)");
    g += poly([P(x + 1, y, k), P(x + 1, y + 1, k), P(x + 1, y + 1, k + 1), P(x + 1, y, k + 1)], "var(--psiC,#5f86b3)");
  }
  if (sageti) { const [fx, fy] = P(1.5, 3.9, 0), [dx, dy] = P(3.9, 1.5, 0);
    g += `<text x="${fx - 10}" y="${fy + 10}" font-size="13" fill="currentColor" font-weight="700">FAȚĂ ↗</text><text x="${dx + 2}" y="${dy + 10}" font-size="13" fill="currentColor" font-weight="700">↖ DREAPTA</text>` }
  return svg(6 * W + 140, 6 * z + 36, g, "construcție din cuburi", 300);
}
const VED = { fata: "din față", dreapta: "din dreapta", spate: "din spate", stanga: "din stânga", sus: "de sus" };
function vedere(h, t) { // grilă 3×3 [rând de sus → jos][coloană stânga → dreapta], 1 = plin
  const g = [[0, 0, 0], [0, 0, 0], [0, 0, 0]];
  const col = (c, H) => { for (let r = 0; r < 3; r++) g[2 - r][c] = r < H ? 1 : 0 };
  if (t === "fata") for (let x = 0; x < 3; x++) col(x, Math.max(...h[x]));
  if (t === "spate") for (let x = 0; x < 3; x++) col(2 - x, Math.max(...h[x]));
  if (t === "dreapta") for (let y = 0; y < 3; y++) col(2 - y, Math.max(h[0][y], h[1][y], h[2][y]));
  if (t === "stanga") for (let y = 0; y < 3; y++) col(y, Math.max(h[0][y], h[1][y], h[2][y]));
  if (t === "sus") for (let x = 0; x < 3; x++) for (let y = 0; y < 3; y++) g[y][x] = h[x][y] > 0 ? 1 : 0;
  return g;
}
const grilaSvg = (g, lbl) => { const z = 18; let s = ""; for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) s += `<rect x="${c * z + 1}" y="${r * z + 1}" width="${z}" height="${z}" fill="${g[r][c] ? "currentColor" : "none"}" stroke="currentColor" stroke-opacity="${g[r][c] ? 1 : .2}"/>`; return svg(3 * z + 2, 3 * z + 2, s, lbl, 64) };
const genVedere = sigur((ctx, i, niv) => { // niv: față → dreapta → sus → spate → stânga
  const h = hartaCub(); if (!h) return null; const t = niv ? ["fata", "dreapta", "sus", "spate", "stanga"][niv - 1] : PK(["fata", "dreapta", "spate", "sus", "fata", "spate"]);
  const corect = vedere(h, t), cand = Object.keys(VED).filter(k => k !== t).map(k => vedere(h, k));
  for (let i = 0; i < 6; i++) { const g = corect.map(r => r.slice()), c = R(0, 2); if (t === "sus") { const r = R(0, 2); g[r][c] ^= 1 } else { let H = g.filter(r => r[c]).length; H = Math.max(0, Math.min(3, H + PK([-1, 1]))); for (let r = 0; r < 3; r++) g[2 - r][c] = r < H ? 1 : 0 } cand.push(g) }
  const v = variante(corect, cand.filter(c => !eq(c, corect) && c.flat().some(Boolean)), 4); if (!v) return null;
  const sfat = { fata: "Privești dinspre săgeata FAȚĂ: pentru fiecare coloană din stânga spre dreapta contează cel mai înalt stâlp din rândul acela, indiferent cât de în spate e.", spate: "Din spate, imaginea din față se vede în oglindă: coloana din dreapta trece în stânga.", dreapta: "Privești dinspre săgeata DREAPTA: contează cel mai înalt stâlp de pe fiecare rând, iar rândul din față ajunge în stânga imaginii.", sus: "De sus vezi doar ce locuri sunt ocupate, cu fața construcției jos." }[t];
  return { q: `Cum arată construcția văzută ${VED[t]}?`, model: desenCub(h), o: v.o.map((g, i) => grilaSvg(g, "varianta " + (i + 1))), a: v.a, ex: sfat };
});
const genCuburi = sigur((ctx, i, niv) => { // niv: construcții tot mai mari, cu mai multe cuburi ascunse
  const h = hartaCub(); if (!h) return null; const tot = h.flat().reduce((a, b) => a + b, 0);
  if (niv && !(tot >= [0, 6, 9, 11, 13, 15][niv] && tot <= [0, 8, 10, 12, 14, 99][niv])) return null;
  const vizibile = (() => { let n = 0; for (let x = 0; x < 3; x++) for (let y = 0; y < 3; y++) for (let k = 0; k < h[x][y]; k++) { const vede = (fx, fy, fz) => { const X = x + fx, Y = y + fy, Z = k + fz; return !(X <= 2 && Y <= 2 && h[X] && h[X][Y] > Z) }; if (vede(0, 0, 1) && (k + 1 >= h[x][y]) || vede(1, 0, 0) || vede(0, 1, 0)) n++ } return n })();
  const v = variante(tot, [tot - 1, tot + 1, tot - 2, tot + 2, vizibile, tot + 3].filter(x => x > 0 && x !== tot), 4); if (!v) return null;
  return { q: "Câte cuburi are construcția? (Fiecare cub se sprijină pe cel de sub el; numără și cuburile ascunse în spate și dedesubt.)", model: desenCub(h, 26, false), o: v.o.map(String), a: v.a, ex: `Înălțimile stâlpilor, pe rânduri: ${[0, 1, 2].map(y => [0, 1, 2].map(x => h[x][y]).join("-")).join(" / ")}, adică ${tot} cuburi. Cine numără doar fețele vizibile ajunge la un număr mai mic.` };
});

/* ---------- 5. Cubul desfășurat ---------- */
const RETELE = [
  ...[[0, 0], [0, 1], [0, 2], [0, 3], [1, 1], [1, 2]].map(([a, b]) => [[0, 1], [1, 1], [2, 1], [3, 1], [a, 0], [b, 2]]),
  ...[1, 2, 3].map(c => [[0, 0], [1, 0], [1, 1], [2, 1], [3, 1], [c, 2]]),
  [[0, 0], [1, 0], [1, 1], [2, 1], [2, 2], [3, 2]], [[0, 0], [1, 0], [2, 0], [2, 1], [3, 1], [4, 1]]];
function pliaza(cel) { // rostogolește cubul pe rețea: fiecărei celule îi revine o față 0–5; opuse: 0-1, 2-3, 4-5
  const fata = new Map(), k = c => c.join(","), set = new Set(cel.map(k));
  const st = [[cel[0], { D: 0, U: 1, N: 2, S: 3, E: 4, W: 5 }]]; fata.set(k(cel[0]), 0);
  while (st.length) { const [[x, y], o] = st.pop();
    for (const [dx, dy, f] of [[1, 0, o => ({ D: o.E, E: o.U, U: o.W, W: o.D, N: o.N, S: o.S })], [-1, 0, o => ({ D: o.W, W: o.U, U: o.E, E: o.D, N: o.N, S: o.S })], [0, -1, o => ({ D: o.N, N: o.U, U: o.S, S: o.D, E: o.E, W: o.W })], [0, 1, o => ({ D: o.S, S: o.U, U: o.N, N: o.D, E: o.E, W: o.W })]]) {
      const n = [x + dx, y + dy]; if (!set.has(k(n)) || fata.has(k(n))) continue; const no = f(o); fata.set(k(n), no.D); st.push([n, no]) } }
  return cel.map(c => fata.get(k(c)));
}
const SIMB = [["stea", "plin"], ["cerc", "gol"], ["triunghi", "plin"], ["patrat", "punct"], ["cruce", "plin"], ["romb", "gol"], ["hexagon", "plin"], ["cerc", "plin"], ["triunghi", "gol"]];
const genCubDesf = sigur(() => {
  let cel = PK(RETELE).map(c => c.slice()); const rot = R(0, 3), oglinda = R(0, 1);
  for (let i = 0; i < rot; i++) cel = cel.map(([x, y]) => [-y, x]); if (oglinda) cel = cel.map(([x, y]) => [-x, y]);
  const mx = Math.min(...cel.map(c => c[0])), my = Math.min(...cel.map(c => c[1])); cel = cel.map(([x, y]) => [x - mx, y - my]);
  const f = pliaza(cel); if (new Set(f).size !== 6) return null;
  const simb = SH(SIMB).slice(0, 6), i0 = R(0, 5), opus = f.indexOf(f[i0] ^ 1);
  const z = 40, W = Math.max(...cel.map(c => c[0])) + 1, H = Math.max(...cel.map(c => c[1])) + 1;
  let g = ""; cel.forEach(([x, y], i) => { g += `<rect x="${x * z + 1}" y="${y * z + 1}" width="${z}" height="${z}" fill="${i === i0 ? "var(--psiA,#dbe7f5)" : "none"}" stroke="currentColor"/>` + forma(simb[i][0], x * z + 1 + z / 2, y * z + 1 + z / 2, z * .3, simb[i][1]) });
  const alte = [0, 1, 2, 3, 4, 5].filter(i => i !== i0 && i !== opus);
  const v = variante(opus, alte, 4); if (!v) return null;
  const nume = i => FN[simb[i][0]] + (simb[i][1] === "gol" ? " gol" : simb[i][1] === "punct" ? " cu punct" : " plin");
  return { q: `Se pliază desfășurarea într-un cub. Ce figură ajunge pe fața opusă celei marcate (${nume(i0)})?`, model: svg(W * z + 2, H * z + 2, g, "cub desfășurat", Math.min(260, W * 52)), o: v.o.map((i, j) => svg(z, z, forma(simb[i][0], z / 2, z / 2, z * .3, simb[i][1]), "varianta " + (j + 1), 46)), a: v.a, ex: `Fața opusă este ${nume(opus)}. Truc: două fețe opuse nu se ating niciodată în desfășurare; pe un rând drept de pătrate, opusă e fața de după vecin (sari peste una).` };
});

/* ---------- 6. Piesa care lipsește ---------- */
const genPiesa = sigur(() => {
  const q = [0, 1, 2].map(() => [0, 1, 2].map(() => R(0, 2))); if (new Set(q.flat()).size < 3) return null;
  const G = [...Array(6)].map((_, r) => [...Array(6)].map((_, c) => q[r < 3 ? r : 5 - r][c < 3 ? c : 5 - c]));
  const r0 = PK([0, 1, 3, 4]), c0 = PK([0, 1, 3, 4]), piesa = [[G[r0][c0], G[r0][c0 + 1]], [G[r0 + 1][c0], G[r0 + 1][c0 + 1]]];
  const cand = [];
  for (let i = 0; i < 4; i++) { const p = piesa.map(r => r.slice()); const a = i >> 1, b = i & 1; p[a][b] = (p[a][b] + R(1, 2)) % 3; cand.push(p) }
  cand.push([[piesa[0][1], piesa[0][0]], [piesa[1][1], piesa[1][0]]], [piesa[1], piesa[0]], [[piesa[1][0], piesa[0][0]], [piesa[1][1], piesa[0][1]]]);
  const v = variante(piesa, cand.filter(c => !eq(c, piesa)), 4); if (!v) return null;
  const z = 22, cel = (s, x, y) => s === 0 ? `<rect x="${x}" y="${y}" width="${z}" height="${z}" fill="none" stroke="currentColor" stroke-opacity=".35"/>` : s === 1 ? `<rect x="${x}" y="${y}" width="${z}" height="${z}" fill="currentColor" stroke="currentColor"/>` : `<rect x="${x}" y="${y}" width="${z}" height="${z}" fill="none" stroke="currentColor" stroke-opacity=".35"/><circle cx="${x + z / 2}" cy="${y + z / 2}" r="${z * .28}" fill="currentColor"/>`;
  let g = ""; for (let r = 0; r < 6; r++) for (let c = 0; c < 6; c++) { if (r >= r0 && r < r0 + 2 && c >= c0 && c < c0 + 2) continue; g += cel(G[r][c], c * z + 1, r * z + 1) }
  g += `<rect x="${c0 * z + 1}" y="${r0 * z + 1}" width="${2 * z}" height="${2 * z}" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="4 3"/><text x="${c0 * z + z + 1}" y="${r0 * z + z + 8}" text-anchor="middle" font-size="22" fill="currentColor">?</text>`;
  const p2 = p => { let s = ""; for (let r = 0; r < 2; r++) for (let c = 0; c < 2; c++) s += cel(p[r][c], c * z + 1, r * z + 1); return s };
  return { q: "Ce piesă lipsește din imagine?", model: svg(6 * z + 2, 6 * z + 2, g, "imagine cu o piesă lipsă", 170), o: v.o.map((p, i) => svg(2 * z + 2, 2 * z + 2, p2(p), "varianta " + (i + 1), 60)), a: v.a, ex: "Imaginea este simetrică față de linia verticală din mijloc și față de cea orizontală: piesa lipsă este oglindirea părții simetrice. Atenție la variantele întoarse invers." };
});

/* ---------- 7. Fețe cu diferențe ---------- */
const TR = { cap: ["oval", "rotund"], par: ["scurt", "carare", "chel", "cret"], spr: ["drepte", "arcuite", "incruntate"], ochi: ["punct", "oval", "inchisi"], nas: ["linie", "L", "triunghi"], gura: ["zambet", "dreapta", "trista", "deschisa"], urechi: [0, 1], ochelari: [0, 1], mustata: [0, 1] };
const TRN = { cap: "forma capului", par: "părul", spr: "sprâncenele", ochi: "ochii", nas: "nasul", gura: "gura", urechi: "urechile", ochelari: "ochelarii", mustata: "mustața" };
function fata(f) {
  const ry = f.cap === "oval" ? 34 : 29; let g = `<ellipse cx="40" cy="44" rx="27" ry="${ry}" fill="none" stroke="currentColor" stroke-width="2"/>`;
  if (f.urechi) g += `<ellipse cx="12" cy="46" rx="4" ry="8" fill="none" stroke="currentColor" stroke-width="2"/><ellipse cx="68" cy="46" rx="4" ry="8" fill="none" stroke="currentColor" stroke-width="2"/>`;
  const top = 44 - ry;
  if (f.par === "scurt") g += `<path d="M14 ${top + 16} Q40 ${top - 8} 66 ${top + 16}" fill="none" stroke="currentColor" stroke-width="5"/>`;
  if (f.par === "carare") g += `<path d="M14 ${top + 16} Q24 ${top - 2} 34 ${top + 2} M38 ${top + 1} Q56 ${top - 4} 66 ${top + 16}" fill="none" stroke="currentColor" stroke-width="5"/>`;
  if (f.par === "cret") g += [18, 28, 40, 52, 62].map(x => `<circle cx="${x}" cy="${top + 4 + Math.abs(40 - x) / 4}" r="5" fill="none" stroke="currentColor" stroke-width="2"/>`).join("");
  const sy = 34; g += f.spr === "drepte" ? `<path d="M24 ${sy} H35 M45 ${sy} H56" stroke="currentColor" stroke-width="2.2"/>` : f.spr === "arcuite" ? `<path d="M24 ${sy + 1} Q29 ${sy - 4} 35 ${sy + 1} M45 ${sy + 1} Q51 ${sy - 4} 56 ${sy + 1}" fill="none" stroke="currentColor" stroke-width="2.2"/>` : `<path d="M24 ${sy - 3} L35 ${sy + 2} M45 ${sy + 2} L56 ${sy - 3}" stroke="currentColor" stroke-width="2.2"/>`;
  g += f.ochi === "punct" ? `<circle cx="30" cy="42" r="2.6" fill="currentColor"/><circle cx="50" cy="42" r="2.6" fill="currentColor"/>` : f.ochi === "oval" ? `<ellipse cx="30" cy="42" rx="4.5" ry="3" fill="none" stroke="currentColor" stroke-width="1.8"/><ellipse cx="50" cy="42" rx="4.5" ry="3" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="30" cy="42" r="1.4" fill="currentColor"/><circle cx="50" cy="42" r="1.4" fill="currentColor"/>` : `<path d="M26 42 Q30 45 34 42 M46 42 Q50 45 54 42" fill="none" stroke="currentColor" stroke-width="1.8"/>`;
  if (f.ochelari) g += `<circle cx="30" cy="42" r="7" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="50" cy="42" r="7" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M37 42 H43" stroke="currentColor" stroke-width="1.5"/>`;
  g += f.nas === "linie" ? `<path d="M40 46 V56" stroke="currentColor" stroke-width="1.8"/>` : f.nas === "L" ? `<path d="M40 46 V57 H45" fill="none" stroke="currentColor" stroke-width="1.8"/>` : `<path d="M40 47 L36 57 H44 Z" fill="none" stroke="currentColor" stroke-width="1.6"/>`;
  if (f.mustata) g += `<path d="M31 62 Q40 58 49 62" fill="none" stroke="currentColor" stroke-width="3"/>`;
  g += f.gura === "zambet" ? `<path d="M30 66 Q40 74 50 66" fill="none" stroke="currentColor" stroke-width="2"/>` : f.gura === "dreapta" ? `<path d="M31 68 H49" stroke="currentColor" stroke-width="2"/>` : f.gura === "trista" ? `<path d="M30 71 Q40 63 50 71" fill="none" stroke="currentColor" stroke-width="2"/>` : `<ellipse cx="40" cy="68" rx="6" ry="4" fill="none" stroke="currentColor" stroke-width="2"/>`;
  return g;
}
const genFete = sigur(() => {
  const f = Object.fromEntries(Object.entries(TR).map(([k, v]) => [k, PK(v)])), k = PK(Object.keys(TR));
  const d = { ...f, [k]: PK(TR[k].filter(x => x !== f[k])) }, n = 4, poz = R(0, n - 1);
  return { q: "Care față este diferită de celelalte?", o: Array.from({ length: n }, (_, i) => svg(80, 82, fata(i === poz ? d : f), "fața " + (i + 1), 70)), a: poz, ex: `Diferă ${TRN[k]}.` };
});

/* ---------- 8. Săgeți ---------- */
const DIR = ["←", "↑", "→", "↓"], DIRN = ["stânga", "sus", "dreapta", "jos"];
function genSageti() {
  const c = R(0, 3), fl = PK([c, c, (c + 2) % 4, (c + 1) % 4, (c + 3) % 4]), n = PK([5, 5, 7]);
  const sir = Array.from({ length: n }, (_, i) => DIR[i === (n - 1) / 2 ? c : fl]).join(" ");
  return { q: "Încotro arată săgeata din mijloc?", model: `<div style="font-size:34px;letter-spacing:4px;text-align:center;font-family:system-ui">${sir}</div>`, o: DIR.map(x => `<span style="font-size:26px">${x}</span>`), a: c, ex: `Săgeata din mijloc arată spre ${DIRN[c]}${fl !== c ? "; celelalte te trag spre altă direcție, nu te lăsa păcălit" : ""}.`, scurt: 1 };
}

/* ---------- 9. Tabele comparate ---------- */
const ALF = "ABCDEFGHJKLMNPRSTUVXZ23456789";
function genTabel() {
  const cod = () => Array.from({ length: R(6, 8) }, (_, i) => i === 3 ? "-" : ALF[R(0, ALF.length - 1)]).join("");
  const a = cod(); let b = a, dif = Math.random() < .5;
  if (dif) { const sem = { O: "0", "0": "O", "8": "B", B: "8", "5": "S", S: "5", "2": "Z", Z: "2", E: "F", F: "E", M: "N", N: "M", U: "V", V: "U", P: "R", R: "P" }; const idx = [...a].map((ch, i) => ch !== "-" ? i : -1).filter(i => i >= 0); const i = PK(idx); const ch = sem[a[i]] || ALF[(ALF.indexOf(a[i]) + R(1, 5)) % ALF.length]; b = a.slice(0, i) + ch + a.slice(i + 1); if (Math.random() < .3 && i < a.length - 1 && a[i + 1] !== "-" && a[i + 1] !== a[i]) b = a.slice(0, i) + a[i + 1] + a[i] + a.slice(i + 2); dif = b !== a }
  return { q: "Cele două coduri sunt identice?", model: `<div style="font:600 24px ui-monospace,Consolas,monospace;display:flex;gap:28px;justify-content:center;flex-wrap:wrap"><span>${a}</span><span>${b}</span></div>`, o: ["Identice", "Diferite"], a: dif ? 1 : 0, ex: dif ? `Diferă: ${a} / ${b}.` : "Sunt identice.", scurt: 1 };
}

/* ---------- 10. Memorie vizuală ---------- */
function prepMemorie() {
  const loc = SH([...Array(16).keys()]).slice(0, 8), fig = SH(FORME.flatMap(f => UMP.map(u => [f, u]))).slice(0, 8);
  const m = new Map(loc.map((l, i) => [l, fig[i]])), z = 48;
  const grila = (hi) => { let g = ""; for (let i = 0; i < 16; i++) { const x = (i % 4) * z + 1, y = Math.floor(i / 4) * z + 1; g += `<rect x="${x}" y="${y}" width="${z}" height="${z}" fill="${i === hi ? "var(--psiA,#dbe7f5)" : "none"}" stroke="currentColor" stroke-opacity="${i === hi ? 1 : .35}" stroke-width="${i === hi ? 2.5 : 1}"/>`; if (hi === undefined && m.has(i)) g += forma(m.get(i)[0], x + z / 2, y + z / 2, z * .3, m.get(i)[1]) } return svg(4 * z + 2, 4 * z + 2, g, "grilă", 200) };
  return { sec: 40, html: `<p>Memorează ce figură este în fiecare căsuță (formă și umplere). Ai 40 de secunde.</p><div style="color:var(--blue)">${grila()}</div>`, m, loc: SH(loc), grila, i: 0 };
}
function genMemorie(ctx) {
  const l = ctx.loc[ctx.i++ % 8], cor = ctx.m.get(l);
  const cand = FORME.flatMap(f => UMP.map(u => [f, u])).filter(x => !eq(x, cor));
  const apr = cand.filter(x => x[0] === cor[0] || x[1] === cor[1]);
  const v = variante(cor, SH(apr).slice(0, 2).concat(SH(cand)), 4);
  return { q: "Ce figură era în căsuța marcată?", model: ctx.grila(l), o: v.o.map((x, i) => svg(40, 40, forma(x[0], 20, 20, 13, x[1]), "varianta " + (i + 1), 44)), a: v.a, ex: `Era ${FN[cor[0]]} ${cor[1] === "gol" ? "gol" : cor[1] === "punct" ? "cu punct" : "plin"}.` };
}

/* ---------- 11. Verbal (din bancă) ---------- */
function dinBanca(lista, tip) {
  return ctx => {
    const L = (window.PSIHO_BANCA && window.PSIHO_BANCA.verbal && window.PSIHO_BANCA.verbal[lista]) || [];
    ctx.fol = ctx.fol || SH([...L.keys()]); const x = L[ctx.fol[(ctx.i = (ctx.i || 0) + 1) - 1] ?? 0];
    if (!x) return { q: "Banca e goală.", o: ["–"], a: 0, ex: "" };
    const ord = SH(x.o.map((t, i) => ({ t, ok: i === x.a })));
    return { q: tip === "cuvant" ? "Care cuvânt nu se potrivește cu celelalte?" : "Care variantă este scrisă corect?", o: ord.map(o => E(o.t)), a: ord.findIndex(o => o.ok), ex: x.ex, text: 1 };
  };
}

/* ---------- 12. Figuri ascunse ---------- */
// segmente unitare pe o rețea de 5×5 puncte: h x y (orizontal), v x y (vertical), d x y (diagonală \), a x y (diagonală /)
const SEGK = (t, x, y) => t + x + "," + y;
function segPct(s) { const t = s[0], [x, y] = s.slice(1).split(",").map(Number); return t === "h" ? [x, y, x + 1, y] : t === "v" ? [x, y, x, y + 1] : t === "d" ? [x, y, x + 1, y + 1] : [x + 1, y, x, y + 1] }
function toateSeg(n) { const L = []; for (let x = 0; x < n; x++) for (let y = 0; y <= n; y++) L.push(SEGK("h", x, y), SEGK("v", y, x)); for (let x = 0; x < n; x++) for (let y = 0; y < n; y++) L.push(SEGK("d", x, y), SEGK("a", x, y)); return L }
function formaAscunsa() { // drum conex de 4–6 segmente într-o cutie 2×2, cu cel puțin o diagonală și o întoarcere
  for (let t = 0; t < 200; t++) {
    const L = toateSeg(2), n = R(4, 6), set = new Set(); let p = [R(0, 2), R(0, 2)];
    for (let i = 0; i < 40 && set.size < n; i++) {
      const opt = L.filter(s => { const [a, b, c, d] = segPct(s); return (a === p[0] && b === p[1]) || (c === p[0] && d === p[1]) });
      const s = PK(opt); set.add(s); const [a, b, c, d] = segPct(s); p = a === p[0] && b === p[1] ? [c, d] : [a, b];
    }
    const S = [...set]; if (S.length < 4 || !S.some(s => s[0] === "d" || s[0] === "a") || new Set(S.map(s => s[0])).size < 2) continue;
    return S;
  }
  return null;
}
const mutaF = (S, dx, dy) => S.map(s => { const t = s[0], [x, y] = s.slice(1).split(",").map(Number); return SEGK(t, x + dx, y + dy) });
const normF = S => { const xy = S.map(s => s.slice(1).split(",").map(Number)); const mx = Math.min(...xy.map(p => p[0])), my = Math.min(...xy.map(p => p[1])); return mutaF(S, -mx, -my).sort() };
const oglindaF = S => normF(S.map(s => { const [a, b, c, d] = segPct(s); return segDin(4 - a, b, 4 - c, d) }));
const rotF = S => normF(S.map(s => { const [a, b, c, d] = segPct(s); return segDin(4 - b, a, 4 - d, c) }));
function segDin(a, b, c, d) { if (b === d) return SEGK("h", Math.min(a, c), b); if (a === c) return SEGK("v", a, Math.min(b, d)); if ((c - a) * (d - b) > 0) return SEGK("d", Math.min(a, c), Math.min(b, d)); return SEGK("a", Math.min(a, c), Math.min(b, d)) }
function contine(fig, S) { const F = new Set(fig); for (let dx = -2; dx <= 4; dx++) for (let dy = -2; dy <= 4; dy++) if (mutaF(S, dx, dy).every(s => F.has(s))) return true; return false }
function inCutie(S, n) { return S.every(s => { const [a, b, c, d] = segPct(s); return Math.min(a, b, c, d) >= 0 && Math.max(a, b, c, d) <= n }) }
function complexa(baza, forma0) { // forma de bază pusă undeva + 8–11 segmente în plus
  const latF = Math.max(...baza.map(s => Math.max(...segPct(s)))) ;
  const pus = mutaF(baza, R(0, 4 - latF), R(0, 4 - latF)); if (!inCutie(pus, 4)) return null;
  const set = new Set(pus), toate = SH(toateSeg(4)); let k = R(8, 11);
  for (const s of toate) { if (k <= 0) break; if (!set.has(s)) { set.add(s); k-- } }
  return [...set];
}
const desenFig = (S, z, lbl, px) => svg(4 * z + 8, 4 * z + 8, S.map(s => { const [a, b, c, d] = segPct(s); return `<line x1="${a * z + 4}" y1="${b * z + 4}" x2="${c * z + 4}" y2="${d * z + 4}" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>` }).join(""), lbl, px);
const genAscunse = sigur(() => {
  const F = formaAscunsa(); if (!F) return null; const f0 = normF(F);
  const cor = complexa(f0); if (!cor || !contine(cor, f0)) return null;
  const vari = [oglindaF(f0), rotF(f0), rotF(rotF(f0)), normF(f0.slice(1))].filter(v => !eq(v, f0));
  const dis = [];
  for (let t = 0; t < 60 && dis.length < 3; t++) { const v = PK(vari), c = complexa(v.length >= 3 ? v : f0.slice(1)); if (c && !contine(c, f0)) dis.push(c) }
  if (dis.length < 3) return null;
  const v = variante(cor, dis, 4, x => [...x].sort().join("|")); if (!v) return null;
  const lat = Math.max(...f0.map(s => Math.max(...segPct(s))));
  return { q: "În care figură se ascunde forma din model, cu aceeași mărime și orientare (fără rotire sau oglindire)?", model: desenFig(f0, 26, "forma de căutat", 34 + lat * 26), o: v.o.map((S, i) => desenFig(S, 26, "figura " + (i + 1), 104)), a: v.a, ex: "Forma apare întreagă doar într-o figură. În celelalte se află variante apropiate: oglindită, rotită sau cu o linie lipsă." };
});

/* ---------- 13. Ceasuri ---------- */
const hm = m => { m = ((m % 720) + 720) % 720; const h = Math.floor(m / 60) || 12, mm = m % 60; return h + ":" + String(mm).padStart(2, "0") };
function ceas(m, oglinda) {
  const h = (m / 60) % 12, mi = m % 60, aH = h * 30 + mi * .5, aM = mi * 6, c = 50;
  let g = `<circle cx="${c}" cy="${c}" r="46" fill="none" stroke="currentColor" stroke-width="2.5"/>`;
  for (let i = 0; i < 60; i++) { const a = i * 6 * Math.PI / 180, r1 = i % 5 ? 42 : 37; g += `<line x1="${(c + r1 * Math.sin(a)).toFixed(1)}" y1="${(c - r1 * Math.cos(a)).toFixed(1)}" x2="${(c + 45 * Math.sin(a)).toFixed(1)}" y2="${(c - 45 * Math.cos(a)).toFixed(1)}" stroke="currentColor" stroke-width="${i % 5 ? 1 : 2.4}"/>` }
  g += `<polygon points="${c - 4},10 ${c + 4},10 ${c},16" fill="currentColor"/>`;
  const ac = (a, L, w) => `<line x1="${c}" y1="${c}" x2="${(c + L * Math.sin(a * Math.PI / 180)).toFixed(1)}" y2="${(c - L * Math.cos(a * Math.PI / 180)).toFixed(1)}" stroke="currentColor" stroke-width="${w}" stroke-linecap="round"/>`;
  g += ac(aH, 24, 5) + ac(aM, 36, 2.6) + `<circle cx="${c}" cy="${c}" r="3" fill="currentColor"/>`;
  return svg(100, 100, oglinda ? `<g transform="translate(100 0) scale(-1 1)">${g}</g>` : g, oglinda ? "ceas văzut în oglindă" : "ceas", 130);
}
const genCeas = sigur((ctx, i, niv) => {
  const t = niv ? [0, 3, 1, 2, 2][niv - 1] : R(0, 3), m = R(0, 143) * 5;
  if (t === 0) { // citire
    const h = Math.floor(m / 60) % 12, mi = m % 60, inv = (Math.round(mi / 5) % 12) * 60 + (h * 5 % 60);
    const v = variante(hm(m), [hm(inv), hm(m + 60), hm(m - 60), hm(m + 5), hm(m - 5), hm(m + 30)].filter(x => x !== hm(m)), 4); if (!v) return null;
    return { q: "Ce oră arată ceasul? (Triunghiul marchează ora 12.)", model: ceas(m), o: v.o, a: v.a, text: 1, ex: `Arată ${hm(m)}. Acul mic, cel scurt, arată ora și se află deja spre ora următoare pe măsură ce trec minutele; acul lung arată minutele.` };
  }
  if (t === 1) { // oglindă: imaginea arată ora 12:00 − t
    const vazut = 720 - m;
    const v = variante(hm(m), [hm(vazut), hm(m + 60), hm(m - 60), hm(vazut + 30), hm(m + 30)].filter(x => x !== hm(m)), 4); if (!v || hm(vazut) === hm(m)) return null;
    return { q: "Ceasul de mai jos e văzut într-o oglindă. Ce oră este de fapt?", model: ceas(m, true), o: v.o, a: v.a, text: 1, ex: `În oglindă pare ${hm(vazut)}; ora reală este 12:00 minus ce vezi, adică ${hm(m)}.` };
  }
  if (t === 2) { // unghiul dintre ace
    const h = Math.floor(m / 60) % 12, mi = m % 60; let u = Math.abs(30 * h - 5.5 * mi); if (u > 180) u = 360 - u;
    let fals = Math.abs(30 * h - 6 * mi); if (fals > 180) fals = 360 - fals;
    const cand = [fals, u + 30, u - 30, u + 15, u - 15, 360 - u].filter(x => x >= 0 && x <= 360 && x !== u);
    const v = variante(u, cand, 4); if (!v) return null; const f = x => (Number.isInteger(x) ? x : x.toFixed(1).replace(".", ",")) + "°";
    return { q: `Ce unghi (cel mic) fac acele ceasului la ora ${hm(m)}?`, model: ceas(m), o: v.o.map(f), a: v.a, text: 1, ex: `Acul de minute: ${mi} × 6° = ${mi * 6}°. Acul de ore: ${h} × 30° + ${mi} × 0,5° = ${f(h * 30 + mi * .5)}. Diferența (cea mică): ${f(u)}. Greșeala frecventă: uiți că acul de ore se mișcă și el (${f(fals)}).` };
  }
  const plus = R(5, 40) * 5; // adunare
  const v = variante(hm(m + plus), [hm(m + plus + 60), hm(m + plus - 60), hm(m + plus + 10), hm(m + plus - 10), hm(m - plus)].filter(x => x !== hm(m + plus)), 4); if (!v) return null;
  return { q: `Ce oră va arăta ceasul peste ${Math.floor(plus / 60) ? Math.floor(plus / 60) + " h " : ""}${plus % 60 ? plus % 60 + " min" : ""}?`, model: ceas(m), o: v.o, a: v.a, text: 1, ex: `Ceasul arată ${hm(m)}; ${hm(m)} + ${Math.floor(plus / 60)} h ${plus % 60} min = ${hm(m + plus)} (pe cadranul de 12 ore).` };
});

/* ---------- 14. Secțiuni prin corpuri ---------- */
const V3 = { sub: (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], add: (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]], mul: (a, k) => a.map(x => x * k), dot: (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], cross: (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], len: a => Math.hypot(...a) };
V3.norm = a => V3.mul(a, 1 / V3.len(a));
const inel = (r, z, n = 64) => Array.from({ length: n }, (_, i) => [r * Math.cos(2 * Math.PI * i / n), r * Math.sin(2 * Math.PI * i / n), z]);
function corp(tip) { // {v:[puncte], e:[[i,j]], desen:{linii}} ; corpurile curbe sunt aproximate cu 64 de laturi
  const v = [], e = [], add = p => v.push(p) - 1;
  if (tip === "cub") { for (const x of [-1, 1]) for (const y of [-1, 1]) for (const z of [-1, 1]) add([x, y, z]); for (let i = 0; i < 8; i++) for (let j = i + 1; j < 8; j++) { const d = V3.sub(v[i], v[j]).filter(x => x !== 0).length; if (d === 1) e.push([i, j]) } }
  if (tip === "piramida") { [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([x, y]) => add([x, y, -1])); const a = add([0, 0, 1]); for (let i = 0; i < 4; i++) e.push([i, (i + 1) % 4], [i, a]) }
  if (tip === "prisma") { const b = [90, 210, 330].map(t => [Math.cos(t * Math.PI / 180), Math.sin(t * Math.PI / 180)]); b.forEach(([x, y]) => add([x, y, -1])); b.forEach(([x, y]) => add([x, y, 1])); for (let i = 0; i < 3; i++) e.push([i, (i + 1) % 3], [3 + i, 3 + (i + 1) % 3], [i, 3 + i]) }
  if (tip === "cilindru" || tip === "trunchi") { const n = 64, r1 = tip === "cilindru" ? .7 : 1, r2 = tip === "trunchi" ? .5 : r1; inel(r1, -1, n).forEach(add); inel(r2, 1, n).forEach(add); for (let i = 0; i < n; i++) e.push([i, (i + 1) % n], [n + i, n + (i + 1) % n], [i, n + i]) }
  if (tip === "con") { const n = 64; inel(1, -1, n).forEach(add); const a = add([0, 0, 1]); for (let i = 0; i < n; i++) e.push([i, (i + 1) % n], [i, a]) }
  return { v, e };
}
function sectiune(c, p0, n) { // poligonul de intersecție cu planul (p0, n), ordonat
  const d = x => V3.dot(V3.sub(x, p0), n), P = [];
  const adauga = q => { if (!P.some(r => V3.len(V3.sub(r, q)) < 1e-6)) P.push(q) };
  c.v.forEach(x => { if (Math.abs(d(x)) < 1e-9) adauga(x) });
  for (const [i, j] of c.e) { const a = d(c.v[i]), b = d(c.v[j]); if (a * b < -1e-18) adauga(V3.add(c.v[i], V3.mul(V3.sub(c.v[j], c.v[i]), a / (a - b)))) }
  if (P.length < 3) return [];
  const g = V3.mul(P.reduce(V3.add, [0, 0, 0]), 1 / P.length), u = V3.norm(V3.sub(P[0], g)), w = V3.cross(n, u);
  return P.map(q => ({ q, t: Math.atan2(V3.dot(V3.sub(q, g), w), V3.dot(V3.sub(q, g), u)) })).sort((a, b) => a.t - b.t).map(o => o.q);
}
function clasifica(P) {
  const n = P.length, L = i => V3.len(V3.sub(P[(i + 1) % n], P[i])), ap = (a, b) => Math.abs(a - b) < 1e-6 * Math.max(1, a, b);
  if (n === 3) return "triunghi"; if (n === 5) return "pentagon"; if (n === 6) return "hexagon";
  if (n === 4) {
    const s = [0, 1, 2, 3].map(L), d1 = V3.len(V3.sub(P[2], P[0])), d2 = V3.len(V3.sub(P[3], P[1]));
    const par = (i, j) => V3.len(V3.cross(V3.sub(P[(i + 1) % 4], P[i]), V3.sub(P[(j + 1) % 4], P[j]))) < 1e-6;
    if (s.every(x => ap(x, s[0])) && ap(d1, d2)) return "pătrat";
    if (ap(s[0], s[2]) && ap(s[1], s[3]) && ap(d1, d2)) return "dreptunghi";
    if (par(0, 2) !== par(1, 3)) return "trapez";
    return "paralelogram";
  }
  if (n >= 12) { const g = V3.mul(P.reduce(V3.add, [0, 0, 0]), 1 / n), r = P.map(q => V3.len(V3.sub(q, g))); return Math.max(...r) / Math.min(...r) < 1.03 ? "cerc" : "elipsă" }
  return "alt";
}
const SECT = [ // corp, punct, normală
  ["cub", [0, 0, .2], [0, 0, 1]], ["cub", [.3, 0, 0], [1, 0, 0]], ["cub", [0, 0, 0], [1, -1, 0]], ["cub", [1, 1, 0], [1, 1, 1]], ["cub", [0, 0, 0], [1, 1, 1]], ["cub", [0, 0, 0], [1, 0, -1]],
  ["piramida", [0, 0, 0], [0, 0, 1]], ["piramida", [0, 0, 0], [0, 1, 0]], ["piramida", [0, .4, 0], [0, 1, 0]],
  ["prisma", [0, 0, .3], [0, 0, 1]], ["prisma", [0, -.2, 0], [0, 1, 0]],
  ["cilindru", [0, 0, .3], [0, 0, 1]], ["cilindru", [0, 0, 0], [0, 1, 0]], ["cilindru", [0, 0, 0], [-.4, 0, 1]],
  ["con", [0, 0, 0], [0, 0, 1]], ["con", [0, 0, 0], [1, 0, 0]], ["con", [0, 0, -.2], [-.3, 0, 1]],
  ["trunchi", [0, 0, 0], [0, 1, 0]], ["trunchi", [0, 0, .2], [0, 0, 1]], ["sfera", [0, 0, .3], [0, 0, 1]], ["sfera", [0, 0, 0], [1, 0, 1]]];
const CORPN = { cub: "cubul", piramida: "piramida cu bază pătrată", prisma: "prisma triunghiulară", cilindru: "cilindrul", con: "conul", trunchi: "trunchiul de con", sfera: "sfera" };
function proiect(p) { const a = 35 * Math.PI / 180, b = 22 * Math.PI / 180, x = p[0] * Math.cos(a) - p[1] * Math.sin(a), y = p[0] * Math.sin(a) + p[1] * Math.cos(a); return [80 + 36 * x, 80 - 36 * (p[2] * Math.cos(b) - y * Math.sin(b))] }
function desenCorp(tip, p0, n) {
  const pl = (pts, at) => `<polyline points="${pts.map(p => proiect(p).map(v => v.toFixed(1)).join(",")).join(" ")}" ${at}/>`, st = 'fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"';
  let g = "";
  // planul de tăiere: dreptunghi mare, translucid
  const N = V3.norm(n), u = V3.norm(Math.abs(N[2]) > .9 ? V3.cross(N, [1, 0, 0]) : V3.cross(N, [0, 0, 1])), w = V3.cross(N, u), k = 1.75;
  const col = [V3.add(V3.add(p0, V3.mul(u, k)), V3.mul(w, k)), V3.add(V3.sub(p0, V3.mul(u, k)), V3.mul(w, k)), V3.sub(V3.sub(p0, V3.mul(u, k)), V3.mul(w, k)), V3.sub(V3.add(p0, V3.mul(u, k)), V3.mul(w, k))];
  if (tip === "sfera") g += `<circle cx="80" cy="80" r="36" ${st}/>` + pl(inel(1, 0, 48).concat([[1, 0, 0]]), st.replace('stroke-width="2"', 'stroke-width="1" stroke-dasharray="3 3"'));
  else if (tip === "cilindru" || tip === "con" || tip === "trunchi") {
    const r1 = tip === "cilindru" ? .7 : 1, r2 = tip === "trunchi" ? .5 : r1, jos = inel(r1, -1, 48), sus = tip === "con" ? null : inel(r2, 1, 48);
    g += pl(jos.concat([jos[0]]), st); if (sus) g += pl(sus.concat([sus[0]]), st);
    const ext = pts => { const s = pts.map(p => proiect(p)[0]); return [s.indexOf(Math.min(...s)), s.indexOf(Math.max(...s))] };
    const [i0, i1] = ext(jos);
    if (tip === "con") g += pl([jos[i0], [0, 0, 1], jos[i1]], st); else g += pl([jos[i0], sus[i0]], st) + pl([jos[i1], sus[i1]], st);
  } else { const c = corp(tip); for (const [i, j] of c.e) g += pl([c.v[i], c.v[j]], st) }
  g += `<polygon points="${col.map(p => proiect(p).map(v => v.toFixed(1)).join(",")).join(" ")}" fill="var(--red,#c0392b)" fill-opacity=".22" stroke="var(--red,#c0392b)" stroke-width="1.5"/>`;
  return svg(160, 160, g, "corp tăiat de un plan", 190);
}
function formaPlana(f) {
  const st = 'fill="currentColor" fill-opacity=".25" stroke="currentColor" stroke-width="2.2"';
  const s = { "cerc": `<circle cx="30" cy="30" r="22" ${st}/>`, "elipsă": `<ellipse cx="30" cy="30" rx="26" ry="14" ${st}/>`, "pătrat": `<rect x="9" y="9" width="42" height="42" ${st}/>`, "dreptunghi": `<rect x="4" y="15" width="52" height="30" ${st}/>`,
    "triunghi": `<polygon points="30,7 54,50 6,50" ${st}/>`, "trapez": `<polygon points="18,14 42,14 55,48 5,48" ${st}/>`, "hexagon": `<polygon points="${Array.from({ length: 6 }, (_, i) => (30 + 24 * Math.cos(i * Math.PI / 3)).toFixed(1) + "," + (30 + 24 * Math.sin(i * Math.PI / 3)).toFixed(1)).join(" ")}" ${st}/>`,
    "pentagon": `<polygon points="${Array.from({ length: 5 }, (_, i) => (30 + 24 * Math.cos(-Math.PI / 2 + i * 2 * Math.PI / 5)).toFixed(1) + "," + (32 + 24 * Math.sin(-Math.PI / 2 + i * 2 * Math.PI / 5)).toFixed(1)).join(" ")}" ${st}/>`, "paralelogram": `<polygon points="16,14 56,14 44,46 4,46" ${st}/>` }[f];
  return `<div style="text-align:center">${svg(60, 60, s, f, 56)}<div style="font-size:13px">${f}</div></div>`;
}
function rezultatSect(tip, p0, n) { return tip === "sfera" ? "cerc" : clasifica(sectiune(corp(tip), p0, n)) }
const greuSect = ([tip, p0, n]) => tip === "sfera" && n[0] ? 2 : eq(n, [0, 0, 1]) ? 1 : n.filter(x => x).length === 1 ? 2 : 3;
const genSectiune = sigur((ctx, i, niv) => { // niv 1: paralel cu baza; 2–3: vertical; 4–5: oblic
  const [tip, p0, n] = PK(niv ? SECT.filter(s => greuSect(s) === [0, 1, 2, 2, 3, 3][niv]) : SECT), f = rezultatSect(tip, p0, n); if (f === "alt" || f === "paralelogram") return null;
  const v = variante(f, ["cerc", "elipsă", "pătrat", "dreptunghi", "triunghi", "trapez", "hexagon", "pentagon"].filter(x => x !== f), 4); if (!v) return null;
  const ex = { cerc: "Orice tăiere paralelă cu baza unui corp rotund (și orice tăiere a sferei) dă un cerc.", "elipsă": "Un plan înclinat care taie corpul rotund fără să atingă baza dă o elipsă.", "pătrat": "Planul e paralel cu o față pătrată, deci secțiunea copiază fața.", dreptunghi: "Planul trece prin axa sau prin două muchii opuse: laturile secțiunii sunt înălțimea și o lățime diferită de ea.", triunghi: "Planul trece prin vârf sau taie doar trei fețe (un colț), deci secțiunea are trei laturi.", trapez: "Planul vertical taie corpul care se îngustează în sus: secțiunea are baza mare jos și baza mică sus.", hexagon: "Planul perpendicular pe diagonala cubului, prin centru, taie toate cele 6 fețe: hexagon regulat.", pentagon: "Planul taie cinci fețe." }[f];
  return { q: `Planul roșu taie ${CORPN[tip]}. Ce formă are secțiunea (fața tăiată)?`, model: desenCorp(tip, p0, n), o: v.o.map(formaPlana), a: v.a, ex };
});

/* nivel implicit (1–5) când testul nu e adaptiv: crește la fiecare 2 itemi */
const NIV = (niv, i) => niv || Math.min(5, 1 + Math.floor((i || 0) / 2));

/* ---------- 15. Traseu pe hartă ---------- */
const LOCURI = ["Poarta", "Corp A", "Corp B", "Vorbitor", "Infirmerie", "Cantina", "Atelier", "Sală sport", "Capelă", "Arhivă", "Garaj", "Curte", "Bucătărie", "Școală"];
const DIRH = [[0, -1], [1, 0], [0, 1], [-1, 0]], DIRHN = ["nord", "est", "sud", "vest"];
function mergi(st, d, pasi, N) { let [x, y] = st; for (const p of pasi) { if (p.t === "D") d = (d + 1) % 4; else if (p.t === "S") d = (d + 3) % 4; else if (p.t === "I") d = (d + 2) % 4; else { x += DIRH[d][0] * p.n; y += DIRH[d][1] * p.n; if (x < 0 || y < 0 || x >= N || y >= N) return null } } return [x, y] }
const genTraseu = sigur((ctx, i, niv) => {
  niv = NIV(niv, i); const N = 5, nr = 2 + niv, st = [R(0, N - 1), R(0, N - 1)], d0 = R(0, 3);
  const pasi = []; for (let k = 0; k < nr; k++) { pasi.push({ t: "F", n: R(1, 2) }); if (k < nr - 1) pasi.push({ t: niv >= 4 && !R(0, 3) ? "I" : PK(["D", "S"]) }) }
  const fin = mergi(st, d0, pasi, N); if (!fin || eq(fin, st)) return null;
  // erorile tipice: dreapta/stânga inversate, ultimul pas greșit, orientarea inițială ignorată (pornit spre nord)
  const inv = pasi.map(p => p.t === "D" ? { t: "S" } : p.t === "S" ? { t: "D" } : p);
  const ult = pasi.map((p, k) => k === pasi.length - 1 ? { t: "F", n: p.n + 1 } : p);
  const err = [mergi(st, d0, inv, N), mergi(st, d0, ult, N), d0 ? mergi(st, 0, pasi, N) : null, mergi(st, (d0 + 1) % 4, pasi, N)].filter(e => e && !eq(e, fin));
  const loc = {}, nume = SH(LOCURI), cheie = p => p[0] + "," + p[1]; let ni = 0;
  loc[cheie(fin)] = nume[ni++]; for (const e of err) if (!loc[cheie(e)] && !eq(e, st)) loc[cheie(e)] = nume[ni++];
  while (ni < 8) { const p = [R(0, N - 1), R(0, N - 1)]; if (!loc[cheie(p)] && !eq(p, st)) loc[cheie(p)] = nume[ni++] }
  const cor = loc[cheie(fin)], dis = err.map(e => loc[cheie(e)]).filter(x => x && x !== cor), alte = Object.values(loc).filter(x => x !== cor && !dis.includes(x));
  const v = variante(cor, [...new Set(dis), ...SH(alte)], 4); if (!v) return null;
  const z = 52; let g = "";
  for (let a = 0; a < N; a++) for (let b = 0; b < N; b++) { const t = loc[a + "," + b]; g += `<rect x="${a * z + 2}" y="${b * z + 20}" width="${z - 4}" height="${z - 4}" rx="4" fill="${t ? "currentColor" : "none"}" fill-opacity="${t ? .14 : 0}" stroke="currentColor" stroke-opacity=".5"/>` + (t ? t.split(" ").map((w, k, A) => `<text x="${a * z + z / 2}" y="${b * z + 20 + z / 2 + 4 + (k - (A.length - 1) / 2) * 11}" font-size="10" text-anchor="middle" fill="currentColor">${E(w)}</text>`).join("") : "") }
  const cx = st[0] * z + z / 2, cy = st[1] * z + 20 + z / 2, rot = d0 * 90;
  g += `<g transform="translate(${cx} ${cy}) rotate(${rot})"><polygon points="0,-17 12,10 0,4 -12,10" fill="var(--red,#c0392b)"/></g><text x="${N * z / 2}" y="13" font-size="12" text-anchor="middle" fill="currentColor">N ↑</text>`;
  const txt = pasi.map(p => p.t === "F" ? "înainte " + p.n : p.t === "D" ? "la dreapta" : p.t === "S" ? "la stânga" : "întoarce-te").join(", ");
  return { q: `Pornești din pătratul cu săgeata roșie, cu fața în direcția săgeții (spre ${DIRHN[d0]}). Urmezi: ${txt}. Unde ajungi? (Un pas = un pătrat; „la dreapta”, „la stânga”, „întoarce-te” schimbă doar direcția.)`, model: svg(N * z, N * z + 22, g, "hartă cu clădiri", 290), o: v.o, a: v.a, text: 1, niv, ex: `Drumul corect se termină la ${cor}. Cele mai frecvente greșeli: inversarea dreptei cu stânga sau pornirea spre nord în loc de direcția săgeții. Ține minte direcția curentă după fiecare viraj.` };
});

/* ---------- 16. Rotire 3D (construcții din cuburi) ---------- */
const ROT24 = (() => { const m = (A, B) => A.map(r => B[0].map((_, j) => r.reduce((s, v, k) => s + v * B[k][j], 0))); const X = [[1, 0, 0], [0, 0, -1], [0, 1, 0]], Y = [[0, 0, 1], [0, 1, 0], [-1, 0, 0]], Z = [[0, -1, 0], [1, 0, 0], [0, 0, 1]]; const L = [[[1, 0, 0], [0, 1, 0], [0, 0, 1]]]; for (let k = 0; k < L.length; k++) for (const G of [X, Y, Z]) { const P = m(G, L[k]); if (!L.some(Q => eq(Q, P))) L.push(P) } return L })();
const aplic = (M, S) => S.map(p => M.map(r => r[0] * p[0] + r[1] * p[1] + r[2] * p[2]));
const norm3 = S => { const mn = [0, 1, 2].map(k => Math.min(...S.map(p => p[k]))); return S.map(p => p.map((v, k) => v - mn[k])).sort((a, b) => a[0] - b[0] || a[1] - b[1] || a[2] - b[2]) };
const canon = S => ROT24.map(M => JSON.stringify(norm3(aplic(M, S)))).sort()[0];
function policub(n) { const S = [[0, 0, 0]], has = p => S.some(q => eq(q, p)); while (S.length < n) { const b = PK(S), d = PK([[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]]), p = [b[0] + d[0], b[1] + d[1], b[2] + d[2]]; if (!has(p)) S.push(p) } return S }
function imagine(S) { // pictare izometrică pe rețeaua triunghiulară: cheie triunghi → fața vizibilă; plus verificarea că fiecare cub se vede
  const T = {}, prop = {}, ord = S.map((p, k) => [p, k]).sort((a, b) => (a[0][0] + a[0][1] + a[0][2]) - (b[0][0] + b[0][1] + b[0][2]));
  const pr = (X, Y, Z) => [X - Z, Y - Z];
  for (const [[x, y, z], k] of ord) {
    const fete = [["s", [[x, y, z + 1], [x + 1, y, z + 1], [x + 1, y + 1, z + 1], [x, y + 1, z + 1]]], ["x", [[x + 1, y, z], [x + 1, y + 1, z], [x + 1, y + 1, z + 1], [x + 1, y, z + 1]]], ["y", [[x, y + 1, z], [x + 1, y + 1, z], [x + 1, y + 1, z + 1], [x, y + 1, z + 1]]]];
    for (const [f, c] of fete) {
      const P = c.map(q => pr(...q)), ed = (a, b) => { const d = [b[0] - a[0], b[1] - a[1]]; return [[1, 0], [0, 1], [1, 1], [-1, 0], [0, -1], [-1, -1]].some(e => eq(e, d)) };
      const [a, b, c2, d] = ed(P[0], P[2]) ? [P[0], P[1], P[2], P[3]] : [P[1], P[2], P[3], P[0]];
      const id = f + JSON.stringify(P.slice().sort());
      for (const t of [[a, b, c2], [a, c2, d]]) { const key = JSON.stringify(t.slice().sort()); T[key] = id; prop[key] = k }
    }
  }
  const vaz = new Set(Object.values(prop)); if (vaz.size < S.length) return null;
  const pts = Object.keys(T).flatMap(k => JSON.parse(k)), mu = Math.min(...pts.map(p => p[0])), mv = Math.min(...pts.map(p => p[1]));
  return JSON.stringify(Object.entries(T).map(([k, id]) => JSON.parse(k).map(p => [p[0] - mu, p[1] - mv]).sort() + id.replace(/-?\d+/g, "")).sort()) + "|" + JSON.stringify(Object.keys(T).map(k => JSON.parse(k).map(p => [p[0] - mu, p[1] - mv]).sort()).sort());
}
function desenPolicub(S, px) {
  const a = 15, ax = [a * .866, a * .5], ay = [-a * .866, a * .5], az = [0, -a];
  const P = (X, Y, Z) => [X * ax[0] + Y * ay[0] + Z * az[0], X * ax[1] + Y * ay[1] + Z * az[1]];
  const ord = S.slice().sort((p, q) => (p[0] + p[1] + p[2]) - (q[0] + q[1] + q[2])); let g = "", all = [];
  for (const [x, y, z] of ord) for (const [c, fill] of [[[[x, y, z + 1], [x + 1, y, z + 1], [x + 1, y + 1, z + 1], [x, y + 1, z + 1]], .15], [[[x + 1, y, z], [x + 1, y + 1, z], [x + 1, y + 1, z + 1], [x + 1, y, z + 1]], .45], [[[x, y + 1, z], [x + 1, y + 1, z], [x + 1, y + 1, z + 1], [x, y + 1, z + 1]], .75]]) {
    const pts = c.map(q => P(...q)); all.push(...pts);
    const pp = pts.map(p => p.map(v => v.toFixed(1)).join(",")).join(" ");
    g += `<polygon points="${pp}" fill="var(--bg,#fff)"/><polygon points="${pp}" fill="currentColor" fill-opacity="${fill}" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>`;
  }
  const mx = Math.min(...all.map(p => p[0])) - 4, my = Math.min(...all.map(p => p[1])) - 4, w = Math.max(...all.map(p => p[0])) - mx + 4, h = Math.max(...all.map(p => p[1])) - my + 4;
  return `<svg viewBox="${mx.toFixed(1)} ${my.toFixed(1)} ${w.toFixed(1)} ${h.toFixed(1)}" width="${px}" height="${(px * h / w).toFixed(0)}" role="img" aria-label="construcție din cuburi" style="max-width:100%">${g}</svg>`;
}
const genRot3D = sigur((ctx, i, niv) => {
  niv = NIV(niv, i); const n = 3 + Math.ceil(niv / 2) + (niv >= 5 ? 1 : 0), S = policub(n);
  if (new Set(S.map(p => p[2])).size < 2 || new Set(S.map(p => p[0])).size < 2 || new Set(S.map(p => p[1])).size < 2) return null;
  const C = canon(S), M = S.map(p => [-p[0], p[1], p[2]]); if (canon(M) === C) return null; // forma trebuie să fie chirală
  const imgOrig = new Set(ROT24.map(R0 => imagine(aplic(R0, S))));
  const rot = () => aplic(PK(ROT24), S), model = rot(), im0 = imagine(model); if (!im0) return null;
  let cor = null; for (let t = 0; t < 30 && !cor; t++) { const c = rot(), im = imagine(c); if (im && im !== im0) cor = c } if (!cor) return null;
  // distractori: oglinda rotită (de două ori) și forma cu un cub mutat
  const dis = []; const ok = c => { const im = imagine(c); return im && !imgOrig.has(im) && !dis.some(d => imagine(d) === im) };
  for (let t = 0; t < 40 && dis.length < 2; t++) { const c = aplic(PK(ROT24), M); if (ok(c)) dis.push(c) }
  for (let t = 0; t < 60 && dis.length < 3; t++) { const c = S.slice(), k = R(0, n - 1), b = PK(c), d = PK([[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]]), p = [b[0] + d[0], b[1] + d[1], b[2] + d[2]]; if (c.some(q => eq(q, p))) continue; c.splice(k, 1); c.push(p); const cc = canon(c); if (cc === C || cc === canon(M) || !conex(c)) continue; const r = aplic(PK(ROT24), c); if (ok(r)) dis.push(r) }
  if (dis.length < 3) return null;
  const v = variante(cor, dis, 4, x => imagine(x)); if (!v) return null;
  return { q: "Care variantă este ACEEAȘI construcție ca modelul, doar rotită în spațiu? (Celelalte sunt imaginea ei în oglindă sau o construcție cu un cub mutat.)", model: desenPolicub(model, 130), o: v.o.map(c => desenPolicub(c, 110)), a: v.a, niv, ex: "Urmărește un detaliu asimetric (de exemplu cubul care iese în sus) și unde se află el față de restul construcției. La imaginea în oglindă, stânga și dreapta sunt schimbate, iar nicio rotire nu o aduce peste model." };
});
function conex(S) { const seen = new Set([0]), st = [0]; while (st.length) { const a = S[st.pop()]; S.forEach((b, j) => { if (!seen.has(j) && Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) + Math.abs(a[2] - b[2]) === 1) { seen.add(j); st.push(j) } }) } return seen.size === S.length }

/* ---------- 17. Atenție distributivă ---------- */
const genDistrib = sigur((ctx, i, niv) => {
  niv = NIV(niv, i); const n = 12 + 3 * niv, el = Array.from({ length: n }, () => ({ c: R(1, 9), f: R(0, 1) })); // f: 0 cerc, 1 pătrat
  const reg = PK([{ q: "câte cifre PARE sunt în cercuri și câte cifre IMPARE sunt în pătrate", a: e => !e.f && e.c % 2 === 0, b: e => e.f && e.c % 2 }, { q: "câte cifre MAI MARI DECÂT 5 sunt în pătrate și câte cifre MAI MICI DECÂT 5 sunt în cercuri", a: e => e.f && e.c > 5, b: e => !e.f && e.c < 5 }, { q: "câte cercuri conțin cifra 3 sau 7 și câte pătrate conțin o cifră pară", a: e => !e.f && (e.c === 3 || e.c === 7), b: e => e.f && e.c % 2 === 0 }]);
  const A = el.filter(reg.a).length, B = el.filter(reg.b).length, f = (x, y) => `${x} și ${y}`;
  const v = variante(f(A, B), [f(A + 1, B), f(A, B + 1), f(A - 1, B), f(A, B - 1), f(B, A), f(A + 1, B - 1)].filter(s => !/-/.test(s) && s !== f(A, B)), 4); if (!v) return null;
  const z = 30, perRand = 12, r = Math.ceil(n / perRand); let g = "";
  el.forEach((e, k) => { const x = (k % perRand) * z + z / 2, y = Math.floor(k / perRand) * z + z / 2; g += (e.f ? `<rect x="${x - 12}" y="${y - 12}" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8"/>` : `<circle cx="${x}" cy="${y}" r="12.5" fill="none" stroke="currentColor" stroke-width="1.8"/>`) + `<text x="${x}" y="${y + 5}" font-size="15" text-anchor="middle" fill="currentColor">${e.c}</text>` });
  return { q: `Numără în același timp ${reg.q}.`, model: svg(perRand * z, r * z, g, "cifre în cercuri și pătrate", Math.min(360, perRand * z * 1.05)), o: v.o, a: v.a, text: 1, niv, ex: `Corect: ${A} pentru prima cerință și ${B} pentru a doua. Parcurge rândul o singură dată și ține două numărători în paralel; dacă pierzi șirul, reia, nu ghici.` };
});

/* ---------- 18. Corectură cu regulă ---------- */
const genCorectura = sigur((ctx, i, niv) => {
  niv = NIV(niv, i); const L = ["b", "d", "p", "q"], lung = 12 + 2 * niv, nr = niv >= 3 ? 3 : 2;
  const randuri = Array.from({ length: nr }, () => Array.from({ length: lung }, () => PK(L)).join(""));
  const reg = niv <= 2 ? { t: "Pe rândurile impare (1, 3) se barează literele b și d; pe rândurile pare (2) se barează p și q.", f: (s, r) => [...s].filter(c => r % 2 === 0 ? "bd".includes(c) : "pq".includes(c)).length, gres: (s) => [...s].filter(c => "bd".includes(c)).length }
    : { t: "Se barează litera b, dar numai dacă NU este urmată de d. Pe rândul 2 regula se inversează: se barează d, dar numai dacă NU este precedată de b.", f: (s, r) => r === 1 ? [...s].filter((c, k) => c === "d" && s[k - 1] !== "b").length : [...s].filter((c, k) => c === "b" && s[k + 1] !== "d").length, gres: s => [...s].filter(c => c === "b").length };
  const cor = randuri.reduce((t, s, r) => t + reg.f(s, r), 0), g1 = randuri.reduce((t, s) => t + reg.gres(s), 0);
  const v = variante(cor, [g1, cor + 1, cor - 1, cor + 2, cor - 2].filter(x => x >= 0 && x !== cor), 4); if (!v) return null;
  const model = `<div style="font:500 18px/1.6 ui-monospace,Consolas,monospace;letter-spacing:.1em;color:var(--ink);overflow-x:auto;white-space:nowrap">${randuri.map((s, r) => `<div><span class="muted" style="font-size:13px;letter-spacing:0">${r + 1}.&nbsp;</span>${s}</div>`).join("")}</div>`;
  return { q: `${reg.t} Câte litere trebuie barate în total?`, model, o: v.o.map(String), a: v.a, text: 1, niv, ex: `Total corect: ${cor} (pe rânduri: ${randuri.map((s, r) => reg.f(s, r)).join(" + ")}). Capcana: aplici aceeași regulă pe toate rândurile (ai fi obținut ${g1}). Recitește regula la fiecare schimbare de rând.` };
});

/* ---------- 19. Raționament numeric pe tabele ---------- */
const genEfective = sigur((ctx, i, niv) => {
  niv = NIV(niv, i); const sec = ["Secția 1", "Secția 2", "Secția 3", "Secția 4"], col = ["Tura I", "Tura II", "Tura III"];
  const D = sec.map(() => col.map(() => R(3, 14))), tR = D.map(r => r.reduce((a, b) => a + b, 0)), tC = col.map((_, j) => D.reduce((a, r) => a + r[j], 0)), tot = tR.reduce((a, b) => a + b, 0);
  const s = R(0, 3), s2 = (s + R(1, 3)) % 4, c = R(0, 2); let q, cor, dis, ex;
  if (niv === 1) { q = `Câți agenți sunt în total în ${col[c]}?`; cor = tC[c]; dis = [tC[(c + 1) % 3], tR[s], cor + 1, cor - 2]; ex = `Aduni coloana ${col[c]}: ${D.map(r => r[c]).join(" + ")} = ${cor}.` }
  else if (niv === 2) { q = `Cu câți agenți are ${sec[s]} mai mult (sau mai puțin) decât ${sec[s2]}, pe toate cele trei ture?`; cor = Math.abs(tR[s] - tR[s2]); dis = [Math.abs(D[s][c] - D[s2][c]), cor + 2, cor + 1, tR[s]]; ex = `${sec[s]}: ${tR[s]}; ${sec[s2]}: ${tR[s2]}; diferența: ${cor}.` }
  else if (niv === 3) { const p = Math.round(100 * tR[s] / tot); q = `Ce procent din efectivul total (rotunjit la întreg) lucrează în ${sec[s]}?`; cor = p + "%"; dis = [Math.round(100 * D[s][c] / tC[c]) + "%", (p + 5) + "%", (p - 4) + "%", Math.round(100 / 4) + "%"]; ex = `${tR[s]} din ${tot} = ${(100 * tR[s] / tot).toFixed(1).replace(".", ",")}%, rotunjit ${p}%.` }
  else if (niv === 4) { const m = tC[c] / 4; q = `Care este media agenților pe secție în ${col[c]}?`; cor = m.toFixed(2).replace(/\.?0+$/, "").replace(".", ","); const f = x => x.toFixed(2).replace(/\.?0+$/, "").replace(".", ","); dis = [f(tC[c] / 3), f(m + 1), f(m - .5), f(tR[s] / 3)]; ex = `Total ${col[c]}: ${tC[c]}; împărțit la 4 secții: ${cor}. Capcana: împarți la 3 (numărul turelor).` }
  else { const norma = R(12, 16); const lipsa = D.map(r => Math.max(0, norma - r[c])).reduce((a, b) => a + b, 0); q = `Norma este de ${norma} agenți pe fiecare secție în ${col[c]}. Câți agenți trebuie adăugați în total ca toate secțiile să atingă norma (nu se mută agenți între secții)?`; cor = lipsa; dis = [Math.max(0, norma * 4 - tC[c]), lipsa + 1, lipsa - 1, lipsa + 3]; ex = `Pe secții lipsesc: ${D.map(r => Math.max(0, norma - r[c])).join(" + ")} = ${lipsa}. Capcana: scazi totalul din 4 × ${norma} (${norma * 4 - tC[c]}), adică presupui că surplusul unei secții acoperă lipsa alteia.` }
  const v = variante(String(cor), dis.map(String).filter(x => x !== String(cor) && !/^-/.test(x)), 4); if (!v) return null;
  const th = 'style="border:1px solid var(--line);padding:4px 10px;text-align:right"';
  const model = `<table style="border-collapse:collapse;color:var(--ink);font-variant-numeric:tabular-nums;font-size:15px"><tr><th ${th}>Agenți</th>${col.map(x => `<th ${th}>${x}</th>`).join("")}</tr>${D.map((r, k) => `<tr><th ${th}>${sec[k]}</th>${r.map(x => `<td ${th}>${x}</td>`).join("")}</tr>`).join("")}</table>`;
  return { q, model, o: v.o, a: v.a, text: 1, niv, ex };
});

/* ---------- 21. Memoria cifrelor (șir afișat cifră cu cifră, apoi redat direct, invers sau ordonat) ---------- */
const genCifre = sigur((ctx, i, niv) => {
  niv = NIV(niv, i); const lung = 3 + niv, d = [];
  while (d.length < lung) { const c = R(1, 9); if (c !== d[d.length - 1]) d.push(c) }
  const mod = niv <= 2 ? (i % 2 ? "invers" : "direct") : niv >= 5 && i % 2 ? "crescator" : "invers";
  const tr = { direct: x => x, invers: x => x.slice().reverse(), crescator: x => x.slice().sort((a, b) => a - b) }, f = x => x.join(" ");
  const cor = tr[mod](d), cand = [];
  for (let k = 0; k < cor.length - 1; k++) { const x = cor.slice(); [x[k], x[k + 1]] = [x[k + 1], x[k]]; cand.push(x) }
  if (mod !== "direct") cand.push(d.slice()); if (mod !== "invers") cand.push(d.slice().reverse());
  for (let k = 0; k < 3; k++) { const x = cor.slice(), j = R(0, x.length - 1); x[j] = (x[j] % 9) + 1; cand.push(x) }
  const v = variante(f(cor), SH(cand.map(f)).filter(s => s !== f(cor)), 4); if (!v) return null;
  const cer = { direct: "în aceeași ordine", invers: "în ordine INVERSĂ (de la ultima la prima)", crescator: "ordonate CRESCĂTOR" }[mod];
  const model = `<div class="psiSpan" data-d="${d.map(c => String.fromCharCode(97 + c)).join("")}" style="text-align:center;color:var(--ink)"><div class="spanEcran" style="font:600 56px/1 ui-monospace,Consolas,monospace;min-height:72px;display:flex;align-items:center;justify-content:center">·</div><button type="button" data-span>Arată șirul (o singură dată)</button></div>`;
  return { q: `Apasă butonul: vor apărea ${lung} cifre, pe rând, câte o secundă. Apoi alege șirul ${cer}.`, model, o: v.o, a: v.a, text: 1, niv, scurt: 1, ex: `Șirul a fost ${f(d)}; ${cer} devine ${f(cor)}. Ajută să grupezi cifrele câte 2–3 (ca la un număr de telefon) și să le repeți în gând în timp ce apar.` };
});
document.addEventListener("click", e => {
  const b = e.target.closest && e.target.closest("[data-span]"); if (!b) return;
  const box = b.closest(".psiSpan"), ecr = box.querySelector(".spanEcran"), d = [...box.dataset.d].map(c => c.charCodeAt(0) - 97);
  b.disabled = true; b.textContent = "Urmărește…"; let k = 0;
  const pas = () => { if (!document.body.contains(ecr)) return; if (k >= d.length) { ecr.textContent = "?"; b.textContent = "Șirul s-a încheiat"; return } ecr.textContent = d[k++]; setTimeout(() => { ecr.textContent = ""; setTimeout(pas, 250) }, 850) };
  setTimeout(pas, 400);
});

/* ---------- 22. Timp de reacție (go / no-go) ---------- */
let RT = null;
const RT_N = 30;
function rtStart(el) {
  const tinte = SH(Array.from({ length: RT_N }, (_, k) => k < RT_N * .7)); RT = { el, faza: "run", k: -1, tinte, rez: [], antic: 0, stim: false, t0: 0, tm: 0 };
  el.innerHTML = rtBara() + `<div id="rtZona" role="button" tabindex="0" aria-label="Zona de reacție: atinge când apare cercul verde" style="height:280px;border:2px solid var(--line);border-radius:12px;display:flex;align-items:center;justify-content:center;user-select:none;touch-action:manipulation;cursor:pointer"><span id="rtStim" style="font-size:40px;color:var(--ink)">+</span></div><p class="muted" id="rtInfo" style="text-align:center">Încercarea 0 din ${RT_N}</p>`;
  const z = document.getElementById("rtZona"); z.addEventListener("pointerdown", rtApasa); z.focus();
  rtUrm();
}
const rtBara = () => `<div class="box" style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px"><b>Timp de reacție</b><button class="ghost" id="psiInapoi">Înapoi la exerciții</button></div>`;
function rtUrm() {
  if (!RT || !document.body.contains(RT.el.querySelector("#rtZona"))) { RT = null; return }
  RT.k++; if (RT.k >= RT_N) return rtGata();
  const s = document.getElementById("rtStim"); s.innerHTML = "+"; RT.stim = false; document.getElementById("rtInfo").textContent = `Încercarea ${RT.k + 1} din ${RT_N}`;
  RT.tm = setTimeout(() => {
    if (!RT) return; RT.stim = true; RT.t0 = performance.now(); const t = RT.tinte[RT.k];
    s.innerHTML = t ? `<svg width="120" height="120" viewBox="0 0 120 120" aria-label="cerc verde"><circle cx="60" cy="60" r="52" fill="#2e9e5b"/></svg>` : `<svg width="120" height="120" viewBox="0 0 120 120" aria-label="pătrat roșu"><rect x="10" y="10" width="100" height="100" fill="#c0392b"/></svg>`;
    RT.tm = setTimeout(() => { if (!RT || !RT.stim) return; RT.stim = false; RT.rez.push({ t, rt: null }); s.innerHTML = ""; RT.tm = setTimeout(rtUrm, 350) }, 1000);
  }, 800 + Math.random() * 1600);
}
function rtApasa(e) {
  if (!RT || RT.faza !== "run") return; if (e) e.preventDefault();
  const s = document.getElementById("rtStim");
  if (!RT.stim) { RT.antic++; clearTimeout(RT.tm); s.innerHTML = '<span style="font-size:22px">Prea devreme – așteaptă stimulul</span>'; RT.k--; RT.tm = setTimeout(rtUrm, 900); return }
  RT.stim = false; clearTimeout(RT.tm); const rt = Math.round(performance.now() - RT.t0), t = RT.tinte[RT.k]; RT.rez.push({ t, rt });
  s.innerHTML = t ? `<span style="font-size:22px">${rt} ms</span>` : '<span style="font-size:22px">Greșit: pătratul roșu nu se atinge</span>'; RT.tm = setTimeout(rtUrm, t ? 450 : 900);
}
document.addEventListener("keydown", e => { if (RT && RT.faza === "run" && (e.code === "Space" || e.key === " ")) rtApasa(e) });
function rtGata() {
  const r = RT.rez, hit = r.filter(x => x.t && x.rt !== null), omis = r.filter(x => x.t && x.rt === null).length, fa = r.filter(x => !x.t && x.rt !== null).length, cr = r.filter(x => !x.t && x.rt === null).length;
  const rts = hit.map(x => x.rt).sort((a, b) => a - b), med = rts.length ? rts[Math.floor(rts.length / 2)] : 0;
  const acc = Math.max(0, (hit.length + cr - RT.antic) / RT_N), vit = rts.length ? Math.max(0, Math.min(1, (750 - med) / 450)) : 0, p = Math.round(70 * acc + 30 * vit);
  RT.faza = "gata"; salveazaIst("react", p);
  const h = (ST().S.psi && ST().S.psi.react || []).slice(-8).map(x => x.p).join(" · ");
  RT.el.innerHTML = rtBara() + `<div class="ruled"><p style="margin:0 0 6px"><b>Rezultat: ${p} din 100</b></p>
  <ul style="margin:0"><li>Timp median de reacție la cercul verde: <b>${med ? med + " ms" : "–"}</b>${rts.length ? ` (cel mai rapid ${rts[0]} ms, cel mai lent ${rts[rts.length - 1]} ms)` : ""}</li>
  <li>Cercuri verzi atinse: ${hit.length} din ${hit.length + omis}${omis ? ` (${omis} ratate)` : ""}</li>
  <li>Pătrate roșii atinse greșit: ${fa} din ${fa + cr}</li><li>Apăsări înainte de stimul: ${RT.antic}</li></ul>
  ${h ? `<p class="muted" style="margin:6px 0 0">Încercările tale: ${h}</p>` : ""}</div>
  <p class="muted" style="font-size:14px">Punctajul combină corectitudinea (70%) cu viteza (30%). La o sarcină de alegere ca aceasta, timpii obișnuiți sunt de aproximativ 300–500 ms; valoarea depinde și de telefon sau calculator, deci compară-te cu tine, nu cu alții. Contează mai mult să nu atingi pătratul roșu decât să fii foarte rapid: la testare se urmărește și controlul impulsului.</p>
  <div class="row"><button id="rtNou">Încă o rundă</button><button class="ghost" id="psiInapoi">Înapoi la exerciții</button></div>`;
}
function renderReact(el) {
  if (RT && RT.faza === "run" && el.contains(document.getElementById("rtZona"))) return;
  if (RT) clearTimeout(RT.tm); RT = null;
  el.innerHTML = rtBara() + `<div class="box"><p>Pe ecran apare, la intervale neregulate, fie un <b style="color:#2e9e5b">cerc verde</b>, fie un <b style="color:#c0392b">pătrat roșu</b>.</p><ul><li>La <b>cercul verde</b>: atinge zona (sau apasă Spațiu) cât poți de repede.</li><li>La <b>pătratul roșu</b>: nu face nimic.</li><li>Nu apăsa înainte să apară stimulul.</li></ul><p>${RT_N} de încercări, cam un minut și jumătate. Stai comod și ține degetul aproape de ecran.</p><button id="rtGo">Începe</button></div>`;
}
document.addEventListener("click", e => {
  const t = e.target; if (!t.closest) return;
  if (t.closest("#rtGo") || t.closest("#rtNou")) { const el = t.closest("#psi") || document.getElementById("psi"); rtStart(el); return }
  if (t.closest("#psiInapoi") && RT) { clearTimeout(RT.tm); RT = null }
}, true);

/* ---------- 20. Test adaptiv: următorul item e mai greu după un răspuns corect ---------- */
const ADAPT = [genTraseu, genRot3D, genDistrib, genCorectura, genEfective, genCeas, genMatrice, genVedere, genCuburi, genSectiune, genCifre];
const genAdaptiv = (ctx, i, niv) => { const it = PK(ADAPT)(ctx, i, niv || 2); it.niv = niv || 2; return it };
/* ---------- tipurile de aptitudini (se adaugă la PSI din app.js) ---------- */
const T = {
  mat: { t: "Matrici: ce lipsește", dur: 480, n: 10, gen: genMatrice, d: "Matrice 3×3 cu o căsuță goală. Descoperă regulile pe rânduri și coloane (formă, număr, umplere) și alege figura care lipsește.", grup: "fig" },
  sfig: { t: "Șirul de figuri", dur: 360, n: 10, gen: genSirFig, d: "Cinci figuri care se schimbă după o regulă (poziție, rotire, număr). Alege a șasea.", grup: "fig" },
  ved: { t: "Cuburi văzute din unghiuri", dur: 480, n: 10, gen: genVedere, d: "O construcție din cuburi desenată în perspectivă. Alege cum arată văzută din față, din dreapta, din spate sau de sus.", grup: "fig" },
  cub: { t: "Cuburi ascunse", dur: 300, n: 10, gen: genCuburi, d: "Câte cuburi are construcția, inclusiv cele din spate și de dedesubt pe care nu le vezi?", grup: "fig" },
  desf: { t: "Cubul desfășurat", dur: 360, n: 10, gen: genCubDesf, d: "O desfășurare de cub cu figuri. Imaginează-ți plierea și găsește fața opusă celei marcate.", grup: "fig" },
  pies: { t: "Piesa care lipsește", dur: 300, n: 10, gen: genPiesa, d: "Dintr-o imagine simetrică lipsește o bucată. Alege piesa care o completează exact.", grup: "fig" },
  fete: { t: "Fețe: găsește diferența", dur: 180, n: 25, gen: genFete, d: "Patru fețe, trei identice. Găsește-o pe cea diferită, cât mai repede.", grup: "aten" },
  sag: { t: "Săgeți", dur: 120, n: 40, gen: genSageti, d: "Indică direcția săgeții din mijloc. Săgețile din jur încearcă să te încurce.", grup: "aten" },
  tab: { t: "Tabele comparate", dur: 150, n: 30, gen: genTabel, d: "Două coduri: sunt identice sau diferă printr-un caracter (O/0, 8/B, litere inversate)?", grup: "aten" },
  mem: { t: "Memorie vizuală", dur: 180, n: 8, prep: prepMemorie, gen: genMemorie, d: "40 de secunde ca să memorezi 8 figuri într-o grilă, apoi răspunzi ce era în fiecare căsuță.", grup: "aten" },
  cuv: { t: "Cuvântul care nu se potrivește", dur: 300, n: 15, gen: dinBanca("cuvant", "cuvant"), d: "Cinci cuvinte, unul nu se potrivește după o regulă (categorie, sens, formă).", grup: "verb" },
  asc: { t: "Figuri ascunse", dur: 300, n: 10, gen: genAscunse, d: "O formă simplă și patru figuri încâlcite. Găsește figura în care forma apare întreagă, cu aceeași mărime și orientare.", grup: "fig" },
  ceas: { t: "Ceasuri", dur: 360, n: 12, gen: genCeas, d: "Citește ora pe cadran fără cifre, ora reală a unui ceas văzut în oglindă, unghiul dintre ace și ora de peste un interval.", grup: "fig" },
  sect: { t: "Secțiuni prin corpuri", dur: 300, n: 10, gen: genSectiune, d: "Un corp (cub, piramidă, prismă, cilindru, con, sferă) tăiat de un plan. Ce formă are fața tăiată?", grup: "fig" },
  traseu: { t: "Traseu pe hartă", dur: 360, n: 10, gen: genTraseu, d: "O hartă a unui penitenciar și o succesiune de instrucțiuni (înainte, la dreapta, la stânga). Unde ajungi?", grup: "fig" },
  rot3d: { t: "Rotire 3D", dur: 360, n: 10, gen: genRot3D, d: "O construcție din cuburi și patru variante: doar una e aceeași construcție rotită; celelalte sunt imaginea în oglindă sau au un cub mutat.", grup: "fig" },
  distr: { t: "Atenție distributivă", dur: 300, n: 10, gen: genDistrib, d: "Cifre în cercuri și pătrate. Ții două numărători în paralel, după două reguli diferite.", grup: "aten" },
  corect: { t: "Corectură cu regulă", dur: 300, n: 10, gen: genCorectura, d: "Rânduri de litere b, d, p, q și o regulă de barare care se schimbă de la un rând la altul. Câte litere se barează?", grup: "aten" },
  efect: { t: "Tabele de efective", dur: 420, n: 10, gen: genEfective, d: "Un tabel cu agenți pe secții și ture: totaluri, diferențe, procente, medii și completarea normei.", grup: "num" },
  cifre: { t: "Memoria cifrelor", dur: 360, n: 10, gen: genCifre, d: "Cifre afișate pe rând, câte o secundă. Le alegi în aceeași ordine, invers sau ordonate; șirurile cresc de la 4 la 8 cifre.", grup: "aten" },
  react: { t: "Timp de reacție", dur: 0, render: renderReact, d: "Atingi ecranul la cercul verde și te abții la pătratul roșu. Măsoară viteza și controlul impulsului (30 de încercări).", grup: "aten" },
  adapt: { t: "Test adaptiv (mixt)", dur: 720, n: 15, gen: genAdaptiv, adapt: true, d: "Itemi amestecați (matrici, cuburi, secțiuni, hartă, rotire 3D, atenție, corectură, tabele, ceasuri, cifre). După un răspuns corect urmează un item mai greu, după unul greșit, unul mai ușor. Răspunsul nu se mai poate schimba.", grup: "num" },
  prop: { t: "Propoziția corectă", dur: 300, n: 12, gen: dinBanca("propozitie", "propozitie"), d: "Patru variante ale aceleiași propoziții: doar una este corectă gramatical și ortografic.", grup: "verb" }
};

/* ================= chestionare și situații ================= */
const BANDA = p => p < 35 ? "scăzut" : p > 65 ? "ridicat" : "mediu";
const C = () => (window.PSIHO_BANCA && window.PSIHO_BANCA.chestionare) || [];
const chById = id => C().find(c => c.id === id);
let PQ = null; // {id, r:{}, gata}

function scorChest(c, r) {
  const sc = c.scala, out = {}, pr = {};
  for (const s of c.scale) out[s.id] = { s, sum: 0, min: 0, max: 0, n: 0, poz: 0, neg: 0 };
  if (sc.tip === "variante") { const nr = c.itemi.filter((_, i) => r[i] !== undefined).length || 1; c.itemi.forEach((it, i) => { if (r[i] !== undefined && it.o[r[i]]) out[it.o[r[i]].s].sum++ }); for (const o of Object.values(out)) o.p = Math.round(100 * o.sum / nr); return { sc: out, perechi: 0, inc: 0 } }
  c.itemi.forEach((it, i) => {
    const o = out[it.s]; if (!o) return; const v = r[i];
    if (sc.tip === "likert") { o.min += sc.min; o.max += sc.max; if (v !== undefined) { const x = it.inv ? sc.max + sc.min - v : v; o.sum += x; o.n++; if (it.pereche) (pr[it.pereche] = pr[it.pereche] || []).push((x - sc.min) / (sc.max - sc.min)) } else o.sum += (sc.min + sc.max) / 2 }
    if (sc.tip === "af") { o.max += 1; if (v !== undefined) { const x = (v === 0) !== !!it.inv ? 1 : 0; o.sum += x; o.n++; if (it.pereche) (pr[it.pereche] = pr[it.pereche] || []).push(x) } }
    if (sc.tip === "alege" && r[i]) { it.sens > 0 ? o.poz++ : o.neg++ }
    if (sc.tip === "dublu10") { const a = r[i] || {}; o.eu = a.eu; o.col = a.col }
  });
  for (const o of Object.values(out)) o.p = o.max > o.min ? Math.round(100 * (o.sum - o.min) / (o.max - o.min)) : 0;
  const per = Object.values(pr).filter(l => l.length === 2), inc = per.filter(([a, b]) => Math.abs(a - b) >= (sc.tip === "af" ? 1 : .5)).length;
  return { sc: out, perechi: per.length, inc };
}
function profilChest(c, r) {
  const { sc, perechi, inc } = scorChest(c, r), t = c.scala.tip, riscuri = [];
  let h = "";
  if (t === "dublu10") {
    h += `<div class="scroll"><table class="stack"><thead><tr><th>Competența</th><th>Eu</th><th>Colegii</th><th>Ce înseamnă</th></tr></thead><tbody>`;
    for (const o of Object.values(sc)) { const d = (o.eu || 0) - (o.col || 0); let m = Math.abs(d) < 3 ? "Te vezi cam cum crezi că te văd ceilalți." : d > 0 ? "Te vezi mult mai bine decât crezi că te văd colegii: întreabă-i concret și caută exemple." : "Te subevaluezi față de cum crezi că te văd colegii: poate e o resursă pe care n-o folosești."; if (o.eu && o.eu <= 4) m += " Notă mică: merită un plan de dezvoltare."; h += `<tr><td><b>${E(o.s.t)}</b><br><span class="muted" style="font-size:14px">${E(o.s.d)}</span></td><td class="n">${o.eu ?? "–"}</td><td class="n">${o.col ?? "–"}</td><td>${m}</td></tr>`; if (Math.abs(d) >= 4) riscuri.push(`${o.s.t}: diferență mare între cum te vezi și cum crezi că te văd colegii (${o.eu} față de ${o.col}). La interviu, autocunoașterea nerealistă atrage atenția.`) }
    h += `</tbody></table></div>`;
  } else {
    for (const o of Object.values(sc)) {
      const s = o.s; let p = o.p, txt, flag = false;
      if (t === "alege") { const net = o.poz - o.neg; p = Math.round(50 + 50 * Math.max(-1, Math.min(1, net / 3))); txt = net > 0 ? s.sus : net < 0 ? s.jos : "Ai ales adjective echilibrate sau niciunul pe această dimensiune."; if (s.risc) flag = s.risc.dir === "jos" ? net <= -2 : net >= 2 }
      else { const b = BANDA(p); txt = b === "ridicat" ? s.sus : b === "scăzut" ? s.jos : "Ești în zona de mijloc, între cei doi poli. Un scor ridicat ar însemna: " + s.sus.charAt(0).toLowerCase() + s.sus.slice(1) + " Un scor scăzut: " + s.jos.charAt(0).toLowerCase() + s.jos.slice(1); if (s.risc) flag = s.risc.dir === "jos" ? p < s.risc.prag : p > s.risc.prag }
      if (flag) riscuri.push((s.validitate ? "Validitate – " : "") + s.t + ": " + s.risc.txt);
      h += `<div class="box" style="margin-bottom:10px${flag ? ";border-color:var(--red,#c0392b)" : ""}"><div class="row" style="justify-content:space-between"><b>${E(s.t)}${s.validitate ? ' <span class="tag t-warn">scală de sinceritate</span>' : ""}</b><span>${t === "alege" ? (o.poz + " pozitive · " + o.neg + " negative") : p + "% · " + BANDA(p)}</span></div><div class="bar"><i style="width:${p}%"></i></div><p style="margin:8px 0 4px">${E(txt)}</p><p class="muted" style="margin:0;font-size:14px">${E(s.d)}</p>${flag ? `<p style="margin:6px 0 0;color:var(--red,#c0392b)"><b>Semnal de risc:</b> ${E(s.risc.txt)}</p>` : ""}</div>`;
    }
    if (perechi) { const pc = Math.round(100 * inc / perechi); h += `<p class="muted">Consecvență: ${perechi - inc} din ${perechi} perechi de afirmații asemănătoare au primit răspunsuri apropiate.</p>`; if (pc >= 40) riscuri.push(`Răspunsuri inconsecvente (${inc} din ${perechi} perechi): ai răspuns diferit la afirmații care spun același lucru. Un protocol inconsecvent poate fi invalidat; citește fiecare afirmație atent și răspunde din experiența reală.`) }
  }
  return { h, riscuri };
}
function rezumatRisc(riscuri) {
  return riscuri.length ? `<div class="warnbox"><b>Semnale de risc (${riscuri.length})</b><ul style="margin:6px 0 0">${riscuri.map(x => `<li>${E(x)}</li>`).join("")}</ul></div>` : `<div class="box"><b>Niciun semnal de risc</b> pe regulile acestui chestionar.</div>`;
}
const AVERT = `<p class="muted" style="font-size:14px">Este un exercițiu de autocunoaștere, nu o evaluare psihologică: itemii sunt originali, iar benzile (sub 35% scăzut, 35–65% mediu, peste 65% ridicat) sunt orientative, fără etaloane standardizate. Răspunde sincer: la testarea reală, scalele de sinceritate și perechile de consecvență detectează răspunsurile „cosmetizate”, iar un protocol invalid te costă mai mult decât o trăsătură mai slabă.</p>`;

function renderChest(el, id) {
  const c = chById(id); if (!c) { el.innerHTML = "<p>Chestionarul nu există.</p>"; return }
  ST().S.psiQ = ST().S.psiQ || {}; if (!PQ || PQ.id !== id) PQ = { id, r: ST().S.psiQ[id] || {}, gata: false };
  const sc = c.scala, n = c.itemi.length, raspunse = c.itemi.filter((_, i) => sc.tip === "dublu10" ? PQ.r[i] && PQ.r[i].eu && PQ.r[i].col : PQ.r[i] !== undefined).length;
  const ales = sc.tip === "alege" ? c.itemi.filter((_, i) => PQ.r[i]).length : 0;
  const bara = `<div class="box" style="position:sticky;top:var(--hh,64px);z-index:3;display:flex;gap:12px;flex-wrap:wrap;align-items:center;justify-content:space-between;margin-bottom:12px"><b>${E(c.t)}</b><span>${sc.tip === "alege" ? `ales: <b>${ales}</b> din ${sc.n}` : `răspunse: <b>${raspunse}</b> din ${n}`}</span>${PQ.gata ? "" : `<button id="pqGata">Vezi profilul</button>`}<button class="ghost" id="psiInapoi">Înapoi</button></div>`;
  if (PQ.gata) {
    const { h, riscuri } = profilChest(c, PQ.r);
    el.innerHTML = bara + `<h2>Profilul tău</h2>${rezumatRisc(riscuri)}${h}${AVERT}<div class="row"><button id="pqReia">Răspunde din nou</button><button class="ghost" id="psiInapoi2">Înapoi la teste</button></div>`;
    return;
  }
  let corp = `<p>${E(c.d)}</p>`;
  if (sc.tip === "likert" || sc.tip === "af") {
    const et = sc.tip === "af" ? sc.et : sc.et, vals = sc.tip === "af" ? [0, 1] : Array.from({ length: sc.max - sc.min + 1 }, (_, i) => sc.min + i);
    corp += c.itemi.map((it, i) => `<div class="art" style="padding:8px 0"><p style="margin:0 0 6px"><b>${i + 1}.</b> ${E(it.q)}</p><div class="row" style="gap:6px">${vals.map((v, j) => `<button class="opt${PQ.r[i] === v ? " sel" : ""}" data-pq="${i}:${v}" aria-pressed="${PQ.r[i] === v}" style="padding:6px 10px;font-size:14px">${sc.tip === "likert" ? `<b>${v}</b> ` : ""}${E(et[j])}</button>`).join("")}</div></div>`).join("");
  } else if (sc.tip === "variante") {
    corp += c.itemi.map((it, i) => `<div class="box" style="margin-bottom:10px"><p style="margin:0 0 8px"><b>${i + 1}.</b> ${E(it.q)}</p>${it.o.map((o, j) => `<button class="opt${PQ.r[i] === j ? " sel" : ""}" data-pq="${i}:${j}" aria-pressed="${PQ.r[i] === j}" style="display:block;width:100%;text-align:left;margin:4px 0">${String.fromCharCode(65 + j)}. ${E(o.t)}</button>`).join("")}</div>`).join("");
  } else if (sc.tip === "dublu10") {
    const sel = (i, k) => `<select data-pd="${i}:${k}" aria-label="${k === "eu" ? "eu" : "colegii"}"><option value="">–</option>${Array.from({ length: 10 }, (_, j) => `<option ${PQ.r[i] && PQ.r[i][k] === j + 1 ? "selected" : ""}>${j + 1}</option>`).join("")}</select>`;
    corp += `<p class="muted">Pentru fiecare competență: cât de bine te descrie (1 = deloc, 10 = perfect), apoi ce notă crezi că ți-ar da colegii.</p>` + c.itemi.map((it, i) => `<div class="art" style="padding:8px 0"><p style="margin:0 0 6px"><b>${i + 1}.</b> ${E(it.q)}</p><div class="row"><label>Eu ${sel(i, "eu")}</label><label>Colegii ${sel(i, "col")}</label></div></div>`).join("");
  } else if (sc.tip === "alege") {
    corp += `<p class="muted">Alege exact ${sc.n} adjective care te descriu cel mai bine.</p><div class="row" style="gap:6px">` + c.itemi.map((it, i) => `<button class="opt${PQ.r[i] ? " sel" : ""}" data-pa="${i}" aria-pressed="${!!PQ.r[i]}" style="padding:6px 12px">${E(it.q)}</button>`).join("") + `</div>`;
  }
  el.innerHTML = bara + corp;
}

/* situații de judecată */
let PS = null;
const COMPN = { integritate: "Integritate", autocontrol: "Autocontrol", siguranta: "Siguranța deținerii", comunicare: "Comunicare", ierarhie: "Ierarhie și reguli", empatie: "Empatie fără complicitate", echipa: "Lucru în echipă", stres: "Gestionarea stresului" };
function renderSit(el) {
  const L = (window.PSIHO_BANCA && window.PSIHO_BANCA.situatii) || [];
  if (!PS) { const pe = {}; L.forEach((s, i) => (pe[s.comp] = pe[s.comp] || []).push(i)); const ales = Object.values(pe).flatMap(l => SH(l).slice(0, 2)); PS = { it: SH(ales).map(i => ({ i, ord: SH([0, 1, 2, 3]) })), r: {}, gata: false } }
  const n = PS.it.length, rasp = Object.keys(PS.r).length;
  const bara = `<div class="box" style="position:sticky;top:var(--hh,64px);z-index:3;display:flex;gap:12px;flex-wrap:wrap;align-items:center;justify-content:space-between;margin-bottom:12px"><b>Situații din penitenciar</b><span>răspunse: <b>${rasp}</b> din ${n}</span>${PS.gata ? "" : `<button id="psGata">Vezi rezultatul</button>`}<button class="ghost" id="psiInapoi">Înapoi</button></div>`;
  if (PS.gata) {
    const pc = {}, riscuri = [];
    PS.it.forEach((x, k) => { const s = L[x.i], o = PS.r[k] !== undefined ? s.o[x.ord[PS.r[k]]] : null; const c = pc[s.comp] = pc[s.comp] || { p: 0, m: 0 }; c.m += 3; c.p += o ? o.p : 0; if (o && o.p === 0 && ["integritate", "siguranta", "autocontrol", "ierarhie"].includes(s.comp)) riscuri.push(`${COMPN[s.comp]}: ai ales o reacție greșită sau periculoasă („${o.t}”). ${o.ex}`) });
    const tot = Object.values(pc).reduce((a, c) => a + c.p, 0), max = Object.values(pc).reduce((a, c) => a + c.m, 0), p = Math.round(100 * tot / max);
    let h = `<h2>Rezultat: ${p}%</h2>${rezumatRisc(riscuri)}<div class="grid">${Object.entries(pc).map(([k, c]) => { const q = Math.round(100 * c.p / c.m); return `<div class="box"><b>${COMPN[k] || k}</b><div class="bar"><i style="width:${q}%"></i></div><span class="muted">${q}% · ${BANDA(q)}</span></div>` }).join("")}</div><h3 style="margin-top:18px">Rezolvări</h3>`;
    h += PS.it.map((x, k) => { const s = L[x.i]; return `<div class="art"><p style="margin:0 0 4px"><b>${k + 1}.</b> ${E(s.caz)} <span class="tag">${COMPN[s.comp] || s.comp}</span></p>${x.ord.map((j, q) => { const o = s.o[j]; return `<p style="margin:2px 0 2px 12px">${PS.r[k] === q ? "<b>☑ " : "☐ "}${E(o.t)}${PS.r[k] === q ? "</b>" : ""} <span class="tag ${o.p === 3 ? "t-ok" : o.p === 0 ? "t-bad" : "t-warn"}">${o.p} p</span><br><span class="muted" style="font-size:14px">${E(o.ex)}</span></p>` }).join("")}</div>` }).join("");
    el.innerHTML = bara + h + `<p class="muted" style="font-size:14px">Punctajele reflectă conduita cerută de lege și de codul deontologic, nu un etalon psihologic.</p><div class="row"><button id="psNou">Alte situații</button><button class="ghost" id="psiInapoi2">Înapoi la teste</button></div>`;
    return;
  }
  el.innerHTML = bara + `<p>Alege reacția pe care ai avea-o cu adevărat. La final vezi punctajul pe competențe și explicația fiecărei variante.</p>` + PS.it.map((x, k) => { const s = L[x.i]; return `<div class="box" style="margin-bottom:10px"><p style="margin:0 0 8px"><b>${k + 1}.</b> ${E(s.caz)}</p><p style="margin:0 0 6px"><b>${E(s.c)}</b></p>${x.ord.map((j, q) => `<button class="opt${PS.r[k] === q ? " sel" : ""}" data-ps="${k}:${q}" aria-pressed="${PS.r[k] === q}" style="display:block;width:100%;text-align:left;margin:4px 0">${String.fromCharCode(65 + q)}. ${E(s.o[j].t)}</button>`).join("")}</div>` }).join("");
}

function salveazaIst(k, p) { ST().S.psi = ST().S.psi || {}; (ST().S.psi[k] = ST().S.psi[k] || []).push({ t: Date.now(), p }); ST().S.psi[k] = ST().S.psi[k].slice(-20); ST().save() }
document.addEventListener("click", e => {
  const el = document.getElementById("psi"); if (!el) return;
  const t = e.target;
  const pq = t.closest("[data-pq]"); if (pq && PQ) { const [i, v] = pq.dataset.pq.split(":").map(Number); PQ.r[i] = v; ST().S.psiQ[PQ.id] = PQ.r; ST().save(); pq.parentElement.querySelectorAll("[data-pq]").forEach(b => { const on = b === pq; b.classList.toggle("sel", on); b.setAttribute("aria-pressed", on) }); const c = chById(PQ.id); const sp = el.querySelector(".box span b"); if (sp) sp.textContent = c.itemi.filter((_, j) => PQ.r[j] !== undefined).length; return }
  const pa = t.closest("[data-pa]"); if (pa && PQ) { const c = chById(PQ.id), i = +pa.dataset.pa; if (!PQ.r[i] && c.itemi.filter((_, j) => PQ.r[j]).length >= c.scala.n) { alert(`Poți alege cel mult ${c.scala.n} adjective. Deselectează unul întâi.`); return } PQ.r[i] = PQ.r[i] ? 0 : 1; ST().S.psiQ[PQ.id] = PQ.r; ST().save(); renderChest(el, PQ.id); return }
  if (t.closest("#pqGata") && PQ) { const c = chById(PQ.id), sc = c.scala; const lipsa = sc.tip === "alege" ? sc.n - c.itemi.filter((_, j) => PQ.r[j]).length : c.itemi.filter((_, i) => sc.tip === "dublu10" ? !(PQ.r[i] && PQ.r[i].eu && PQ.r[i].col) : PQ.r[i] === undefined).length; if (lipsa > 0 && !confirm(sc.tip === "alege" ? `Mai ai de ales ${lipsa} adjective. Vezi profilul oricum?` : `Ai ${lipsa} itemi fără răspuns (se socotesc la mijlocul scalei). Vezi profilul oricum?`)) return; PQ.gata = true; const r = profilChest(c, PQ.r); salveazaIst(PQ.id, r.riscuri.length); renderChest(el, PQ.id); window.scrollTo(0, 0); return }
  if (t.closest("#pqReia") && PQ) { if (!confirm("Ștergi răspunsurile și o iei de la capăt?")) return; ST().S.psiQ[PQ.id] = {}; PQ = null; ST().save(); renderChest(el, window.__psiK); return }
  const ps = t.closest("[data-ps]"); if (ps && PS) { const [k, q] = ps.dataset.ps.split(":").map(Number); PS.r[k] = q; ps.parentElement.querySelectorAll("[data-ps]").forEach(b => { const on = b === ps; b.classList.toggle("sel", on); b.setAttribute("aria-pressed", on) }); const sp = el.querySelector(".box span b"); if (sp) sp.textContent = Object.keys(PS.r).length; return }
  if (t.closest("#psGata") && PS) { const lipsa = PS.it.length - Object.keys(PS.r).length; if (lipsa && !confirm(`Ai ${lipsa} situații fără răspuns. Vezi rezultatul oricum?`)) return; PS.gata = true; renderSit(el); window.scrollTo(0, 0); return }
  if (t.closest("#psNou")) { PS = null; renderSit(el); window.scrollTo(0, 0); return }
  if (t.closest("#psiInapoi2")) { const b = document.getElementById("psiInapoi"); if (b) b.click(); return }
});
document.addEventListener("change", e => { const d = e.target.closest && e.target.closest("[data-pd]"); if (!d || !PQ) return; const [i, k] = d.dataset.pd.split(":"); PQ.r[i] = PQ.r[i] || {}; PQ.r[i][k] = d.value ? +d.value : undefined; ST().S.psiQ[PQ.id] = PQ.r; ST().save() });

/* chestionarele devin tipuri PSI fără cronometru */
for (const c of C()) T["q_" + c.id] = { t: c.t, d: c.d, dur: 0, chest: c.id, grup: "pers" };
T.sit = { t: "Situații din penitenciar", d: "16 situații reale din muncă (corupere, provocări, colegi, ierarhie, incidente), câte 4 reacții. Primești punctaj pe 8 competențe și explicația fiecărei variante.", dur: 0, sit: 1, grup: "pers" };
window.PSIHO_TIPURI = T;
window.PSIHO = { renderChest: (el, k) => { window.__psiK = k; renderChest(el, k) }, renderSit, resetChest: () => { PQ = null }, resetSit: () => { PS = null },
  _test: { genCifre, greuSect, genTraseu, genRot3D, genDistrib, genCorectura, genEfective, genAdaptiv, canon, imagine, ROT24, ADAPT, genAscunse, genCeas, genSectiune, contine, normF, corp, sectiune, clasifica, rezultatSect, SECT, genMatrice, genSirFig, genVedere, genCuburi, genCubDesf, genPiesa, genFete, genSageti, genTabel, prepMemorie, genMemorie, pliaza, RETELE, hartaCub, vedere, scorChest, profilChest } };
})();
