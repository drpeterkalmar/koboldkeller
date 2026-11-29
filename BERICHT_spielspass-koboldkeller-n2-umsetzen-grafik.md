# Koboldkeller – Spielspaß-Ideen umgesetzt + Grafik verschönert (Job spielspass-koboldkeller-n2-umsetzen-grafik), 29.11.2026

Auftrag (Peter 28.11.): „gleich als Folgejob alles umsetzen bitte, und die Grafik überall verschönern“. Basis: `BERICHT_spielspass-koboldkeller-n1.md`.
**Spielen:** https://drpeterkalmar.github.io/koboldkeller/ · **Alter Look:** `?schmuck=0` (wie v14.9) bzw. `?deko=0` (wie v12).

## Was ist neu (Alltagssprache)
**Ideen aus der Spielspaß-Prüfung** (jede einzeln abschaltbar):
1. **Mutprobe auf Ebene 1** (`?abzweig=0`): In einem Raum nahe am Eingang steht eine Truhe in der Ecke, abgeschirmt von einer Reihe
   Pieks-Platten. Wer sich traut (Takt abpassen oder 💨 drüber), bekommt sicher ein Upgrade. Der Weg zur Treppe führt nicht über die
   Platten. Nach 4 s kommt die Ansage „💎 Mutprobe: Truhe hinter Pieks-Platten — trau dich oder sicher zur Treppe?“, und die Truhe leuchtet.
2. **Moosbart sieht nicht mehr aus wie die Spielfigur** (`?moosbart=0`): Haut aus Rinde, ein Geweih aus Zweigen mit Blättern statt
   Kobold-Ohren, dunkler Moosbart, braunes Gewand, Moos-Umhang. Bilder: `tests/n2/shots/boss_nah_alt.jpg` / `boss_nah_neu.jpg`.
3. **Blende mit Inhalt** (`?blende=0`): Beim Ebenenwechsel ist das Bild nicht mehr schwarz. Die Weltfarbe leuchtet, und Name, Ebene, Welt
   und gegebenenfalls „👑 Boss“ stehen da, auch quer (dort fehlte der Titel bisher).
4. **Fenster quer ohne Scrollen** (`?querfenster=0`): Menü (zwei Spalten), Siegkarte (Knöpfe nebeneinander) und die 5 Talente (zwei Spalten)
   passen quer ganz ins Bild.
5. **Meldungs-Ruhe** (`?meldungen=0`, neu nach Richter-Runde 1): Es stehen höchstens 2 Meldungen gleichzeitig im Bild (quer 1, etwas
   kleiner), die neueste verdrängt die älteste. Meldungen des alten Kobolds erscheinen nach „Neues Abenteuer“ nicht mehr im neuen Spiel.
6. **Kobold hinter dem Boss deutlicher** (`?koboldvorn=0`): Die Silhouette aus v14.9 hat jetzt 85 % statt 55 % Deckkraft.

**Verschönerungen** (10 Stück, nach Wirkung pro Kosten; `src/schmuck.js` + CSS, alle mit `?schmuck=0` aus):
- S1: Gegner atmen im Stand, Schleime wabbeln.
- S2: Ein weicher Leuchtring unter dem Kobold, damit man die eigene Figur sofort findet.
- S3: Eine Lichtsäule beim Level-Aufstieg.
- S4: Ein kurzer Treffer-Stern.
- S5: Die Lebensleiste blitzt rot bei Schaden und pocht bei wenig Leben.
- S6: Die Siegkarte hat drehende Lichtstrahlen und Konfetti.
- S7: Glitzer im Menü.
- S8: Leichter Bodennebel in den Kellern (nur bei voller Qualität).
- S9: Ein Lichtfächer hinter dem Ebenen-Titel.
- S10: Eine Ring-Welle beim Antippen der Aktions-Knöpfe.

**Wie es sparsam bleibt:**
- Es gibt nur vorgezeichnete Sprites im vorhandenen Leucht-Durchgang, keinen Vollbild-Effekt und kein Bloom/SSAO.
- Neu ist nur die Datei `schmuck.js` (+7 KB gzip).
- Alles hängt an der Qualitäts-Automatik: Stufe 0 zeigt alles, Stufe 1–2 ohne Nebel, Stufe 3 nur Leuchtring und Atmen (beides fast kostenlos).
- Bei „Bewegung reduzieren“ gibt es keinen Nebel, kein Pulsieren und keine CSS-Dauer-Animationen.
- Ein versteckter Tab zeichnet nichts (unverändert, Check V35c).
- Die Optik hat einen eigenen Zufall, die Beute ist mit und ohne Deko gleich (V35b grün).

## Spielspaß-Prüfung M1…D3 (gleiche Szenarien G1–G3, gleicher Seed 7 wie n1)
Je Runde bewerteten zwei getrennte Richter (frische Agenten, nur Bildbögen + Spur, kein Code). Zusätzlich gab es eine **Eichung**: Zwei
Richter von heute haben die **alten** n1-Aufnahmen (v14.9) noch einmal bewertet, um die Streuung zu sehen. Alle Einzelwerte stehen in
`tests/spass/n2_richter.json`.

| Punkt | vorher (n1) | Eichung alt (heute) | Runde 1 | Runde 2 | Runde 3 (Endstand) | **nachher** (R2+R3) |
|---|---|---|---|---|---|---|
| M1 Eingabe wirkt | 0,5 | 1 | 0,75 | 1 | 0,5 | **0,75** |
| M2 Rückmeldung | 1 | 1 | 1 | 1 | 1 | **1** |
| M3 Sieg/Niederlage/Neustart | 1 | 1 | 1 | 1 | 1 | **1** |
| M4 kein Hänger | 0,5 | 0,5 | 0,5 | 0,5 | 0,5 | **0,5** |
| F1 auf einen Blick | 0,5 | 0,5 | 0,75 | 0,5 | 0,75 | **0,63** |
| F2 HUD am Handy | 0,75 | 0,5 | 0,5 | 0,75 | 0,5 | **0,63** |
| F3 Zustandswechsel | 1 | 1 | 1 | 1 | 1 | **1** |
| A1 Stil | 1 | 1 | 1 | 1 | 1 | **1** |
| A2 Lebendigkeit | 0,75 | 0,5 | 1 | 1 | 0,75 | **0,88** |
| A3 Saft | 1 | 1 | 1 | 1 | 1 | **1** |
| D1 Entscheidung 1. Minute | 0,5 | 0,5 | 1 | 1 | 1 | **1** |
| D2 Neues alle 1–2 min | 1 | 1 | 1 | 1 | 1 | **1** |
| D3 Grund weiterzuspielen | 1 | 1 | 1 | 1 | 1 | **1** |
| **Gesamt** | **0,79** (n1-Angabe; Zeilensumme 10,5 = 0,81) | 0,81 | 0,88 | 0,90 | 0,85 | **0,88** (11,4/13) |

**Gate (alle M = 1, Gesamt ≥ 0,7, kein Punkt schlechter): nicht bestanden.** Gesamt ≥ 0,7 ist erreicht (0,88), aber M4 bleibt bei 0,5
und M1 liegt bei 0,75.

**F2 liegt mit 0,63 unter dem n1-Wert 0,75.** Die Richter von heute geben dem alten Stand aber ebenfalls nur 0,5. Ihre Gründe sind
abgeschnittene Fenster quer und gestapelte Meldungen, und genau das ist jetzt behoben. Ich werte den Abfall deshalb als Streuung der
Richter und nicht als Rückschritt. Ein Beispiel für die Streuung: Dieselbe G1-Aufnahme bekam für M1 einmal 1 und einmal 0,5.

Messgrößen der Ideen:
- **D1:** Alle 6 Richter der Runden 1–3 geben 1 statt 0,5 (Ziel ≥ 0,75 ✔). Die G1-Spur zeigt die Mutprobe nach 30–38 s (Ziel: vor 60 s ✔).
- **F1:** In den Runden 1–3 verwechselt kein Richter mehr Moosbart mit der Spielfigur. Beim alten Stand nennt die Eichung die Verwechslung
  weiterhin („Moosbart sieht aus wie eine vergrößerte Spielerfigur“). F1 = 1 bei beiden Richtern ist aber nicht erreicht, weil die
  Richter jetzt „Figur steckt im Boss-Bild“ und grüne Schleime bemängeln.
- **M4/Blende:** Kein Richter meldet mehr ein schwarzes Bild beim Wechsel. Nur Runde 2 nennt einmal G1 #23, ein Bild vor der
  Ebenen-Blende. Die Blende dauert unverändert ≈ 0,4–0,6 s (Back-Worker).

Während der Prüfung behoben (Runde 1 → 2 → 3):
- Meldungen standen quer über der Figur → Meldungs-Ruhe.
- Das Talent-Fenster war quer beim Öffnen über ⭐ abgeschnitten → es bleibt jetzt oben stehen.
- Beim Ebenenwechsel stand der Titel doppelt → der Blenden-Text verschwindet sofort.
- Meldungen des alten Laufs erschienen im neuen Spiel → sie verfallen jetzt.
- Die Warteschlange für Meldungen aus Runde 2 hat Level-Meldungen verspätet (Runde 3) und den Hinweis „Keine Blasen“ verschluckt
  (Check V1 rot) → ersetzt durch „neueste verdrängt älteste“, V1 ist wieder grün.

## Messung (Handy-Profil: CPU 4× gedrosselt, DPR 2, 412×915 / 915×412, Software-Raster, Hauptthread-Zeit je Bild, je Szene 10 s)
Alt = v14.9 aus `origin/main` (eigener Server), neu = dieser Stand, abwechselnd im selben Browser. Rohdaten: `tests/perf/perf_n2_*.md`.

| Format | Stufe | Szene | p95 alt → neu (p50 alt → neu) | Bemerkung |
|---|---|---|---|---|
| hoch | 0 | Stadt | 243,6 → 226,1 ms (207,9 → 206,4) | |
| hoch | 0 | Kampf | 250,4 → 243,5 ms (208,5 → 207,0) | |
| hoch | 0 | Boss | 444,8 → 236,9 ms (203,8 → 207,2) | alt mit Ausreißer |
| hoch | 0 | Wechsel | 204,8 → 211,8 ms (+3,4 %) (169,9 → 169,3) | Gegenprobe 4×; erster Lauf 225 → 262 = Ausreißer |
| hoch | 3 | Stadt / Kampf / Boss / Wechsel | 88,3 → 85,4 · 112 → 90,8 · 92,9 → 96,2 (+3,6 %) · 69,0 → 64,6 ms | |
| quer | 0 | Kampf / Boss / Wechsel | 258,8 → 246,6 · 269,1 → 253,5 · 254,6 → 212,0 ms | Gegenprobe 3×, nach Nebel-Sparen |
| quer | 0 | Stadt | 238,4 → 249,1 ms (+4,5 %) | erster Lauf |
| quer | 3 | Stadt / Wechsel | 110 → 92,7 · 77,8 → 80,2 ms (+3,1 %) | Gegenprobe 4× |
| quer | 3 | Kampf / Boss | 105,4 → 93,1 · 101,4 → 96,6 ms | |

Ergebnis:
- Der schlechteste Fall ist **p95 +4,5 %** (Budget +10 %).
- Die niedrigste Stufe ist gleich oder besser, im Rahmen des Rauschens (±5 %; dieselbe Einstellung schwankt auf diesem Mac bei
  Einzel-Ausreißern um bis zu Faktor 2).
- Im ersten Quer-Lauf lag Stufe 0 bei +8 … +13 %. Danach habe ich den Bodennebel kleiner gemacht und auf Stufe 0 begrenzt; die Gegenprobe
  lag dann bei −5 … −17 %.
- **Ladegröße** bis spielbereit: 1 050 → 1 057 KB gzip (**+7 KB**, Budget +1 MB).
- 0 externe Anfragen, offline wie bisher, keine Fremd-Assets.

## Tests
- **Node** `node --test tests/node/*.test.mjs`: 73/73. Neu ist `mutprobe.test.mjs` mit 500 Seeds: 99,4 % haben eine Mutprobe, die Truhe ist
  zu 100 % nur über die Platten erreichbar, die Treppe zu 100 % ohne Platten, die Karte bleibt unverändert. Der Weg ab Eingang ist im
  Median 20 Kacheln lang.
- **`node tests/n2/n2_check.mjs`**: 22/22, hoch und quer. Geprüft werden Mutprobe, Ansage, Truhe öffnet mit Upgrade, Blende zeigt den Namen,
  Moosbart, Schmuck an, Meldungs-Ruhe, alle Regler aus = alt und 0 Seitenfehler.
- **`tests/n2/fenster.mjs`**: Menü, Sieg und Talente sind quer im Bild.
- **`tests/spass/reparatur_check.mjs`**: alle PASS. Die Prüfung „alles aus“ schaltet jetzt auch die neuen Regler aus, und R2 wartet bis zu 7 s
  auf die Testmeldung.
- **`tools/checks_v13.mjs`**: 6/6 (Deko, gleiche Beute, Bewegung reduzieren, Speicher, Kosten).
- **`tools/check.mjs` Teil 1**: Lauf 1 62/64, Schlusslauf 61/64. Rot sind nur Bildraten-Checks bei hoher Mac-Last (Last ≈ 5,5):
  - A16 (Audio-Vorrendern im Menü) war schon in n1 rot.
  - A15 lag im Median bei 55,6 → 55,1 fps, mit einem Ausreißer auf 42,6.
  - A3b lag in Lauf 1 mit derselben Grafik bei 60,1 fps (grün), im Schlusslauf bei 30,9 fps.
- **`tools/check.mjs` Teil 2** (V18–V31) wurde nicht gefahren: Er läuft 18 min und berührt die Änderungen nicht (Editor, Kostüme, Spielstände).
- **Spieler-Läufe G1–G3** (4× gefahren): 0 Seitenfehler, 0 Abbrüche. Live-Check: siehe Abschluss.

## A/B-Links
- `?schmuck=0`: Verschönerungen aus, Look wie v14.9.
- `?deko=0`: Look wie v12.
- Einzeln abschaltbar: `?abzweig=0`, `?moosbart=0`, `?blende=0`, `?querfenster=0`, `?meldungen=0`, `?koboldvorn=0`.
- Alle Regler zusammen aus = v14.9.
- Collagen vorher/nachher: `tests/shots/deko/vergleich_n2_hoch.jpg`, `vergleich_n2_quer.jpg`.
- Einzelbilder (Mutprobe, Blende, Moosbart, Level-Up, Fenster alt/neu): `tests/n2/shots/`.

## Weggelassen / offen
- **Bot-Messung „nimmt die Truhe in ~50 % der Läufe“** (Messgröße aus n1, Idee 1): Nicht gemessen, weil der Bot nur auf Gegner und die
  Treppe tippt. Ersatz-Messgrößen sind die Spur, die Richter (D1 = 1) und der Node-Test.
- **M4 0,5** (offen): Die Richter nennen „Figur steckt im Boss-Bild“, „Tränke 6/5“ und „Schnellster Durchlauf 0:23“. Die beiden letzten
  sind Folgen der Test-Abkürzungen (`KK.give`, `KK.goto`) und keine Spielfehler. Das Boss-Bild-Problem ist mit der Silhouette (85 %)
  gemildert, aber nicht gelöst. Nächster Schritt wäre, den Boss bei Überlappung stärker auszublenden oder den Kobold auszuschneiden.
- **M1 quer:** Der Test-Spieler braucht quer viele Halte-Gesten bis zum Stadt-Portal. Das liegt am Skript (Halte-Gesten auf einem
  Strohwichtel), ist aber nicht bis zur Ursache nachgestellt (`tests/spass/spielnotizen.md`).
- **HUD quer klein** (F2): unverändert. Peters HUD-Aufbau habe ich nicht angefasst.
- **Große Texte übereinander** (LEVEL n! über BESIEGT!/GESCHAFFT!): bekannt, nicht geändert.

SCHOEN-ERGEBNIS: spiel=koboldkeller note_vor=0.79 note_nach=0.88 gate=nein version=14.11 ideen_umgesetzt=3 verschoenerungen=10 p95_delta=+4.5%

## Abschluss
Koboldkeller hat jetzt alle drei Spielspaß-Ideen und 10 Verschönerungen, Version 14.11 ist live.
Auf Ebene 1 lockt eine Mutprobe-Truhe hinter Pieks-Platten. Boss Moosbart sieht nicht mehr wie die Spielfigur aus, und beim Ebenenwechsel steht der Ebenen-Name statt Schwarz.
Quer passen Menü, Siegkarte und Talente ohne Scrollen ins Bild. Es stehen höchstens 1–2 Meldungen gleichzeitig da.
Grafik: Gegner atmen, unter dem Kobold leuchtet ein Ring, beim Level-Aufstieg steigt eine Lichtsäule auf, in den Kellern liegt Bodennebel, und der Sieg hat Lichtstrahlen und Konfetti.
Die Spielspaß-Note steigt von 0,79 auf 0,88. Die Wahl in der ersten Minute steigt von 0,5 auf 1.
Das Handy arbeitet höchstens 4,5 % mehr (erlaubt sind 10 %), die Ladegröße steigt um 7 KB.
Die strenge Freigabe fehlt weiter: „kein Hänger“ bleibt bei 0,5, weil die Figur im Bosskampf hinter dem Boss schwer zu sehen ist.
Zum Vergleich zeigt der Link mit ?schmuck=0 den alten Look, und jede Neuerung lässt sich einzeln abschalten.
