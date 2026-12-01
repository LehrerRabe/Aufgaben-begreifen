/* Deutsch – Block F der Werkstatt (Version 24): Rechtschreiben, Lesen und Schreiben mit festen Bildern.
   – starteWerkzeugkasten  Rechtschreib-Werkzeuge: Schwingen, Verlängern, Ableiten, Merken.
   – starteSchatzkiste     Merkwörter-Schatzkiste mit drei Fächern (Lernkartei, Stand im Browser gespeichert).
   – starteFugen           Wörter an der Fuge aufschneiden: Warum stehen dort doppelte Buchstaben?
   – starteKamera         Erzählperspektive als Kamera: Innensicht oder Außensicht? Er-Form → Ich-Form (Theo-Texte).
   – starteKamerafahrt     Beschreiben mit der Kamera: Bild von oben nach unten durchwandern (Theo-Bilder).
   – startePresse          Zusammenfassen: Saft (wichtig) und Fruchtfleisch (Ausschmückung) trennen (Theo-Texte).
   – starteUeberarbeiten   Überarbeitungs-Werkstatt: Schere, Kleber, Lupe, Pumpe, Tauschkiste.
   Theo-Zitate wörtlich aus „Der kleine Rabe Theo“ (© Marcel Rabe). Übrige Beispiele selbst formuliert. */

import { geruest, mischen, wahl, flip, ESC, warte } from './geruest.js';
import { stil, schritte, leeren, zieher, kopfKn, meld } from './werk.js';

const reiterKlick = (root, f) => root.addEventListener('click', e => { const r = e.target.closest('[data-reiter]'); if (r) f(r.dataset.reiter); });
const BASIS = `
.d2-w { border: 3px solid var(--rand); background: var(--flaeche); color: var(--text); border-radius: 10px; padding: .25rem .6rem; font: 700 1.2rem var(--schrift); cursor: pointer; box-shadow: 0 3px 0 var(--rand); }
.d2-w.an { border-color: var(--akzent); background: var(--info-sanft); }
.d2-w.ok { border-color: var(--gut); background: var(--gut-sanft); }
.d2-w.falsch { border-color: var(--schlecht); background: var(--schlecht-sanft); }
.d2-saetze { display: flex; flex-direction: column; gap: .45rem; }
.d2-satz { text-align: left; font: 500 1.12rem/1.5 var(--schrift); padding: .5rem .75rem; border-radius: 12px; border: 2px solid var(--rand); background: var(--flaeche); color: var(--text); cursor: pointer; }
.d2-satz:hover { border-color: var(--akzent); }
.d2-satz.an { border-color: var(--akzent); background: var(--info-sanft); }
.d2-satz.ok { border-color: var(--gut); background: var(--gut-sanft); }
.d2-satz.falsch { border-color: var(--schlecht); background: var(--schlecht-sanft); }
.d2-satz.weg { opacity: .35; text-decoration: line-through; }
.d2-quelle { font: 600 .85rem var(--schrift); color: var(--leise); margin: .3rem 0 0; }
`;

/* =====================================================================
   Rechtschreib-Werkzeugkasten
   ===================================================================== */
const WZ = {
  schwingen: { n: 'Schwingen', ico: '〰', t: 'Sprich das Wort in Silben und schwinge mit. Jede Silbe bekommt einen Bogen.' },
  verlaengern: { n: 'Verlängern', ico: '↔', t: 'Mach das Wort länger – dann hörst du den Buchstaben am Ende.' },
  ableiten: { n: 'Ableiten', ico: '⤴', t: 'Such ein verwandtes Wort mit a oder au.' },
  merken: { n: 'Merken', ico: '★', t: 'Hier hilft keine Regel – das Wort muss man sich merken.' },
};
const WZ_AUFG = [
  { w: 'Hun_', opt: ['d', 't'], l: 'd', wz: 'verlaengern', hilfe: 'Hunde' },
  { w: 'Wal_', opt: ['d', 't'], l: 'd', wz: 'verlaengern', hilfe: 'Wälder' },
  { w: 'Ber_', opt: ['g', 'k'], l: 'g', wz: 'verlaengern', hilfe: 'Berge' },
  { w: 'Kor_', opt: ['b', 'p'], l: 'b', wz: 'verlaengern', hilfe: 'Körbe' },
  { w: 'Bil_', opt: ['d', 't'], l: 'd', wz: 'verlaengern', hilfe: 'Bilder' },
  { w: 'gel_', opt: ['b', 'p'], l: 'b', wz: 'verlaengern', hilfe: 'gelbe' },
  { w: 'B_ume', opt: ['äu', 'eu'], l: 'äu', wz: 'ableiten', hilfe: 'Baum' },
  { w: 'H_user', opt: ['äu', 'eu'], l: 'äu', wz: 'ableiten', hilfe: 'Haus' },
  { w: 'K_lte', opt: ['ä', 'e'], l: 'ä', wz: 'ableiten', hilfe: 'kalt' },
  { w: 'Gl_ser', opt: ['ä', 'e'], l: 'ä', wz: 'ableiten', hilfe: 'Glas' },
  { w: 'Schokolade', opt: ['Schoklade', 'Schokolade', 'Schokolde'], l: 'Schokolade', wz: 'schwingen', hilfe: 'Scho-ko-la-de', ganz: true },
  { w: 'Elefant', opt: ['Elfant', 'Elefnt', 'Elefant'], l: 'Elefant', wz: 'schwingen', hilfe: 'E-le-fant', ganz: true },
  { w: 'Erdbeere', opt: ['Erdbeere', 'Erbeere', 'Erdbere'], l: 'Erdbeere', wz: 'schwingen', hilfe: 'Erd-bee-re', ganz: true },
  { w: '_ogel', opt: ['V', 'F'], l: 'V', wz: 'merken', hilfe: 'Vogel' },
  { w: '_ater', opt: ['V', 'F'], l: 'V', wz: 'merken', hilfe: 'Vater' },
  { w: 'L_ute', opt: ['äu', 'eu'], l: 'eu', wz: 'merken', hilfe: 'Leute', warum: 'Es gibt kein verwandtes Wort mit au – also eu, und das merkt man sich.' },
];
export function starteWerkzeugkasten(root) {
  stil('wz-stil', BASIS + `.wz-kasten { display: grid; grid-template-columns: repeat(2, 1fr); gap: .5rem; }
.wz-kasten .kn-gross { flex-direction: column; gap: .1rem; padding: .6rem; justify-content: center; }
.wz-kasten .kn-gross b { font-size: 1.6rem; }
.wz-wort { font: 800 2.6rem var(--titel); text-align: center; letter-spacing: .04em; margin: 1rem 0; }
.wz-wort .luecke { display: inline-block; min-width: 1.6em; border-bottom: 5px solid var(--akzent); color: var(--akzent); }
.wz-hilfe { text-align: center; font: 800 1.6rem var(--titel); color: #2a9d5c; animation: rein .4s ease-out; }
.wz-bogen { display: flex; justify-content: center; gap: .3rem; }
.wz-bogen span { border-bottom: 4px solid #2f63c9; border-radius: 0 0 50% 50%; padding: 0 .4rem .3rem; }`);
  let a, schritt, falschWz, m;
  const z = zieher(WZ_AUFG);
  const g = geruest(root, { etikett: 'Rechtschreibung', titel: 'Der Werkzeugkasten', knoepfe: kopfKn });
  function neu() { a = z(); schritt = 0; falschWz = []; m = null; }
  function wort() {
    if (a.ganz) return `<p class="wz-wort">${schritt >= 3 ? ESC(a.l) : '?'}</p>`;
    const [v, h] = a.w.split('_');
    return `<p class="wz-wort">${ESC(v)}<span class="luecke">${schritt >= 3 ? ESC(a.l) : '?'}</span>${ESC(h)}</p>`;
  }
  function hilfe() {
    if (schritt < 1) return '';
    if (a.wz === 'schwingen') return `<div class="wz-bogen wz-hilfe">${a.hilfe.split('-').map(s => `<span>${ESC(s)}</span>`).join('')}</div>`;
    if (a.wz === 'verlaengern') return `<p class="wz-hilfe">↔ ${ESC(a.hilfe)}</p>`;
    if (a.wz === 'ableiten') return `<p class="wz-hilfe">⤴ ${ESC(a.hilfe)}</p>`;
    return `<p class="wz-hilfe">★ Merkwort: ${ESC(a.hilfe)}</p>`;
  }
  function links() { return `<p class="wk-aufgabe">${a.ganz ? 'Welche Schreibweise ist richtig?' : 'Welcher Buchstabe fehlt?'} Wähle zuerst das passende Werkzeug.</p>${wort()}${hilfe()}`; }
  function rechts() {
    let h = `<h2 class="bereich-titel">Werkzeugkasten</h2>${schritte(['Werkzeug', 'Schreiben'], schritt >= 3 ? 2 : schritt ? 1 : 0)}`;
    if (schritt === 0) h += `<div class="wz-kasten">${Object.entries(WZ).map(([k, w]) => `<button type="button" class="kn-gross${falschWz.includes(k) ? ' falsch' : ''}" data-wz="${k}"><b>${w.ico}</b>${w.n}</button>`).join('')}</div>`;
    if (schritt >= 1) h += `<p class="leise">${ESC(WZ[a.wz].t)}</p>`;
    if (schritt === 1) h += `<div class="wk-wahl">${a.opt.map(o => `<button type="button" class="kn-gross" data-o="${ESC(o)}">${ESC(o)}</button>`).join('')}</div>`;
    if (schritt >= 3 && a.warum) h += `<p>${ESC(a.warum)}</p>`;
    return h + meld(m);
  }
  function zeichne() { g.links.innerHTML = links(); g.rechts.innerHTML = rechts(); }
  root.addEventListener('click', e => {
    const w = e.target.closest('[data-wz]');
    if (w && schritt === 0) {
      const k = w.dataset.wz;
      if (k === a.wz) { schritt = 1; m = null; zeichne(); g.sprich(`${WZ[k].n} hilft hier.`); }
      else { falschWz.push(k); m = { ok: false, text: k === 'verlaengern' ? 'Verlängern hilft bei b/p, d/t, g/k am Wortende. Ist das hier die Frage?' : k === 'ableiten' ? 'Ableiten hilft bei ä/e und äu/eu. Gibt es hier ein Wort mit a oder au?' : k === 'schwingen' ? 'Schwingen hilft, wenn man Silben verschluckt. Fehlt hier eine ganze Silbe?' : 'Erst die anderen Werkzeuge ausprobieren – Merken ist das letzte.' }; zeichne(); }
      return;
    }
    const o = e.target.closest('[data-o]');
    if (o && schritt === 1) {
      if (o.dataset.o === a.l) { schritt = 3; m = { ok: true, text: `Richtig: ${a.ganz ? a.l : a.w.replace('_', a.l)}` }; g.sprich('Das Werkzeug hat geholfen.', 'fertig'); }
      else m = { ok: false, text: `Schau auf das Hilfswort: ${a.hilfe}.` };
      zeichne(); return;
    }
    const b = e.target.closest('[data-a]');
    if (!b) return;
    if (b.dataset.a === 'neu') { neu(); zeichne(); g.sprich('Welches Werkzeug hilft?'); }
    if (b.dataset.a === 'tipp') g.sprich('Am Wortende b, d, g? Verlängern. ä oder äu? Ableiten. Silben verschluckt? Schwingen.', 'tipp');
  });
  neu(); zeichne(); g.sprich('Welches Werkzeug hilft bei diesem Wort?');
}

/* =====================================================================
   Merkwörter-Schatzkiste (Lernkartei mit drei Fächern)
   ===================================================================== */
const MERK = ['Vater', 'Vogel', 'viel', 'vier', 'vorbei', 'Vulkan', 'Vase', 'Fahrrad', 'Zahl', 'Uhr', 'ihm', 'ihr', 'Stadt', 'Maschine', 'Hexe', 'Taxi', 'Boot', 'Meer', 'Haar', 'Zoo'];
const SK = 'ab-schatzkiste';
export function starteSchatzkiste(root) {
  stil('sk2-stil', BASIS + `.sk2-faecher { display: grid; grid-template-columns: repeat(3, 1fr); gap: .6rem; margin: .6rem 0; }
.sk2-fach { border: 3px solid #b07b00; background: linear-gradient(#fff4d1, #f2d48a); border-radius: 12px; padding: .5rem; text-align: center; cursor: pointer; min-height: 6.5rem; }
.sk2-fach.an { outline: 4px solid var(--akzent); }
.sk2-fach b { display: block; font: 800 2rem var(--titel); color: #6b4f00; }
.sk2-karte { font: 800 2.4rem var(--titel); text-align: center; padding: 1.2rem; border: 3px solid var(--rand); border-radius: 16px; background: var(--flaeche); margin: .6rem 0; min-height: 5rem; }
.sk2-karte.zu { color: transparent; background: repeating-linear-gradient(45deg, #eef1f8, #eef1f8 10px, #e3e8f4 10px, #e3e8f4 20px); }
.sk2-ein { width: 100%; font: 800 1.8rem var(--titel); text-align: center; padding: .5rem; border: 3px solid var(--rand); border-radius: 12px; }
.sk2-ein:focus { outline: none; border-color: var(--akzent); }`);
  let fach, akt, phase, m, eingabe = '';
  const g = geruest(root, { etikett: 'Rechtschreibung', titel: 'Die Merkwörter-Schatzkiste', knoepfe: '<button type="button" class="kn-gross kn-leise" data-a="reset">↺ Kiste leeren</button>' });
  function laden() { try { const d = JSON.parse(localStorage.getItem(SK) || 'null'); if (d && typeof d === 'object') return d; } catch {} return Object.fromEntries(MERK.map(w => [w, 1])); }
  function sichern() { try { localStorage.setItem(SK, JSON.stringify(fach)); } catch {} }
  fach = laden();
  const imFach = n => Object.keys(fach).filter(w => fach[w] === n);
  function naechste() { for (const n of [1, 2, 3]) { const l = imFach(n); if (l.length) return wahl(l); } return null; }
  function neuKarte(w) { akt = w ?? naechste(); phase = 'zeigen'; eingabe = ''; m = null; }
  function links() {
    const karte = !akt ? '<p class="sk2-karte">Alle Wörter sind im Schatz-Fach!</p>' : phase === 'zeigen' ? `<p class="sk2-karte">${ESC(akt)}</p>` : `<p class="sk2-karte zu">${ESC(akt)}</p>`;
    return `<p class="wk-aufgabe">Schau dir das Wort genau an, merk es dir – dann klapp es zu und schreib es auswendig.</p>${karte}
      ${akt && phase === 'zeigen' ? '<div class="wk-wahl" style="justify-content:center"><button type="button" class="kn-gross kn-haupt" data-a="zu">Gemerkt – zuklappen</button></div>' : ''}
      ${akt && phase === 'schreiben' ? `<input class="sk2-ein" id="sk2-ein" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Wort schreiben" value="${ESC(eingabe)}"><div class="gs-pruef"><button type="button" class="kn-gross kn-haupt" data-a="pruefen">✓ Prüfen</button></div>` : ''}
      ${phase === 'fertig' ? '<div class="wk-wahl" style="justify-content:center"><button type="button" class="kn-gross kn-haupt" data-a="weiter">Nächstes Wort ▶</button></div>' : ''}`;
  }
  function rechts() {
    return `<h2 class="bereich-titel">Drei Fächer</h2><div class="sk2-faecher">${[1, 2, 3].map(n => `<div class="sk2-fach"><small>${['Neu', 'Fast sicher', 'Schatz'][n - 1]}</small><b>${imFach(n).length}</b></div>`).join('')}</div>
      <ul class="sg-merke"><li>Richtig geschrieben: Das Wort wandert ein Fach weiter.</li><li>Falsch: Es geht zurück ins erste Fach.</li></ul>
      <details><summary class="leise">Eigenes Merkwort hinzufügen</summary><div class="wk-zeile"><input id="sk2-neu" class="wk-ein" style="width:10rem" autocomplete="off" aria-label="Neues Merkwort"><button type="button" class="kn-gross" data-a="dazu">＋</button></div></details>` + meld(m);
  }
  function zeichne() { g.links.innerHTML = links(); g.rechts.innerHTML = rechts(); if (phase === 'schreiben') setTimeout(() => root.querySelector('#sk2-ein')?.focus(), 30); }
  root.addEventListener('input', e => { if (e.target.id === 'sk2-ein') eingabe = e.target.value; });
  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.id === 'sk2-ein') { e.preventDefault(); root.querySelector('[data-a=pruefen]')?.click(); } });
  root.addEventListener('click', e => {
    const b = e.target.closest('[data-a]');
    if (!b) return;
    const w = b.dataset.a;
    if (w === 'zu') { phase = 'schreiben'; zeichne(); }
    if (w === 'pruefen') {
      const ok = eingabe.trim() === akt;
      if (ok) { fach[akt] = Math.min(3, fach[akt] + 1); m = { ok: true, text: `Richtig! „${akt}“ wandert in Fach ${fach[akt]}.` }; }
      else { fach[akt] = 1; m = { ok: false, text: `Richtig ist: „${akt}“. Das Wort geht zurück in Fach 1.` }; }
      sichern(); phase = 'fertig'; zeichne(); g.sprich(ok ? 'Ab in den Schatz!' : 'Noch einmal genau anschauen.', ok ? 'fertig' : 'tipp');
    }
    if (w === 'weiter') { neuKarte(); zeichne(); }
    if (w === 'dazu') { const t = root.querySelector('#sk2-neu')?.value.trim(); if (t && t.length < 30 && !fach[t]) { fach[t] = 1; sichern(); neuKarte(t); zeichne(); g.sprich(`„${t}“ ist jetzt in der Kiste.`); } }
    if (w === 'reset') { fach = Object.fromEntries(MERK.map(q => [q, 1])); sichern(); neuKarte(); zeichne(); g.sprich('Die Kiste ist wieder voll.'); }
  });
  neuKarte(); zeichne(); g.sprich('Anschauen – zuklappen – schreiben – vergleichen.');
}

/* =====================================================================
   Morphem-Fugen
   ===================================================================== */
const FUGEN = [
  { w: 'Fahrrad', c: 4, a: 'fahren', b: 'Rad' }, { w: 'verreisen', c: 3, a: 'ver-', b: 'reisen' }, { w: 'Schifffahrt', c: 6, a: 'Schiff', b: 'Fahrt' },
  { w: 'enttäuschen', c: 3, a: 'ent-', b: 'täuschen' }, { w: 'abbeißen', c: 2, a: 'ab-', b: 'beißen' }, { w: 'Wasserrohr', c: 6, a: 'Wasser', b: 'Rohr' },
  { w: 'Handtuch', c: 4, a: 'Hand', b: 'Tuch' }, { w: 'Stofffarbe', c: 5, a: 'Stoff', b: 'Farbe' }, { w: 'Schneeeule', c: 6, a: 'Schnee', b: 'Eule' },
  { w: 'Zeittafel', c: 4, a: 'Zeit', b: 'Tafel' }, { w: 'auffallen', c: 3, a: 'auf-', b: 'fallen' },
];
export function starteFugen(root) {
  stil('fg-stil', BASIS + `.fg-wort { display: flex; justify-content: center; align-items: center; flex-wrap: wrap; margin: 1.2rem 0; }
.fg-b { font: 800 2.4rem var(--titel); padding: .2rem .15rem; border-radius: 8px; transition: transform .5s; }
.fg-b.fuge { background: #ffe08a; color: #7a4f00; }
.fg-schnitt { width: 1.1rem; height: 3.4rem; border: none; background: none; cursor: pointer; position: relative; }
.fg-schnitt::after { content: ''; position: absolute; left: 50%; top: 10%; bottom: 10%; border-left: 3px dashed transparent; }
.fg-schnitt:hover::after { border-color: var(--akzent); }
.fg-links { transform: translateX(-.8rem); }
.fg-rechts { transform: translateX(.8rem); }`);
  let a, schritt, m, versuch;
  const z = zieher(FUGEN);
  const g = geruest(root, { etikett: 'Rechtschreibung', titel: 'Wörter an der Fuge aufschneiden', knoepfe: kopfKn });
  function neu() { a = z(); schritt = 0; m = null; versuch = null; }
  function fugeBereich() {
    const zs = [...a.w].map(c => c.toLowerCase()), r = [a.c - 1, a.c];
    if (zs[a.c - 1] !== zs[a.c]) return r;
    for (let i = a.c - 2; i >= 0 && zs[i] === zs[a.c]; i--) r.push(i);
    for (let i = a.c + 1; i < zs.length && zs[i] === zs[a.c]; i++) r.push(i);
    return r;
  }
  function wortHtml() {
    const zs = [...a.w];
    return `<div class="fg-wort">${zs.map((c, i) => {
      const seite = schritt >= 1 ? (i < a.c ? ' fg-links' : ' fg-rechts') : '';
      const fuge = schritt >= 1 && fugeBereich().includes(i) ? ' fuge' : '';
      return `${i > 0 && schritt === 0 ? `<button type="button" class="fg-schnitt" data-c="${i}" aria-label="zwischen ${zs[i - 1]} und ${c} schneiden"></button>` : ''}<span class="fg-b${seite}${fuge}">${ESC(c)}</span>`;
    }).join('')}</div>`;
  }
  function links() { return `<p class="wk-aufgabe">Aus welchen Teilen ist das Wort gebaut? Schneide es mit der Schere an der Fuge auf. <span class="leise">Tippe zwischen zwei Buchstaben.</span></p>${wortHtml()}${schritt >= 1 ? `<p class="fl-formel" style="text-align:center">${ESC(a.a)} + ${ESC(a.b)} → ${ESC(a.w)}</p>` : ''}`; }
  function rechts() {
    let h = `<h2 class="bereich-titel">✂ Die Fuge</h2>`;
    h += schritt === 0 ? '<p>Wo stoßen zwei Bausteine aneinander?</p>' : `<ul class="sg-merke"><li>Jeder Baustein behält seine Buchstaben.</li><li>Endet der erste Baustein mit demselben Buchstaben, mit dem der zweite beginnt, stehen sie an der Fuge ${[...a.w][a.c - 1].toLowerCase() === [...a.w][a.c].toLowerCase() ? '<b>doppelt</b> (oder sogar dreifach)' : 'direkt nebeneinander, auch wenn man sie kaum hört'}.</li></ul>`;
    return h + meld(m);
  }
  function zeichne() { g.links.innerHTML = links(); g.rechts.innerHTML = rechts(); }
  root.addEventListener('click', e => {
    const c = e.target.closest('[data-c]');
    if (c && schritt === 0) {
      const i = Number(c.dataset.c);
      if (i === a.c) { schritt = 1; m = { ok: true, text: `Richtig: ${a.w.slice(0, i)} | ${a.w.slice(i)}` }; zeichne(); g.sprich('Aufgeschnitten! Schau dir die Fuge an.', 'fertig'); }
      else { m = { ok: false, text: `„${a.w.slice(0, i)}“ und „${a.w.slice(i)}“ – sind das zwei sinnvolle Bausteine?` }; zeichne(); }
      return;
    }
    const b = e.target.closest('[data-a]');
    if (!b) return;
    if (b.dataset.a === 'neu') { neu(); zeichne(); g.sprich('Neues Wort für die Schere.'); }
    if (b.dataset.a === 'tipp') g.sprich('Suche ein Wort, das du kennst, am Anfang oder am Ende.', 'tipp');
  });
  neu(); zeichne(); g.sprich('Schneide das Wort an der Fuge auf.');
}

/* =====================================================================
   Erzählperspektive als Kamera
   ===================================================================== */
const SICHT = [
  { q: 'Der kleine Rabe Theo', s: [['Theo blickte mit großen, neugierigen Augen um sich.', 0], ['Alles war neu, aufregend und ein wenig unheimlich.', 1], ['Seine ersten Flügelschläge waren unkoordiniert, aber er schaffte es, sich im Nest aufzurichten.', 0], ['Da hörte er plötzlich ein Rascheln in den Zweigen.', 0], ['Es waren seine Eltern, die zurückkamen!', 0]] },
  { q: 'Der kleine Rabe Theo', s: [['Doch Theo war neugierig.', 1], ['Als seine Eltern kurz fort waren, wagte er sich an den Rand des Nestes und sah zum ersten Mal den Wald unter sich.', 0], ['Er konnte die bunten Blumen, die hohen Bäume und die schimmernde Sonne sehen.', 0], ['Dabei spürte er, wie sehr er eines Tages fliegen wollte.', 1]] },
  { q: 'Theo lernt fliegen – und trotzt dem Sturm', s: [['„Papa! Mama!“, rief Theo, aber der Sturm verschluckte seine Stimme.', 0], ['Panik kroch in ihm hoch, als er merkte, dass er die Orientierung verloren hatte.', 1], ['Überall sah er nur graue Wolken und peitschenden Regen.', 0], ['Doch dann erinnerte sich Theo an die Worte seines Vaters: „Bleib ruhig, und vertrau auf deine Flügel.“', 1], ['Theo atmete tief durch.', 0]] },
  { q: 'Theo lernt fliegen – und trotzt dem Sturm', s: [['Als der Sturm nachließ und der Regen aufhörte, saß Theo im Nest und schaute auf die Wolken, die sich langsam verzogen.', 0], ['Trotz der Angst, die er gespürt hatte, war er stolz auf sich.', 1], ['Er hatte gelernt, dass Fliegen nicht nur Freiheit bedeutete, sondern auch Stärke und Mut.', 1]] },
  { q: 'Die Begegnung mit dem Adler', s: [['Doch der Adler hatte sie bereits bemerkt.', 0], ['Mit kräftigen Flügelschlägen drehte er eine Kurve und kam näher.', 0], ['Theo spürte, wie sein Herz schneller schlug.', 1], ['Er wusste, dass er gegen einen Adler nicht kämpfen konnte.', 1]] },
];
const ICH = [
  { er: 'Theo spürte, wie sein Herz schneller schlug.', ich: 'Ich spürte, wie mein Herz schneller schlug.', f: ['Ich spürte, wie sein Herz schneller schlug.', 'Theo spürte, wie mein Herz schneller schlug.'] },
  { er: 'Trotz der Angst, die er gespürt hatte, war er stolz auf sich.', ich: 'Trotz der Angst, die ich gespürt hatte, war ich stolz auf mich.', f: ['Trotz der Angst, die ich gespürt hatte, war ich stolz auf sich.', 'Trotz der Angst, die er gespürt hatte, war ich stolz auf mich.'] },
  { er: 'Theo blickte mit großen, neugierigen Augen um sich.', ich: 'Ich blickte mit großen, neugierigen Augen um mich.', f: ['Ich blickte mit großen, neugierigen Augen um sich.', 'Theo blickte mit meinen großen, neugierigen Augen um mich.'] },
  { er: 'Dabei spürte er, wie sehr er eines Tages fliegen wollte.', ich: 'Dabei spürte ich, wie sehr ich eines Tages fliegen wollte.', f: ['Dabei spürte ich, wie sehr er eines Tages fliegen wollte.', 'Dabei spürte er, wie sehr ich eines Tages fliegen wollte.'] },
  { er: 'Panik kroch in ihm hoch, als er merkte, dass er die Orientierung verloren hatte.', ich: 'Panik kroch in mir hoch, als ich merkte, dass ich die Orientierung verloren hatte.', f: ['Panik kroch in ihm hoch, als ich merkte, dass ich die Orientierung verloren hatte.', 'Panik kroch in mich hoch, als ich merkte, dass er die Orientierung verloren hatte.'] },
];
export function starteKamera(root) {
  stil('ka-stil', BASIS + `.ka-cam { font-size: 2.4rem; text-align: center; transition: transform .5s; }
.ka-cam.innen { transform: scale(1.15); }`);
  let modus = 'sicht', a, an, schritt, m, opt;
  const zs = zieher(SICHT), zi = zieher(ICH);
  const g = geruest(root, { etikett: 'Lesen mit Theo', titel: 'Die Erzähl-Kamera', knoepfe: kopfKn, reiter: [{ id: 'sicht', titel: 'Innen oder außen?', unter: 'Was die Kamera zeigt' }, { id: 'ich', titel: 'Ich-Kamera', unter: 'Er-Form → Ich-Form' }] });
  function neu() { m = null; schritt = 0; an = []; if (modus === 'sicht') a = zs(); else { a = zi(); opt = mischen([a.ich, ...a.f]); } }
  function links() {
    if (modus === 'sicht') return `<p class="wk-aufgabe">Eine Kamera filmt von <b>außen</b>: Sie zeigt, was man sehen und hören kann. Nur der Erzähler kann auch <b>in Theos Kopf</b> schauen: Gedanken und Gefühle. Tippe alle Sätze an, die eine Kamera <b>nicht</b> filmen könnte.</p>
      <div class="d2-saetze">${a.s.map(([t, innen], i) => `<button type="button" class="d2-satz${schritt >= 1 ? (innen ? ' ok' : '') + (an.includes(i) && !innen ? ' falsch' : '') : an.includes(i) ? ' an' : ''}" data-s="${i}">${schritt >= 1 ? (innen ? '🧠 ' : '🎥 ') : ''}${ESC(t)}</button>`).join('')}</div><p class="d2-quelle">„Der kleine Rabe Theo“, Kapitel „${ESC(a.q)}“</p>`;
    return `<p class="wk-aufgabe">Theo erzählt jetzt selbst. Die Kamera sitzt in seinem Kopf. Welcher Satz ist richtig umgeformt?</p><p class="wk-text">${ESC(a.er)}</p><div class="ka-cam innen" aria-hidden="true">🐦‍⬛🎥</div><div class="d2-saetze">${opt.map((o, i) => `<button type="button" class="d2-satz${schritt >= 1 && o === a.ich ? ' ok' : ''}" data-o="${i}">${ESC(o)}</button>`).join('')}</div>`;
  }
  function rechts() {
    let h = `<h2 class="bereich-titel">${modus === 'sicht' ? 'Außensicht 🎥 oder Innensicht 🧠' : 'Er-Erzähler → Ich-Erzähler'}</h2>`;
    if (modus === 'sicht') h += schritt === 0 ? `<p class="leise">Angetippt: ${an.length}</p><div class="gs-pruef"><button type="button" class="kn-gross kn-haupt" data-a="pruefen">✓ Fertig</button></div>` : '<ul class="sg-merke"><li><b>Außensicht:</b> was man sieht und hört.</li><li><b>Innensicht:</b> Gedanken, Gefühle, Wissen einer Figur (spürte, wusste, merkte, war stolz …).</li><li>Der Theo-Erzähler ist ein Er-Erzähler, der in Theo hineinschauen kann.</li></ul>';
    else h += '<ul class="sg-merke"><li>Theo → ich, er → ich</li><li>sein → mein, ihm → mir, sich → mich</li><li>Alle Wörter, die Theo meinen, müssen sich ändern – sonst wird es eine andere Figur.</li></ul>';
    return h + meld(m);
  }
  function zeichne() { g.reiter(modus); g.links.innerHTML = links(); g.rechts.innerHTML = rechts(); }
  reiterKlick(root, id => { modus = id; neu(); zeichne(); start_(); });
  root.addEventListener('click', e => {
    const s = e.target.closest('[data-s]');
    if (s && modus === 'sicht' && schritt === 0) { const i = Number(s.dataset.s); an = an.includes(i) ? an.filter(q => q !== i) : [...an, i]; m = null; zeichne(); return; }
    const o = e.target.closest('[data-o]');
    if (o && modus === 'ich' && schritt === 0) { const w = opt[Number(o.dataset.o)]; if (w === a.ich) { schritt = 1; m = { ok: true, text: 'Richtig – alle Wörter, die Theo meinen, sind umgeformt.' }; g.sprich('Jetzt erzählt Theo selbst.', 'fertig'); } else m = { ok: false, text: 'Lies genau: Meint jedes Wort jetzt „ich“? Oder ist eine Form vergessen oder falsch?' }; zeichne(); return; }
    const b = e.target.closest('[data-a]');
    if (!b) return;
    if (b.dataset.a === 'pruefen') {
      const soll = a.s.map((x, i) => (x[1] ? i : -1)).filter(i => i >= 0), falsch = an.filter(i => !soll.includes(i)), fehlt = soll.filter(i => !an.includes(i));
      if (!falsch.length && !fehlt.length) { schritt = 1; m = { ok: true, text: `Richtig: ${soll.length} Sätze zeigen, was in Theo vorgeht.` }; zeichne(); g.sprich('Diese Sätze kann nur der Erzähler zeigen, keine Kamera.', 'fertig'); }
      else { m = { ok: false, text: falsch.length ? `Ein angetippter Satz zeigt etwas, das man von außen sehen oder hören kann.` : `Es fehlt noch ${fehlt.length === 1 ? 'ein Satz' : fehlt.length + ' Sätze'} mit Gedanken oder Gefühlen.` }; zeichne(); }
    }
    if (b.dataset.a === 'neu') { neu(); zeichne(); start_(); }
    if (b.dataset.a === 'tipp') g.sprich(modus === 'sicht' ? 'Könnte ein Film das zeigen, ohne dass jemand es ausspricht?' : 'Unterstreiche im Kopf alle Wörter, die Theo meinen.', 'tipp');
  });
  function start_() { g.sprich(modus === 'sicht' ? 'Was kann die Kamera filmen – und was nicht?' : 'Setz die Kamera in Theos Kopf.'); }
  neu(); zeichne(); start_();
}

/* =====================================================================
   Kamerafahrt beim Beschreiben
   ===================================================================== */
const FAHRT = [
  { bild: '01.jpg', titel: 'Theos erster Tag', saetze: [
    ['Oben auf einem dicken Ast stehen Theos Eltern und schlagen mit den Flügeln.', [.5, .15, .9]],
    ['Darunter hängt ein rundes Nest aus Zweigen.', [.3, .66, .55]],
    ['Im Nest sitzt der kleine Theo und schaut nach oben.', [.28, .52, .35]],
    ['Neben ihm liegen Eier und eine zerbrochene Eierschale.', [.25, .64, .35]],
    ['Ganz unten sieht man grüne Blätter am Stamm der Eiche.', [.4, .9, .5]],
  ] },
  { bild: '13.jpg', titel: 'Theo und Leni', saetze: [
    ['Oben rechts flattert ein gelber Schmetterling.', [.8, .33, .3]],
    ['In der Mitte sitzen Theo und Leni nebeneinander auf einem moosigen Ast.', [.5, .48, .8]],
    ['Theo ist schwarz und hat einen gelben Schnabel.', [.27, .44, .4]],
    ['Leni hat braun gefleckte Federn und große, runde Augen.', [.65, .45, .35]],
    ['Vor den beiden liegen bunte, glänzende Steine.', [.45, .58, .35]],
    ['Ganz unten wachsen grüne Blätter.', [.5, .88, .6]],
  ] },
];
export function starteKamerafahrt(root) {
  stil('kf-stil', BASIS + `.kf-fenster { position: relative; width: min(100%, 22rem); aspect-ratio: 2 / 3; overflow: hidden; border-radius: 16px; margin: 0 auto; border: 4px solid var(--text); background: #222; }
.kf-fenster img { width: 100%; height: 100%; display: block; transform-origin: 0 0; transition: transform 1s cubic-bezier(.4,0,.2,1); }
.kf-rahmen { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.2fr); gap: 1rem; align-items: start; }
@media (max-width: 760px) { .kf-rahmen { grid-template-columns: 1fr; } }
.kf-text { font: 500 1.1rem/1.6 var(--schrift); }`);
  let a, reihe, karten, m, fertig, zoom;
  const z = zieher(FAHRT);
  const g = geruest(root, { etikett: 'Schreiben', titel: 'Kamerafahrt: ein Bild beschreiben', knoepfe: kopfKn });
  function neu() { a = z(); reihe = []; karten = mischen(a.saetze.map((s, i) => ({ s: s[0], i }))); m = null; fertig = false; zoom = null; }
  function trans() { if (!zoom) return 'none'; const [cx, cy, w] = zoom, s = Math.min(2.6, 1 / w); return `scale(${s}) translate(${(0.5 / s - cx) * 100}%, ${(0.5 / s - cy) * 100}%)`; }
  function links() {
    return `<p class="wk-aufgabe">Beschreibe das Bild „${ESC(a.titel)}“ <b>von oben nach unten</b>. Tippe die Sätze in der richtigen Reihenfolge an – die Kamera fährt mit.</p>
      <div class="kf-rahmen"><div class="kf-fenster"><img src="theo/${a.bild}" alt="Bild aus „Der kleine Rabe Theo“" style="transform:${trans()}"></div>
      <div><p class="kf-text">${reihe.map(i => ESC(a.saetze[i][0])).join(' ') || '<span class="leise">Deine Beschreibung erscheint hier.</span>'}</p></div></div>`;
  }
  function rechts() {
    let h = `<h2 class="bereich-titel">Sätze</h2>`;
    if (!fertig) h += `<div class="d2-saetze">${karten.filter(k => !reihe.includes(k.i)).map(k => `<button type="button" class="d2-satz" data-k="${k.i}">${ESC(k.s)}</button>`).join('')}</div>`;
    else h += '<ul class="sg-merke"><li>Eine gute Beschreibung hat eine feste Reihenfolge: von oben nach unten, von links nach rechts oder von außen nach innen.</li><li>Wörter wie <b>oben, darunter, daneben, in der Mitte, ganz unten</b> helfen dem Leser.</li><li>Beschreibungen stehen im Präsens.</li></ul>';
    if (reihe.length) h += '<div class="wk-wahl"><button type="button" class="kn-gross kn-leise" data-a="zurueck">↶ letzten Satz zurück</button></div>';
    return h + meld(m);
  }
  function zeichne() { g.links.innerHTML = links(); g.rechts.innerHTML = rechts(); }
  root.addEventListener('click', e => {
    const k = e.target.closest('[data-k]');
    if (k && !fertig) {
      const i = Number(k.dataset.k);
      if (i === reihe.length) { reihe.push(i); zoom = a.saetze[i][1]; m = null; if (reihe.length === a.saetze.length) { fertig = true; zoom = null; m = { ok: true, text: 'Die Kamerafahrt ist fertig – von oben nach unten.' }; g.sprich('Jetzt kann sich jeder das Bild vorstellen.', 'fertig'); } else g.sprich('Die Kamera fährt weiter …'); }
      else { m = { ok: false, text: 'Dieser Satz kommt später. Was liegt weiter oben?' }; }
      const img = root.querySelector('.kf-fenster img'); zeichne(); return void img;
    }
    const b = e.target.closest('[data-a]');
    if (!b) return;
    if (b.dataset.a === 'zurueck') { reihe.pop(); fertig = false; zoom = reihe.length ? a.saetze[reihe.at(-1)][1] : null; m = null; zeichne(); }
    if (b.dataset.a === 'neu') { neu(); zeichne(); g.sprich('Neues Bild.'); }
    if (b.dataset.a === 'tipp') g.sprich('Fang ganz oben im Bild an.', 'tipp');
  });
  neu(); zeichne(); g.sprich('Lass die Kamera von oben nach unten fahren.');
}

/* =====================================================================
   Saftpresse: Zusammenfassen
   ===================================================================== */
const PRESSE = [
  { q: 'Theo findet eine Freundin', s: [
    ['Eines Tages, als Theo über den Wald flog, bemerkte er ein leises Piepsen aus einem dichten Strauch.', 1],
    ['Neugierig drehte er eine Runde und landete vorsichtig auf einem niedrigen Ast.', 0],
    ['„Ich bin Leni, eine kleine Drossel“, piepste sie.', 1],
    ['„Ich habe mein Nest verloren, der Wind hat es heruntergeweht.“', 1],
    ['In der Nähe lagen ein paar Zweige auf dem Boden.', 0],
    ['Vorsichtig nahm Theo Leni auf seinen Rücken.', 1],
    ['Es war gar nicht so einfach, mit der kleinen Drossel im Schlepptau zu fliegen, aber Theo war stark geworden.', 0],
    ['Doch anstatt zu ihrem alten Platz zurückzukehren, entschied sich Leni, in der Nähe von Theo zu bleiben.', 1],
    ['Sie spielten in den Baumwipfeln, suchten nach funkelnden Steinen und entdeckten gemeinsam die Geheimnisse des Waldes.', 0],
  ], gut: 'Theo findet die kleine Drossel Leni, die ihr Nest verloren hat. Er trägt sie zu seiner Familie, und Leni bleibt als Freundin in seiner Nähe.', schlecht: ['Theo fliegt über den Wald, dreht eine Runde, landet auf einem niedrigen Ast und sieht ein paar Zweige.', 'Theo verliert sein Nest im Wind, und Leni bringt ihn zu ihrer Familie.'] },
  { q: 'Theo und der geheimnisvolle Funkelstein', s: [
    ['Schon seit Tagen hatte er bemerkt, wie etwas unten im Wald im Sonnenlicht funkelte.', 1],
    ['Seine Eltern waren auf Nahrungssuche, und seine Geschwister schliefen noch.', 0],
    ['Die Grashalme wirkten wie riesige Säulen, und die Blumen dufteten süß.', 0],
    ['Ein wunderschöner, glitzernder Stein lag dort, halb im Wasser, halb auf dem Sand.', 1],
    ['„Das ist MEIN Funkelstein“, sagte das Eichhörnchen und verschränkte die kleinen Arme.', 1],
    ['„Mein Versteck mit Nüssen wurde von einer frechen Elster geplündert“, erklärte das Eichhörnchen.', 1],
    ['Theo war begeistert.', 0],
    ['Theo nahm den Stein stolz in seinen Schnabel und brachte ihn später zurück ins Nest.', 1],
  ], gut: 'Theo findet am Bach einen glitzernden Stein, den auch ein Eichhörnchen haben will. Er hilft dem Eichhörnchen, seine Nüsse von einer Elster zurückzuholen, und darf den Stein behalten.', schlecht: ['Theo sieht riesige Grashalme und süß duftende Blumen und ist begeistert.', 'Ein Eichhörnchen stiehlt Theo den Funkelstein, und eine Elster hilft ihm.'] },
];
export function startePresse(root) {
  stil('spr-stil', BASIS + `.spr-glas { display: flex; justify-content: center; gap: 1rem; align-items: flex-end; margin: .5rem 0; }
.spr-presse { font-size: 3rem; transition: transform .6s; }
.spr-presse.drueckt { transform: scaleY(.7) translateY(.6rem); }`);
  let a, an, schritt, m, opt;
  const z = zieher(PRESSE);
  const g = geruest(root, { etikett: 'Lesen mit Theo', titel: 'Die Saftpresse: zusammenfassen', knoepfe: kopfKn });
  function neu() { a = z(); an = []; schritt = 0; m = null; opt = mischen([a.gut, ...a.schlecht]); }
  function links() {
    if (schritt < 2) return `<p class="wk-aufgabe">Was ist der <b>Saft</b> – das Wichtige, ohne das man die Geschichte nicht versteht? Was ist <b>Fruchtfleisch</b> – schöne Ausschmückung? Tippe die Saft-Sätze an.</p>
      <div class="d2-saetze">${a.s.map(([t, saft], i) => `<button type="button" class="d2-satz${schritt >= 1 ? (saft ? ' ok' : ' weg') : an.includes(i) ? ' an' : ''}" data-s="${i}">${schritt >= 1 ? (saft ? '🧃 ' : '🍊 ') : ''}${ESC(t)}</button>`).join('')}</div><p class="d2-quelle">„Der kleine Rabe Theo“, Kapitel „${ESC(a.q)}“ (Auszug)</p>`;
    return `<p class="wk-aufgabe">Gepresst! Übrig ist nur der Saft:</p><p class="wk-text">${a.s.filter(x => x[1]).map(x => ESC(x[0])).join(' ')}</p>`;
  }
  function rechts() {
    let h = `<h2 class="bereich-titel">🧃 Saft oder 🍊 Fruchtfleisch?</h2>${schritte(['Saft wählen', 'Pressen', 'Zusammenfassung'], schritt)}`;
    if (schritt === 0) h += `<p class="leise">Angetippt: ${an.length}</p><div class="gs-pruef"><button type="button" class="kn-gross kn-haupt" data-a="pruefen">✓ Fertig</button></div>`;
    if (schritt === 1) h += '<div class="spr-glas"><span class="spr-presse" aria-hidden="true">🗜️</span></div><div class="gs-pruef"><button type="button" class="kn-gross kn-haupt" data-a="pressen">Pressen!</button></div>';
    if (schritt >= 2) h += `<p>Welche Zusammenfassung trifft den Saft?</p><div class="d2-saetze">${opt.map((o, i) => `<button type="button" class="d2-satz${schritt >= 3 && o === a.gut ? ' ok' : ''}" data-o="${i}">${ESC(o)}</button>`).join('')}</div>`;
    if (schritt >= 3) h += '<ul class="sg-merke"><li>Eine Zusammenfassung erzählt das Wichtigste in eigenen Worten – im Präsens.</li><li>Ausschmückungen, wörtliche Rede und Gefühle im Detail lässt man weg.</li></ul>';
    return h + meld(m);
  }
  function zeichne() { g.links.innerHTML = links(); g.rechts.innerHTML = rechts(); }
  root.addEventListener('click', async e => {
    const s = e.target.closest('[data-s]');
    if (s && schritt === 0) { const i = Number(s.dataset.s); an = an.includes(i) ? an.filter(q => q !== i) : [...an, i]; m = null; zeichne(); return; }
    const o = e.target.closest('[data-o]');
    if (o && schritt === 2) { const w = opt[Number(o.dataset.o)]; if (w === a.gut) { schritt = 3; m = { ok: true, text: 'Richtig – kurz, vollständig und in eigenen Worten.' }; g.sprich('Das ist reiner Saft.', 'fertig'); } else m = { ok: false, text: a.schlecht[0] === w ? 'Das ist fast nur Fruchtfleisch – das Wichtige fehlt.' : 'Lies noch einmal: Stimmt das mit der Geschichte überein?' }; zeichne(); return; }
    const b = e.target.closest('[data-a]');
    if (!b) return;
    if (b.dataset.a === 'pruefen') {
      const soll = a.s.map((x, i) => (x[1] ? i : -1)).filter(i => i >= 0), falsch = an.filter(i => !soll.includes(i)), fehlt = soll.filter(i => !an.includes(i));
      if (falsch.length + fehlt.length <= 1) { schritt = 1; m = { ok: true, text: falsch.length + fehlt.length ? 'Fast genau so wie im Lösungsvorschlag. Schau dir die Markierung an – darüber kann man auch reden.' : 'Genau so!' }; zeichne(); }
      else { m = { ok: false, text: `${falsch.length ? `${falsch.length}-mal hast du Fruchtfleisch als Saft gewählt. ` : ''}${fehlt.length ? `${fehlt.length} wichtige Sätze fehlen noch.` : ''} Frage: Versteht man die Geschichte noch, wenn der Satz fehlt?` }; zeichne(); }
    }
    if (b.dataset.a === 'pressen') { root.querySelector('.spr-presse')?.classList.add('drueckt'); await warte(650); schritt = 2; m = null; zeichne(); }
    if (b.dataset.a === 'neu') { neu(); zeichne(); g.sprich('Neue Frucht für die Presse.'); }
    if (b.dataset.a === 'tipp') g.sprich('Streich den Satz im Kopf weg. Fehlt dann etwas Wichtiges für die Handlung? Dann ist er Saft.', 'tipp');
  });
  neu(); zeichne(); g.sprich('Trenne Saft und Fruchtfleisch.');
}

/* =====================================================================
   Überarbeitungs-Werkstatt
   ===================================================================== */
const WERKZEUG = { schere: ['✂', 'Schere', 'Überflüssiges streichen'], kleber: ['🧴', 'Kleber', 'Sätze verbinden'], lupe: ['🔍', 'Lupe', 'genaueres Wort'], pumpe: ['🎈', 'Pumpe', 'ausschmücken'], tausch: ['🔄', 'Tauschkiste', 'Satzanfang wechseln'] };
const TEXTE = [[
  { t: 'Theo flog in den Wald, weil er in den Wald fliegen wollte.', wz: 'schere', gut: 'Theo flog in den Wald.', schlecht: 'Theo flog in den Wald, weil er fliegen wollte, in den Wald.' },
  { t: 'Dann sah er etwas funkeln.', wz: 'tausch', gut: 'Zwischen den Bäumen sah er etwas funkeln.', schlecht: 'Dann, dann sah er etwas funkeln.' },
  { t: 'Dann ging er zu dem Bach.', wz: 'lupe', gut: 'Neugierig hüpfte er zu dem Bach.', schlecht: 'Dann machte er zu dem Bach.' },
  { t: 'Der Stein war schön. Der Stein lag im Wasser.', wz: 'kleber', gut: 'Der schöne Stein lag im Wasser.', schlecht: 'Der Stein war schön, der Stein lag im Wasser.' },
  { t: 'Ein Eichhörnchen kam.', wz: 'pumpe', gut: 'Ein großes Eichhörnchen mit buschigem Schwanz kam angerannt.', schlecht: 'Ein Tier kam.' },
  { t: 'Es sagte: „Das ist mein Stein!“', wz: 'lupe', gut: 'Es rief empört: „Das ist mein Stein!“', schlecht: 'Es machte: „Das ist mein Stein!“' },
], [
  { t: 'Leni hatte ihr Nest verloren.', wz: 'pumpe', gut: 'Die kleine Drossel Leni hatte ihr Nest verloren.', schlecht: 'Leni hatte ihr Nest verloren, verloren.' },
  { t: 'Theo half ihr. Theo trug sie zur Eiche.', wz: 'kleber', gut: 'Theo half ihr und trug sie zur Eiche.', schlecht: 'Theo half ihr, Theo trug sie, zur Eiche.' },
  { t: 'Dann kam der Adler.', wz: 'tausch', gut: 'Plötzlich kam der Adler.', schlecht: 'Dann kam dann der Adler.' },
  { t: 'Der Adler machte ein Geräusch.', wz: 'lupe', gut: 'Der Adler kreischte laut.', schlecht: 'Der Adler tat ein Geräusch.' },
  { t: 'Sie flogen schnell und flink und rasch unter die Bäume.', wz: 'schere', gut: 'Sie flogen schnell unter die Bäume.', schlecht: 'Sie flogen schnell und flink und rasch und eilig unter die Bäume.' },
]];
export function starteUeberarbeiten(root) {
  stil('uew-stil', BASIS + `.uew-text { font: 500 1.2rem/1.9 var(--schrift); background: var(--flaeche); border: 2px solid var(--rand); border-radius: 14px; padding: .8rem 1rem; }
.uew-stelle { background: #fff1c2; border-bottom: 3px solid #e8a317; border-radius: 4px; cursor: pointer; padding: 0 .15rem; }
.uew-stelle.an { background: var(--info-sanft); border-color: var(--akzent); }
.uew-stelle.fertig { background: var(--gut-sanft); border-color: var(--gut); cursor: default; }
.uew-kasten { display: grid; grid-template-columns: repeat(auto-fill, minmax(7rem, 1fr)); gap: .4rem; }
.uew-kasten .kn-gross { flex-direction: column; gap: 0; justify-content: center; padding: .4rem; font-size: .95rem; }
.uew-kasten .kn-gross b { font-size: 1.5rem; }`);
  let text, akt, wzOk, fertig, m, opt, textNr = 0;
  const g = geruest(root, { etikett: 'Schreiben', titel: 'Die Überarbeitungs-Werkstatt', knoepfe: kopfKn });
  function neu() { text = TEXTE[textNr % TEXTE.length]; textNr++; akt = null; wzOk = false; fertig = {}; m = null; }
  function links() {
    return `<p class="wk-aufgabe">Dieser Text über Theo klingt noch holprig. Tippe eine <span class="uew-stelle">markierte Stelle</span> an und wähle das passende Werkzeug.</p>
      <p class="uew-text">${text.map((s, i) => fertig[i] ? `<span class="uew-stelle fertig">${ESC(s.gut)}</span>` : `<span class="uew-stelle${akt === i ? ' an' : ''}" data-st="${i}" role="button" tabindex="0">${ESC(s.t)}</span>`).join(' ')}</p>
      ${Object.keys(fertig).length === text.length ? `<details open><summary class="leise">Vorher</summary><p class="leise">${text.map(s => ESC(s.t)).join(' ')}</p></details>` : ''}`;
  }
  function rechts() {
    let h = `<h2 class="bereich-titel">Werkzeuge</h2><p class="leise">Überarbeitet: ${Object.keys(fertig).length} von ${text.length}</p>`;
    if (akt === null) h += '<p>Wähle eine markierte Stelle im Text.</p>';
    else if (!wzOk) h += `<p>„${ESC(text[akt].t)}“ – welches Werkzeug brauchst du?</p><div class="uew-kasten">${Object.entries(WERKZEUG).map(([k, [ico, n, t]]) => `<button type="button" class="kn-gross" data-wz="${k}"><b>${ico}</b>${n}<small class="leise">${t}</small></button>`).join('')}</div>`;
    else h += `<p>Welche Verbesserung passt?</p><div class="d2-saetze">${opt.map((o, i) => `<button type="button" class="d2-satz" data-o="${i}">${ESC(o)}</button>`).join('')}</div>`;
    return h + meld(m);
  }
  function zeichne() { g.links.innerHTML = links(); g.rechts.innerHTML = rechts(); }
  const ERKL = { schere: 'Hier wird etwas doppelt gesagt – weg damit.', kleber: 'Zwei kurze Sätze mit gleichem Anfang – zusammenkleben.', lupe: 'Ein schwaches Wort (machen, gehen, sagen) – ein genaueres suchen.', pumpe: 'Hier fehlen Einzelheiten – aufpumpen.', tausch: 'Immer „Dann …“ – den Satzanfang austauschen.' };
  root.addEventListener('click', e => {
    const st = e.target.closest('[data-st]');
    if (st) { akt = Number(st.dataset.st); wzOk = false; m = null; zeichne(); return; }
    const w = e.target.closest('[data-wz]');
    if (w && akt !== null) { const k = w.dataset.wz; if (k === text[akt].wz) { wzOk = true; opt = mischen([text[akt].gut, text[akt].schlecht]); m = { ok: true, text: ERKL[k] }; } else m = { ok: false, text: `${WERKZEUG[k][1]}: ${WERKZEUG[k][2]} – ist das hier das Problem?` }; zeichne(); return; }
    const o = e.target.closest('[data-o]');
    if (o && wzOk) {
      if (opt[Number(o.dataset.o)] === text[akt].gut) { fertig[akt] = true; akt = null; wzOk = false; m = null; if (Object.keys(fertig).length === text.length) { m = { ok: true, text: 'Der ganze Text ist überarbeitet. Lies ihn laut – hörst du den Unterschied?' }; g.sprich('Aus holprig wird lebendig.', 'fertig'); } }
      else m = { ok: false, text: 'Das macht den Text nicht besser.' };
      zeichne(); return;
    }
    const b = e.target.closest('[data-a]');
    if (!b) return;
    if (b.dataset.a === 'neu') { neu(); zeichne(); g.sprich('Ein neuer Text zum Überarbeiten.'); }
    if (b.dataset.a === 'tipp') g.sprich('Lies die Stelle laut. Was stört dich: Wiederholung, schwaches Wort, zu kurz, zu viel?', 'tipp');
  });
  root.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[data-st]')) { e.preventDefault(); e.target.click(); } });
  neu(); zeichne(); g.sprich('Werkzeuge raus – wir verbessern den Text.');
}
