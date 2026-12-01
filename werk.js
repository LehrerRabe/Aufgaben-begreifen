/* Gemeinsame Helfer für die Werkstatt-Bausteine (Version 24):
   Stil einmal in den Kopf schreiben, Zahlenfelder mit Komma, Prüfen-Rückmeldung, kleine Rechenhelfer.
   Kürzel der gemeinsamen Klassen: wk-. Jeder Baustein bringt zusätzlich seinen eigenen Stil mit. */

import { ESC } from './geruest.js';

export const zt = (v, stellen = 3) => {
  if (v === null || v === undefined || !isFinite(v)) return '–';
  const f = 10 ** stellen;
  return String(Math.round(v * f) / f).replace('-', '−').replace('.', ',');
};
export const lies = s => {
  const t = String(s ?? '').trim().replace(/\s/g, '').replace(/[−–]/g, '-').replace(',', '.').replace(/[€%°]/g, '');
  return t === '' || t === '-' || isNaN(t) ? null : Number(t);
};
export const gleich = (a, b, eps = 0.0011) => a !== null && b !== null && Math.abs(a - b) < eps;
export const ggT = (a, b) => (b ? ggT(b, a % b) : Math.abs(a));
export const kgV = (a, b) => (a / ggT(a, b)) * b;

const GEMEINSAM = `
.wk-ein { width: 6.5rem; padding: .35rem .45rem; font: 800 1.25rem var(--schrift); text-align: center; border: 3px solid var(--rand); border-radius: 10px; background: var(--flaeche); color: var(--text); }
.wk-ein.klein { width: 4.2rem; }
.wk-ein:focus { outline: none; border-color: var(--akzent); }
.wk-ein.richtig { border-color: var(--gut); background: var(--gut-sanft); }
.wk-ein.falsch { border-color: var(--schlecht); background: var(--schlecht-sanft); }
.wk-zeile { display: flex; flex-wrap: wrap; align-items: center; gap: .45rem; margin: .45rem 0; font: 700 1.15rem/1.4 var(--schrift); }
.wk-wahl { display: flex; flex-wrap: wrap; gap: .45rem; margin: .45rem 0; }
.wk-wahl .kn-gross.an, .wk-wahl .kn-gross.gewaehlt { border-color: var(--akzent); background: var(--info-sanft); }
.wk-wahl .kn-gross.falsch { border-color: var(--schlecht); background: var(--schlecht-sanft); color: var(--schlecht); }
.wk-wahl .kn-gross.richtig { border-color: var(--gut); background: var(--gut-sanft); color: var(--gut); }
.wk-svg { display: block; width: 100%; height: auto; max-width: 46rem; margin: 0 auto; touch-action: manipulation; }
.wk-svg text { font-family: var(--schrift); }
.wk-aufgabe { font: 700 1.25rem/1.45 var(--schrift); background: var(--info-sanft); border-radius: 12px; padding: .6rem .9rem; margin: 0 0 .8rem; }
.wk-schritte { display: flex; gap: .4rem; flex-wrap: wrap; margin: .3rem 0 .6rem; }
.wk-schritte span { font: 700 .85rem var(--schrift); padding: .2rem .55rem; border-radius: 99px; background: var(--flaeche-2, #eef1f8); color: var(--leise); }
.wk-schritte span.an { background: var(--info-sanft); color: var(--akzent); }
.wk-schritte span.ok { background: var(--gut-sanft); color: var(--gut); }
.wk-karte { font: 700 1.05rem/1.3 var(--schrift); padding: .5rem .8rem; border-radius: 12px; border: 3px solid var(--rand); background: var(--flaeche); color: var(--text); cursor: pointer; box-shadow: 0 3px 0 var(--rand); text-align: left; }
.wk-karte.gewaehlt { border-color: var(--akzent); background: var(--info-sanft); transform: translateY(-2px); }
.wk-karte.richtig { border-color: var(--gut); background: var(--gut-sanft); }
.wk-karte.falsch { border-color: var(--schlecht); background: var(--schlecht-sanft); }
.wk-karten { display: flex; flex-wrap: wrap; gap: .45rem; }
.wk-text { font: 500 1.2rem/1.65 var(--schrift); background: var(--flaeche); border: 2px solid var(--rand); border-radius: 14px; padding: .8rem 1rem; }
.wk-tipp { cursor: pointer; border-radius: 6px; padding: 0 .1rem; }
.wk-tipp:hover { background: var(--info-sanft); }
.wk-markiert { background: #ffe58a; color: #2b2200; border-radius: 6px; }
.wk-rot { background: var(--schlecht-sanft); border-radius: 6px; }
.wk-gruen { background: var(--gut-sanft); border-radius: 6px; }
`;

export function stil(id, css = '') {
  if (!document.getElementById('wk-stil')) document.head.insertAdjacentHTML('beforeend', `<style id="wk-stil">${GEMEINSAM}</style>`);
  if (id && !document.getElementById(id)) document.head.insertAdjacentHTML('beforeend', `<style id="${id}">${css}</style>`);
}

/** Eingabefeld für Zahlen (Komma erlaubt). Wert und Zustand kommen aus dem Aufrufer. */
export function feld(id, wert = '', zustand = '', klein = false, label = 'Ergebnis') {
  return `<input class="wk-ein${klein ? ' klein' : ''}${zustand ? ' ' + zustand : ''}" id="${id}" data-wk="${id}" inputmode="decimal" autocomplete="off" value="${ESC(wert ?? '')}" aria-label="${ESC(label)}">`;
}

/** Merkt Eingaben aller wk-Felder in einem Objekt. */
export function merke(root, ziel, nachher) {
  root.addEventListener('input', e => {
    const id = e.target.dataset?.wk;
    if (!id) return;
    ziel[id] = e.target.value;
    e.target.classList.remove('falsch', 'richtig');
    nachher?.(id);
  });
}

export const schritte = (namen, akt) => `<div class="wk-schritte">${namen.map((n, i) => `<span class="${i < akt ? 'ok' : i === akt ? 'an' : ''}">${i + 1} ${ESC(n)}${i < akt ? ' ✓' : ''}</span>`).join('')}</div>`;

/** Zufallszahl aus Liste ohne direkte Wiederholung */
export function zieher(liste) {
  let letzte = null;
  return () => { let x; let n = 0; do { x = liste[Math.floor(Math.random() * liste.length)]; n++; } while (liste.length > 1 && x === letzte && n < 20); letzte = x; return x; };
}

/** Erst ohne Klasse zeichnen, dann Klasse setzen – damit CSS-Übergänge sichtbar laufen. */
export function anstossen(el, klasse) { if (!el) return; el.classList.remove(klasse); void el.getBoundingClientRect(); el.classList.add(klasse); }

/** Objekt leeren, ohne die Referenz zu ändern (merke() schreibt weiter hinein). */
export function leeren(o) { for (const k of Object.keys(o)) delete o[k]; return o; }

/** Häufige Knöpfe und Rückmeldung */
export const pruefKn = (was = 'pruefen', text = '✓ Prüfen') => `<div class="gs-pruef"><button type="button" class="kn-gross kn-haupt" data-a="${was}">${text}</button></div>`;
export const kopfKn = `<button type="button" class="kn-gross kn-tipp" data-a="tipp"><span aria-hidden="true">?</span> Tipp</button><button type="button" class="kn-gross kn-leise" data-a="neu">＋ Neue Aufgabe</button>`;
export const meld = m => (m ? `<p class="tb-antwort ${m.ok ? 'gut' : 'schlecht'}">${m.text}</p>` : '');
export const fokus = root => setTimeout(() => root.querySelector('.wk-ein:not([disabled])')?.focus({ preventScroll: true }), 30);
