/* Deutsch: Lesen mit Theo – Lesekompetenz mit dem Buch „Der kleine Rabe Theo“ (Klasse 5/6).
   Fünf Bausteine, alle mit demselben Buchtext (theo-buch.js) und den Buchbildern (theo/01.jpg …):
   – starteTheoBuch      „Das Buch lesen“: Kapitel lesen. Kopfkino: Die Bilder sind zugedeckt – erst Bild im Kopf, dann aufdecken.
                          Leselineal (ein Absatz hell, der Rest blass) und Vorlesen über die Sprachausgabe des Geräts.
   – starteTheoFluss     „Lautlese-Training“ (Leseflüssigkeit, wiederholtes Lautlesen): Abschnitt dreimal laut lesen,
                          Stoppuhr, Wörter pro Minute als wachsende Säulen.
   – starteTheoDetektiv  „Lesedetektiv“: Fragen zum Kapitel. Antwort wählen UND die Textstelle antippen, die es beweist
                          (Informationen finden · Warum-Fragen/Schlussfolgern · Wörter aus dem Zusammenhang klären).
   – starteTheoPfad      „Geschichtenpfad“: Fünf Ereignisse eines Kapitels auf die Stationen eines Waldwegs legen; Theo fliegt mit.
   – starteTheoFiguren   „Figuren und Gefühle“: Wer sagt das? (Figurenkarten) · Wie fühlt sich Theo? (Gefühl wählen, Beleg antippen,
                          Punkt auf der Gefühlskurve durch das ganze Buch).
   Die Gestaltung (CSS) bringt der Baustein selbst mit (Kürzel rb-). */

import { geruest, mischen, ESC, flip } from './geruest.js';
import { KAPITEL } from './theo-buch.js';

/* ---------- Hilfen ---------- */
const kurz = t => t.replace(/ – .*/, '');
const kapitelTitel = i => `${i + 1}. ${KAPITEL[i].titel}`;
const texte = i => KAPITEL[i].teile.filter(t => t.text).map(t => t.text);
/* Absatz in Sätze zerlegen (Anführungszeichen bleiben beim Satz) */
const saetze = abs => abs.match(/[^.!?…]+(?:[.!?…]+[“"]?(?:,? ?„?[a-zäöüß][^.!?…]*[.!?…]+[“"]?)*)|[^.!?…]+$/g)?.map(s => s.trim()).filter(Boolean) ?? [abs];
const woerter = t => t.split(/\s+/).filter(w => /[A-Za-zÄÖÜäöüß]/.test(w)).length;
const lager = {
  lies(k, d) { try { return JSON.parse(localStorage.getItem('ab-theo-' + k)) ?? d; } catch { return d; } },
  schreib(k, v) { try { localStorage.setItem('ab-theo-' + k, JSON.stringify(v)); } catch { /* ohne Speicher weiter */ } },
};
function stimme(text, rate = 0.9) {
  if (!('speechSynthesis' in window)) return false;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'de-DE'; u.rate = rate;
  const v = speechSynthesis.getVoices().find(x => x.lang?.startsWith('de'));
  if (v) u.voice = v;
  speechSynthesis.speak(u);
  return true;
}
const kapitelWahl = (akt, attr = 'kap') => `<label class="rb-kapwahl"><span>Kapitel</span><select data-${attr}>${KAPITEL.map((k, i) => `<option value="${i}"${i === akt ? ' selected' : ''}>${ESC(kapitelTitel(i))}</option>`).join('')}</select></label>`;

const STIL = `
.rb-kapwahl { display: flex; align-items: center; gap: .5rem; font: 700 1rem var(--schrift); margin: 0 0 .8rem; flex-wrap: wrap; }
.rb-kapwahl select { font: 700 1.05rem var(--schrift); padding: .45rem .6rem; border-radius: 10px; border: 2px solid var(--rand); background: var(--flaeche); color: var(--text); max-width: 100%; }
.rb-buch { max-width: 40rem; }
.rb-buch h3 { font: 800 1.5rem/1.2 var(--titel); margin: .2rem 0 .8rem; }
.rb-abs { font: 500 1.28rem/1.65 var(--schrift); margin: 0 0 .9rem; padding: .35rem .6rem; border-radius: 10px; transition: opacity .3s, background .3s; cursor: pointer; }
.rb-lineal .rb-abs { opacity: .28; }
.rb-lineal .rb-abs.an { opacity: 1; background: #fff6d6; color: #2b2200; box-shadow: 0 0 0 3px #f2b72e; }
.rb-bild { position: relative; margin: .4rem auto 1.1rem; max-width: 22rem; border-radius: 16px; overflow: hidden; aspect-ratio: 2 / 3; background: #1f3a2a; }
.rb-bild img { width: 100%; height: 100%; object-fit: cover; display: block; transition: filter .6s, transform .6s; }
.rb-bild.zu img { filter: blur(22px) brightness(.55); transform: scale(1.08); }
.rb-deckel { position: absolute; inset: 0; display: grid; place-items: center; text-align: center; padding: 1.2rem; color: #fff; font: 700 1.1rem/1.35 var(--schrift); background: none; border: 0; cursor: pointer; }
.rb-deckel b { display: block; font: 800 1.4rem var(--titel); margin-bottom: .4rem; }
.rb-schalter { display: flex; flex-wrap: wrap; gap: .5rem; margin: .5rem 0; }
.rb-schalter .kn-gross.an { border-color: var(--akzent); background: var(--info-sanft); }
.rb-passage { font: 500 1.35rem/1.7 var(--schrift); background: var(--flaeche); border: 2px solid var(--rand); border-radius: 14px; padding: .9rem 1.1rem; }
.rb-uhr { font: 800 2.6rem/1 var(--titel); font-variant-numeric: tabular-nums; margin: .4rem 0; }
.rb-saeulen { display: flex; align-items: flex-end; gap: .8rem; height: 11rem; padding: .5rem .2rem 0; border-bottom: 3px solid var(--rand); margin: .6rem 0 .3rem; }
.rb-saeule { flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: flex-end; height: 100%; }
.rb-saeule span { width: 100%; max-width: 4rem; border-radius: 10px 10px 0 0; background: linear-gradient(#4cd387, #23935a); transition: height .8s cubic-bezier(.3,1.3,.5,1); }
.rb-saeule b { font: 800 1rem var(--titel); margin-bottom: .2rem; }
.rb-saeulen-lab { display: flex; gap: .8rem; } .rb-saeulen-lab span { flex: 1; text-align: center; font: 700 .9rem var(--schrift); color: var(--leise); }
.rb-satz { cursor: pointer; border-radius: 6px; padding: .05rem .1rem; transition: background .2s; }
.rb-satz:hover { background: var(--info-sanft); }
.rb-satz.beleg { background: #ffe58a; color: #2b2200; box-shadow: 0 0 0 2px #f2b72e; }
.rb-satz.falsch { background: var(--schlecht-sanft); }
.rb-text { font: 500 1.15rem/1.65 var(--schrift); background: var(--flaeche); border: 2px solid var(--rand); border-radius: 14px; padding: .8rem 1rem; max-height: 34rem; overflow: auto; }
.rb-text p { margin: 0 0 .7rem; }
.rb-frage { font: 800 1.25rem/1.35 var(--titel); margin: .2rem 0 .6rem; }
.rb-art { display: inline-block; font: 800 .78rem var(--schrift); text-transform: uppercase; letter-spacing: .04em; padding: .15rem .5rem; border-radius: 6px; color: #fff; background: var(--f); margin-bottom: .4rem; }
.rb-opts { display: grid; gap: .45rem; margin: .4rem 0 .8rem; }
.rb-opt { text-align: left; font: 600 1.05rem/1.35 var(--schrift); padding: .6rem .8rem; border-radius: 12px; border: 3px solid var(--rand); background: var(--flaeche); color: var(--text); cursor: pointer; }
.rb-opt.an { border-color: var(--akzent); background: var(--info-sanft); }
.rb-opt.falsch { border-color: var(--schlecht); background: var(--schlecht-sanft); }
.rb-opt.richtig { border-color: var(--gut); background: var(--gut-sanft); }
.rb-schritte { display: flex; gap: .4rem; margin: .4rem 0 .7rem; flex-wrap: wrap; }
.rb-schritte span { font: 700 .85rem var(--schrift); padding: .2rem .55rem; border-radius: 99px; background: var(--flaeche-2); color: var(--leise); }
.rb-schritte span.ok { background: var(--gut-sanft); color: var(--gut); }
.rb-pfad { display: block; width: 100%; height: auto; max-width: 44rem; }
.rb-stationen { display: grid; gap: .45rem; margin: .5rem 0 .8rem; }
.rb-station { display: grid; grid-template-columns: 2.2rem 1fr; gap: .6rem; align-items: center; text-align: left; font: 600 1.05rem/1.3 var(--schrift); color: var(--text);
  background: var(--flaeche); border: 3px dashed var(--rand); border-radius: 12px; padding: .45rem .6rem; min-height: 3rem; cursor: pointer; }
.rb-station .nr { display: grid; place-items: center; width: 2.2rem; height: 2.2rem; border-radius: 50%; background: #2a9d5c; color: #fff; font: 800 1.05rem var(--titel); }
.rb-station.an { border-style: solid; border-color: var(--akzent); }
.rb-station.voll { border-style: solid; border-color: var(--gut); background: var(--gut-sanft); cursor: default; }
.rb-station.falsch { border-style: solid; border-color: var(--schlecht); animation: wackeln .35s; }
.rb-karten { display: grid; gap: .45rem; }
.rb-karte { text-align: left; font: 600 1.05rem/1.35 var(--schrift); padding: .55rem .8rem; border-radius: 12px; border: 3px solid var(--rand); background: var(--flaeche); color: var(--text); cursor: pointer; box-shadow: 0 3px 0 var(--rand); }
.rb-karte.gewaehlt { border-color: var(--akzent); background: var(--info-sanft); transform: translateY(-2px); }
.rb-flieger { transition: transform .9s cubic-bezier(.4,0,.2,1); }
.rb-zitat { font: 600 1.45rem/1.5 var(--schrift); background: #fff8e6; color: #3a2c00; border-left: 8px solid #f2b72e; border-radius: 12px; padding: .9rem 1.1rem; margin: 0 0 .5rem; }
.rb-quelle { color: var(--leise); font: 600 .95rem var(--schrift); margin: 0 0 1rem; }
.rb-figuren { display: grid; grid-template-columns: repeat(auto-fill, minmax(8.5rem, 1fr)); gap: .55rem; }
.rb-figur { display: flex; flex-direction: column; align-items: center; gap: .25rem; padding: .6rem .4rem; border-radius: 14px; border: 3px solid var(--rand); background: var(--flaeche); color: var(--text); cursor: pointer; font: 700 1rem/1.2 var(--schrift); text-align: center; }
.rb-figur small { font: 600 .8rem var(--schrift); color: var(--leise); }
.rb-figur .kopf { width: 3.2rem; height: 3.2rem; border-radius: 50%; display: grid; place-items: center; color: #fff; font: 800 1.4rem var(--titel); background: var(--f); }
.rb-figur.falsch { border-color: var(--schlecht); background: var(--schlecht-sanft); }
.rb-figur.richtig { border-color: var(--gut); background: var(--gut-sanft); }
.rb-gefuehle { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: .45rem; margin: .5rem 0; }
.rb-gefuehl { display: flex; flex-direction: column; align-items: center; gap: .2rem; padding: .5rem .3rem; border-radius: 14px; border: 3px solid var(--rand); background: var(--flaeche); color: var(--text); cursor: pointer; font: 700 .98rem var(--schrift); }
.rb-gefuehl .ges { font-size: 2rem; line-height: 1; }
.rb-gefuehl.an { border-color: var(--akzent); background: var(--info-sanft); }
.rb-gefuehl.falsch { border-color: var(--schlecht); background: var(--schlecht-sanft); }
.rb-gefuehl.richtig { border-color: var(--gut); background: var(--gut-sanft); }
.rb-kurve { display: block; width: 100%; height: auto; background: var(--flaeche); border: 2px solid var(--rand); border-radius: 14px; margin-top: .4rem; }
.rb-kurve text { font: 700 12px var(--schrift); fill: var(--leise); }
@media (max-width: 640px) { .rb-gefuehle { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
`;
function stil() { if (!document.getElementById('rb-stil')) document.head.insertAdjacentHTML('beforeend', `<style id="rb-stil">${STIL}</style>`); }

/* ======================================================================
   1. Das Buch lesen (Kopfkino, Leselineal, Vorlesen)
   ====================================================================== */
export function starteTheoBuch(root) {
  stil();
  let kap = lager.lies('kapitel', 0), offen = new Set(), lineal = false, aktiv = 0;
  const kannSprechen = 'speechSynthesis' in window;
  const g = geruest(root, {
    etikett: 'Lesen mit Theo', titel: 'Das Buch lesen',
    knoepfe: `<button type="button" class="kn-gross kn-leise" data-rb="zurueck">◀ Kapitel</button><button type="button" class="kn-gross kn-leise" data-rb="vor">Kapitel ▶</button>`,
  });

  function links() {
    let n = 0, h = `${kapitelWahl(kap)}<div class="rb-buch${lineal ? ' rb-lineal' : ''}"><h3>${ESC(kapitelTitel(kap))}</h3>`;
    KAPITEL[kap].teile.forEach((t, i) => {
      if (t.text) { const a = n++; h += `<p class="rb-abs${a === aktiv ? ' an' : ''}" data-abs="${a}">${ESC(t.text)}</p>`; }
      else {
        const zu = !offen.has(i);
        h += `<figure class="rb-bild${zu ? ' zu' : ''}"><img src="theo/${t.bild}" alt="Bild aus dem Buch" loading="lazy">
          ${zu ? `<button type="button" class="rb-deckel" data-bild="${i}"><span><b>Kopfkino</b>Wie sieht es in deinem Kopf aus? Lies weiter – dann tippe, um das Bild aufzudecken.</span></button>` : ''}</figure>`;
      }
    });
    return h + '</div>';
  }
  function rechts() {
    return `<h2 class="bereich-titel">So liest du</h2>
      <ul class="sg-merke"><li><b>Kopfkino:</b> Stell dir beim Lesen vor, wie es aussieht. Erst dann deckst du das Bild auf: Passt es zu deinem Bild im Kopf?</li>
      <li><b>Leselineal:</b> Nur ein Absatz ist hell. Tippe den nächsten Absatz an, wenn du weiterliest.</li>
      ${kannSprechen ? '<li><b>Vorlesen:</b> Das iPad liest den hellen Absatz vor. Lies leise mit.</li>' : ''}</ul>
      <div class="rb-schalter"><button type="button" class="kn-gross${lineal ? ' an' : ''}" data-rb="lineal">📏 Leselineal ${lineal ? 'aus' : 'an'}</button>
        ${kannSprechen ? '<button type="button" class="kn-gross" data-rb="vorlesen">🔊 Absatz vorlesen</button>' : ''}
        <button type="button" class="kn-gross kn-leise" data-rb="alle">🖼 Alle Bilder aufdecken</button></div>
      <p class="leise">${woerter(texte(kap).join(' '))} Wörter · ${texte(kap).length} Absätze</p>`;
  }
  function zeichne() { g.links.innerHTML = links(); g.rechts.innerHTML = rechts(); }
  function wechsel(k) { kap = Math.max(0, Math.min(KAPITEL.length - 1, k)); lager.schreib('kapitel', kap); offen = new Set(); aktiv = 0; zeichne(); window.scrollTo?.({ top: 0 }); g.sprich(`Kapitel ${kap + 1}: ${KAPITEL[kap].titel}. Viel Spaß beim Lesen!`); }

  root.addEventListener('change', e => { if (e.target.matches('[data-kap]')) wechsel(Number(e.target.value)); });
  root.addEventListener('click', e => {
    const d = e.target.closest('[data-bild]');
    if (d) { const i = Number(d.dataset.bild); const fig = d.closest('.rb-bild'); fig.classList.remove('zu'); d.remove(); offen.add(i); g.sprich('Vergleiche: Was ist so wie in deinem Kopfkino – und was ist anders?'); return; }
    const a = e.target.closest('[data-abs]');
    if (a) { aktiv = Number(a.dataset.abs); root.querySelectorAll('.rb-abs').forEach(x => x.classList.toggle('an', Number(x.dataset.abs) === aktiv)); return; }
    const k = e.target.closest('[data-rb]');
    if (!k) return;
    const w = k.dataset.rb;
    if (w === 'vor') wechsel(kap + 1);
    if (w === 'zurueck') wechsel(kap - 1);
    if (w === 'lineal') { lineal = !lineal; zeichne(); }
    if (w === 'alle') { KAPITEL[kap].teile.forEach((t, i) => { if (t.bild) offen.add(i); }); zeichne(); }
    if (w === 'vorlesen') stimme(texte(kap)[aktiv] ?? '');
  });
  zeichne();
  g.sprich('Lies das Kapitel. Die Bilder sind zugedeckt – mach dir zuerst selbst ein Bild im Kopf.');
}

/* ======================================================================
   2. Lautlese-Training (wiederholtes Lautlesen)
   ====================================================================== */
export function starteTheoFluss(root) {
  stil();
  /* Abschnitte: Absätze mit 45–130 Wörtern, sonst zwei Absätze zusammen */
  const ABSCHNITTE = [];
  KAPITEL.forEach((k, ki) => {
    let puffer = [];
    texte(ki).forEach(t => {
      puffer.push(t);
      const n = woerter(puffer.join(' '));
      if (n >= 45) { ABSCHNITTE.push({ ki, text: puffer.join('\n'), n }); puffer = []; }
    });
    if (puffer.length && ABSCHNITTE.length) { const l = ABSCHNITTE[ABSCHNITTE.length - 1]; if (l.ki === ki && l.n + woerter(puffer.join(' ')) <= 140) { l.text += '\n' + puffer.join('\n'); l.n = woerter(l.text); } }
  });
  let kap = 0, nr = 0, laeuft = false, start = 0, takt = null, ergeb = [];
  const ab = () => ABSCHNITTE.filter(a => a.ki === kap);
  const schluessel = () => `fluss-${kap}-${nr}`;

  const g = geruest(root, {
    etikett: 'Lesen mit Theo', titel: 'Lautlese-Training',
    knoepfe: `<button type="button" class="kn-gross kn-tipp" data-rb="tipp"><span aria-hidden="true">?</span> Tipp</button>`,
  });

  const zeit = ms => { const s = Math.floor(ms / 1000); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
  function links() {
    const a = ab()[nr];
    return `${kapitelWahl(kap)}
      <div class="rb-schalter">${ab().map((x, i) => `<button type="button" class="kn-gross${i === nr ? ' an' : ''}" data-abschnitt="${i}">Abschnitt ${i + 1}</button>`).join('')}</div>
      <div class="rb-passage">${a.text.split('\n').map(t => `<p style="margin:0 0 .6rem">${ESC(t)}</p>`).join('')}</div>
      <p class="leise">${a.n} Wörter</p>`;
  }
  function rechts() {
    const max = Math.max(150, ...ergeb);
    const s = [0, 1, 2].map(i => { const w = ergeb[i]; return `<div class="rb-saeule">${w ? `<b>${w}</b><span style="height:${Math.round(w / max * 100)}%"></span>` : '<span style="height:0"></span>'}</div>`; }).join('');
    let fazit = '';
    if (ergeb.length >= 2) {
      const d = ergeb[ergeb.length - 1] - ergeb[0];
      fazit = d > 0 ? `<p class="tb-antwort gut">Vom 1. zum ${ergeb.length}. Mal: ${d} Wörter pro Minute mehr. Übung wirkt!</p>` : '<p class="tb-antwort schlecht">Noch nicht schneller – lies den Abschnitt einmal leise und probiere es dann noch einmal.</p>';
    }
    return `<h2 class="bereich-titel">Dreimal laut lesen</h2>
      <ol class="sg-merke"><li>Lies den Abschnitt <b>laut</b> – am besten einem Lesepartner vor.</li><li>Starte die Uhr, wenn du beginnst, und stoppe sie am Ende.</li><li>Lies denselben Abschnitt dreimal. Achte auf Betonung und Pausen, nicht nur aufs Tempo.</li></ol>
      <div class="rb-uhr" aria-live="off">${zeit(laeuft ? Date.now() - start : 0)}</div>
      <div class="gs-pruef">${laeuft ? '<button type="button" class="kn-gross kn-haupt" data-rb="stopp">■ Stopp</button>' : `<button type="button" class="kn-gross kn-haupt" data-rb="start" ${ergeb.length >= 3 ? 'disabled' : ''}>▶ ${ergeb.length + 1}. Mal lesen</button>`}
        <button type="button" class="kn-gross kn-leise" data-rb="neu">↺ Von vorn</button></div>
      <p class="zw-h" style="margin-top:.8rem">Wörter pro Minute</p>
      <div class="rb-saeulen">${s}</div><div class="rb-saeulen-lab"><span>1. Mal</span><span>2. Mal</span><span>3. Mal</span></div>${fazit}`;
  }
  function zeichne() { g.links.innerHTML = links(); g.rechts.innerHTML = rechts(); }
  function laden() { ergeb = lager.lies(schluessel(), []); }
  function stopp() {
    clearInterval(takt); laeuft = false;
    const min = (Date.now() - start) / 60000;
    if (min < 0.1) { g.sprich('Das ging zu schnell – hast du wirklich den ganzen Abschnitt gelesen?', 'tipp'); zeichne(); return; }
    ergeb.push(Math.round(ab()[nr].n / min)); lager.schreib(schluessel(), ergeb);
    zeichne();
    if (ergeb[ergeb.length - 1] > 300) { g.sprich('So schnell? Beim lauten Lesen kommt es auf deutliches, betontes Lesen an – nicht nur aufs Tempo.', 'tipp'); return; }
    g.sprich(ergeb.length === 3 ? 'Dreimal gelesen! Vergleiche die Säulen.' : 'Gut! Lies den Abschnitt gleich noch einmal.', ergeb.length === 3 ? 'fertig' : 'info');
  }
  root.addEventListener('change', e => { if (e.target.matches('[data-kap]')) { clearInterval(takt); laeuft = false; kap = Number(e.target.value); nr = 0; laden(); zeichne(); } });
  root.addEventListener('click', e => {
    const a = e.target.closest('[data-abschnitt]');
    if (a && !laeuft) { nr = Number(a.dataset.abschnitt); laden(); zeichne(); return; }
    const k = e.target.closest('[data-rb]');
    if (!k) return;
    const w = k.dataset.rb;
    if (w === 'start') { laeuft = true; start = Date.now(); zeichne(); takt = setInterval(() => { const u = root.querySelector('.rb-uhr'); if (u) u.textContent = zeit(Date.now() - start); else clearInterval(takt); }, 250); }
    if (w === 'stopp') stopp();
    if (w === 'neu') { clearInterval(takt); laeuft = false; ergeb = []; lager.schreib(schluessel(), ergeb); zeichne(); }
    if (w === 'tipp') g.sprich('Lies so, als würdest du jemandem eine spannende Geschichte erzählen: Pausen bei Punkten, Stimme verstellen bei der wörtlichen Rede.', 'tipp');
  });
  laden(); zeichne();
  g.sprich('Wähle einen Abschnitt und lies ihn dreimal laut. Die Säulen zeigen, wie dein Lesen flüssiger wird.');
}

/* ======================================================================
   3. Lesedetektiv: Antwort + Textbeleg
   ====================================================================== */
/* art: finden (Information steht im Text) · warum (Schlussfolgern) · wort (Wort aus dem Zusammenhang)
   opts: Antworten, die erste ist richtig (wird gemischt) – fehlt bei „finden“: dort ist die Antwort die Textstelle selbst.
   beleg: Teil des Satzes, der die Antwort beweist. */
const FRAGEN = [
  [{ art: 'finden', f: 'Wo lag das Nest mit den drei Eiern?', beleg: 'hoch oben in einer alten Eiche' },
   { art: 'warum', f: 'Warum war Theo allein im Nest, als er schlüpfte?', opts: ['Seine Eltern suchten gerade Nahrung.', 'Seine Eltern hatten ihn vergessen.', 'Seine Eltern schliefen auf einem anderen Baum.'], beleg: 'Seine Eltern waren gerade unterwegs' },
   { art: 'wort', f: 'Seine ersten Flügelschläge waren „unkoordiniert“. Was heißt das hier?', opts: ['noch ungeschickt und durcheinander', 'sehr schnell und kräftig', 'ganz leise'], beleg: 'unkoordiniert' }],
  [{ art: 'finden', f: 'Woher kam das Funkeln im Wald?', beleg: 'Es schien von einem kleinen Bach zu kommen' },
   { art: 'warum', f: 'Warum hilft Theo dem Eichhörnchen?', opts: ['Dann darf er den Funkelstein behalten.', 'Die Elster hat sein eigenes Nest geplündert.', 'Seine Eltern haben es ihm befohlen.'], beleg: 'kannst du den Funkelstein behalten' },
   { art: 'warum', f: 'Wie holen die beiden die Nüsse zurück?', opts: ['Theo lenkt die Elster ab, das Eichhörnchen holt die Nüsse.', 'Sie kämpfen mit der Elster.', 'Die Elster gibt die Nüsse freiwillig zurück.'], beleg: 'Du lenkst sie ab' },
   { art: 'wort', f: 'Das Versteck wurde „geplündert“. Was bedeutet das?', opts: ['ausgeraubt, leer geräumt', 'repariert', 'gut versteckt'], beleg: 'geplündert' }],
  [{ art: 'finden', f: 'Was sieht Theo im glasklaren Wasser?', beleg: 'sein eigenes Spiegelbild' },
   { art: 'warum', f: 'Warum springt Theo erschrocken zurück?', opts: ['Er schnappt nach seinem Spiegelbild und das Wasser schlägt Wellen.', 'Ein Frosch springt ihn an.', 'Das Wasser ist eiskalt.'], beleg: 'sprang erschrocken zurück' },
   { art: 'wort', f: 'Der Wald hatte sich in eine „glitzernde Oase“ verwandelt. Was ist hier gemeint?', opts: ['ein schöner, erfrischender Ort', 'eine trockene Wüste', 'ein gefährlicher Sumpf'], beleg: 'Oase' }],
  [{ art: 'finden', f: 'Woran erkennt Theo im Sturm, wo er ist?', beleg: 'den hohen Tannen am Waldrand' },
   { art: 'warum', f: 'Warum findet Theo im Sturm den Weg nach Hause?', opts: ['Er bleibt ruhig und sucht Orientierungspunkte.', 'Seine Eltern holen ihn ab.', 'Der Sturm hört plötzlich auf.'], beleg: 'Bleib ruhig, und vertrau auf deine Flügel' },
   { art: 'wort', f: 'Theo sah „die vertraute Silhouette der großen Eiche“. Was ist eine Silhouette?', opts: ['der dunkle Umriss von etwas', 'ein lautes Geräusch', 'ein Vogelnest'], beleg: 'Silhouette' }],
  [{ art: 'finden', f: 'Was ist mit Lenis Nest passiert?', beleg: 'der Wind hat es heruntergeweht' },
   { art: 'warum', f: 'Warum bringt Theo Leni zu seiner Familie?', opts: ['Sie kann noch nicht richtig fliegen und braucht Hilfe.', 'Leni möchte Theos Eltern kennenlernen.', 'Theo will mit seinem großen Nest angeben.'], beleg: 'Ich kann noch nicht richtig fliegen' },
   { art: 'warum', f: 'Warum bleibt Leni am Ende in Theos Nähe?', opts: ['Theo ist ihr bester Freund geworden.', 'Sie kann nie wieder fliegen.', 'Theos Eltern befehlen es ihr.'], beleg: 'Du bist mein bester Freund' }],
  [{ art: 'finden', f: 'Wie sieht der Adler aus?', beleg: 'mit scharfen Krallen und leuchtenden Augen' },
   { art: 'warum', f: 'Warum kann der Adler die beiden nicht fangen?', opts: ['Er ist zu groß für das enge Geäst.', 'Theo kämpft ihn in die Flucht.', 'Leni ruft andere Vögel zu Hilfe.'], beleg: 'zu groß, um durch das enge Geäst' },
   { art: 'warum', f: '„Aber er konnte schlau sein.“ – Was ist damit gemeint?', opts: ['Kämpfen kann Theo nicht, aber er hat eine gute Idee.', 'Theo ist schlauer als Leni.', 'Theo will den Adler austricksen und angreifen.'], beleg: 'Aber er konnte schlau sein' }],
  [{ art: 'finden', f: 'Welche Farben haben die drei Katzen?', beleg: 'eine schwarze, eine graue und eine getigerte' },
   { art: 'warum', f: 'Wie heißt die schwarze Katze?', opts: ['Leo', 'Karl', 'Bruno'], beleg: 'das hier ist Leo' },
   { art: 'warum', f: 'Warum haben die Katzen Theo erwartet?', opts: ['Sie spüren, dass Theo besonders ist.', 'Theo hat sich mit ihnen verabredet.', 'Sie wollen Theo fangen.'], beleg: 'Weil du besonders bist' },
   { art: 'wort', f: 'Theo soll „auf seine Intuition vertrauen“. Was ist Intuition?', opts: ['ein Gefühl, was richtig ist – ohne lange nachzudenken', 'ein Zaubertrank', 'eine Landkarte des Waldes'], beleg: 'Intuition' }],
  [{ art: 'finden', f: 'Welche Augenfarbe hat Hannah?', beleg: 'goldbraunen Augen' },
   { art: 'warum', f: 'Warum soll Hannah ihr Nest nicht auf diesem Ast bauen?', opts: ['Der Ast ist zu dünn – bei Sturm könnte das Nest herunterfallen.', 'Auf dem Ast wohnt schon ein Adler.', 'Der Ast ist zu weit weg von Theos Eltern.'], beleg: 'Der ist zu dünn' },
   { art: 'warum', f: 'Warum sagt Hannah: „Du kennst dich wirklich gut aus, oder?“', opts: ['Theo weiß, wo ein Nest sicher ist.', 'Theo hat ihr den Weg zum Bach gezeigt.', 'Theo kennt alle Katzen im Wald.'], beleg: 'Ich kenne einen viel besseren Platz' }],
  [{ art: 'finden', f: 'Wo bauen Theo und Hannah ihr Nest?', beleg: 'hoch oben in einer starken Eiche' },
   { art: 'finden', f: 'Woran erinnert sich Theo, als die Eier Risse bekommen?', beleg: 'erinnerte er sich an den Tag' },
   { art: 'warum', f: 'Was hat sich für Theo seit dem Anfang des Buches verändert?', opts: ['Früher war er selbst das Küken, jetzt ist er Vater.', 'Früher konnte er fliegen, jetzt nicht mehr.', 'Früher wohnte er in einer Kastanie, jetzt in einer Eiche.'], beleg: 'Jetzt war er es, der als Vater' }],
];
const ARTEN = { finden: ['Finden', '#1f5fd1'], warum: ['Nachdenken', '#d7263d'], wort: ['Wort klären', '#8e44c9'] };

export function starteTheoDetektiv(root) {
  stil();
  let kap = 0, fi = 0, z;
  const g = geruest(root, {
    etikett: 'Lesen mit Theo', titel: 'Lesedetektiv',
    knoepfe: `<button type="button" class="kn-gross kn-tipp" data-rb="tipp"><span aria-hidden="true">?</span> Tipp</button>
      <button type="button" class="kn-gross kn-leise" data-rb="neu">＋ Nächste Frage</button>`,
  });
  const q = () => FRAGEN[kap][fi];
  function neu() { const f = q(); z = { opts: f.opts ? mischen(f.opts.map((t, i) => ({ t, ok: i === 0 }))) : null, wahl: null, falschOpt: [], belegOk: false, falschSatz: null }; }
  const fertig = () => (!z.opts || z.wahl?.ok) && z.belegOk;

  function links() {
    let s = 0;
    const absaetze = texte(kap).map(a => `<p>${saetze(a).map(t => { const i = s++; const ist = z.belegOk && t.includes(q().beleg); return `<span class="rb-satz${ist ? ' beleg' : ''}${z.falschSatz === i ? ' falsch' : ''}" data-satz="${i}">${ESC(t)}</span>`; }).join(' ')}</p>`).join('');
    return `${kapitelWahl(kap)}<div class="rb-text">${absaetze}</div>`;
  }
  function rechts() {
    const f = q(), [an, farbe] = ARTEN[f.art];
    let h = `<h2 class="bereich-titel">Frage ${fi + 1} von ${FRAGEN[kap].length}</h2><span class="rb-art" style="--f:${farbe}">${an}</span><p class="rb-frage">${ESC(f.f)}</p>`;
    if (z.opts) h += `<div class="rb-opts">${z.opts.map((o, i) => `<button type="button" class="rb-opt${z.wahl === o ? (o.ok ? ' richtig' : ' an') : ''}${z.falschOpt.includes(i) ? ' falsch' : ''}" data-opt="${i}" ${z.wahl?.ok ? 'disabled' : ''}>${ESC(o.t)}</button>`).join('')}</div>`;
    h += `<div class="rb-schritte">${z.opts ? `<span class="${z.wahl?.ok ? 'ok' : ''}">① Antwort ${z.wahl?.ok ? '✓' : ''}</span>` : ''}<span class="${z.belegOk ? 'ok' : ''}">${z.opts ? '②' : '①'} Textbeleg ${z.belegOk ? '✓' : ''}</span></div>`;
    h += `<p class="leise">${z.opts ? 'Wähle die Antwort. Tippe dann im Text den Satz an, der sie beweist.' : 'Tippe im Text den Satz an, in dem die Antwort steht.'}</p>`;
    if (fertig()) h += `<p class="tb-antwort gut">Fall gelöst! ${fi + 1 < FRAGEN[kap].length ? 'Weiter mit „Nächste Frage“.' : 'Alle Fragen zu diesem Kapitel geschafft.'}</p>`;
    return h;
  }
  function zeichne() { g.links.innerHTML = links(); g.rechts.innerHTML = rechts(); }
  function weiter() { if (fi + 1 < FRAGEN[kap].length) fi++; else { kap = (kap + 1) % KAPITEL.length; fi = 0; } neu(); zeichne(); g.sprich('Neue Frage – lies genau!'); }

  root.addEventListener('change', e => { if (e.target.matches('[data-kap]')) { kap = Number(e.target.value); fi = 0; neu(); zeichne(); } });
  root.addEventListener('click', e => {
    const o = e.target.closest('[data-opt]');
    if (o && !z.wahl?.ok) {
      const i = Number(o.dataset.opt), x = z.opts[i];
      if (x.ok) { z.wahl = x; g.sprich(z.belegOk ? 'Fall gelöst!' : 'Richtig! Jetzt der Beweis: Welcher Satz im Text zeigt das?', z.belegOk ? 'fertig' : 'info'); }
      else { if (!z.falschOpt.includes(i)) z.falschOpt.push(i); g.sprich('Steht das so im Text? Lies die Stelle noch einmal.', 'tipp'); }
      zeichne(); return;
    }
    const sz = e.target.closest('[data-satz]');
    if (sz && !z.belegOk) {
      if (sz.textContent.includes(q().beleg)) { z.belegOk = true; z.falschSatz = null; g.sprich(fertig() ? 'Fall gelöst – mit Beweis!' : 'Gute Stelle! Wähle jetzt noch die passende Antwort.', fertig() ? 'fertig' : 'info'); if (fertig()) root.querySelector('.tb-rechts')?.setAttribute('data-fertig', ''); }
      else { z.falschSatz = Number(sz.dataset.satz); g.sprich('Dieser Satz beweist es noch nicht. Suche weiter.', 'tipp'); }
      zeichne(); if (z.belegOk) root.querySelector('.rb-satz.beleg')?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      return;
    }
    const k = e.target.closest('[data-rb]');
    if (!k) return;
    if (k.dataset.rb === 'neu') weiter();
    if (k.dataset.rb === 'tipp') {
      const f = q();
      g.sprich(f.art === 'finden' ? 'Suche nach Schlüsselwörtern aus der Frage im Text.' : f.art === 'wort' ? `Suche das Wort „${f.beleg}“ im Text. Lies den ganzen Satz davor und danach – was passt?` : 'Die Antwort steht nicht wörtlich da. Denk mit: Was weißt du aus dem Text? Was folgt daraus?', 'tipp');
    }
  });
  neu(); zeichne();
  g.sprich('Lies das Kapitel wie ein Detektiv: Jede Antwort braucht einen Beweis aus dem Text.');
}

/* ======================================================================
   4. Geschichtenpfad: Ereignisse ordnen
   ====================================================================== */
const PFAD = [
  ['Theo schlüpft viel zu früh aus dem Ei.', 'Die Eltern kommen zurück und staunen.', 'Der Vater bringt Theo seinen ersten Wurm.', 'Theo schaut vom Nestrand auf den Wald.', 'Die Geschwister schlüpfen – Theo wird großer Bruder.'],
  ['Theo sieht unten im Wald etwas funkeln.', 'Theo flattert und hüpft bis auf den Boden.', 'Am Bach trifft Theo ein Eichhörnchen.', 'Theo lenkt die Elster ab.', 'Theo bringt den Funkelstein ins Nest.'],
  ['Nach dem Regen ist der Wald voller Pfützen.', 'Die Mutter schlägt Theo ein Bad vor.', 'Theo erschrickt vor seinem Spiegelbild.', 'Der Vater zeigt, wie man die Flügel wäscht.', 'Theo und ein Frosch springen zusammen in die Pfütze.'],
  ['Theo übt auf einem niedrigen Ast das Fliegen.', 'Theo fliegt zum ersten Mal über den Wald hinaus.', 'Ein Sturm treibt Theo von seiner Familie weg.', 'Theo erinnert sich an die Worte seines Vaters.', 'Theo landet zitternd, aber sicher im Nest.'],
  ['Theo hört ein Piepsen aus einem Strauch.', 'Leni erzählt, dass ihr Nest weggeweht wurde.', 'Theo trägt Leni auf seinem Rücken.', 'Theos Eltern kümmern sich um Leni.', 'Leni bleibt in Theos Nähe.'],
  ['Theo und Leni hören ein lautes Kreischen.', 'Ein Adler kommt auf sie zu.', 'Theo ruft: „Flieg nach unten!“', 'Der Adler gibt auf und zieht sich zurück.', 'Theo und Leni landen zitternd auf einem Ast.'],
  ['Theo und Leni entdecken eine verfallene Hütte.', 'Drei Katzen sprechen Theo an.', 'Die Katzen führen Theo zu einem uralten Baum.', 'Theo berührt den Baum und sieht Bilder vom Wald.', 'Die Katzen bringen Theo die Zeichen der Natur bei.'],
  ['Theo hört ein unbekanntes Krächzen.', 'Hannah verliert mit einem Zweig das Gleichgewicht.', 'Theo fängt Hannah mit seinen Flügeln auf.', 'Theo und Hannah bauen zusammen ein sicheres Nest.', 'Theo fragt Hannah, ob sie eine Familie gründen wollen.'],
  ['Theo erzählt seinen Eltern von seiner Entscheidung.', 'Theo und Hannah bauen ein großes Nest.', 'Drei Eier liegen im Nest.', 'Theo erinnert sich an seinen eigenen Schlupftag.', 'Das erste Küken schlüpft.'],
];
const STATIONEN = [[60, 200], [180, 120], [320, 170], [450, 90], [570, 150]];

export function starteTheoPfad(root) {
  stil();
  let kap = 0, karten, gelegt, gewaehlt, falsch, meldung;
  const g = geruest(root, {
    etikett: 'Lesen mit Theo', titel: 'Geschichtenpfad',
    knoepfe: `<button type="button" class="kn-gross kn-tipp" data-rb="tipp"><span aria-hidden="true">?</span> Tipp</button>
      <button type="button" class="kn-gross kn-leise" data-rb="neu">＋ Nächstes Kapitel</button>`,
  });
  function neu() { karten = mischen([0, 1, 2, 3, 4]); gelegt = [false, false, false, false, false]; gewaehlt = null; falsch = null; meldung = null; }
  const bis = () => { let n = -1; for (let i = 0; i < 5; i++) { if (gelegt[i]) n = i; else break; } return n; };

  function pfadSvg() {
    const d = 'M20 230 ' + STATIONEN.map(([x, y]) => `L${x} ${y}`).join(' ') + ' L640 120';
    let s = `<path d="${d}" fill="none" stroke="#c9a27a" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" opacity=".55"/>
      <path d="${d}" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="6 10" opacity=".8"/>`;
    [[30, 60], [260, 40], [520, 230], [620, 40], [120, 250]].forEach(([x, y]) => { s += `<path d="M${x} ${y + 40} l18 -40 l18 40z" fill="#2a9d5c" opacity=".55"/><rect x="${x + 15}" y="${y + 40}" width="6" height="10" fill="#8b5e34" opacity=".55"/>`; });
    STATIONEN.forEach(([x, y], i) => { s += `<circle cx="${x}" cy="${y}" r="17" fill="${gelegt[i] ? '#2a9d5c' : '#fff'}" stroke="#2a9d5c" stroke-width="4"/><text x="${x}" y="${y + 6}" text-anchor="middle" font-weight="800" font-size="17" fill="${gelegt[i] ? '#fff' : '#2a9d5c'}">${i + 1}</text>`; });
    const n = bis(), [fx, fy] = n >= 0 ? STATIONEN[n] : [20, 230];
    s += `<g class="rb-flieger" style="transform:translate(${fx - 22}px,${fy - 58}px)"><ellipse cx="22" cy="22" rx="16" ry="12" fill="#1b1b2b"/><circle cx="34" cy="14" r="9" fill="#1b1b2b"/>
      <circle cx="37" cy="12" r="3" fill="#fff"/><circle cx="38" cy="12" r="1.5" fill="#1b1b2b"/><path d="M42 15 l9 3 l-9 2z" fill="#f2b72e"/><path d="M14 18 q-14 -16 -10 2 q4 8 12 4z" fill="#2b2b40"/></g>`;
    return `<svg class="rb-pfad" viewBox="0 0 660 270" role="img" aria-label="Waldweg mit fünf Stationen">${s}</svg>`;
  }
  function links() {
    const rest = karten.filter(k => !gelegt[k]);
    return `${kapitelWahl(kap)}${pfadSvg()}
      <div class="rb-stationen">${PFAD[kap].map((t, i) => `<button type="button" class="rb-station${gelegt[i] ? ' voll' : falsch === i ? ' falsch' : gewaehlt !== null ? ' an' : ''}" data-station="${i}"><span class="nr">${i + 1}</span><span>${gelegt[i] ? ESC(t) : ''}</span></button>`).join('')}</div>
      <div class="rb-karten">${rest.map(k => `<button type="button" class="rb-karte${gewaehlt === k ? ' gewaehlt' : ''}" data-karte="${k}" data-id="p${k}">${ESC(PFAD[kap][k])}</button>`).join('')}</div>`;
  }
  function rechts() {
    let h = `<h2 class="bereich-titel">Was passiert zuerst?</h2><p>Theo fliegt den Waldweg entlang – aber nur, wenn die Ereignisse in der richtigen Reihenfolge liegen.</p>
      <p class="leise">Tippe eine Karte an und dann die Station. Unsicher? Lies im Kapitel nach (Baustein „Das Buch lesen“).</p>
      <p class="leise">Achte auf Signalwörter im Buch: <b>zuerst, eines Tages, plötzlich, doch dann, schließlich, von diesem Tag an</b>.</p>`;
    if (gelegt.every(Boolean)) h += `<p class="tb-antwort gut">Theo ist am Ziel! Erzähle das Kapitel jetzt mit diesen fünf Sätzen in eigenen Worten nach.</p>`;
    else if (meldung) h += `<p class="tb-antwort schlecht">${meldung}</p>`;
    return h;
  }
  function zeichne() { g.titel(`Geschichtenpfad: ${ESC(kurz(KAPITEL[kap].titel))}`); g.links.innerHTML = links(); g.rechts.innerHTML = rechts(); }
  function bewegeFlieger() {
    const alt = root.querySelector('.rb-flieger')?.style.transform;
    return () => { const f = root.querySelector('.rb-flieger'); if (f && alt) { const n = f.style.transform; f.style.transition = 'none'; f.style.transform = alt; void f.getBoundingClientRect(); f.style.transition = ''; f.style.transform = n; } };
  }
  root.addEventListener('change', e => { if (e.target.matches('[data-kap]')) { kap = Number(e.target.value); neu(); zeichne(); } });
  root.addEventListener('click', async e => {
    const k = e.target.closest('[data-karte]');
    if (k) { const n = Number(k.dataset.karte); gewaehlt = gewaehlt === n ? null : n; falsch = null; meldung = null; zeichne(); return; }
    const st = e.target.closest('[data-station]');
    if (st) {
      const i = Number(st.dataset.station);
      if (gelegt[i]) return;
      if (gewaehlt === null) { g.sprich('Tippe zuerst eine Karte an.', 'tipp'); return; }
      if (gewaehlt === i) {
        const nach = bewegeFlieger();
        gelegt[i] = true; gewaehlt = null; falsch = null; meldung = null;
        await flip(root, zeichne, 450); nach();
        if (gelegt.every(Boolean)) g.sprich('Der ganze Weg ist geschafft!', 'fertig');
      } else { falsch = i; meldung = gewaehlt < i ? 'Das passiert früher in der Geschichte.' : 'Das passiert später in der Geschichte.'; zeichne(); }
      return;
    }
    const b = e.target.closest('[data-rb]');
    if (!b) return;
    if (b.dataset.rb === 'neu') { kap = (kap + 1) % KAPITEL.length; neu(); zeichne(); g.sprich(`Kapitel ${kap + 1}: Lege die Ereignisse in die richtige Reihenfolge.`); }
    if (b.dataset.rb === 'tipp') g.sprich('Suche zuerst den Anfang und das Ende des Kapitels. Dann frag dich bei jeder Karte: Was musste vorher passieren?', 'tipp');
  });
  neu(); zeichne();
  g.sprich('Lege die Ereignisse des Kapitels der Reihe nach auf den Waldweg.');
}

/* ======================================================================
   5. Figuren und Gefühle
   ====================================================================== */
const FIGUREN = {
  theo: { name: 'Theo', wer: 'der kleine Rabe', f: '#1b1b2b' }, mutter: { name: 'Mutter', wer: 'Theos Mama', f: '#5a46f0' }, vater: { name: 'Vater', wer: 'Theos Papa', f: '#2f63c9' },
  eich: { name: 'Eichhörnchen', wer: 'am Bach', f: '#c2410c' }, frosch: { name: 'Frosch', wer: 'an der Pfütze', f: '#2a9d5c' }, leni: { name: 'Leni', wer: 'die Drossel', f: '#8b6b4a' },
  leo: { name: 'Leo', wer: 'die schwarze Katze', f: '#333' }, karl: { name: 'Karl', wer: 'die graue Katze', f: '#7b8494' }, hannah: { name: 'Hannah', wer: 'die Raben-Dame', f: '#8e44c9' },
};
const ZITATE = [
  ['„Du bist aber früh dran!“', 'mutter', 0], ['„Na, dann lernen wir dich eben jetzt kennen.“', 'vater', 0],
  ['„Das ist MEIN Funkelstein.“', 'eich', 1], ['„Ich habe ihn zuerst entdeckt! Vielleicht können wir ihn uns teilen?“', 'theo', 1],
  ['„Ja, aber du spritzt ganz schön viel herum! Kann ich mitmachen?“', 'frosch', 2], ['„Fliegen ist das Wichtigste für einen Raben.“', 'vater', 3],
  ['„Ich habe mein Nest verloren, der Wind hat es heruntergeweht.“', 'leni', 4], ['„Theo! Wir müssen uns verstecken!“', 'leni', 5],
  ['„Wir haben dich erwartet, kleiner Rabe.“', 'leo', 6], ['„Leg deinen Schnabel an den Baum, Theo. Fühle die Magie.“', 'karl', 6],
  ['„Du kennst dich wirklich gut aus, oder?“', 'hannah', 7], ['„Theo, du wirst ein wunderbarer Vater sein.“', 'mutter', 8],
  ['„Willkommen in der Welt, kleiner Freund.“', 'theo', 8],
];
const GEFUEHLE = { aengstlich: ['😨', 'ängstlich', 1], erschrocken: ['😲', 'erschrocken', 1.6], neugierig: ['🤔', 'neugierig', 3], mutig: ['💪', 'mutig', 3.8], stolz: ['😌', 'stolz', 4.4], gluecklich: ['😊', 'glücklich', 5] };
/* [Kapitel, Satzteil als Beleg, richtiges Gefühl] – in Buch-Reihenfolge */
const MOMENTE = [
  [0, 'Theo blickte mit großen, neugierigen Augen um sich', 'neugierig'],
  [1, 'Theo nickte entschlossen', 'mutig'],
  [2, 'sprang erschrocken zurück', 'erschrocken'],
  [3, 'Panik kroch in ihm hoch', 'aengstlich'],
  [3, 'war er stolz auf sich', 'stolz'],
  [5, 'Theo spürte, wie sein Herz schneller schlug', 'aengstlich'],
  [7, 'Theo fühlte sich in Hannahs Nähe frei und glücklich', 'gluecklich'],
  [8, 'flüsterte Theo gerührt', 'gluecklich'],
];
function umgebung(ki, beleg) {
  const alle = texte(ki).flatMap(saetze), i = alle.findIndex(s => s.includes(beleg));
  return alle.slice(Math.max(0, i - 2), i + 2);
}

export function starteTheoFiguren(root) {
  stil();
  let modus = 'wer', zl = mischen(ZITATE), zi = 0, z, mi = 0, m, kurve = lager.lies('kurve', []);
  const g = geruest(root, {
    etikett: 'Lesen mit Theo', titel: '',
    reiter: [{ id: 'wer', titel: 'Wer sagt das?', unter: 'Figuren erkennen' }, { id: 'gefuehl', titel: 'Wie fühlt sich Theo?', unter: 'Gefühl + Textbeleg' }],
    knoepfe: `<button type="button" class="kn-gross kn-tipp" data-rb="tipp"><span aria-hidden="true">?</span> Tipp</button>
      <button type="button" class="kn-gross kn-leise" data-rb="neu">＋ Weiter</button>`,
  });
  function neuWer() { const q = zl[zi % zl.length]; const andere = mischen(Object.keys(FIGUREN).filter(k => k !== q[1])).slice(0, 5); z = { q, wahl: mischen([q[1], ...andere]), falsch: [], ok: false }; }
  function neuGefuehl() { const q = MOMENTE[mi % MOMENTE.length]; m = { q, saetze: umgebung(q[0], q[1]), gef: null, falsch: [], belegOk: false, falschSatz: null }; }

  function kurveSvg() {
    const W = 560, H = 170, L = 70, R = 20, T = 15, B = 30, n = MOMENTE.length;
    const X = i => L + (i / (n - 1)) * (W - L - R), Y = v => T + (1 - (v - 1) / 4) * (H - T - B);
    let s = `<line x1="${L}" y1="${H - B}" x2="${W - R}" y2="${H - B}" stroke="var(--rand)" stroke-width="2"/>`;
    [['😊', 5], ['😐', 3], ['😨', 1]].forEach(([e, v]) => { s += `<text x="${L - 30}" y="${Y(v) + 5}" font-size="18">${e}</text>`; });
    const pkt = MOMENTE.map((q, i) => kurve.includes(i) ? [X(i), Y(GEFUEHLE[q[2]][2])] : null);
    const da = pkt.filter(Boolean);
    if (da.length > 1) s += `<polyline points="${da.map(p => p.join(',')).join(' ')}" fill="none" stroke="#f2b72e" stroke-width="4" stroke-linejoin="round"/>`;
    pkt.forEach((p, i) => { s += p ? `<circle cx="${p[0]}" cy="${p[1]}" r="7" fill="#d7263d"/>` : `<circle cx="${X(i)}" cy="${H - B}" r="4" fill="var(--rand)"/>`; s += `<text x="${X(i)}" y="${H - 8}" text-anchor="middle">K${MOMENTE[i][0] + 1}</text>`; });
    return `<svg class="rb-kurve" viewBox="0 0 ${W} ${H}" role="img" aria-label="Gefühlskurve von Theo durch das Buch">${s}</svg>`;
  }

  function links() {
    if (modus === 'wer') {
      const [text, , ki] = z.q;
      return `<blockquote class="rb-zitat">${ESC(text)}</blockquote><p class="rb-quelle">aus Kapitel ${ki + 1}: ${ESC(KAPITEL[ki].titel)}</p>
        <div class="rb-figuren">${z.wahl.map(k => { const f = FIGUREN[k]; const kl = z.ok && k === z.q[1] ? ' richtig' : z.falsch.includes(k) ? ' falsch' : ''; return `<button type="button" class="rb-figur${kl}" data-figur="${k}" style="--f:${f.f}"><span class="kopf">${f.name[0]}</span>${ESC(f.name)}<small>${ESC(f.wer)}</small></button>`; }).join('')}</div>`;
    }
    const satz = m.saetze.map((t, i) => `<span class="rb-satz${m.belegOk && t.includes(m.q[1]) ? ' beleg' : ''}${m.falschSatz === i ? ' falsch' : ''}" data-msatz="${i}">${ESC(t)}</span>`).join(' ');
    return `<p class="rb-quelle">Kapitel ${m.q[0] + 1}: ${ESC(KAPITEL[m.q[0]].titel)}</p><p class="rb-passage">${satz}</p>
      <h3 class="eh-zwischen">Wie fühlt sich Theo hier?</h3>
      <div class="rb-gefuehle">${Object.entries(GEFUEHLE).map(([k, [e, n]]) => `<button type="button" class="rb-gefuehl${m.gef === k ? ' richtig' : ''}${m.falsch.includes(k) ? ' falsch' : ''}" data-gef="${k}"><span class="ges" aria-hidden="true">${e}</span>${n}</button>`).join('')}</div>
      <h3 class="eh-zwischen">Theos Gefühlskurve durch das Buch</h3>${kurveSvg()}`;
  }
  function rechts() {
    if (modus === 'wer') {
      return `<h2 class="bereich-titel">Wer sagt das?</h2><p>Lies den Satz. Wer könnte so sprechen? Denk daran, was im Kapitel passiert.</p>
        <p class="leise">Tipp: Stimme und Wortwahl verraten viel. Wer ist frech? Wer ist besorgt? Wer ist neugierig?</p>
        ${z.ok ? `<p class="tb-antwort gut">Richtig: ${ESC(FIGUREN[z.q[1]].name)} – ${ESC(FIGUREN[z.q[1]].wer)}. Lies den Satz jetzt mit der passenden Stimme vor!</p>` : z.falsch.length ? '<p class="tb-antwort schlecht">Passt nicht. Wer war in diesem Kapitel dabei?</p>' : ''}`;
    }
    const fertig = m.gef && m.belegOk;
    return `<h2 class="bereich-titel">Gefühle erschließen</h2><p>Gefühle stehen nicht immer als Wort im Text. Achte auf Körper (Herz, Zittern), Verhalten und wörtliche Rede.</p>
      <div class="rb-schritte"><span class="${m.gef ? 'ok' : ''}">① Gefühl ${m.gef ? '✓' : ''}</span><span class="${m.belegOk ? 'ok' : ''}">② Textbeleg ${m.belegOk ? '✓' : ''}</span></div>
      <p class="leise">Wähle das Gefühl. Tippe dann den Satz an, der es zeigt.</p>
      ${fertig ? '<p class="tb-antwort gut">Richtig – der Punkt steht jetzt auf der Gefühlskurve.</p>' : m.falsch.length && !m.gef ? '<p class="tb-antwort schlecht">Lies noch einmal genau: Was tut Theo, was spürt er?</p>' : ''}`;
  }
  function zeichne() { g.reiter(modus); g.titel(modus === 'wer' ? 'Figuren: Wer sagt das?' : 'Gefühle: Wie fühlt sich Theo?'); g.links.innerHTML = links(); g.rechts.innerHTML = rechts(); }
  function pruefeGefuehl() {
    if (m.gef && m.belegOk) {
      const i = mi % MOMENTE.length;
      if (!kurve.includes(i)) { kurve.push(i); lager.schreib('kurve', kurve); }
      g.sprich(kurve.length === MOMENTE.length ? 'Die Gefühlskurve ist komplett! Wo ist Theo ganz unten, wo ganz oben?' : 'Ein neuer Punkt auf der Gefühlskurve!', 'fertig');
    }
  }
  root.addEventListener('click', e => {
    const rt = e.target.closest('[data-reiter]');
    if (rt) { modus = rt.dataset.reiter; zeichne(); return; }
    const fg = e.target.closest('[data-figur]');
    if (fg && !z.ok) { const k = fg.dataset.figur; if (k === z.q[1]) { z.ok = true; g.sprich('Richtig erkannt!', 'fertig'); } else if (!z.falsch.includes(k)) z.falsch.push(k); zeichne(); return; }
    const gf = e.target.closest('[data-gef]');
    if (gf && !m.gef) { const k = gf.dataset.gef; if (k === m.q[2]) { m.gef = k; pruefeGefuehl(); if (!m.belegOk) g.sprich('Ja! Und welcher Satz zeigt das?'); } else if (!m.falsch.includes(k)) m.falsch.push(k); zeichne(); return; }
    const ms = e.target.closest('[data-msatz]');
    if (ms && !m.belegOk) { const i = Number(ms.dataset.msatz); if (m.saetze[i].includes(m.q[1])) { m.belegOk = true; m.falschSatz = null; pruefeGefuehl(); if (!m.gef) g.sprich('Gute Stelle! Welches Gefühl zeigt sie?'); } else { m.falschSatz = i; g.sprich('Dieser Satz zeigt das Gefühl noch nicht deutlich.', 'tipp'); } zeichne(); return; }
    const b = e.target.closest('[data-rb]');
    if (!b) return;
    if (b.dataset.rb === 'neu') { if (modus === 'wer') { zi++; neuWer(); } else { mi++; neuGefuehl(); } zeichne(); }
    if (b.dataset.rb === 'tipp') g.sprich(modus === 'wer' ? 'Wer ist in diesem Kapitel dabei? Schließe alle aus, die gar nicht vorkommen.' : 'Achte auf Wörter für den Körper (Herz, zittern) und darauf, was Theo tut.', 'tipp');
  });
  neuWer(); neuGefuehl(); zeichne();
  g.sprich('Wer sagt das? Ordne jeden Satz der richtigen Figur zu.');
}
