/* Mathematik – Block A der Werkstatt (Version 24): Prozent und Dezimalzahlen mit festen Bildern.
   – startePozentstreifen   Prozentstreifen (Kl. 7): Streifen teilen, 1 Teil bestimmen, Teile färben (W, G oder p gesucht).
   – starteKommaRutsche     · 10 / : 10 in der Stellentafel: Die Ziffern rutschen, das Komma bleibt stehen (Kl. 6).
   – starteDezimalMal       Dezimalzahl · Dezimalzahl im Hunderterfeld: Überlappung = Hundertstel (Kl. 6).
   – starteDezimalDurch     Teilen durch Dezimalzahlen: Wie oft passt der Stab? Dann gleichsinnig verändern (Kl. 6).
   – starteKreisdiagramm    Kreisdiagramm aus dem Prozentstreifen: Streifen zum Ring biegen, Winkel = p · 3,6° (Kl. 6/7).
   – starteVerhaeltnis      Verhältnis-Balken: a : b als gleich große Kästchen (Kl. 6/7).
   Vorbilder: Mathe sicher können (Prozentstreifen, D4 Dezimalzahlen), PhET-Flächenmodell, Toy Theater, Thinking Blocks. */

import { geruest, mischen, wahl, flip, ESC } from './geruest.js';
import { stil, feld, merke, schritte, zt, lies, gleich, leeren, zieher } from './werk.js';

const pruefKn = (was = 'pruefen', text = '✓ Prüfen') => `<div class="gs-pruef"><button type="button" class="kn-gross kn-haupt" data-a="${was}">${text}</button></div>`;
const kopfKn = `<button type="button" class="kn-gross kn-tipp" data-a="tipp"><span aria-hidden="true">?</span> Tipp</button><button type="button" class="kn-gross kn-leise" data-a="neu">＋ Neue Aufgabe</button>`;
const meld = m => (m ? `<p class="tb-antwort ${m.ok ? 'gut' : m.zw ? 'zwischen' : 'schlecht'}">${m.text}</p>` : '');

/* =====================================================================
   Prozentstreifen
   ===================================================================== */
const PS_CSS = `
.ps-teil { cursor: pointer; transition: fill .25s; }
.ps-teil:hover { opacity: .85; }
.ps-skala { font: 700 15px var(--schrift); fill: var(--leise); }
.ps-wert { font: 800 16px var(--schrift); fill: var(--text); }
.ps-gross { font: 800 18px var(--titel); }
`;
function psAufgabe() {
  const TEILE = [2, 4, 5, 10, 20];
  for (let n = 0; n < 500; n++) {
    const typ = wahl(['W', 'G', 'p']);
    const G = wahl([40, 60, 80, 120, 150, 200, 240, 300, 360, 400, 500, 600, 800]);
    const p = wahl([5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 60, 65, 70, 75, 80, 90]);
    const W = G * p / 100;
    if (!Number.isInteger(W)) continue;
    const ok = TEILE.filter(t => p % (100 / t) === 0 && Number.isInteger(G / t));
    if (!ok.length) continue;
    const kontext = {
      W: [`Ein Fahrrad kostet ${G} €. Im Schlussverkauf gibt es ${p} % Rabatt. Wie viel Euro spart man?`, `Eine Klassenfahrt kostet ${G} €. Der Förderverein zahlt ${p} % davon. Wie viel Euro sind das?`],
      G: [`Tim hat schon ${W} € gespart. Das sind ${p} % von dem, was sein Fahrrad kostet. Wie teuer ist das Fahrrad?`, `${W} Kinder fahren mit dem Bus. Das sind ${p} % aller Kinder der Schule. Wie viele Kinder hat die Schule?`],
      p: [`Von ${G} € Taschengeld im Jahr hat Mia ${W} € gespart. Wie viel Prozent sind das?`, `Ein Spiel hat ${G} Level. Lea hat ${W} geschafft. Wie viel Prozent sind das?`],
    }[typ];
    const i = Math.floor(Math.random() * 2);
    const einheit = typ === 'G' && i === 1 ? 'Kinder' : typ === 'p' && i === 1 ? 'Level' : '€';
    return { typ, G, p, W, text: kontext[i], einheit, ok };
  }
}
export function startePozentstreifen(root) {
  stil('ps-stil', PS_CSS);
  let a, z, m = null; const eing = {};
  const g = geruest(root, { etikett: 'Prozentrechnung', titel: 'Der Prozentstreifen', knoepfe: kopfKn });
  merke(root, eing);
  const NAMEN = { W: 'Prozentwert', G: 'Grundwert', p: 'Prozentsatz' };
  function neu() { a = psAufgabe(); z = { schritt: 0, n: null, falschN: [], gefaerbt: 0 }; leeren(eing); m = null; }
  const teilWert = () => (a.typ === 'p' ? a.G / z.n : a.typ === 'W' ? a.G / z.n : a.W / (a.p / (100 / z.n)));
  const kSoll = () => (a.typ === 'p' ? a.W / (a.G / z.n) : a.p / (100 / z.n));

  function streifen() {
    const L = 40, R = 580, Y = 70, H = 70, n = z.n ?? 1, b = (R - L) / n;
    let s = `<text x="${L}" y="40" class="ps-skala" text-anchor="middle">0 %</text><text x="${R}" y="40" class="ps-skala" text-anchor="middle">100 %</text>`;
    s += `<text x="${L}" y="${Y + H + 28}" class="ps-skala" text-anchor="middle">0</text>`;
    const gZeigen = a.typ !== 'G' || z.schritt >= 4;
    s += `<text x="${R}" y="${Y + H + 28}" class="ps-wert" text-anchor="middle">${gZeigen ? `${zt(a.G)} ${a.einheit}` : '? ' + a.einheit}</text>`;
    for (let i = 0; i < n; i++) {
      const an = i < z.gefaerbt;
      s += `<rect class="ps-teil" data-teil="${i}" x="${L + i * b}" y="${Y}" width="${b}" height="${H}" fill="${an ? '#f2b72e' : 'var(--flaeche)'}" stroke="var(--text)" stroke-width="2"/>`;
      if (z.n && i > 0 && n <= 10) s += `<text x="${L + i * b}" y="40" class="ps-skala" text-anchor="middle">${zt(i * 100 / n)} %</text>`;
      if (z.schritt >= 2 && n <= 10 && (a.typ !== 'G' || z.teilOk)) s += `<text x="${L + (i + .5) * b}" y="${Y + H / 2 + 6}" text-anchor="middle" class="ps-wert">${a.typ === 'p' ? zt(teilWert()) : zt(teilWert())}</text>`;
    }
    if (!z.n) s += `<rect x="${L}" y="${Y}" width="${R - L}" height="${H}" fill="var(--flaeche)" stroke="var(--text)" stroke-width="2"/>`;
    // Bekannter Teil (bei G: W unter p %)
    if (a.typ === 'G') {
      const x = L + (R - L) * a.p / 100;
      const aufSkala = z.n && z.n <= 10 && a.p % (100 / z.n) === 0;
      s += `<line x1="${x}" y1="${Y - 8}" x2="${x}" y2="${Y + H + 8}" stroke="#d7263d" stroke-width="3"/>${aufSkala ? '' : `<text x="${x}" y="${Y - 12}" class="ps-skala" text-anchor="middle" fill="#d7263d">${a.p} %</text>`}<text x="${x}" y="${Y + H + 28}" class="ps-wert" text-anchor="middle" fill="#d7263d">${a.W} ${a.einheit}</text>`;
    }
    if (a.typ === 'p' && z.schritt >= 3) { const x = L + (R - L) * a.W / a.G; s += `<text x="${x}" y="${Y + H + 28}" class="ps-wert" text-anchor="middle" fill="#b07b00">${a.W} ${a.einheit}</text>`; }
    if (a.typ === 'W' && z.schritt >= 3) { const x = L + (R - L) * a.p / 100; s += `<text x="${x}" y="${Y - 12}" class="ps-skala" text-anchor="middle" fill="#b07b00">${a.p} %</text>`; }
    return `<svg class="wk-svg" viewBox="0 0 620 180" role="img" aria-label="Prozentstreifen">${s}</svg>`;
  }
  function links() {
    return `<p class="wk-aufgabe">${ESC(a.text)}</p>${streifen()}
      <p class="leise">Der ganze Streifen ist der Grundwert (100 %). Oben stehen Prozent, unten ${a.einheit === '€' ? 'Euro' : a.einheit}.</p>`;
  }
  function rechts() {
    let h = `<h2 class="bereich-titel">${NAMEN[a.typ]} gesucht</h2>${schritte(['Teilen', '1 Teil', 'Färben', 'Ergebnis'], z.schritt)}`;
    if (z.schritt === 0) h += `<p>In wie viele gleiche Teile teilst du den Streifen?</p><div class="wk-wahl">${[2, 4, 5, 10, 20].map(n => `<button type="button" class="kn-gross${z.falschN.includes(n) ? ' falsch' : ''}" data-n="${n}">${n} Teile</button>`).join('')}</div>`;
    if (z.schritt === 1) {
      const einh = a.typ === 'p' ? a.einheit : a.einheit;
      h += a.typ === 'G' ? `<p>Färbe zuerst die Teile, die zusammen ${a.p} % sind.</p>` : `<div class="wk-zeile">1 Teil = ${feld('t', eing.t)} ${einh}</div>${pruefKn('teil')}`;
    }
    if (z.schritt === 2) h += `<p>Tippe so viele Teile an, bis ${a.typ === 'p' ? `${a.W} ${a.einheit}` : `${a.p} %`} gefärbt ${a.typ === 'p' ? 'sind' : 'sind'}.</p>${pruefKn('faerben', '✓ Fertig gefärbt')}`;
    if (z.schritt === 3) {
      if (a.typ === 'G' && !z.teilOk) h += `<div class="wk-zeile">${z.gefaerbt} Teile = ${a.W} ${a.einheit}, also 1 Teil = ${feld('t', eing.t)} ${a.einheit}</div>${pruefKn('teil')}`;
      else h += `<div class="wk-zeile">${NAMEN[a.typ]}: ${feld('e', eing.e)} ${a.typ === 'p' ? '%' : a.einheit}</div>${pruefKn('ende')}`;
    }
    if (z.schritt === 4) h += `<p class="fl-formel">${a.typ === 'W' ? `${a.p} % von ${a.G} ${a.einheit} = ${a.W} ${a.einheit}` : a.typ === 'G' ? `${a.p} % ≙ ${a.W} ${a.einheit} → 100 % ≙ ${a.G} ${a.einheit}` : `${a.W} von ${a.G} ${a.einheit} = ${a.p} %`}</p>`;
    return h + meld(m);
  }
  function zeichne() { g.titel(`Der Prozentstreifen: ${NAMEN[a.typ]}`); g.links.innerHTML = links(); g.rechts.innerHTML = rechts(); }
  function weiter() { z.schritt++; m = null; zeichne(); root.querySelector('.wk-ein')?.focus({ preventScroll: true }); }

  root.addEventListener('click', e => {
    const nb = e.target.closest('[data-n]');
    if (nb && z.schritt === 0) {
      const n = Number(nb.dataset.n), d = 100 / n;
      const passt = a.typ === 'p' ? Number.isInteger(a.W / (a.G / n)) && Number.isInteger(a.G / n) : a.p % d === 0 && Number.isInteger((a.typ === 'W' ? a.G : a.W / (a.p / d)) * 100 / n * n / 100);
      if (passt) { z.n = n; z.schritt = a.typ === 'G' ? 2 : 1; m = null; zeichne(); g.sprich(`Jeder Teil ist ${zt(d)} %.`); root.querySelector('.wk-ein')?.focus({ preventScroll: true }); }
      else { z.falschN.push(n); m = { ok: false, text: a.typ === 'p' ? `Mit ${n} Teilen landet ${a.W} ${a.einheit} nicht genau auf einer Teilgrenze.` : `Mit ${n} Teilen (je ${zt(d)} %) triffst du ${a.p} % nicht genau.` }; zeichne(); }
      return;
    }
    const t = e.target.closest('[data-teil]');
    if (t && z.schritt === 2) { const i = Number(t.dataset.teil); z.gefaerbt = i + 1 === z.gefaerbt ? i : i + 1; m = null; zeichne(); return; }
    const b = e.target.closest('[data-a]');
    if (!b) return;
    const w = b.dataset.a;
    if (w === 'teil') {
      if (gleich(lies(eing.t), teilWert(), 0.01)) { if (a.typ === 'G') { z.teilOk = true; m = null; zeichne(); root.querySelector('.wk-ein')?.focus(); } else weiter(); }
      else { m = { ok: false, text: a.typ === 'G' ? `Teile ${a.W} durch die Anzahl der gefärbten Teile.` : `Teile ${a.G} ${a.einheit} durch ${z.n}.` }; zeichne(); }
    }
    if (w === 'faerben') {
      if (z.gefaerbt === kSoll()) { z.schritt = 3; m = null; zeichne(); root.querySelector('.wk-ein')?.focus(); }
      else m = { ok: false, text: z.gefaerbt < kSoll() ? 'Noch zu wenig gefärbt.' : 'Zu viel gefärbt.' }, zeichne();
    }
    if (w === 'ende') {
      const soll = a.typ === 'W' ? a.W : a.typ === 'G' ? a.G : a.p;
      if (gleich(lies(eing.e), soll, 0.01)) { z.schritt = 4; m = { ok: true, text: `Richtig! ${NAMEN[a.typ]}: ${zt(soll)} ${a.typ === 'p' ? '%' : a.einheit}` }; zeichne(); g.sprich('Der Streifen zeigt es: Teil für Teil zum Ergebnis.', 'fertig'); }
      else { m = { ok: false, text: a.typ === 'W' ? `Zähle die gefärbten Teile und nimm sie mal ${zt(teilWert())}.` : a.typ === 'G' ? `Der ganze Streifen hat ${z.n} Teile zu je ${zt(teilWert())}.` : `Jeder gefärbte Teil ist ${zt(100 / z.n)} %.` }; zeichne(); }
    }
    if (w === 'neu') { neu(); zeichne(); start(); }
    if (w === 'tipp') g.sprich(z.schritt === 0 ? 'Wähle eine Teilung, bei der die gesuchten Prozent genau auf einer Teilgrenze liegen (z. B. 25 % → 4 Teile).' : 'Erst 1 Teil ausrechnen – dann vervielfachen.', 'tipp');
  });
  function start() { g.sprich('Teile den Streifen geschickt – dann rechnest du mit einem Teil.'); }
  neu(); zeichne(); start();
}

/* =====================================================================
   Komma-Rutsche
   ===================================================================== */
const KR_CSS = `
.kru-tafel { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); max-width: 36rem; margin: .6rem auto; border: 3px solid var(--text); border-radius: 12px; overflow: hidden; position: relative; }
.kru-kopf { text-align: center; font: 800 1rem var(--titel); padding: .3rem 0; background: var(--info-sanft); border-bottom: 3px solid var(--text); }
.kru-kopf.nk { background: #fff1d6; color: #3a2c00; }
.kru-zelle { height: 4.2rem; display: grid; place-items: center; border-right: 1px solid var(--rand); position: relative; }
.kru-zelle:nth-child(7n) { border-right: 0; }
.kru-ziffer { width: 3rem; height: 3.3rem; display: grid; place-items: center; border-radius: 10px; background: #2f63c9; color: #fff; font: 800 1.9rem var(--titel); }
.kru-null { background: none; color: var(--leise); border: 3px dashed var(--rand); }
.kru-komma { position: absolute; left: calc(400% / 7); top: 1.6rem; bottom: 0; width: 0; }
.kru-komma::after { content: ','; position: absolute; left: -.3rem; bottom: .4rem; font: 900 2.6rem/1 var(--titel); color: #d7263d; }
.kru-pfeile { display: flex; gap: .5rem; justify-content: center; margin: .5rem 0; flex-wrap: wrap; }
`;
export function starteKommaRutsche(root) {
  stil('kr-stil', KR_CSS);
  const SP = ['T', 'H', 'Z', 'E', 'z', 'h', 't'];
  let a, ziffern, versatz, m, fertig; const eing = {};
  const g = geruest(root, { etikett: 'Dezimalzahlen', titel: 'Die Komma-Rutsche', knoepfe: kopfKn });
  merke(root, eing);
  function neu() {
    for (;;) {
      const f = wahl([10, 100, 1000]), mal = Math.random() < .55;
      const k = Math.log10(f);
      const stellen = Array.from({ length: 7 }, () => 0);
      // Zahl mit 2–4 Ziffern zufällig in der Tafel platzieren
      const len = 2 + Math.floor(Math.random() * 3), start = 1 + Math.floor(Math.random() * (7 - len - 1));
      for (let i = 0; i < len; i++) stellen[start + i] = i === 0 ? 1 + Math.floor(Math.random() * 9) : Math.floor(Math.random() * 10);
      if (stellen[start + len - 1] === 0) stellen[start + len - 1] = 5;
      const besetzt = stellen.map((d, i) => (d || (i >= start && i < start + len) ? i : -1)).filter(i => i >= 0);
      const lo = Math.min(...besetzt), hi = Math.max(...besetzt);
      if (mal ? lo - k < 0 : hi + k > 6) continue;
      const wert = stellen.reduce((s, d, i) => s + d * 10 ** (3 - i), 0);
      ziffern = stellen.map((d, i) => (i >= start && i < start + len ? { d, id: 'z' + i } : null));
      a = { f, mal, k, wert, erg: mal ? wert * f : wert / f };
      break;
    }
    versatz = 0; leeren(eing); m = null; fertig = false;
  }
  const zahlText = v => zt(v, 4);
  function tafel() {
    const zellen = Array.from({ length: 7 }, () => null);
    ziffern.forEach((z, i) => { if (z) zellen[i - versatz] = z; });
    return `<div class="kru-tafel">${SP.map((s, i) => `<div class="kru-kopf${i > 3 ? ' nk' : ''}">${s}</div>`).join('')}
      ${zellen.map((z, i) => `<div class="kru-zelle">${z ? `<span class="kru-ziffer" data-id="${z.id}">${z.d}</span>` : i === 3 ? '<span class="kru-ziffer kru-null" title="Null vor dem Komma">0</span>' : ''}</div>`).join('')}<span class="kru-komma"></span></div>`;
  }
  function links() {
    return `<p class="wk-aufgabe">${zahlText(a.wert)} ${a.mal ? '·' : ':'} ${a.f.toLocaleString('de-DE')} = ?</p>${tafel()}
      <div class="kru-pfeile"><button type="button" class="kn-gross" data-r="1" ${fertig ? 'disabled' : ''}>◀ eine Stelle nach links</button><button type="button" class="kn-gross" data-r="-1" ${fertig ? 'disabled' : ''}>eine Stelle nach rechts ▶</button></div>
      <p class="leise" style="text-align:center">Das <b style="color:#d7263d">Komma</b> bleibt stehen – die Ziffern rutschen.</p>`;
  }
  function rechts() {
    return `<h2 class="bereich-titel">Mal und geteilt durch 10, 100, 1000</h2>
      <ul class="sg-merke"><li><b>· 10:</b> Jede Ziffer wird 10-mal so viel wert – sie rutscht eine Stelle nach links.</li><li><b>: 10:</b> Sie rutscht eine Stelle nach rechts.</li><li>Bei 100 zwei Stellen, bei 1000 drei.</li></ul>
      <p>Lass die Ziffern rutschen. Dann lies die neue Zahl ab:</p>
      <div class="wk-zeile">${zahlText(a.wert)} ${a.mal ? '·' : ':'} ${a.f.toLocaleString('de-DE')} = ${feld('e', eing.e)}</div>${pruefKn()}${meld(m)}`;
  }
  function zeichne() { g.links.innerHTML = links(); g.rechts.innerHTML = rechts(); }
  root.addEventListener('click', async e => {
    const r = e.target.closest('[data-r]');
    if (r) {
      const d = Number(r.dataset.r), neuV = versatz + d;
      const pos = ziffern.map((z, i) => (z ? i - neuV : null)).filter(x => x !== null);
      if (Math.min(...pos) < 0 || Math.max(...pos) > 6) { g.sprich('Weiter geht die Tafel nicht.', 'tipp'); return; }
      versatz = neuV; m = null; await flip(root, zeichne, 450);
      const soll = a.mal ? a.k : -a.k;
      if (versatz === soll) g.sprich(`Gerutscht: ${a.k} ${a.k === 1 ? 'Stelle' : 'Stellen'} nach ${a.mal ? 'links' : 'rechts'}. Lies die Zahl ab.`);
      return;
    }
    const b = e.target.closest('[data-a]');
    if (!b) return;
    if (b.dataset.a === 'pruefen') {
      const soll = a.mal ? a.k : -a.k, v = lies(eing.e);
      if (versatz !== soll) m = { ok: false, text: `Lass zuerst die Ziffern richtig rutschen: ${a.mal ? 'mal' : 'geteilt durch'} ${a.f} = ${a.k} ${a.k === 1 ? 'Stelle' : 'Stellen'} nach ${a.mal ? 'links' : 'rechts'}.` };
      else if (gleich(v, a.erg, 1e-7)) { fertig = true; m = { ok: true, text: `Richtig: ${zahlText(a.wert)} ${a.mal ? '·' : ':'} ${a.f} = ${zahlText(a.erg)}` }; g.sprich('Das Komma ist stehen geblieben – die Ziffern sind gewandert.', 'fertig'); }
      else if (String(eing.e).replace(/\s/g, '') === zahlText(a.wert) + '0') m = { ok: false, text: 'Eine Null hinten anhängen ändert den Wert nicht! Schau, wo die Ziffern jetzt stehen.' };
      else m = { ok: false, text: 'Lies die Zahl in der Tafel genau ab: Was steht vor dem Komma, was dahinter?' };
      zeichne();
    }
    if (b.dataset.a === 'neu') { neu(); zeichne(); g.sprich('Neue Zahl – lass sie rutschen.'); }
    if (b.dataset.a === 'tipp') g.sprich(a.mal ? 'Malnehmen macht die Zahl größer: Die Ziffern rutschen nach links.' : 'Teilen macht die Zahl kleiner: Die Ziffern rutschen nach rechts.', 'tipp');
  });
  neu(); zeichne(); g.sprich('Lass die Ziffern durch die Stellentafel rutschen. Das Komma bleibt, wo es ist.');
}

/* =====================================================================
   Dezimalzahl mal Dezimalzahl im Hunderterfeld
   ===================================================================== */
export function starteDezimalMal(root) {
  stil('dm-stil', `.dm-kopf { cursor: pointer; } .dm-kopf:hover rect { fill: var(--info-sanft); }`);
  let a, b, sp, ze, m, schritt; const eing = {};
  const g = geruest(root, { etikett: 'Dezimalzahlen', titel: 'Mal im Hunderterfeld', knoepfe: kopfKn });
  merke(root, eing);
  function neu() { do { a = 1 + Math.floor(Math.random() * 9); b = 1 + Math.floor(Math.random() * 9); } while (a * b < 4); sp = 0; ze = 0; leeren(eing); m = null; schritt = 0; }
  function feldSvg() {
    const L = 50, T = 50, Z = 36;
    let s = '';
    for (let i = 0; i < 10; i++) {
      s += `<g class="dm-kopf" data-sp="${i + 1}"><rect x="${L + i * Z}" y="${T - 40}" width="${Z}" height="34" rx="6" fill="var(--flaeche)" stroke="var(--rand)"/><text x="${L + (i + .5) * Z}" y="${T - 17}" text-anchor="middle" font-size="12" font-weight="700" fill="var(--leise)">${zt((i + 1) / 10)}</text></g>`;
      s += `<g class="dm-kopf" data-ze="${i + 1}"><rect x="${L - 46}" y="${T + i * Z}" width="40" height="${Z}" rx="6" fill="var(--flaeche)" stroke="var(--rand)"/><text x="${L - 26}" y="${T + (i + .5) * Z + 5}" text-anchor="middle" font-size="12" font-weight="700" fill="var(--leise)">${zt((i + 1) / 10)}</text></g>`;
    }
    for (let r = 0; r < 10; r++) for (let c = 0; c < 10; c++) {
      const inS = c < sp, inZ = r < ze, f = inS && inZ ? '#2a9d5c' : inS ? '#9ad1ff' : inZ ? '#ffe08a' : 'var(--flaeche)';
      s += `<rect x="${L + c * Z}" y="${T + r * Z}" width="${Z}" height="${Z}" fill="${f}" stroke="var(--text)" stroke-opacity=".35"/>`;
    }
    s += `<rect x="${L}" y="${T}" width="${10 * Z}" height="${10 * Z}" fill="none" stroke="var(--text)" stroke-width="3"/>`;
    return `<svg class="wk-svg" viewBox="0 0 420 420" style="max-width:30rem" role="img" aria-label="Hunderterfeld">${s}</svg>`;
  }
  function links() { return `<p class="wk-aufgabe">${zt(a / 10)} · ${zt(b / 10)} = ?</p>${feldSvg()}<p class="leise">Oben: so viele Zehntel-Spalten blau. Links: so viele Zehntel-Zeilen gelb. Grün ist beides.</p>`; }
  function rechts() {
    let h = `<h2 class="bereich-titel">Ein Zehntel von einem Zehntel</h2>${schritte(['Spalten', 'Zeilen', 'Zählen', 'Ergebnis'], schritt)}`;
    if (schritt === 0) h += `<p>Tippe oben auf <b>${zt(a / 10)}</b>: So viele Spalten werden blau.</p>`;
    if (schritt === 1) h += `<p>Tippe links auf <b>${zt(b / 10)}</b>: So viele Zeilen werden gelb.</p>`;
    if (schritt === 2) h += `<p>Das grüne Rechteck ist ${zt(a / 10)} · ${zt(b / 10)}. Jedes Kästchen ist 1 Hundertstel.</p><div class="wk-zeile">Grüne Kästchen: ${feld('k', eing.k, '', true)}</div>${pruefKn('zaehlen')}`;
    if (schritt >= 3) h += `<div class="wk-zeile">${a * b} Hundertstel = ${feld('e', eing.e)}</div>${pruefKn('ende')}`;
    h += '<p class="leise">Mal einer Zahl kleiner als 1 macht kleiner: Du nimmst nur einen Teil von einem Teil.</p>';
    return h + meld(m);
  }
  function zeichne() { g.links.innerHTML = links(); g.rechts.innerHTML = rechts(); }
  root.addEventListener('click', e => {
    const s = e.target.closest('[data-sp]');
    if (s && schritt === 0) { sp = Number(s.dataset.sp); if (sp === a) { schritt = 1; m = null; } else m = { ok: false, text: `Das sind ${zt(sp / 10)}. Gesucht ist ${zt(a / 10)}.` }; zeichne(); return; }
    const r = e.target.closest('[data-ze]');
    if (r && schritt === 1) { ze = Number(r.dataset.ze); if (ze === b) { schritt = 2; m = null; zeichne(); root.querySelector('.wk-ein')?.focus(); } else { m = { ok: false, text: `Das sind ${zt(ze / 10)}. Gesucht ist ${zt(b / 10)}.` }; zeichne(); } return; }
    const k = e.target.closest('[data-a]');
    if (!k) return;
    if (k.dataset.a === 'zaehlen') { if (lies(eing.k) === a * b) { schritt = 3; m = null; zeichne(); root.querySelector('.wk-ein')?.focus(); } else { m = { ok: false, text: `Zähle die grünen Kästchen: ${a} Spalten mal ${b} Zeilen.` }; zeichne(); } }
    if (k.dataset.a === 'ende') { if (gleich(lies(eing.e), a * b / 100, 1e-6)) { schritt = 4; m = { ok: true, text: `Richtig: ${zt(a / 10)} · ${zt(b / 10)} = ${zt(a * b / 100)}` }; g.sprich('Zehntel mal Zehntel gibt Hundertstel!', 'fertig'); } else m = { ok: false, text: '100 Hundertstel sind 1 Ganzes. Wie schreibst du die Hundertstel als Dezimalzahl?' }; zeichne(); }
    if (k.dataset.a === 'neu') { neu(); zeichne(); }
    if (k.dataset.a === 'tipp') g.sprich('Das ganze Feld ist 1. Eine Spalte ist 0,1, ein Kästchen ist 0,01.', 'tipp');
  });
  neu(); zeichne(); g.sprich('Lege die Multiplikation ins Hunderterfeld.');
}

/* =====================================================================
   Teilen durch eine Dezimalzahl: Wie oft passt der Stab?
   ===================================================================== */
export function starteDezimalDurch(root) {
  stil('dd-stil', `.ddv-stab { animation: rein .35s ease-out; transform-box: fill-box; transform-origin: center; }`);
  let a, d, n, m, schritt; const eing = {};
  const g = geruest(root, { etikett: 'Dezimalzahlen', titel: 'Teilen durch eine Dezimalzahl', knoepfe: kopfKn });
  merke(root, eing);
  const AUFG = [[3, .5], [2, .25], [1.5, .3], [2.4, .4], [1.2, .2], [4, .5], [1.8, .6], [3, .75], [1, .25], [2.1, .7], [1.6, .4], [0.9, .3], [2.5, .5], [1.5, .25]];
  const ddZieh = {};
  const fakt = x => (Number.isInteger(x * 10) ? 10 : 100);
  function neu() { [a, d] = (ddZieh.z ??= zieher(AUFG))(); n = 0; leeren(eing); m = null; schritt = 0; }
  function strahl() {
    const L = 30, R = 590, max = Math.ceil(a), X = v => L + (R - L) * v / max, Y = 110;
    let s = `<line x1="${L}" y1="${Y}" x2="${R}" y2="${Y}" stroke="var(--text)" stroke-width="3"/>`;
    const fein = d * 100 % 10 === 0 ? 0.1 : 0.05;
    for (let v = 0; v <= max + 1e-9; v += fein) { const ganz = Math.abs(v - Math.round(v)) < 1e-9; s += `<line x1="${X(v)}" y1="${Y - (ganz ? 14 : 6)}" x2="${X(v)}" y2="${Y + (ganz ? 14 : 6)}" stroke="var(--text)" stroke-width="${ganz ? 2.5 : 1}"/>`; if (ganz) s += `<text x="${X(v)}" y="${Y + 36}" text-anchor="middle" font-size="18" font-weight="800" fill="var(--text)">${Math.round(v)}</text>`; }
    s += `<rect x="${X(0)}" y="${Y - 70}" width="${X(a) - X(0)}" height="22" rx="6" fill="#ffd34d" opacity=".55"/><text x="${(X(0) + X(a)) / 2}" y="${Y - 53}" text-anchor="middle" font-size="15" font-weight="800" fill="#3a2c00">${zt(a)} m</text>`;
    for (let i = 0; i < n; i++) s += `<g class="${i === n - 1 ? 'ddv-stab' : ''}"><rect x="${X(i * d) + 1}" y="${Y - 40}" width="${X(d) - X(0) - 2}" height="22" rx="5" fill="${i % 2 ? '#2f63c9' : '#4a8ae8'}"/><text x="${X((i + .5) * d)}" y="${Y - 24}" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">${i + 1}</text></g>`;
    return `<svg class="wk-svg" viewBox="0 0 620 160" role="img" aria-label="Zahlenstrahl mit Messstäben">${s}</svg>`;
  }
  function links() {
    return `<p class="wk-aufgabe">${zt(a)} : ${zt(d)} = ? &nbsp; <span class="leise">Wie oft passt ein ${zt(d)}-m-Stab in ${zt(a)} m?</span></p>${strahl()}
      <div class="wk-wahl" style="justify-content:center"><button type="button" class="kn-gross kn-haupt" data-a="stab" ${schritt ? 'disabled' : ''}>＋ Stab anlegen</button><button type="button" class="kn-gross kn-leise" data-a="weg" ${schritt || !n ? 'disabled' : ''}>− Stab weg</button></div>`;
  }
  function rechts() {
    const F = Math.max(fakt(a), fakt(d));
    let h = `<h2 class="bereich-titel">Wie oft passt es hinein?</h2>${schritte(['Stäbe anlegen', 'Ergebnis', 'Gleichsinnig'], schritt)}`;
    if (schritt === 0) h += `<p>Lege Stäbe an, bis die gelbe Strecke genau voll ist.</p><p class="leise">Gelegt: <b>${n}</b> Stäbe = ${zt(n * d)} m</p>`;
    if (schritt === 1) h += `<div class="wk-zeile">${zt(a)} : ${zt(d)} = ${feld('e', eing.e, '', true)}</div>${pruefKn('ende')}<p class="leise">Teilen durch eine Zahl kleiner als 1 macht größer!</p>`;
    if (schritt >= 2) h += `<p>Jetzt ohne Stäbe: Nimm beide Zahlen mal ${F} – dann passt der Stab genauso oft.</p>
      <div class="wk-zeile">${zt(a)} : ${zt(d)} = ${feld('x', eing.x, '', true)} : ${feld('y', eing.y, '', true)} = ${a / d}</div>${pruefKn('gs')}`;
    return h + meld(m);
  }
  function zeichne() { g.links.innerHTML = links(); g.rechts.innerHTML = rechts(); }
  root.addEventListener('click', e => {
    const k = e.target.closest('[data-a]');
    if (!k) return;
    const w = k.dataset.a, F = Math.max(fakt(a), fakt(d));
    if (w === 'stab') { if ((n + 1) * d > a + 1e-9) { g.sprich('Dieser Stab würde über das Ende hinausragen.', 'tipp'); return; } n++; if (Math.abs(n * d - a) < 1e-9) { schritt = 1; g.sprich(`Genau voll: ${n} Stäbe.`); } zeichne(); if (schritt === 1) root.querySelector('.wk-ein')?.focus(); }
    if (w === 'weg') { n = Math.max(0, n - 1); zeichne(); }
    if (w === 'ende') { if (lies(eing.e) === Math.round(a / d)) { schritt = 2; m = { ok: true, zw: true, text: `Richtig: ${zt(a)} : ${zt(d)} = ${Math.round(a / d)}.` }; zeichne(); root.querySelector('.wk-ein')?.focus(); } else { m = { ok: false, text: 'Zähle die Stäbe.' }; zeichne(); } }
    if (w === 'gs') { if (gleich(lies(eing.x), a * F) && gleich(lies(eing.y), d * F)) { schritt = 3; m = { ok: true, text: `Richtig: ${zt(a)} : ${zt(d)} = ${zt(a * F)} : ${zt(d * F)} = ${Math.round(a / d)}. Beide mal ${F} – das Ergebnis bleibt gleich.` }; g.sprich('Gleichsinnig verändert – jetzt teilst du durch eine natürliche Zahl.', 'fertig'); } else m = { ok: false, text: `Nimm beide Zahlen mal ${F}.` }; zeichne(); }
    if (w === 'neu') { neu(); zeichne(); }
    if (w === 'tipp') g.sprich('Teilen heißt hier: Wie oft passt der Stab in die Strecke? Leg ihn an und zähle.', 'tipp');
  });
  neu(); zeichne(); g.sprich('Lege den Stab so oft an, bis die Strecke voll ist.');
}

/* =====================================================================
   Kreisdiagramm aus dem Prozentstreifen
   ===================================================================== */
const DATEN = [
  { t: 'Lieblingssport der Klasse 6a', d: [['Fußball', 40], ['Schwimmen', 25], ['Tanzen', 20], ['Reiten', 15]] },
  { t: 'So kommen die Kinder zur Schule', d: [['Bus', 45], ['Fahrrad', 30], ['zu Fuß', 15], ['Auto', 10]] },
  { t: 'Lieblingsobst', d: [['Apfel', 35], ['Banane', 25], ['Erdbeere', 30], ['Kiwi', 10]] },
  { t: 'Taschengeld: Wofür?', d: [['Süßes', 20], ['Sparen', 50], ['Bücher', 10], ['Spiele', 20]] },
  { t: 'Haustiere in der Klasse', d: [['Katze', 30], ['Hund', 40], ['Fische', 5], ['keins', 25]] },
];
const kdZieh = {};
const FARB = ['#2f63c9', '#f2b72e', '#2a9d5c', '#d7263d'];
export function starteKreisdiagramm(root) {
  stil('kd-stil', '');
  let dat, t = 0, m, schritt, anim = 0; const eing = {};
  const g = geruest(root, { etikett: 'Prozentrechnung', titel: 'Vom Streifen zum Kreis', knoepfe: kopfKn });
  merke(root, eing);
  function neu() { dat = (kdZieh.z ??= zieher(DATEN))(); t = 0; leeren(eing); m = null; schritt = 0; cancelAnimationFrame(anim); }
  /* Streifen der Länge L wird mit Parameter t (0 = gerade, 1 = Ring) gebogen. */
  function bild() {
    const L = 560, w = 46, cx = 310, cy = 200;
    let s = '', start = 0;
    dat.d.forEach(([, p], i) => {
      const x0 = start * L / 100, x1 = (start + p) * L / 100; start += p;
      if (t < 0.02) s += `<rect x="${30 + x0}" y="${cy - w / 2}" width="${x1 - x0}" height="${w}" fill="${FARB[i]}" stroke="#fff" stroke-width="2"/>`;
      else {
        const R = L / (2 * Math.PI * t), ri = t >= .999 && schritt >= 2 ? 0 : Math.max(0, R - w);
        const ccx = cx, ccy = cy + R - w / 2;
        const pt = (x, r) => { const th = -Math.PI / 2 + (x - L / 2) / R; return [ccx + r * Math.cos(th), ccy + r * Math.sin(th)]; };
        const n = 24; let d = '';
        for (let k = 0; k <= n; k++) { const [x, y] = pt(x0 + (x1 - x0) * k / n, R); d += `${k ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`; }
        for (let k = n; k >= 0; k--) { const [x, y] = pt(x0 + (x1 - x0) * k / n, ri); d += `L${x.toFixed(1)} ${y.toFixed(1)}`; }
        s += `<path d="${d}Z" fill="${FARB[i]}" stroke="#fff" stroke-width="2"/>`;
      }
    });
    return `<svg class="wk-svg" viewBox="0 0 620 420" role="img" aria-label="Prozentstreifen wird zum Kreisdiagramm">${s}</svg>`;
  }
  function links() {
    return `<p class="wk-aufgabe">${ESC(dat.t)}</p>${bild()}
      <div class="wk-wahl" style="justify-content:center"><button type="button" class="kn-gross kn-haupt" data-a="biegen" ${schritt ? 'disabled' : ''}>⟳ Streifen zum Ring biegen</button></div>`;
  }
  function rechts() {
    let h = `<h2 class="bereich-titel">100 % = 360°</h2>${schritte(['Biegen', 'Winkel', 'Fertig'], schritt)}
      <table class="vz-tab" style="width:100%;font:700 1.05rem var(--schrift)"><tr><th style="text-align:left">Anteil</th><th>%</th><th>Winkel</th></tr>
      ${dat.d.map(([n, p], i) => `<tr><td><span style="display:inline-block;width:.9rem;height:.9rem;border-radius:3px;background:${FARB[i]};margin-right:.35rem"></span>${ESC(n)}</td><td style="text-align:center">${p} %</td><td style="text-align:center">${schritt >= 1 ? feld('w' + i, eing['w' + i], '', true, 'Winkel') + '°' : ''}</td></tr>`).join('')}</table>`;
    if (schritt === 0) h += '<p>Der Streifen zeigt alle Anteile hintereinander. Biege ihn zu einem Ring – dann wird daraus ein Kreisdiagramm.</p>';
    if (schritt === 1) h += `<p class="leise">Der ganze Kreis hat 360°. 1 % sind also 3,6°.</p>${pruefKn()}`;
    return h + meld(m);
  }
  function zeichne() { g.links.innerHTML = links(); g.rechts.innerHTML = rechts(); }
  function biege() {
    const t0 = performance.now(), dauer = matchMedia('(prefers-reduced-motion: reduce)').matches ? 1 : 1400;
    const schritt_ = now => { t = Math.min(1, (now - t0) / dauer); const sv = root.querySelector('.wk-svg'); if (sv) sv.outerHTML = bild(); if (t < 1) anim = requestAnimationFrame(schritt_); else { schritt = 1; zeichne(); g.sprich('Der Ring ist geschlossen. Jetzt die Winkel: 1 % = 3,6°.'); root.querySelector('.wk-ein')?.focus(); } };
    anim = requestAnimationFrame(schritt_);
  }
  root.addEventListener('click', e => {
    const k = e.target.closest('[data-a]');
    if (!k) return;
    const w = k.dataset.a;
    if (w === 'biegen') biege();
    if (w === 'pruefen') {
      const falsch = dat.d.map(([, p], i) => (gleich(lies(eing['w' + i]), p * 3.6, 0.051) ? null : i)).filter(x => x !== null);
      root.querySelectorAll('.wk-ein').forEach((f, i) => f.classList.add(falsch.includes(i) ? 'falsch' : 'richtig'));
      if (!falsch.length) { schritt = 2; t = 1; m = { ok: true, text: 'Alle Winkel stimmen – zusammen 360°.' }; zeichne(); g.sprich('Aus dem Streifen ist ein Kreisdiagramm geworden.', 'fertig'); }
      else { m = { ok: false, text: 'Rechne: Prozentsatz · 3,6°.' }; g.rechts.innerHTML = rechts(); falsch.forEach(i => root.querySelector('#w' + i)?.classList.add('falsch')); }
    }
    if (w === 'neu') { neu(); zeichne(); }
    if (w === 'tipp') g.sprich('360° : 100 = 3,6°. Für 25 % also 25 · 3,6° = 90°.', 'tipp');
  });
  neu(); zeichne(); g.sprich('Biege den Prozentstreifen zu einem Ring.');
}

/* =====================================================================
   Verhältnis-Balken
   ===================================================================== */
const VB_CSS = `
.vb-reihe { display: grid; grid-template-columns: 6.5rem 1fr auto; align-items: center; gap: .5rem; margin: .5rem 0; }
.vb-name { font: 800 1.05rem var(--schrift); }
.vb-kaesten { display: flex; gap: 4px; flex-wrap: wrap; min-height: 3.2rem; }
.vb-k { width: 4.2rem; height: 3rem; border-radius: 8px; border: 3px solid var(--text); display: grid; place-items: center; font: 800 1rem var(--schrift); color: #fff; }
.vb-pm { display: flex; gap: .3rem; }
.vb-pm .kn-gross { min-width: 2.6rem; justify-content: center; padding: .3rem .5rem; }
.vb-klammer { margin: .3rem 0 0 7rem; border: 3px solid #d7263d; border-top: 0; border-radius: 0 0 14px 14px; height: .8rem; }
.vb-klammer + p { margin: .2rem 0 .6rem 7rem; font: 800 1.05rem var(--schrift); color: #d7263d; }
`;
const vbZieh = () => (vbZieh.z ??= zieher(VB_AUFG))();
const VB_AUFG = [
  { t: 'Saftschorle: Saft und Wasser im Verhältnis 2 : 3. Insgesamt 750 ml.', A: 'Saft', B: 'Wasser', a: 2, b: 3, ges: 750, e: 'ml' },
  { t: 'Lea und Ben teilen 60 € im Verhältnis 3 : 2.', A: 'Lea', B: 'Ben', a: 3, b: 2, ges: 60, e: '€' },
  { t: 'Kuchenteig: Mehl und Zucker im Verhältnis 5 : 2. Zusammen 700 g.', A: 'Mehl', B: 'Zucker', a: 5, b: 2, ges: 700, e: 'g' },
  { t: 'In der Klasse sind Mädchen und Jungen im Verhältnis 4 : 3. Es sind 28 Kinder.', A: 'Mädchen', B: 'Jungen', a: 4, b: 3, ges: 28, e: 'Kinder' },
  { t: 'Lea und Ben teilen im Verhältnis 3 : 2. Lea bekommt 45 €.', A: 'Lea', B: 'Ben', a: 3, b: 2, teilA: 45, e: '€' },
  { t: 'Farbe mischen: Blau und Gelb im Verhältnis 1 : 3. Du nimmst 150 ml Gelb.', A: 'Blau', B: 'Gelb', a: 1, b: 3, teilB: 150, e: 'ml' },
  { t: 'Sirup und Wasser im Verhältnis 1 : 6. Du nimmst 50 ml Sirup.', A: 'Sirup', B: 'Wasser', a: 1, b: 6, teilA: 50, e: 'ml' },
];
export function starteVerhaeltnis(root) {
  stil('vb-stil', VB_CSS);
  let a, na, nb, m, schritt; const eing = {};
  const g = geruest(root, { etikett: 'Zuordnungen', titel: 'Verhältnis-Balken', knoepfe: kopfKn });
  merke(root, eing);
  function neu() { a = vbZieh(); na = 0; nb = 0; leeren(eing); m = null; schritt = 0; }
  const k1 = () => (a.ges ? a.ges / (a.a + a.b) : a.teilA ? a.teilA / a.a : a.teilB / a.b);
  function reihe(name, n, wer) {
    const wert = schritt >= 2 ? zt(k1()) : '';
    return `<div class="vb-reihe"><span class="vb-name">${ESC(name)}</span><span class="vb-kaesten">${Array.from({ length: n }, () => `<span class="vb-k" style="background:${wer === 'A' ? '#2f63c9' : '#f2b72e'};color:${wer === 'A' ? '#fff' : '#3a2c00'}">${wert}</span>`).join('')}</span>
      <span class="vb-pm">${schritt === 0 ? `<button type="button" class="kn-gross" data-p="${wer}-">−</button><button type="button" class="kn-gross" data-p="${wer}+">＋</button>` : ''}</span></div>`;
  }
  function links() {
    let k = '';
    if (schritt >= 1) k = a.ges ? `<div class="vb-klammer"></div><p>zusammen ${a.ges} ${a.e}</p>` : '';
    const bek = schritt >= 1 && !a.ges ? `<p style="margin:.2rem 0 .6rem 7rem;font:800 1.05rem var(--schrift);color:#d7263d">${a.teilA ? `${a.A}: ${a.teilA} ${a.e}` : `${a.B}: ${a.teilB} ${a.e}`}</p>` : '';
    return `<p class="wk-aufgabe">${ESC(a.t)}</p>${reihe(a.A, na, 'A')}${reihe(a.B, nb, 'B')}${k}${bek}`;
  }
  function rechts() {
    let h = `<h2 class="bereich-titel">Gleich große Kästchen</h2>${schritte(['Balken legen', '1 Kästchen', 'Antwort'], schritt)}`;
    if (schritt === 0) h += `<p>Lege für jede Seite so viele gleich große Kästchen, wie das Verhältnis sagt.</p>${pruefKn('legen', '✓ Balken fertig')}`;
    if (schritt === 1) h += `<div class="wk-zeile">1 Kästchen = ${feld('k', eing.k)} ${a.e}</div>${pruefKn('kasten')}`;
    if (schritt === 2) {
      h += a.ges ? `<div class="wk-zeile">${ESC(a.A)}: ${feld('x', eing.x)} ${a.e}</div><div class="wk-zeile">${ESC(a.B)}: ${feld('y', eing.y)} ${a.e}</div>`
        : `<div class="wk-zeile">${ESC(a.teilA ? a.B : a.A)}: ${feld('x', eing.x)} ${a.e}</div>`;
      h += pruefKn('ende');
    }
    return h + meld(m);
  }
  function zeichne() { g.links.innerHTML = links(); g.rechts.innerHTML = rechts(); }
  root.addEventListener('click', e => {
    const p = e.target.closest('[data-p]');
    if (p) { const [w, op] = [p.dataset.p[0], p.dataset.p[1]]; if (w === 'A') na = Math.max(0, Math.min(8, na + (op === '+' ? 1 : -1))); else nb = Math.max(0, Math.min(8, nb + (op === '+' ? 1 : -1))); m = null; zeichne(); return; }
    const k = e.target.closest('[data-a]');
    if (!k) return;
    const w = k.dataset.a;
    if (w === 'legen') { if (na === a.a && nb === a.b) { schritt = 1; m = null; zeichne(); g.sprich(a.ges ? `Insgesamt ${a.a + a.b} gleiche Kästchen.` : 'Ein Teil ist bekannt – wie viel ist dann 1 Kästchen?'); root.querySelector('.wk-ein')?.focus(); } else { m = { ok: false, text: `Das Verhältnis ist ${a.a} : ${a.b}.` }; zeichne(); } }
    if (w === 'kasten') { if (gleich(lies(eing.k), k1(), 0.01)) { schritt = 2; m = null; zeichne(); root.querySelector('.wk-ein')?.focus(); } else { m = { ok: false, text: a.ges ? `${a.ges} ${a.e} auf ${a.a + a.b} Kästchen verteilen.` : `${a.teilA ?? a.teilB} ${a.e} auf ${a.teilA ? a.a : a.b} Kästchen verteilen.` }; zeichne(); } }
    if (w === 'ende') {
      const ok = a.ges ? gleich(lies(eing.x), a.a * k1(), .01) && gleich(lies(eing.y), a.b * k1(), .01) : gleich(lies(eing.x), (a.teilA ? a.b : a.a) * k1(), .01);
      if (ok) { schritt = 3; m = { ok: true, text: a.ges ? `${a.A}: ${zt(a.a * k1())} ${a.e}, ${a.B}: ${zt(a.b * k1())} ${a.e}` : `${a.teilA ? a.B : a.A}: ${zt((a.teilA ? a.b : a.a) * k1())} ${a.e}` }; g.sprich('Ist ein Kästchen bekannt, sind alle bekannt.', 'fertig'); }
      else m = { ok: false, text: 'Zähle die Kästchen und nimm sie mal den Wert von einem Kästchen.' };
      zeichne();
    }
    if (w === 'neu') { neu(); zeichne(); }
    if (w === 'tipp') g.sprich('Alle Kästchen sind gleich groß. Rechne zuerst aus, wie viel in einem Kästchen ist.', 'tipp');
  });
  neu(); zeichne(); g.sprich('Lege das Verhältnis als Kästchen.');
}
