/* Mathematik – Blöcke C und D der Werkstatt (Version 24): Geometrie, Gleichungen, Zufall mit festen Bildern.
   – starteWinkelsumme    Ecken abreißen und an einer Geraden (Dreieck) bzw. um einen Punkt (Viereck) anlegen.
   – starteKreuzung       Winkel an Geradenkreuzungen: gleich große Winkel färben, Gerade verschieben.
   – starteZirkel         Dreieck aus drei Seiten mit Zirkel konstruieren – und wann es nicht geht.
   – starteFlaechenUmbau  Parallelogramm: Dreieck abschneiden; Trapez: gedrehte Kopie anlegen.
   – starteQuadernetz     Gegenseiten im Netz finden, Oberfläche aus drei Rechteckpaaren.
   – starteBallonwaage    Waage mit Gewichten und Ballons: auf beiden Seiten dasselbe tun.
   – starteDrehen         Verschieben, Drehen um einen Punkt, Drehsymmetrie.
   – starteZweiWuerfel    Augensummen: 100-mal würfeln und die 36er-Tafel.
   Vorbilder: Mathe sicher können, GeoGebra-Materialien, PhET „Equality Explorer“ (nur als Idee), Toy Theater. */

import { geruest, mischen, wahl, ESC, warte, bewegung } from './geruest.js';
import { stil, feld, merke, schritte, zt, lies, gleich, leeren, zieher, pruefKn, kopfKn, meld, fokus, ggT } from './werk.js';

const reiterKlick = (root, f) => root.addEventListener('click', e => { const r = e.target.closest('[data-reiter]'); if (r) f(r.dataset.reiter); });
const RAD = Math.PI / 180;
const pt = ([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`;
const keil = (V, s, sw, r) => { const A = [V[0] + r * Math.cos(s), V[1] + r * Math.sin(s)], B = [V[0] + r * Math.cos(s + sw), V[1] + r * Math.sin(s + sw)]; return `M${pt(V)} L${pt(A)} A${r} ${r} 0 ${sw > Math.PI ? 1 : 0} 1 ${pt(B)} Z`; };
/** Innenwinkel eines konvexen Polygons: Start-Richtung und Größe (im Bildschirm-Uhrzeigersinn) */
function ecken(P) {
  return P.map((V, i) => {
    const A = P[(i + P.length - 1) % P.length], B = P[(i + 1) % P.length];
    const a1 = Math.atan2(A[1] - V[1], A[0] - V[0]), a2 = Math.atan2(B[1] - V[1], B[0] - V[0]);
    let d = ((a2 - a1) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI);
    return d > Math.PI ? { V, s: a2, sw: 2 * Math.PI - d } : { V, s: a1, sw: d };
  });
}
function animiere(dauer, f) { return new Promise(res => { if (!bewegung()) { f(1); res(); return; } const t0 = performance.now(); const s = now => { const t = Math.min(1, (now - t0) / dauer); f(t < .5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2); if (t < 1) requestAnimationFrame(s); else res(); }; requestAnimationFrame(s); }); }
const FW = ['#d7263d', '#2f63c9', '#2a9d5c', '#e8a317'];
const GR = ['α', 'β', 'γ', 'δ'];

/* =====================================================================
   Winkelsumme: Ecken abreißen
   ===================================================================== */
export function starteWinkelsumme(root) {
  stil('ws-stil', '');
  let modus = 'dreieck', P, E, gerissen, m, schritt, frage;
  const eing = {};
  const g = geruest(root, { etikett: 'Geometrie', titel: 'Winkelsumme im Dreieck', knoepfe: kopfKn, reiter: [{ id: 'dreieck', titel: 'Dreieck', unter: 'an einer Geraden' }, { id: 'viereck', titel: 'Viereck', unter: 'um einen Punkt' }] });
  merke(root, eing);
  function neu() {
    leeren(eing); m = null; schritt = 0; gerissen = 0;
    if (modus === 'dreieck') {
      const al = 35 + Math.floor(Math.random() * 50), be = 30 + Math.floor(Math.random() * (110 - al - 30 + 1)), A = [90, 250], c = 300;
      const B = [A[0] + c, A[1]], ga = 180 - al - be;
      const b = c * Math.sin(be * RAD) / Math.sin(ga * RAD);
      P = [A, B, [A[0] + b * Math.cos(al * RAD), A[1] - b * Math.sin(al * RAD)]];
      const sk = Math.min(1, 210 / (A[1] - P[2][1])); P = P.map(([x, y]) => [A[0] + (x - A[0]) * sk, A[1] + (y - A[1]) * sk]);
      frage = { w: [al, be, ga] };
    } else {
      let ok; do {
        const r = () => 50 + Math.random() * 60;
        P = [[110 + Math.random() * 40, 230 + Math.random() * 25], [360 + Math.random() * 40, 235 + Math.random() * 25], [370 + Math.random() * 40, 70 + Math.random() * 40], [130 + Math.random() * 40, 60 + Math.random() * 50]];
        ok = ecken(P).every(e => e.sw > 50 * RAD && e.sw < 140 * RAD); r();
      } while (!ok);
      frage = { w: ecken(P).map(e => Math.round(e.sw / RAD)) };
    }
    E = ecken(P);
    frage.ges = Math.floor(Math.random() * P.length);
  }
  const ziel = () => (modus === 'dreieck' ? [470, 285] : [480, 175]);
  function bild(t = gerissen) {
    const r = 34;
    let s = `<polygon points="${P.map(pt).join(' ')}" fill="var(--info-sanft)" stroke="var(--text)" stroke-width="3" stroke-linejoin="round"/>`;
    if (modus === 'dreieck') s += `<line x1="350" y1="${ziel()[1]}" x2="600" y2="${ziel()[1]}" stroke="var(--text)" stroke-width="3"/>`;
    else s += `<circle cx="${ziel()[0]}" cy="${ziel()[1]}" r="4" fill="var(--text)"/>`;
    let start = modus === 'dreieck' ? Math.PI : -Math.PI / 2;
    E.forEach((e, i) => {
      s += `<path d="${keil(e.V, e.s, e.sw, r)}" fill="${FW[i]}" opacity="${t ? .2 : .9}"/>`;
      if (t > 0) {
        const Z = ziel(), V = [e.V[0] + (Z[0] - e.V[0]) * t, e.V[1] + (Z[1] - e.V[1]) * t];
        let dr = start - e.s; dr = Math.atan2(Math.sin(dr), Math.cos(dr));
        const sNeu = e.s + dr * t;
        s += `<path d="${keil(V, sNeu, e.sw, r + 18)}" fill="${FW[i]}" stroke="#fff" stroke-width="2"/>`;
        if (t === 1) { const mid = sNeu + e.sw / 2; s += `<text x="${V[0] + (r + 34) * Math.cos(mid)}" y="${V[1] + (r + 34) * Math.sin(mid) + 6}" text-anchor="middle" font-size="18" font-weight="800" fill="${FW[i]}">${GR[i]}</text>`; }
      } else { const mid = e.s + e.sw / 2; s += `<text x="${e.V[0] + (r + 16) * Math.cos(mid)}" y="${e.V[1] + (r + 16) * Math.sin(mid) + 6}" text-anchor="middle" font-size="18" font-weight="800" fill="${FW[i]}">${GR[i]}</text>`; }
      start += e.sw;
    });
    return s;
  }
  const svg = () => `<svg class="wk-svg" id="ws-svg" viewBox="0 0 620 330" role="img" aria-label="Vieleck mit gefärbten Ecken">${bild()}</svg>`;
  function links() { return `<p class="wk-aufgabe">${modus === 'dreieck' ? 'Reiß die drei Ecken des Dreiecks ab und lege sie an der Geraden aneinander.' : 'Reiß die vier Ecken des Vierecks ab und lege sie um einen Punkt herum.'}</p>${svg()}<div class="wk-wahl" style="justify-content:center"><button type="button" class="kn-gross kn-haupt" data-a="reissen" ${gerissen ? 'disabled' : ''}>✂ Ecken abreißen</button></div>`; }
  function rechts() {
    const n = P.length, sum = n === 3 ? 180 : 360;
    let h = `<h2 class="bereich-titel">${n === 3 ? 'Dreieck: Winkelsumme' : 'Viereck: Winkelsumme'}</h2>${schritte(['Abreißen', 'Summe', 'Anwenden'], schritt)}`;
    if (schritt === 0) h += `<p>Was passiert, wenn alle Ecken nebeneinanderliegen?</p>`;
    if (schritt === 1) h += `<p>${n === 3 ? 'Die drei Ecken füllen genau einen gestreckten Winkel.' : 'Die vier Ecken füllen genau einen Vollwinkel.'}</p><div class="wk-zeile">${GR.slice(0, n).join(' + ')} = ${feld('s', eing.s, '', true)} °</div>${pruefKn('summe')}`;
    if (schritt >= 2) {
      const bek = frage.w.map((w, i) => (i === frage.ges ? null : `${GR[i]} = ${w}°`)).filter(Boolean).join(', ');
      h += `<p>Gemessen: ${bek}.</p><div class="wk-zeile">${GR[frage.ges]} = ${feld('w', eing.w, '', true)} °</div>${pruefKn('winkel')}`;
    }
    return h + meld(m);
  }
  function zeichne() { g.reiter(modus); g.titel(modus === 'dreieck' ? 'Winkelsumme im Dreieck' : 'Winkelsumme im Viereck'); g.links.innerHTML = links(); g.rechts.innerHTML = rechts(); }
  reiterKlick(root, id => { modus = id; neu(); zeichne(); start_(); });
  root.addEventListener('click', async e => {
    const k = e.target.closest('[data-a]');
    if (!k) return;
    const w = k.dataset.a, sum = P.length === 3 ? 180 : 360;
    if (w === 'reissen' && !gerissen) {
      k.disabled = true;
      await animiere(1600, t => { const s = root.querySelector('#ws-svg'); gerissen = Math.max(t, 0.001); if (s) s.innerHTML = bild(gerissen); });
      gerissen = 1; schritt = 1; zeichne(); g.sprich(P.length === 3 ? 'Sie passen genau an die Gerade!' : 'Sie füllen den ganzen Kreis!'); fokus(root);
    }
    if (w === 'summe') { if (lies(eing.s) === sum) { schritt = 2; m = { ok: true, text: `Richtig: Die Winkelsumme im ${P.length === 3 ? 'Dreieck' : 'Viereck'} ist ${sum}°.` }; zeichne(); fokus(root); } else { m = { ok: false, text: P.length === 3 ? 'Ein gestreckter Winkel hat 180°.' : 'Ein Vollwinkel hat 360°.' }; zeichne(); } }
    if (w === 'winkel') {
      const soll = sum - frage.w.reduce((s, v, i) => s + (i === frage.ges ? 0 : v), 0);
      if (lies(eing.w) === soll) { schritt = 3; m = { ok: true, text: `Richtig: ${GR[frage.ges]} = ${sum}° − ${frage.w.filter((_, i) => i !== frage.ges).join('° − ')}° = ${soll}°` }; g.sprich('Die Ecken passen immer genau zusammen – bei jedem Dreieck.', 'fertig'); }
      else m = { ok: false, text: `Zieh die bekannten Winkel von ${sum}° ab.` };
      zeichne();
    }
    if (w === 'neu') { neu(); zeichne(); start_(); }
    if (w === 'tipp') g.sprich('Schau, ob die abgerissenen Ecken Lücken lassen oder sich überlappen.', 'tipp');
  });
  function start_() { g.sprich(modus === 'dreieck' ? 'Reiß die Ecken ab!' : 'Auch beim Viereck: Ecken abreißen.'); }
  neu(); zeichne(); start_();
}

/* =====================================================================
   Winkel an Geradenkreuzungen
   ===================================================================== */
export function starteKreuzung(root) {
  stil('gkz-stil', `.gkz-s { cursor: pointer; transition: fill .2s; } .gkz-s:hover { opacity: .8; } .gkz-geist { transition: transform 1.2s cubic-bezier(.4,0,.2,1); }`);
  let modus = 'eine', phi, gegeben, an, m, schritt, frageI, versch;
  const eing = {};
  const g = geruest(root, { etikett: 'Geometrie', titel: 'Winkel an einer Kreuzung', knoepfe: kopfKn, reiter: [{ id: 'eine', titel: 'Eine Kreuzung', unter: 'Scheitel- und Nebenwinkel' }, { id: 'parallel', titel: 'Parallele Geraden', unter: 'Stufen- und Wechselwinkel' }] });
  merke(root, eing);
  const K = () => (modus === 'eine' ? [[300, 170]] : [[300 - 90 / Math.tan(phi * RAD), 80], [300 + 90 / Math.tan(phi * RAD), 260]]);
  const groesse = i => (i % 2 ? 180 - phi : phi);
  function neu() { leeren(eing); m = null; schritt = 0; versch = false; phi = 40 + Math.floor(Math.random() * 30) + (Math.random() < .5 ? 0 : 70); const n = modus === 'eine' ? 4 : 8; gegeben = Math.floor(Math.random() * n); an = [gegeben]; do { frageI = Math.floor(Math.random() * n); } while (frageI % 2 === gegeben % 2); }
  const sektoren = (Z, off, klick = true) => {
    const ph = phi * RAD, grenzen = [0, ph, Math.PI, Math.PI + ph, 2 * Math.PI];
    return [0, 1, 2, 3].map(j => {
      const i = off + j, gl = an.includes(i), farbe = i === gegeben ? '#e8a317' : gl ? '#f2cf5b' : schritt >= 2 && i === frageI ? '#9ad1ff' : 'transparent';
      return `<path class="${klick ? 'gkz-s' : ''}" data-s="${i}" d="${keil(Z, grenzen[j], grenzen[j + 1] - grenzen[j], 44)}" fill="${farbe}" stroke="${farbe === 'transparent' ? 'var(--rand)' : '#fff'}" stroke-width="1.5"/>`
        + (i === gegeben ? `<text x="${Z[0] + 62 * Math.cos((grenzen[j] + grenzen[j + 1]) / 2)}" y="${Z[1] + 62 * Math.sin((grenzen[j] + grenzen[j + 1]) / 2) + 6}" text-anchor="middle" font-size="16" font-weight="800" fill="#b07b00">${groesse(i)}°</text>` : '')
        + (schritt >= 2 && i === frageI ? `<text x="${Z[0] + 62 * Math.cos((grenzen[j] + grenzen[j + 1]) / 2)}" y="${Z[1] + 62 * Math.sin((grenzen[j] + grenzen[j + 1]) / 2) + 6}" text-anchor="middle" font-size="18" font-weight="900" fill="#2f63c9">?</text>` : '');
    }).join('');
  };
  function bild() {
    const ph = phi * RAD, d = [Math.cos(ph), Math.sin(ph)], ks = K();
    let s = '';
    ks.forEach(Z => { s += `<line x1="40" x2="580" y1="${Z[1]}" y2="${Z[1]}" stroke="var(--text)" stroke-width="3"/>`; });
    const Z0 = ks[0], Z1 = ks.at(-1);
    s += `<line x1="${Z0[0] - d[0] * 150}" y1="${Z0[1] - d[1] * 150}" x2="${Z1[0] + d[0] * 150}" y2="${Z1[1] + d[1] * 150}" stroke="var(--text)" stroke-width="3"/>`;
    ks.forEach((Z, k) => { s += sektoren(Z, k * 4); });
    if (modus === 'parallel') {
      s += `<text x="575" y="${ks[0][1] - 8}" text-anchor="end" font-size="13" fill="var(--leise)">g</text><text x="575" y="${ks[1][1] - 8}" text-anchor="end" font-size="13" fill="var(--leise)">h ∥ g</text>`;
      if (versch) s += `<g class="gkz-geist" id="gkz-geist" style="opacity:.75"><line x1="40" x2="580" y1="${ks[0][1]}" y2="${ks[0][1]}" stroke="#7a3cc2" stroke-width="4" stroke-dasharray="10 6"/>${sektoren(ks[0], 0, false).replace(/data-s="\d+"/g, '')}</g>`;
    }
    return `<svg class="wk-svg" viewBox="0 0 620 ${modus === 'eine' ? 340 : 350}" role="img" aria-label="Geradenkreuzung">${s}</svg>`;
  }
  function links() {
    return `<p class="wk-aufgabe">Der <b style="color:#b07b00">gelbe</b> Winkel ist ${groesse(gegeben)}° groß. Tippe alle Winkel an, die <b>genauso groß</b> sind.</p>${bild()}
      ${modus === 'parallel' ? `<div class="wk-wahl" style="justify-content:center"><button type="button" class="kn-gross" data-a="schieben">⇣ Gerade g auf h schieben</button></div>` : ''}`;
  }
  function rechts() {
    const n = modus === 'eine' ? 4 : 8, gleichAnz = n / 2;
    let h = `<h2 class="bereich-titel">${modus === 'eine' ? 'Scheitel- und Nebenwinkel' : 'Stufen- und Wechselwinkel'}</h2>${schritte(['Gleiche färben', 'Fragezeichen'], schritt >= 2 ? 1 : 0)}`;
    if (schritt < 2) h += `<p class="leise">Gefärbt: ${an.length} von ${gleichAnz}</p>${pruefKn('fertig', '✓ Alle gefunden')}`;
    else h += `<p>Der <b style="color:#2f63c9">blaue</b> Winkel liegt neben einem gelben – zusammen ergeben sie eine Gerade.</p><div class="wk-zeile">? = ${feld('w', eing.w, '', true)} °</div>${pruefKn('winkel')}`;
    h += modus === 'eine' ? '<ul class="sg-merke"><li><b>Scheitelwinkel</b> liegen sich gegenüber – sie sind gleich groß.</li><li><b>Nebenwinkel</b> ergeben zusammen 180°.</li></ul>' : '<ul class="sg-merke"><li><b>Stufenwinkel</b> an parallelen Geraden sind gleich groß – verschieb g auf h!</li><li><b>Wechselwinkel</b> (Z-Form) sind auch gleich groß.</li></ul>';
    return h + meld(m);
  }
  function zeichne() { g.reiter(modus); g.titel(modus === 'eine' ? 'Winkel an einer Kreuzung' : 'Winkel an parallelen Geraden'); g.links.innerHTML = links(); g.rechts.innerHTML = rechts(); }
  reiterKlick(root, id => { modus = id; neu(); zeichne(); start_(); });
  root.addEventListener('click', async e => {
    const s = e.target.closest('[data-s]');
    if (s && schritt < 2) { const i = Number(s.dataset.s); if (i !== gegeben) an = an.includes(i) ? an.filter(x => x !== i) : [...an, i]; m = null; zeichne(); return; }
    const k = e.target.closest('[data-a]');
    if (!k) return;
    const w = k.dataset.a, n = modus === 'eine' ? 4 : 8;
    if (w === 'schieben') { versch = true; zeichne(); await warte(30); const gg = root.querySelector('#gkz-geist'); const ks = K(); if (gg) gg.style.transform = `translate(${ks[1][0] - ks[0][0]}px, ${ks[1][1] - ks[0][1]}px)`; g.sprich('Die verschobene Kreuzung passt genau auf die untere: Stufenwinkel sind gleich groß.'); await warte(2600); versch = false; zeichne(); }
    if (w === 'fertig') {
      const soll = Array.from({ length: n }, (_, i) => i).filter(i => i % 2 === gegeben % 2);
      const falsch = an.filter(i => !soll.includes(i)), fehlt = soll.filter(i => !an.includes(i));
      if (!falsch.length && !fehlt.length) { schritt = 2; m = null; zeichne(); g.sprich('Alle gleich großen Winkel gefunden.'); fokus(root); }
      else { m = { ok: false, text: falsch.length ? `${falsch.length} gefärbte${falsch.length > 1 ? '' : 'r'} Winkel ${falsch.length > 1 ? 'sind' : 'ist'} nicht gleich groß – spitz und stumpf verwechselt?` : `Es fehlen noch ${fehlt.length}.` }; zeichne(); }
    }
    if (w === 'winkel') { if (lies(eing.w) === 180 - groesse(gegeben)) { schritt = 3; m = { ok: true, text: `Richtig: 180° − ${groesse(gegeben)}° = ${180 - groesse(gegeben)}°` }; g.sprich('Nebenwinkel ergänzen sich zu 180°.', 'fertig'); } else m = { ok: false, text: 'Gelb und Blau liegen zusammen an einer Geraden: 180°.' }; zeichne(); }
    if (w === 'neu') { neu(); zeichne(); start_(); }
    if (w === 'tipp') g.sprich(modus === 'eine' ? 'Gegenüberliegende Winkel sind gleich groß.' : 'Schieb die obere Kreuzung nach unten – welche Winkel liegen dann aufeinander?', 'tipp');
  });
  function start_() { g.sprich('Finde alle gleich großen Winkel.'); }
  neu(); zeichne(); start_();
}

/* =====================================================================
   Zirkel-Werkstatt: Dreieck aus drei Seiten
   ===================================================================== */
export function starteZirkel(root) {
  stil('zk-stil', `.zk-regler { display: grid; grid-template-columns: auto 1fr auto; gap: .5rem; align-items: center; font: 700 1.05rem var(--schrift); }
.zk-regler input[type=range] { width: 100%; accent-color: var(--akzent); height: 2rem; }
.zk-punkt { cursor: pointer; } .zk-punkt:hover circle { r: 14; }`);
  let modus = 'bauen', a, b, c, kreise, radius, mitte, m, schritt, C;
  const eing = {};
  const E = 42, AX = 150, AY = 290;
  const g = geruest(root, { etikett: 'Geometrie', titel: 'Zirkel-Werkstatt', knoepfe: kopfKn, reiter: [{ id: 'bauen', titel: 'Konstruieren', unter: 'Dreieck aus a, b, c' }, { id: 'immer', titel: 'Geht es immer?', unter: 'Dreiecksungleichung' }] });
  merke(root, eing);
  function neu() {
    leeren(eing); m = null; schritt = 0; kreise = []; radius = 3; mitte = 'A'; C = null;
    const halb = x => Math.round(x * 2) / 2;
    if (modus === 'bauen' || Math.random() < .5) { do { c = halb(5 + Math.random() * 3); a = halb(3 + Math.random() * 3.5); b = halb(3 + Math.random() * 3.5); } while (a + b <= c + .8 || Math.abs(a - b) >= c - .5); }
    else { c = halb(6 + Math.random() * 2); a = halb(1.5 + Math.random() * 2); b = halb(c - a - Math.random() * 1.5); if (b < 1) b = 1; }
  }
  const B = () => [AX + c * E, AY];
  const moeglich = () => a + b > c && a + c > b && b + c > a;
  function schnitt() {
    const x = (b * b - a * a + c * c) / (2 * c), h2 = b * b - x * x;
    return h2 > 0 ? [AX + x * E, AY - Math.sqrt(h2) * E] : null;
  }
  function bild() {
    const [BX, BY] = B();
    let s = '';
    for (let x = 0; x <= 10; x++) s += `<line x1="${AX + x * E}" x2="${AX + x * E}" y1="${AY + 12}" y2="${AY + 20}" stroke="var(--leise)"/>${x % 2 === 0 ? `<text x="${AX + x * E}" y="${AY + 36}" text-anchor="middle" font-size="12" fill="var(--leise)">${x} cm</text>` : ''}`;
    kreise.forEach(k => { const M = k.m === 'A' ? [AX, AY] : [BX, BY]; s += `<circle cx="${M[0]}" cy="${M[1]}" r="${k.r * E}" fill="none" stroke="${k.m === 'A' ? '#2f63c9' : '#d7263d'}" stroke-width="2.5" stroke-dasharray="8 5"/>`; });
    const S = schnitt(), beide = kreise.some(k => k.m === 'A' && k.r === b) && kreise.some(k => k.m === 'B' && k.r === a);
    if (C) s += `<polygon points="${pt([AX, AY])} ${pt([BX, BY])} ${pt(C)}" fill="rgba(42,157,92,.18)" stroke="#2a9d5c" stroke-width="4" stroke-linejoin="round"/><text x="${C[0]}" y="${C[1] - 14}" text-anchor="middle" font-size="18" font-weight="800">C</text>
      <text x="${(AX + C[0]) / 2 - 16}" y="${(AY + C[1]) / 2}" font-size="16" font-weight="800" fill="#2f63c9">b</text><text x="${(BX + C[0]) / 2 + 10}" y="${(BY + C[1]) / 2}" font-size="16" font-weight="800" fill="#d7263d">a</text>`;
    else if (S && beide && modus === 'bauen') s += `<g class="zk-punkt" data-a="C"><circle cx="${S[0]}" cy="${S[1]}" r="11" fill="#2a9d5c" opacity=".35"/><circle cx="${S[0]}" cy="${S[1]}" r="5" fill="#2a9d5c"/></g>`;
    s += `<line x1="${AX}" y1="${AY}" x2="${BX}" y2="${BY}" stroke="var(--text)" stroke-width="4"/><text x="${(AX + BX) / 2}" y="${AY - 8}" text-anchor="middle" font-size="16" font-weight="800">c = ${zt(c)} cm</text>`;
    s += `<circle cx="${AX}" cy="${AY}" r="6" fill="#2f63c9"/><text x="${AX - 16}" y="${AY + 6}" text-anchor="end" font-size="18" font-weight="800" fill="#2f63c9">A</text><circle cx="${BX}" cy="${BY}" r="6" fill="#d7263d"/><text x="${BX + 16}" y="${BY + 6}" font-size="18" font-weight="800" fill="#d7263d">B</text>`;
    return `<svg class="wk-svg" viewBox="0 0 620 340" role="img" aria-label="Konstruktion">${s}</svg>`;
  }
  function links() {
    return `<p class="wk-aufgabe">Konstruiere ein Dreieck mit <b>a = ${zt(a)} cm</b>, <b>b = ${zt(b)} cm</b>, <b>c = ${zt(c)} cm</b>. <span class="leise">Die Seite c ist schon gezeichnet.</span></p>${bild()}
      <div class="zk-regler"><span>Zirkel öffnen:</span><input type="range" min="0.5" max="9" step="0.5" value="${radius}" data-r aria-label="Zirkelöffnung in cm"><b id="zk-r">${zt(radius)} cm</b></div>
      <div class="wk-wahl" style="justify-content:center"><button type="button" class="kn-gross" data-a="kreisA" style="border-color:#2f63c9">◯ Kreis um A</button><button type="button" class="kn-gross" data-a="kreisB" style="border-color:#d7263d">◯ Kreis um B</button><button type="button" class="kn-gross kn-leise" data-a="radieren">⌫ Radieren</button></div>`;
  }
  function rechts() {
    let h = `<h2 class="bereich-titel">${modus === 'bauen' ? 'So geht es' : 'Geht es immer?'}</h2>`;
    h += '<ol style="padding-left:1.2rem;line-height:1.5"><li>Seite <b>b</b> liegt gegenüber von B, also zwischen A und C: Kreis um <b style="color:#2f63c9">A</b> mit Radius b.</li><li>Seite <b>a</b> liegt zwischen B und C: Kreis um <b style="color:#d7263d">B</b> mit Radius a.</li><li>Wo sich die Kreise schneiden, liegt C.</li></ol>';
    if (modus === 'bauen' && !C) h += '<p class="leise">Tippe auf den grünen Schnittpunkt, wenn er erscheint.</p>';
    if (modus === 'immer') h += `<p>Lässt sich dieses Dreieck zeichnen?</p><div class="wk-wahl"><button type="button" class="kn-gross" data-w="ja">Ja</button><button type="button" class="kn-gross" data-w="nein">Nein, die Kreise treffen sich nicht</button></div>`;
    return h + meld(m);
  }
  function zeichne() { g.reiter(modus); g.links.innerHTML = links(); g.rechts.innerHTML = rechts(); }
  reiterKlick(root, id => { modus = id; neu(); zeichne(); start_(); });
  root.addEventListener('input', e => { if (e.target.matches('[data-r]')) { radius = Number(e.target.value); root.querySelector('#zk-r').textContent = zt(radius) + ' cm'; } });
  root.addEventListener('click', e => {
    const wb = e.target.closest('[data-w]');
    if (wb && modus === 'immer') {
      const ja = wb.dataset.w === 'ja';
      if (ja === moeglich()) { m = { ok: true, text: moeglich() ? `Richtig: ${zt(a)} + ${zt(b)} = ${zt(a + b)} ist länger als c = ${zt(c)}. Die Kreise schneiden sich.` : `Richtig: ${zt(a)} + ${zt(b)} = ${zt(a + b)} ist nicht länger als c = ${zt(c)}. Die beiden kurzen Seiten reichen nicht über c.` }; g.sprich('Zwei Seiten zusammen müssen immer länger sein als die dritte.', 'fertig'); }
      else m = { ok: false, text: 'Zeichne beide Kreise und schau genau hin.' };
      zeichne(); return;
    }
    const k = e.target.closest('[data-a]');
    if (!k) return;
    const w = k.dataset.a;
    if (w === 'kreisA' || w === 'kreisB') {
      const mm = w === 'kreisA' ? 'A' : 'B';
      kreise = kreise.filter(q => q.m !== mm); kreise.push({ m: mm, r: radius }); m = null;
      const soll = mm === 'A' ? b : a;
      if (radius !== soll) m = { ok: false, text: `Der Kreis um ${mm} braucht den Radius ${mm === 'A' ? 'b' : 'a'} = ${zt(soll)} cm.` };
      zeichne();
      if (modus === 'immer' && kreise.length === 2 && !m) g.sprich(moeglich() ? 'Die Kreise schneiden sich.' : 'Die Kreise treffen sich nicht!');
    }
    if (w === 'radieren') { kreise = []; C = null; m = null; zeichne(); }
    if (w === 'C') { C = schnitt(); m = { ok: true, text: 'Das Dreieck ist fertig konstruiert.' }; zeichne(); g.sprich('C ist genau b von A und a von B entfernt.', 'fertig'); }
    if (w === 'neu') { neu(); zeichne(); start_(); }
    if (w === 'tipp') g.sprich('Alle Punkte auf dem Kreis um A haben von A den gleichen Abstand – genau den Radius.', 'tipp');
  });
  function start_() { g.sprich(modus === 'bauen' ? 'Stell den Zirkel ein und zeichne zwei Kreise.' : 'Zeichne die Kreise – geht das Dreieck?'); }
  neu(); zeichne(); start_();
}

/* =====================================================================
   Flächen umbauen: Parallelogramm und Trapez
   ===================================================================== */
export function starteFlaechenUmbau(root) {
  stil('fu-stil', `.fu-teil { transition: transform 1.3s cubic-bezier(.4,0,.2,1); transform-box: view-box; }`);
  let modus = 'para', gr, h, ver, c2, m, schritt, umgebaut;
  const eing = {};
  const E = 36, X0 = 60, Y0 = 290;
  const g = geruest(root, { etikett: 'Flächen', titel: 'Parallelogramm umbauen', knoepfe: kopfKn, reiter: [{ id: 'para', titel: 'Parallelogramm', unter: 'Dreieck abschneiden' }, { id: 'trapez', titel: 'Trapez', unter: 'gedrehte Kopie' }] });
  merke(root, eing);
  function neu() { leeren(eing); m = null; schritt = 0; umgebaut = false; gr = 5 + Math.floor(Math.random() * 4); h = 3 + Math.floor(Math.random() * 3); ver = 1 + Math.floor(Math.random() * 3); c2 = 2 + Math.floor(Math.random() * (gr - 3)); if (modus === 'trapez') gr = Math.min(gr, 7); }
  const P = (x, y) => `${X0 + x * E},${Y0 - y * E}`;
  function bild() {
    let s = '';
    const W = modus === 'para' ? gr + ver + 1 : 2 * gr + 2;
    for (let x = 0; x <= W + 1; x++) s += `<line x1="${X0 + x * E}" x2="${X0 + x * E}" y1="${Y0 - 7 * E}" y2="${Y0}" stroke="var(--rand)" stroke-width=".7"/>`;
    for (let y = 0; y <= 7; y++) s += `<line x1="${X0}" x2="${X0 + (W + 1) * E}" y1="${Y0 - y * E}" y2="${Y0 - y * E}" stroke="var(--rand)" stroke-width=".7"/>`;
    if (modus === 'para') {
      s += `<polygon points="${P(ver, 0)} ${P(gr, 0)} ${P(gr + ver, h)} ${P(ver, h)}" fill="#7fb0ff" stroke="var(--text)" stroke-width="2.5"/>`;
      s += `<polygon class="fu-teil" id="fu-dreieck" points="${P(0, 0)} ${P(ver, 0)} ${P(ver, h)}" fill="#f2b72e" stroke="var(--text)" stroke-width="2.5" style="transform:${umgebaut ? `translateX(${gr * E}px)` : 'none'}"/>`;
      s += `<line x1="${X0 + ver * E}" y1="${Y0}" x2="${X0 + ver * E}" y2="${Y0 - h * E}" stroke="#d7263d" stroke-width="3" stroke-dasharray="7 5"/><text x="${X0 + ver * E + 6}" y="${Y0 - h * E / 2}" font-size="16" font-weight="800" fill="#d7263d">h = ${h}</text>`;
      s += `<text x="${X0 + (gr / 2) * E}" y="${Y0 + 22}" text-anchor="middle" font-size="16" font-weight="800">g = ${gr}</text>`;
    } else {
      const a = gr, c = c2, l = Math.floor((a - c) / 2);
      const pts = [[0, 0], [a, 0], [l + c, h], [l, h]];
      const pol = pts.map(([x, y]) => P(x, y)).join(' ');
      s += `<polygon points="${pol}" fill="#7fb0ff" stroke="var(--text)" stroke-width="2.5"/>`;
      const mx = X0 + (a + l + c) / 2 * E, my = Y0 - h / 2 * E;
      s += `<polygon class="fu-teil" id="fu-kopie" points="${pol}" fill="#f2b72e" fill-opacity=".85" stroke="var(--text)" stroke-width="2.5" style="transform-origin:${mx}px ${my}px;transform:${umgebaut ? 'rotate(180deg)' : 'none'}"/>`;
      s += `<circle cx="${mx}" cy="${my}" r="5" fill="#d7263d"/>`;
      s += `<text x="${X0 + a / 2 * E}" y="${Y0 + 22}" text-anchor="middle" font-size="16" font-weight="800">a = ${a}</text><text x="${X0 + (l + c / 2) * E}" y="${Y0 - h * E - 8}" text-anchor="middle" font-size="16" font-weight="800">c = ${c}</text>`;
      s += `<text x="${X0 - 8}" y="${Y0 - h * E / 2}" text-anchor="end" font-size="16" font-weight="800" fill="#d7263d">h = ${h}</text>`;
    }
    return `<svg class="wk-svg" viewBox="0 0 ${X0 + (modus === 'para' ? gr + ver + 3 : 2 * gr + 3) * E} ${Y0 + 34}" role="img" aria-label="Fläche auf Kästchenpapier">${s}</svg>`;
  }
  function links() {
    return `<p class="wk-aufgabe">${modus === 'para' ? `Parallelogramm mit Grundseite g = ${gr} und Höhe h = ${h} (Kästchen).` : `Trapez mit a = ${gr}, c = ${c2} und Höhe h = ${h} (Kästchen).`}</p>${bild()}
      <div class="wk-wahl" style="justify-content:center"><button type="button" class="kn-gross kn-haupt" data-a="umbau" ${umgebaut ? 'disabled' : ''}>${modus === 'para' ? '✂ Dreieck abschneiden und rechts anlegen' : '⟳ Kopie um den roten Punkt drehen'}</button></div>`;
  }
  function rechts() {
    let h2 = `<h2 class="bereich-titel">${modus === 'para' ? 'Aus dem Parallelogramm wird ein Rechteck' : 'Zwei Trapeze = ein Parallelogramm'}</h2>${schritte(['Umbauen', 'Fläche'], schritt)}`;
    if (schritt === 0) h2 += `<p>${modus === 'para' ? 'Schneide das gelbe Dreieck ab und lege es auf der anderen Seite an.' : 'Dreh eine Kopie des Trapezes um den roten Punkt.'}</p>`;
    if (schritt >= 1 && modus === 'para') h2 += `<p>Jetzt ist es ein Rechteck: ${gr} lang, ${h} hoch.</p><div class="wk-zeile">A = ${feld('a', eing.a, '', true)} Kästchen</div>${pruefKn('flaeche')}<p class="fl-formel">A = g · h</p>`;
    if (schritt >= 1 && modus === 'trapez') h2 += `<p>Das ist ein Parallelogramm mit der Grundseite a + c = ${gr + c2} und der Höhe ${h}.</p>
      <div class="wk-zeile">Parallelogramm: ${feld('p', eing.p, '', true)} Kästchen</div><div class="wk-zeile">ein Trapez: ${feld('a', eing.a, '', true)} Kästchen</div>${pruefKn('flaeche')}<p class="fl-formel">A = (a + c) · h : 2</p>`;
    return h2 + meld(m);
  }
  function zeichne() { g.reiter(modus); g.titel(modus === 'para' ? 'Parallelogramm umbauen' : 'Trapez verdoppeln'); g.links.innerHTML = links(); g.rechts.innerHTML = rechts(); }
  reiterKlick(root, id => { modus = id; neu(); zeichne(); start_(); });
  root.addEventListener('click', async e => {
    const k = e.target.closest('[data-a]');
    if (!k) return;
    const w = k.dataset.a;
    if (w === 'umbau' && !umgebaut) {
      umgebaut = true; k.disabled = true;
      const el = root.querySelector(modus === 'para' ? '#fu-dreieck' : '#fu-kopie');
      if (el) el.style.transform = modus === 'para' ? `translateX(${gr * E}px)` : 'rotate(180deg)';
      await warte(1350); schritt = 1; zeichne(); fokus(root); g.sprich(modus === 'para' ? 'Die Fläche ist gleich geblieben – nur die Form hat sich geändert.' : 'Die beiden Trapeze bilden zusammen ein Parallelogramm.');
    }
    if (w === 'flaeche') {
      if (modus === 'para') { if (lies(eing.a) === gr * h) { schritt = 2; m = { ok: true, text: `Richtig: A = ${gr} · ${h} = ${gr * h}` }; g.sprich('Parallelogramm: Grundseite mal Höhe – wie beim Rechteck.', 'fertig'); } else m = { ok: false, text: 'Zähle die Kästchen im Rechteck: Länge mal Höhe.' }; }
      else { const P2 = (gr + c2) * h; if (lies(eing.p) === P2 && gleich(lies(eing.a), P2 / 2)) { schritt = 2; m = { ok: true, text: `Richtig: (${gr} + ${c2}) · ${h} : 2 = ${zt(P2 / 2)}` }; g.sprich('Ein Trapez ist ein halbes Parallelogramm.', 'fertig'); } else m = { ok: false, text: lies(eing.p) !== P2 ? `Parallelogramm: (a + c) · h = ${gr + c2} · ${h}.` : 'Ein Trapez ist die Hälfte davon.' }; }
      zeichne();
    }
    if (w === 'neu') { neu(); zeichne(); start_(); }
    if (w === 'tipp') g.sprich(modus === 'para' ? 'Die Höhe steht senkrecht auf der Grundseite – nicht die schräge Seite!' : 'Zwei gleiche Trapeze passen zu einem Parallelogramm zusammen.', 'tipp');
  });
  function start_() { g.sprich(modus === 'para' ? 'Bau das Parallelogramm um.' : 'Verdopple das Trapez.'); }
  neu(); zeichne(); start_();
}

/* =====================================================================
   Quadernetz und Oberfläche
   ===================================================================== */
export function starteQuadernetz(root) {
  stil('qn-stil', `.qn-f { cursor: pointer; transition: fill .25s; } .qn-f:hover { opacity: .85; }`);
  let l, w, hh, paare, gew, m, schritt;
  const eing = {};
  const g = geruest(root, { etikett: 'Körper', titel: 'Quadernetz und Oberfläche', knoepfe: kopfKn });
  merke(root, eing);
  const PF = ['#f2b72e', '#2f63c9', '#2a9d5c'];
  function neu() { leeren(eing); m = null; schritt = 0; gew = null; paare = {}; do { l = 2 + Math.floor(Math.random() * 4); w = 1 + Math.floor(Math.random() * 3); hh = 1 + Math.floor(Math.random() * 3); } while (l === w || w === hh || l === hh); }
  // Flächen des Netzes: id, x, y, breite, höhe, Paar
  function flaechen() {
    const x0 = hh, y0 = hh + w; // Boden beginnt hier
    return [
      { id: 'deckel', x: x0, y: 0, b: l, h: w, p: 0 }, { id: 'hinten', x: x0, y: w, b: l, h: hh, p: 1 },
      { id: 'boden', x: x0, y: y0, b: l, h: w, p: 0 }, { id: 'vorn', x: x0, y: y0 + w, b: l, h: hh, p: 1 },
      { id: 'links', x: 0, y: y0, b: hh, h: w, p: 2 }, { id: 'rechts', x: x0 + l, y: y0, b: hh, h: w, p: 2 },
    ];
  }
  function netz() {
    const F = flaechen(), E = Math.min(34, 300 / (w * 2 + hh * 2), 420 / (l + 2 * hh));
    let s = '';
    F.forEach(f => {
      const farbe = paare[f.id] !== undefined ? PF[paare[f.id]] : gew === f.id ? '#ffe08a' : 'var(--flaeche)';
      s += `<rect class="qn-f" data-f="${f.id}" x="${10 + f.x * E}" y="${10 + f.y * E}" width="${f.b * E}" height="${f.h * E}" fill="${farbe}" stroke="var(--text)" stroke-width="2.5"/>`;
      for (let i = 1; i < f.b; i++) s += `<line x1="${10 + (f.x + i) * E}" x2="${10 + (f.x + i) * E}" y1="${10 + f.y * E}" y2="${10 + (f.y + f.h) * E}" stroke="var(--text)" stroke-opacity=".2" pointer-events="none"/>`;
      for (let i = 1; i < f.h; i++) s += `<line x1="${10 + f.x * E}" x2="${10 + (f.x + f.b) * E}" y1="${10 + (f.y + i) * E}" y2="${10 + (f.y + i) * E}" stroke="var(--text)" stroke-opacity=".2" pointer-events="none"/>`;
    });
    return `<svg class="wk-svg" viewBox="0 0 ${20 + (l + 2 * hh) * E} ${20 + (2 * w + 2 * hh) * E}" style="max-width:28rem" role="img" aria-label="Quadernetz">${s}</svg>`;
  }
  function quader() {
    const c = Math.cos(Math.PI / 6), S = 22, P = (x, y, z) => [90 + (x - z) * c * S, 150 - y * S + (x + z) * .5 * S - (l + w) * .5 * S];
    const poly = (pts, f) => `<polygon points="${pts.map(p => pt(P(...p))).join(' ')}" fill="${f}" stroke="var(--text)" stroke-width="2"/>`;
    const f = i => (schritt >= 1 ? PF[i] : 'var(--flaeche)');
    return `<svg viewBox="0 0 220 180" style="width:12rem;display:block;margin:0 auto">${poly([[0, hh, 0], [l, hh, 0], [l, hh, w], [0, hh, w]], f(0))}${poly([[l, 0, 0], [l, hh, 0], [l, hh, w], [l, 0, w]], f(2))}${poly([[0, 0, w], [l, 0, w], [l, hh, w], [0, hh, w]], f(1))}</svg>`;
  }
  function links() { return `<p class="wk-aufgabe">Quader: ${l} cm lang, ${w} cm breit, ${hh} cm hoch. Finde im Netz die Flächen, die sich im gefalteten Quader <b>gegenüberliegen</b>.</p>${netz()}`; }
  function rechts() {
    let h = `<h2 class="bereich-titel">Gegenseiten</h2>${quader()}${schritte(['Paare finden', 'Flächen', 'Oberfläche'], schritt)}`;
    if (schritt === 0) h += `<p>Tippe eine Fläche an und dann die Fläche, die ihr gegenüberliegt.</p><p class="leise">Gefunden: ${Object.keys(paare).length / 2} von 3 Paaren</p>`;
    if (schritt === 1) h += `<p>Gegenseiten sind gleich groß. Je ein Rechteck pro Farbe:</p>
      <div class="wk-zeile"><span style="color:#b07b00">■</span> ${l} · ${w} = ${feld('f0', eing.f0, '', true)} cm²</div><div class="wk-zeile"><span style="color:#2f63c9">■</span> ${l} · ${hh} = ${feld('f1', eing.f1, '', true)} cm²</div><div class="wk-zeile"><span style="color:#2a9d5c">■</span> ${w} · ${hh} = ${feld('f2', eing.f2, '', true)} cm²</div>${pruefKn('flaechen')}`;
    if (schritt >= 2) h += `<p>Jede Farbe kommt zweimal vor.</p><div class="wk-zeile">O = 2 · ${l * w} + 2 · ${l * hh} + 2 · ${w * hh} = ${feld('o', eing.o, '', true)} cm²</div>${pruefKn('ober')}`;
    return h + meld(m);
  }
  function zeichne() { g.links.innerHTML = links(); g.rechts.innerHTML = rechts(); }
  root.addEventListener('click', e => {
    const f = e.target.closest('[data-f]');
    if (f && schritt === 0) {
      const id = f.dataset.f, F = flaechen();
      if (paare[id] !== undefined) return;
      if (!gew) { gew = id; m = null; zeichne(); return; }
      if (gew === id) { gew = null; zeichne(); return; }
      const a = F.find(q => q.id === gew), b = F.find(q => q.id === id);
      if (a.p === b.p) { paare[a.id] = a.p; paare[b.id] = a.p; gew = null; m = null; if (Object.keys(paare).length === 6) { schritt = 1; g.sprich('Alle drei Paare gefunden!'); zeichne(); fokus(root); return; } }
      else { m = { ok: false, text: 'Diese beiden Flächen stoßen beim Falten aneinander – sie liegen sich nicht gegenüber.' }; gew = null; }
      zeichne(); return;
    }
    const k = e.target.closest('[data-a]');
    if (!k) return;
    if (k.dataset.a === 'flaechen') { const ok = [l * w, l * hh, w * hh].every((v, i) => lies(eing['f' + i]) === v); if (ok) { schritt = 2; m = null; zeichne(); fokus(root); } else { m = { ok: false, text: 'Länge mal Breite des jeweiligen Rechtecks.' }; zeichne(); } }
    if (k.dataset.a === 'ober') { const O = 2 * (l * w + l * hh + w * hh); if (lies(eing.o) === O) { schritt = 3; m = { ok: true, text: `Richtig: O = ${O} cm²` }; g.sprich('Oberfläche = alle sechs Flächen zusammen.', 'fertig'); } else m = { ok: false, text: 'Jedes Rechteck doppelt nehmen und alles addieren.' }; zeichne(); }
    if (k.dataset.a === 'neu') { neu(); zeichne(); g.sprich('Neuer Quader – finde die Gegenseiten.'); }
    if (k.dataset.a === 'tipp') g.sprich('Zwischen zwei Gegenseiten liegt im Netz immer genau eine andere Fläche – oder sie sind gar nicht verbunden.', 'tipp');
  });
  neu(); zeichne(); g.sprich('Stell dir vor, wie das Netz gefaltet wird.');
}

/* =====================================================================
   Waage mit Gewichten und Ballons
   ===================================================================== */
const BW_CSS = `
.bw-kn { display: grid; grid-template-columns: repeat(2, 1fr); gap: .35rem; }
.bw-kn .kn-gross { justify-content: center; padding: .35rem .4rem; font-size: 1rem; }
.bw-seiten { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
.bw-balken { transition: transform .6s cubic-bezier(.4,0,.2,1); transform-box: view-box; transform-origin: 310px 120px; }
.bw-log { font: 700 1.05rem/1.6 var(--schrift); margin: .3rem 0; padding-left: 1.2rem; }
.bw-log li:last-child { color: var(--akzent); }
`;
export function starteBallonwaage(root) {
  stil('bw-stil', BW_CSS);
  let x, L, R, log, m, fertig;
  const eing = {};
  const g = geruest(root, { etikett: 'Gleichungen', titel: 'Waage mit Ballons', knoepfe: kopfKn });
  merke(root, eing);
  const seiteT = s => { const t = []; if (s.x) t.push(`${s.x === 1 ? '' : s.x === -1 ? '−' : s.x}x`); if (s.n || !t.length) t.push(t.length ? (s.n < 0 ? `− ${-s.n}` : `+ ${s.n}`) : `${s.n < 0 ? '−' : ''}${Math.abs(s.n)}`); return t.join(' ').replace(/^-/, '−'); };
  const gl = () => `${seiteT(L)} = ${seiteT(R)}`;
  function neu() {
    leeren(eing); m = null; fertig = false;
    for (;;) {
      x = wahl([-4, -3, -2, -1, 1, 2, 3, 4, 5]); const a = Math.floor(Math.random() * 5), c = Math.floor(Math.random() * 4);
      if (a === c || a + c === 0) continue;
      const b = Math.floor(Math.random() * 13) - 6, d = a * x + b - c * x;
      if (Math.abs(d) > 9 || (b >= 0 && d >= 0 && x > 0)) continue;
      L = { x: a, n: b }; R = { x: c, n: d }; break;
    }
    log = [gl()];
  }
  const wert = s => s.x * x + s.n;
  function teile(s, links) {
    const X0 = links ? 60 : 380, Y = 95; let o = '', i = 0;
    const pos = () => { const p = [X0 + (i % 6) * 34, i < 6 ? Y : Y - 40 * Math.floor(i / 6)]; i++; return p; };
    for (let k = 0; k < Math.abs(s.x); k++) { const [px, py] = pos(); o += s.x > 0 ? `<rect x="${px}" y="${py - 32}" width="30" height="32" rx="4" fill="#2a9d5c" stroke="#fff"/><text x="${px + 15}" y="${py - 10}" text-anchor="middle" font-size="16" font-weight="800" fill="#fff">x</text>` : `<line x1="${px + 15}" y1="${py}" x2="${px + 15}" y2="${py - 40}" stroke="var(--leise)"/><ellipse cx="${px + 15}" cy="${py - 58}" rx="15" ry="19" fill="#7a3cc2"/><text x="${px + 15}" y="${py - 52}" text-anchor="middle" font-size="13" font-weight="800" fill="#fff">−x</text>`; }
    for (let k = 0; k < Math.abs(s.n); k++) { const [px, py] = pos(); o += s.n > 0 ? `<path d="M${px + 4} ${py} L${px + 26} ${py} L${px + 22} ${py - 24} L${px + 8} ${py - 24}Z" fill="#6b7280" stroke="#fff"/><text x="${px + 15}" y="${py - 7}" text-anchor="middle" font-size="13" font-weight="800" fill="#fff">1</text>` : `<line x1="${px + 15}" y1="${py}" x2="${px + 15}" y2="${py - 34}" stroke="var(--leise)"/><circle cx="${px + 15}" cy="${py - 48}" r="14" fill="#d7263d"/><text x="${px + 15}" y="${py - 43}" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">−1</text>`; }
    return o;
  }
  function waage() {
    const diff = wert(L) - wert(R), w = Math.max(-14, Math.min(14, diff * 3.5));
    return `<svg class="wk-svg" viewBox="0 0 620 300" role="img" aria-label="Waage"><path d="M310 120 L280 285 L340 285Z" fill="#8d6e4a"/><rect x="250" y="280" width="120" height="12" rx="6" fill="#6b4f33"/>
      <g class="bw-balken" style="transform:rotate(${-w}deg)"><rect x="30" y="114" width="560" height="12" rx="6" fill="#8d6e4a"/><circle cx="310" cy="120" r="10" fill="#6b4f33"/>
      <g transform="translate(0,20)"><rect x="40" y="95" width="230" height="8" rx="4" fill="#6b4f33"/>${teile(L, true)}</g><g transform="translate(0,20)"><rect x="350" y="95" width="230" height="8" rx="4" fill="#6b4f33"/>${teile(R, false)}</g></g></svg>`;
  }
  const kn = s => `<div class="bw-kn"><button type="button" class="kn-gross" data-op="${s}+1">＋ Gewicht</button><button type="button" class="kn-gross" data-op="${s}-1">＋ Ballon</button><button type="button" class="kn-gross" data-op="${s}+x">＋ x-Kiste</button><button type="button" class="kn-gross" data-op="${s}-x">＋ x-Ballon</button></div>`;
  function links() {
    return `<p class="wk-aufgabe">Löse die Gleichung <b>${log[0]}</b>. <span class="leise">Gewichte ziehen nach unten (+1), Ballons ziehen nach oben (−1).</span></p>${waage()}
      ${fertig ? '' : `<div class="bw-seiten"><div><b>links</b>${kn('L')}</div><div><b>rechts</b>${kn('R')}</div></div><div class="wk-wahl" style="justify-content:center;margin-top:.5rem"><button type="button" class="kn-gross" data-op="teilen">÷ beide Seiten teilen …</button></div>`}`;
  }
  function rechts() {
    const ausgeglichen = wert(L) === wert(R);
    let h = `<h2 class="bereich-titel">Gleichgewicht halten</h2><p>Was du auf einer Seite tust, musst du auch auf der anderen tun.</p>`;
    h += `<ol class="bw-log">${log.map(z => `<li>${z}</li>`).join('')}</ol>`;
    if (!ausgeglichen) h += '<p class="tb-antwort schlecht">Die Waage ist schief! Mach auf der anderen Seite dasselbe.</p>';
    const allein = (L.x === 1 && L.n === 0 && R.x === 0) || (R.x === 1 && R.n === 0 && L.x === 0);
    if (allein && !fertig) h += `<div class="wk-zeile">x = ${feld('x', eing.x, '', true)}</div>${pruefKn('loes')}`;
    return h + meld(m);
  }
  function zeichne() { g.links.innerHTML = links(); g.rechts.innerHTML = rechts(); }
  let warteSeite = null;
  root.addEventListener('click', e => {
    const o = e.target.closest('[data-op]');
    if (o && !fertig) {
      const op = o.dataset.op; m = null;
      if (op === 'teilen') {
        if (wert(L) !== wert(R)) { g.sprich('Erst wieder ins Gleichgewicht bringen.', 'tipp'); return; }
        const k = Math.abs(L.x || R.x) || 1;
        const kk = ggT(ggT(Math.abs(L.x), Math.abs(L.n)), ggT(Math.abs(R.x), Math.abs(R.n)));
        if ((L.x && R.x) || kk < 2) { g.sprich(L.x && R.x ? 'Erst alle x auf eine Seite bringen.' : 'Teilen geht hier nicht ohne Rest.', 'tipp'); return; }
        const t = Math.abs(L.x ? L.x : R.x); const d = (L.x || R.x) < 0 ? -t : t;
        if (L.n % d || R.n % d) { g.sprich('Teilen geht hier nicht ohne Rest.', 'tipp'); return; }
        L = { x: L.x / d, n: L.n / d }; R = { x: R.x / d, n: R.n / d }; log.push(`${gl()}   | : ${d < 0 ? '(' + zt(d) + ')' : d}`); zeichne();
        if (k) g.sprich('In gleich große Gruppen geteilt.');
        fokus(root); return;
      }
      const s = op[0] === 'L' ? L : R, w = op.slice(1);
      if (w === '+1') s.n++; if (w === '-1') s.n--; if (w === '+x') s.x++; if (w === '-x') s.x--;
      if (warteSeite && warteSeite.seite !== op[0] && warteSeite.w === w) { log.push(`${gl()}   | ${{ '+1': '+ 1', '-1': '− 1', '+x': '+ x', '-x': '− x' }[w]}`); warteSeite = null; }
      else if (wert(L) === wert(R)) { warteSeite = null; log.push(gl()); }
      else warteSeite = { seite: op[0], w };
      zeichne(); if (wert(L) !== wert(R)) g.sprich('Die Waage kippt – mach auf der anderen Seite dasselbe.', 'tipp'); else fokus(root);
      return;
    }
    const k = e.target.closest('[data-a]');
    if (!k) return;
    if (k.dataset.a === 'loes') { if (lies(eing.x) === x) { fertig = true; m = { ok: true, text: `Richtig: x = ${x}. Probe: ${log[0].replace(/(\d*)x/g, (t, z) => `${z ? z + ' · ' : ''}(${x})`)} stimmt.` }; g.sprich('Gelöst – und die Waage war am Ende wieder im Gleichgewicht.', 'fertig'); } else m = { ok: false, text: 'Lies ab, was auf der anderen Seite übrig ist.' }; zeichne(); }
    if (k.dataset.a === 'neu') { neu(); warteSeite = null; zeichne(); g.sprich('Neue Gleichung.'); }
    if (k.dataset.a === 'tipp') g.sprich('Ballons weg: auf beiden Seiten ein Gewicht dazu – Gewicht und Ballon heben sich auf. Dann alle x auf eine Seite.', 'tipp');
  });
  neu(); zeichne(); g.sprich('Bring x allein auf eine Seite – die Waage muss im Gleichgewicht bleiben.');
}

/* =====================================================================
   Drehen und Verschieben
   ===================================================================== */
export function starteDrehen(root) {
  stil('dv-stil', `.dv-fig { transition: transform .8s cubic-bezier(.4,0,.2,1); transform-box: view-box; }`);
  let modus = 'schieben', fig, pos, ziel, dreh, zielDreh, Z, m, fertig, form, symDreh;
  const eing = {};
  const E = 30, N = 16;
  const FIGUREN = [[[0, 0], [3, 0], [3, 1], [1, 1], [1, 3], [0, 3]], [[0, 0], [2, 0], [2, 1], [3, 1], [3, 2], [0, 2]], [[0, 0], [3, 0], [1, 2], [0, 2]], [[0, 0], [1, 0], [1, 1], [3, 1], [3, 2], [0, 2]]];
  const FORMEN = [{ n: 'Quadrat', k: 4, ecken: 4, r: 1 }, { n: 'gleichseitiges Dreieck', k: 3, ecken: 3, r: 1 }, { n: 'Stern mit 5 Zacken', k: 5, ecken: 10, r: .45 }, { n: 'Sechseck', k: 6, ecken: 6, r: 1 }, { n: 'Rechteck', k: 2, rechteck: true }, { n: 'Windrad', k: 4, windrad: true }];
  const g = geruest(root, { etikett: 'Abbildungen', titel: 'Verschieben', knoepfe: kopfKn, reiter: [{ id: 'schieben', titel: 'Verschieben', unter: 'Pfeil: rechts/hoch' }, { id: 'drehen', titel: 'Drehen', unter: 'um einen Punkt' }, { id: 'symmetrie', titel: 'Drehsymmetrie', unter: 'kleinster Winkel' }] });
  merke(root, eing);
  function neu() {
    leeren(eing); m = null; fertig = false; dreh = 0; symDreh = 0;
    fig = wahl(FIGUREN); pos = [3 + Math.floor(Math.random() * 3), 3 + Math.floor(Math.random() * 3)];
    if (modus === 'schieben') { do { ziel = [2 + Math.floor(Math.random() * 10), 2 + Math.floor(Math.random() * 7)]; } while (Math.abs(ziel[0] - pos[0]) + Math.abs(ziel[1] - pos[1]) < 4); }
    if (modus === 'drehen') { Z = [8, 6]; pos = [8, 6]; zielDreh = wahl([90, 180, 270]); }
    if (modus === 'symmetrie') form = (dvZ.z ??= zieher(FORMEN))();
  }
  const dvZ = {};
  const px = ([x, y]) => [20 + x * E, 20 + (11 - y) * E];
  function poly(pts, off, farbe, extra = '') { return `<polygon ${extra} points="${pts.map(([x, y]) => pt(px([x + off[0], y + off[1]]))).join(' ')}" fill="${farbe}" stroke="var(--text)" stroke-width="2.5" stroke-linejoin="round"/>`; }
  function gitter() { let s = ''; for (let i = 0; i <= N; i++) s += `<line x1="${20 + i * E}" x2="${20 + i * E}" y1="20" y2="${20 + 11 * E}" stroke="var(--rand)" stroke-width=".7"/>`; for (let j = 0; j <= 11; j++) s += `<line x1="20" x2="${20 + N * E}" y1="${20 + j * E}" y2="${20 + j * E}" stroke="var(--rand)" stroke-width=".7"/>`; return s; }
  function sternPunkte(f) {
    if (f.rechteck) return [[-3, -1.5], [3, -1.5], [3, 1.5], [-3, 1.5]];
    if (f.windrad) return [0, 1, 2, 3].flatMap(i => { const r = (p) => { const a = i * Math.PI / 2; return [p[0] * Math.cos(a) - p[1] * Math.sin(a), p[0] * Math.sin(a) + p[1] * Math.cos(a)]; }; return [r([0, 0]), r([3.5, 0]), r([3.5, 1.6])]; });
    return Array.from({ length: f.ecken }, (_, i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / f.ecken, r = 3.6 * (f.ecken === 10 && i % 2 ? f.r : 1); return [r * Math.cos(a), r * Math.sin(a)]; });
  }
  function bild() {
    let s = gitter();
    if (modus === 'schieben') {
      s += poly(fig, ziel, 'rgba(42,157,92,.18)', 'stroke-dasharray="7 5"');
      const [x0, y0] = px(start0 ?? pos), [x1, y1] = px(ziel);
      s += poly(fig, pos, '#7fb0ff');
      if (fertig) s += `<line x1="${x0}" y1="${y0}" x2="${x1}" y2="${y1}" stroke="#d7263d" stroke-width="4" marker-end="url(#dvp)"/><defs><marker id="dvp" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto"><path d="M0 0 10 5 0 10Z" fill="#d7263d"/></marker></defs>`;
    }
    if (modus === 'drehen') {
      const zp = px(Z);
      s += `<g style="transform-box:view-box;transform-origin:${zp[0]}px ${zp[1]}px;transform:rotate(${-zielDreh}deg)">${poly(fig, [Z[0] + 1, Z[1]], 'rgba(42,157,92,.18)', 'stroke-dasharray="7 5"')}</g>`;
      s += `<g class="dv-fig" id="dv-fig" style="transform-origin:${zp[0]}px ${zp[1]}px;transform:rotate(${-dreh}deg)">${poly(fig, [Z[0] + 1, Z[1]], '#7fb0ff')}</g>`;
      s += `<circle cx="${zp[0]}" cy="${zp[1]}" r="7" fill="#d7263d"/><text x="${zp[0] - 12}" y="${zp[1] + 22}" font-size="16" font-weight="800" fill="#d7263d">Z</text>`;
    }
    if (modus === 'symmetrie') {
      const C = [20 + 8 * E, 20 + 5.5 * E], P = sternPunkte(form).map(([x, y]) => pt([C[0] + x * E, C[1] + y * E])).join(' ');
      s += `<polygon points="${P}" fill="rgba(42,157,92,.18)" stroke="#2a9d5c" stroke-width="2" stroke-dasharray="7 5"/>`;
      s += `<g class="dv-fig" id="dv-fig" style="transform-origin:${C[0]}px ${C[1]}px;transform:rotate(${symDreh}deg)"><polygon points="${P}" fill="#7fb0ff" fill-opacity=".85" stroke="var(--text)" stroke-width="2.5"/><circle cx="${C[0]}" cy="${C[1] - 2.6 * E}" r="6" fill="#d7263d"/></g><circle cx="${C[0]}" cy="${C[1]}" r="5" fill="var(--text)"/>`;
    }
    return `<svg class="wk-svg" viewBox="0 0 ${40 + N * E} ${40 + 11 * E}" role="img" aria-label="Figur im Gitter">${s}</svg>`;
  }
  function links() {
    if (modus === 'schieben') return `<p class="wk-aufgabe">Verschiebe die blaue Figur genau auf die gestrichelte.</p>${bild()}<div class="wk-wahl" style="justify-content:center">${[['←', -1, 0], ['→', 1, 0], ['↑', 0, 1], ['↓', 0, -1]].map(([t, dx, dy]) => `<button type="button" class="kn-gross" data-v="${dx},${dy}" style="min-width:3.2rem;justify-content:center;font-size:1.4rem" ${fertig ? 'disabled' : ''}>${t}</button>`).join('')}</div>`;
    if (modus === 'drehen') return `<p class="wk-aufgabe">Drehe die blaue Figur um den Punkt Z gegen den Uhrzeigersinn, bis sie auf der gestrichelten liegt.</p>${bild()}<div class="wk-wahl" style="justify-content:center"><button type="button" class="kn-gross" data-d="90" ${fertig ? 'disabled' : ''}>↺ 90° drehen</button><button type="button" class="kn-gross kn-leise" data-d="0" ${fertig ? 'disabled' : ''}>Zurück auf 0°</button></div>`;
    return `<p class="wk-aufgabe">${ESC(form.n)}: Um welchen <b>kleinsten</b> Winkel musst du drehen, damit die Figur wieder genau auf sich selbst liegt?</p>${bild()}<div class="wk-wahl" style="justify-content:center">${[45, 60, 72, 90, 120, 180].map(w => `<button type="button" class="kn-gross" data-sym="${w}">↻ ${w}°</button>`).join('')}<button type="button" class="kn-gross kn-leise" data-sym="0">0°</button></div>`;
  }
  function rechts() {
    let h = '';
    if (modus === 'schieben') { h += `<h2 class="bereich-titel">Verschiebung</h2><p>Jeder Punkt wandert gleich weit in dieselbe Richtung.</p>`; if (fertig) h += `<p>Der Verschiebungspfeil:</p><div class="wk-zeile">${feld('dx', eing.dx, '', true, 'nach rechts')} nach rechts, ${feld('dy', eing.dy, '', true, 'nach oben')} nach oben</div><p class="leise">Nach links oder unten: negative Zahl.</p>${pruefKn('pfeil')}`; }
    if (modus === 'drehen') { h += `<h2 class="bereich-titel">Drehung um Z</h2><p>Jeder Punkt läuft auf einem Kreis um Z – alle um denselben Winkel.</p><p class="leise">Gedreht: ${dreh}°</p>`; if (fertig) h += `<div class="wk-zeile">Drehwinkel: ${feld('w', eing.w, '', true)} °</div>${pruefKn('winkel')}`; }
    if (modus === 'symmetrie') h += `<h2 class="bereich-titel">Drehsymmetrie</h2><p>Probiere Winkel aus. Der rote Punkt zeigt, wie weit sich die Figur gedreht hat.</p><p class="leise">Gedreht: ${symDreh}°</p><div class="wk-zeile">kleinster Winkel: ${feld('w', eing.w, '', true)} °</div>${pruefKn('sym')}`;
    return h + meld(m);
  }
  function zeichne() { g.reiter(modus); g.titel({ schieben: 'Verschieben', drehen: 'Drehen um einen Punkt', symmetrie: 'Drehsymmetrie' }[modus]); g.links.innerHTML = links(); g.rechts.innerHTML = rechts(); }
  reiterKlick(root, id => { modus = id; neu(); zeichne(); start_(); });
  let start0;
  root.addEventListener('click', async e => {
    const v = e.target.closest('[data-v]');
    if (v && modus === 'schieben' && !fertig) {
      if (!start0) start0 = pos.slice();
      const [dx, dy] = v.dataset.v.split(',').map(Number); pos = [Math.max(0, Math.min(N - 3, pos[0] + dx)), Math.max(0, Math.min(8, pos[1] + dy))];
      if (pos[0] === ziel[0] && pos[1] === ziel[1]) { fertig = true; zeichne(); fokus(root); g.sprich('Genau drauf! Wie heißt der Verschiebungspfeil?'); } else zeichne();
      return;
    }
    const d = e.target.closest('[data-d]');
    if (d && modus === 'drehen' && !fertig) {
      dreh = d.dataset.d === '0' ? 0 : dreh + 90; const el = root.querySelector('#dv-fig'); if (el) el.style.transform = `rotate(${-dreh}deg)`;
      await warte(820); if (dreh % 360 === zielDreh) { fertig = true; zeichne(); fokus(root); g.sprich('Passt! Um wie viel Grad hast du gedreht?'); } else if (dreh >= 360) { dreh = 0; zeichne(); g.sprich('Einmal ganz herum – wieder am Anfang.', 'tipp'); } else zeichne();
      return;
    }
    const sy = e.target.closest('[data-sym]');
    if (sy && modus === 'symmetrie') { symDreh = Number(sy.dataset.sym); const el = root.querySelector('#dv-fig'); if (el) el.style.transform = `rotate(${symDreh}deg)`; await warte(820); const passt = symDreh && (symDreh % (360 / form.k) === 0); g.sprich(symDreh === 0 ? 'Ausgangslage.' : passt ? `Bei ${symDreh}° liegt die Figur wieder auf sich selbst.` : `Bei ${symDreh}° passt es nicht.`, passt ? 'info' : 'tipp'); zeichne(); return; }
    const k = e.target.closest('[data-a]');
    if (!k) return;
    const w = k.dataset.a;
    if (w === 'pfeil') { const dx = ziel[0] - (start0?.[0] ?? 0), dy = ziel[1] - (start0?.[1] ?? 0); if (lies(eing.dx) === dx && lies(eing.dy) === dy) { m = { ok: true, text: `Richtig: ${dx} nach rechts, ${dy} nach oben.` }; g.sprich('Ein Pfeil beschreibt die ganze Verschiebung.', 'fertig'); } else m = { ok: false, text: 'Zähle die Kästchen vom Anfang des roten Pfeils bis zur Spitze.' }; zeichne(); }
    if (w === 'winkel') { if (lies(eing.w) === zielDreh) { m = { ok: true, text: `Richtig: ${zielDreh}°.` }; g.sprich('Drehung: Zentrum und Winkel legen alles fest.', 'fertig'); } else m = { ok: false, text: `Du hast ${zielDreh / 90}-mal um 90° gedreht.` }; zeichne(); }
    if (w === 'sym') { if (lies(eing.w) === 360 / form.k) { m = { ok: true, text: `Richtig: ${360 / form.k}°. Das ${ESC(form.n)} ist ${form.k}-zählig drehsymmetrisch.` }; g.sprich(`${form.k}-mal ${360 / form.k}° ergibt eine ganze Umdrehung.`, 'fertig'); } else m = { ok: false, text: 'Probiere die Winkel aus – welcher ist der kleinste, der passt?' }; zeichne(); }
    if (w === 'neu') { start0 = null; neu(); zeichne(); start_(); }
    if (w === 'tipp') g.sprich(modus === 'schieben' ? 'Achte auf eine Ecke und zähle, wie weit sie wandern muss.' : modus === 'drehen' ? 'Probiere: Jeder Klick dreht um 90°.' : '360° geteilt durch die Anzahl der gleichen Teile.', 'tipp');
  });
  function start_() { start0 = null; g.sprich({ schieben: 'Verschiebe die Figur mit den Pfeilen.', drehen: 'Drehe die Figur um Z.', symmetrie: 'Probiere Drehwinkel aus.' }[modus]); }
  neu(); zeichne(); start_();
}

/* =====================================================================
   Zwei Würfel
   ===================================================================== */
const ZW_CSS = `
.zwf-tafel { display: grid; grid-template-columns: repeat(7, 2.6rem); gap: 3px; justify-content: center; }
.zwf-tafel span, .zwf-tafel button { height: 2.6rem; display: grid; place-items: center; border-radius: 6px; font: 800 1rem var(--schrift); }
.zwf-tafel span { color: var(--leise); }
.zwf-tafel button { border: 2px solid var(--rand); background: var(--flaeche); color: var(--text); cursor: pointer; }
.zwf-tafel button.an { background: #ffe08a; border-color: #b07b00; }
.zwf-tafel button.falsch { background: var(--schlecht-sanft); border-color: var(--schlecht); }
.zwf-wuerfel { display: flex; gap: 1rem; justify-content: center; margin: .4rem 0; }
`;
const augen = (n, x, y, s = 56, f = '#fff') => { const P = { 1: [[.5, .5]], 2: [[.25, .25], [.75, .75]], 3: [[.25, .25], [.5, .5], [.75, .75]], 4: [[.25, .25], [.75, .25], [.25, .75], [.75, .75]], 5: [[.25, .25], [.75, .25], [.5, .5], [.25, .75], [.75, .75]], 6: [[.25, .22], [.75, .22], [.25, .5], [.75, .5], [.25, .78], [.75, .78]] }; return `<rect x="${x}" y="${y}" width="${s}" height="${s}" rx="10" fill="${f}" stroke="var(--text)" stroke-width="3"/>` + P[n].map(([a, b]) => `<circle cx="${x + a * s}" cy="${y + b * s}" r="${s / 11}" fill="var(--text)"/>`).join(''); };
export function starteZweiWuerfel(root) {
  stil('zwf-stil', ZW_CSS);
  let modus = 'werfen', haeuf, letzte, an, summe, m, schritt;
  const eing = {};
  const g = geruest(root, { etikett: 'Wahrscheinlichkeit', titel: 'Zwei Würfel: Augensumme', knoepfe: kopfKn, reiter: [{ id: 'werfen', titel: 'Würfeln', unter: 'Was kommt oft?' }, { id: 'tafel', titel: '36er-Tafel', unter: 'alle Möglichkeiten' }] });
  merke(root, eing);
  function neu() { leeren(eing); m = null; schritt = 0; haeuf = Array(13).fill(0); letzte = null; an = []; summe = 2 + Math.floor(Math.random() * 11); }
  const n = () => haeuf.reduce((s, v) => s + v, 0);
  function diagramm() {
    const max = Math.max(5, ...haeuf), H = 200;
    let s = '';
    for (let k = 2; k <= 12; k++) { const x = 30 + (k - 2) * 52, h = haeuf[k] / max * H; s += `<rect x="${x}" y="${230 - h}" width="40" height="${h}" rx="4" fill="${k === 7 && n() >= 100 ? '#2a9d5c' : '#2f63c9'}"/><text x="${x + 20}" y="252" text-anchor="middle" font-size="15" font-weight="800">${k}</text>${haeuf[k] ? `<text x="${x + 20}" y="${224 - h}" text-anchor="middle" font-size="12" fill="var(--leise)">${haeuf[k]}</text>` : ''}`; }
    return `<svg class="wk-svg" viewBox="0 0 620 262" role="img" aria-label="Säulendiagramm der Augensummen">${s}</svg>`;
  }
  function links() {
    if (modus === 'werfen') return `<p class="wk-aufgabe">Zwei Würfel, die Augen werden addiert. Welche Summe kommt am häufigsten?</p>
      ${letzte ? `<svg viewBox="0 0 160 70" style="width:10rem;display:block;margin:0 auto">${augen(letzte[0], 8, 6)}${augen(letzte[1], 90, 6)}</svg>` : ''}${diagramm()}
      <div class="wk-wahl" style="justify-content:center"><button type="button" class="kn-gross" data-a="w1">🎲 1-mal</button><button type="button" class="kn-gross" data-a="w10">🎲 10-mal</button><button type="button" class="kn-gross kn-haupt" data-a="w100">🎲 100-mal</button></div><p class="leise" style="text-align:center">Würfe: ${n()}</p>`;
    let t = '<span></span>' + [1, 2, 3, 4, 5, 6].map(i => `<span>${i}</span>`).join('');
    for (let a = 1; a <= 6; a++) { t += `<span>${a}</span>`; for (let b = 1; b <= 6; b++) { const id = a * 10 + b, sum = a + b; t += `<button type="button" data-z="${id}" class="${an.includes(id) ? (schritt >= 1 && sum !== summe ? 'falsch' : 'an') : ''}" aria-label="${a} und ${b}">${schritt >= 1 || an.includes(id) ? sum : ''}</button>`; } }
    return `<p class="wk-aufgabe">Tippe alle Würfelpaare an, die zusammen <b>${summe}</b> ergeben. <span class="leise">Zeile: 1. Würfel, Spalte: 2. Würfel</span></p><div class="zwf-tafel">${t}</div>`;
  }
  function rechts() {
    let h = '';
    if (modus === 'werfen') {
      h += '<h2 class="bereich-titel">Würfeln und zählen</h2><p>Würfle mindestens 100-mal. Dann sieht man ein Muster.</p>';
      if (n() >= 100) h += `<p>Welche Augensumme kam am häufigsten vor – und warum gerade die?</p><div class="wk-wahl">${[2, 6, 7, 12].map(k => `<button type="button" class="kn-gross" data-s="${k}">${k}</button>`).join('')}</div><p class="leise">Tipp: Schau dir danach die 36er-Tafel an.</p>`;
    } else {
      h += `<h2 class="bereich-titel">Alle 36 Möglichkeiten</h2>${schritte(['Paare finden', 'Wahrscheinlichkeit'], schritt)}`;
      if (schritt === 0) h += `<p class="leise">Angetippt: ${an.length}</p>${pruefKn('paare', '✓ Alle gefunden')}`;
      else h += `<p>${an.length} von 36 Feldern ergeben ${summe}.</p><div class="wk-zeile">P(Summe ${summe}) = ${feld('z', eing.z, '', true, 'Zähler')} / ${feld('n', eing.n, '', true, 'Nenner')}</div>${pruefKn('wsk')}`;
    }
    return h + meld(m);
  }
  function zeichne() { g.reiter(modus); g.titel(modus === 'werfen' ? 'Zwei Würfel: Augensumme' : 'Die 36er-Tafel'); g.links.innerHTML = links(); g.rechts.innerHTML = rechts(); }
  reiterKlick(root, id => { modus = id; neu(); zeichne(); start_(); });
  const wurf = () => { const a = 1 + Math.floor(Math.random() * 6), b = 1 + Math.floor(Math.random() * 6); haeuf[a + b]++; letzte = [a, b]; };
  root.addEventListener('click', e => {
    const z = e.target.closest('[data-z]');
    if (z && modus === 'tafel' && schritt === 0) { const id = Number(z.dataset.z); an = an.includes(id) ? an.filter(q => q !== id) : [...an, id]; m = null; zeichne(); return; }
    const sb = e.target.closest('[data-s]');
    if (sb) { const k = Number(sb.dataset.s); m = k === 7 ? { ok: true, text: 'Richtig: 7. Es gibt 6 Paare mit der Summe 7 (1+6, 2+5, 3+4, 4+3, 5+2, 6+1), aber nur eins für 2 oder 12.' } : { ok: false, text: `Schau auf die höchste Säule. ${k === 2 || k === 12 ? `Für ${k} gibt es nur ein einziges Paar.` : ''}` }; if (k === 7) g.sprich('Die 7 hat die meisten Möglichkeiten.', 'fertig'); zeichne(); return; }
    const k = e.target.closest('[data-a]');
    if (!k) return;
    const w = k.dataset.a;
    if (w === 'w1' || w === 'w10' || w === 'w100') { for (let i = 0; i < { w1: 1, w10: 10, w100: 100 }[w]; i++) wurf(); zeichne(); }
    if (w === 'paare') {
      const soll = []; for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) if (a + b === summe) soll.push(a * 10 + b);
      const falsch = an.filter(q => !soll.includes(q)), fehlt = soll.filter(q => !an.includes(q));
      if (!falsch.length && !fehlt.length) { schritt = 1; m = null; zeichne(); fokus(root); }
      else { m = { ok: false, text: falsch.length ? `${falsch.length} Feld${falsch.length > 1 ? 'er passen' : ' passt'} nicht.` : `Es fehlen noch ${fehlt.length}. Denk daran: 2 + 5 und 5 + 2 sind verschiedene Würfe.` }; zeichne(); }
    }
    if (w === 'wsk') { const t = an.length; if (lies(eing.z) * 36 === t * lies(eing.n) && lies(eing.n)) { schritt = 2; m = { ok: true, text: `Richtig: P = ${t}/36${ggT(t, 36) > 1 ? ` = ${t / ggT(t, 36)}/${36 / ggT(t, 36)}` : ''}` }; g.sprich('Günstige durch mögliche Ergebnisse.', 'fertig'); } else m = { ok: false, text: `${t} günstige von 36 möglichen Feldern.` }; zeichne(); }
    if (w === 'neu') { neu(); zeichne(); start_(); }
    if (w === 'tipp') g.sprich(modus === 'werfen' ? 'Zähle, auf wie viele Arten jede Summe entstehen kann.' : 'Gehe Zeile für Zeile: Welche Zahl muss der zweite Würfel zeigen?', 'tipp');
  });
  function start_() { g.sprich(modus === 'werfen' ? 'Würfle oft genug!' : 'Finde alle passenden Paare.'); }
  neu(); zeichne(); start_();
}
