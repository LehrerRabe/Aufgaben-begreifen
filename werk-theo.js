/* Deutsch – Block G der Werkstatt (Version 24): Lesekompetenz mit „Der kleine Rabe Theo“ (© Marcel Rabe).
   – starteEchoFlug       Lautlese-Tandem: Trainer liest vor, Sportler liest als Echo nach; Aufnahme (falls möglich), Feedbackbogen.
   – starteFluegel        Flügelschläge: Sätze in Sinnschritte gliedern und in Bögen lesen.
   – starteKopfkino       Kopfkino-Bühne: Szene aus dem Text aufbauen und jedes Teil mit einer Textstelle belegen.
   – startePronomenFaden  Pronomen-Faden: Wer ist „er“, „sie“, „dort“? Fäden zum gemeinten Wort spannen.
   – starteDomino         Dominokette: Ereignisse in die richtige Ursache-Folge-Reihe bringen – dann fallen sie.
   – starteWeggabelung    Weggabelung: vorhersagen, weiterlesen, überprüfen (Vorhersagen werden im Browser gespeichert).
   – starteNebel          Nebelwörter: unbekannte Wörter mit einer Strategie klären.
   – starteMobile         Helfer-Gegner-Mobile: Figuren um Theo anordnen und mit Textstellen belegen.
   – starteRabenrat       Lese-Rabenrat: reziprokes Lesen mit vier Rollenkarten.
   Alle Zitate wörtlich aus dem Buch. Aufgaben, Antwortmöglichkeiten und Sinnschritte selbst formuliert. */

import { geruest, mischen, wahl, flip, ESC, warte, beiGroesse } from './geruest.js';
import { stil, schritte, zieher, kopfKn, meld } from './werk.js';
import { KAPITEL } from './theo-buch.js';

const BASIS = `
.wt-s { text-align: left; font: 500 1.12rem/1.5 var(--schrift); padding: .5rem .75rem; border-radius: 12px; border: 2px solid var(--rand); background: var(--flaeche); color: var(--text); cursor: pointer; }
.wt-s:hover { border-color: var(--akzent); }
.wt-s.an { border-color: var(--akzent); background: var(--info-sanft); }
.wt-s.ok { border-color: var(--gut); background: var(--gut-sanft); }
.wt-s.falsch { border-color: var(--schlecht); background: var(--schlecht-sanft); }
.wt-liste { display: flex; flex-direction: column; gap: .45rem; }
.wt-text { font: 500 1.2rem/1.75 var(--schrift); background: var(--flaeche); border: 2px solid var(--rand); border-radius: 14px; padding: .8rem 1rem; }
.wt-quelle { font: 600 .85rem var(--schrift); color: var(--leise); margin: .3rem 0 0; }
.wt-wahl { width: 100%; font: 700 1rem var(--schrift); padding: .4rem; border-radius: 10px; border: 2px solid var(--rand); background: var(--flaeche); color: var(--text); }
`;
const quelle = k => `<p class="wt-quelle">„Der kleine Rabe Theo“, Kapitel „${ESC(KAPITEL[k].titel)}“</p>`;
const saetze = t => t.split(/(?<=[.!?…“])\s+(?=[„A-ZÄÖÜ])/);
const kapText = k => KAPITEL[k].teile.filter(t => t.text).map(t => t.text);
const kapWahl = (akt, name = 'kap') => `<select class="wt-wahl" data-${name} aria-label="Kapitel wählen">${KAPITEL.map((k, i) => `<option value="${i}" ${i === akt ? 'selected' : ''}>${i + 1}. ${ESC(k.titel)}</option>`).join('')}</select>`;
const laden = (k, d) => { try { return JSON.parse(localStorage.getItem(k) || 'null') ?? d; } catch { return d; } };
const sichern = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };

/* =====================================================================
   Echo-Flug: Lautlese-Tandem
   ===================================================================== */
export function starteEchoFlug(root) {
  stil('efl-stil', BASIS + `.efl-satz { font: 600 1.5rem/1.6 var(--schrift); padding: 1rem 1.2rem; border-radius: 16px; background: var(--flaeche); border: 3px solid var(--rand); min-height: 6rem; }
.efl-rollen { display: flex; gap: .6rem; justify-content: center; margin: .6rem 0; }
.efl-rolle { padding: .5rem .9rem; border-radius: 99px; font: 800 1rem var(--schrift); background: var(--flaeche-2, #eef1f8); color: var(--leise); }
.efl-rolle.an { background: #2f63c9; color: #fff; }
.efl-bogen { display: grid; grid-template-columns: 1fr auto; gap: .4rem .8rem; align-items: center; }
.efl-sterne button { font-size: 1.5rem; background: none; border: none; cursor: pointer; filter: grayscale(1); opacity: .5; }
.efl-sterne button.an { filter: none; opacity: 1; }`);
  let kap = 0, teile, idx, phase, ende, bewertung, aufnahme = null, rec = null, chunks = [];
  const g = geruest(root, { etikett: 'Lesen mit Theo', titel: 'Echo-Flug: Lautlese-Tandem', knoepfe: '' });
  function neu() { teile = kapText(kap).flatMap(saetze).slice(0, 12); idx = 0; phase = 'trainer'; ende = false; bewertung = {}; }
  const kannAufnehmen = () => typeof window.MediaRecorder !== 'undefined' && !!navigator.mediaDevices?.getUserMedia;
  function links() {
    if (ende) return `<p class="wk-aufgabe">Geschafft! Gebt euch gegenseitig Rückmeldung.</p><div class="efl-bogen">${[['flüssig gelesen', 'f'], ['Satzzeichen beachtet', 's'], ['betont gelesen (Stimme passt zur Stelle)', 'b'], ['im Tempo gelesen, das passt', 't']].map(([t, k]) => `<span>${t}</span><span class="efl-sterne">${[1, 2, 3].map(n => `<button type="button" data-st="${k}${n}" class="${(bewertung[k] ?? 0) >= n ? 'an' : ''}" aria-label="${n} Sterne">⭐</button>`).join('')}</span>`).join('')}</div>
      ${aufnahme ? `<p>Deine Aufnahme:</p><audio controls src="${aufnahme}" style="width:100%"></audio>` : ''}`;
    return `<p class="wk-aufgabe">Zu zweit: Der <b>Trainer</b> liest einen Satz vor, der <b>Sportler</b> liest ihn als Echo nach – im gleichen Tempo und mit der gleichen Betonung.</p>
      <div class="efl-rollen"><span class="efl-rolle${phase === 'trainer' ? ' an' : ''}">🐦‍⬛ Trainer liest vor</span><span class="efl-rolle${phase === 'echo' ? ' an' : ''}">🐣 Sportler: Echo</span></div>
      <p class="efl-satz">${ESC(teile[idx])}</p><p class="leise" style="text-align:center">Satz ${idx + 1} von ${teile.length}</p>
      <div class="wk-wahl" style="justify-content:center"><button type="button" class="kn-gross kn-haupt" data-a="weiter">${phase === 'trainer' ? '✓ vorgelesen – jetzt Echo' : idx + 1 < teile.length ? '✓ Echo – nächster Satz ▶' : '✓ fertig'}</button><button type="button" class="kn-gross kn-leise" data-a="zurueck" ${idx === 0 && phase === 'trainer' ? 'disabled' : ''}>↶ zurück</button></div>`;
  }
  function rechts() {
    return `<h2 class="bereich-titel">Kapitel</h2>${kapWahl(kap)}
      <ul class="sg-merke"><li>Der Trainer liest ruhig und deutlich.</li><li>Der Sportler zeigt mit dem Finger mit.</li><li>Nach dem Kapitel: Rollen tauschen.</li></ul>
      ${kannAufnehmen() ? `<div class="wk-wahl"><button type="button" class="kn-gross${rec ? ' kn-haupt' : ''}" data-a="aufnahme">${rec ? '⏹ Aufnahme stoppen' : '🎙 Mich selbst aufnehmen'}</button></div><p class="leise">Die Aufnahme bleibt nur auf diesem Gerät und verschwindet beim Neuladen.</p>` : '<p class="leise">Aufnehmen ist in diesem Browser nicht möglich.</p>'}`;
  }
  function zeichne() { g.links.innerHTML = links(); g.rechts.innerHTML = rechts(); }
  root.addEventListener('change', e => { if (e.target.matches('[data-kap]')) { kap = Number(e.target.value); neu(); zeichne(); } });
  root.addEventListener('click', async e => {
    const st = e.target.closest('[data-st]');
    if (st) { const k = st.dataset.st[0], n = Number(st.dataset.st[1]); bewertung[k] = n; zeichne(); return; }
    const b = e.target.closest('[data-a]');
    if (!b) return;
    const w = b.dataset.a;
    if (w === 'weiter') { if (phase === 'trainer') phase = 'echo'; else if (idx + 1 < teile.length) { idx++; phase = 'trainer'; } else { ende = true; g.sprich('Toll gelesen! Jetzt die Rückmeldung – und dann Rollen tauschen.', 'fertig'); } zeichne(); }
    if (w === 'zurueck') { if (phase === 'echo') phase = 'trainer'; else if (idx > 0) { idx--; phase = 'echo'; } zeichne(); }
    if (w === 'aufnahme') {
      if (rec) { rec.stop(); return; }
      try {
        const strom = await navigator.mediaDevices.getUserMedia({ audio: true });
        chunks = []; rec = new MediaRecorder(strom);
        rec.ondataavailable = ev => chunks.push(ev.data);
        rec.onstop = () => { strom.getTracks().forEach(t => t.stop()); if (aufnahme) URL.revokeObjectURL(aufnahme); aufnahme = URL.createObjectURL(new Blob(chunks, { type: rec.mimeType || 'audio/mp4' })); rec = null; zeichne(); g.sprich('Aufnahme fertig – hör sie dir am Ende an.'); };
        rec.start(); zeichne(); g.sprich('Aufnahme läuft …');
      } catch { rec = null; g.sprich('Das Mikrofon ist nicht freigegeben.', 'tipp'); }
    }
  });
  neu(); zeichne(); g.sprich('Trainer und Sportler – los geht’s.');
}

/* =====================================================================
   Flügelschläge: Sinnschritte
   ===================================================================== */
const SINN = [
  { k: 0, t: 'Theo blickte | mit großen, neugierigen Augen | um sich.' },
  { k: 0, t: 'Seine ersten Flügelschläge | waren unkoordiniert, | aber er schaffte es, | sich im Nest aufzurichten.' },
  { k: 1, t: 'Die Grashalme | wirkten wie riesige Säulen, | und die Blumen | dufteten süß.' },
  { k: 2, t: 'Das Wasser war glasklar, | und Theo konnte | sein eigenes Spiegelbild sehen.' },
  { k: 3, t: 'Der Himmel wurde grau, | und ein starker Wind | begann durch die Bäume zu pfeifen.' },
  { k: 3, t: 'Er suchte nach Orientierungspunkten: | den hohen Tannen am Waldrand, | den großen Felsen in der Lichtung.' },
  { k: 4, t: 'Vorsichtig | nahm Theo Leni | auf seinen Rücken.' },
  { k: 5, t: 'Mit einem mutigen Sturzflug | tauchten die beiden | unter das dichte Blätterdach.' },
  { k: 6, t: 'Das Dach | war mit Moos bedeckt, | und die Fenster | waren mit Spinnweben verhangen.' },
];
export function starteFluegel(root) {
  stil('fl2-stil', BASIS + `.fl2-satz { display: flex; flex-wrap: wrap; align-items: flex-end; row-gap: 1.6rem; font: 600 1.45rem/1.3 var(--schrift); padding: 1.6rem .6rem .6rem; }
.fl2-wort { padding: 0 .1rem; }
.fl2-luecke { width: 1.3rem; height: 2.2rem; border: none; background: none; cursor: pointer; position: relative; }
.fl2-luecke::after { content: ''; position: absolute; left: 50%; top: 15%; bottom: 0; border-left: 3px solid transparent; }
.fl2-luecke:hover::after { border-color: var(--rand); }
.fl2-luecke.an::after { border-color: #2f63c9; }
.fl2-gruppe { display: inline-flex; flex-wrap: wrap; gap: .3em; position: relative; margin-right: .3em; }
.fl2-gruppe::before { content: ''; position: absolute; left: 4%; right: 4%; top: -.9rem; height: .8rem; border: 3px solid #2f63c9; border-bottom: none; border-radius: 50% 50% 0 0 / 100% 100% 0 0; }
.fl2-gruppe.vorschlag::before { border-color: #2a9d5c; border-style: dashed; }`);
  let a, an, modus, m;
  const z = zieher(SINN);
  const g = geruest(root, { etikett: 'Lesen mit Theo', titel: 'Flügelschläge: in Sinnschritten lesen', knoepfe: kopfKn });
  function neu() { a = z(); an = []; modus = 'setzen'; m = null; }
  const woerter = () => a.t.replace(/ \| /g, ' ').split(' ');
  const modell = () => { const r = []; let n = 0; a.t.split(' ').forEach(w => { if (w === '|') r.push(n); else n++; }); return r; };
  function gruppen(grenzen, klasse = '') {
    const ws = woerter(), gr = [...new Set(grenzen)].sort((x, y) => x - y); let start = 0, h = '';
    for (const b of [...gr, ws.length]) { h += `<span class="fl2-gruppe ${klasse}">${ws.slice(start, b).map(w => `<span class="fl2-wort">${ESC(w)}</span>`).join(' ')}</span> `; start = b; }
    return h;
  }
  function links() {
    const ws = woerter();
    const satz = modus === 'setzen' ? ws.map((w, i) => `${i > 0 ? `<button type="button" class="fl2-luecke${an.includes(i) ? ' an' : ''}" data-l="${i}" aria-label="Pause vor ${ESC(w)}"></button>` : ''}<span class="fl2-wort">${ESC(w)}</span>`).join('') : gruppen(an);
    return `<p class="wk-aufgabe">Ein guter Leser liest nicht Wort für Wort, sondern in <b>Flügelschlägen</b>: Wörter, die zusammengehören, in einem Zug. Tippe zwischen die Wörter, wo du kurz Luft holen würdest.</p>
      <div class="fl2-satz">${satz}</div>${modus !== 'setzen' ? `<p class="leise">Vorschlag:</p><div class="fl2-satz">${gruppen(modell(), 'vorschlag')}</div>` : ''}${quelle(a.k)}`;
  }
  function rechts() {
    let h = `<h2 class="bereich-titel">Sinnschritte</h2>`;
    h += modus === 'setzen' ? `<p class="leise">Pausen gesetzt: ${an.length}</p><div class="gs-pruef"><button type="button" class="kn-gross kn-haupt" data-a="fertig">✓ Bögen zeichnen</button></div>` : `<p>Lies den Satz jetzt laut – ein Bogen, ein Atemzug.</p><ul class="sg-merke"><li>Nach einem Komma oder Doppelpunkt ist fast immer eine Pause.</li><li>Begleiter und Nomen bleiben zusammen: <i>den hohen Tannen</i>.</li><li>Es gibt oft mehrere gute Möglichkeiten.</li></ul>`;
    return h + meld(m);
  }
  function zeichne() { g.links.innerHTML = links(); g.rechts.innerHTML = rechts(); }
  root.addEventListener('click', e => {
    const l = e.target.closest('[data-l]');
    if (l && modus === 'setzen') { const i = Number(l.dataset.l); an = an.includes(i) ? an.filter(q => q !== i) : [...an, i]; m = null; zeichne(); return; }
    const b = e.target.closest('[data-a]');
    if (!b) return;
    if (b.dataset.a === 'fertig') {
      if (!an.length) { m = { ok: false, text: 'Setze mindestens eine Pause.' }; zeichne(); return; }
      const mo = modell(), ws = woerter(), gleich = mo.filter(i => an.includes(i)).length, extra = an.filter(i => !mo.includes(i)), komma = mo.filter(i => /[,:]$/.test(ws[i - 1]) && !an.includes(i));
      modus = 'zeigen';
      m = !extra.length && gleich === mo.length ? { ok: true, text: 'Genau wie im Vorschlag!' } : { ok: komma.length === 0, text: `${gleich} von ${mo.length} Pausen wie im Vorschlag.${komma.length ? ' Nach einem Komma oder Doppelpunkt fehlt eine Pause.' : ''}${extra.length ? ` ${extra.length} Pause${extra.length > 1 ? 'n' : ''} trennt Wörter, die oft zusammen gelesen werden – lies beide Varianten laut und vergleiche.` : ''}` };
      zeichne(); g.sprich('Jetzt lies den Satz in deinen Bögen vor.', m.ok ? 'fertig' : 'info');
    }
    if (b.dataset.a === 'neu') { neu(); zeichne(); g.sprich('Neuer Satz.'); }
    if (b.dataset.a === 'tipp') g.sprich('Lies den Satz halblaut. Wo holst du ganz natürlich Luft?', 'tipp');
  });
  neu(); zeichne(); g.sprich('Wo würdest du beim Vorlesen kurz Luft holen?');
}

/* =====================================================================
   Kopfkino-Bühne
   ===================================================================== */
const BUEHNE = [
  { k: 2, text: 'Theo hüpfte aufgeregt auf den Rand des Nestes. Seine Mutter zeigte ihm, wie er sicher zu einer der größeren Pfützen am Fuß der Eiche gelangen konnte. Mit ein paar wackeligen Flügelschlägen schaffte Theo es hinunter und landete direkt neben einer funkelnden Pfütze. […] Da, am Rand der Pfütze, saß ein winziger Frosch, der ihn mit großen Augen ansah.',
    teile: [['🐦‍⬛', 'Theo', ['Theo']], ['💧', 'Pfütze', ['Pfützen', 'Pfütze']], ['🌳', 'Eiche', ['Eiche']], ['🐸', 'Frosch', ['Frosch']], ['🪺', 'Nest', ['Nestes']], ['🐦', 'Mutter', ['Mutter']]],
    falsch: [['🦅', 'Adler'], ['🐿️', 'Eichhörnchen'], ['🌙', 'Mond']] },
  { k: 6, text: 'Eines Tages, als Theo und Leni am Waldrand nach glänzenden Steinen suchten, entdeckten sie eine kleine, verfallene Hütte. Das Dach war mit Moos bedeckt, und die Fenster waren mit Spinnweben verhangen. Doch das Merkwürdigste war: Vor der Hütte saßen drei Katzen – eine schwarze, eine graue und eine getigerte – die Theo mit leuchtenden Augen ansahen.',
    teile: [['🐦‍⬛', 'Theo', ['Theo']], ['🐦', 'Leni', ['Leni']], ['🛖', 'Hütte', ['Hütte']], ['🕸️', 'Spinnweben', ['Spinnweben']], ['🐈‍⬛', 'drei Katzen', ['Katzen', 'schwarze', 'graue', 'getigerte']], ['💎', 'Steine', ['Steinen']]],
    falsch: [['🐸', 'Frosch'], ['🌧️', 'Regen'], ['🦅', 'Adler']] },
  { k: 3, text: 'Eines Nachmittags, als Theo gerade mit seinen Geschwistern eine Runde um die Eiche flog, zog plötzlich ein dunkles Unwetter auf. Der Himmel wurde grau, und ein starker Wind begann durch die Bäume zu pfeifen. […] Er suchte nach Orientierungspunkten: den hohen Tannen am Waldrand, den großen Felsen in der Lichtung.',
    teile: [['🐦‍⬛', 'Theo', ['Theo', 'Er']], ['⛈️', 'Unwetter', ['Unwetter', 'grau']], ['💨', 'Wind', ['Wind']], ['🌲', 'Tannen', ['Tannen']], ['🪨', 'Felsen', ['Felsen']], ['🌳', 'Eiche', ['Eiche']]],
    falsch: [['☀️', 'Sonne'], ['🐿️', 'Eichhörnchen'], ['🛖', 'Hütte']] },
];
export function starteKopfkino(root) {
  stil('kk-stil', BASIS + `.kk-buehne { min-height: 11rem; border-radius: 16px; background: linear-gradient(#bfe3ff, #e9f6d8 70%, #9fd27a); border: 4px solid #8d6e4a; display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: center; gap: .6rem; padding: 1rem; position: relative; }
.kk-buehne::before { content: ''; position: absolute; inset: 0 0 auto 0; height: 1.2rem; background: repeating-linear-gradient(90deg, #b3202a 0 2rem, #d33a44 2rem 4rem); border-radius: 12px 12px 0 0; }
.kk-figur { display: flex; flex-direction: column; align-items: center; font: 800 .85rem var(--schrift); }
.kk-figur span { font-size: 2.6rem; line-height: 1; }
.kk-figur.belegt { outline: 3px solid var(--gut); border-radius: 10px; }
.kk-figur.wahl { outline: 3px solid var(--akzent); border-radius: 10px; }
.kk-kiste { display: flex; flex-wrap: wrap; gap: .4rem; }
.kk-kiste .kn-gross { font-size: 1rem; }
.kk-w { cursor: pointer; border-radius: 4px; }
.kk-w:hover { background: var(--info-sanft); }
.kk-w.beleg { background: #c9f2d6; }`);
  let a, auf, belegt, frage, m, kiste;
  const z = zieher(BUEHNE);
  const g = geruest(root, { etikett: 'Lesen mit Theo', titel: 'Die Kopfkino-Bühne', knoepfe: kopfKn });
  function neu() { a = z(); auf = []; belegt = {}; frage = null; m = null; kiste = mischen([...a.teile.map(t => ({ e: t[0], n: t[1], ok: true })), ...a.falsch.map(t => ({ e: t[0], n: t[1], ok: false }))]); }
  const alleAuf = () => a.teile.every(t => auf.includes(t[1]));
  function links() {
    const worte = a.text.split(/(\s+)/).map((w, i) => (/^\s+$/.test(w) ? w : `<span class="kk-w${Object.values(belegt).includes(i) ? ' beleg' : ''}" data-w="${i}">${ESC(w)}</span>`)).join('');
    return `<p class="wk-aufgabe">Lies den Text und bau die Szene auf der Bühne nach. Dann zeig für jedes Teil, wo es im Text steht.</p>
      <div class="kk-buehne">${auf.map(n => { const t = a.teile.find(x => x[1] === n); return `<div class="kk-figur${belegt[n] !== undefined ? ' belegt' : ''}${frage === n ? ' wahl' : ''}" data-f="${ESC(n)}" role="button"><span>${t[0]}</span>${ESC(n)}</div>`; }).join('') || '<span class="leise">Die Bühne ist noch leer.</span>'}</div>
      <p class="wt-text">${worte}</p>${quelle(a.k)}`;
  }
  function rechts() {
    let h = `<h2 class="bereich-titel">Requisiten</h2>${schritte(['Bühne bauen', 'Belegen'], alleAuf() ? 1 : 0)}`;
    if (!alleAuf()) h += `<div class="kk-kiste">${kiste.filter(k => !auf.includes(k.n)).map(k => `<button type="button" class="kn-gross" data-k="${ESC(k.n)}">${k.e} ${ESC(k.n)}</button>`).join('')}</div><p class="leise">Auf der Bühne: ${auf.length} von ${a.teile.length}</p>`;
    else if (Object.keys(belegt).length < a.teile.length) h += `<p>${frage ? `Tippe im Text das Wort an, das <b>${ESC(frage)}</b> belegt.` : 'Tippe auf der Bühne ein Teil an, dann im Text das passende Wort.'}</p><p class="leise">Belegt: ${Object.keys(belegt).length} von ${a.teile.length}</p>`;
    else h += '<ul class="sg-merke"><li>Gute Leser machen sich beim Lesen Bilder im Kopf.</li><li>Jedes Bild muss zum Text passen – das zeigt die Textstelle.</li></ul>';
    return h + meld(m);
  }
  function zeichne() { g.links.innerHTML = links(); g.rechts.innerHTML = rechts(); }
  root.addEventListener('click', e => {
    const k = e.target.closest('[data-k]');
    if (k) { const it = kiste.find(x => x.n === k.dataset.k); if (it.ok) { auf.push(it.n); m = null; if (alleAuf()) g.sprich('Die Bühne steht! Jetzt belegen.'); } else m = { ok: false, text: `${it.n} kommt in diesem Textstück nicht vor.` }; zeichne(); return; }
    const f = e.target.closest('[data-f]');
    if (f && alleAuf()) { frage = f.dataset.f; m = null; zeichne(); return; }
    const w = e.target.closest('[data-w]');
    if (w && frage) {
      const wort = w.textContent.replace(/[.,:;!?„“–]/g, ''), t = a.teile.find(x => x[1] === frage);
      if (t[2].some(s => wort === s)) { belegt[frage] = Number(w.dataset.w); frage = null; m = null; if (Object.keys(belegt).length === a.teile.length) { m = { ok: true, text: 'Alles belegt – dein Kopfkino passt zum Text.' }; g.sprich('Bühne frei!', 'fertig'); } }
      else m = { ok: false, text: `„${wort}“ belegt nicht ${frage}.` };
      zeichne(); return;
    }
    const b = e.target.closest('[data-a]');
    if (!b) return;
    if (b.dataset.a === 'neu') { neu(); zeichne(); g.sprich('Neue Szene.'); }
    if (b.dataset.a === 'tipp') g.sprich('Lies langsam und frag bei jedem Satz: Wer oder was ist hier zu sehen?', 'tipp');
  });
  neu(); zeichne(); g.sprich('Bau die Szene auf der Bühne nach.');
}

/* =====================================================================
   Pronomen-Faden
   ===================================================================== */
// [Wort|id] = gemeintes Wort, {Wort|id} = Verweiswort
const FAEDEN = [
  { k: 4, t: '[Das Vögelchen|v] zuckte zusammen, entspannte sich aber, als {es|v} sah, dass [Theo|t] kein Feind war. „Ich bin Leni, eine kleine Drossel“, piepste {sie|v}.' },
  { k: 5, t: '[Theo|t] schlängelte sich geschickt durch die Äste, während [Leni|l] {ihm|t} folgte. [Der große Adler|a] versuchte, {ihnen|t+l} zu folgen, doch {er|a} war zu groß, um durch das enge Geäst zu fliegen.' },
  { k: 1, t: 'Gemeinsam machten sie sich auf den Weg zu [der Lichtung|li], wo [die Elster|e] {ihr|e} Nest gebaut hatte. {Dort|li} sahen sie, wie die freche Elster gerade einen glänzenden Gegenstand in ihr Nest brachte.' },
  { k: 4, t: 'Vorsichtig nahm [Theo|t] [Leni|l] auf {seinen|t} Rücken. Es war gar nicht so einfach, mit {der kleinen Drossel|l} im Schlepptau zu fliegen, aber Theo war stark geworden. Mit kräftigen Flügelschlägen brachte {er|t} {sie|l} sicher zur großen Eiche.' },
  { k: 0, t: '[Seine Mutter|m] krächzte überrascht, als {sie|m} [den kleinen Theo|t] sah. […] [Sein Vater|va], ein großer, schwarzer Rabe, sah {ihn|t} prüfend an.' },
];
export function startePronomenFaden(root) {
  stil('pfd-stil', BASIS + `.pfd-feld { position: relative; }
.pfd-feld svg { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; overflow: visible; }
.pfd-ziel { border-bottom: 3px solid #1f5fd1; cursor: pointer; border-radius: 4px; padding: 0 .1rem; }
.pfd-ziel:hover, .pfd-ziel.an { background: #e7efff; }
.pfd-pron { background: #d9f4f5; border: 2px solid #13a3a8; border-radius: 8px; padding: 0 .25rem; cursor: pointer; }
.pfd-pron.an { background: #13a3a8; color: #fff; }
.pfd-pron.ok { background: #c9f2d6; border-color: #2a9d5c; cursor: default; }`);
  let a, teile, faeden, aktiv, m, hinweis;
  const z = zieher(FAEDEN);
  const g = geruest(root, { etikett: 'Lesen mit Theo', titel: 'Der Pronomen-Faden', knoepfe: kopfKn });
  function neu() {
    a = z(); faeden = []; aktiv = null; m = null; hinweis = '';
    teile = []; let n = 0;
    a.t.replace(/\[([^|\]]+)\|(\w+)\]|\{([^|}]+)\|([\w+]+)\}|([^[{]+)/g, (_, zw, zid, pw, pid, txt) => { if (zw) teile.push({ typ: 'z', t: zw, id: zid, n: n++ }); else if (pw) teile.push({ typ: 'p', t: pw, id: pid, n: n++ }); else teile.push({ typ: 't', t: txt }); return ''; });
  }
  const pron = () => teile.filter(t => t.typ === 'p');
  const erledigt = p => p.id.split('+').every(c => faeden.some(f => f.p === p.n && f.zid === c));
  function links() {
    return `<p class="wk-aufgabe">Die <span class="pfd-pron" style="cursor:default">Verweiswörter</span> zeigen auf etwas, das schon vorher genannt wurde. Tippe ein Verweiswort an und dann das Wort, auf das es zeigt – so spannst du einen Faden.</p>
      <div class="pfd-feld"><p class="wt-text" id="pfd-text">${teile.map(t => t.typ === 't' ? ESC(t.t) : t.typ === 'z' ? `<span class="pfd-ziel" data-z="${t.n}">${ESC(t.t)}</span>` : `<span class="pfd-pron${erledigt(t) ? ' ok' : aktiv === t.n ? ' an' : ''}" data-p="${t.n}" role="button">${ESC(t.t)}</span>`).join('')}</p><svg id="pfd-svg" aria-hidden="true"></svg></div>${quelle(a.k)}`;
  }
  function rechts() {
    const fertig = pron().every(erledigt);
    let h = `<h2 class="bereich-titel">Fäden</h2><p class="leise">${pron().filter(erledigt).length} von ${pron().length} Verweiswörtern verbunden</p>`;
    if (hinweis) h += `<p class="leise">${hinweis}</p>`;
    if (fertig) h += '<ul class="sg-merke"><li>Pronomen (er, sie, es, ihm, ihnen …) ersetzen Nomen.</li><li>Auch „dort“ oder „da“ können zurückzeigen – auf einen Ort.</li><li>Wer die Fäden kennt, versteht den Text.</li></ul>';
    return h + meld(m);
  }
  function faedenZeichnen() {
    const svg = root.querySelector('#pfd-svg'), feld = root.querySelector('.pfd-feld');
    if (!svg || !feld) return;
    const box = feld.getBoundingClientRect();
    svg.innerHTML = faeden.map(f => {
      const p = root.querySelector(`[data-p="${f.p}"]`)?.getBoundingClientRect(), q = root.querySelector(`[data-z="${f.z}"]`)?.getBoundingClientRect();
      if (!p || !q) return '';
      const x1 = p.left + p.width / 2 - box.left, y1 = p.top - box.top, x2 = q.left + q.width / 2 - box.left, y2 = q.top - box.top, hoch = Math.min(y1, y2) - 22 - Math.abs(x1 - x2) * .06;
      return `<path d="M${x1} ${y1} C ${x1} ${hoch}, ${x2} ${hoch}, ${x2} ${y2}" fill="none" stroke="#13a3a8" stroke-width="3" stroke-dasharray="6 4"/><circle cx="${x2}" cy="${y2}" r="4" fill="#13a3a8"/>`;
    }).join('');
  }
  function zeichne() { g.links.innerHTML = links(); g.rechts.innerHTML = rechts(); requestAnimationFrame(faedenZeichnen); }
  beiGroesse(root, faedenZeichnen);
  root.addEventListener('click', e => {
    const p = e.target.closest('[data-p]');
    if (p) { const t = teile.find(x => x.n === Number(p.dataset.p)); if (!erledigt(t)) { aktiv = t.n; m = null; hinweis = t.id.includes('+') ? `„${t.t}“ zeigt auf mehr als eine Figur.` : ''; zeichne(); } return; }
    const zz = e.target.closest('[data-z]');
    if (zz && aktiv !== null) {
      const ziel = teile.find(x => x.n === Number(zz.dataset.z)), pr = teile.find(x => x.n === aktiv);
      const ziele = pr.id.split('+');
      if (ziele.includes(ziel.id) && ziel.n < pr.n) { if (!faeden.some(f => f.p === pr.n && f.zid === ziel.id)) faeden.push({ p: pr.n, z: ziel.n, zid: ziel.id }); m = null; if (erledigt(pr)) aktiv = null; if (pron().every(erledigt)) { m = { ok: true, text: 'Alle Fäden gespannt!' }; g.sprich('Jetzt weißt du, wer gemeint ist.', 'fertig'); } }
      else if (ziele.includes(ziel.id)) m = { ok: false, text: 'Das gemeinte Wort steht vorher im Text.' };
      else m = { ok: false, text: `„${pr.t}“ meint nicht „${ziel.t}“. Lies den Satz noch einmal mit dem Wort an dieser Stelle.` };
      zeichne(); return;
    }
    const b = e.target.closest('[data-a]');
    if (!b) return;
    if (b.dataset.a === 'neu') { neu(); zeichne(); g.sprich('Neuer Text.'); }
    if (b.dataset.a === 'tipp') g.sprich('Setz das Nomen statt des Pronomens ein. Klingt der Satz dann richtig?', 'tipp');
  });
  neu(); zeichne(); g.sprich('Spann die Fäden: Wer ist gemeint?');
}

/* =====================================================================
   Dominokette
   ===================================================================== */
const DOMINO = [
  { k: 3, titel: 'Der Sturm', e: ['Ein dunkles Unwetter zieht auf.', 'Eine Windböe trifft Theo von der Seite.', 'Theo wird von seiner Familie weggetrieben und verliert die Orientierung.', 'Er erinnert sich an die Worte seines Vaters.', 'Er fliegt ruhig und gleichmäßig gegen den Wind.', 'Er erkennt die Tannen und den großen Felsen wieder.', 'Er findet zurück zum Nest.'] },
  { k: 1, titel: 'Der Funkelstein', e: ['Theo sieht unten im Wald etwas funkeln.', 'Er flattert allein hinunter.', 'Am Bach findet er einen glitzernden Stein.', 'Ein Eichhörnchen sagt, der Stein gehöre ihm.', 'Theo lenkt die Elster ab.', 'Das Eichhörnchen holt seine Nüsse zurück.', 'Theo darf den Stein behalten.'] },
  { k: 4, titel: 'Theo findet eine Freundin', e: ['Der Wind weht Lenis Nest herunter.', 'Theo hört ein leises Piepsen im Strauch.', 'Er findet die kleine Drossel Leni.', 'Er trägt Leni auf seinem Rücken zur Eiche.', 'Seine Eltern helfen Leni, sich auszuruhen.', 'Leni kann wieder fliegen.', 'Leni bleibt in Theos Nähe – sie werden Freunde.'] },
];
export function starteDomino(root) {
  stil('dk-stil', BASIS + `.dk-kette { display: flex; flex-wrap: wrap; gap: .5rem; align-items: flex-end; min-height: 9rem; padding: .6rem; border-bottom: 6px solid #8d6e4a; }
.dk-stein { width: 7.6rem; min-height: 8rem; border-radius: 10px; background: #1d2333; color: #fff; padding: .5rem; font: 700 .9rem/1.3 var(--schrift); display: flex; align-items: center; text-align: center; transform-origin: bottom right; border: 3px solid #fff; box-shadow: 0 0 0 2px #1d2333; }
.dk-stein.fallen { animation: dkFall .5s ease-in forwards; }
@keyframes dkFall { to { transform: rotate(72deg); } }
.dk-pool { display: flex; flex-wrap: wrap; gap: .4rem; }
.dk-pool .wt-s { font-size: 1rem; }`);
  let a, kette, pool, m, gefallen;
  const z = zieher(DOMINO);
  const g = geruest(root, { etikett: 'Lesen mit Theo', titel: 'Die Dominokette', knoepfe: kopfKn });
  function neu() { a = z(); kette = []; pool = mischen(a.e.map((t, i) => ({ t, i }))); m = null; gefallen = false; }
  function links() {
    return `<p class="wk-aufgabe">„${ESC(a.titel)}“: Jedes Ereignis stößt das nächste an. Stell die Dominosteine in die richtige Reihenfolge.</p>
      <div class="dk-kette">${kette.map(i => `<div class="dk-stein" data-id="d${i}">${ESC(a.e[i])}</div>`).join('') || '<span class="leise">Hier entsteht die Kette.</span>'}</div>${quelle(a.k)}`;
  }
  function rechts() {
    let h = `<h2 class="bereich-titel">Dominosteine</h2>`;
    if (pool.length) h += `<p>Was passiert als Nächstes?</p><div class="dk-pool">${pool.map(p => `<button type="button" class="wt-s" data-d="${p.i}" data-id="d${p.i}">${ESC(p.t)}</button>`).join('')}</div>`;
    else h += `<ul class="sg-merke"><li>In einer Geschichte hängen Ereignisse zusammen: Weil das eine passiert, passiert das andere.</li><li>Die Wörter <b>weil, deshalb, dadurch, sodass</b> verbinden die Steine.</li></ul>${gefallen ? '' : '<div class="gs-pruef"><button type="button" class="kn-gross kn-haupt" data-a="umwerfen">👉 Ersten Stein anstoßen</button></div>'}`;
    return h + meld(m);
  }
  function zeichne() { g.links.innerHTML = links(); g.rechts.innerHTML = rechts(); }
  root.addEventListener('click', async e => {
    const d = e.target.closest('[data-d]');
    if (d) {
      const i = Number(d.dataset.d);
      if (i === kette.length) { kette.push(i); pool = pool.filter(p => p.i !== i); m = null; await flip(root, zeichne, 450); if (!pool.length) g.sprich('Die Kette steht! Stoß den ersten Stein an.'); }
      else { m = { ok: false, text: 'Dieser Stein kommt später. Was muss vorher passieren, damit das geschehen kann?' }; zeichne(); d.classList?.add('falsch'); }
      return;
    }
    const b = e.target.closest('[data-a]');
    if (!b) return;
    if (b.dataset.a === 'umwerfen') { gefallen = true; b.disabled = true; for (const s of root.querySelectorAll('.dk-stein')) { s.classList.add('fallen'); await warte(220); } m = { ok: true, text: 'Alle Steine sind gefallen – die Ursachenkette stimmt.' }; g.rechts.innerHTML = rechts(); g.sprich('Klack, klack, klack!', 'fertig'); }
    if (b.dataset.a === 'neu') { neu(); zeichne(); g.sprich('Neue Kette.'); }
    if (b.dataset.a === 'tipp') g.sprich('Frag bei jedem Stein: Was war der Grund dafür?', 'tipp');
  });
  neu(); zeichne(); g.sprich('Stell die Dominosteine auf.');
}

/* =====================================================================
   Weggabelung: Vorhersagen
   ===================================================================== */
const GABEL = [
  { id: 'stein', k: 1, vor: 'Doch gerade, als er den Stein mit seinem Schnabel aufheben wollte, hörte er ein Rascheln hinter sich.', opt: ['Ein Eichhörnchen will den Stein für sich haben.', 'Seine Mutter holt ihn zurück ins Nest.', 'Ein Fuchs schleicht sich an.'], richtig: 0, weiter: 'Theo drehte sich um und sah ein großes Eichhörnchen mit buschigem Schwanz, das ihn neugierig ansah. „Das ist MEIN Funkelstein“, sagte das Eichhörnchen und verschränkte die kleinen Arme.' },
  { id: 'sturm', k: 3, vor: 'Überall sah er nur graue Wolken und peitschenden Regen.', opt: ['Theo erinnert sich an den Rat seines Vaters.', 'Leni findet ihn und bringt ihn nach Hause.', 'Theo landet auf dem Boden und wartet, bis der Sturm vorbei ist.'], richtig: 0, weiter: 'Doch dann erinnerte sich Theo an die Worte seines Vaters: „Bleib ruhig, und vertrau auf deine Flügel.“ Theo atmete tief durch.' },
  { id: 'adler', k: 5, vor: 'Theo spürte, wie sein Herz schneller schlug. Er wusste, dass er gegen einen Adler nicht kämpfen konnte. Aber er konnte schlau sein.', opt: ['Theo und Leni verstecken sich zwischen den dichten Bäumen.', 'Theo kämpft mutig mit dem Adler.', 'Theo ruft seinen Vater zu Hilfe.'], richtig: 0, weiter: '„Flieg nach unten!“, rief er Leni zu. „Wir müssen zwischen die Bäume!“' },
  { id: 'katzen', k: 6, vor: 'Plötzlich sprach die schwarze Katze mit tiefer Stimme: „Wir haben dich erwartet, kleiner Rabe.“', opt: ['Die Katzen wollen Theo etwas Besonderes zeigen.', 'Die Katzen wollen Theo fangen.', 'Die Katzen verjagen Leni.'], richtig: 0, weiter: '„Weil du besonders bist, Theo. Du hast den Mut eines Adlers, die Klugheit einer Eule und das Herz eines Freundes. Wir spüren das. Und deshalb wollen wir dir etwas zeigen.“' },
  { id: 'hannah', k: 7, vor: 'Der Zweig wackelte, und plötzlich verlor sie das Gleichgewicht.', opt: ['Theo fängt sie mit seinen Flügeln auf.', 'Sie fällt in einen Bach.', 'Sie lässt den Zweig fallen und fliegt weg.'], richtig: 0, weiter: 'Ohne nachzudenken, stieß sich Theo ab und fing sie in letzter Sekunde mit seinen Flügeln auf. Die Raben-Dame schaute ihn überrascht an.' },
];
const WG = 'ab-theo-weg';
export function starteWeggabelung(root) {
  stil('wg-stil', BASIS + `.wg-schild { display: flex; gap: .5rem; flex-direction: column; }
.wg-eigen { width: 100%; min-height: 3.5rem; font: 500 1.05rem var(--schrift); padding: .5rem; border: 2px solid var(--rand); border-radius: 12px; }
.wg-ende { font: 500 1.2rem/1.7 var(--schrift); background: #f1ecff; border: 2px solid #7a3cc2; border-radius: 14px; padding: .8rem 1rem; }`);
  let a, opt, wahlI, eigen, phase, m, speicher;
  const z = zieher(GABEL);
  const g = geruest(root, { etikett: 'Lesen mit Theo', titel: 'An der Weggabelung', knoepfe: kopfKn });
  function neu() { a = z(); opt = mischen(a.opt.map((t, i) => ({ t, i }))); wahlI = null; eigen = ''; phase = 'raten'; m = null; speicher = laden(WG, {}); }
  function links() {
    return `<p class="wk-aufgabe">Halt! Bevor du weiterliest: Was passiert wohl als Nächstes?</p><p class="wt-text">… ${ESC(a.vor)}</p>${quelle(a.k)}
      ${phase !== 'raten' ? `<p class="leise">So geht es weiter:</p><p class="wg-ende">${ESC(a.weiter)}</p>` : ''}`;
  }
  function rechts() {
    let h = `<h2 class="bereich-titel">🪧 Welcher Weg?</h2>${schritte(['Vorhersagen', 'Weiterlesen', 'Überprüfen'], phase === 'raten' ? 0 : phase === 'lesen' ? 2 : 3)}`;
    if (phase === 'raten') h += `<div class="wg-schild">${opt.map(o => `<button type="button" class="wt-s${wahlI === o.i ? ' an' : ''}" data-o="${o.i}">${ESC(o.t)}</button>`).join('')}<textarea class="wg-eigen" placeholder="… oder schreib deine eigene Vermutung" aria-label="Eigene Vermutung">${ESC(eigen)}</textarea></div><div class="gs-pruef"><button type="button" class="kn-gross kn-haupt" data-a="weiter">Weiterlesen ▶</button></div>${speicher[a.id] ? `<p class="leise">Letztes Mal hast du vermutet: „${ESC(speicher[a.id])}“</p>` : ''}`;
    if (phase === 'lesen') h += `<p>Deine Vermutung: <b>„${ESC(eigen || a.opt[wahlI])}“</b></p><p>Hat sie gestimmt?</p><div class="wk-wahl"><button type="button" class="kn-gross" data-b="ja">✓ Ja</button><button type="button" class="kn-gross" data-b="teil">≈ Zum Teil</button><button type="button" class="kn-gross" data-b="nein">✗ Nein</button></div>`;
    if (phase === 'fertig') h += '<ul class="sg-merke"><li>Gute Leser vermuten beim Lesen, wie es weitergeht.</li><li>Eine Vermutung ist nicht falsch, wenn sie nicht eintrifft – wichtig ist, dass man sie mit dem Text begründen kann.</li></ul>';
    return h + meld(m);
  }
  function zeichne() { g.links.innerHTML = links(); g.rechts.innerHTML = rechts(); }
  root.addEventListener('input', e => { if (e.target.matches('.wg-eigen')) eigen = e.target.value; });
  root.addEventListener('click', e => {
    const o = e.target.closest('[data-o]');
    if (o && phase === 'raten') { wahlI = Number(o.dataset.o); zeichne(); return; }
    const bw = e.target.closest('[data-b]');
    if (bw && phase === 'lesen') {
      const v = bw.dataset.b, traf = eigen ? null : wahlI === a.richtig;
      if (traf !== null && (v === 'ja') !== traf && v !== 'teil') m = { ok: false, text: traf ? 'Lies noch einmal genau – deine Vermutung passt doch!' : 'Vergleiche genau: Steht das wirklich so im Text?' };
      else { phase = 'fertig'; m = { ok: true, text: v === 'ja' ? 'Gut vorhergesagt!' : 'Ehrlich überprüft – genau so arbeiten gute Leser.' }; g.sprich('Weiter geht’s im Buch!', 'fertig'); }
      zeichne(); return;
    }
    const b = e.target.closest('[data-a]');
    if (!b) return;
    if (b.dataset.a === 'weiter') {
      eigen = eigen.trim();
      if (wahlI === null && !eigen) { m = { ok: false, text: 'Wähle einen Weg oder schreib eine eigene Vermutung.' }; zeichne(); return; }
      speicher[a.id] = eigen || a.opt[wahlI]; sichern(WG, speicher); phase = 'lesen'; m = null; zeichne();
    }
    if (b.dataset.a === 'neu') { neu(); zeichne(); g.sprich('Neue Weggabelung.'); }
    if (b.dataset.a === 'tipp') g.sprich('Was weißt du schon über Theo? Wie hat er sich bisher in schwierigen Lagen verhalten?', 'tipp');
  });
  neu(); zeichne(); g.sprich('Welchen Weg nimmt die Geschichte?');
}

/* =====================================================================
   Nebelwörter
   ===================================================================== */
const NEBEL = [
  { w: 'unkoordiniert', k: 0, s: 'Seine ersten Flügelschläge waren unkoordiniert, aber er schaffte es, sich im Nest aufzurichten.', teile: 'un- + koordiniert (= aufeinander abgestimmt)', kontext: 'Theo ist gerade erst geschlüpft – er kann seine Flügel noch nicht richtig bewegen.', bed: ['durcheinander, nicht aufeinander abgestimmt', 'sehr kräftig und schnell', 'ganz still'], st: 'zerlegen' },
  { w: 'Orientierung', k: 3, s: 'Panik kroch in ihm hoch, als er merkte, dass er die Orientierung verloren hatte.', teile: 'lässt sich nicht gut zerlegen', kontext: 'Im nächsten Satz steht: „Überall sah er nur graue Wolken und peitschenden Regen.“', bed: ['das Wissen, wo man ist und wohin man muss', 'seine Schwanzfedern', 'seine Stimme'], st: 'kontext' },
  { w: 'geplündert', k: 1, s: '„Mein Versteck mit Nüssen wurde von einer frechen Elster geplündert“, erklärte das Eichhörnchen.', teile: 'ge- + plündern', kontext: 'Danach will das Eichhörnchen „meine Vorräte zurückholen“.', bed: ['ausgeraubt, leer gemacht', 'repariert', 'gut versteckt'], st: 'kontext' },
  { w: 'eingeschüchtert', k: 1, s: 'Theo war erst eingeschüchtert, aber dann hob er seinen Schnabel stolz.', teile: 'ein- + schüchtern (vgl. schüchtern)', kontext: '„aber dann … stolz“ – das Wort bedeutet ungefähr das Gegenteil von stolz.', bed: ['ängstlich und unsicher gemacht', 'sehr müde', 'wütend'], st: 'kontext' },
  { w: 'Geäst', k: 5, s: 'Der große Adler versuchte, ihnen zu folgen, doch er war zu groß, um durch das enge Geäst zu fliegen.', teile: 'Ge- + Äst (von Ast, Äste)', kontext: 'Vorher: „Theo schlängelte sich geschickt durch die Äste“.', bed: ['viele Äste zusammen', 'ein Nest', 'eine Höhle im Baum'], st: 'zerlegen' },
  { w: 'Schlepptau', k: 4, s: 'Es war gar nicht so einfach, mit der kleinen Drossel im Schlepptau zu fliegen, aber Theo war stark geworden.', teile: 'Schlepp (schleppen) + Tau (Seil)', kontext: 'Vorher: „Vorsichtig nahm Theo Leni auf seinen Rücken.“', bed: ['jemanden mit sich ziehen oder tragen', 'ein Tropfen am Morgen', 'ein Flugtrick'], st: 'zerlegen' },
  { w: 'stattlich', k: 7, s: 'Die Jahre vergingen, und Theo wurde zu einem stattlichen, klugen Raben.', teile: 'lässt sich nicht gut zerlegen', kontext: 'Theo ist erwachsen geworden und kennt den Wald „in- und auswendig“.', bed: ['groß, kräftig und beeindruckend', 'klein und schwach', 'laut und frech'], st: 'nachschlagen', lex: 'stattlich: groß und kräftig gebaut, ansehnlich' },
  { w: 'Intuition', k: 6, s: 'Sie lehrten ihn, die Zeichen der Natur zu lesen, den Wind zu deuten und auf seine Intuition zu vertrauen.', teile: 'lässt sich nicht gut zerlegen', kontext: 'Es geht um Dinge, die man spürt und deutet.', bed: ['ein Gefühl, das einem ohne Nachdenken sagt, was richtig ist', 'die Flügelspannweite', 'ein Zauberspruch'], st: 'nachschlagen', lex: 'Intuition: Eingebung, Gespür; etwas erkennen, ohne lange nachzudenken' },
  { w: 'peitschenden', k: 3, s: 'Überall sah er nur graue Wolken und peitschenden Regen.', teile: 'peitschen (wie mit einer Peitsche schlagen)', kontext: 'Es ist ein heftiger Sturm.', bed: ['heftig und schlagend', 'warm und leise', 'bunt glitzernd'], st: 'kontext' },
];
const STRAT = { kontext: ['🔎', 'Im Text nachsehen', 'Was steht davor oder danach?'], zerlegen: ['✂', 'Wort zerlegen', 'Welche Bausteine kenne ich?'], nachschlagen: ['📖', 'Nachschlagen', 'Wörterbuch oder jemanden fragen'] };
export function starteNebel(root) {
  stil('nb-stil', BASIS + `.nb-wort { filter: blur(4px); background: #dfe5ee; border-radius: 6px; padding: 0 .3rem; transition: filter .8s; cursor: pointer; }
.nb-wort.klar { filter: none; background: #fff1c2; cursor: default; }
.nb-hilfe { background: var(--info-sanft); border-radius: 12px; padding: .5rem .8rem; font: 600 1.05rem/1.5 var(--schrift); }`);
  let a, strategien, opt, m, klar;
  const z = zieher(NEBEL);
  const g = geruest(root, { etikett: 'Lesen mit Theo', titel: 'Nebelwörter', knoepfe: kopfKn });
  function neu() { a = z(); strategien = []; opt = mischen(a.bed.map((t, i) => ({ t, i }))); m = null; klar = false; }
  function links() {
    const s = ESC(a.s).replace(ESC(a.w), `<span class="nb-wort${klar ? ' klar' : ''}">${ESC(a.w)}</span>`);
    return `<p class="wk-aufgabe">Ein Wort steckt im Nebel – man versteht es nicht sofort. Mach dir mit einer Strategie klar, was es bedeutet.</p><p class="wt-text">${s}</p>${quelle(a.k)}
      ${strategien.map(k => `<p class="nb-hilfe">${STRAT[k][0]} ${k === 'kontext' ? ESC(a.kontext) : k === 'zerlegen' ? ESC(a.teile) : ESC(a.lex ?? 'Schlag im Wörterbuch nach oder frag jemanden. Oft hilft aber schon der Text.')}</p>`).join('')}`;
  }
  function rechts() {
    let h = `<h2 class="bereich-titel">Nebel lichten</h2><div class="wt-liste">${Object.entries(STRAT).map(([k, [i, n, t]]) => `<button type="button" class="wt-s${strategien.includes(k) ? ' an' : ''}" data-st="${k}">${i} <b>${n}</b> – ${t}</button>`).join('')}</div>`;
    if (strategien.length) h += `<p style="margin-top:.8rem">Was bedeutet <b>${ESC(a.w)}</b>?</p><div class="wt-liste">${opt.map(o => `<button type="button" class="wt-s${klar && o.i === 0 ? ' ok' : ''}" data-o="${o.i}">${ESC(o.t)}</button>`).join('')}</div>`;
    if (klar) h += `<p class="leise">Am meisten hilft hier: ${STRAT[a.st][1]}.</p>`;
    return h + meld(m);
  }
  function zeichne() { g.links.innerHTML = links(); g.rechts.innerHTML = rechts(); }
  root.addEventListener('click', e => {
    const s = e.target.closest('[data-st]');
    if (s && !klar) { if (!strategien.includes(s.dataset.st)) strategien.push(s.dataset.st); m = null; zeichne(); return; }
    const o = e.target.closest('[data-o]');
    if (o && !klar) { if (Number(o.dataset.o) === 0) { klar = true; m = { ok: true, text: `${a.w}: ${a.bed[0]}.` }; g.sprich('Der Nebel ist weg!', 'fertig'); } else m = { ok: false, text: 'Setz die Bedeutung in den Satz ein. Passt sie?' }; zeichne(); return; }
    const b = e.target.closest('[data-a]');
    if (!b) return;
    if (b.dataset.a === 'neu') { neu(); zeichne(); g.sprich('Neues Nebelwort.'); }
    if (b.dataset.a === 'tipp') g.sprich('Probier zuerst „Im Text nachsehen“ – oft verrät der Satz davor oder danach viel.', 'tipp');
  });
  neu(); zeichne(); g.sprich('Welche Strategie lichtet den Nebel?');
}

/* =====================================================================
   Helfer-Gegner-Mobile
   ===================================================================== */
const FIGUREN = [
  { n: 'Eltern', e: '🐦‍⬛', r: 'h', k: 0, z: 'Seine Eltern brachten ihm das Futter, zeigten ihm, wie er seine Flügel trainieren konnte, und schützten ihn vor Gefahren.' },
  { n: 'Leni', e: '🐦', r: 'h', k: 4, z: '„Du bist mein bester Freund, Theo!“, sagte sie fröhlich.' },
  { n: 'Eichhörnchen', e: '🐿️', r: 'b', k: 1, z: '„Das ist MEIN Funkelstein“ – später: „Du bist mutig, kleiner Rabe. Der Funkelstein gehört dir!“' },
  { n: 'Elster', e: '🐦‍⬛', r: 'g', k: 1, z: '„Mein Versteck mit Nüssen wurde von einer frechen Elster geplündert“' },
  { n: 'Adler', e: '🦅', r: 'g', k: 5, z: 'Ein riesiger Adler mit scharfen Krallen und leuchtenden Augen segelte über die Bäume.' },
  { n: 'Frosch', e: '🐸', r: 'h', k: 2, z: '„Fantastisch!“, krächzte Theo stolz. „Ich habe sogar einen neuen Freund gefunden!“' },
  { n: 'drei Katzen', e: '🐈‍⬛', r: 'h', k: 6, z: 'Sie lehrten ihn, die Zeichen der Natur zu lesen, den Wind zu deuten und auf seine Intuition zu vertrauen.' },
  { n: 'Hannah', e: '🐦‍⬛', r: 'h', k: 7, z: 'Theo fühlte sich in Hannahs Nähe frei und glücklich' },
];
export function starteMobile(root) {
  stil('mb-stil', BASIS + `.mb-svg text { font-family: var(--schrift); }
.mb-balken { transition: transform .8s cubic-bezier(.4,0,.2,1); transform-box: view-box; transform-origin: 310px 70px; }
.mb-karten { display: flex; flex-wrap: wrap; gap: .4rem; }
.mb-karten .kn-gross.an { border-color: var(--akzent); background: var(--info-sanft); }
.mb-zitat { font: 500 1rem/1.5 var(--schrift); border-left: 4px solid var(--gut); padding: .3rem .6rem; background: var(--gut-sanft); border-radius: 0 10px 10px 0; }`);
  let platz, gew, m, letzte;
  const g = geruest(root, { etikett: 'Lesen mit Theo', titel: 'Das Helfer-Gegner-Mobile', knoepfe: '<button type="button" class="kn-gross kn-leise" data-a="neu">↺ Von vorn</button>' });
  function neu() { platz = {}; gew = null; m = null; letzte = null; }
  function mobile() {
    const H = FIGUREN.filter(f => platz[f.n] === 'h'), G = FIGUREN.filter(f => platz[f.n] === 'g'), B = FIGUREN.filter(f => platz[f.n] === 'b');
    const neig = Math.max(-10, Math.min(10, (G.length - H.length) * 2.5));
    const haenge = (liste, x0, farbe) => liste.map((f, i) => { const x = x0 + (i % 3) * 64 - 64, y = 120 + Math.floor(i / 3) * 74; return `<line x1="${x0}" y1="76" x2="${x}" y2="${y - 22}" stroke="var(--leise)"/><circle cx="${x}" cy="${y}" r="24" fill="${farbe}"/><text x="${x}" y="${y + 9}" text-anchor="middle" font-size="24">${f.e}</text><text x="${x}" y="${y + 40}" text-anchor="middle" font-size="12" font-weight="800" fill="var(--text)">${ESC(f.n)}</text>`; }).join('');
    return `<svg class="wk-svg mb-svg" viewBox="0 0 620 300" role="img" aria-label="Mobile"><line x1="310" y1="0" x2="310" y2="70" stroke="var(--text)" stroke-width="2"/>
      <g class="mb-balken" style="transform:rotate(${neig}deg)"><rect x="70" y="66" width="480" height="10" rx="5" fill="#8d6e4a"/>
      <text x="150" y="58" text-anchor="middle" font-size="15" font-weight="800" fill="#2a9d5c">Helfer</text><text x="470" y="58" text-anchor="middle" font-size="15" font-weight="800" fill="#d7263d">Gegner</text>
      ${haenge(H, 150, '#c9f2d6')}${haenge(G, 470, '#ffd6da')}</g>
      <circle cx="310" cy="120" r="34" fill="#1d2333"/><text x="310" y="132" text-anchor="middle" font-size="32">🐦‍⬛</text><text x="310" y="172" text-anchor="middle" font-size="14" font-weight="800">Theo</text>
      ${B.map((f, i) => `<text x="${280 + i * 60}" y="${230}" text-anchor="middle" font-size="24">${f.e}</text><text x="${280 + i * 60}" y="252" text-anchor="middle" font-size="12" font-weight="800" fill="#b07b00">${ESC(f.n)}</text><text x="${280 + i * 60}" y="268" text-anchor="middle" font-size="11" fill="#b07b00">erst Gegner, dann Helfer</text>`).join('')}</svg>`;
  }
  function links() { return `<p class="wk-aufgabe">Wer hilft Theo, wer steht ihm im Weg? Häng die Figuren an das Mobile – und zeig mit dem Text, warum.</p>${mobile()}${letzte ? `<p class="mb-zitat">${ESC(letzte.z)}<br><small>Kapitel „${ESC(KAPITEL[letzte.k].titel)}“</small></p>` : ''}`; }
  function rechts() {
    const offen = FIGUREN.filter(f => !platz[f.n]);
    let h = `<h2 class="bereich-titel">Figuren</h2>`;
    if (offen.length) h += `<div class="mb-karten">${offen.map(f => `<button type="button" class="kn-gross${gew === f.n ? ' an' : ''}" data-f="${ESC(f.n)}">${f.e} ${ESC(f.n)}</button>`).join('')}</div>
      ${gew ? `<p>Wohin gehört <b>${ESC(gew)}</b>?</p><div class="wk-wahl"><button type="button" class="kn-gross" data-r="h" style="border-color:#2a9d5c">Helfer</button><button type="button" class="kn-gross" data-r="g" style="border-color:#d7263d">Gegner</button><button type="button" class="kn-gross" data-r="b" style="border-color:#b07b00">erst Gegner, dann Helfer</button></div>` : '<p class="leise">Tippe eine Figur an.</p>'}`;
    else h += '<ul class="sg-merke"><li>Eine Figurenkonstellation zeigt, wie Figuren zueinander stehen.</li><li>Manche Figuren ändern sich im Lauf der Geschichte.</li><li>Jede Einordnung braucht einen Beleg aus dem Text.</li></ul>';
    return h + meld(m);
  }
  function zeichne() { g.links.innerHTML = links(); g.rechts.innerHTML = rechts(); }
  root.addEventListener('click', e => {
    const f = e.target.closest('[data-f]');
    if (f) { gew = f.dataset.f; m = null; zeichne(); return; }
    const r = e.target.closest('[data-r]');
    if (r && gew) {
      const fig = FIGUREN.find(x => x.n === gew);
      if (fig.r === r.dataset.r) { platz[gew] = fig.r; letzte = fig; gew = null; m = null; if (FIGUREN.every(x => platz[x.n])) { m = { ok: true, text: 'Das Mobile ist fertig. Theo hat viel mehr Helfer als Gegner!' }; g.sprich('Siehst du, wie das Mobile kippt?', 'fertig'); } }
      else m = { ok: false, text: fig.r === 'b' ? 'Denk an den Anfang und an das Ende der Begegnung.' : 'Erinnere dich: Was tut diese Figur in der Geschichte?' };
      zeichne(); return;
    }
    const b = e.target.closest('[data-a]');
    if (b?.dataset.a === 'neu') { neu(); zeichne(); g.sprich('Ein neues Mobile.'); }
  });
  neu(); zeichne(); g.sprich('Häng die Figuren an das Mobile.');
}

/* =====================================================================
   Lese-Rabenrat: reziprokes Lesen
   ===================================================================== */
const ROLLEN = [
  { n: 'Frage-Rabe', e: '❓', f: '#2f63c9', auf: 'Stellt Fragen zum Abschnitt, die die anderen beantworten.', hilfen: ['Wer …?', 'Warum …?', 'Was wäre, wenn …?', 'Wie fühlt sich … ?'] },
  { n: 'Zusammenfasser', e: '🧃', f: '#e8590c', auf: 'Fasst den Abschnitt in zwei bis drei Sätzen zusammen.', hilfen: ['In diesem Abschnitt geht es um …', 'Zuerst … dann … am Ende …', 'Das Wichtigste ist …'] },
  { n: 'Nebel-Lichter', e: '🔎', f: '#13a3a8', auf: 'Findet schwierige Wörter oder Stellen und klärt sie mit der Gruppe.', hilfen: ['Ich verstehe das Wort … nicht.', 'Der Satz davor sagt …', 'Ich glaube, das bedeutet …'] },
  { n: 'Vorhersager', e: '🪧', f: '#7a3cc2', auf: 'Vermutet, wie es weitergeht, und begründet mit dem Text.', hilfen: ['Ich vermute, dass …', 'weil im Text steht …', 'Vielleicht passiert gleich …'] },
];
const RR = 'ab-theo-rabenrat';
export function starteRabenrat(root) {
  stil('rrt-stil', BASIS + `.rrt-karten { display: grid; grid-template-columns: repeat(auto-fill, minmax(13rem, 1fr)); gap: .6rem; }
.rrt-karte { border-radius: 14px; padding: .7rem .8rem; color: #fff; }
.rrt-karte h3 { margin: 0 0 .2rem; font: 800 1.15rem var(--titel); }
.rrt-karte .name { font: 800 1.05rem var(--schrift); background: rgba(255,255,255,.25); border-radius: 99px; padding: .1rem .6rem; display: inline-block; margin-bottom: .3rem; }
.rrt-karte ul { margin: .3rem 0 0; padding-left: 1.1rem; font: 600 .92rem/1.4 var(--schrift); }
.rrt-namen { display: grid; grid-template-columns: 1fr 1fr; gap: .4rem; }
.rrt-namen input { font: 700 1rem var(--schrift); padding: .35rem .5rem; border: 2px solid var(--rand); border-radius: 10px; }`);
  let kap = 0, abschnitt = 0, namen, versatz = 0;
  const g = geruest(root, { etikett: 'Lesen mit Theo', titel: 'Der Lese-Rabenrat', knoepfe: '' });
  namen = laden(RR, ['', '', '', '']);
  const abschnitte = () => { const t = kapText(kap), r = []; for (let i = 0; i < t.length; i += 3) r.push(t.slice(i, i + 3)); return r; };
  function links() {
    const ab = abschnitte();
    return `<p class="wk-aufgabe">Lest den Abschnitt still. Dann übernimmt jeder seine Rolle. Nach jedem Abschnitt wandern die Rollenkarten weiter.</p>
      <div class="wt-text">${ab[abschnitt].map(t => `<p style="margin:.3rem 0">${ESC(t)}</p>`).join('')}</div>${quelle(kap)}
      <div class="wk-wahl" style="justify-content:center"><button type="button" class="kn-gross" data-a="zurueck" ${abschnitt === 0 ? 'disabled' : ''}>◀ voriger</button><span class="leise" style="align-self:center">Abschnitt ${abschnitt + 1} von ${ab.length}</span><button type="button" class="kn-gross kn-haupt" data-a="weiter" ${abschnitt + 1 >= ab.length ? 'disabled' : ''}>nächster Abschnitt – Rollen weiter ▶</button></div>
      <div class="rrt-karten">${ROLLEN.map((r, i) => { const n = namen[(i + versatz) % 4]; return `<div class="rrt-karte" style="background:${r.f}"><span class="name">${ESC(n || `Kind ${(i + versatz) % 4 + 1}`)}</span><h3>${r.e} ${r.n}</h3><div>${r.auf}</div><ul>${r.hilfen.map(x => `<li>${ESC(x)}</li>`).join('')}</ul></div>`; }).join('')}</div>`;
  }
  function rechts() {
    return `<h2 class="bereich-titel">Kapitel</h2>${kapWahl(kap)}<h2 class="bereich-titel" style="margin-top:1rem">Unsere Gruppe</h2><div class="rrt-namen">${namen.map((n, i) => `<input data-n="${i}" value="${ESC(n)}" placeholder="Name ${i + 1}" aria-label="Name ${i + 1}" maxlength="20">`).join('')}</div>
      <ul class="sg-merke"><li>Erst still lesen, dann sprechen.</li><li>Jede Rolle kommt dran – in der Reihenfolge Frage-Rabe, Nebel-Lichter, Zusammenfasser, Vorhersager.</li><li>Die Namen bleiben nur auf diesem Gerät gespeichert.</li></ul>`;
  }
  function zeichne() { g.links.innerHTML = links(); g.rechts.innerHTML = rechts(); }
  root.addEventListener('change', e => { if (e.target.matches('[data-kap]')) { kap = Number(e.target.value); abschnitt = 0; versatz = 0; zeichne(); } });
  root.addEventListener('input', e => { if (e.target.matches('[data-n]')) { namen[Number(e.target.dataset.n)] = e.target.value; sichern(RR, namen); g.links.innerHTML = links(); } });
  root.addEventListener('click', e => {
    const b = e.target.closest('[data-a]');
    if (!b) return;
    if (b.dataset.a === 'weiter') { abschnitt++; versatz = (versatz + 1) % 4; g.links.innerHTML = links(); g.sprich('Rollen weitergeben!'); }
    if (b.dataset.a === 'zurueck') { abschnitt--; versatz = (versatz + 3) % 4; g.links.innerHTML = links(); }
  });
  zeichne(); g.sprich('Der Rabenrat tagt: Lest den ersten Abschnitt.');
}
