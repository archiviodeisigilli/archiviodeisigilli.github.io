/* Il custode delle regole: progressi, porte, carte, frasi segrete */
{
const A = window.ARCHIVIO, S = window.SIGILLI, $ = i => document.getElementById(i);
const CHIAVE = "archivio-dei-sigilli-1";
const FALDONI = A.faldoni || [], STANZINI = A.stanzini || [], REPERTI = STANZINI.find(p => p.oggetti);
const tutte = A.porte.flatMap(p => p.carte), daTavolo = tutte.filter(c => c.stato === "aperta" && !c.festa);   // le carte di festa non servono per aprire le porte
const leggibili = [...daTavolo, ...FALDONI.flatMap(f => f.carte)];                                              // quelle legate nei faldoni contano, ma l'Ultima Porta chiede solo quelle sui tavoli
const azDi = p => p.az ?? p.posto * 45;
const RIDOTTO = matchMedia("(prefers-reduced-motion:reduce)").matches;

/* ---------------- memoria ---------------- */
const m = { lette: [], ms: 0, frasi: {}, viste: [], biglietti: 0, suono: true, custode: false, finita: false, soglie: [], nome: false, visti: [] };
try { Object.assign(m, JSON.parse(localStorage.getItem(CHIAVE) || "{}")); } catch (e) {}
const salva = () => { try { localStorage.setItem(CHIAVE, JSON.stringify(m)); } catch (e) {} };
const segrete = {};                     // carte decifrate in questa visita
const nLette = () => leggibili.filter(c => m.lette.includes(c.id)).length;
const minuti = () => m.ms / 60000;
const nTavolo = () => daTavolo.filter(c => m.lette.includes(c.id)).length;
const servono = p => p.apre.carte === "tutte" ? daTavolo.length : p.apre.carte;
const nFrasi = () => ["I", "II", "III"].filter(k => m.frasi[k]).length;
function aperta(p) {
  if (p.az !== undefined) return true;
  if (p.ultima) return m.finita;
  return m.custode || (nLette() >= servono(p) && minuti() >= p.apre.minuti);
}
const prontaUltima = () => m.custode ? nFrasi() === 3 : nTavolo() >= daTavolo.length && minuti() >= A.porte.at(-1).apre.minuti && nFrasi() === 3;

/* ---------------- i faldoni: si slegano leggendo ---------------- */
const letta = c => m.lette.includes(c.id), diPorta = p => FALDONI.filter(f => f.porta === p.id);
const lette = f => f.carte.filter(letta).length;
function slegato(f) {
  if (m.custode || lette(f)) return true; const p = A.porte.find(q => q.id === f.porta), L = diPorta(p), i = L.indexOf(f);
  return i ? lette(L[i - 1]) >= 5 : p.carte.every(c => c.stato !== "aperta" || c.festa || letta(c));
}

/* ---------------- i giorni di festa ---------------- */
let prova = null;                       // il custode può guardare la sala com'è in un giorno di festa
const giornoN = d => (d.getMonth() + 1) * 100 + d.getDate();
const festa = () => prova ? A.feste.find(f => f.id === prova) : A.feste.find(f => { const g = giornoN(new Date()); return g >= f.da && g <= f.a; });
const esposta = c => !c.festa || m.lette.includes(c.id) || festa()?.id === c.festa;
const laFesta = c => A.feste.find(f => f.id === c.festa);
function mancano(f) { const o = new Date(), g = new Date(o.getFullYear(), o.getMonth(), o.getDate()), q = a => new Date(a, Math.floor(f.da / 100) - 1, f.da % 100); let d = q(g.getFullYear()); if (d < g) d = q(g.getFullYear() + 1); return Math.round((d - g) / 864e5); }
/* nei Giorni Taciuti i nomi dei vivi non si dicono, nemmeno sulle carte */
const taci = (t, titolo) => { const f = festa(); if (!f?.tace) return t; const r = new RegExp(f.tace.join("|"), "g"); return titolo ? (new RegExp(f.tace.join("|")).test(t) ? "Nome taciuto" : t) : t.replace(r, '<span class="abraso">taciuto</span>'); };

/* ---------------- frasi e cifre ---------------- */
const norm = t => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
const da64 = t => Uint8Array.from(atob(t), c => c.charCodeAt(0));
async function apriCera(frase, q) {
  if (!(window.crypto && crypto.subtle)) throw new Error("senza-cifra");
  const k0 = await crypto.subtle.importKey("raw", new TextEncoder().encode(norm(frase)), "PBKDF2", false, ["deriveKey"]);
  const k = await crypto.subtle.deriveKey({ name: "PBKDF2", salt: da64(q.s), iterations: S.giri, hash: "SHA-256" }, k0, { name: "AES-GCM", length: 256 }, false, ["decrypt"]);
  try { return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: "AES-GCM", iv: da64(q.v) }, k, da64(q.d)))); }
  catch (e) { return null; }
}
async function decifraTutto() {
  for (const k of ["I", "II", "III"]) if (m.frasi[k] && !segrete[k]) try { segrete[k] = await apriCera(m.frasi[k], S[k]); if (!segrete[k]) { delete m.frasi[k]; salva(); } } catch (e) {}   // una frase cambiata nel frattempo non vale piu'
}
/* segnalibro: carte lette + minuti, in un codice corto da ricopiare su un altro dispositivo */
const ORD = A.ordine;                  // elenco fisso: le carte nuove vanno in fondo, cosi' i vecchi segnalibri restano validi
const somma = t => [...t].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 1291, 7).toString(36).padStart(2, "0");
function segnalibro() {
  const bit = ORD.reduce((n, id, i) => m.lette.includes(id) ? n | 1n << BigInt(i) : n, 0n);
  const t = bit.toString(36) + "-" + Math.floor(minuti()).toString(36); return (t + "-" + somma(t)).toUpperCase();
}
const da36 = t => [...t].reduce((n, c) => n * 36n + BigInt(parseInt(c, 36)), 0n);
function leggiSegnalibro(t) {
  const q = t.trim().toLowerCase().replace(/\s+/g, "").match(/^([0-9a-z]{1,60})-([0-9a-z]{1,4})-([0-9a-z]{2,3})$/); if (!q || somma(q[1] + "-" + q[2]) !== q[3]) return false;
  const bit = da36(q[1]); ORD.forEach((id, i) => { if (bit >> BigInt(i) & 1n && !m.lette.includes(id)) m.lette.push(id); });
  m.ms = Math.max(m.ms, parseInt(q[2], 36) * 60000); return true;
}
/* una sola bocca per tutto: frasi dei libri, segnalibri, parola del custode */
async function pronuncia(testo) {
  if (!norm(testo)) return { dice: "" };
  if (leggiSegnalibro(testo)) { salva(); controlla(); return { ok: "segnalibro", dice: "Riconosco il segno. Riprendi da dove eri." }; }
  try {
    for (const k of ["I", "II", "III"]) {
      const c = await apriCera(testo, S[k]); if (!c) continue;
      const nuova = !m.frasi[k]; m.frasi[k] = norm(testo); segrete[k] = c; salva(); SUONI.cera(); luci(); tende();
      return { ok: k, dice: nuova ? `La frase del ${A.frasi[k]}. La cera ha ceduto.` : "Questa la conosco già." };
    }
    if (await apriCera(testo, S.custode)) { m.custode = true; salva(); luci(); tende(); return { ok: "custode", dice: "Bentornato, Scrivano. Le porte sono tue." }; }
  } catch (e) { return { dice: "Questo browser non sa aprire la cera. Prova da un altro." }; }
  SUONI.chiusa(); return { dice: "Nessuna porta si è mossa. Controlla le parole, una per una." };
}
function moduloFrase(etichetta, esempio, dopo) {
  const f = document.createElement("form"); f.className = "frase"; const id = "fr-" + Math.random().toString(36).slice(2, 7);
  f.innerHTML = `<label for="${id}"></label><input id="${id}" autocomplete="off" autocapitalize="sentences" spellcheck="false" maxlength="120"><button>Pronuncia</button><output for="${id}"></output>`;
  f.querySelector("label").textContent = etichetta; const i = f.querySelector("input"), o = f.querySelector("output"), b = f.querySelector("button"); i.placeholder = esempio;
  f.onsubmit = async e => { e.preventDefault(); b.disabled = true; o.textContent = "…"; await new Promise(r => setTimeout(r, 30)); const r = await pronuncia(i.value); b.disabled = false; o.textContent = r.dice; if (r.ok) { i.value = ""; dopo && dopo(r); } };
  return f;
}

/* ---------------- avvisi ---------------- */
let coda = [], suona = false;
function avvisa(t, durata = 5200) { coda.push([t, durata]); if (!suona) prossimo(); }
function prossimo() {
  const q = coda.shift(), a = $("avviso"); if (!q) { suona = false; return; } suona = true;
  a.textContent = q[0]; a.classList.toggle("su-carta", !!veloAperto()); a.classList.add("si");
  setTimeout(() => { a.classList.remove("si"); setTimeout(prossimo, 900); }, q[1]);
}

/* ---------------- luci e porte ---------------- */
function luci() {
  const L = SALA.luce.meta; L[0] = L[9] = festa()?.luci ?? 1;
  for (const p of A.porte) if (!p.ultima) L[p.posto] = aperta(p) ? 1 : 0;
  L[8] = m.finita ? 2.6 : .10 + .35 * nTavolo() / daTavolo.length + .15 * Math.min(1, minuti() / A.porte.at(-1).apre.minuti) + .55 * nFrasi() + (prontaUltima() ? .5 : 0);
}
let dentro = false;
function controlla() {
  for (const p of A.porte) if (!p.ultima && aperta(p) && !m.viste.includes(p.id)) {
    m.viste.push(p.id); if (dentro) { avvisa(servono(p) || p.apre.minuti ? `Si sono accese due candele. ${p.nome}: ora puoi entrare.` : ""); SUONI.accendi(); }
  }
  coda = coda.filter(q => q[0]);
  while (m.biglietti < A.biglietti.length && minuti() >= A.biglietti[m.biglietti].minuti) { const b = A.biglietti[m.biglietti++]; if (dentro) { avvisa(b.testo, 7600); if (!veloAperto()) passa(); } }
  luci(); tende(); salva();
}
/* il tempo scorre solo a pagina visibile */
let ora = performance.now(), giro = 0;
setInterval(() => {
  const n = performance.now(), d = n - ora; ora = n; if (!dentro || document.hidden) return;
  m.ms += Math.min(d, 1500); if (++giro % 3 === 0) controlla(); if (pannello && giro % 3 === 0) pannello.aggiorna?.();
}, 1000);
addEventListener("pagehide", salva); document.addEventListener("visibilitychange", () => { salva(); ora = performance.now(); });

/* ---------------- la sala: punti da toccare ---------------- */
const punti = {}, box = $("punti"), nav = $("porte");
const metaPorta = p => {
  if (p.carte.some(c => c.festa && c.festa === festa()?.id && !letta(c))) return "oggi c'è una carta in più";
  const n = p.carte.filter(c => c.stato === "aperta" && !c.festa), l = n.filter(letta).length; if (l < n.length) return l ? `${l} di ${n.length} lette` : `${n.length} carte da leggere`;
  const q = diPorta(p).find(f => slegato(f) && lette(f) < f.carte.length); if (q) return `un faldone, ${lette(q)} di ${q.carte.length}`;
  return "tutto letto";
};
const metaStanzino = p => !p.oggetti ? "non ancora pronto" : !m.visti.length ? "dodici oggetti" : m.visti.length >= p.oggetti.length ? "tutti guardati" : `${m.visti.length} di ${p.oggetti.length} guardati`;
for (const p of A.porte) {
  const b = document.createElement("button"); b.className = "punto"; b.innerHTML = "<span></span>"; box.append(b); punti[p.id] = b; b.onclick = () => { if (!mossa) vai(p); };
  const n = document.createElement("button"); n.innerHTML = `<img src="immagini/emblema-${p.posto}.webp" alt="" width="40" height="40">`; n.onclick = () => vai(p); nav.append(n); p.nav = n;
}
/* le due stanze senza porta: un cancello e una tenda */
STANZINI.forEach((p, i) => {
  const b = document.createElement("button"); b.className = "punto stanzino"; b.innerHTML = "<span></span>"; box.append(b); punti[p.id] = b; b.onclick = () => { if (!mossa) vai(p); };
  const n = document.createElement("button"); n.className = "accesa"; n.innerHTML = `<img src="immagini/emblema-${8 + i}.webp" alt="" width="40" height="40">`; n.onclick = () => vai(p); nav.append(n); p.nav = n;
});
const tomo = document.createElement("button"); tomo.className = "punto"; tomo.setAttribute("aria-label", "Il tomo sul leggio: apri il registro"); tomo.onclick = () => { if (!mossa) apriRegistro(); }; box.append(tomo);
/* la cesta che scende dalla biblioteca di sopra porta l'ultima carta arrivata */
const cesta = document.createElement("button"); cesta.className = "punto cesta"; cesta.innerHTML = "<span></span>"; box.append(cesta);
const arrivi = () => A.cesta.map(id => { const f = FALDONI.find(q => q.carte.some(c => c.id === id)), p = A.porte.find(q => f ? q.id === f.porta : q.carte.some(c => c.id === id)); return p && { p, c: (f || p).carte.find(c => c.id === id) }; }).filter(Boolean);
const nellaCesta = () => arrivi().find(q => aperta(q.p) && !m.lette.includes(q.c.id));
cesta.onclick = () => {
  if (mossa || occupata) return; chiudiPannello(true); const q = nellaCesta(), u = arrivi()[0]; SUONI.pagina();
  SALA.guarda(-17.8, 1.55, -.06, 1.3, () => {
    if (q) return setTimeout(() => apriFoglio(q.c), RIDOTTO ? 0 : 260);
    if (!u) return avvisa("Nella cesta non c'è niente di nuovo.");
    const dove = `«${u.c.titolo}», per la stanza «${u.p.nome}»`; avvisa(m.lette.includes(u.c.id) ? `Sono rimasti i libri da rimettere a posto. L'ultima carta arrivata è ${dove}.` : `Nella cesta c'è ${dove}. Quella porta è ancora chiusa.`, 6500);
  });
};
function tende() {
  for (const p of STANZINI) { const b = punti[p.id], h = b.firstChild, s = metaStanzino(p); if (h.dataset.t !== p.nome + s) { h.dataset.t = p.nome + s; h.textContent = p.nome; const q = document.createElement("small"); q.textContent = s; h.append(q); b.setAttribute("aria-label", `${p.nome}, ${s}`); p.nav.setAttribute("aria-label", `${p.nome}, ${s}`); } }
  { const q = nellaCesta(), s = q ? "è sceso qualcosa" : "", h = cesta.firstChild; if (h.dataset.t !== "c" + s) { h.dataset.t = "c" + s; h.textContent = "La cesta"; const e = document.createElement("small"); e.textContent = s || "niente di nuovo"; h.append(e); cesta.classList.toggle("piena", !!q); cesta.setAttribute("aria-label", q ? "La cesta dei libri: è sceso qualcosa di nuovo" : "La cesta dei libri"); } }
  for (const p of A.porte) {
    const a = aperta(p), s = p.ultima ? (m.finita ? "aperta" : prontaUltima() ? "ti sta aspettando" : "chiusa") : a ? metaPorta(p) : "chiusa";
    const b = punti[p.id]; b.classList.toggle("chiusa", !a); const h = b.firstChild; if (h.dataset.t !== p.nome + s) { h.dataset.t = p.nome + s; h.textContent = p.nome; const q = document.createElement("small"); q.textContent = s; h.append(q); }
    p.nav.classList.toggle("accesa", !!(a || (p.ultima && prontaUltima()))); p.nav.setAttribute("aria-label", `${p.nome}, ${s}`);
  }
}
/* sulla pagina si scrive solo quello che è cambiato: riscrivere tutto a ogni quadro costa, e sul telefono si vede */
const scritto = new WeakMap(), nota = b => { let q = scritto.get(b); if (!q) scritto.set(b, q = { w: -9, h: -9, t: "", o: -1, v: null }); return q; };
const pos = (b, x, y, w, h) => { // cambiare misura fa ridisegnare la scritta: si fa solo quando serve, e intanto la si tiene centrata
  const q = nota(b); if (Math.abs(w - q.w) > Math.max(6, q.w * .12) || Math.abs(h - q.h) > Math.max(8, q.h * .12)) { q.w = w; q.h = h; b.style.width = w.toFixed(1) + "px"; b.style.height = h.toFixed(1) + "px"; }
  const t = `translate3d(${(x + (w - q.w) / 2).toFixed(1)}px,${y.toFixed(1)}px,0)`; if (t !== q.t) { q.t = t; b.style.transform = t; } };
const vela = (b, o) => { const q = nota(b); o = Math.round(o * 40) / 40; if (o !== q.o) { q.o = o; b.style.opacity = o; } };
const svela = (b, si) => { const q = nota(b); if (si !== q.v) { q.v = si; b.style.visibility = si ? "" : "hidden"; } };
const tremolo = $("tremolo");
function ogniQuadro(tr) {
  vela(tremolo, veloAperto() ? Math.max(0, Math.min(1, .80 - tr * .66)) : 0); SALA.passo.calmo = veloAperto(); if (SALA.modo !== "sala") return;
  let vicina = null, min = 9;
  for (const p of A.porte) {
    const az = p.posto * 45, mz = p.ultima ? 1.0 : .74, al = p.ultima ? 3.4 : 2.86, b = punti[p.id];
    const g = Math.abs(SALA.dAng(az * Math.PI / 180, SALA.v.yaw)); if (g < min) { min = g; vicina = p; }
    const q = g < 1.25 && SALA.proietta(az, 7.5, al, -mz), w = q && SALA.proietta(az, 7.5, 0, mz);
    if (!q || !w) { svela(b, false); continue; } svela(b, true); pos(b, q.x, q.y, w.x - q.x, w.y - q.y);
    vela(b.firstChild, pannello || q.y < 110 ? 0 : Math.max(0, Math.min(1, 1.9 - g / .27)));
  }
  for (const p of STANZINI) {
    const b = punti[p.id], g = Math.abs(SALA.dAng(p.az * Math.PI / 180, SALA.v.yaw)); if (g < min) { min = g; vicina = p; }
    const q = g < 1.25 && SALA.proietta(p.az, 7.4, 2.34, -.46), w = q && SALA.proietta(p.az, 7.4, 0, .46); if (!q || !w) { svela(b, false); continue; } svela(b, true); pos(b, q.x, q.y, w.x - q.x, w.y - q.y);
    vela(b.firstChild, pannello || q.y < 110 ? 0 : Math.max(0, Math.min(1, 1.55 - g / .22)));
  }
  if (vicina !== ultimaVicina) { ultimaVicina = vicina; for (const p of [...A.porte, ...STANZINI]) p === vicina ? p.nav.setAttribute("aria-current", "true") : p.nav.removeAttribute("aria-current"); if (!vicina.ultima && aperta(vicina) && window.STANZE) SALA.prepara(vicina.id).catch(() => {}); }
  { const q = SALA.proietta(-17.8, 3.66, 1.98, -.24), w = q && SALA.proietta(-17.8, 3.66, .94, .24); if (q && w) { svela(cesta, true); pos(cesta, q.x, q.y, w.x - q.x, w.y - q.y); vela(cesta.firstChild, pannello ? 0 : Math.max(0, Math.min(1, 2.1 - Math.abs(SALA.dAng(-17.8 * Math.PI / 180, SALA.v.yaw)) / .22))); } else svela(cesta, false); }
  const a = SALA.proietta(-16, 1.12, 1.24), c = SALA.proietta(16, 1.12, .92); if (a && c) { svela(tomo, true); pos(tomo, a.x, a.y, c.x - a.x, c.y - a.y); } else svela(tomo, false);
  const adesso = performance.now(); seguiGatti(Math.min(.1, (adesso - ultimoG) / 1000)); ultimoG = adesso;
}

let ultimaVicina = null;

/* i gatti dell'Archivio: girano per conto loro, e se li si tocca fanno le fusa */
const gatti = ["Barolo", "Barrique"].map((nome, i) => {
  const b = document.createElement("button"); b.className = "punto gatto"; b.innerHTML = `<span>${nome}</span>`; b.setAttribute("aria-label", `${nome}, uno dei gatti dell'Archivio: accarezzalo`); b.style.visibility = "hidden"; b.tabIndex = -1; box.append(b);
  const r = { b, t: 0 }; b.onclick = () => { if (mossa || occupata || !window.GATTI?.regia) return; const g = GATTI.regia.g[i]; chiudiPannello(true); SUONI.fusa(i); GATTI.regia.carezza(g); r.t = 4.5; SALA.segui(g); }; return r;
});
let ultimoG = 0;
function seguiGatti(dt) {
  const L = window.GATTI?.regia?.g; if (!L) return;
  gatti.forEach((r, i) => { const q = L[i].schermo, su = q && !pannello && L[i].cosa !== "nascosto"; r.t = Math.max(0, r.t - dt); if (!su) { svela(r.b, false); return; } svela(r.b, true); const l = Math.max(44, q.rx * innerWidth * .9), a = Math.max(44, q.ry * innerHeight * .8); pos(r.b, (q.x * .5 + .5) * innerWidth - l / 2, (.5 - q.y * .5) * innerHeight - a / 2, l, a); vela(r.b.firstChild, Math.min(1, r.t)); });
}

/* trascinare, tasti, rotella */
const st = $("stanza"); st.inert = true; let giu = null, mossa = false;
st.addEventListener("pointerdown", e => { if (e.target.closest("#pannello,#barra,#porte")) return; giu = { x: e.clientX, y: e.clientY, t: e.timeStamp, x0: e.clientX, y0: e.clientY, id: e.pointerId }; mossa = false; });
addEventListener("pointermove", e => { if (!giu || e.pointerId !== giu.id) return; if (!mossa && Math.hypot(e.clientX - giu.x0, e.clientY - giu.y0) < 7) return; if (!mossa) { mossa = true; st.classList.add("presa"); chiudiPannello(true); toccata = true; } SALA.trascina(e.clientX - giu.x, e.clientY - giu.y, (e.timeStamp - giu.t) / 1000); giu.x = e.clientX; giu.y = e.clientY; giu.t = e.timeStamp; });
for (const t of ["pointerup", "pointercancel"]) addEventListener(t, () => { giu = null; st.classList.remove("presa"); setTimeout(() => mossa = false, 30); });
st.addEventListener("wheel", e => { if (e.target.closest("#pannello")) return; SALA.v.meta = null; SALA.v.vy += (e.deltaX + e.deltaY) * .0016; }, { passive: true });
addEventListener("keydown", e => {
  if (e.key === "Escape") { if (veloAperto()) indietro(); else chiudiPannello(); return; }
  if (!dentro || veloAperto() || e.target.closest("input")) return;
  if (e.key === "ArrowLeft") SALA.v.vy -= .8; else if (e.key === "ArrowRight") SALA.v.vy += .8; else if (e.key === "ArrowUp") SALA.v.vp += .4; else if (e.key === "ArrowDown") SALA.v.vp -= .4;
});
let toccata = false;

/* l'archivista: se ne vede solo l'ombra sulla pietra, e se ne sentono i passi */
function passa() { SALA.passa((pan, vol) => SUONI.passo(pan, vol)); }
(function ronda() { setTimeout(() => { if (dentro && !document.hidden && !veloAperto() && !pannello) passa(); ronda(); }, 27000 + Math.random() * 33000); })();

/* ---------------- avvicinarsi a una porta ---------------- */
let pannello = null, occupata = false;
const buio = $("buio"), aspetta = t => new Promise(r => setTimeout(r, RIDOTTO ? 0 : t));
function vai(p) {
  if (occupata) return; chiudiPannello(true); occupata = true; const ap = aperta(p);
  if (ap && !p.ultima && !SALA.guasta) SALA.prepara(p.id).catch(() => {});
  if (p.az !== undefined) return SALA.guarda(p.az, 2.05, -.03, 1.7, async () => {
    p.passo === "ferro" ? SUONI.chiusa() : SUONI.pagina(); await aspetta(p.passo === "ferro" ? 420 : 220); SALA.guarda(p.az, 5.0, -.045, 1.3, null, "entra"); await aspetta(560);
    buio.classList.add("si"); await aspetta(720); try { await SALA.entra(p.id); } catch (e) {} SUONI.dentro(true); st.classList.add("in-stanza"); apriTavolo(p); await aspetta(80); buio.classList.remove("si"); occupata = false;
  });
  SALA.guarda(p.posto * 45, p.ultima ? 1.75 : 2.15, p.ultima ? .03 : -.015, 1.7, async () => {
    if (ap && p.ultima) return entraUltima(false);
    if (!ap) { occupata = false; if (!p.ultima) SUONI.chiusa(); return mostraPannello(p); }
    // la porta si apre, si entra, si è al tavolo
    SUONI.porta(); SALA.apriAnta(p.posto); await aspetta(1050); SALA.guarda(p.posto * 45, 5.2, -.02, 1.35, null, "entra"); await aspetta(620);
    buio.classList.add("si"); await aspetta(720); try { await SALA.entra(p.id); } catch (e) {} SUONI.dentro(true); st.classList.add("in-stanza"); apriTavolo(p); await aspetta(80); buio.classList.remove("si"); occupata = false;
  });
}
function voceConto(t, ho, su) { const f = ho >= su; return `<li class="${f ? "fatto" : ""}"><span>${t}</span><span>${Math.min(su, Math.floor(ho))} su ${su}</span><i><b style="width:${Math.min(100, 100 * ho / su)}%"></b></i></li>`; }
function mostraPannello(p) {
  const d = $("pannello"); d.innerHTML = `<button class="chiudi" aria-label="Chiudi">×</button><h2></h2><p class="mano"></p>${p.ultima ? '<div class="incavi"></div>' : ""}<ul class="conto"></ul>`;
  d.querySelector("h2").textContent = p.nome; d.querySelector(".mano").textContent = p.enigma; d.querySelector(".chiudi").onclick = () => chiudiPannello();
  const righe = () => { const s = servono(p); d.querySelector(".conto").innerHTML = (s ? voceConto(p.ultima ? "Carte sui tavoli" : "Carte lette", p.ultima ? nTavolo() : nLette(), s) : "") + (p.apre.minuti ? voceConto("Minuti nell'Archivio", minuti(), p.apre.minuti) : "") + (p.ultima ? voceConto("Frasi dei libri", nFrasi(), 3) : ""); };
  righe(); pannello = { p, aggiorna() { righe(); if (!p.ultima && aperta(p)) { chiudiPannello(true); vai(p); } else if (p.ultima) incavi(); } };
  let stato = -1;
  function incavi() {
    const k = nFrasi() + (prontaUltima() ? 10 : 0); if (k === stato) return; stato = k;
    d.querySelector(".incavi").innerHTML = ["I", "II", "III"].map(n => `<div title="${A.frasi[n]}">${m.frasi[n] ? '<img src="immagini/sigillo-rosso.webp" alt="Sigillo del ' + A.frasi[n] + '">' : n}</div>`).join("");
    if (prontaUltima() && !d.querySelector(".apri")) { const b = document.createElement("button"); b.className = "apri"; b.textContent = "Apri l'Ultima Porta"; b.onclick = apriUltima; d.append(b); d.querySelector(".frase")?.remove(); }
  }
  if (p.ultima) { incavi(); if (nFrasi() < 3) d.append(moduloFrase("Hai trovato una frase in uno dei libri?", "Pronunciala qui", () => { righe(); incavi(); if (nFrasi() === 3) d.querySelector(".frase")?.remove(); })); }
  d.hidden = false;
}
function chiudiPannello(fermo) { if (!pannello) return; pannello = null; $("pannello").hidden = true; if (!fermo) SALA.guarda(SALA.v.yaw * 180 / Math.PI, 1, -.05, .9); else if (SALA.v.zoom > 1.02) SALA.guarda(SALA.v.yaw * 180 / Math.PI, 1, SALA.v.pitch, .6); }

/* ---------------- veli ---------------- */
const pila = [];
const veloAperto = () => pila.at(-1);
function mostra(id, chiudi) { const gia = pila.find(q => q.id === id); if (gia) gia.chiudi = chiudi; const e = $(id), av = $("avviso"); if (!av.classList.contains("su-carta")) av.classList.remove("si"); if (!e.classList.contains("si")) { e._prima = document.activeElement; } e.hidden = false; e.offsetWidth; e.classList.add("si"); if (!pila.some(q => q.id === id)) pila.push({ id, chiudi }); }
function nascondi(id) { const e = $(id); e.classList.remove("si"); const i = pila.findIndex(q => q.id === id); if (i >= 0) pila.splice(i, 1); setTimeout(() => { if (!pila.some(q => q.id === id)) e.hidden = true; }, 560); e._prima?.focus?.({ preventScroll: true }); }
function indietro() { const v = veloAperto(); if (v) v.chiudi(); }

/* bordi strappati, sempre gli stessi per la stessa carta */
function caso(s) { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return () => ((h = Math.imul(h ^ (h >>> 15), 2246822507) + 0x6d2b79f5 | 0) >>> 0) / 4294967296; }
/* la penna: ogni parola ha il suo carico d'inchiostro, che cala finché non si torna a intingere */
function inchiostra(radice, seme, forza) {
  const r = caso(seme + "i"); let carico = 1; const w = document.createTreeWalker(radice, NodeFilter.SHOW_TEXT, { acceptNode: n => n.parentElement.closest("table,form,.foglietto,.cifra,s,.svanire,.mappa-nota,a,h2") || !n.data.trim() ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT }), T = []; while (w.nextNode()) T.push(w.currentNode);
  for (const n of T) {
    const f = document.createDocumentFragment(), rosso = n.parentElement.closest("aside"), k = rosso ? 1.15 : forza;
    for (const q of n.data.split(/(\s+)/)) {
      if (!q) continue; if (!q.trim()) { f.append(q); continue; } carico -= .012 + r() * .05; if (carico < .40 && r() < .5) carico = 1;
      const x = document.createElement("span"); x.textContent = q; const a = 1 - (1 - carico) * .40 * k; x.style.cssText = `color:rgb(${rosso ? "122 42 20" : "46 28 16"} / ${a.toFixed(2)});position:relative;top:${((r() - .5) * 1.1 * k).toFixed(2)}px`; f.append(x);
    } n.replaceWith(f);
  }
}

/* ---------------- il tavolo di una stanza ---------------- */
let stanza = null, fascio = null;
function apriTavolo(p, f = null) {
  const gia = stanza === p && fascio === f, su = $("tavolo").querySelector(".scorre"); if (stanza === p && !fascio && f) p.scorso = su.scrollTop; const torno = stanza === p && fascio && !f; stanza = p; fascio = f;
  $("t-nome").textContent = f ? f.nome : p.dentro || p.nome; $("t-nota").textContent = f ? f.nota : p.nota; $("t-esci").textContent = f ? "Lega e rimetti a posto" : "Torna nella sala";
  $("tavolo").dataset.stanza = p.id; const g = $("t-carte"), L = f ? f.carte : p.carte || [p.carta].filter(Boolean); g.textContent = ""; g.dataset.n = L.length; g.className = p.oggetti ? "armadio" : "";
  if (p.oggetti) armadio(p, g);
  const r = caso(f ? f.id : p.id);
  for (const c of p.oggetti ? [] : L) {
    const attesa = !esposta(c), muta = taci(c.titolo, true) !== c.titolo, sg = c.stato !== "aperta", sbl = sg && c.stato !== "mai" && m.frasi[c.stato], chiusa = sg && !sbl, letta = m.lette.includes(c.id);
    const b = document.createElement("button"); b.className = "carta" + (chiusa ? " chiusa" : "") + (letta ? " letta" : ""); b.style.setProperty("--r", ((r() - .5) * 7).toFixed(2) + "deg"); b.style.setProperty("--y", ((r() - .5) * 16).toFixed(0) + "px"); b.style.setProperty("--q", ((r() - .5) * 5).toFixed(2) + "deg");
    b.innerHTML = `<img class="foglio" src="fogli/${attesa ? "plico-spago" : chiusa ? (c.stato === "mai" ? "plico-nero" : "plico-rosso") : sg || muta ? "segreta" : c.foglio || "m-" + c.id}.webp" alt="" width="568" height="748"><span class="cartellino"><b></b><em></em></span>${letta ? '<span class="st">letta</span>' : ""}`;
    b.querySelector("b").textContent = attesa ? "Carta di stagione" : taci(c.titolo, true); b.querySelector("em").textContent = attesa ? laFesta(c).quando : chiusa ? (c.stato === "mai" ? "non consultabile" : "sigillata") : sotto(c); b.onclick = () => apriFoglio(c); g.append(b);
  }
  if (!f && p.carte) for (const q of diPorta(p)) {
    const si = slegato(q), n = lette(q), b = document.createElement("button"); b.className = "carta faldone" + (si ? "" : " legato") + (n === q.carte.length ? " letta" : ""); b.style.setProperty("--r", ((r() - .5) * 5).toFixed(2) + "deg"); b.style.setProperty("--y", ((r() - .5) * 14).toFixed(0) + "px"); b.style.setProperty("--q", ((r() - .5) * 4).toFixed(2) + "deg");
    b.innerHTML = `<img class="foglio" src="fogli/f-${q.id}.webp" alt="" width="486" height="640"><span class="cartellino"><b></b><em></em></span>${n === q.carte.length ? '<span class="st">letto</span>' : ""}`;
    b.querySelector("b").textContent = q.nome; b.querySelector("em").textContent = si ? n ? `faldone, ${n} di ${q.carte.length} lette` : `faldone, ${q.carte.length} carte` : "faldone legato";
    b.onclick = () => { if (si) { SUONI.pagina(); return apriTavolo(p, q); } SUONI.chiusa(); avvisa(diPorta(p)[0] === q ? "Lo spago tiene. Prima si leggono le carte che ha sopra." : `Lo spago tiene. Prima si finisce «${diPorta(p)[diPorta(p).indexOf(q) - 1].nome}».`, 4200); }; g.append(b);
  }
  mostra("tavolo", f ? () => { SUONI.pagina(); apriTavolo(p); } : chiudiTavolo); if (!gia) su.scrollTop = torno ? p.scorso || 0 : f ? Math.min(su.scrollTop, innerHeight * .2) : 0; setTimeout(() => $("t-esci").focus({ preventScroll: true }), 50);
}
/* l'armadio dei reperti: dodici scomparti, un oggetto per ciascuno */
function armadio(p, g) {
  for (const o of p.oggetti) {
    const b = document.createElement("button"), v = m.visti.includes(o.id); b.className = "scomparto" + (v ? " visto" : ""); b.innerHTML = `<img src="reperti/${o.id}.webp" alt="" width="576" height="600"><span class="targa"><b></b></span>`; b.querySelector("b").textContent = o.nome; b.setAttribute("aria-label", o.nome + (v ? ", già guardato" : "")); b.onclick = () => apriReperto(o); g.append(b);
  }
}
function apriReperto(o) {
  SUONI.pagina(); const s = $("f-scorre"), L = REPERTI.oggetti, i = L.indexOf(o), dopo = L[(i + 1) % L.length]; if (!m.visti.includes(o.id)) { m.visti.push(o.id); salva(); tende(); }
  s.innerHTML = `<figure class="reperto"><img src="reperti/${o.id}-p.webp" width="1000" height="1000"><figcaption class="pagina">${pelle("frammento")}<div class="testo-carta frammento"><header><span class="segn">Reperto ${ROMANI[i]}</span><h2 id="f-titolo"></h2><em></em></header><div class="corpo"><p></p></div></div></figcaption></figure><div class="sotto-foglio"><button class="torna" id="f-esci">Rimetti a posto</button></div>`;
  s.querySelector("img").alt = o.alt; s.querySelector("h2").textContent = o.nome; s.querySelector("header em").textContent = o.dati; const k = s.querySelector(".corpo"); k.firstChild.textContent = o.corpo;
  if (m.lette.includes(o.carta)) { const a = document.createElement("aside"); a.textContent = o.poi; k.append(a); } inchiostra(k, o.id, .8);
  const b = document.createElement("button"); b.className = "torna"; b.textContent = dopo.nome; b.onclick = () => apriReperto(dopo); s.querySelector(".sotto-foglio").append(b);
  $("f-esci").onclick = chiudiFoglio; mostra("foglio", chiudiFoglio); s.scrollTop = 0; setTimeout(() => $("f-esci")?.focus({ preventScroll: true }), 50);
}
async function chiudiTavolo() {
  if (occupata) return; occupata = true; const p = stanza; stanza = null; fascio = null; buio.classList.add("si"); await aspetta(560); nascondi("tavolo"); SALA.esci(); SUONI.dentro(false); st.classList.remove("in-stanza");
  SALA.guarda(azDi(p), 2.6, -.02, .01); await aspetta(120); buio.classList.remove("si"); SALA.guarda(azDi(p), 1, -.05, 1.9); await aspetta(350); if (p.az === undefined) { SALA.chiudiAnta(); setTimeout(() => SUONI.tonfo(), RIDOTTO ? 0 : 1150); } occupata = false; controlla(); if (Math.random() < .4) setTimeout(() => { if (!veloAperto() && !pannello) passa(); }, 2800);
}
$("t-esci").onclick = () => fascio ? (SUONI.pagina(), apriTavolo(stanza)) : chiudiTavolo();

/* ---------------- una carta ---------------- */
let spia = null, timer = 0;
const CARTA = { mappa: "pergamena", lettera: "lettera", registro: "registro", bando: "bando", fascicolo: "fascicolo", frammento: "frammento", appunto: "appunto", voce: "frammento", codice: "codice" };
const pelle = t => { const n = CARTA[t] || "pergamena"; return `<div class="pelle"><i style="background-image:url(fogli/${n}-1.webp)"></i><i style="background-image:url(fogli/${n}-2.webp)"></i><i style="background-image:url(fogli/${n}-3.webp)"></i></div>`; };
function apriFoglio(c) {
  if (c.pagine) return apriLibro(c, -1);
  SUONI.pagina(); const libro = c.stato !== "aperta" && c.stato !== "mai", seg = libro ? segrete[c.stato] : null, attesa = !esposta(c), chiusa = attesa || c.stato === "mai" || (libro && !seg);
  if (libro && !seg && m.frasi[c.stato]) { decifraTutto().then(() => (segrete[c.stato] || !m.frasi[c.stato]) && apriFoglio(c)); return; }
  const s = $("f-scorre"), tipo = seg ? seg.tipo : c.tipo;
  s.innerHTML = `<article class="pagina ${tipo === "mappa" ? "larga" : ""}">${pelle(chiusa ? "pergamena" : tipo)}<div class="testo-carta ${chiusa ? "" : tipo}"><header><span class="segn">${c.segnatura}</span><h2 id="f-titolo">${attesa ? "Carta di stagione" : taci(c.titolo, true)}</h2><em>${attesa ? laFesta(c).quando : c.sotto}</em></header><div class="corpo"></div></div></article><div class="sotto-foglio"><button class="torna" id="f-esci">Rimetti a posto</button></div>`;
  const k = s.querySelector(".corpo");
  if (attesa) {
    const f = laFesta(c), g = mancano(f); k.innerHTML = '<p class="attesa"></p><p class="attesa"></p>'; k.firstChild.textContent = f.attesa; k.lastChild.textContent = g === 1 ? "Manca un giorno. Chi la legge allora, poi la tiene." : `Mancano ${g} giorni. Chi la legge allora, poi la tiene.`;
  } else if (chiusa) {
    k.innerHTML = `<img class="grande" src="immagini/sigillo-${libro ? "rosso" : "nero"}.webp" alt=""><p style="text-align:center"></p>`; k.lastChild.textContent = c.avviso;
    if (libro) { k.append(moduloFrase(`La cera cede alla frase nascosta nel ${A.frasi[c.stato]}.`, "Scrivila qui", r => { if (r.ok === c.stato) setTimeout(() => { apriFoglio(c); if (stanza) apriTavolo(stanza, fascio); }, 900); })); if (c.stato === "I") k.insertAdjacentHTML("beforeend", `<p style="text-align:center;margin:18px 0 0"><a class="al-libro" href="${A.libro}" target="_blank" rel="noopener">Il Libro Primo è qui</a></p>`); }
  } else {
    if (c.immagine) k.insertAdjacentHTML("beforeend", `<div class="mappa-cornice" tabindex="0" role="button" aria-label="Avvicina o allontana la mappa"><img src="${c.immagine}" alt="${c.alt}" width="2150" height="1434"></div><p class="mappa-nota">Tocca la carta per avvicinarla.</p>`);
    k.insertAdjacentHTML("beforeend", taci(seg ? seg.corpo : c.corpo));
    k.querySelectorAll("table").forEach(t => { if (t.rows[0].cells.length === 3) t.classList.add("tre"); });
    const mc = k.querySelector(".mappa-cornice"); if (mc) { const z = () => { const v = mc.classList.toggle("vicina"); if (v) { mc.scrollLeft = (mc.scrollWidth - mc.clientWidth) * .4; mc.scrollTop = (mc.scrollHeight - mc.clientHeight) * .7; } }; mc.onclick = z; mc.onkeydown = e => { if (e.key === "Enter") z(); }; }
    if (!seg && !(c.festa && prova) && A.ordine.includes(c.id)) segna(c, s);
    const lista = stanza?.carte ? (fascio || stanza).carte.filter(q => q.stato === "aperta" && esposta(q)) : [], i = lista.indexOf(c), dopo = lista[i + 1];
    if (i >= 0 && dopo) { const b = document.createElement("button"); b.className = "torna"; b.textContent = taci(dopo.titolo, true); b.onclick = () => apriFoglio(dopo); s.querySelector(".sotto-foglio").append(b); }
  }
  if (!chiusa) inchiostra(k, c.id, { bando: .35, fascicolo: .6, mappa: .6 }[tipo] ?? 1); $("f-esci").onclick = chiudiFoglio; mostra("foglio", chiudiFoglio); s.scrollTop = 0; setTimeout(() => $("f-esci")?.focus({ preventScroll: true }), 50);
}
/* un libro: indice, pagine, e in fondo un foglietto che si apre solo dopo averle lette tutte */
const ROMANI = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"], sotto = c => c.poi && m.nome ? c.poi : c.sotto;
function apriLibro(c, n) {
  SUONI.pagina(); spia?.disconnect(); clearInterval(timer);
  const s = $("f-scorre"), q = c.pagine[n], tot = c.pagine.length, lette = () => m.lette.includes(c.id) ? tot : m.soglie.length, bott = (t, f, k = "") => { const b = document.createElement("button"); b.className = "torna " + k; b.textContent = t; b.onclick = f; s.querySelector(".sotto-foglio").append(b); return b; };
  s.innerHTML = `<article class="pagina">${pelle("codice")}<div class="testo-carta codice"><header><span class="segn">${q ? c.titolo + " · " + ROMANI[n] : c.segnatura}</span><h2 id="f-titolo">${q ? q.titolo : c.titolo}</h2>${q ? `<img class="fregio" src="immagini/soglia-${q.fregio}.webp" alt="" width="520" height="297">` : `<em>${sotto(c)}</em>`}</header><div class="corpo"></div></div></article><div class="sotto-foglio"></div>`;
  const k = s.querySelector(".corpo"); k.innerHTML = taci(q ? q.corpo : c.corpo);
  if (q) {
    bott("Indice", () => apriLibro(c, -1)); if (n + 1 < tot) bott(taci(c.pagine[n + 1].titolo, true), () => apriLibro(c, n + 1)); else bott("Rimetti a posto", chiudiFoglio).id = "f-esci";
    if (lette() < tot && !m.soglie.includes(n)) {
      let fondo = false, sec = 0; spia = new IntersectionObserver(e => { if (e.some(x => x.isIntersecting)) fondo = true; }, { root: s }); spia.observe(s.querySelector(".sotto-foglio"));
      timer = setInterval(() => { if (document.hidden) return; sec++; if (fondo && sec >= 3) { clearInterval(timer); spia.disconnect(); m.soglie.push(n); if (m.soglie.length >= tot) m.lette.push(c.id); salva(); controlla(); } }, 1000);
    }
    inchiostra(k, c.id + n, .8);
  } else {
    const l = document.createElement("ol"); l.className = "indice"; c.pagine.forEach((p, i) => { const li = document.createElement("li"), b = document.createElement("button"), t = document.createElement("b"), e = document.createElement("em"); t.textContent = p.titolo; e.textContent = p.sotto; b.append(t, e); if (lette() === tot || m.soglie.includes(i)) b.className = "vista"; b.onclick = () => apriLibro(c, i); li.append(b); l.append(li); }); k.append(l);
    if (lette() === tot && c.foglietto) {
      const g = c.foglietto, a = document.createElement("aside"), b = document.createElement("button"); a.textContent = m.nome ? g.dopo : g.prima; b.className = "foglietto" + (m.nome ? " aperto" : ""); b.textContent = m.nome ? g.nome : g.dietro; if (m.nome) b.disabled = true; else b.setAttribute("aria-label", g.dietro + " Apri il foglietto");
      b.onclick = () => { SUONI.pagina(); m.nome = true; salva(); b.disabled = true; b.classList.add("si-apre"); setTimeout(() => { b.className = "foglietto aperto"; b.textContent = g.nome; b.removeAttribute("aria-label"); a.textContent = g.dopo; inchiostra(a, c.id + "f", 1); s.querySelector("header em").textContent = sotto(c); }, RIDOTTO ? 0 : 420); };
      k.append(a, b);
    }
    inchiostra(k, c.id, .8); bott("Rimetti a posto", chiudiFoglio).id = "f-esci";
  }
  mostra("foglio", chiudiFoglio); s.scrollTop = 0; setTimeout(() => s.querySelector(".sotto-foglio button:last-child")?.focus({ preventScroll: true }), 50);
}
/* una carta è letta quando si arriva in fondo e ci si ferma qualche secondo */
function segna(c, s) {
  spia?.disconnect(); clearInterval(timer); if (m.lette.includes(c.id)) return; let fondo = false, sec = 0;
  spia = new IntersectionObserver(e => { if (e.some(q => q.isIntersecting)) fondo = true; }, { root: s }); spia.observe(s.querySelector(".sotto-foglio"));
  timer = setInterval(() => { if (document.hidden) return; sec++; if (fondo && sec >= 4) { clearInterval(timer); spia.disconnect(); m.lette.push(c.id); salva(); controlla(); } }, 1000);
}
function chiudiFoglio() { spia?.disconnect(); clearInterval(timer); nascondi("foglio"); if (stanza) apriTavolo(stanza, fascio); }

/* ---------------- l'ultima porta ---------------- */
function apriUltima() {
  chiudiPannello(true); SUONI.ultima(); SALA.luce.meta[8] = 7; SALA.guarda(0, 3.0, .03, RIDOTTO ? .01 : 4.2, () => { m.finita = true; salva(); entraUltima(true); });
}
async function entraUltima(prima) {
  occupata = true; let q = null; try { q = await apriCera(["I", "II", "III"].map(k => m.frasi[k]).join(" | "), S.ultima); } catch (e) {}
  if (!q) { occupata = false; return avvisa("La porta è aperta, ma le frasi vanno pronunciate di nuovo su questo dispositivo."); }
  const p = A.porte.at(-1); p.dentro = q.stanza; p.nota = q.nota; p.carte = q.carte.map(c => ({ stato: "aperta", foglio: "segreta", ...c }));
  SUONI.porta(); buio.classList.add("si"); await aspetta(760); try { await SALA.entra("scrivano"); } catch (e) {} SUONI.dentro(true); st.classList.add("in-stanza"); apriTavolo(p); if (prima) apriFoglio(p.carte[0]); await aspetta(80); buio.classList.remove("si"); occupata = false;
}

/* ---------------- il registro sul leggio ---------------- */
function apriRegistro() {
  SUONI.pagina(); const s = $("r-scorre"), t = Math.floor(minuti()), ap = A.porte.filter(aperta).length, bi = A.biglietti.slice(0, m.biglietti);
  s.innerHTML = `<div class="libro-aperto"><div>
  <h2 id="r-titolo">Registro dei visitatori</h2>
  <div class="somme"><div><b>${nLette()}/${leggibili.length}</b><span>carte lette</span></div><div><b>${t}</b><span>${t === 1 ? "minuto" : "minuti"} qui sotto</span></div><div><b>${ap}/${A.porte.length}</b><span>porte aperte</span></div></div>
  <ul class="elenco">${A.porte.map(p => `<li class="${aperta(p) ? "" : "no"}"><span>${p.nome}</span><span>${aperta(p) ? (p.ultima ? "aperta" : metaPorta(p)) : "chiusa"}</span></li>`).join("")}${STANZINI.map(p => `<li><span>${p.nome}</span><span>${metaStanzino(p)}</span></li>`).join("")}</ul>
  <h3>Biglietti trovati sul leggio</h3>
  <ul class="biglietti">${bi.length ? bi.map(b => `<li>${b.testo}${b.libro ? ` <a href="${A.libro}" target="_blank" rel="noopener">${b.libro}</a>` : ""}</li>`).join("") : "<li>Ancora nessuno. L'archivista scrive quando ne ha voglia.</li>"}</ul>
  </div><div>
  <h3 style="margin-top:0">Frasi e segnalibri</h3><p class="piccola">In ogni libro della trilogia è nascosta una frase. Scrivila qui: la prima apre subito una carta, tutte e tre servono all'Ultima Porta.</p><div id="r-frase"></div>
  <h3>Il tuo segnalibro</h3><p class="piccola">I progressi restano in questo browser. Per riprendere da un altro telefono o computer, copia il segnalibro e scrivilo là nella casella qui sopra.</p>
  <div class="segnalibro"><code id="r-segno">${segnalibro()}</code><button class="lieve" id="r-copia">Copia</button></div>
  <h3>Quando la sala cambia</h3><p class="piccola">${festa() ? `Oggi: ${festa().nome}.` : "Certe carte si leggono solo in certi giorni."}</p><ul class="biglietti">${A.feste.map(f => `<li>${f.torna}</li>`).join("")}</ul>
  <h3>Fuori da qui</h3><div class="uscite"><a href="${A.libro}" target="_blank" rel="noopener">I Sigilli Spezzati. La città di cenere</a><a href="${A.instagram}" target="_blank" rel="noopener">@archiviodeisigilli su Instagram</a></div>
  <p class="piccola" style="margin-top:22px">Questo sito non usa cookie e non raccoglie dati. <a href="../privacy/">Privacy</a></p>
  <div id="r-azzera"><button class="lieve" style="padding-left:0">Ricomincia da capo</button></div>
  ${m.custode ? '<div class="custode">Sei entrato come custode: tutte le porte sono aperte, tranne l\'ultima, che vuole comunque le tre frasi. <button class="lieve" id="r-visitatore" style="padding-left:0">Torna visitatore</button> <button class="lieve" id="r-dieci">Aggiungi dieci minuti</button><br>Guarda la sala in un giorno di festa: ' + A.feste.map(f => `<button class="lieve" data-festa="${f.id}">${f.nome}</button>`).join("") + '<button class="lieve" data-festa="">Oggi</button></div>' : ""}
  </div></div><button class="torna" id="r-esci">Chiudi il registro</button>`;
  $("r-frase").append(moduloFrase("Frase o segnalibro", "Scrivi qui", r => { setTimeout(() => { if (veloAperto()?.id === "registro") apriRegistro(); }, 1600); }));
  $("r-copia").onclick = async e => { try { await navigator.clipboard.writeText($("r-segno").textContent); e.target.textContent = "Copiato"; } catch (x) { getSelection().selectAllChildren($("r-segno")); e.target.textContent = "Selezionato"; } };
  const az = $("r-azzera"); az.firstChild.onclick = () => { az.innerHTML = 'Cancellare tutte le letture e il tempo? <button class="lieve">Sì, cancella</button><button class="lieve">No</button>'; const [si, no] = az.querySelectorAll("button"); no.onclick = apriRegistro; si.onclick = () => { Object.assign(m, { lette: [], ms: 0, frasi: {}, viste: [], biglietti: 0, custode: false, finita: false, soglie: [], nome: false, visti: [] }); for (const k in segrete) delete segrete[k]; salva(); controlla(); apriRegistro(); }; };
  if (m.custode) { $("r-visitatore").onclick = () => { m.custode = false; m.viste = A.porte.filter(aperta).map(p => p.id); salva(); luci(); tende(); apriRegistro(); }; s.querySelectorAll("[data-festa]").forEach(b => b.onclick = () => { prova = b.dataset.festa || null; luci(); tende(); chiudiRegistro(); if (prova) avvisa(festa().avviso, 7000); }); $("r-dieci").onclick = () => { m.ms += 600000; controlla(); apriRegistro(); }; }
  $("r-esci").onclick = chiudiRegistro; mostra("registro", chiudiRegistro); s.scrollTop = 0;
}
function chiudiRegistro() { nascondi("registro"); }
$("b-registro").onclick = apriRegistro;
const bs = $("b-suono"); const segnaSuono = () => bs.setAttribute("aria-pressed", m.suono); segnaSuono();
bs.onclick = () => { m.suono = !m.suono; if (m.suono) SUONI.avvia(); SUONI.muta(!m.suono); segnaSuono(); salva(); };

/* ---------------- ingresso ---------------- */
let avanzamento = 0, barra = null, fallita = false, scende = false;
const torna = nLette() > 0, attendi = t => new Promise(r => setTimeout(r, t));
const portone = INGRESSO.avvia().catch(e => { console.warn(e); $("soglia").classList.add("senza"); });
const carico = Promise.race([portone, attendi(4000)]).then(() => SALA.carica(f => { avanzamento = f; if (barra) barra.style.width = f * 100 + "%"; })).catch(e => { console.error(e); fallita = true; });
if (torna) { $("invito").textContent = `Il registro si ricorda di te: ${nLette()} ${nLette() === 1 ? "carta letta" : "carte lette"} su ${leggibili.length}. La candela sul leggio è ancora accesa.`; $("scendi").textContent = "Torna giù"; }
$("portone").onclick = e => { if (INGRESSO.sulSegno(e.clientX, e.clientY)) $("scendi").click(); };
$("portone").onpointermove = e => { e.target.style.cursor = INGRESSO.sulSegno(e.clientX, e.clientY) ? "pointer" : ""; };
$("scendi").onclick = async () => {
  if (scende) return; scende = true; SUONI.muta(!m.suono); if (m.suono) try { SUONI.avvia(); SUONI.dentro(true); } catch (e) {}
  const so = $("soglia"), d = $("discesa"), pausa = t => attendi(RIDOTTO ? t / 4 : t), righe = festa() ? festa().discesa : torna ? ["Conosci la strada.", ...(nellaCesta() ? ["È scesa una cesta."] : [])] : ["Dietro l'ultimo scaffale c'è una scala.", "Quaranta gradini.", "Qualcuno ha appena acceso una candela."];
  so.classList.add("apre"); decifraTutto(); await INGRESSO.apri(SUONI.portone, torna);
  d.innerHTML = righe.map(r => `<span>${r}</span>`).join("") + "<i><b></b></i>"; barra = d.querySelector("b"); barra.style.width = avanzamento * 100 + "%"; d.hidden = false;
  so.style.opacity = 0; setTimeout(() => { so.remove(); INGRESSO.chiudi(); }, 1300);
  let k = 0; const passi = setInterval(() => SUONI.passo((k++ % 2 ? .25 : -.25), .8 - k * .05), 520);
  await pausa(1000); for (const x of d.querySelectorAll("span")) { x.classList.add("si"); await pausa(1100 + x.textContent.length * 12); } clearInterval(passi); await carico;
  if (fallita) { d.innerHTML = '<span class="si">Questo browser non riesce ad accendere le candele. Le porte in basso funzionano lo stesso.</span>'; await pausa(2600); st.style.background = "#1a100a url(immagini/brace.webp) center 40%/cover no-repeat"; document.body.classList.add("senza-sala"); SALA.guasta = true; SALA.guarda = (a, z, p, t, f) => f && f(); SALA.entra = SALA.prepara = async () => {}; for (const q of ["via", "sosta", "passa", "esci", "apriAnta", "chiudiAnta"]) SALA[q] = () => {}; }
  luci(); SALA.luce.ora.fill(0); dentro = true; st.inert = false; ora = performance.now(); m.viste = [...new Set([...m.viste, ...A.porte.filter(aperta).map(p => p.id)])]; tende(); SALA.v.yaw = -1.12; SALA.suQuadro(ogniQuadro); SALA.via(); if (!fallita) SALA.guarda(0, 1, -.05, 6.5);
  SUONI.dentro(false); d.style.opacity = 0; setTimeout(() => d.remove(), 2300); SUONI.accendi();
  if (festa()) setTimeout(() => avvisa(festa().avviso, 7600), 3000);
  setTimeout(() => { if (!toccata && !veloAperto() && !pannello) avvisa("Trascina per guardarti intorno. Le porte con le candele accese si possono aprire.", 6500); }, 5200);
  setTimeout(() => { if (!veloAperto() && !pannello) passa(); }, 9500);
};
tende(); luci();
}
if (location.hash === "#prova") { const s = document.createElement("script"); s.src = "prova.js?356e3f73"; document.head.append(s); }
