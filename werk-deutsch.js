/* Deutsch – Block E der Werkstatt (Version 24): Grammatik mit einem festen Bild.
   – starteVerbMagnet       Das Verb als Magnet: Es zieht genau so viele Ergänzungen an, wie es braucht (Valenz).
   – starteAnhaenger        Attribute als Anhänger: Sie hängen am Nomen und fahren bei der Umstellprobe mit.
   – starteScheinwerfer     Aktiv und Passiv: Der Scheinwerfer zeigt auf den Täter oder auf die Handlung.
   – starteWeichen          Verknüpfungs-Weichen: Konjunktion wählen – und wohin wandert das Verb?
   – starteVerwandlung      Verwandlungsmaschine: Wann wird ein Verb oder Adjektiv zum Nomen? (mit Fehlalarmen)
   – starteHoerensagen      Hörensagen-Brille: direkte Rede → indirekte Rede mit Konjunktiv I.
   Farben wie in den übrigen Deutsch-Bausteinen (Verb rot, Nomen blau, Subjekt blau, Akkusativ grün, Dativ grüner Ring).
   Alle Beispielsätze sind selbst formuliert. */

import { geruest, mischen, wahl, flip, ESC, warte } from './geruest.js';
import { stil, schritte, leeren, zieher, kopfKn, meld } from './werk.js';

const F = { verb: '#d7263d', nomen: '#1f5fd1', subj: '#1f5fd1', akk: '#2a9d5c', dat: '#2a9d5c', adv: '#8e44c9', adj: '#2a9d5c', art: '#e8a317', konj: '#6b7280', prae: '#9a6233', pron: '#13a3a8' };
const DE_CSS = `
.de-satz { display: flex; flex-wrap: wrap; gap: .45rem; align-items: center; font: 700 1.3rem/1.4 var(--schrift); margin: .6rem 0; }
.de-w { border: 3px solid var(--rand); background: var(--flaeche); color: var(--text); border-radius: 10px; padding: .25rem .6rem; font: inherit; cursor: pointer; box-shadow: 0 3px 0 var(--rand); }
.de-w:hover { transform: translateY(-2px); }
.de-w.an { border-color: var(--akzent); background: var(--info-sanft); }
.de-w.ok { border-color: var(--gut); background: var(--gut-sanft); cursor: default; }
.de-w.falsch { border-color: var(--schlecht); background: var(--schlecht-sanft); animation: wackeln .4s; }
.de-w.still { cursor: default; box-shadow: none; }
.de-w.still:hover { transform: none; }
.de-luecke { min-width: 2.2rem; height: 2.4rem; border: 3px dashed var(--rand); border-radius: 10px; background: none; cursor: pointer; color: var(--leise); font: 800 1rem var(--schrift); }
.de-luecke:hover { border-color: var(--akzent); color: var(--akzent); }
.de-frage { font: 800 1.15rem var(--schrift); margin: .4rem 0; }
.de-opt { display: flex; flex-direction: column; gap: .45rem; }
.de-opt .wk-karte { width: 100%; }
`;
const reiterKlick = (root, f) => root.addEventListener('click', e => { const r = e.target.closest('[data-reiter]'); if (r) f(r.dataset.reiter); });

/* =====================================================================
   Das Verb als Magnet (Valenz)
   ===================================================================== */
const MAGNET = [
  { v: 'schläft', n: 1, teile: [['Das Baby', 's']], frei: ['im Kinderwagen', 'ruhig'] },
  { v: 'lacht', n: 1, teile: [['Opa', 's']], frei: ['laut', 'über den Witz'] },
  { v: 'liest', n: 2, teile: [['Mia', 's'], ['einen Comic', 'a']], frei: ['im Bett', 'heimlich'] },
  { v: 'besucht', n: 2, teile: [['Ben', 's'], ['seine Tante', 'a']], frei: ['am Sonntag', 'gern'] },
  { v: 'hilft', n: 2, teile: [['Lea', 's'], ['ihrem Bruder', 'd']], frei: ['bei den Hausaufgaben', 'oft'] },
  { v: 'gehört', n: 2, teile: [['Der Ball', 's'], ['meiner Schwester', 'd']], frei: ['seit gestern'] },
  { v: 'dankt', n: 2, teile: [['Die Klasse', 's'], ['der Lehrerin', 'd']], frei: ['herzlich', 'am letzten Schultag'] },
  { v: 'gibt', n: 3, teile: [['Jonas', 's'], ['dem Hund', 'd'], ['einen Knochen', 'a']], frei: ['im Garten', 'jeden Abend'] },
  { v: 'schenkt', n: 3, teile: [['Oma', 's'], ['mir', 'd'], ['ein Buch', 'a']], frei: ['zum Geburtstag'] },
  { v: 'zeigt', n: 3, teile: [['Emma', 's'], ['ihrer Freundin', 'd'], ['den Weg', 'a']], frei: ['geduldig', 'zum Bahnhof'] },
];
const ROLLE = { s: { f: 'Wer oder was?', n: 'Subjekt', farbe: F.subj }, a: { f: 'Wen oder was?', n: 'Akkusativobjekt', farbe: F.akk }, d: { f: 'Wem?', n: 'Dativobjekt', farbe: F.dat } };
export function starteVerbMagnet(root) {
  stil('vmg-stil', DE_CSS + `
.vmg-feld { position: relative; }
.vmg-arm { font: 800 1rem var(--schrift); }
.vmg-slot { cursor: pointer; }
.vmg-slot:hover rect { stroke: var(--akzent); }`);
  let a, schritt, gew, belegt, m, karten;
  const z = zieher(MAGNET);
  const g = geruest(root, { etikett: 'Satzbau', titel: 'Das Verb als Magnet', knoepfe: kopfKn });
  function neu() { a = z(); schritt = 0; gew = null; belegt = {}; m = null; karten = mischen([...a.teile.map(([t, r]) => ({ t, r })), ...a.frei.map(t => ({ t, r: 'frei' }))]); }
  function magnet() {
    const n = a.n, cx = 310, cy = 130;
    const winkel = { 1: [-90], 2: [180, 0], 3: [180, 0, 90] }[n];
    const rollen = a.teile.map(t => t[1]);
    let s = '';
    if (schritt >= 1) winkel.forEach((w, i) => {
      const r = w === 90 || w === -90 ? 115 : 205, x = cx + r * Math.cos(w * Math.PI / 180), y = cy + r * Math.sin(w * Math.PI / 180), ro = ROLLE[rollen[i]], b = belegt[i];
      const st = w === 180 ? [cx - 55, cy] : w === 0 ? [cx + 55, cy] : w === 90 ? [cx, cy + 44] : [cx, cy - 55];
      s += `<line x1="${st[0]}" y1="${st[1]}" x2="${x}" y2="${y}" stroke="${F.verb}" stroke-width="6" stroke-linecap="round"/>`;
      s += `<g class="vmg-slot" data-slot="${i}"><rect x="${x - 95}" y="${y - 24}" width="190" height="48" rx="12" fill="${b ? (rollen[i] === 'd' ? '#fff' : ro.farbe) : 'var(--flaeche)'}" stroke="${ro.farbe}" stroke-width="${rollen[i] === 'd' ? 6 : 3}" ${b ? '' : 'stroke-dasharray="8 5"'}/><text x="${x}" y="${y + 6}" text-anchor="middle" font-size="16" font-weight="800" fill="${b ? (rollen[i] === 'd' ? F.dat : '#fff') : 'var(--leise)'}">${ESC(b ?? ro.f)}</text></g>`;
    });
    s += `<path d="M${cx - 55} ${cy - 10} a55 55 0 0 1 110 0 v40 h-30 v-40 a25 25 0 0 0 -50 0 v40 h-30Z" fill="${F.verb}"/><rect x="${cx - 55}" y="${cy + 26}" width="30" height="16" fill="#bbb"/><rect x="${cx + 25}" y="${cy + 26}" width="30" height="16" fill="#bbb"/>`;
    s += `<text x="${cx}" y="${cy - 32}" text-anchor="middle" font-size="${a.v.length > 6 ? 14 : 16}" font-weight="900" fill="#fff">${ESC(a.v)}</text>`;
    return `<svg class="wk-svg" viewBox="0 ${schritt >= 1 && a.n === 1 ? -10 : 40} 620 ${schritt >= 1 && a.n === 3 ? 250 : 160}" role="img" aria-label="Verb-Magnet">${s}</svg>`;
  }
  function links() {
    return `<p class="wk-aufgabe">Das Verb <b style="color:${F.verb}">${ESC(a.v)}</b> ist ein Magnet. Welche Satzglieder zieht es an?</p>${magnet()}
      ${schritt >= 1 ? `<div class="de-satz">${karten.map((k, i) => `<button type="button" class="de-w${gew === i ? ' an' : ''}${Object.values(belegt).includes(k.t) ? ' ok still' : ''}" data-k="${i}" ${Object.values(belegt).includes(k.t) ? 'disabled' : ''}>${ESC(k.t)}</button>`).join('')}</div>` : ''}`;
  }
  function rechts() {
    let h = `<h2 class="bereich-titel">Wie viele Ergänzungen?</h2>${schritte(['Zählen', 'Anhängen', 'Satz'], schritt)}`;
    if (schritt === 0) h += `<p>Wie viele Satzglieder braucht <b>${ESC(a.v)}</b> mindestens, damit ein vollständiger Satz entsteht?</p><p class="leise">Probiere im Kopf: „… ${ESC(a.v)} …“ – was fehlt noch?</p><div class="wk-wahl">${[1, 2, 3].map(n => `<button type="button" class="kn-gross" data-n="${n}">${n}</button>`).join('')}</div>`;
    if (schritt === 1) h += '<p>Tippe eine Wortkarte an und dann den passenden Magnet-Arm.</p><ul class="sg-merke"><li><b style="color:#1f5fd1">Wer oder was?</b> Subjekt</li><li><b style="color:#2a9d5c">Wen oder was?</b> Akkusativobjekt</li><li><b style="color:#2a9d5c">Wem?</b> Dativobjekt (Ring)</li></ul><p class="leise">Manche Karten zieht der Magnet nicht an – sie sind freie Angaben, die man weglassen kann.</p>';
    if (schritt >= 2) {
      const satz = [a.teile[0][0], a.v, ...a.teile.slice(1).map(t => t[0])].join(' ') + '.';
      const frei = a.frei[0];
      h += `<p class="fl-formel">${ESC(satz)}</p><p>Der Satz ist vollständig. Man <b>kann</b> noch etwas ergänzen, man <b>muss</b> aber nicht:</p><p class="leise">${ESC(satz.slice(0, -1))} <span style="color:${F.adv};font-weight:800">${ESC(frei)}</span>.</p>`;
    }
    return h + meld(m);
  }
  function zeichne() { g.links.innerHTML = links(); g.rechts.innerHTML = rechts(); }
  root.addEventListener('click', e => {
    const nb = e.target.closest('[data-n]');
    if (nb && schritt === 0) { const n = Number(nb.dataset.n); if (n === a.n) { schritt = 1; m = null; g.sprich(`Richtig: ${a.v} braucht ${n === 1 ? 'nur ein Subjekt' : `${n} Ergänzungen`}. Der Magnet bekommt ${n} ${n === 1 ? 'Arm' : 'Arme'}.`); } else m = { ok: false, text: n < a.n ? 'Dann fehlt noch etwas – der Satz klingt unvollständig.' : 'So viele braucht das Verb nicht. Was kann man weglassen?' }; zeichne(); return; }
    const k = e.target.closest('[data-k]');
    if (k && schritt === 1) { gew = Number(k.dataset.k); m = null; zeichne(); return; }
    const sl = e.target.closest('[data-slot]');
    if (sl && schritt === 1 && gew !== null) {
      const i = Number(sl.dataset.slot), karte = karten[gew], soll = a.teile[i][1];
      if (karte.r === soll) { belegt[i] = karte.t; gew = null; m = null; if (Object.keys(belegt).length === a.n) { schritt = 2; g.sprich('Der Magnet hat alle Ergänzungen angezogen.', 'fertig'); } }
      else { m = { ok: false, text: karte.r === 'frei' ? `„${karte.t}“ zieht der Magnet nicht an: Das ist eine freie Angabe – man kann sie weglassen.` : `„${karte.t}“ antwortet nicht auf „${ROLLE[soll].f}“.` }; gew = null; }
      zeichne(); return;
    }
    const b = e.target.closest('[data-a]');
    if (!b) return;
    if (b.dataset.a === 'neu') { neu(); zeichne(); g.sprich('Neues Verb – wie stark ist dieser Magnet?'); }
    if (b.dataset.a === 'tipp') g.sprich(schritt === 0 ? 'Bilde einen ganz kurzen Satz mit dem Verb. Was kannst du nicht weglassen?' : 'Frag mit dem Verb: Wer …? Wen …? Wem …?', 'tipp');
  });
  neu(); zeichne(); g.sprich('Das Verb bestimmt, welche Satzglieder es braucht.');
}

/* =====================================================================
   Attribute als Anhänger
   ===================================================================== */
const ANH = [
  { w: ['Der', 'kleine', 'Hund', 'mit dem roten Halsband', 'bellt', 'laut.'], kern: 2, attr: [0, 1, 3], um: 'Laut bellt der kleine Hund mit dem roten Halsband.' },
  { w: ['Meine', 'ältere', 'Schwester', 'spielt', 'jeden Tag', 'Gitarre.'], kern: 2, attr: [0, 1], um: 'Jeden Tag spielt meine ältere Schwester Gitarre.' },
  { w: ['Das', 'Fahrrad', 'meines Bruders', 'steht', 'im Keller.'], kern: 1, attr: [0, 2], um: 'Im Keller steht das Fahrrad meines Bruders.' },
  { w: ['Ein', 'riesiger', 'Kran', 'mit einem langen Arm', 'hebt', 'Steine.'], kern: 2, attr: [0, 1, 3], um: 'Steine hebt ein riesiger Kran mit einem langen Arm.' },
  { w: ['Die', 'Kinder', 'der Klasse 5b', 'singen', 'heute', 'ein Lied.'], kern: 1, attr: [0, 2], um: 'Heute singen die Kinder der Klasse 5b ein Lied.' },
  { w: ['Die', 'alte', 'Dame', 'mit dem Hut', 'füttert', 'die Enten.'], kern: 2, attr: [0, 1, 3], um: 'Die Enten füttert die alte Dame mit dem Hut.' },
  { w: ['Unser', 'neuer', 'Nachbar', 'grüßt', 'immer', 'freundlich.'], kern: 2, attr: [0, 1], um: 'Immer grüßt unser neuer Nachbar freundlich.' },
];
const WAGEN = ['#e8a317', '#2a9d5c', '#9a6233', '#7a3cc2'];
export function starteAnhaenger(root) {
  stil('anh-stil', DE_CSS + `.anh-zug { display: flex; flex-wrap: wrap; align-items: flex-end; gap: 0; margin: .8rem 0; min-height: 5rem; }
.anh-wg { padding: .5rem .8rem; border-radius: 10px 10px 4px 4px; color: #fff; font: 800 1.1rem var(--schrift); position: relative; margin-right: 14px; }
.anh-wg::after { content: ''; position: absolute; right: -14px; top: 50%; width: 14px; height: 4px; background: var(--text); }
.anh-wg:last-child::after { display: none; }
.anh-lok { background: #1f5fd1; font-size: 1.25rem; padding: .7rem 1rem; }
.anh-wg .rad { position: absolute; bottom: -10px; width: 14px; height: 14px; border-radius: 50%; background: var(--text); }`);
  let a, schritt, an, m, umgestellt;
  const z = zieher(ANH);
  const g = geruest(root, { etikett: 'Satzbau', titel: 'Attribute als Anhänger', knoepfe: kopfKn });
  function neu() { a = z(); schritt = 0; an = []; m = null; umgestellt = false; }
  function zug() {
    const teile = [...a.attr.filter(i => i < a.kern && an.includes(i)), a.kern, ...a.attr.filter(i => i > a.kern && an.includes(i))];
    return `<div class="anh-zug">${teile.map((i, k) => `<span class="anh-wg${i === a.kern ? ' anh-lok' : ''}" data-id="z${i}" style="${i === a.kern ? '' : `background:${WAGEN[k % 4]}`}">${ESC(a.w[i].replace(/\.$/, ''))}<span class="rad" style="left:8px"></span><span class="rad" style="right:8px"></span></span>`).join('')}</div>`;
  }
  function links() {
    const satz = umgestellt ? `<p class="fl-formel">${ESC(a.um)}</p>` : `<div class="de-satz">${a.w.map((t, i) => `<button type="button" class="de-w${i === a.kern && schritt >= 1 ? ' ok' : ''}${an.includes(i) ? ' an' : ''}" data-w="${i}" ${schritt >= 2 ? 'disabled' : ''} style="${i === a.kern && schritt >= 1 ? `border-color:${F.nomen};color:${F.nomen}` : ''}">${ESC(t)}</button>`).join('')}</div>`;
    return `<p class="wk-aufgabe">Im Satz steckt eine lange Nomengruppe. Das Nomen ist die Lok – woran hängen die Anhänger?</p>${satz}${schritt >= 1 ? zug() : ''}
      ${schritt >= 2 && !umgestellt ? '<div class="wk-wahl" style="justify-content:center"><button type="button" class="kn-gross kn-haupt" data-a="um">⇄ Umstellprobe: Satz umbauen</button></div>' : ''}`;
  }
  function rechts() {
    let h = `<h2 class="bereich-titel">Lok und Anhänger</h2>${schritte(['Lok finden', 'Anhänger', 'Umstellen'], schritt)}`;
    if (schritt === 0) h += '<p>Tippe das Nomen an, um das es geht – die <b style="color:#1f5fd1">Lok</b>. Tipp: Es steht im ersten Teil des Satzes.</p>';
    if (schritt === 1) h += `<p>Tippe alle Wörter und Wortgruppen an, die dieses Nomen genauer beschreiben oder begleiten. Sie hängen als Anhänger an der Lok.</p><div class="gs-pruef"><button type="button" class="kn-gross kn-haupt" data-a="pruefen">✓ Zug fertig</button></div>`;
    if (schritt >= 2) h += '<ul class="sg-merke"><li>Attribute gehören zu einem Nomen und beschreiben es genauer.</li><li>Sie stehen <b>vor</b> dem Nomen (Begleiter, Adjektiv) oder <b>dahinter</b> (z. B. „mit dem Hut“, „meines Bruders“).</li><li>Bei der Umstellprobe fährt der ganze Zug mit – er ist <b>ein</b> Satzglied.</li></ul>';
    return h + meld(m);
  }
  function zeichne() { g.links.innerHTML = links(); g.rechts.innerHTML = rechts(); }
  root.addEventListener('click', async e => {
    const w = e.target.closest('[data-w]');
    if (w && schritt < 2) {
      const i = Number(w.dataset.w);
      if (schritt === 0) { if (i === a.kern) { schritt = 1; m = null; g.sprich(`„${a.w[i]}“ ist die Lok.`); } else m = { ok: false, text: `„${a.w[i]}“ ist nicht das Nomen, um das sich die Gruppe dreht.` }; zeichne(); return; }
      if (i === a.kern) return;
      an = an.includes(i) ? an.filter(q => q !== i) : [...an, i]; m = null; await flip(root, zeichne, 350); return;
    }
    const b = e.target.closest('[data-a]');
    if (!b) return;
    if (b.dataset.a === 'pruefen') {
      const falsch = an.filter(i => !a.attr.includes(i)), fehlt = a.attr.filter(i => !an.includes(i));
      if (!falsch.length && !fehlt.length) { schritt = 2; m = { ok: true, text: `Richtig: ${a.attr.length} Anhänger hängen an „${a.w[a.kern]}“.` }; g.sprich('Der Zug ist fertig.'); }
      else m = { ok: false, text: falsch.length ? `„${a.w[falsch[0]].replace(/\.$/, '')}“ gehört nicht zur Lok – das ist ein eigenes Satzglied.` : `Es fehlt noch ein Anhänger.` };
      zeichne();
    }
    if (b.dataset.a === 'um') { umgestellt = true; schritt = 3; zeichne(); g.sprich('Siehst du? Die ganze Gruppe ist zusammen umgezogen – ein Satzglied.', 'fertig'); }
    if (b.dataset.a === 'neu') { neu(); zeichne(); g.sprich('Neuer Satz – finde die Lok.'); }
    if (b.dataset.a === 'tipp') g.sprich('Frage: Welcher …? Was für ein …? Wessen …? Die Antwort hängt am Nomen.', 'tipp');
  });
  neu(); zeichne(); g.sprich('Finde die Lok und hänge die Anhänger an.');
}

/* =====================================================================
   Aktiv und Passiv: der Scheinwerfer
   ===================================================================== */
const PASSIV = [
  { t: 'Der Hausmeister', h: 'repariert', o: 'die Heizung', p: 'Die Heizung wird vom Hausmeister repariert.', f: [['Die Heizung wurde vom Hausmeister repariert.', 'zeit'], ['Die Heizung wird vom Hausmeister reparieren.', 'part'], ['Der Hausmeister wird von der Heizung repariert.', 'tausch']] },
  { t: 'Die Köchin', h: 'schneidet', o: 'das Gemüse', p: 'Das Gemüse wird von der Köchin geschnitten.', f: [['Das Gemüse wird von der Köchin geschneidet.', 'part'], ['Das Gemüse ist die Köchin geschnitten.', 'werden'], ['Die Köchin wird vom Gemüse geschnitten.', 'tausch']] },
  { t: 'Der Postbote', h: 'bringt', o: 'das Paket', p: 'Das Paket wird vom Postboten gebracht.', f: [['Das Paket wird vom Postboten gebringt.', 'part'], ['Das Paket werden vom Postboten gebracht.', 'werden'], ['Das Paket wurde vom Postboten gebracht.', 'zeit']] },
  { t: 'Die Kinder', h: 'schmücken', o: 'den Baum', p: 'Der Baum wird von den Kindern geschmückt.', f: [['Den Baum wird von den Kindern geschmückt.', 'nom'], ['Der Baum werden von den Kindern geschmückt.', 'werden'], ['Der Baum wird von den Kindern schmücken.', 'part']] },
  { t: 'Der Schiedsrichter', h: 'pfeift', o: 'das Spiel', p: 'Das Spiel wird vom Schiedsrichter gepfiffen.', f: [['Das Spiel wird vom Schiedsrichter gepfeift.', 'part'], ['Das Spiel ist vom Schiedsrichter pfeifen.', 'werden'], ['Der Schiedsrichter wird vom Spiel gepfiffen.', 'tausch']] },
  { t: 'Die Gärtnerin', h: 'gießt', o: 'die Blumen', p: 'Die Blumen werden von der Gärtnerin gegossen.', f: [['Die Blumen wird von der Gärtnerin gegossen.', 'werden'], ['Die Blumen werden von der Gärtnerin gegießt.', 'part'], ['Die Blumen wurden von der Gärtnerin gegossen.', 'zeit']] },
];
const GRUND = { zeit: 'Das ist Vergangenheit (Präteritum). Der Aktivsatz steht im Präsens.', tausch: 'Jetzt würde ja die Sache etwas tun – Täter und Sache sind vertauscht.', part: 'Schau dir das Partizip II genau an.', werden: 'Passiv braucht eine Form von „werden“, die zum neuen Subjekt passt (Einzahl oder Mehrzahl).', nom: 'Das neue Subjekt steht im Nominativ: der Baum.' };
export function starteScheinwerfer(root) {
  stil('sw-stil', DE_CSS + `.sw-buehne { position: relative; background: #1d2333; border-radius: 16px; padding: 1.4rem 1rem 1rem; min-height: 9rem; overflow: hidden; }
.sw-licht { position: absolute; top: -40px; width: 13rem; height: 13rem; border-radius: 50%; background: radial-gradient(circle, rgba(255,236,150,.55), rgba(255,236,150,0) 65%); transition: left .9s cubic-bezier(.4,0,.2,1); pointer-events: none; }
.sw-satz { position: relative; display: flex; flex-wrap: wrap; gap: .5rem; font: 800 1.35rem var(--schrift); }
.sw-teil { padding: .35rem .7rem; border-radius: 10px; background: #2b3348; color: #e8ecf6; cursor: pointer; border: 3px solid transparent; }
.sw-teil.taeter { border-color: #ffd34d; }
.sw-teil.hell { background: #fff3c4; color: #2b2200; }`);
  let a, schritt, m, wahlen;
  const z = zieher(PASSIV);
  const g = geruest(root, { etikett: 'Verben', titel: 'Aktiv und Passiv', knoepfe: kopfKn });
  function neu() { a = z(); schritt = 0; m = null; wahlen = mischen([a.p, ...a.f.map(x => x[0])]); }
  const kurz = s => s.replace(/^(Der|Die|Das) /, '');
  function buehne() {
    const aktiv = schritt < 2;
    const teile = aktiv ? [[a.t, 't'], [a.h, 'h'], [a.o + '.', 'o']] : [[a.p.split(' ').slice(0, 2).join(' '), 'o'], [a.p.split(' ').slice(2).join(' '), 'h']];
    const licht = aktiv ? (schritt === 1 ? 'left:-2rem' : 'left:-30rem') : 'left:35%';
    return `<div class="sw-buehne"><div class="sw-licht" style="${licht}"></div><div class="sw-satz">${teile.map(([t, r]) => `<span class="sw-teil${aktiv && schritt >= 1 && r === 't' ? ' taeter hell' : ''}${!aktiv && r === 'o' ? ' hell' : ''}" data-r="${r}" data-id="${r}">${ESC(t)}</span>`).join('')}</div></div>`;
  }
  function links() {
    return `<p class="wk-aufgabe">${schritt < 2 ? 'Aktiv: Der Scheinwerfer zeigt auf den, der etwas tut.' : 'Passiv: Der Scheinwerfer zeigt auf das, womit etwas geschieht.'}</p>${buehne()}
      ${schritt === 1 ? '<div class="wk-wahl" style="justify-content:center;margin-top:.6rem"><button type="button" class="kn-gross kn-haupt" data-a="dreh">🔦 Scheinwerfer auf die Handlung richten</button></div>' : ''}`;
  }
  function rechts() {
    let h = `<h2 class="bereich-titel">Wer tut etwas – was geschieht?</h2>${schritte(['Täter', 'Umdrehen', 'Passivsatz'], schritt)}`;
    if (schritt === 0) h += '<p>Tippe auf der Bühne an, <b>wer</b> etwas tut (den Täter).</p>';
    if (schritt === 1) h += '<p>Jetzt drehen wir den Scheinwerfer: Wichtig wird, <b>was mit</b> etwas geschieht.</p>';
    if (schritt === 2) h += `<p>Welcher Passivsatz ist richtig?</p><div class="de-opt">${wahlen.map((w, i) => `<button type="button" class="wk-karte" data-o="${i}">${ESC(w)}</button>`).join('')}</div>`;
    if (schritt >= 3) h += `<ul class="sg-merke"><li>Passiv = Form von <b>werden</b> + <b>Partizip II</b> (wird repariert).</li><li>Der Täter kann wegfallen: „${ESC(a.p.replace(/ vo[nm] .*? (\S+\.)$/, ' $1'))}“</li><li>Passiv nutzt man, wenn die Handlung wichtiger ist als der Täter.</li></ul>`;
    return h + meld(m);
  }
  function zeichne() { g.links.innerHTML = links(); g.rechts.innerHTML = rechts(); }
  root.addEventListener('click', async e => {
    const r = e.target.closest('[data-r]');
    if (r && schritt === 0) { if (r.dataset.r === 't') { schritt = 1; m = null; zeichne(); g.sprich(`${a.t} tut etwas – ${a.t} ist der Täter.`); } else { m = { ok: false, text: r.dataset.r === 'h' ? 'Das ist die Handlung (das Verb). Wer tut es?' : 'Damit geschieht etwas – aber wer tut es?' }; zeichne(); } return; }
    const o = e.target.closest('[data-o]');
    if (o && schritt === 2) {
      const w = wahlen[Number(o.dataset.o)];
      if (w === a.p) { schritt = 3; m = { ok: true, text: `Richtig: ${a.p}` }; g.sprich('Aus dem Objekt wird das Subjekt – der Täter rückt nach hinten (oder fällt weg).', 'fertig'); }
      else m = { ok: false, text: GRUND[a.f.find(x => x[0] === w)[1]] };
      zeichne(); return;
    }
    const b = e.target.closest('[data-a]');
    if (!b) return;
    if (b.dataset.a === 'dreh') { schritt = 2; await flip(root, zeichne, 700); g.sprich('Jetzt steht die Sache im Licht.'); }
    if (b.dataset.a === 'neu') { neu(); zeichne(); g.sprich('Neuer Satz – wer steht im Scheinwerfer?'); }
    if (b.dataset.a === 'tipp') g.sprich('Passiv im Präsens: wird/werden + Partizip II.', 'tipp');
  });
  neu(); zeichne(); g.sprich('Wer tut hier etwas?');
}

/* =====================================================================
   Verknüpfungs-Weichen
   ===================================================================== */
const WEICHEN = [
  { A: 'Tim bleibt zu Hause', B: ['er', 'ist', 'krank'], ok: ['weil', 'denn'] },
  { A: 'Wir gehen raus', B: ['es', 'regnet', 'stark'], ok: ['obwohl', 'aber'] },
  { A: 'Es ist sehr kalt', B: ['ich', 'trage', 'eine Mütze'], ok: ['deshalb', 'und'] },
  { A: 'Lea ist müde', B: ['sie', 'hat', 'lange', 'gelesen'], ok: ['weil', 'denn'] },
  { A: 'Ben übt jeden Tag', B: ['er', 'will', 'gewinnen'], ok: ['weil', 'denn'] },
  { A: 'Mia hat Hunger', B: ['sie', 'isst', 'einen Apfel'], ok: ['deshalb', 'und'] },
  { A: 'Der Bus kommt zu spät', B: ['es', 'gibt', 'einen Stau'], ok: ['weil', 'denn'] },
  { A: 'Paul lacht', B: ['er', 'ist', 'traurig'], ok: ['obwohl', 'aber'] },
  { A: 'Wir spielen draußen', B: ['die Sonne', 'scheint'], ok: ['weil', 'denn'] },
  { A: 'Wir haben verloren', B: ['wir', 'haben', 'gut', 'gespielt'], ok: ['obwohl', 'aber'] },
];
const ART = { und: 'bei', aber: 'bei', denn: 'bei', weil: 'unter', obwohl: 'unter', deshalb: 'adv' };
const SINN = { weil: 'Grund', denn: 'Grund', obwohl: 'Gegensatz', aber: 'Gegensatz', deshalb: 'Folge', und: 'Aufzählung/Folge' };
export function starteWeichen(root) {
  stil('wei-stil', DE_CSS + `.wei-gleis { display: grid; grid-template-columns: 1fr auto; gap: .6rem; align-items: center; }
.wei-k { display: grid; grid-template-columns: repeat(3, 1fr); gap: .4rem; }
.wei-k .kn-gross { justify-content: center; }`);
  let a, schritt, konj, m, falschK, verbPos;
  const z = zieher(WEICHEN);
  const g = geruest(root, { etikett: 'Satzbau', titel: 'Verknüpfungs-Weichen', knoepfe: kopfKn });
  function neu() { a = z(); schritt = 0; konj = null; m = null; falschK = []; verbPos = null; }
  const v = () => a.B[1];
  function zielPos() { const art = ART[konj]; return art === 'bei' ? 1 : art === 'unter' ? a.B.length - 1 : 0; }
  function teilB() {
    // B ohne Verb, Verb an verbPos eingefügt
    const ohne = [a.B[0], ...a.B.slice(2)];
    if (verbPos === null) return ohne.map((t, i) => ({ t, id: 'b' + (i ? i + 1 : 0) }));
    const r = ohne.map((t, i) => ({ t, id: 'b' + (i ? i + 1 : 0) }));
    r.splice(verbPos, 0, { t: v(), id: 'b1', verb: true });
    return r;
  }
  function satz() {
    const komma = konj && konj !== 'und' ? ',' : '';
    const b = teilB();
    const tok = schritt >= 3 ? b : null;
    if (schritt < 2) return `<p class="fl-formel">${ESC(a.A)}. &nbsp;${ESC(a.B.join(' ').replace(/^./, c => c.toUpperCase()))}.</p>`;
    let h = `<div class="de-satz"><span>${ESC(a.A)}${komma}</span><span class="de-w still" style="border-color:${F.konj};color:${F.konj}">${konj}</span>`;
    if (schritt === 2) {
      const ohne = [a.B[0], ...a.B.slice(2)];
      // Lücken: vor jedem Wort und am Ende
      const n = ohne.length;
      for (let i = 0; i <= n; i++) { h += `<button type="button" class="de-luecke" data-luecke="${i}" aria-label="Verb hier einsetzen">▾</button>`; if (i < n) h += `<span class="de-w still" data-id="b${i ? i + 1 : 0}">${ESC(ohne[i])}</span>`; }
      h += '.</div>';
      h += `<p style="text-align:center"><span class="de-w still" data-id="b1" style="border-color:${F.verb};color:${F.verb}">${ESC(v())}</span></p>`;
      return h;
    }
    h += tok.map(t => `<span class="de-w still" data-id="${t.id}" ${t.verb ? `style="border-color:${F.verb};color:${F.verb}"` : ''}>${ESC(t.t)}</span>`).join('') + '<span>.</span></div>';
    return h;
  }
  function links() { return `<p class="wk-aufgabe">Verbinde die beiden Sätze. Stell die Weiche auf das passende Bindewort.</p>${satz()}`; }
  function rechts() {
    let h = `<h2 class="bereich-titel">Welche Weiche passt?</h2>${schritte(['Weiche', 'Verb einsetzen', 'Fertig'], Math.max(0, schritt - 1))}`;
    if (schritt < 2) h += `<div class="wei-k">${Object.keys(ART).map(k => `<button type="button" class="kn-gross${falschK.includes(k) ? ' falsch' : ''}" data-k="${k}" style="${falschK.includes(k) ? 'opacity:.55' : ''}">${k}</button>`).join('')}</div><p class="leise">Überlege: Ist der zweite Satz ein Grund, ein Gegensatz oder eine Folge?</p>`;
    if (schritt === 2) h += `<p>Wohin wandert das Verb <b style="color:${F.verb}">${ESC(v())}</b> nach „${konj}“? Tippe die Lücke an.</p>`;
    if (schritt >= 3) h += `<ul class="sg-merke"><li><b>und, aber, denn</b>: Das Verb bleibt an Stelle 2.</li><li><b>weil, obwohl</b> (Nebensatz): Das Verb wandert ans Ende.</li><li><b>deshalb</b>: Das Verb steht direkt dahinter.</li><li>Vor aber, denn, weil, obwohl, deshalb steht ein Komma.</li></ul>`;
    return h + meld(m);
  }
  function zeichne() { g.links.innerHTML = links(); g.rechts.innerHTML = rechts(); }
  root.addEventListener('click', async e => {
    const k = e.target.closest('[data-k]');
    if (k && schritt < 2) {
      const w = k.dataset.k;
      if (a.ok.includes(w)) { konj = w; schritt = 2; m = { ok: true, text: `„${w}“ passt: Der zweite Satz nennt ${SINN[w] === 'Grund' ? 'einen Grund' : SINN[w] === 'Gegensatz' ? 'einen Gegensatz' : 'eine Folge'}.` }; zeichne(); g.sprich('Weiche gestellt – jetzt muss das Verb an die richtige Stelle.'); }
      else { if (!falschK.includes(w)) falschK.push(w); m = { ok: false, text: `„${w}“ drückt ${SINN[w] === 'Aufzählung/Folge' ? 'eine Aufzählung oder Folge' : SINN[w] === 'Grund' ? 'einen Grund' : SINN[w] === 'Gegensatz' ? 'einen Gegensatz' : 'eine Folge'} aus – passt das hier?` }; zeichne(); }
      return;
    }
    const l = e.target.closest('[data-luecke]');
    if (l && schritt === 2) {
      const i = Number(l.dataset.luecke);
      if (i === zielPos()) { verbPos = i; schritt = 3; m = { ok: true, text: `Richtig: ${a.A}${konj !== 'und' ? ',' : ''} ${konj} ${teilB().map(t => t.t).join(' ')}.` }; await flip(root, zeichne, 650); g.sprich(ART[konj] === 'unter' ? 'Nach „' + konj + '“ wandert das Verb ans Ende.' : ART[konj] === 'adv' ? 'Nach „deshalb“ kommt sofort das Verb.' : 'Das Verb bleibt an Stelle 2.', 'fertig'); }
      else { m = { ok: false, text: ART[konj] === 'unter' ? `Nach „${konj}“ beginnt ein Nebensatz.` : ART[konj] === 'adv' ? '„deshalb“ zählt selbst als erstes Satzglied.' : `Nach „${konj}“ ändert sich die Wortstellung nicht.` }; zeichne(); }
      return;
    }
    const b = e.target.closest('[data-a]');
    if (!b) return;
    if (b.dataset.a === 'neu') { neu(); zeichne(); g.sprich('Zwei neue Sätze.'); }
    if (b.dataset.a === 'tipp') g.sprich(schritt < 2 ? 'Frag dich: Warum? → Grund. Trotzdem? → Gegensatz. Was passiert dann? → Folge.' : 'Lies den Satz laut mit dem Verb an verschiedenen Stellen.', 'tipp');
  });
  neu(); zeichne(); g.sprich('Stell die Weiche.');
}

/* =====================================================================
   Verwandlungsmaschine: Nominalisierung
   ===================================================================== */
const VERW = [
  { s: ['Beim', 'schwimmen', 'bekomme', 'ich', 'Hunger.'], z: 1, gross: true, sig: 0, art: 'Präposition + Artikel (bei dem)' },
  { s: ['Das', 'lesen', 'macht', 'mir', 'Spaß.'], z: 1, gross: true, sig: 0, art: 'Artikel' },
  { s: ['Ich', 'will', 'heute', 'schwimmen.'], z: 3, gross: false, warum: 'Hier ist „schwimmen“ ein Verb: Ich will schwimmen. Kein Begleiter.' },
  { s: ['Wir', 'wünschen', 'dir', 'alles', 'gute.'], z: 4, gross: true, sig: 3, art: 'Mengenwort (alles)' },
  { s: ['Er', 'hat', 'etwas', 'neues', 'gelernt.'], z: 3, gross: true, sig: 2, art: 'Mengenwort (etwas)' },
  { s: ['Das', 'Kind', 'will', 'laufen.'], z: 3, gross: false, warum: 'Fehlalarm! „Das“ gehört zu „Kind“, nicht zu „laufen“.' },
  { s: ['Zum', 'lernen', 'brauche', 'ich', 'Ruhe.'], z: 1, gross: true, sig: 0, art: 'Präposition + Artikel (zu dem)' },
  { s: ['Das', 'rote', 'Auto', 'ist', 'schnell.'], z: 1, gross: false, warum: 'Fehlalarm! „Das“ begleitet „Auto“. „rote“ beschreibt das Nomen Auto und bleibt klein.' },
  { s: ['Nach', 'dem', 'essen', 'gehen', 'wir', 'raus.'], z: 2, gross: true, sig: 1, art: 'Artikel' },
  { s: ['Mein', 'lachen', 'war', 'sehr', 'laut.'], z: 1, gross: true, sig: 0, art: 'Possessivbegleiter (mein)' },
  { s: ['Wir', 'gehen', 'morgen', 'wandern.'], z: 3, gross: false, warum: 'Hier ist „wandern“ ein Verb. Kein Begleiter davor.' },
  { s: ['Nichts', 'spannendes', 'ist', 'passiert.'], z: 1, gross: true, sig: 0, art: 'Mengenwort (nichts)' },
  { s: ['Das', 'Essen', 'ist', 'heiß', 'und', 'lecker.'], z: 3, gross: false, warum: 'Fehlalarm! „heiß“ beschreibt, wie das Essen ist – es hat keinen eigenen Begleiter.' },
];
export function starteVerwandlung(root) {
  stil('vw-stil', DE_CSS + `.vw-masch { display: flex; align-items: center; justify-content: center; gap: .8rem; margin: .8rem 0; }
.vw-box { background: #5a46f0; color: #fff; border-radius: 16px; padding: .8rem 1.2rem; font: 800 1rem var(--schrift); text-align: center; min-width: 9rem; box-shadow: inset 0 -6px 0 rgba(0,0,0,.2); }
.vw-wort { font: 800 1.6rem var(--titel); padding: .3rem .8rem; border-radius: 10px; background: var(--flaeche); border: 3px solid var(--rand); transition: transform .6s, background .3s; }
.vw-wort.nomen { border-color: #1f5fd1; color: #1f5fd1; background: #e7efff; }
.vw-wort.rein { transform: translateX(6rem) scale(.6); opacity: .2; }`);
  let a, schritt, m;
  const z = zieher(VERW);
  const g = geruest(root, { etikett: 'Rechtschreibung', titel: 'Die Verwandlungsmaschine', knoepfe: kopfKn });
  function neu() { a = z(); schritt = 0; m = null; }
  const gr = w => w[0].toUpperCase() + w.slice(1);
  function satzHtml(klickbar) {
    return `<div class="de-satz">${a.s.map((w, i) => {
      const t = i === a.z ? (schritt >= 3 && a.gross ? gr(w) : w) : w;
      const stilW = i === a.z ? 'border-color:#5a46f0;color:#5a46f0' : schritt >= 3 && a.gross && i === a.sig ? `border-color:${F.art};color:#8a5a00;background:#fff3d6` : '';
      return `<button type="button" class="de-w${klickbar ? '' : ' still'}" data-w="${i}" style="${stilW}" ${klickbar ? '' : 'disabled'}>${ESC(t)}</button>`;
    }).join('')}</div>`;
  }
  function links() {
    const w = a.s[a.z].replace(/\.$/, '');
    return `<p class="wk-aufgabe">Groß oder klein? Schick das <b style="color:#5a46f0">markierte Wort</b> durch die Maschine.</p>${satzHtml(schritt === 1)}
      <div class="vw-masch"><span class="vw-wort${schritt >= 3 && a.gross ? ' nomen' : ''}">${ESC(schritt >= 3 && a.gross ? gr(w) : w)}</span><span style="font-size:2rem">→</span><div class="vw-box">⚙ Verwandlungs-<br>maschine<br><small>braucht einen Begleiter</small></div></div>`;
  }
  function rechts() {
    let h = `<h2 class="bereich-titel">Wird das Wort zum Nomen?</h2>${schritte(['Entscheiden', 'Signal finden', 'Fertig'], Math.min(schritt, 2))}`;
    if (schritt === 0) h += `<div class="wk-wahl"><button type="button" class="kn-gross" data-e="gross">Groß – es ist zum Nomen geworden</button><button type="button" class="kn-gross" data-e="klein">Klein – es bleibt, was es ist</button></div>`;
    if (schritt === 1) h += '<p>Welches Wort ist das <b>Signal</b>? Tippe den Begleiter an, der das Wort zum Nomen macht.</p><ul class="sg-merke"><li>Artikel: das, dem …</li><li>Präposition + Artikel: beim, zum, im …</li><li>Begleiter: mein, dein …</li><li>Mengenwörter: etwas, nichts, viel, alles …</li></ul>';
    if (schritt >= 3) h += a.gross ? `<p>Signal: <b>${ESC(a.s[a.sig])}</b> – ${ESC(a.art)}.</p>` : `<p>${ESC(a.warum)}</p>`;
    return h + meld(m);
  }
  function zeichne() { g.links.innerHTML = links(); g.rechts.innerHTML = rechts(); }
  async function verwandeln() { schritt = 2; const w = root.querySelector('.vw-wort'); if (w) { w.classList.add('rein'); await warte(600); } schritt = 3; zeichne(); }
  root.addEventListener('click', async e => {
    const en = e.target.closest('[data-e]');
    if (en && schritt === 0) {
      const gross = en.dataset.e === 'gross';
      if (gross === a.gross) { m = null; if (gross) { schritt = 1; zeichne(); g.sprich('Und woran erkennst du das?'); } else { m = { ok: true, text: 'Richtig: klein.' }; await verwandeln(); g.sprich('Die Maschine springt nicht an – kein Begleiter für dieses Wort.', 'fertig'); } }
      else { m = { ok: false, text: gross ? 'Prüfe: Hat das Wort einen eigenen Begleiter? Gehört der Artikel vielleicht zu einem anderen Nomen?' : 'Schau genau: Steht da ein Begleiter, der zu diesem Wort gehört?' }; zeichne(); }
      return;
    }
    const w = e.target.closest('[data-w]');
    if (w && schritt === 1) {
      const i = Number(w.dataset.w);
      if (i === a.sig) { m = { ok: true, text: `Richtig: „${a.s[i]}“ ist das Signal (${a.art}).` }; await verwandeln(); g.sprich('Die Maschine hat das Wort in ein Nomen verwandelt – jetzt groß!', 'fertig'); }
      else { m = { ok: false, text: i === a.z ? 'Das ist das Wort selbst. Gesucht ist sein Begleiter.' : `„${a.s[i]}“ macht das Wort nicht zum Nomen.` }; zeichne(); }
      return;
    }
    const b = e.target.closest('[data-a]');
    if (!b) return;
    if (b.dataset.a === 'neu') { neu(); zeichne(); g.sprich('Nächstes Wort für die Maschine.'); }
    if (b.dataset.a === 'tipp') g.sprich('Artikelprobe: Kannst du „das“ davor setzen, und gehört es wirklich zu diesem Wort?', 'tipp');
  });
  neu(); zeichne(); g.sprich('Groß oder klein? Die Maschine braucht ein Signal.');
}

/* =====================================================================
   Hörensagen-Brille: indirekte Rede
   ===================================================================== */
const REDE = [
  { wer: 'Lea', ge: 'w', d: ['Ich', 'habe', 'keine Zeit.'], pron: 'sie', verb: 'habe', opt: ['habe', 'hat', 'hätte'] },
  { wer: 'Tim', ge: 'm', d: ['Ich', 'bin', 'krank.'], pron: 'er', verb: 'sei', opt: ['sei', 'ist', 'wäre'] },
  { wer: 'Mia', ge: 'w', d: ['Ich', 'kann', 'gut schwimmen.'], pron: 'sie', verb: 'könne', opt: ['könne', 'kann', 'konnte'] },
  { wer: 'Ben', ge: 'm', d: ['Ich', 'komme', 'morgen.'], pron: 'er', verb: 'komme', opt: ['komme', 'kommt', 'kam'] },
  { wer: 'Paul', ge: 'm', d: ['Ich', 'weiß', 'die Antwort.'], pron: 'er', verb: 'wisse', opt: ['wisse', 'weiß', 'wusste'] },
  { wer: 'Emma', ge: 'w', d: ['Ich', 'mag', 'Pizza.'], pron: 'sie', verb: 'möge', opt: ['möge', 'mag', 'mochte'] },
  { wer: 'Jonas', ge: 'm', d: ['Ich', 'muss', 'noch lernen.'], pron: 'er', verb: 'müsse', opt: ['müsse', 'muss', 'musste'] },
  { wer: 'Die Kinder', ge: 'p', d: ['Wir', 'haben', 'Hunger.'], pron: 'sie', verb: 'hätten', opt: ['hätten', 'haben', 'hatten'], ersatz: '„sie haben“ klingt im Konjunktiv I genauso wie im Indikativ. Deshalb nimmt man die Ersatzform aus dem Konjunktiv II: hätten.' },
  { wer: 'Die Spieler', ge: 'p', d: ['Wir', 'sind', 'bereit.'], pron: 'sie', verb: 'seien', opt: ['seien', 'sind', 'wären'] },
];
export function starteHoerensagen(root) {
  stil('hs-stil', DE_CSS + `.hs-brille { font-size: 2.4rem; text-align: center; transition: transform .5s; }
.hs-brille.auf { transform: translateY(-.3rem) rotate(-6deg); }
.hs-rede { font: 700 1.3rem/1.6 var(--schrift); background: var(--flaeche); border: 2px solid var(--rand); border-radius: 14px; padding: .7rem 1rem; }
.hs-rede.indirekt { background: #f1ecff; border-color: #7a3cc2; }`);
  let a, schritt, m, optM;
  const z = zieher(REDE);
  const g = geruest(root, { etikett: 'Verben', titel: 'Die Hörensagen-Brille', knoepfe: kopfKn });
  function neu() { a = z(); schritt = 0; m = null; optM = mischen(a.opt); }
  const sagt = () => (a.ge === 'p' ? 'sagen' : 'sagt');
  function links() {
    const direkt = `<p class="hs-rede">${ESC(a.wer)} ${sagt()}: „${a.d.map(ESC).join(' ')}“</p>`;
    const pron = schritt >= 1 ? a.pron : '…';
    const verb = schritt >= 2 ? a.verb : '…';
    const ind = `<p class="hs-rede indirekt">${ESC(a.wer)} ${sagt()}, <b style="color:${F.pron}">${pron}</b> <b style="color:${F.verb}">${verb}</b> ${ESC(a.d[2])}</p>`;
    return `<p class="wk-aufgabe">Du warst nicht dabei – du gibst nur weiter, was ${a.ge === 'p' ? 'sie gesagt haben' : `${a.ge === 'm' ? 'er' : 'sie'} gesagt hat`}. Setz die Hörensagen-Brille auf!</p>
      <div class="hs-brille${schritt >= 1 ? ' auf' : ''}" aria-hidden="true">🤓</div>${direkt}<p style="text-align:center;font-size:1.6rem;margin:.2rem 0">⇣</p>${ind}`;
  }
  function rechts() {
    let h = `<h2 class="bereich-titel">Direkte → indirekte Rede</h2>${schritte(['Pronomen', 'Verbform', 'Fertig'], schritt)}`;
    if (schritt === 0) h += `<p>Aus „${ESC(a.d[0])}“ wird …</p><div class="wk-wahl">${['ich', 'er', 'sie', 'wir'].map(p => `<button type="button" class="kn-gross" data-p="${p}">${p}</button>`).join('')}</div>`;
    if (schritt === 1) h += `<p>Welche Verbform zeigt: <i>Das hat jemand gesagt</i> (Konjunktiv I)?</p><div class="wk-wahl">${optM.map(o => `<button type="button" class="kn-gross" data-v="${o}">${o}</button>`).join('')}</div>`;
    if (schritt >= 2) h += `<ul class="sg-merke"><li>Die Anführungszeichen fallen weg, dafür kommt ein Komma.</li><li>Das Pronomen ändert sich: Wer erzählt jetzt?</li><li>Das Verb steht im <b>Konjunktiv I</b>: ${a.verb}.</li>${a.ersatz ? `<li>${ESC(a.ersatz)}</li>` : ''}</ul>`;
    return h + meld(m);
  }
  function zeichne() { g.links.innerHTML = links(); g.rechts.innerHTML = rechts(); }
  root.addEventListener('click', e => {
    const p = e.target.closest('[data-p]');
    if (p && schritt === 0) { if (p.dataset.p === a.pron) { schritt = 1; m = null; g.sprich(`Richtig: Du sprichst jetzt über ${a.wer} – also „${a.pron}“.`); } else m = { ok: false, text: p.dataset.p === 'ich' || p.dataset.p === 'wir' ? `Nicht du hast es gesagt, sondern ${a.wer}.` : `Passt „${p.dataset.p}“ zu ${a.wer}?` }; zeichne(); return; }
    const v = e.target.closest('[data-v]');
    if (v && schritt === 1) {
      const w = v.dataset.v;
      if (w === a.verb) { schritt = 2; m = { ok: true, text: `Richtig: ${a.wer} ${sagt()}, ${a.pron} ${a.verb} ${a.d[2]}` }; g.sprich('Mit dem Konjunktiv zeigst du: Ich gebe nur weiter, was gesagt wurde.', 'fertig'); }
      else m = { ok: false, text: w === a.d[1] ? 'Das ist die normale Form (Indikativ) – so klingt es, als wärst du selbst sicher.' : /hätte|wäre/.test(w) && !a.ersatz ? 'Das ist Konjunktiv II. Der Konjunktiv I ist hier eindeutig – nimm ihn.' : a.ersatz && w === 'haben' ? a.ersatz : 'Das ist Vergangenheit. Die Aussage war im Präsens.' };
      zeichne(); return;
    }
    const b = e.target.closest('[data-a]');
    if (!b) return;
    if (b.dataset.a === 'neu') { neu(); zeichne(); g.sprich('Neue Aussage.'); }
    if (b.dataset.a === 'tipp') g.sprich('Konjunktiv I: Stamm des Verbs + e (er habe, er komme). Ausnahme: sein → er sei.', 'tipp');
  });
  neu(); zeichne(); g.sprich('Gib weiter, was gesagt wurde.');
}
