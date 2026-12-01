/* Mathematik – Block B der Werkstatt (Version 24): Zahlen und Terme mit festen Bildern.
   – starteMittelwert     Türme ausgleichen (Mittelwert), ordnen (Zentralwert), Ausreißer (Kl. 5/6).
   – starteStabzuege      kgV: Stäbe aneinanderlegen bis beide Züge gleich lang sind; ggT: größter Messstab, der in beide passt (Kl. 5/6).
   – starteQuersumme      10 = 9 + 1, 100 = 99 + 1: In Säckchen packen, der Rest ist die Quersumme (Kl. 5/6).
   – starteMillion        Würfel → Stange → Platte → Würfel … bis zur Million (Kl. 5).
   – starteSpiegelgerade  Gegenzahl am Spiegel, Betrag mit dem Maßband, Vergleichen am Thermometer (Kl. 6/7).
   – starteAlgebraKacheln Nullpaare entfernen, zusammenfassen, a · (x + b) als Rechteck (Kl. 7).
   Vorbilder: Mathe sicher können, NCTM Illuminations / Didax Algebra Tiles, Montessori-Perlenmaterial (nur als Idee). */

import { geruest, mischen, wahl, flip, ESC, warte } from './geruest.js';
import { stil, feld, merke, schritte, zt, lies, gleich, leeren, zieher, pruefKn, kopfKn, meld, fokus, ggT, kgV } from './werk.js';

const reiterKlick = (root, f) => root.addEventListener('click', e => { const r = e.target.closest('[data-reiter]'); if (r) f(r.dataset.reiter); });

/* =====================================================================
   Mittelwert als Ausgleichen
   ===================================================================== */
const MW_CSS = `
.mw-turm { cursor: pointer; }
.mw-turm:hover .mw-sockel { fill: var(--info-sanft); }
.mw-turm.gewaehlt .mw-sockel { fill: #ffe08a; }
.mw-oben { animation: mwHeben .25s ease-out forwards; }
@keyframes mwHeben { to { transform: translateY(-10px); } }
`;
const NAMEN = ['Ali', 'Ben', 'Cem', 'Dana', 'Emma', 'Finn', 'Gül'];
export function starteMittelwert(root) {
  stil('mw-stil', MW_CSS);
  let modus = 'ausgleich', w, start, wahlT = null, m, schritt, sortiert, mitteGew;
  const eing = {};
  const g = geruest(root, { etikett: 'Daten', titel: 'Mittelwert: Türme ausgleichen', knoepfe: kopfKn, reiter: [{ id: 'ausgleich', titel: 'Ausgleichen', unter: 'Mittelwert' }, { id: 'zentral', titel: 'Ordnen', unter: 'Zentralwert' }, { id: 'ausreisser', titel: 'Ausreißer', unter: 'Was passt besser?' }] });
  merke(root, eing);
  function neu() {
    leeren(eing); m = null; schritt = 0; wahlT = null; sortiert = false; mitteGew = [];
    if (modus === 'ausgleich') { const n = wahl([4, 5]); let v; do { v = Array.from({ length: n }, () => 1 + Math.floor(Math.random() * 8)); } while (v.reduce((s, x) => s + x, 0) % n || new Set(v).size < 3); w = v; }
    if (modus === 'zentral') { const n = wahl([5, 6, 7]); let v; do { v = Array.from({ length: n }, () => 1 + Math.floor(Math.random() * 9)); } while (n % 2 === 0 && (v.slice().sort((a, b) => a - b)[n / 2 - 1] + v.slice().sort((a, b) => a - b)[n / 2]) % 2); w = v; }
    if (modus === 'ausreisser') { const n = 5; w = Array.from({ length: n - 1 }, () => 2 + Math.floor(Math.random() * 3)); w.splice(Math.floor(Math.random() * n), 0, 9 + Math.floor(Math.random() * 3)); if (w.reduce((s, x) => s + x, 0) % n) w[w.indexOf(Math.max(...w))] += n - (w.reduce((s, x) => s + x, 0) % n); }
    start = w.slice(); w = w.map((v, i) => ({ v, id: 't' + i, name: NAMEN[i] }));
  }
  const summe = () => w.reduce((s, t) => s + t.v, 0), mw = () => summe() / w.length;
  const median = () => { const s = w.map(t => t.v).sort((a, b) => a - b), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
  function bild() {
    const K = 26, B = 64, L = 40, maxH = Math.max(...w.map(t => t.v), 8), H = maxH * K + 70, Wb = L + w.length * (B + 26);
    let s = '';
    for (let y = 0; y <= maxH; y += 1) s += `<line x1="${L - 8}" x2="${Wb}" y1="${H - 40 - y * K}" y2="${H - 40 - y * K}" stroke="var(--rand)" stroke-width="${y % 5 ? .6 : 1.4}"/>${y % 5 === 0 ? `<text x="${L - 14}" y="${H - 36 - y * K}" text-anchor="end" font-size="13" fill="var(--leise)">${y}</text>` : ''}`;
    w.forEach((t, i) => {
      const x = L + 10 + i * (B + 26), gew = wahlT === i, mitte = mitteGew.includes(i);
      s += `<g class="mw-turm${gew ? ' gewaehlt' : ''}" data-turm="${i}" data-id="${t.id}"><rect class="mw-sockel" x="${x - 6}" y="${H - 40 - maxH * K - 8}" width="${B + 12}" height="${maxH * K + 8}" fill="transparent"/>`;
      for (let k = 0; k < t.v; k++) s += `<rect class="${gew && k === t.v - 1 ? 'mw-oben' : ''}" x="${x}" y="${H - 40 - (k + 1) * K + 1}" width="${B}" height="${K - 2}" rx="4" fill="${mitte ? '#2a9d5c' : modus === 'ausreisser' && t.v === Math.max(...w.map(u => u.v)) ? '#d7263d' : '#2f63c9'}" stroke="#fff"/>`;
      s += `<text x="${x + B / 2}" y="${H - 14}" text-anchor="middle" font-size="15" font-weight="800" fill="var(--text)">${t.name}</text><text x="${x + B / 2}" y="${H - 40 - t.v * K - 8}" text-anchor="middle" font-size="14" font-weight="800" fill="var(--leise)">${t.v}</text></g>`;
    });
    if (modus === 'ausreisser' && schritt >= 1) {
      const yM = H - 40 - mw() * K, yZ = H - 40 - median() * K;
      s += `<line x1="${L}" x2="${Wb}" y1="${yM}" y2="${yM}" stroke="#d97706" stroke-width="4" stroke-dasharray="10 6"/><text x="${Wb}" y="${yM - 6}" text-anchor="end" font-size="14" font-weight="800" fill="#d97706">Mittelwert ${zt(mw())}</text>`;
      s += `<line x1="${L}" x2="${Wb}" y1="${yZ}" y2="${yZ}" stroke="#2a9d5c" stroke-width="4"/><text x="${Wb}" y="${yZ + 18}" text-anchor="end" font-size="14" font-weight="800" fill="#2a9d5c">Zentralwert ${zt(median())}</text>`;
    }
    return `<svg class="wk-svg" viewBox="0 0 ${Wb + 10} ${H}" style="max-width:${Math.min(46, Wb / 14)}rem" role="img" aria-label="Würfeltürme">${s}</svg>`;
  }
  function links() {
    const kopf = { ausgleich: `Diese Kinder haben Murmeln gesammelt (je Würfel 1 Murmel). Gleicht die Türme aus, damit alle gleich viel haben.`, zentral: 'Wie viele Bücher haben die Kinder im Monat gelesen? Ordne die Türme der Größe nach.', ausreisser: 'Wie viele Stunden haben die Kinder am Wochenende gezockt?' }[modus];
    return `<p class="wk-aufgabe">${kopf}</p>${bild()}${modus === 'zentral' && !sortiert ? `<div class="wk-wahl" style="justify-content:center"><button type="button" class="kn-gross kn-haupt" data-a="ordnen">⇅ Der Größe nach ordnen</button></div>` : ''}`;
  }
  function rechts() {
    let h = '';
    if (modus === 'ausgleich') {
      const gleichAlle = w.every(t => t.v === w[0].v);
      h += `<h2 class="bereich-titel">Ausgleichen</h2>${schritte(['Ausgleichen', 'Ablesen', 'Rechnen'], schritt)}`;
      if (schritt === 0) h += `<p>Tippe einen Turm an – sein oberster Würfel wird hochgehoben. Tippe dann einen anderen Turm an: Der Würfel wandert dorthin.</p><p class="leise">Es sind <b>${summe()}</b> Würfel – es kommen keine dazu, keiner geht weg.</p>${gleichAlle ? '' : ''}`;
      if (schritt === 1) h += `<p>Alle Türme sind gleich hoch. Das ist der <b>Mittelwert</b>.</p><div class="wk-zeile">Mittelwert: ${feld('m', eing.m, '', true)}</div>${pruefKn('mw')}`;
      if (schritt >= 2) h += `<p>So geht es auch ohne Würfel: Alles zusammenzählen, durch die Anzahl teilen.</p><div class="wk-zeile">(${start.join(' + ')}) : ${start.length} = ${feld('r', eing.r, '', true)}</div>${pruefKn('rech')}`;
    }
    if (modus === 'zentral') {
      const n = w.length;
      h += `<h2 class="bereich-titel">Der Zentralwert steht in der Mitte</h2>${schritte(['Ordnen', 'Mitte finden', 'Ablesen'], schritt)}`;
      if (schritt === 0) h += '<p>Zuerst ordnen: vom kleinsten zum größten Turm.</p>';
      if (schritt === 1) h += `<p>Tippe ${n % 2 ? 'den Turm in der Mitte' : 'die beiden Türme in der Mitte'} an.</p><p class="leise">${n} Türme: ${n % 2 ? `links und rechts davon je ${(n - 1) / 2}` : `links und rechts davon je ${n / 2 - 1}`}.</p>`;
      if (schritt === 2) h += `${n % 2 ? '' : '<p>Bei zwei mittleren Türmen: Der Zentralwert liegt genau zwischen ihnen.</p>'}<div class="wk-zeile">Zentralwert: ${feld('z', eing.z, '', true)}</div>${pruefKn('zen')}`;
    }
    if (modus === 'ausreisser') {
      h += `<h2 class="bereich-titel">Ein Turm ist viel höher</h2>`;
      if (schritt === 0) h += `<p>Ein Kind fällt aus der Reihe – das ist ein <b>Ausreißer</b>.</p><div class="wk-zeile">Mittelwert: ${feld('m', eing.m, '', true)}</div><div class="wk-zeile">Zentralwert: ${feld('z', eing.z, '', true)}</div>${pruefKn('beide')}`;
      if (schritt === 1) h += `<p>Welcher Wert beschreibt besser, wie lange die <b>meisten</b> Kinder gezockt haben?</p><div class="wk-wahl"><button type="button" class="kn-gross" data-w="mw">Mittelwert ${zt(mw())}</button><button type="button" class="kn-gross" data-w="zw">Zentralwert ${zt(median())}</button></div>`;
    }
    return h + meld(m);
  }
  function zeichne() { g.reiter(modus); g.titel({ ausgleich: 'Mittelwert: Türme ausgleichen', zentral: 'Zentralwert: in der Mitte', ausreisser: 'Mittelwert oder Zentralwert?' }[modus]); g.links.innerHTML = links(); g.rechts.innerHTML = rechts(); }
  reiterKlick(root, id => { modus = id; neu(); zeichne(); start_(); });
  root.addEventListener('click', async e => {
    const t = e.target.closest('[data-turm]');
    if (t && modus === 'ausgleich' && schritt === 0) {
      const i = Number(t.dataset.turm);
      if (wahlT === null) { if (w[i].v > 0) wahlT = i; zeichne(); return; }
      if (wahlT === i) { wahlT = null; zeichne(); return; }
      w[wahlT].v--; w[i].v++; wahlT = null; zeichne();
      if (w.every(u => u.v === w[0].v)) { schritt = 1; zeichne(); g.sprich('Ausgeglichen! Alle Türme sind gleich hoch.'); fokus(root); }
      return;
    }
    if (t && modus === 'zentral' && schritt === 1) {
      const i = Number(t.dataset.turm), n = w.length, soll = n % 2 ? [(n - 1) / 2] : [n / 2 - 1, n / 2];
      if (!soll.includes(i)) { m = { ok: false, text: 'Das ist nicht die Mitte. Zähle von beiden Seiten.' }; zeichne(); return; }
      if (!mitteGew.includes(i)) mitteGew.push(i);
      m = null; if (soll.every(k => mitteGew.includes(k))) { schritt = 2; zeichne(); fokus(root); } else zeichne();
      return;
    }
    const wb = e.target.closest('[data-w]');
    if (wb && modus === 'ausreisser' && schritt === 1) {
      if (wb.dataset.w === 'zw') { schritt = 2; m = { ok: true, text: `Richtig. Der Ausreißer zieht den Mittelwert nach oben (${zt(mw())}). Der Zentralwert (${zt(median())}) bleibt bei den meisten Kindern.` }; g.sprich('Bei Ausreißern ist der Zentralwert oft aussagekräftiger.', 'fertig'); }
      else m = { ok: false, text: `Schau auf die Linien: Fast alle Türme liegen unter dem Mittelwert ${zt(mw())}.` };
      zeichne(); return;
    }
    const k = e.target.closest('[data-a]');
    if (!k) return;
    const a = k.dataset.a;
    if (a === 'ordnen') { w.sort((x, y) => x.v - y.v); sortiert = true; schritt = 1; await flip(root, zeichne, 650); g.sprich('Geordnet. Jetzt die Mitte finden.'); }
    if (a === 'mw') { if (lies(eing.m) === w[0].v) { schritt = 2; m = null; zeichne(); fokus(root); } else { m = { ok: false, text: 'Lies ab, wie hoch jetzt jeder Turm ist.' }; zeichne(); } }
    if (a === 'rech') { if (gleich(lies(eing.r), mw())) { schritt = 3; m = { ok: true, text: `Richtig: ${summe()} : ${w.length} = ${zt(mw())}. Rechnen und Ausgleichen geben dasselbe.` }; g.sprich('Der Mittelwert ist die Höhe, wenn alles gerecht verteilt ist.', 'fertig'); } else m = { ok: false, text: `Erst alles zusammenzählen (${summe()}), dann durch ${w.length} teilen.` }; zeichne(); }
    if (a === 'zen') { if (gleich(lies(eing.z), median())) { schritt = 3; m = { ok: true, text: `Richtig: Der Zentralwert ist ${zt(median())}.` }; g.sprich('Die eine Hälfte liegt darunter, die andere darüber.', 'fertig'); } else m = { ok: false, text: w.length % 2 ? 'Lies den grünen Turm ab.' : 'Die Mitte zwischen den beiden grünen Türmen: zusammenzählen, durch 2.' }; zeichne(); }
    if (a === 'beide') {
      const ok1 = gleich(lies(eing.m), mw(), 0.01), ok2 = gleich(lies(eing.z), median(), 0.01);
      if (ok1 && ok2) { schritt = 1; m = null; zeichne(); g.sprich('Beide Werte sind jetzt als Linien eingezeichnet.'); }
      else { m = { ok: false, text: !ok1 ? `Mittelwert: alles zusammen (${summe()}) durch ${w.length}.` : 'Zentralwert: Ordne die Werte im Kopf – welcher steht in der Mitte?' }; zeichne(); }
    }
    if (a === 'neu') { neu(); zeichne(); start_(); }
    if (a === 'tipp') g.sprich(modus === 'ausgleich' ? 'Nimm von den hohen Türmen und gib den niedrigen.' : modus === 'zentral' ? 'Ordnen, dann von außen nach innen zählen.' : 'Der Mittelwert verteilt auch die vielen Stunden des Ausreißers auf alle.', 'tipp');
  });
  function start_() { g.sprich({ ausgleich: 'Gleiche die Türme aus – Würfel für Würfel.', zentral: 'Ordne die Türme, dann findest du die Mitte.', ausreisser: 'Berechne beide Werte und vergleiche.' }[modus]); }
  neu(); zeichne(); start_();
}

/* =====================================================================
   ggT und kgV mit Stabzügen
   ===================================================================== */
export function starteStabzuege(root) {
  stil('stz-stil', '.stz-neu { animation: rein .3s ease-out; transform-box: fill-box; transform-origin: left center; }');
  let modus = 'kgv', a, b, na, nb, mess, m, schritt, versucht;
  const eing = {};
  const g = geruest(root, { etikett: 'Teilbarkeit', titel: 'kgV mit Stabzügen', knoepfe: kopfKn, reiter: [{ id: 'kgv', titel: 'kgV', unter: 'Stäbe aneinanderlegen' }, { id: 'ggt', titel: 'ggT', unter: 'größter Messstab' }] });
  merke(root, eing);
  const KGV = [[2, 3], [3, 4], [4, 6], [2, 5], [3, 5], [4, 5], [6, 8], [6, 9], [4, 10], [3, 8], [6, 10], [5, 6]];
  const GGT = [[12, 18], [8, 12], [9, 15], [10, 15], [12, 16], [14, 21], [16, 24], [18, 24], [6, 15], [20, 30], [12, 20], [15, 25]];
  const zk = zieher(KGV), zg = zieher(GGT);
  function neu() { leeren(eing); m = null; schritt = 0; na = 0; nb = 0; mess = 0; versucht = []; [a, b] = modus === 'kgv' ? zk() : zg(); }
  const FA = '#2f63c9', FB = '#e8a317';
  function bild() {
    const max = modus === 'kgv' ? Math.max(a * b, na * a, nb * b) : Math.max(a, b), L = 30, R = 600, E = (R - L) / max;
    let s = '';
    for (let x = 0; x <= max; x++) s += `<line x1="${L + x * E}" x2="${L + x * E}" y1="30" y2="${modus === 'kgv' ? 200 : 230}" stroke="var(--rand)" stroke-width="${x % 5 ? .5 : 1.2}"/>${x % (max > 40 ? 10 : 5) === 0 ? `<text x="${L + x * E}" y="22" text-anchor="middle" font-size="12" fill="var(--leise)">${x}</text>` : ''}`;
    if (modus === 'kgv') {
      for (let i = 0; i < na; i++) s += `<g class="${i === na - 1 ? 'stz-neu' : ''}"><rect x="${L + i * a * E + 1}" y="50" width="${a * E - 2}" height="44" rx="6" fill="${FA}"/><text x="${L + (i + .5) * a * E}" y="78" text-anchor="middle" font-size="15" font-weight="800" fill="#fff">${a}</text></g>`;
      for (let i = 0; i < nb; i++) s += `<g class="${i === nb - 1 ? 'stz-neu' : ''}"><rect x="${L + i * b * E + 1}" y="120" width="${b * E - 2}" height="44" rx="6" fill="${FB}"/><text x="${L + (i + .5) * b * E}" y="148" text-anchor="middle" font-size="15" font-weight="800" fill="#3a2c00">${b}</text></g>`;
      if (na && na * a === nb * b) s += `<line x1="${L + na * a * E}" x2="${L + na * a * E}" y1="40" y2="180" stroke="#d7263d" stroke-width="4"/><text x="${L + na * a * E}" y="198" text-anchor="middle" font-size="15" font-weight="800" fill="#d7263d">${na * a}</text>`;
      return `<svg class="wk-svg" viewBox="0 0 620 210" role="img" aria-label="Stabzüge">${s}</svg>`;
    }
    s += `<rect x="${L}" y="50" width="${a * E}" height="40" rx="6" fill="none" stroke="${FA}" stroke-width="4"/><text x="${L + a * E + 8}" y="76" font-size="15" font-weight="800" fill="${FA}">${a}</text>`;
    s += `<rect x="${L}" y="140" width="${b * E}" height="40" rx="6" fill="none" stroke="${FB}" stroke-width="4"/><text x="${L + b * E + 8}" y="166" font-size="15" font-weight="800" fill="#b07b00">${b}</text>`;
    if (mess) for (const [y, len] of [[54, a], [144, b]]) {
      const n = Math.floor(len / mess);
      for (let i = 0; i < n; i++) s += `<rect x="${L + i * mess * E + 2}" y="${y}" width="${mess * E - 4}" height="32" rx="5" fill="#2a9d5c" opacity=".85"/>`;
      if (len % mess) s += `<rect x="${L + n * mess * E + 2}" y="${y}" width="${mess * E - 4}" height="32" rx="5" fill="#d7263d" opacity=".5"/><text x="${L + (n + .5) * mess * E}" y="${y + 22}" text-anchor="middle" font-size="16" font-weight="900" fill="#fff">✗</text>`;
    }
    return `<svg class="wk-svg" viewBox="0 0 680 240" role="img" aria-label="Messstab an zwei Strecken">${s}</svg>`;
  }
  function links() {
    return modus === 'kgv'
      ? `<p class="wk-aufgabe">Ein blauer Stab ist ${a} lang, ein gelber ${b}. Lege Stäbe aneinander, bis beide Züge genau gleich lang sind.</p>${bild()}
        <div class="wk-wahl" style="justify-content:center"><button type="button" class="kn-gross" data-a="plusA" style="border-color:${FA}">＋ blauer Stab</button><button type="button" class="kn-gross" data-a="plusB" style="border-color:${FB}">＋ gelber Stab</button><button type="button" class="kn-gross kn-leise" data-a="leer">↺ leeren</button></div>`
      : `<p class="wk-aufgabe">Zwei Strecken: ${a} und ${b}. Welcher Messstab passt in <b>beide</b> genau hinein – ohne Rest? Finde den größten.</p>${bild()}
        <div class="wk-wahl" style="justify-content:center">${Array.from({ length: Math.min(a, b) }, (_, i) => i + 1).map(k => `<button type="button" class="kn-gross${k === mess ? ' gewaehlt' : versucht.includes(k) ? (a % k || b % k ? ' falsch' : ' richtig') : ''}" data-mess="${k}" style="min-width:2.8rem;justify-content:center">${k}</button>`).join('')}</div>`;
  }
  function rechts() {
    let h = '';
    if (modus === 'kgv') {
      h += `<h2 class="bereich-titel">Kleinstes gemeinsames Vielfaches</h2>${schritte(['Stäbe legen', 'kgV'], schritt)}<p class="leise">Blau: ${na ? Array.from({ length: na }, (_, i) => (i + 1) * a).join(', ') : '–'}<br>Gelb: ${nb ? Array.from({ length: nb }, (_, i) => (i + 1) * b).join(', ') : '–'}</p>`;
      if (schritt === 1) h += `<div class="wk-zeile">kgV(${a}, ${b}) = ${feld('k', eing.k, '', true)}</div>${pruefKn('kgv')}`;
    } else {
      h += `<h2 class="bereich-titel">Größter gemeinsamer Teiler</h2>${schritte(['Messstäbe probieren', 'ggT'], schritt)}<p>Tippe unten eine Stablänge an. Grün: passt ohne Rest. Rot: Es bleibt etwas übrig.</p>
        <p class="leise">Passt in beide: ${versucht.filter(k => !(a % k) && !(b % k)).sort((x, y) => x - y).join(', ') || '–'}</p>
        <div class="wk-zeile">ggT(${a}, ${b}) = ${feld('k', eing.k, '', true)}</div>${pruefKn('ggt')}`;
    }
    return h + meld(m);
  }
  function zeichne() { g.reiter(modus); g.titel(modus === 'kgv' ? 'kgV mit Stabzügen' : 'ggT mit dem Messstab'); g.links.innerHTML = links(); g.rechts.innerHTML = rechts(); }
  reiterKlick(root, id => { modus = id; neu(); zeichne(); start_(); });
  root.addEventListener('click', e => {
    const ms = e.target.closest('[data-mess]');
    if (ms) { mess = Number(ms.dataset.mess); if (!versucht.includes(mess)) versucht.push(mess); m = null; zeichne(); g.sprich(a % mess || b % mess ? `${mess} passt nicht in beide.` : `${mess} passt in ${a} und in ${b}.`); return; }
    const k = e.target.closest('[data-a]');
    if (!k) return;
    const w = k.dataset.a;
    if (w === 'plusA' || w === 'plusB') {
      if (schritt) return;
      if (w === 'plusA') { if ((na + 1) * a > a * b * 1.5) { g.sprich('So lang muss es nicht werden.', 'tipp'); return; } na++; } else { if ((nb + 1) * b > a * b * 1.5) { g.sprich('So lang muss es nicht werden.', 'tipp'); return; } nb++; }
      m = null;
      if (na * a === nb * b) { if (na * a === kgV(a, b)) { schritt = 1; g.sprich(`Gleich lang bei ${na * a}! Das ist das erste Mal.`); } else g.sprich(`Gleich lang bei ${na * a}. Gab es vorher schon eine Stelle, an der beide gleich lang waren?`, 'tipp'); }
      zeichne(); if (schritt === 1) fokus(root);
    }
    if (w === 'leer') { na = 0; nb = 0; schritt = 0; m = null; zeichne(); }
    if (w === 'kgv') { if (lies(eing.k) === kgV(a, b)) { schritt = 2; m = { ok: true, text: `Richtig: kgV(${a}, ${b}) = ${kgV(a, b)}. Blau ${na}-mal, gelb ${nb}-mal.` }; g.sprich('Das kgV ist die erste Stelle, an der beide Züge gleich lang sind.', 'fertig'); } else m = { ok: false, text: 'Lies ab, wo die rote Linie steht.' }; zeichne(); }
    if (w === 'ggt') {
      const v = lies(eing.k), gg = ggT(a, b);
      if (v === gg) { schritt = 2; m = { ok: true, text: `Richtig: ggT(${a}, ${b}) = ${gg}. Der Stab passt ${a / gg}-mal und ${b / gg}-mal.` }; mess = gg; g.sprich('Der größte Stab, der in beide Strecken passt.', 'fertig'); }
      else if (v && !(a % v) && !(b % v)) m = { ok: false, text: `${v} passt in beide – aber gibt es einen größeren Stab?` };
      else m = { ok: false, text: v ? `${v} passt nicht in beide. Probiere es mit dem Messstab aus.` : 'Probiere Messstäbe aus.' };
      zeichne();
    }
    if (w === 'neu') { neu(); zeichne(); start_(); }
    if (w === 'tipp') g.sprich(modus === 'kgv' ? 'Lege immer an den kürzeren Zug einen Stab an.' : 'Probiere von groß nach klein: Der erste Stab, der in beide passt, ist der ggT.', 'tipp');
  });
  function start_() { g.sprich(modus === 'kgv' ? 'Lege Stäbe an, bis beide Züge gleich lang sind.' : 'Probiere Messstäbe aus.'); }
  neu(); zeichne(); start_();
}

/* =====================================================================
   Quersummen-Trick: 10 = 9 + 1
   ===================================================================== */
export function starteQuersumme(root) {
  stil('qs-stil', '.qs-rest { animation: rein .4s ease-out both; transform-box: fill-box; transform-origin: center; }');
  let zahl, gepackt, m, schritt, teiler;
  const eing = {};
  const g = geruest(root, { etikett: 'Teilbarkeit', titel: 'Der Quersummen-Trick', knoepfe: kopfKn });
  merke(root, eing);
  function neu() {
    leeren(eing); m = null; schritt = 0; gepackt = false; teiler = wahl([3, 9]);
    do { zahl = 100 + Math.floor(Math.random() * 400); } while (Math.random() < .5 ? zahl % teiler : !(zahl % teiler) && Math.random() < .5);
  }
  const H = () => Math.floor(zahl / 100), Z = () => Math.floor(zahl / 10) % 10, E = () => zahl % 10, QS = () => H() + Z() + E();
  function bild() {
    let s = '', x = 20;
    const rest = (cx, cy, i) => `<circle class="qs-rest" style="animation-delay:${i * 60}ms" cx="${cx}" cy="${cy}" r="9" fill="#d7263d" stroke="#fff" stroke-width="2"/>`;
    let ri = 0;
    // Hunderter: Platten 10×10 (klein)
    for (let i = 0; i < H(); i++) {
      const px = x + i * 70, py = 30;
      s += `<rect x="${px}" y="${py}" width="60" height="60" fill="${gepackt ? '#cfe0ff' : '#2f63c9'}" stroke="#fff"/>`;
      if (gepackt) s += `<rect x="${px + 6}" y="${py + 6}" width="48" height="48" rx="8" fill="#8d6e4a"/><text x="${px + 30}" y="${py + 36}" text-anchor="middle" font-size="15" font-weight="800" fill="#fff">99</text>` + rest(px + 54, py + 54, ri++);
    }
    for (let i = 0; i < Z(); i++) {
      const px = x + i * 34, py = 120;
      s += `<rect x="${px}" y="${py}" width="24" height="90" fill="${gepackt ? '#cfe0ff' : '#2f63c9'}" stroke="#fff"/>`;
      if (gepackt) s += `<rect x="${px + 2}" y="${py + 2}" width="20" height="72" rx="6" fill="#8d6e4a"/><text x="${px + 12}" y="${py + 44}" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">9</text>` + rest(px + 12, py + 82, ri++);
    }
    for (let i = 0; i < E(); i++) s += gepackt ? rest(x + 12 + i * 26, 245, ri++) : `<rect x="${x + i * 26}" y="236" width="20" height="20" fill="#2f63c9" stroke="#fff"/>`;
    return `<svg class="wk-svg" viewBox="0 0 640 270" role="img" aria-label="Zahl aus Hundertern, Zehnern, Einern">${s}</svg>`;
  }
  function links() {
    return `<p class="wk-aufgabe">Ist <b>${zahl}</b> durch ${teiler} teilbar? &nbsp;<span class="leise">${H()} Hunderter, ${Z()} Zehner, ${E()} Einer</span></p>${bild()}
      <div class="wk-wahl" style="justify-content:center"><button type="button" class="kn-gross kn-haupt" data-a="packen" ${gepackt ? 'disabled' : ''}>📦 In 9er-Säckchen packen</button></div>
      ${gepackt ? '<p class="leise" style="text-align:center">Braun: volle Säckchen (99 und 9 sind durch 9 und durch 3 teilbar). Rot: der Rest.</p>' : ''}`;
  }
  function rechts() {
    let h = `<h2 class="bereich-titel">10 = 9 + 1, &nbsp;100 = 99 + 1</h2>${schritte(['Packen', 'Rest zählen', 'Entscheiden'], schritt)}`;
    if (schritt === 0) h += '<p>Aus jedem Zehner kann man 9 in ein Säckchen packen – 1 bleibt übrig. Aus jedem Hunderter 99 – wieder bleibt 1 übrig.</p>';
    if (schritt === 1) h += `<div class="wk-zeile">Rote Reste: ${feld('r', eing.r, '', true)}</div>${pruefKn('rest')}`;
    if (schritt >= 2) h += `<p class="fl-formel">Rest = ${H()} + ${Z()} + ${E()} = ${QS()} &nbsp;(Quersumme)</p><p>Die Säckchen sind immer durch ${teiler} teilbar. Es kommt nur auf den Rest an: Ist ${QS()} durch ${teiler} teilbar?</p>
      <div class="wk-wahl"><button type="button" class="kn-gross" data-w="ja">Ja, ${zahl} ist durch ${teiler} teilbar</button><button type="button" class="kn-gross" data-w="nein">Nein</button></div>`;
    return h + meld(m);
  }
  function zeichne() { g.links.innerHTML = links(); g.rechts.innerHTML = rechts(); }
  root.addEventListener('click', e => {
    const wb = e.target.closest('[data-w]');
    if (wb && schritt === 2) {
      const ja = wb.dataset.w === 'ja', ist = zahl % teiler === 0;
      if (ja === ist) { schritt = 3; m = { ok: true, text: `Richtig: Quersumme ${QS()} ${ist ? 'ist' : 'ist nicht'} durch ${teiler} teilbar, also ${ist ? 'ist' : 'ist auch'} ${zahl} ${ist ? `durch ${teiler} teilbar (${zahl} : ${teiler} = ${zahl / teiler})` : `nicht durch ${teiler} teilbar`}.` }; g.sprich('Das ist der ganze Trick: Die Säckchen sind immer teilbar, nur der Rest entscheidet.', 'fertig'); }
      else m = { ok: false, text: `Prüfe den Rest: Ist ${QS()} durch ${teiler} teilbar?` };
      zeichne(); return;
    }
    const k = e.target.closest('[data-a]');
    if (!k) return;
    if (k.dataset.a === 'packen') { gepackt = true; schritt = 1; zeichne(); g.sprich('Gepackt! Zähle die roten Reste.'); fokus(root); }
    if (k.dataset.a === 'rest') { if (lies(eing.r) === QS()) { schritt = 2; m = null; zeichne(); } else { m = { ok: false, text: 'Jeder Hunderter und jeder Zehner lässt 1 Rest übrig, jeder Einer ist selbst ein Rest.' }; zeichne(); } }
    if (k.dataset.a === 'neu') { neu(); zeichne(); g.sprich('Neue Zahl – pack sie in Säckchen.'); }
    if (k.dataset.a === 'tipp') g.sprich('Rest = Anzahl Hunderter + Anzahl Zehner + Anzahl Einer.', 'tipp');
  });
  neu(); zeichne(); g.sprich('Pack die Zahl in 9er-Säckchen.');
}

/* =====================================================================
   Eine Million: Würfel – Stange – Platte
   ===================================================================== */
const STUFEN = [
  { n: 1, name: 'Würfel', d: [1, 1, 1], gr: '1 cm' },
  { n: 10, name: 'Stange', d: [10, 1, 1], gr: '10 cm lang' },
  { n: 100, name: 'Platte', d: [10, 1, 10], gr: '10 cm × 10 cm' },
  { n: 1000, name: 'Würfel', d: [10, 10, 10], gr: '10 cm hoch – so groß wie ein Liter-Tetrapak' },
  { n: 10000, name: 'Stange', d: [100, 10, 10], gr: '1 m lang' },
  { n: 100000, name: 'Platte', d: [100, 10, 100], gr: '1 m × 1 m, 10 cm hoch' },
  { n: 1000000, name: 'Würfel', d: [100, 100, 100], gr: '1 m × 1 m × 1 m – ein Kubikmeter!' },
];
export function starteMillion(root) {
  stil('mi-stil', '.mi-bau { animation: rein .5s ease-out; transform-box: fill-box; transform-origin: center bottom; }');
  let st, m, offen;
  const eing = {};
  const g = geruest(root, { etikett: 'Große Zahlen', titel: 'Bis zur Million', knoepfe: `<button type="button" class="kn-gross kn-leise" data-a="neu">↺ Von vorn</button>` });
  merke(root, eing);
  function neu() { st = 0; m = null; offen = false; leeren(eing); }
  // Isometrische Kiste mit Gitterlinien im Abstand der vorigen Stufe
  function kiste(d, teil) {
    const [X, Y, Z] = d, c = Math.cos(Math.PI / 6), sn = .5;
    const S = Math.min(70, 560 / ((X + Z) * c), 330 / (Y + (X + Z) * sn));
    const cx = 320 - (X - Z) * c * S / 2, by = 345;
    const P = (x, y, z) => [cx + (x - z) * c * S, by - y * S + (x + z - X - Z) * sn * S];
    const poly = (pts, f) => `<polygon points="${pts.map(p => P(...p).map(v => v.toFixed(1)).join(',')).join(' ')}" fill="${f}" stroke="#123" stroke-width="1.6" stroke-linejoin="round"/>`;
    let o = poly([[0, Y, 0], [X, Y, 0], [X, Y, Z], [0, Y, Z]], '#7fb0ff') + poly([[X, 0, 0], [X, Y, 0], [X, Y, Z], [X, 0, Z]], '#2f63c9') + poly([[0, 0, Z], [X, 0, Z], [X, Y, Z], [0, Y, Z]], '#4a82e6');
    const lin = (a, b) => { const [x1, y1] = P(...a), [x2, y2] = P(...b); return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#fff" stroke-opacity=".7" stroke-width="1"/>`; };
    const [tx, ty, tz] = teil;
    for (let x = tx; x < X; x += tx) o += lin([x, Y, 0], [x, Y, Z]) + lin([x, 0, Z], [x, Y, Z]);
    for (let z = tz; z < Z; z += tz) o += lin([0, Y, z], [X, Y, z]) + lin([X, 0, z], [X, Y, z]);
    for (let y = ty; y < Y; y += ty) o += lin([X, y, 0], [X, y, Z]) + lin([0, y, Z], [X, y, Z]);
    return o;
  }
  function links() {
    const S = STUFEN[st], vor = STUFEN[Math.max(0, st - 1)];
    return `<p class="wk-aufgabe">${st === 0 ? 'Ein kleiner Würfel: 1 cm lang, 1 cm breit, 1 cm hoch.' : `10 ${STUFEN[st - 1].name === 'Würfel' ? 'Würfel' : STUFEN[st - 1].name + 'n'} zusammen ergeben ${S.name === 'Würfel' ? 'einen' : 'eine'} <b>${S.name}</b>.`}</p>
      <svg class="wk-svg mi-bau" viewBox="0 0 640 360" role="img" aria-label="${S.name}">${kiste(S.d, st ? vor.d : S.d)}</svg>
      <div class="wk-wahl" style="justify-content:center"><button type="button" class="kn-gross kn-haupt" data-a="weiter" ${st === 6 || offen ? 'disabled' : ''}>× 10 bündeln ▶</button></div>`;
  }
  function rechts() {
    const S = STUFEN[st];
    let h = `<h2 class="bereich-titel">Stufe ${st + 1} von 7: ${S.name}</h2><ol class="leise" style="padding-left:1.2rem">${STUFEN.slice(0, st + 1).map((t, i) => `<li>${t.name}: <b>${i < st || !offen ? t.n.toLocaleString('de-DE') : '?'}</b> kleine Würfel</li>`).join('')}</ol>`;
    if (offen) h += `<div class="wk-zeile">Wie viele kleine Würfel? ${feld('n', eing.n)}</div>${pruefKn()}`;
    else h += `<p>Größe: <b>${S.gr}</b></p>`;
    if (st === 6 && !offen) h += '<p class="sg-merke">Eine Million kleine Würfel füllen einen Kubikmeter. Würdest du jede Sekunde einen Würfel legen, bräuchtest du mehr als 11 Tage – ohne Pause.</p>';
    return h + meld(m);
  }
  function zeichne() { g.links.innerHTML = links(); g.rechts.innerHTML = rechts(); }
  root.addEventListener('click', e => {
    const k = e.target.closest('[data-a]');
    if (!k) return;
    if (k.dataset.a === 'weiter' && st < 6) { st++; offen = true; leeren(eing); m = null; zeichne(); g.sprich(`Zehn zusammen: Wie viele kleine Würfel stecken ${STUFEN[st].name === 'Würfel' ? 'im großen Würfel' : 'in der ' + STUFEN[st].name}?`); fokus(root); }
    if (k.dataset.a === 'pruefen') {
      const v = lies(String(eing.n ?? '').replace(/\./g, ''));
      if (v === STUFEN[st].n) { offen = false; m = { ok: true, text: `Richtig: ${STUFEN[st].n.toLocaleString('de-DE')} = 10 · ${STUFEN[st - 1].n.toLocaleString('de-DE')}` }; zeichne(); g.sprich(st === 6 ? 'Eine Million!' : `Weiter bündeln!`, st === 6 ? 'fertig' : 'info'); }
      else { m = { ok: false, text: `Es sind 10 ${STUFEN[st - 1].name === 'Würfel' ? 'Würfel' : STUFEN[st - 1].name + 'n'} mit je ${STUFEN[st - 1].n.toLocaleString('de-DE')} kleinen Würfeln.` }; zeichne(); }
    }
    if (k.dataset.a === 'neu') { neu(); zeichne(); g.sprich('Bündle immer 10 zusammen.'); }
  });
  neu(); zeichne(); g.sprich('Bündle immer 10 zusammen – bis zur Million.');
}

/* =====================================================================
   Zahlengerade mit Spiegel
   ===================================================================== */
export function starteSpiegelgerade(root) {
  stil('sg2-stil', '.sg2-ziel { cursor: pointer; } .sg2-ziel:hover circle { fill: var(--info-sanft); }');
  let modus = 'gegen', a, b, m, schritt, gewaehlt, band;
  const eing = {};
  const g = geruest(root, { etikett: 'Negative Zahlen', titel: 'Gegenzahl am Spiegel', knoepfe: kopfKn, reiter: [{ id: 'gegen', titel: 'Gegenzahl', unter: 'Spiegel bei 0' }, { id: 'betrag', titel: 'Betrag', unter: 'Abstand zur 0' }, { id: 'thermo', titel: 'Vergleichen', unter: 'Thermometer' }] });
  merke(root, eing);
  function neu() { leeren(eing); m = null; schritt = 0; gewaehlt = null; band = false; do { a = Math.floor(Math.random() * 19) - 9; b = Math.floor(Math.random() * 19) - 9; } while (!a || a === b || (modus === 'thermo' && Math.sign(a) === Math.sign(b) && Math.random() < .3)); if (modus === 'thermo' && Math.random() < .6) { a = -Math.abs(a); b = -Math.abs(b); if (a === b) b = a - 2; } }
  const X = v => 320 + v * 29;
  function gerade() {
    let s = `<line x1="20" y1="120" x2="620" y2="120" stroke="var(--text)" stroke-width="3"/>`;
    s += `<rect x="317" y="20" width="6" height="150" rx="3" fill="#7fb0ff" opacity=".8"/><text x="320" y="14" text-anchor="middle" font-size="13" font-weight="800" fill="#2f63c9">Spiegel</text>`;
    for (let v = -10; v <= 10; v++) {
      s += `<line x1="${X(v)}" y1="110" x2="${X(v)}" y2="130" stroke="var(--text)" stroke-width="${v ? 1.5 : 3}"/><text x="${X(v)}" y="152" text-anchor="middle" font-size="14" font-weight="700" fill="${v < 0 ? '#d7263d' : 'var(--text)'}">${v < 0 ? '−' + -v : v}</text>`;
      if (modus === 'gegen' && schritt === 0) s += `<g class="sg2-ziel" data-v="${v}"><rect x="${X(v) - 14}" y="95" width="28" height="70" fill="transparent"/></g>`;
    }
    s += `<circle cx="${X(a)}" cy="120" r="12" fill="#2f63c9" stroke="#fff" stroke-width="3"/>`;
    if (modus === 'gegen' && gewaehlt !== null) s += `<circle cx="${X(gewaehlt)}" cy="120" r="12" fill="${gewaehlt === -a ? '#2a9d5c' : '#d7263d'}" stroke="#fff" stroke-width="3"/>`;
    if (modus === 'gegen' && schritt >= 1) s += `<path d="M${X(a)} 104 Q 320 ${30} ${X(-a)} 104" fill="none" stroke="#2a9d5c" stroke-width="3" stroke-dasharray="7 5" marker-end="url(#sp)"/><defs><marker id="sp" markerWidth="10" markerHeight="10" refX="5" refY="5" orient="auto"><path d="M0 0 10 5 0 10Z" fill="#2a9d5c"/></marker></defs>`;
    if (modus === 'betrag' && band) { const x1 = Math.min(X(0), X(a)), w = Math.abs(X(a) - X(0)); s += `<rect x="${x1}" y="70" width="${w}" height="20" rx="4" fill="#ffd34d" stroke="#b07b00"/>` + Array.from({ length: Math.abs(a) + 1 }, (_, i) => `<line x1="${x1 + i * 29}" x2="${x1 + i * 29}" y1="70" y2="80" stroke="#7a5200"/>`).join(''); }
    return `<svg class="wk-svg" viewBox="0 0 640 175" role="img" aria-label="Zahlengerade">${s}</svg>`;
  }
  function thermo() {
    const Y = v => 135 - v * 7.5;
    let s = `<rect x="280" y="10" width="40" height="252" rx="20" fill="var(--flaeche)" stroke="var(--text)" stroke-width="3"/>`;
    for (let v = -15; v <= 15; v += 1) s += `<line x1="${v % 5 ? 320 : 312}" x2="330" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--text)" stroke-width="${v % 5 ? 1 : 2}"/>${v % 5 === 0 ? `<text x="345" y="${Y(v) + 5}" font-size="14" font-weight="700" fill="${v < 0 ? '#2f63c9' : v > 0 ? '#d7263d' : 'var(--text)'}">${v < 0 ? '−' + -v : v} °C</text>` : ''}`;
    if (schritt >= 1) for (const [v, f, t] of [[a, '#7a3cc2', 'Montag'], [b, '#e8a317', 'Dienstag']]) s += `<line x1="200" x2="300" y1="${Y(v)}" y2="${Y(v)}" stroke="${f}" stroke-width="4"/><text x="195" y="${Y(v) + 5}" text-anchor="end" font-size="15" font-weight="800" fill="${f}">${t}: ${zt(v)} °C</text>`;
    return `<svg class="wk-svg" viewBox="0 0 640 270" style="max-width:32rem" role="img" aria-label="Thermometer">${s}</svg>`;
  }
  function links() {
    if (modus === 'gegen') return `<p class="wk-aufgabe">Bei 0 steht ein Spiegel. Wo ist das Spiegelbild von <b>${zt(a)}</b>? Tippe die Stelle an.</p>${gerade()}`;
    if (modus === 'betrag') return `<p class="wk-aufgabe">Wie weit ist <b>${zt(a)}</b> von der 0 entfernt?</p>${gerade()}<div class="wk-wahl" style="justify-content:center"><button type="button" class="kn-gross kn-haupt" data-a="band" ${band ? 'disabled' : ''}>📏 Maßband anlegen</button></div>`;
    return `<p class="wk-aufgabe">Montag: <b>${zt(a)} °C</b>, Dienstag: <b>${zt(b)} °C</b>. An welchem Tag war es wärmer?</p>${thermo()}`;
  }
  function rechts() {
    let h = '';
    if (modus === 'gegen') { h += `<h2 class="bereich-titel">Gegenzahl</h2><p>Die Gegenzahl ist genauso weit von 0 entfernt – nur auf der anderen Seite.</p>`; if (schritt >= 1) h += `<p class="fl-formel">Gegenzahl von ${zt(a)} ist ${zt(-a)}</p><p class="leise">Gegenzahl der Gegenzahl: wieder ${zt(a)} – zweimal spiegeln.</p>`; }
    if (modus === 'betrag') { h += `<h2 class="bereich-titel">Betrag = Abstand zur 0</h2><p>Ein Abstand ist nie negativ.</p>`; if (band) h += `<div class="wk-zeile">|${zt(a)}| = ${feld('b', eing.b, '', true)}</div>${pruefKn('betrag')}`; }
    if (modus === 'thermo') { h += `<h2 class="bereich-titel">Weiter oben ist wärmer</h2>`; h += schritt === 0 ? `<div class="wk-wahl"><button type="button" class="kn-gross" data-t="a">Montag</button><button type="button" class="kn-gross" data-t="b">Dienstag</button></div><p class="leise">Erst überlegen – dann zeigt das Thermometer beide Werte.</p>` : `<p class="fl-formel">${zt(Math.max(a, b))} > ${zt(Math.min(a, b))}</p><p class="leise">Auf der Zahlengeraden: weiter rechts ist größer. Am Thermometer: weiter oben.</p>`; }
    return h + meld(m);
  }
  function zeichne() { g.reiter(modus); g.titel({ gegen: 'Gegenzahl am Spiegel', betrag: 'Betrag mit dem Maßband', thermo: 'Vergleichen am Thermometer' }[modus]); g.links.innerHTML = links(); g.rechts.innerHTML = rechts(); }
  reiterKlick(root, id => { modus = id; neu(); zeichne(); start_(); });
  root.addEventListener('click', e => {
    const z = e.target.closest('[data-v]');
    if (z && modus === 'gegen' && schritt === 0) {
      gewaehlt = Number(z.dataset.v);
      if (gewaehlt === -a) { schritt = 1; m = { ok: true, text: `Richtig: ${zt(a)} und ${zt(-a)} sind beide ${Math.abs(a)} von der 0 entfernt.` }; g.sprich('Gespiegelt!', 'fertig'); }
      else m = { ok: false, text: gewaehlt === a ? 'Das ist die Zahl selbst.' : `${zt(gewaehlt)} ist ${Math.abs(gewaehlt)} von der 0 entfernt, ${zt(a)} aber ${Math.abs(a)}.` };
      zeichne(); return;
    }
    const t = e.target.closest('[data-t]');
    if (t && modus === 'thermo' && schritt === 0) {
      const ok = (t.dataset.t === 'a') === (a > b);
      schritt = 1; m = ok ? { ok: true, text: `Richtig: ${zt(Math.max(a, b))} °C ist wärmer.` } : { ok: false, text: `Schau aufs Thermometer: ${zt(Math.max(a, b))} °C liegt weiter oben – es ist wärmer.` };
      zeichne(); if (ok) g.sprich('Bei negativen Zahlen: Je näher an 0, desto größer.', 'fertig'); return;
    }
    const k = e.target.closest('[data-a]');
    if (!k) return;
    if (k.dataset.a === 'band') { band = true; zeichne(); fokus(root); }
    if (k.dataset.a === 'betrag') { if (lies(eing.b) === Math.abs(a)) { m = { ok: true, text: `Richtig: |${zt(a)}| = ${Math.abs(a)}` }; g.sprich('Der Betrag ist der Abstand – ohne Vorzeichen.', 'fertig'); } else m = { ok: false, text: 'Zähle die Striche auf dem Maßband. Ein Abstand ist nie negativ.' }; zeichne(); }
    if (k.dataset.a === 'neu') { neu(); zeichne(); start_(); }
    if (k.dataset.a === 'tipp') g.sprich(modus === 'thermo' ? '−3 °C ist wärmer als −7 °C: Es fehlen nur 3 Grad bis 0.' : 'Zähle die Schritte bis zur 0.', 'tipp');
  });
  function start_() { g.sprich({ gegen: 'Spiegel die Zahl an der 0.', betrag: 'Leg das Maßband an.', thermo: 'Welcher Tag war wärmer?' }[modus]); }
  neu(); zeichne(); start_();
}

/* =====================================================================
   Algebra-Kacheln
   ===================================================================== */
const AK_CSS = `
.alk-feld { display: flex; flex-wrap: wrap; gap: .5rem; align-items: flex-end; min-height: 8rem; padding: .8rem; border: 2px dashed var(--rand); border-radius: 14px; background: var(--flaeche); }
.alk-k { border: 3px solid rgba(0,0,0,.35); border-radius: 6px; display: grid; place-items: center; font: 800 1.05rem var(--schrift); cursor: pointer; transition: transform .15s, opacity .35s; }
.alk-k:hover { transform: translateY(-3px); }
.alk-x { width: 2.2rem; height: 6rem; }
.alk-1 { width: 2.2rem; height: 2.2rem; }
.alk-pos.alk-x { background: #2a9d5c; color: #fff; }
.alk-pos.alk-1 { background: #f2b72e; color: #3a2c00; }
.alk-neg { background: #d7263d; color: #fff; }
.alk-k.gewaehlt { outline: 4px solid var(--akzent); outline-offset: 2px; transform: translateY(-4px); }
.alk-k.weg { opacity: 0; transform: scale(.2); }
.alk-rechteck { display: inline-grid; gap: 3px; margin: .4rem 0; }
.alk-rechteck .alk-k { cursor: default; }
.alk-rechteck .alk-x { width: 6rem; height: 2.2rem; }
.alk-rand { font: 800 1rem var(--schrift); color: var(--leise); display: grid; place-items: center; }
`;
export function starteAlgebraKacheln(root) {
  stil('alk-stil', AK_CSS);
  let modus = 'zus', kach, gew, m, schritt, auf, zeilen;
  const eing = {};
  const g = geruest(root, { etikett: 'Terme', titel: 'Algebra-Kacheln', knoepfe: kopfKn, reiter: [{ id: 'zus', titel: 'Zusammenfassen', unter: 'Nullpaare entfernen' }, { id: 'mal', titel: 'Ausmultiplizieren', unter: 'a · (x + b) als Rechteck' }] });
  merke(root, eing);
  const term = t => t.map((s, i) => { const v = s.c, n = s.x ? (Math.abs(v) === 1 ? 'x' : Math.abs(v) + 'x') : Math.abs(v); return i === 0 ? (v < 0 ? '−' : '') + n : (v < 0 ? ' − ' : ' + ') + n; }).join('');
  function neu() {
    leeren(eing); m = null; schritt = 0; gew = null; zeilen = 0;
    if (modus === 'zus') {
      let teile;
      do {
        teile = mischen([{ x: 1, c: 1 + Math.floor(Math.random() * 4) }, { x: 1, c: -(1 + Math.floor(Math.random() * 3)) }, { x: 0, c: 1 + Math.floor(Math.random() * 5) }, { x: 0, c: -(1 + Math.floor(Math.random() * 5)) }]);
      } while (teile[0].c < 0);
      auf = teile; let id = 0;
      kach = teile.flatMap(t => Array.from({ length: Math.abs(t.c) }, () => ({ x: t.x, s: Math.sign(t.c), id: 'k' + id++ })));
    } else auf = { a: 2 + Math.floor(Math.random() * 3), b: 1 + Math.floor(Math.random() * 4) };
  }
  const sx = () => kach.filter(k => k.x && !k.weg).reduce((s, k) => s + k.s, 0), s1 = () => kach.filter(k => !k.x && !k.weg).reduce((s, k) => s + k.s, 0);
  const paareDa = () => [1, 0].some(x => kach.some(k => k.x === x && !k.weg && k.s > 0) && kach.some(k => k.x === x && !k.weg && k.s < 0));
  function links() {
    if (modus === 'zus') {
      const sortiert = schritt >= 1 ? [...kach.filter(k => k.x), ...kach.filter(k => !k.x)] : kach;
      return `<p class="wk-aufgabe">Fasse zusammen: <b>${term(auf)}</b></p>
        <div class="alk-feld">${sortiert.filter(k => !k.weg).map(k => `<button type="button" class="alk-k alk-${k.x ? 'x' : '1'} ${k.s > 0 ? 'alk-pos' : 'alk-neg'}${gew === k.id ? ' gewaehlt' : ''}" data-k="${k.id}" data-id="${k.id}" aria-label="${k.s < 0 ? 'minus ' : ''}${k.x ? 'x' : '1'}">${k.s < 0 ? '−' : ''}${k.x ? 'x' : '1'}</button>`).join('')}</div>
        <p class="leise">Grün: x · Gelb: 1 · Rot: negativ. Ein positives und ein negatives gleiches Teil heben sich auf – ein <b>Nullpaar</b>.</p>`;
    }
    const { a, b } = auf;
    const kopf = `<span></span><span class="alk-rand" style="grid-column:span 1">x</span>${Array.from({ length: b }, () => '<span class="alk-rand">1</span>').join('')}`;
    const reihen = Array.from({ length: a }, (_, r) => `<span class="alk-rand">${r < zeilen ? 1 : ''}</span>${r < zeilen ? `<span class="alk-k alk-x alk-pos">x</span>${Array.from({ length: b }, () => '<span class="alk-k alk-1 alk-pos">1</span>').join('')}` : `<span style="border:2px dashed var(--rand);border-radius:6px;grid-column:span ${b + 1};height:2.2rem"></span>`}`).join('');
    return `<p class="wk-aufgabe">Multipliziere aus: <b>${a} · (x + ${b})</b> &nbsp;<span class="leise">${a} Reihen, jede ist x + ${b} lang</span></p>
      <div class="alk-rechteck" style="grid-template-columns:2rem 6rem repeat(${b},2.2rem)">${kopf}${reihen}</div>
      <div class="wk-wahl"><button type="button" class="kn-gross kn-haupt" data-a="zeile" ${zeilen >= a ? 'disabled' : ''}>＋ Reihe legen</button></div>`;
  }
  function rechts() {
    let h = '';
    if (modus === 'zus') {
      h += `<h2 class="bereich-titel">Nullpaare entfernen</h2>${schritte(['Nullpaare weg', 'Ablesen'], schritt)}`;
      if (schritt === 0) h += '<p>Tippe ein Teil an und dann ein passendes Teil mit anderem Vorzeichen. Beide verschwinden.</p>';
      if (schritt >= 1) h += `<p>Keine Nullpaare mehr. Lies den Term ab:</p><div class="wk-zeile">${feld('x', eing.x, '', true, 'Anzahl x')} x + ${feld('e', eing.e, '', true, 'Zahl')}</div><p class="leise">Negativ? Schreibe −. Kein x mehr? Schreibe 0.</p>${pruefKn('zus')}`;
    } else {
      const { a, b } = auf;
      h += `<h2 class="bereich-titel">Rechteck legen</h2>${schritte(['Reihen legen', 'Zählen'], zeilen >= a ? 1 + (schritt >= 1) : 0)}`;
      if (zeilen >= a) h += `<p>Zähle die Kacheln im Rechteck.</p><div class="wk-zeile">${a} · (x + ${b}) = ${feld('x', eing.x, '', true, 'Anzahl x')} x + ${feld('e', eing.e, '', true, 'Zahl')}</div>${pruefKn('mal')}`;
      else h += `<p>Lege ${a} Reihen. Jede Reihe besteht aus einem x und ${b} Einsen.</p>`;
    }
    return h + meld(m);
  }
  function zeichne() { g.reiter(modus); g.titel(modus === 'zus' ? 'Algebra-Kacheln: zusammenfassen' : 'Algebra-Kacheln: ausmultiplizieren'); g.links.innerHTML = links(); g.rechts.innerHTML = rechts(); }
  reiterKlick(root, id => { modus = id; neu(); zeichne(); start_(); });
  root.addEventListener('click', async e => {
    const kk = e.target.closest('[data-k]');
    if (kk && modus === 'zus' && schritt === 0) {
      const k = kach.find(q => q.id === kk.dataset.k);
      if (!gew) { gew = k.id; zeichne(); return; }
      const g1 = kach.find(q => q.id === gew);
      if (g1.id === k.id) { gew = null; zeichne(); return; }
      if (g1.x !== k.x) { gew = k.id; m = { ok: false, text: 'x und 1 heben sich nicht auf – das sind verschiedene Sorten.' }; zeichne(); return; }
      if (g1.s === k.s) { gew = k.id; m = { ok: false, text: 'Gleiches Vorzeichen – das ist kein Nullpaar.' }; zeichne(); return; }
      m = null;
      [g1, k].forEach(q => root.querySelector(`[data-k="${q.id}"]`)?.classList.add('weg'));
      await warte(350);
      g1.weg = k.weg = true; gew = null;
      if (!paareDa()) { schritt = 1; await flip(root, zeichne, 500); g.sprich('Alle Nullpaare sind weg. Jetzt ablesen.'); fokus(root); } else zeichne();
      return;
    }
    const b = e.target.closest('[data-a]');
    if (!b) return;
    const w = b.dataset.a;
    if (w === 'zeile' && zeilen < auf.a) { zeilen++; zeichne(); if (zeilen === auf.a) { g.sprich('Das Rechteck ist fertig.'); fokus(root); } }
    if (w === 'zus') {
      const vx = lies(eing.x), ve = lies(eing.e);
      if (vx === sx() && ve === s1()) { schritt = 2; const erg = [sx() ? { x: 1, c: sx() } : null, s1() ? { x: 0, c: s1() } : null].filter(Boolean); m = { ok: true, text: `Richtig: ${term(auf)} = ${erg.length ? term(erg) : '0'}` }; g.sprich('Gleiche Sorten zusammenfassen – Nullpaare fallen weg.', 'fertig'); }
      else m = { ok: false, text: vx !== sx() ? 'Zähle die x-Kacheln (rot zählt negativ).' : 'Zähle die kleinen Kacheln (rot zählt negativ).' };
      zeichne();
    }
    if (w === 'mal') {
      const { a, b: bb } = auf;
      if (lies(eing.x) === a && lies(eing.e) === a * bb) { schritt = 1; m = { ok: true, text: `Richtig: ${a} · (x + ${bb}) = ${a}x + ${a * bb}` }; g.sprich('Jede Reihe bekommt ein x und die Einsen – der Faktor wirkt auf beide Summanden.', 'fertig'); }
      else m = { ok: false, text: lies(eing.e) === bb ? `Nicht nur die erste Reihe: Es sind ${a} Reihen mit je ${bb} Einsen.` : 'Zähle grüne und gelbe Kacheln getrennt.' };
      zeichne();
    }
    if (w === 'neu') { neu(); zeichne(); start_(); }
    if (w === 'tipp') g.sprich(modus === 'zus' ? 'Ein grünes x und ein rotes −x ergeben zusammen 0.' : 'Zähle alle x-Kacheln und alle Einsen.', 'tipp');
  });
  function start_() { g.sprich(modus === 'zus' ? 'Entferne die Nullpaare.' : 'Lege das Rechteck Reihe für Reihe.'); }
  neu(); zeichne(); start_();
}
