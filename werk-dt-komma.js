/* Deutsch (Version 26): d oder t am Wortende · Kommasetzung im Text.
   – starteDT     Reiter „Wörter“: Wort mit Lücke, Verlängern-Lupe, d/t wählen; Reiter „Im Text“: alle Lücken eines Textes füllen.
   – starteKomma  Kommas in einen Text setzen, dann jedem Komma seine Regel zuordnen.
   Strategie „Verlängern“ nach den üblichen Rechtschreibstrategien (z. B. levrai.de, Friedrich-Verlag „Rechtschreibkompass“).
   Merkhilfen und Texte selbst formuliert. */

import { geruest, mischen, ESC } from './geruest.js';
import { stil, schritte, zieher, kopfKn, meld } from './werk.js';

const reiterKlick = (root, f) => root.addEventListener('click', e => { const r = e.target.closest('[data-reiter]'); if (r) f(r.dataset.reiter); });

/* ---------- d oder t ---------- */
// w: Wort mit _ als Lücke, l: richtiger Buchstabe, v: Verlängerung (Lücke darin mit ^ markiert), art: Wortart, m: besondere Merkhilfe
const DT = [
  { w: 'Hun_', l: 'd', v: 'die Hun^e', art: 'n' }, { w: 'Wal_', l: 'd', v: 'die Wäl^er', art: 'n' }, { w: 'Bil_', l: 'd', v: 'die Bil^er', art: 'n' },
  { w: 'Kin_', l: 'd', v: 'die Kin^er', art: 'n' }, { w: 'Bro_', l: 't', v: 'die Bro^e', art: 'n' }, { w: 'Mon_', l: 'd', v: 'die Mon^e', art: 'n' },
  { w: 'Pfer_', l: 'd', v: 'die Pfer^e', art: 'n' }, { w: 'Zel_', l: 't', v: 'die Zel^e', art: 'n' }, { w: 'Gel_', l: 'd', v: 'die Gel^er', art: 'n' },
  { w: 'Hu_', l: 't', v: 'die Hü^e', art: 'n' }, { w: 'Aben_', l: 'd', v: 'die Aben^e', art: 'n' }, { w: 'Freun_', l: 'd', v: 'die Freun^e', art: 'n' },
  { w: 'Klei_', l: 'd', v: 'die Klei^er', art: 'n' }, { w: 'Win_', l: 'd', v: 'die Win^e', art: 'n' }, { w: 'Bar_', l: 't', v: 'die Bär^e', art: 'n' },
  { w: 'Lan_', l: 'd', v: 'die Län^er', art: 'n' }, { w: 'Hef_', l: 't', v: 'die Hef^e', art: 'n' }, { w: 'Lie_', l: 'd', v: 'die Lie^er', art: 'n' },
  { w: 'run_', l: 'd', v: 'der run^e Ball', art: 'a' }, { w: 'wil_', l: 'd', v: 'das wil^e Pferd', art: 'a' }, { w: 'kal_', l: 't', v: 'der kal^e Wind', art: 'a' },
  { w: 'lau_', l: 't', v: 'die lau^e Musik', art: 'a' }, { w: 'frem_', l: 'd', v: 'die frem^e Stadt', art: 'a' }, { w: 'bun_', l: 't', v: 'die bun^en Blumen', art: 'a' },
  { w: 'gesun_', l: 'd', v: 'das gesun^e Essen', art: 'a' }, { w: 'har_', l: 't', v: 'der har^e Stein', art: 'a' }, { w: 'blin_', l: 'd', v: 'die blin^e Katze', art: 'a' },
  { w: 'sie fan_', l: 'd', v: 'wir fan^en', art: 'v' }, { w: 'er stan_', l: 'd', v: 'wir stan^en', art: 'v' }, { w: 'sie hiel_', l: 't', v: 'wir hiel^en', art: 'v' },
  { w: 'er ba_', l: 't', v: 'wir ba^en', art: 'v' }, { w: 'es wir_', l: 'd', v: 'wir wer^en', art: 'v' },
  { w: 'der To_', l: 'd', v: 'die To^esangst', art: 's', m: 'Der Tod (Nomen) mit d – tot (Adjektiv) mit t, wie töten.' },
  { w: 'Der Vogel ist to_.', l: 't', v: 'der to^e Vogel', art: 's', m: 'tot (Adjektiv) mit t, wie töten – der Tod (Nomen) mit d.' },
  { w: 'lachen_', l: 'd', v: 'das lachen^e Kind', art: 's', m: 'Wörter auf -end vom Verb (lachend, singend, laufend) schreibt man immer mit d.' },
  { w: 'Ihr sei_ toll!', l: 'd', v: 'sein → ihr sei^', art: 's', m: 'seid kommt von sein (ihr seid). seit hat mit der Zeit zu tun (seit gestern).' },
  { w: 'sei_ gestern', l: 't', v: 'Zei^', art: 's', m: 'seit mit t wie Zeit. seid mit d kommt von sein.' },
  { w: 'tausen_', l: 'd', v: 'tausen^e Vögel', art: 's', m: 'tausend: Verlängern hilft auch hier – tausende.' },
];
const ART = { n: ['Nomen', 'Mehrzahl bilden'], a: ['Adjektiv', 'vor ein Nomen setzen'], v: ['Verb', 'wir-Form bilden'], s: ['Merkwort', 'Merkhilfe'] };
const DT_TEXTE = [
  { titel: 'Ein Abend im Wald', t: 'Am Aben{d|die Aben^e} ging Tim mit seinem Hun{d|die Hun^e} in den Wal{d|die Wäl^er}. Der Win{d|die Win^e} war kal{t|der kal^e Wind} und lau{t|der lau^e Wind}. Plötzlich stan{d|wir stan^en} ein Reh vor ihnen. Es war gar nicht wil{d|das wil^e Reh}. Tim hiel{t|wir hiel^en} seinen Hun{d|die Hun^e} fest und flüsterte: „Sei ganz still!“' },
  { titel: 'Theo und der Stein', t: 'Theo, der kleine Rabe, hatte einen Freun{d|die Freun^e}: die Drossel Leni. Eines Tages fan{d|wir fan^en} Leni einen Stein. Er war run{d|der run^e Stein} und bun{t|die bun^en Steine} und glänzte wie Gel{d|die Gel^er}. „Das ist ein Schatz für unser Nest!“, rief Theo. Sei{t|sei^ wie Zei^} diesem Tag liegt der Stein bei Theo und Leni.' },
  { titel: 'Im Zeltlager', t: 'Im Sommer fuhr die Klasse ins Zeltlager. Jedes Kin{d|die Kin^er} hatte ein eigenes Zel{t|die Zel^e}. Zum Frühstück gab es Bro{t|die Bro^e} mit Marmelade. Abends sangen alle ein Lie{d|die Lie^er} am Feuer. Der Mon{d|die Mon^e} stan{d|wir stan^en} hoch am Himmel und die Nacht war mil{d|die mil^e Nacht}.' },
];
const DT_CSS = `
.dt-wort { font: 800 2.8rem var(--titel); text-align: center; margin: 1rem 0 .4rem; letter-spacing: .03em; }
.dt-luecke { display: inline-block; min-width: 1.4em; border-bottom: 5px solid var(--akzent); color: var(--akzent); text-align: center; }
.dt-luecke.ok { color: var(--gut); border-color: var(--gut); }
.dt-lupe { text-align: center; font: 700 1.6rem var(--titel); color: #2a6f2a; background: var(--gut-sanft); border-radius: 14px; padding: .5rem 1rem; margin: .5rem auto; max-width: 26rem; }
.dt-lupe b { color: #d7263d; font-size: 1.15em; }
.dt-wahl { display: flex; gap: 1rem; justify-content: center; margin: .8rem 0; }
.dt-wahl .kn-gross { font-size: 2rem; min-width: 5.5rem; justify-content: center; }
.dt-text { font: 500 1.3rem/2.1 var(--schrift); background: var(--flaeche); border: 2px solid var(--rand); border-radius: 14px; padding: .8rem 1.1rem; }
.dt-gap { display: inline-flex; gap: 2px; vertical-align: baseline; }
.dt-gap button { font: 800 1.15rem var(--schrift); width: 1.9rem; height: 1.9rem; border-radius: 8px; border: 2px solid var(--rand); background: var(--flaeche); color: var(--text); cursor: pointer; padding: 0; }
.dt-gap button.an { background: var(--info-sanft); border-color: var(--akzent); color: var(--akzent); }
.dt-gap.richtig button.an { background: var(--gut-sanft); border-color: var(--gut); color: var(--gut); }
.dt-gap.falsch button.an { background: var(--schlecht-sanft); border-color: var(--schlecht); color: var(--schlecht); }
.dt-leer { display: inline-block; min-width: .8em; border-bottom: 3px solid currentColor; color: var(--akzent); text-align: center; }
.dt-hilfe { font: 600 .9rem var(--schrift); color: #2a6f2a; background: var(--gut-sanft); border-radius: 6px; padding: 0 .3rem; margin-left: .2rem; }
`;
export function starteDT(root) {
  stil('dt-stil', DT_CSS);
  let modus = 'woerter', a, lupe, schritt, m, versuche;
  let text, wahl, geprueft, fehler = {};
  const z = zieher(DT), zt = zieher(DT_TEXTE);
  const g = geruest(root, { etikett: 'Rechtschreibung', titel: 'd oder t am Wortende?', knoepfe: kopfKn, reiter: [{ id: 'woerter', titel: 'Wörter', unter: 'verlängern und entscheiden' }, { id: 'text', titel: 'Im Text', unter: 'alle Lücken füllen' }] });
  function neu() {
    m = null;
    if (modus === 'woerter') { a = z(); lupe = false; schritt = 0; versuche = 0; }
    else { text = zt(); wahl = {}; geprueft = false; fehler = {}; }
  }
  const lupeText = (v, l, zeigen) => ESC(v).replaceAll('^', zeigen ? `<b>${l}</b>` : '<span class="dt-leer">_</span>');
  /* Text in Stücke zerlegen: {buchstabe|hilfe} */
  const teile = t => { const st = t.split(/\{([dt])\|([^}]*)\}/), r = []; for (let k = 0; k < st.length; k += 3) { r.push({ s: st[k] }); if (k + 1 < st.length) r.push({ l: st[k + 1], h: st[k + 2], n: k / 3 }); } return r; };
  function links() {
    if (modus === 'woerter') {
      const [vor, nach] = a.w.split('_');
      return `<p class="wk-aufgabe">Hört man am Ende ein t, kann es trotzdem ein d sein. <b>Verlängere</b> das Wort – dann hörst du es deutlich.</p>
        <p class="dt-wort">${ESC(vor)}<span class="dt-luecke${schritt ? ' ok' : ''}">${schritt ? a.l : '?'}</span>${ESC(nach)}</p>
        ${lupe ? `<p class="dt-lupe">🔎 ${a.art === 's' ? '' : ART[a.art][1] + ': '}${lupeText(a.v, a.l, schritt > 0)}</p>${schritt ? '' : '<p class="leise" style="text-align:center">Sprich das lange Wort deutlich. Was hörst du an der Lücke?</p>'}` : '<div class="wk-wahl" style="justify-content:center"><button type="button" class="kn-gross" data-a="lupe">🔎 Verlängern</button></div>'}
        ${schritt ? '' : `<div class="dt-wahl"><button type="button" class="kn-gross" data-l="d">d</button><button type="button" class="kn-gross" data-l="t">t</button></div>`}`;
    }
    return `<p class="wk-aufgabe">„${ESC(text.titel)}“: Setze in jede Lücke d oder t. Tippe auf den Buchstaben.</p>
      <p class="dt-text">${teile(text.t).map(p => p.s !== undefined ? ESC(p.s) : `<span class="dt-gap${geprueft ? (wahl[p.n] === p.l ? ' richtig' : ' falsch') : ''}">${['d', 't'].map(b => `<button type="button" data-lk="${p.n}" data-b="${b}" class="${wahl[p.n] === b ? 'an' : ''}" aria-label="${b}">${b}</button>`).join('')}</span>${geprueft && wahl[p.n] !== p.l ? `<span class="dt-hilfe">${lupeText(p.h, p.l, (fehler[p.n] || 0) >= 2)}</span>` : ''}`).join('')}</p>
      <div class="gs-pruef"><button type="button" class="kn-gross kn-haupt" data-a="pruefen">✓ Prüfen</button></div>`;
  }
  function rechts() {
    let h = `<h2 class="bereich-titel">So findest du es heraus</h2>
      <ul class="sg-merke"><li><b>Nomen:</b> Mehrzahl bilden – der Hund → die Hun<b>d</b>e</li><li><b>Adjektiv:</b> vor ein Nomen setzen – rund → der run<b>d</b>e Ball</li><li><b>Verb:</b> wir-Form – sie fand → wir fan<b>d</b>en</li></ul>
      <p class="leise">Merkhilfen: <b>seid</b> kommt von sein, <b>seit</b> wie Zeit · <b>der Tod</b> mit d, <b>tot</b> wie töten · Wörter auf <b>-end</b> vom Verb (lachend) immer mit d.</p>`;
    if (modus === 'woerter' && schritt && a.m) h += `<p class="fl-formel">${ESC(a.m)}</p>`;
    return h + meld(m);
  }
  function zeichne() { g.reiter(modus); g.links.innerHTML = links(); g.rechts.innerHTML = rechts(); }
  reiterKlick(root, id => { modus = id; neu(); zeichne(); start_(); });
  root.addEventListener('click', e => {
    const lb = e.target.closest('[data-l]');
    if (lb && modus === 'woerter' && !schritt) {
      versuche++;
      if (lb.dataset.l === a.l) { schritt = 1; lupe = true; m = { ok: true, text: `Richtig: ${a.w.replace('_', a.l)}${versuche > 1 ? '' : ' – gleich beim ersten Mal!'}` }; g.sprich(a.art === 's' ? 'Dieses Wort merkst du dir am besten.' : `Verlängert hört man es: ${a.v.replaceAll('^', a.l)}.`, 'fertig'); }
      else { m = { ok: false, text: lupe ? 'Sprich das verlängerte Wort noch einmal ganz deutlich.' : 'Verlängere das Wort zuerst – dann hörst du es.' }; lupe = true; }
      zeichne(); return;
    }
    const gb = e.target.closest('[data-lk]');
    if (gb && modus === 'text') { wahl[gb.dataset.lk] = gb.dataset.b; geprueft = false; m = null; zeichne(); return; }
    const b = e.target.closest('[data-a]');
    if (!b) return;
    if (b.dataset.a === 'lupe') { lupe = true; zeichne(); }
    if (b.dataset.a === 'pruefen') {
      const tt = teile(text.t).filter(p => p.l), fehlt = tt.filter(p => !wahl[p.n]).length, falsch = tt.filter(p => wahl[p.n] && wahl[p.n] !== p.l).length;
      if (fehlt) { m = { ok: false, text: `Es ${fehlt === 1 ? 'ist noch eine Lücke' : `sind noch ${fehlt} Lücken`} leer.` }; zeichne(); return; }
      geprueft = true;
      tt.forEach(p => { if (wahl[p.n] !== p.l) fehler[p.n] = (fehler[p.n] || 0) + 1; });
      m = falsch ? { ok: false, text: `${tt.length - falsch} von ${tt.length} richtig. Bei den roten Lücken steht das verlängerte Wort daneben – sprich es deutlich und korrigiere. Beim nächsten Fehler zeigt es auch den Buchstaben.` } : { ok: true, text: `Alle ${tt.length} Lücken richtig!` };
      zeichne(); if (!falsch) g.sprich('Prima verlängert!', 'fertig');
    }
    if (b.dataset.a === 'neu') { neu(); zeichne(); start_(); }
    if (b.dataset.a === 'tipp') g.sprich(modus === 'woerter' ? 'Tippe auf „Verlängern“ und sprich das lange Wort deutlich.' : 'Sprich jedes Wort verlängert vor dich hin: der Hund – die Hunde.', 'tipp');
  });
  function start_() { g.sprich(modus === 'woerter' ? 'd oder t? Verlängere das Wort!' : 'Fülle alle Lücken im Text.'); }
  neu(); zeichne(); start_();
}

/* ---------- Kommasetzung im Text ---------- */
const REGELN = {
  A: ['Aufzählung', 'Gleichartige Wörter oder Wortgruppen trennt man durch Komma – aber nicht vor „und“ oder „oder“.'],
  N: ['Nebensatz', 'Haupt- und Nebensatz trennt ein Komma. Nebensätze beginnen oft mit weil, dass, als, wenn, obwohl oder mit der/die/das. Das Verb steht am Ende.'],
  K: ['aber, doch, denn, sondern', 'Vor aber, doch, denn und sondern steht ein Komma.'],
  W: ['Wörtliche Rede', 'Folgt der Begleitsatz nach der wörtlichen Rede, steht nach dem Schlusszeichen ein Komma.'],
  R: ['Anrede', 'Eine Anrede (Mama, Herr Klein) trennt man mit Komma ab.'],
  U: ['Ausruf', 'Ausrufe wie Ach, Oh, Au trennt man mit Komma ab.'],
  E: ['Beisatz (Einschub)', 'Ein Beisatz erklärt ein Nomen genauer. Er steht zwischen zwei Kommas – wie in einer Klammer.'],
};
const KOMMA_TEXTE = [
  { titel: 'Am See', t: 'Lea{A} Tim und Ben radelten am Samstag zum See. Sie nahmen Brote{A} Äpfel{A} Saft und eine Decke mit. Als sie ankamen{N} war das Wasser noch kalt. „Ich gehe trotzdem schwimmen!“{W} rief Tim. Lea lachte{K} aber sie blieb lieber am Ufer. Ach{U} war das ein schöner Tag!' },
  { titel: 'Eine Bitte', t: 'Mama{R} darf ich heute länger aufbleiben? Ich weiß{N} dass morgen Schule ist. Aber der Film{N} den alle sehen wollen{N} kommt erst um acht. Meine Freundin Mia{E} die beste Torhüterin der Klasse{E} darf ihn auch sehen. Ich verspreche dir{N} dass ich danach sofort schlafe.' },
  { titel: 'Theo und der Stein', t: 'Theo{E} der kleine Rabe{E} saß auf einem Ast. Er sah Blätter{A} Zweige und einen glitzernden Stein. Weil er neugierig war{N} flog er hinunter. Er wollte den Stein nehmen{K} doch ein Eichhörnchen war schneller. „Das ist mein Stein“{W} sagte es. Oh{U} wie ärgerte sich Theo!' },
  { titel: 'Der Sportunterricht', t: 'Herr Klein{R} wann spielen wir endlich Fußball? Wir haben schon Bälle{A} Hütchen und Leibchen geholt. Heute geht es nicht{K} denn die Halle wird geputzt. Wir gehen nach draußen{N} wenn es nicht regnet. „Juhu!“{W} riefen alle Kinder.' },
];
const KM_CSS = `
.kom-text { font: 500 1.3rem/2.2 var(--schrift); background: var(--flaeche); border: 2px solid var(--rand); border-radius: 14px; padding: .8rem 1rem; }
.kom-wort { white-space: nowrap; }
.kom-spalt { display: inline-block; width: .75rem; height: 1.7rem; vertical-align: -.35rem; margin: 0 -.25rem 0 -.1rem; border-radius: 6px; border: none; background: transparent; cursor: pointer; padding: 0; font: 900 1.5rem/1 var(--titel); color: var(--akzent); position: relative; }
.kom-spalt:hover { background: var(--info-sanft); }
.kom-spalt.an::before { content: ','; }
.kom-spalt.richtig::before { content: ','; color: var(--gut); }
.kom-spalt.falsch::before { content: ','; color: var(--schlecht); }
.kom-spalt.fehlt { background: #ffe58a; }
.kom-marke { display: inline-block; font: 800 .72rem var(--schrift); background: #2a9d5c; color: #fff; border-radius: 6px; padding: 0 .3rem; vertical-align: super; margin-right: .2rem; cursor: pointer; }
.kom-marke.offen { background: var(--akzent); }
.kom-marke.wahl { outline: 3px solid #ffd34d; }
.kom-regeln { display: flex; flex-direction: column; gap: .35rem; }
.kom-regeln button { text-align: left; font: 600 .98rem/1.35 var(--schrift); padding: .45rem .6rem; border-radius: 10px; border: 2px solid var(--rand); background: var(--flaeche); color: var(--text); cursor: pointer; }
.kom-regeln button b { display: block; font-size: 1.02rem; }
.kom-regeln button:hover { border-color: var(--akzent); }
`;
export function starteKomma(root) {
  stil('kom-stil', KM_CSS);
  let a, woerter, soll, gesetzt, schritt, m, zuordnung, aktiv, versuche;
  const z = zieher(KOMMA_TEXTE);
  const g = geruest(root, { etikett: 'Satzzeichen', titel: 'Kommas im Text', knoepfe: kopfKn });
  function neu() {
    a = z(); woerter = []; soll = {}; gesetzt = new Set(); schritt = 0; m = null; zuordnung = {}; aktiv = null; versuche = 0;
    a.t.split(' ').forEach(t => { const mm = t.match(/^(.*?)\{(\w)\}(.*)$/); if (mm) { woerter.push(mm[1] + mm[3]); soll[woerter.length - 1] = mm[2]; } else woerter.push(t); });
  }
  const sollSet = () => Object.keys(soll).map(Number);
  function textHtml() {
    return woerter.map((w, i) => {
      if (i === woerter.length - 1) return `<span class="kom-wort">${ESC(w)}</span>`;
      let kl = '';
      if (schritt === 0) kl = gesetzt.has(i) ? 'an' : '';
      else kl = gesetzt.has(i) ? (soll[i] ? 'richtig' : 'falsch') : (soll[i] && versuche >= 2 ? 'fehlt' : '');
      if (schritt >= 1) kl = soll[i] ? 'richtig' : '';
      const marke = schritt >= 1 && soll[i] ? `<span class="kom-marke${zuordnung[i] ? '' : ' offen'}${aktiv === i ? ' wahl' : ''}" data-k="${i}" role="button">${zuordnung[i] ? REGELN[zuordnung[i]][0] : '?'}</span>` : '';
      return `<span class="kom-wort">${ESC(w)}<button type="button" class="kom-spalt ${kl}" data-s="${i}" aria-label="Komma nach ${ESC(w)}" ${schritt ? 'disabled' : ''}></button>${marke}</span>`;
    }).join(' ');
  }
  function links() {
    return `<p class="wk-aufgabe">„${ESC(a.titel)}“: In diesem Text fehlen alle Kommas. Tippe direkt hinter ein Wort, um ein Komma zu setzen – noch einmal tippen nimmt es weg.</p>
      <p class="kom-text">${textHtml()}</p>`;
  }
  function rechts() {
    let h = `<h2 class="bereich-titel">Kommaregeln</h2>${schritte(['Kommas setzen', 'Regeln zuordnen'], schritt)}`;
    if (schritt === 0) h += `<p class="leise">Gesetzt: ${gesetzt.size}</p><div class="gs-pruef"><button type="button" class="kn-gross kn-haupt" data-a="pruefen">✓ Prüfen</button></div>`;
    if (schritt === 1) h += `<p>${aktiv === null ? 'Tippe auf ein <b style="color:var(--akzent)">?</b> im Text.' : 'Welche Regel gilt für dieses Komma?'}</p>`;
    h += `<div class="kom-regeln">${Object.entries(REGELN).map(([k, [n, t]]) => `<button type="button" data-r="${k}" ${schritt === 1 && aktiv !== null ? '' : 'tabindex="-1"'}><b>${n}</b>${t}</button>`).join('')}</div>`;
    h += '<p class="leise">Faustregel: Steht das Verb am Ende eines Satzteils, ist es meist ein Nebensatz – dann kommt ein Komma. Sprechpausen helfen manchmal, sind aber keine sichere Regel.</p>';
    return h + meld(m);
  }
  function zeichne() { g.links.innerHTML = links(); g.rechts.innerHTML = rechts(); }
  root.addEventListener('click', e => {
    const s = e.target.closest('[data-s]');
    if (s && schritt === 0) { const i = Number(s.dataset.s); gesetzt.has(i) ? gesetzt.delete(i) : gesetzt.add(i); m = null; zeichne(); return; }
    const k = e.target.closest('[data-k]');
    if (k && schritt === 1) { aktiv = Number(k.dataset.k); m = null; zeichne(); return; }
    const r = e.target.closest('[data-r]');
    if (r && schritt === 1 && aktiv !== null) {
      if (r.dataset.r === soll[aktiv]) {
        zuordnung[aktiv] = soll[aktiv]; aktiv = null; m = null;
        if (sollSet().every(i => zuordnung[i])) { schritt = 2; m = { ok: true, text: 'Alle Kommas gesetzt und alle Regeln gefunden!' }; g.sprich('Komma-Profi!', 'fertig'); }
      } else m = { ok: false, text: `„${REGELN[r.dataset.r][0]}“ passt hier nicht. Lies den ganzen Satz um das Komma herum.` };
      zeichne(); return;
    }
    const b = e.target.closest('[data-a]');
    if (!b) return;
    if (b.dataset.a === 'pruefen') {
      versuche++;
      const falsch = [...gesetzt].filter(i => !soll[i]).length, fehlt = sollSet().filter(i => !gesetzt.has(i)).length;
      if (!falsch && !fehlt) { schritt = 1; m = { ok: true, text: `Richtig! Alle ${sollSet().length} Kommas stehen. Jetzt: Welche Regel gilt jeweils?` }; zeichne(); g.sprich('Ordne jedem Komma seine Regel zu.'); return; }
      m = { ok: false, text: `${falsch ? `${falsch} Komma${falsch > 1 ? 's sind' : ' ist'} zu viel. ` : ''}${fehlt ? `Es fehlen noch ${fehlt}.` : ''}${versuche >= 2 && fehlt ? ' Gelb markiert: Dort fehlt eins.' : ''}` };
      // falsche markieren
      zeichne();
      root.querySelectorAll('.kom-spalt').forEach(el => { const i = Number(el.dataset.s); if (gesetzt.has(i) && !soll[i]) el.classList.replace('an', 'falsch'); if (versuche >= 2 && soll[i] && !gesetzt.has(i)) el.classList.add('fehlt'); });
    }
    if (b.dataset.a === 'neu') { neu(); zeichne(); g.sprich('Neuer Text.'); }
    if (b.dataset.a === 'tipp') g.sprich('Achte auf Aufzählungen, auf Wörter wie weil, dass, als, aber – und auf wörtliche Rede.', 'tipp');
  });
  neu(); zeichne(); g.sprich('Setze die fehlenden Kommas.');
}
