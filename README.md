# Aufgaben be-greifen

Web-App mit digitalem Material zum Anfassen (vor allem Klasse 5) – Mathematik und Deutsch.
App-Symbol: eine Faust umgreift eine Perlenstange (`logo.js`, Entwurf `greifen`; PNG-Symbole mit `node icons.mjs`). Zugang mit Passwort, danach ein buntes Kachelmenü. Mathematik hat 16 Ordner, Deutsch 4 (insgesamt 94 Bausteine).

## Suche und Jahrgangsstufen

- **Suchfeld** auf der Startseite und in jedem Ordner (`suche.js`): durchsucht alle Kacheln – Titel, Untertitel, Ordner und den Curriculum-Verweis.
  Groß-/Kleinschreibung und Umlaute sind egal (`brueche`, `BRÜCHE`, `bruche`), doppelte Buchstaben werden zusammengezogen (`koma` = `Komma`),
  Tippfehler werden toleriert (ab 4 Buchstaben einer, ab 8 Buchstaben zwei: `wnkel`, `dreisaz`, `porzent`). Mehrere Wörter grenzen ein.
  Alltagswörter werden mitgedacht (`plus` → addieren, `geteilt` → dividieren, `komma` → Dezimalzahlen …).
- **Jahrgangsfilter** „Klasse: alle · 5 · 6 · 7 · 8“ – auch ohne Suchwort (zeigt alle Kacheln der Klasse).
  Die Suche steht in der Adresse (`#?q=bruch&j=6`), „Zurück“ aus einer Kachel führt wieder zu den Treffern.
- **Jahrgangsstufe auf jeder Kachel** (Abzeichen oben rechts, z. B. „Kl. 5–6“; Ordner zeigen den Bereich ihrer Kacheln) und darunter der Verweis (📘).
  Quelle in `jahrgaenge.js`: Mathematik nach dem schulinternen Curriculum Mathematik SI (G9), Deutsch nach dem Kernlehrplan Deutsch G9 NRW
  (der KLP unterscheidet nur „Ende der Erprobungsstufe“ = Kl. 5–6 und „erste Stufe Sek I“ – hier als Kl. 7–8 gelesen).

## Was die App kann

| Rechenart | Material | Ablauf am Material |
|---|---|---|
| Addieren | Perlen (bis 9999) oder Stellenwert-Plättchen | beide Zahlen legen → zusammenschieben → 10 gegen 1 umtauschen (Übertrag) |
| Subtrahieren | Perlen oder Plättchen | Zahl legen → wegnehmen → bei Bedarf 1 gegen 10 entbündeln |
| Multiplizieren | Großes Multiplikationsbrett (Schachbrett) mit Ziffernkarten und Perlenstäbchen 1–9 | Ziffernkarten legen → Stäbchen aus dem Kasten in die Felder legen → in jedem Feld tauschen → schräg nach unten schieben → noch einmal tauschen |
| Dividieren | Perlen oder Plättchen und 2–9 Figuren | Zahl legen → von der größten Stelle an gerecht verteilen → Rest entbündeln |

- **Aufgabe bekommen** (3 Stufen, zufällig) oder **eigene Aufgabe** eingeben (bis 999 999).
- Perlen gibt es bis 9999, darüber automatisch Plättchen; bei kleinen Zahlen umschaltbar.
- Daneben die **schriftliche Rechnung** zum Ausfüllen mit „Prüfen“ und „Lösung zeigen“.
  Beim Subtrahieren erscheint die entbündelte Zahl über der durchgestrichenen Ziffer,
  beim Dividieren wächst der Rechenweg mit dem Material mit.
- Hilfen: **Tipp** (sagt den nächsten Schritt und lässt den passenden Knopf leuchten),
  **Schritt vormachen**, **Von vorn**, **Anzahl zeigen**.

## Mathematik: Rechnen mit natürlichen Zahlen

- **Teiler finden (Steckbrett):** Eine Zahl (Stufe 1–3 oder eigene Zahl bis 100) liegt als Perlenhaufen auf dem Steckbrett.
  Die Kinder wählen die Reihenlänge; die Perlen wandern in Reihen. Geht es auf, ist die Reihenlänge ein Teiler und die Zahl der Reihen
  ihr Partner (Teilerpaar). Rest-Perlen leuchten rot. Am Ende: Teilermenge und die Frage „Primzahl – ja oder nein?“.
- **Primzahlsieb:** Hundertertafel; Vielfache von 2, 3, 5, 7 selbst antippen (Fehler werden erklärt) oder vormachen lassen.
  Jede Primzahl hat eine Farbe, gemeinsame Vielfache bekommen mehrere Punkte. Danach übrige Zahlen einkreisen (25 Primzahlen).
  Umschalter „6 je Zeile“ zeigt, dass Primzahlen (außer 2 und 3) nur in zwei Spalten stehen.
- **Primfaktor-Baum:** Zahl antippen, Teiler wählen → zwei Äste wachsen; Primzahlen werden goldene Perlen.
  Ergebnis als Produkt und in Potenzschreibweise; Tipp nutzt die Teilbarkeitsregeln für 2, 3, 5.
- **Rechengesetze:** Perlenfelder, die sich umordnen – Vertauschen (Feld drehen / Reihenfolge tauschen),
  Zerlegen (Feld mit Regler zerschneiden, Teilprodukte eintragen), Zusammenfassen (Gruppen neu bilden), jeweils mit Prüfen.
- **Quadrat- und Kubikzahlen:** Perlenketten der Zahlen 2–10 (Farben der Perlentreppe), Zählmarken, zum Quadrat falten,
  in Quadrate falten und zum Würfel stapeln; Basis/Exponent erklärt; kleine Übung.

## Mathematik: Rechnen verstehen

- **Was heißt Teilen?** Verteilen (Runde für Runde auf Teller), Aufteilen (Tüten zu je k packen), Geschichten (Verteilen oder Aufteilen erkennen) – jeweils mit sichtbarem Rest.
- **Rechengeschichten:** Geschichte → passendes Streifenbild wählen → passende Rechnung wählen → ausrechnen (zusammen, wegnehmen, Unterschied, Vielfaches, Verteilen).
- **Unterschied finden:** Zwei Perlenketten, gleich viele abdecken – der Unterschied bleibt sichtbar; Ergänzen mit Sprüngen am Zahlenstrahl.
- **Überschlagen:** Zahlen runden (kleiner Zahlenstrahl), Überschlag rechnen, das plausible Ergebnis am Zahlenstrahl auswählen.

Ergänzungen in anderen Ordnern: **Größen schätzen** (Stützpunkte, Balkenwaage) und **Uhr und Zeitspannen** in „Zahlen und Größen“,
**Dreiecke und Geraden** (besondere Dreiecke, parallel/senkrecht mit Geodreieck) in „Symmetrie und Figuren“,
**Raumvorstellung** (Würfel kippen, Bauplan, Körper erkennen) in „Körper und Volumen“.

## Mathematik: Kopfrechnen

- **Plus und Minus:** Serien mit 10 Aufgaben in drei Stufen (bis 100, bis 1 000, bis 10 000), Plus, Minus oder gemischt.
  Daneben ein **freier Abakus** mit Tausendern, Hundertern, Zehnern und Einern: Perlen antippen schiebt sie nach unten (zählen)
  oder wieder nach oben. Nichts wird automatisch getauscht – der Abakus ist nur Hilfe. Zwei Versuche je Aufgabe, Eingabe mit Enter.
- **Kleines Einmaleins:** Mal, Geteilt oder gemischt (Faktoren 1–10, Ergebnis beim Teilen 1–10), alle Reihen oder eine bestimmte Reihe.
  Als Hilfe ein Punktefeld (Reihen · Punkte pro Reihe, Fünfergliederung); bei Geteilt sortieren sich die Punkte in Reihen. Punktefeld in zwei Schritten: erst die Punkte mit den Anzahlen oben (pro Reihe) und links (Reihen; beim Teilen „?“), dann per „Zusammenzählen“ die Summen Reihe für Reihe. Enter prüft, das nächste Enter holt die nächste Aufgabe.

## Mathematik: Stellenwerte

- **Abakus:** 3 senkrechte Stangen (H rot, Z blau, E grün), auf jede passen 10 Perlen. Weiterzählen (vorwärts und rückwärts),
  Plus und Minus über die Zehn. Ist eine Stange voll, müssen die Kinder selbst tauschen (10 → 1, Perlen wandern hinüber);
  fehlen Einer, müssen sie entbündeln (1 → 10). Nach dem Lösen wird der Rechenweg gezeigt (z. B. 38 + 2 = 40, 40 + 3 = 43).
- **Stellenwerttafel:** HT bis E mit Plättchen. Zahl legen, Zahl lesen, Bündeln (Spalten mit mehr als 9 Plättchen),
  Umrechnen („Wie viele Hunderter hat 3 450?“ – nach rechts entbündeln, bis alles in der gelben Spalte liegt).
- **Größen in der Tafel:** Einheitentafel für Länge, Masse, Geld. Einheit antippen → Lesestrich, leere Felder werden zu Nullen;
  gemischte Größen (3 m 45 cm), große in kleine Einheit und zurück (2 350 m = 2 km 350 m). Deutliche Trennstriche zwischen den Einheiten. Art wählbar: „Ziffern stehen schon drin“ oder „Selbst eintragen“ (Größe erst selbst in die Tafel schreiben – letzte Ziffer unter E der Einheit, leere Felder zwischen Ziffern zählen als 0 –, dann umrechnen).
- **Zahlenstrahl: Schritte:** Schrittgrößen 2 bis 5 000. Springen (Frosch, auch rückwärts), Lücken füllen, Zahl eintragen. Beim Springen stehen Start, beide Enden und ein dritter fester Wert am Strahl; die Landestelle liegt nie am Rand.

## Mathematik: Zahlen und Größen

- **Rechenrahmen:** 7 Stangen (Millionen oben, Einer unten), Perlen nach links schieben. Zahl legen, Zahl lesen, Runden
  (Zahl liegt zwischen zwei Nachbarzahlen; nach der Wahl leeren sich die Stangen rechts der Rundungsstelle). 10 Perlen werden automatisch getauscht.
- **Zahlenstrahl mit Lupe:** „Wo liegt 8 141?“ – Abschnitt antippen, die Lupe vergrößert ihn (10 000er → 1 000er → … → Einer). „Ablesen“: Schrittweite finden.
- **Größen umtauschen:** Länge, Masse, Zeit, Geld. Große Einheit links, kleine rechts; 1 Plättchen entbündeln bzw. bündeln, dann eintragen.
- **Rechnen mit Geld:** Betrag legen (mit Hinweis auf die kleinste Stückzahl), Wechselgeld mit sichtbarem Hochzählen.
- **Daten darstellen:** Urliste → Strichliste (Fünferbündel) → Säulendiagramm zeichnen → Frage beantworten.

## Mathematik: Symmetrie und Figuren

- **Spiegelbrett:** Achse senkrecht, waagerecht, schräg, Punktspiegelung, frei gestalten; „Spiegel klappen“ klappt die Vorlage sichtbar um.
- **Vierecke formen:** Ecken ziehen; gleich lange Stäbe gleich gefärbt, rechte Winkel und Parallelen markiert; Haus der Vierecke; Aufgaben.
- **Koordinaten-Steckbrett:** Punkte stecken (ergibt ein Bild), Koordinaten ablesen, Figur verschieben (mit Weg-Pfeilen x/y).
- **Winkel** (`winkel.js`): *Winkel drehen* – Schenkel am Winkelmesser ziehen (oder ±1°/±10°), dann Winkelart bestimmen; *Vergleichen* – zwei Winkel mit unterschiedlich langen Schenkeln, danach übereinandergelegt; *Schätzen* – Winkel schätzen, danach mit Winkelmesser.

## Mathematik: Flächen und Umfang

- **Flächen auslegen:** Quadrat, Reihe, alle Reihen legen → A = a · b; „Seite gesucht“.
- **Zerlegen und Ergänzen:** Dreieck + um 180° gedrehte Kopie = Rechteck; L- und U-Figuren senkrecht/waagerecht zerlegen oder ergänzen.
- **Umfang mit der Schnur:** Schnur herumlegen und gerade ziehen (gleicher Maßstab, Lineal); „Gleiche Fläche, anderer Umfang“.
- **Flächeneinheiten:** Lupe zeigt 1 m² = 100 dm² usw. (eine Reihe, dann alle Reihen; kleines Quadrat antippen = hineinzoomen), Vergleich mit Längen; Umrechnen.

## Mathematik: Körper und Volumen

- **Würfelnetze:** 6 Felder legen und in 3D falten. Geprüft wird durch „Abrollen“ (findet genau die 11 Würfelnetze); bei falschen Netzen
  werden die doppelt belegten Seiten rot markiert und der Würfel dreht sich. Quiz „Würfelnetz oder nicht?“.
- **Quader füllen:** Schrägbild, Würfel/Reihe/Schicht/bis voll → V = a · b · c; „Wie viele fehlen?“.
- **Würfelbauten:** Bau auf 3×3-Platte drehen (Beschriftung dreht mit), passende Ansicht von vorne/rechts/hinten/links/oben wählen.

## Mathematik: Brüche

- **Bruchkreise:** Darstellen (Kreis wählen, Teile färben; gleichwertige Lösungen zählen), Vergleichen (<, =, >; beide Kreise lassen sich waagerecht verschieben, bleiben beim Loslassen stehen und rasten kurz vor „genau übereinander“ ein).
- **Bruchstreifen:** Bruchwand mit den Nennern 1–10 und 12; ziehbares Lineal zeigt gleichwertige Brüche; Vergleichen (beide Brüche erst selbst durch Antippen legen, dann <, =, >; die Nenner sind immer verschieden); Lücken füllen.
- **Welcher Anteil?:** Darstellung wählbar – Felder, Streifen oder Kreis; gefärbte Stücke auf Wunsch nach vorn sortiert (im Kreis drehen sich die Stücke an ihren Platz).
- **Erweitern** (Messer) und **Kürzen** (Kleber), je mit Streifen, Kreis oder Rechteck:
  1. Anteil als Bruch ablesen oder einen vorgegebenen Bruch einfärben (zufällig wechselnd; beim Kürzen rücken die gefärbten Stücke danach zusammen),
  2. Messer schneidet jedes Stück in 2–5 Teile bzw. Kleber klebt je 2–6 Stücke zusammen – kurze Animation (Messer fährt die Schnitte ab, Kleber lässt die Linien verschwinden);
     beim Kürzen Rückmeldung, wenn die Zahl nicht passt (Stücke bleiben übrig / gefärbtes mit weißem Stück verklebt),
  3. neuen Anteil ablesen, 4. Gleichung mit Bögen „· k“ bzw. „: k“. Beim Kürzen kann weiter geklebt werden, bis der Bruch vollständig gekürzt ist (Kette 12/16 = 6/8 = 3/4).
- **Bruchrechnen: Plus, Minus, Mal, Geteilt** (`bruchplus.js`, `bruchmal.js`, `bruchdurch.js`, gemeinsame Bilder in `bruchbild.js`).
  Jede Kachel hat einen **Erklärfilm** (🎬, animiert, mit Pause, Szenen-Sprung und „Vorlesen“ über die Sprachausgabe des Geräts; `erklaerfilm.js`),
  einen gestuften **Tipp**, einen aufklappbaren **Merke**-Kasten und den Schalter **„bis 1 / auch über 1“** (gemischte Zahlen; wird gemerkt).
  Nach dem Ergebnis folgen bei Bedarf „kürzen“, „ganze Zahl“ und „gemischte Zahl“.
  - *Addieren* und *Subtrahieren*, je zwei Stufen: **Gleiche Nenner** – Stücke antippen, sie rutschen zusammen (Plus) bzw. werden weggenommen (Minus);
    **Verschiedene Nenner** – gemeinsamen Nenner aus zwei Vielfachen-Reihen antippen, das **Messer zerschneidet** die Stücke (Animation „gleichnamig machen“),
    neue Zähler eintragen, dann wie Stufe 1. Typische Fehler (Nenner addiert) bekommen eine eigene Rückmeldung.
  - *Multiplizieren*: **Bruch · Zahl** – den Bruch k-mal dazulegen; **Bruch · Bruch** – Flächenmodell: Spalten färben, quer schneiden, Zeilen wählen, grüne Stücke zählen.
  - *Dividieren*: **Bruch : Zahl** – quer in k Zeilen schneiden, eine Zeile = ein Teil; **Bruch : Bruch** – gleichnamig machen, Messstreifen anlegen
    („Wie oft passt …?“, auch teilweise), Ergebnis als Bruch, Kontrolle mit dem Kehrwert.
- **Bruch als Quotient** (`bruchstrahl.js`): *Gerecht verteilen* – z Pizzen/Kuchen/Pfannkuchen an n Kinder (auch mehr Ganze als Kinder).
  1. Die Kinder wählen selbst, in wie viele Stücke jedes Ganze geschnitten wird (2–12; erlaubt ist jede Zahl, bei der z · m Stücke gerecht auf n Kinder aufgehen –
     sonst Rückmeldung „es bleiben Stücke übrig“), 2. die Kinder tippen die Stücke selbst an – jedes fliegt reihum auf den Teller des Kindes mit dem Ring,
     auf der Pizza bleibt eine leere Stelle (nach der ersten Runde: „Rest verteilen“), jedes Kind hat eine Farbe, auf den Tellern liegt der Anteil,
  3. Anteil eintragen (gleichwertige Brüche zählen) → Gleichung z : n = z/n und Merksatz. *Übersetzen*: a : b als Bruch, Bruch als Division, kurze Sachaufgaben; „Bild zeigen“ (auch beim Tipp): a Streifen, jeder in b Teile, ein Teil je Streifen gefärbt → a · 1/b;
  Hinweis bei vertauschten Zahlen, bei unechten Brüchen zusätzlich gemischte Schreibweise.
- **Brüche am Zahlenstrahl** (`bruchstrahl.js`): Strahl von 0 bis 1, 2 oder 3, Nenner 2–12. *Ablesen* (Pfeil), *Eintragen* (Strich antippen; manchmal ist der Strahl
  feiner eingeteilt als der Nenner → erweitern), *Lücken füllen*. Gleichwertige Brüche zählen. In allen drei Reitern: Bruchstreifen-Stücke ab 0 auf den Strahl legen („＋ Streifen 1/n anlegen“, beim Eintragen in der Größe des gesuchten Nenners) mit Anzeige k · 1/n = k/n. Tipp 1 erklärt die Einteilung, Tipp 2 zeigt alle Brüche blass am Strahl.
  Die Gestaltung bringt der Baustein selbst mit (`<style id="bq-stil">`), `app.css` bleibt unverändert.
- **Prozente – Hundertstel** (`prozentbruch.js`, Klasse 6, Kapitel Brüche – ganz ohne Dezimalzahlen), vier Reiter:
  *Hunderterfeld* – gefärbten Anteil als Prozent und als Bruch mit Nenner 100 ablesen. *Bruch ↔ Prozent* – Bruch (Nenner 2, 4, 5, 10, 20, 25, 50)
  auf den Nenner 100 erweitern und als Prozent schreiben; manchmal umgekehrt: Prozent → Bruch mit Nenner 100 → gekürzt. Danach zeigt das Hunderterfeld den Anteil.
  *Vergleichen* – zwei Kinder mit verschieden vielen Versuchen (z. B. 14 von 20 und 42 von 50): erst beide in Prozent, dann entscheiden (auch „gleich gut“).
  *Prozent von* – Sachaufgabe (Rabatt, Bus, Saftschorle, Buch, Radtour): Prozent als Bruch schreiben (gleichwertige zählen), dann Teil berechnen;
  Streifenbild mit n gleichen Teilen, Hinweis, wenn erst ein Teil berechnet wurde. Gestaltung im Baustein (`<style id="pb-stil">`).
- **Anteil vom Anteil:** in 3 Schritten im Rechteck (eigene Kachel).
- **Teil berechnen** (Anteil und Ganzes bekannt, z. B. ¾ von 24 €) und **Ganzes berechnen** (Anteil und Teil bekannt, z. B. ⅖ sind 12):
  Bruchstreifen mit Klammer über dem Ganzen und unter den gefärbten Stücken. 1. Gegebenes an die richtige Klammer eintragen
  (Rückmeldung bei falscher Stelle), 2. Wert eines Stücks berechnen – danach füllen sich alle Stücke, 3. Teil bzw. Ganzes aus dem Stück
  berechnen. Rechenweg wird mitgeschrieben. Nenner 2, 3, 4, 5, 6, 8, 10; nur ganzzahlige Werte; Sachkontexte Geld, Klasse, Film, Radtour, Murmeln.


## Mathematik: Rationale Zahlen

- **Mal und Geteilt mit Vorzeichen** (`vorzeichen.js`, Klasse 7), drei Reiter:
  *Muster entdecken* – Malreihe über die Null (fester Faktor ±2 bis ±6 vorn oder hinten, der andere läuft von 3 bis −3); die ersten drei Zeilen
  stehen da, den Rest tragen die Kinder ein. Ergebnisse als Punkte am Zahlenstrahl, Tipp 2 zeigt die gleich großen Schritte als Bögen. Danach die Vorzeichenregel.
  *Am Zahlenstrahl* – a · b als |a| Sprünge der Länge b (jeder Sprung wird einzeln angetippt) (rechts bei b > 0, links bei b < 0); bei a < 0 wird anschließend an der Null gespiegelt (Gegenzahl).
  Die vier Vorzeichen-Fälle kommen zuerst der Reihe nach, dann gemischt. Hinweis, wenn nur das Vorzeichen falsch ist.
  *Vorzeichen-Detektiv* – Produkte/Quotienten mit 2–4 Zahlen, umschaltbar „Ganze Zahlen“ / „Brüche und Kommazahlen“:
  1. alle negativen Zahlen antippen, 2. Vorzeichen wählen (Bild: je zwei Minus-Chips werden ein Plus), 3. Betrag eingeben (Bruch 3/4 oder Kommazahl; gleichwertige Brüche zählen).
  Die Gestaltung bringt der Baustein selbst mit (`<style id="vz-stil">`), `app.css` bleibt unverändert.
- **Geschickt rechnen** (`geschickt.js`, Klasse 7), drei Reiter, je in drei Stufen (Ganze Zahlen / Kommazahlen / Brüche):
  *Geschickt addieren* – Summe aus 4–6 Zahlen als Karten, jede Karte trägt ihr Vorzeichen (aus „− 2,7“ wird die Karte −2,7); zwei Karten antippen,
  Summe eintragen, die Karten verschmelzen. Ein Schritt gilt als geschickt, wenn eine runde Zahl entsteht (Gegenzahlen, Kommastellen ergänzen sich, gleiche Nenner).
  Am Ende Sterne für geschickte Schritte und der Rechenweg wie im Heft. Tipp 2 lässt ein gutes Paar leuchten.
  *Geschickt multiplizieren* – dasselbe mit Faktoren (25 · 4, 0,5 · 2, ¾ · 4⁄3 …).
  *Verteilungsgesetz* – Ausklammern (a · b + a · c) und Zerlegen/Ausmultiplizieren ((−7) · 98 = (−7) · (100 − 2), (−12) · (¾ − ⅙)): erst den geschicktesten Rechenweg
  aus drei Vorschlägen wählen (richtig + geschickt / richtig, aber umständlich / falsch, jeweils mit Erklärung), dann die Zwischenschritte eintragen.
  Die Gestaltung bringt der Baustein selbst mit (`<style id="gk-stil">`), `app.css` bleibt unverändert.
- **Plus und Minus mit Vorzeichen** (`plusminus.js`): *Plättchen* – blau = +1, rot = −1; dazulegen bzw. wegnehmen, fehlende Plättchen als Nullpaare dazulegen, Nullpaare auflösen, Rest ablesen.
  *Frosch* – Rechenzeichen bestimmt die Blickrichtung (+ rechts, − umdrehen), Vorzeichen der Zahl die Hüpfrichtung (vorwärts/rückwärts); jeder Sprung einzeln.

## Mathematik: Dezimalzahlen

- **Dezimalzahlen verstehen** (`dezimal.js`), drei Reiter:
  *Stellentafel* – Plättchen in Z | E , z | h | t legen (+/−), zehn Plättchen einer Spalte zu einem der nächsten bündeln („10 → 1“); im Wechsel Zahl legen und gelegte Zahl lesen.
  *Zahlenstrahl mit Lupe* – in einen Abschnitt tippen zoomt hinein (Einer → Zehntel → Hundertstel → Tausendstel); Zahl finden bzw. eine Zahl zwischen zwei Nachbarn finden.
  *Vergleichen* – zwei Dezimalzahlen (auch Fallen wie 0,5 / 0,45 und 0,4 / 0,40) mit <, =, >; danach Stellentafel mit aufgefüllten Nullen und Balken.
- **Bruch → Dezimalzahl** (`bruchdezimal.js`): 1. Nenner wählen (10, 100, 1000 oder „geht nicht“), 2. neuen Zähler eintragen (erweitern; manchmal erst kürzen: 9/12 = 3/4 = 75/100),
  3. Dezimalzahl schreiben – die Stellenwerttafel markiert die Spalte der letzten Ziffer. Auch gemischte Zahlen; Brüche wie 1/3 → „geht nicht“ mit Parkplatz-Hinweis.
- **Bruch, Dezimalzahl, Prozent** (`dreiformen.js`) steht zusätzlich auch in diesem Ordner.
- **Runden** (`runden.js`), zwei Reiter: *Mit der Lupe* – Nachbarn eintragen, am vergrößerten Abschnitt (mit Mitte) den näheren Nachbarn antippen, gerundete Zahl
  schreiben (Endnullen wie 7,0 werden verlangt); die entscheidende Ziffer wird markiert. Fallen: Übertrag (9,7 → 10), schrittweises Runden (1,449), genau die Mitte.
  *Im Sachkontext* – Tankstelle, Körpergröße, Weitsprung (immer abrunden), Wetter, Routenplaner, Küchenwaage, Messbecher: erst sinnvolle Genauigkeit wählen, dann runden.
- **Passt das? Größen und Einheiten** (`plausibel.js`): *Einheit wählen* (mm/cm/m/km, g/kg/t, ml/l) und *Fehlerdetektiv* („Ein Schreibtisch ist 0,75 km hoch“ – passt das?);
  Auflösung mit Umrechnung und Stützpunkt.
- **Periodisch per Division** (`periode.js`): Zähler : Nenner Schritt für Schritt (Ziffer und Rest eintragen, „Schritt vormachen“), Reste-Leiste;
  Rest 0 → abbrechend, ein Rest kommt wieder → periodisch mit Periodenstrich (auch mit Vorperiode, z. B. 1/6 = 0,16̅).
  Die vier Bausteine bringen ihre Gestaltung selbst mit (`<style>` im Baustein), `app.css` bleibt unverändert.

## Mathematik: Zuordnungen

- **Proportional rechnen** (`zuordnung.js`): *Doppelskala* – zwei Zahlenstrahlen übereinander; erst auf 1 zurück (: m), dann auf die gesuchte Menge (· n), Bögen oben und unten gleich.
  *Proportional?* – Wertetabelle und Graph; entscheiden „ja/nein“, danach Quotientenzeile und Ursprungsgerade.
- **Variablen-Maschine** (`variablen.js`): *Maschine* – Term als Rechenmaschine (x hinein, y heraus), x per Regler verändern; jedes x wird Wertepaar und Punkt, „Alle x auf einmal“ zeigt den Graphen (x als Veränderliche).
  *Wann stimmt’s?* – Gleichungen wie 4 · x + 3 = 35 oder 3 · x + 15 = 2 · x + 20; beide Seiten als Werte und Graphen, nur ein x passt (x als Unbekannte), Merksatz Veränderliche ↔ Unbekannte.
  *Term finden* – drei Wertepaare einer Maschine, gesucht y = a · x + b; „Mit neuem x testen“.
- **Darstellungs-Werkstatt** (`darstellungen.js`, Multirepräsentation): *Erkunden* – proportional (y = q · x), antiproportional (y = k : x), mit Grundgebühr (y = m · x + b) mit Situation, Formel, Tabelle und Graph; Regler für Parameter und x, im Graphen ziehen oder in der Tabelle tippen; Prüfzeile y : x bzw. x · y.
  *Zuordnen* – zu einer Situation passende Formel, Tabelle und Graph aus je drei Karten wählen.
  *Tabellenkalkulation* – kleines Rechenblatt: Formeln Zelle für Zelle von B2 bis B9 (z. B. =1,5*A2+4, dann =1,5*A3+4 …); „Nächste Zelle“ oder Enter trägt ein und springt eine Zelle tiefer; Punktdiagramm; Prüfen gegen die Sachaufgabe.
- **Graphen-Geschichten** (`graphengeschichten.js`): *Gefäße füllen* – Füllgraph vorhersagen, dann füllen (Wasser steigt, Graph wächst mit); 6 Gefäßformen.
  *Welcher Graph?* – Geschichte → einer von drei Graphen (Rad mit Ampel, Bäcker, Ballon, Akku, Badewanne, Zug).
  *Erzähl’s!* – Graph mit Abschnitten A, B, C beschreiben (steigt schnell … fällt schnell, geprüft), dann eigene Geschichte schreiben; Beispielgeschichte auf Wunsch.
- **Antiproportional begreifen** (`antiprop.js`): *Perlenrechteck* – 12/18/24/36 Perlen in Reihen legen, Perlen wandern beim Ändern der Breite; Tabelle mit x · y, Punkte im Graphen, Hyperbel, Frage „doppelte Breite → ?“.
  *Dreisatz* – Pfeiltabelle gegensinnig (links : m, rechts · m), mit Probe über das Produkt.
  *Typ erkennen* – Tabelle: proportional, antiproportional oder keins; danach Quotient, Produkt, Graph. Fallen: „je mehr – desto weniger“ ohne Antiproportionalität, ein einzelnes abweichendes Wertepaar.
- `kosy.js` – gemeinsame Helfer der Zuordnungs-Bausteine (Koordinatensystem, Zahlformat, eigene Stile; app.css bleibt unverändert).

## Mathematik: Terme und Gleichungen

- **Terme und Gleichungen** (`terme.js`): *Muster und Terme* – wachsende Bilder (Tische und Stühle, Streichholz-Quadrate, L aus Plättchen, Dreiecke aus Hölzchen),
  Bild 0 ist das Startbild; Anzahlen für Bild 0–3 zählen, passenden Term in der Form „Startbild + Zuwachs · n“ wählen (z. B. 3 + 2 · n), Probe für Bild 10. Startbild orange, jede weitere Stufe blau.
  *Gleichungen mit der Waage* – Säckchen (x) und Würfel (1) antippen nimmt sie weg; die Waage kippt, bis auf der anderen Seite dasselbe weggenommen ist; am Ende die Würfel auf die Säckchen aufteilen.

## Mathematik: Wahrscheinlichkeit

- **Zufall untersuchen** (`zufall.js`): *Glücksrad* – 1×, 10×, 100×, 1000× drehen, Strichliste und Kurve der relativen Häufigkeit (log. Achse); danach die Wahrscheinlichkeit aus den gleich großen Feldern (erst ab 100 Drehungen prüfbar).
  *Baumdiagramm* – Urne, zweimal ziehen mit/ohne Zurücklegen; alle Zweige mit Brüchen beschriften, dann eine Pfadwahrscheinlichkeit (Produkt) berechnen.

## Mathematik: Prozentrechnung

- **Prozent-Dreieck:** Formeldreieck mit W (Prozentwert, oben), G (Grundwert, unten links), p % (Prozentsatz, unten rechts).
  Vier Reiter: Prozentwert, Grundwert, Prozentsatz berechnen und „Was ist gesucht?“ (gemischt, ohne Hinweis auf die gesuchte Größe).
  Ablauf: 1. Gesuchte Größe im Dreieck antippen (sonst Hinweis „ist schon gegeben“) → sie wird abgedeckt.
  2. Animation: Die übrigen Teile wandern in die Formel (nebeneinander = mal, übereinander = geteilt), z. B. G = W / p %.
  3. Werte aus der Aufgabe einsetzen (Hinweis bei vertauschten Werten). 4. Ausrechnen (Hinweise bei „mal 15 statt 0,15“ und Dezimalzahl statt Prozent).
  Sachkontexte: Rabatt, Klasse, Umfrage, Saftschorle, Wanderung, Taschengeld; nur ganzzahlige Werte.

- **Bruch, Dezimalzahl, Prozent** (`dreiformen.js`): gegebenen Anteil im Hunderterfeld färben (Kästchen oder ganze Zehnerreihe), dann die zwei anderen Schreibweisen eintragen.

## Deutsch: Wortarten untersuchen

Menü: **Deutsch → Wortarten → Wortarten untersuchen**. Über jedes Wort eines einfachen Satzes wird das Symbol seiner Wortart gelegt
(Symbol antippen und dann das Wort, oder Symbol auf das Wort ziehen). Drei Stufen mit je 12 Sätzen:
Stufe 1 Nomen, Artikel, Adjektiv, Verb · Stufe 2 dazu Pronomen, Präposition, Konjunktion · Stufe 3 dazu Adverb.
Hilfen: Namen zeigen, Tipp (Merkfrage zum Wort), Prüfen, Lösung zeigen. Merkkarte mit allen Symbolen auf der Auswahlseite.
Farben (eigene Zuordnung der App): Nomen blau, Artikel gelb, Adjektiv grün, Verb rot, Adverb beerenrot, Pronomen türkis, Präposition braun, Konjunktion grau.
Symbole und Farben stehen in `wortsymbole.js`, die Sätze in `wortarten.js`.

- **Zeitformen** (`zeitstrahl.js`): *Wann passiert es?* – Satz auf den Zeitstrahl legen (vor der Vergangenheit / Vergangenheit / jetzt / Zukunft), dann die Zeitform benennen; danach derselbe Satz in allen fünf Zeitformen, Verbteile farbig.
  *Was war zuerst?* – zwei Ereignisse ordnen; das frühere steht im Plusquamperfekt.

- **Groß oder klein? (Nomenprobe):** Begleiterprobe (auch versteckt in *beim, zum, im*) und Adjektivprobe; dann groß oder klein wählen.

## Deutsch: Sätze und Wörter

- **Satzglieder:** 1. Umstellprobe – Wort antippen, sein Satzglied rückt an Stelle 1, das Prädikat bleibt an Stelle 2.
  2. Symbole zuordnen, am Ende Satzbild. Symbole (eigene Farben der App): Prädikat großer roter Kreis, Subjekt großer blauer Kreis, Akkusativobjekt kleiner grüner Kreis,
  Dativobjekt grüner Ring, Adverbiale violetter Kreis – in `satzglieder.js` änderbar.
- **Wortbausteine:** Vorsilbe (blau) + Wortstamm (rot) + Endung (grün) für die Familien *fahr, spiel, schreib*; Wörter bauen und Wörter zerlegen.
  Die Liste gültiger Wörter steht in `wortbausteine.js`.
- **Das Feldermodell** (`felder.js`): Satzglieder in Vorfeld | linke Klammer | Mittelfeld | rechte Klammer | Nachfeld legen.
  *Hauptsätze* – Verbklammer; *Nebensätze und Komma* – Einleitewort in der linken, Verb in der rechten Klammer, danach das Komma setzen.

## Deutsch: Rechtschreibung

- **Doppelte Mitlaute – das Silbenhaus** (`silbenhaus.js`): Wort aus einer Rätselbeschreibung; erst entscheiden, ob der Vokal lang oder kurz ist.
  Bild: Haus (Anfang, Vokal, Schluss-Zimmer) plus Garage (2. Silbe). Kurzer Vokal → Schluss-Zimmer muss besetzt sein → Mitlaut doppelt (bzw. ck/tz).
- **Ableiten und Verlängern** (`wortfamilie.js`): ä/e, äu/eu durch ein verwandtes Wort, d/t, b/p, g/k durch Verlängern; Hilfswort auswählen, Buchstaben einsetzen, Wortfamilie mit markiertem Stamm.
- **das oder dass?** (`dassdas.js`): Ersatzprobe mit *dieses / welches / dies*; bei „dass“ leuchten Komma, Einleitewort und Verb am Ende.

## Deutsch: Lesen

- **Textmapping** (`textmapping.js`): Sachtext (Igel, Vulkane, Honigbiene) in vier Schritten: Überschriften markieren, fett gedruckte Schlüsselwörter markieren,
  Schlüsselwörter an die Text-Karte hängen, drei Fragen mit Rückverweis auf den Abschnitt beantworten.

## Deutsch: Grundlegendes mit einem Bild verbinden

Jeder Baustein verknüpft eine Regel mit einem festen Bild. Die Kinder handeln zuerst am Bild (antippen, legen, schieben), dann folgt die Regel.

- **Adjektive steigern** (`steigerung.js`, Wortarten): *Siegertreppe* – Grundstufe, Vergleichsstufe, Höchststufe auf drei Stufen, ein Männchen steigt mit.
  Unregelmäßige Adjektive (gut, viel, gern, hoch, nah) stehen auf einer goldenen *Sondertreppe*. Reiter: Treppe bauen / Selbst steigern.
- **Pronomen** (`pronomen.js`, Wortarten): Pronomen sind *Masken*, dahinter steckt ein Nomen. Maske antippen, dann das Nomen; bei zwei möglichen Personen „Unklar!“.
  Reiter: Wer steckt dahinter? / Maske aufsetzen (Wiederholung durch er/sie/es, ihm/ihr, ihn ersetzen).
- **Nomen-Puzzle** (`komposita.js`, Sätze und Wörter): Bestimmungswort + Grundwort als Puzzleteile mit Artikel-Fahne. Die Fahne des letzten Teils wandert nach vorn,
  der Großbuchstabe des zweiten Teils wird klein, Fugenlaute (n, s) als eigenes Teil. Reiter: Zusammensetzen / Zerlegen.
- **Die vier Fälle** (`faelle.js`, Sätze und Wörter): vier *Türen* mit Fragewort (Wer oder was? · Wessen? · Wem? · Wen oder was?). Das Nomen geht durch jede Tür
  und „zieht sich um“. Reiter: Durch die Türen (Formen zuordnen, Beispielsatz hinter der Tür) / Welche Tür? (Fall im Satz bestimmen).
- **Satzarten** (`satzmelodie.js`, Satzzeichen): *Stimmmelodie* – Linie geht am Ende runter (.), hoch (?), dick und laut (!). Anhören über die Sprachausgabe des Geräts.
  Hinweis in der App: Bei W-Fragen geht die Stimme oft nicht hoch. Reiter: Melodie → Zeichen / Zeichen → Melodie.
- **Wörtliche Rede** (`rede.js`, Satzzeichen): Die Rede ist eine *Sprechblase*: Wo sie aufgeht „ (unten), wo sie zugeht “ (oben). Zeichen in Lücken tippen.
  Reiter: Begleitsatz vorne / Begleitsatz hinten.
- **Komma im Satzgefüge** (`satzzug.js`, Satzzeichen): Hauptsatz = Zug mit Lok, Nebensatz = Wagen, Bindewort = gelber Kupplungswagen, Verb = roter Wagen,
  Komma = Kupplung. Kupplung wählen → Verb-Wagen ans Ende → (bei „Wagen vorne“ Hauptsatz-Verb nach vorn) → Komma-Lücke antippen.
- **Lang oder kurz?** (`vokallaenge.js`, Rechtschreibung): *Gummiband* – langer Vokal dehnt das Band, kurzer lässt es schnappen. Dann ie/i bzw. ß/ss wählen.
  Zwielaute zählen wie lang. Anhören über die Sprachausgabe des Geräts. Ergänzt das Silbenhaus.
- **Wortfelder** (`wortfeld.js`, Wortschatz): *Regler* mit Stufenbildern (Schallwellen, Thermometer …). Reiter: Ordnen / Regler einstellen (Lücke im Satz füllen).
- **Ober- und Unterbegriffe** (`oberbegriffe.js`, Wortschatz): *Schrank mit Schubladen*. Reiter: Einräumen / Beschriften (Schilder anbringen, zwei passen nicht).
- **Spannungsberg** (`spannungsberg.js`, Schreiben): Abschnitte einer Geschichte an Einleitung, Hauptteil, Höhepunkt (Gipfel) und Schluss legen; ein Wanderer steigt mit.
- **Argumentieren** (`argument.js`, Schreiben, eher Klasse 6/7): *Tisch mit drei Beinen* – Behauptung, Begründung, Beispiel. Fehlt ein Bein, kippt der Tisch.
  Reiter: Tisch bauen (ein Satz passt nicht) / Was fehlt?

Farben im Deutsch-Bereich sind eine eigene Zuordnung der App (siehe `wortsymbole.js` und `satzglieder.js`).

## Hintergrund je Fach

`hintergrund.js` hat ein Motiv je Fach (Startseite: Mischung). Für ein neues Fach dort einen Eintrag ergänzen
und in `app.css` die Farben unter `.hintergrund[data-thema="…"]`.



## Neue Bereiche ergänzen

Die Menüstruktur steht in `menue.js`. Ein Knoten mit `kinder` wird als Kachelmenü gezeigt,
ein Knoten mit `modul` öffnet einen Baustein. Bausteine ohne Aufgabenwahl stehen in `app.js` in der Liste `DIREKT`
(Modulname → Startfunktion). Kachelbilder stehen als Vektorgrafik in `bilder.js`.
Neue Bausteine nutzen `geruest.js` (Kopf, Reiter, Sprechblase, Material links, Aufgabe rechts).

## Dateien

- `index.html`, `app.css`, `app.js` – Gerüst, Zugang, Menü, Navigation. Bausteine in `DIREKT` stehen als `[Datei, Startfunktion]` und werden erst beim Öffnen der Kachel geladen.
- `sw.js` – Zwischenspeicher auf dem Gerät (Service Worker): Dateien gelten 3 Stunden, bei Serverproblemen nimmt die App die gespeicherte Fassung. **Nach jeder Änderung `VERSION` in `sw.js` hochzählen**, dann sehen alle Geräte die neue Fassung sofort beim nächsten Öffnen.
- `arbeitsplatz.js` – Aufgabe, Material, Rechnung und Hilfen verbinden
- `addition.js`, `subtraktion.js`, `multiplikation.js`, `division.js` – die Rechenarten
- `material.js` – Perlen (SVG-Bausteine: Stange aus 10 Perlen, Platte aus 100 Perlen, Würfel), Plättchen, Tabletts, Figuren
- `animation.js` – Animationen fürs Umtauschen (10 → 1) und Entbündeln (1 → 10)
- `schrift.js` – Raster der schriftlichen Rechnung und Auswertung
- `aufgaben.js` – Zufallsaufgaben und Prüfung eigener Eingaben
- `stellen.js`, `hilfen.js` – Stellenwerte und gemeinsame Bausteine
- `geruest.js` – gemeinsames Gerüst und Hilfsfunktionen der neuen Bausteine
- `teiler.js`, `sieb.js`, `primbaum.js`, `gesetze.js`, `potenzen.js`, `buehne.js` – Rechnen mit natürlichen Zahlen
- `teilen.js`, `streifen.js`, `unterschied.js`, `ueberschlag.js` – Rechnen verstehen
- `schaetzen.js`, `uhr.js`, `dreiecke.js`, `raum.js` – Ergänzungen (Größen, Zeit, Geometrie, Raum)
- `prozent.js` – Prozent-Dreieck
- `prozentbruch.js` – Prozente als Hundertstel (Klasse 6)
- `enter.js` – Enter-Taste für alle Aufgaben: prüfen, nach richtiger Lösung nächste Aufgabe
- `kopfrechnen.js` – Kopfrechnen (Plus/Minus mit freiem Abakus, kleines Einmaleins)
- `abakus.js`, `stellenwerttafel.js`, `einheitentafel.js`, `schrittstrahl.js` – Stellenwerte
- `rechenrahmen.js`, `zahlenstrahl.js`, `umtauschen.js`, `geld.js`, `diagramm.js` – Zahlen und Größen
- `spiegel.js`, `vierecke.js`, `koordinaten.js`, `winkel.js` – Symmetrie und Figuren
- `auslegen.js`, `zerlegen.js`, `umfang.js`, `einheiten.js` – Flächen und Umfang
- `netze.js`, `quader.js`, `ansichten.js` – Körper und Volumen
- `bruchkreise.js`, `bruchstreifen.js`, `anteile.js`, `bruchteil.js`, `bruchumformen.js`, `bruchstrahl.js` – Brüche
- `bruchbild.js`, `bruchplus.js`, `bruchmal.js`, `bruchdurch.js` – Bruchrechnen (Plus, Minus, Mal, Geteilt)
- `erklaerfilm.js` – Abspieler für die Erklärfilme
- `suche.js`, `jahrgaenge.js` – Suche (fehlertolerant) und Jahrgangsstufen der Kacheln
- `vorzeichen.js`, `plusminus.js` – Rationale Zahlen
- `dezimal.js`, `dreiformen.js`, `bruchdezimal.js`, `runden.js`, `periode.js`, `plausibel.js` – Dezimalzahlen, Bruch–Dezimal–Prozent, Runden, Größen, Periode
- `zuordnung.js`, `terme.js`, `zufall.js`, `winkel.js` – Zuordnungen, Terme/Waage, Wahrscheinlichkeit, Winkel
- `variablen.js`, `darstellungen.js`, `graphengeschichten.js`, `antiprop.js`, `kosy.js` – Zuordnungen Klasse 7 (Variable, Multirepräsentation, Graphen, antiproportional)
- `wortsymbole.js`, `wortarten.js`, `nomenprobe.js`, `satzglieder.js`, `wortbausteine.js`, `felder.js`, `zeitstrahl.js` – Deutsch: Wortarten und Sätze
- `silbenhaus.js`, `wortfamilie.js`, `dassdas.js`, `textmapping.js` – Deutsch: Rechtschreibung und Lesen
- `steigerung.js`, `pronomen.js`, `komposita.js`, `faelle.js`, `satzmelodie.js`, `rede.js`, `satzzug.js`, `vokallaenge.js`, `wortfeld.js`, `oberbegriffe.js`, `spannungsberg.js`, `argument.js` – Deutsch: Grundlegendes mit einem Bild verbinden
- `werk.js`, `werk-prozent.js` – Mathe-Werkstatt Block A: Prozentstreifen, Komma-Rutsche, Dezimal-Mal und -Durch, Kreisdiagramm, Verhältnis-Balken
- `werk-zahlen.js` – Mathe-Werkstatt Block B: Mittelwert ausgleichen, ggT/kgV mit Stabzügen, Quersummen-Trick, Bis zur Million, Zahlengerade mit Spiegel, Algebra-Kacheln
- `werk-geometrie.js` – Mathe-Werkstatt Blöcke C/D: Winkelsumme, Geradenkreuzungen, Zirkel-Werkstatt, Parallelogramm/Trapez umbauen, Quadernetz, Ballon-Waage, Drehen/Verschieben, Zwei Würfel
- `werk-deutsch.js` – Deutsch-Werkstatt Block E: Verb als Magnet, Attribut-Anhänger, Aktiv/Passiv-Scheinwerfer, Verknüpfungs-Weichen, Verwandlungsmaschine, Hörensagen-Brille
- `werk-deutsch2.js` – Deutsch-Werkstatt Block F: Werkzeugkasten, Merkwörter-Schatzkiste, Morphem-Fugen, Erzähl-Kamera, Kamerafahrt, Saftpresse, Überarbeitungs-Werkstatt (teils mit Theo-Texten und -Bildern)
- `werk-theo.js` – Lesen mit Theo, Block G: Echo-Flug, Flügelschläge, Kopfkino-Bühne, Pronomen-Faden, Dominokette, Weggabelung, Nebelwörter, Helfer-Gegner-Mobile, Lese-Rabenrat
- `werk-dt-komma.js` – d oder t am Wortende (Wörter mit Verlängern-Lupe, dann Lückentexte) und Kommas im Text (setzen, dann Regel zuordnen)
- `menue.js`, `bilder.js`, `hintergrund.js`, `logo.js` – Menü, Kachelbilder, Hintergründe, Icon
- `manifest.webmanifest`, `icon*.png`, `icon.svg` – für den Home-Bildschirm

## Starten

Die App braucht einen Webserver (ES-Module laufen nicht per Doppelklick als Datei).
Über GitHub Pages: Repository anlegen, alle Dateien hochladen, unter *Settings → Pages* „Deploy from branch“ wählen.
