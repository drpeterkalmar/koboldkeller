# 🍄 Koboldkeller 2

Ein liebevolles Mobile-Action-RPG für Kinder (7–11): Chibi-Kobolde mit XXL-Glitzeraugen, Hades-Kampfgefühl
in Kawaii-Optik — warmes Licht, flackernde Fackeln, Hit-Stop, Screenshake, Partikel, „Puff + Glitzer".
20 Ebenen in 5 Welten, **jede 2. Ebene ein Boss** (Mini-Bosse auf 2/6/10/14/18, Hauptbosse auf 4/8/12/16), ganz unten der **Kellerkönig**.
100 % eigener Code (MIT), prozedurale Grafik, keine externen Requests, kein Build.

**▶ Spielen:** https://drpeterkalmar.github.io/koboldkeller/ (nach Deploy durch den Auftraggeber)

## Steuerung
| Handy | Tastatur | Aktion |
|---|---|---|
| Tipp auf den Boden | Klick | Laufen (Wegfindung um Wände, auch weit bis an den Bildschirmrand) — Finger halten = weiterlaufen, solange er liegt (v8) |
| Daumen links unten ziehen | WASD / Pfeile | Virtueller Joystick (abschaltbar) |
| Tipp auf Gegner | — | hinlaufen & angreifen |
| ⚔️ (halten = Dauerfeuer) | 1 / Leertaste / J | Rundumschlag 360°, Radius 3 Kacheln |
| 🫧 | 2 / K | Seifenblasen (zielen selbst, Flächenschaden) — **1 Schuss = 1 Munition**, jeder besiegte Gegner gibt neue |
| ✨ | 5 / E | Spezialangriff (leuchtet, wenn 3 🍄 Glitzerpilze die Spezial-Leiste gefüllt haben) — je Tierart eigener Look |
| 💨 | 3 / Shift / L | Ausweichsprung weg vom nächsten Gegner (kurz unverwundbar) |
| 🧪 | R / Q / 4 | Trank (+50 % ❤️) |
| ⭐ / 🎒 / ⏸️ | I / Esc | Talente verteilen (⭐ tippen) · Rucksack (Talente, Hüte, 🪞 Aussehen in der Stadt) · Pause |

**🧭 Weg-Pfeil (v7):** Bleibt der Kobold 2 s stehen (keine Bewegung, keine Eingabe), leuchtet kurz ein kleiner Funkel-Pfeil in
Weltfarbe neben ihm am Boden auf — entlang des Weges (Wegfindung, nicht durch Wände) zur Treppe bzw. zum 20. Portal, bei
versiegelter Treppe zum Boss, in der Stadt zum Portal der tiefsten freigeschalteten Ebene. Nicht im Bosskampf, im Oma-Dialog oder
während einer Titelkarte. Abschaltbar in ⏸️ „🧭 Weg-Pfeil“. Zeiten per URL, z. B. `?arrowIdle=1&arrowShow=3`.

**⚡ Tempo (v8, [V8_BERICHT.md](V8_BERICHT.md)):** Der Kobold läuft 4,7 statt 3,6 Kacheln/s (+31 %); Schritte und Kamera laufen mit.

## Welt
- **Koboldstadt** (Hub): Brunnen heilt & füllt Tränke auf, Oma Pilzhut erklärt alles (Tutorial, überspringbar),
  Strohwichtel zum Üben, **🪞 Friseur-Spiegel** (Charakter-Editor).
  **v8: Vom Brunnen führt je Welt ein eigener bunter Weg** (🌿 Moos links → 💎 Kristall → 🍭 Zucker unten → ❄️ Frost → 🔥 Glut rechts)
  zu einem **Welttor** (zwei Pfosten, Wimpel-Girlande, Welt-Schild) mit **einem Portal je Ebene** (1–4, 5–8, …). Jede Ebene bis zur
  tiefsten erreichten ist wählbar; Boss-Ebenen tragen 👑, Mini-Boss-Ebenen ⚡, noch nicht erreichte 🔒 (mit Hinweis). Steht man am Tor,
  zeigt ein Schild Ebene + Namen des nächsten Portals. Brunnen → jedes Portal ≤ 2,5 s. Ein Portal startet sofort, wenn man es antippt;
  wer nur darüberläuft, löst nichts aus (erst nach kurzem Stehenbleiben).
- **Jede Ebene** hat einen eigenen Namen (z. B. „Die Flüsternden Moosgärten", „Der Bonbonbach") und eine eigene Farbnuance.
  Das 🏠-Heim-Portal neben dem Eingang taucht erst nach 20 s Spielzeit auf (kein versehentliches Zurücklaufen).
- **Moosgrotte (1–4) · Kristallhöhle (5–8) · Zuckerkeller (9–12) · Frostkeller (13–16) · Glutkeller (17–20)** —
  jede Welt mit eigener Palette, Deko, Licht, Ambient-Partikeln und Gegnern
  (Fledermaus, Schleim, Wichtel, Irrlicht, Kristallkäfer, Pilzling, Gespenstchen, Flämmchen).
- **Mini-Bosse** (v5) auf 2 / 6 / 10 / 14 / 18 — jeder ein eigenes Wesen mit zwei eigenen, angekündigten Angriffen und 2 Phasen:
  Schlabbo (Riesen-Moosschleim: Glibber-Spucke, Bauchplatscher) · Funkelflatter (Kristall-Fledermaus: Kristall-Echo, Schallring) ·
  Lolli-Lutz (Zuckerpilz-Riese: Streusel-Hüpfkästchen, Brause-Puff) · Bibber (Schneegespenst: Frost-Atem, Buh-Blinzeln) ·
  Glutpanzer Gustav (Lava-Käfer: Lava-Kleckse mit Glut-Pfützen, Hornstoß). Kleinere Titelkarte/Leiste, eigene Musikvariante.
- **Boss-Arenen** (v5): jede Boss-Ebene hat eine große Arena (14 → 24 Kacheln, mit der Tiefe wachsend) mit Säulen als Deckung,
  Boden-Mosaik und Welt-Licht. Sobald man drin ist, schließen sich die Tore (Ranken, Kristall-Gitter,
  Zuckerstangen, Eiszapfen, Lava-Steine); **Handlanger** erscheinen laufend in Wellen am Rand (0,8 s vorher ein Spawn-Kreis),
  Anzahl/Takt steigen mit Tiefe und Phase (höchstens 3–9 gleichzeitig). Beim Sieg verschwinden **alle** Handlanger mit Glitzer.
- **Boss-Auftritt (v11, [V11_BERICHT.md](V11_BERICHT.md)):** Vor dem Kampf ist der Boss **gar nicht da** (nicht sichtbar, nicht
  treffbar, nicht mit Seifenblasen von außen anlockbar). Erst wenn der Kobold ganz in der Arena steht (≥ 1,5 Kacheln hinter der
  Torlinie, nicht im Torbogen), schlagen die Tore zu und der Boss **wächst aus dem Boden**: Beben mit sternförmig leuchtenden Rissen →
  Boden bricht auf (Blitz, Brocken-Fontäne, Lichtstrahl) → der Boss steigt aus dem Loch, Welt-Material rieselt ab (Moos, Kristall,
  Streusel, Eis, Glut) → Landung mit Schockwelle, kurzer Zeitlupe und Titelkarte. Flug-Minis schießen aus dem Loch und schweben ein.
  Dauer ≈ 2,3–2,7 s (Kellerkönig 3,5 s), der Kobold ist währenddessen unverwundbar. Der Krater bleibt liegen.
- **Treppe auf Boss-Ebenen versiegelt** (v5-Bugfix): solange der Boss lebt, ist die Treppe (Ebene 20: das 20. Portal) eine
  versiegelte Platte — nicht betretbar, kein Licht, nicht auf der Minikarte. Nach dem Sieg zerbricht das Siegel sichtbar.
  Besiegte Bosse werden gespeichert: dort bleibt die Treppe offen und der Kampf ist freiwillig.
- **Bosse** auf 4 / 8 / 12 / 16 (Moosbart, Glitzerzahn, Zuckerschnute, Frostnase): Intro-Titelkarte, große Lebensleiste,
  **3 Phasen** (ab 66 % neue Angriffe, ab 33 % Wut-Phase), je Welt eigene Signatur-Angriffe mit Warnkreisen/-linien
  (Sporen, Ranken, Kristallregen, Prisma-Strahlen, Bonbon-Bomben, Zuckerrausch, Eiszapfen, Schneebälle, Meteore, Flammenkreuz),
  Sieg mit Zeitlupe, Konfetti und Münzregen, Hut-Beute.
  **Ebene 20:** der riesige, knallrote Kellerkönig mit roter Krone und Flammen-Aura (+ Feuerring).
  Sieg per Boss-Kill → Siegesbildschirm + **Ehrenhall** (Top 5 Münzen / Zeit). Das 20. Portal öffnet sich erst, wenn der
  Kellerkönig einmal besiegt ist (danach auch als zweiter Siegesweg bei weiteren Durchläufen).
- Loot mit sichtbarer Änderung: Waffenstufen (Knüppel → Holz- → Kristall- → Sternen- → Regenbogenschwert),
  Zauberstab (mehr Blasen), Glitzersteine (Blasenkraft), Boss-Hüte (+2 ❤️), ❤️-Herzen, Truhen, Töpfe, Glitzerpilze (laden ✨).
- **Obergrenzen:** Max-❤️ 60, 🧪 5 Tränke, 🫧 20 Munition (+4 je Blasen-Talent). Überzähliges wird zu 🪙 (Anzeige „voll").
- **Talente:** pro Level-Aufstieg 2 Punkte für 💪 Kraft, ❤️ Leben, 👟 Tempo, 🫧 Blasen, 🧲 Magnet (je max. 10), kostenlos
  neu verteilen in der Stadt. **Magnet:** Münzen 3,5 / Sachen 2,5 Kacheln (+ 🧲).
- **Charakter-Editor** (beim Erstellen und am Spiegel): 8 Tierarten, Fell-, Augen-, Outfit-, Haarfarbe, 10 Frisuren, 2 Ohrenformen,
  Extras (Brille, Blume, Schleife, Sommersprossen, Sternspange), große Live-Vorschau.
  **🎲 Würfel (v7):** würfelt Name **und** kompletten Look (Hüpfer + Doppeldreher + Funkeln in der Vorschau). Nur hübsche
  Kombinationen über die Harmonie-Tabelle `LOOK_RULES` in `src/config.js` (Fell passend zur Tierart, Kontrast Fell↔Outfit,
  Haar passend oder bewusst bunt, keine dunklen Augen auf dunklem Fell, Extra in ≈ 50 %), nie zweimal direkt derselbe Look.
  Am Spiegel zusätzlich „🎲 Zufallslook“ (nur Aussehen). 177 Namen + Baukasten (z. B. „Knuddel“ + „keks“) = 536 Namen, alle ≤ 12 Zeichen.
  `?seed=N` macht die Würfe reproduzierbar (Tests).
- **🦄 Mythos-Kostüme (v9, [V9_BERICHT.md](V9_BERICHT.md)):** 14 Kostüme nach Sagenwesen, die den ganzen Kobold verwandeln (Kapuze/Helm oder
  Hut, Körper-Überzug, bewegtes Rückenteil: Flügel flattern, Umhänge wehen, Schwänze wedeln) — für alle 8 Tierarten, Gesicht bleibt frei.
  Stufen: **selten** (Drachenkind, Einhorn, Sternenzauberer — von Anfang an), **episch** (je Mini-/Hauptboss beim ersten Sieg ein Kostüm-Paket:
  Waldfee, Waldhüter, Greif, Kristallritter, Kitsune, Bonbon-Nixe, Yeti, Frostwolf, Vulkan-Golem), **mythisch** (Phönix = Kellerkönig,
  Sternendrache = Sieg auf 🔥 MEGASCHWER; mit Aura). Nur Optik, keine Kampfwerte. Jedes Kostüm hat eine Glanz-Spur (Funken, Regenbogen,
  Schneeflocken, Bläschen …), der Spezialangriff nimmt die Kostümfarbe an. Die Sammlung gehört dem Gerät (Key `koboldkeller2_myths`) —
  ein neues Spiel behält sie; schon verdiente Kostüme schalten sich beim ersten Laden von selbst frei. Anziehen: im Fund-Toast
  („Anziehen“) oder am 🪞 Spiegel, Tab „🦄 Kostüme“ (gesperrte als Silhouette mit Hinweis, Zähler, Schalter „🎩 Hut statt Kopfteil“).
  🎲 Würfel bringt in ≈ 30 % ein freigeschaltetes Kostüm. **Nur anschauen:** `?kostueme=alle` (alles frei, nichts wird gespeichert).
- **Fels statt schwarzem Nichts (v12, [V12_BERICHT.md](V12_BERICHT.md)):** Außerhalb der Kellerwände liegt jetzt massiver Fels je Welt
  (Moos, Kristallsplitter, Zuckerkrümel, Eisflecken, glimmende Glutadern) — deutlich dunkler und entsättigter als der Boden, die Vignette
  bleibt. Die Wandkronen laufen in Brocken aus, vor den Wänden liegt Geröll. Eine langsamere Tiefen-Ebene (Wurzeln, Kristalle, Eiszapfen,
  Glutadern) und wenige glimmende Punkte geben Tiefe. Um die Stadt: Wiese und Wald. Alles einmal je Ebene vorgerendert (1 Füllaufruf pro Frame),
  Anteil schwarzer Pixel 42–71 % → 0–3 %. A/B-Vergleich: `?fels=0` (wie bisher).
- **Mehr Details und Eye Candy (v13, [DEKO_BERICHT.md](DEKO_BERICHT.md)):** Boden-Kleinkram je Welt (Moos, Pilze, Pfützen mit Spiegelung,
  Kristallsterne, Bonbons, Eisflächen, Lavatümpel, Knochen …), Wand-Schmuck (Banner, Spinnweben, Ranken, Eiszapfen, Zuckerguss, Lavanähte),
  Fackel-Lichtkegel, schräge Lichtstrahlen mit Staub, leuchtende Lava/Kristalle, Glühteilchen, Vignette in Weltfarbe, Treffer-Funken,
  Lichtpuff beim Besiegen, Lichtsäulen für Beute und Treppe, Strahlenkranz an Truhen, Boss-Auftritt mit Abdunkeln und Kamera-Heranrücken.
  Statisches ist eingebacken (0 Kosten pro Bild), Effekte hängen an der Auto-Qualität (Stufe 3: nur Gebackenes), „Bewegung reduzieren“ wird
  beachtet, die Optik nutzt eigenen Zufall (Beute bleibt gleich). A/B-Vergleich: `?deko=0` (wie v12).
- **Schwierigkeitskurve:** Tabelle `DIFF` in `src/config.js` — mehr/zähere/schnellere Gegner je Ebene, Elite-Gegner mit Krone,
  Pieks-Platten-Fallen, engere Räume, neue Muster (Schleime teilen sich, 3er-Fächer, blinzelnde Gespenster, Doppel-Sturm).
- **Wandfallen (v8):** Ab Ebene 3 sitzen wenige freundliche Steingesichter in den Wänden (1 → 5 je Ebene, MEGASCHWER +1). Ab und zu
  blähen sie sich 0,9 s auf (Glühen, Ton, gestrichelte Bodenlinie) und pusten dann etwas quer durch den Gang bis zur nächsten Wand:
  Moos-Sporen, Kristallsplitter, Bonbonkugeln, Schneebälle, Glutkugeln. Schaden wie die Pieks-Platten, 💨 macht unverwundbar.
  Nie im Eingangsraum, nie in Boss-Arenen, nie zwei auf demselben Gang.
- **Bosse (v8):** alle Haupt-, Mini-Bosse und der Kellerkönig haben 30 % mehr Leben (`BOSS_HP_MUL` in `src/config.js`).
- **MEGASCHWER** (🔥): Gegner 2× schnell, 10× Schaden. Speichern pro Gerät, „💾 Weiterspielen" (Respawn am Ebenen-Eingang).
  Alte v20-Spielstände werden übernommen (Name, Look, Level, Gold, Waffen + 🎖️ Ehrenmütze), die Ehrenhall ebenso.

## Vorlagen (v14, [V14_VORLAGEN_BERICHT.md](V14_VORLAGEN_BERICHT.md), Datenblatt [VORLAGEN.md](VORLAGEN.md))
Bewährte Mechaniken aus klassischen Action-RPGs, Abenteuern und Roguelikes — in eigenen Worten und mit eigenen Werten nachgebaut
(Beute- und Kampftakt inspiriert von klassischen Action-RPGs und Roguelikes). Jede lässt sich per URL-Regler abschalten.
- **Beute nach Bedarf** (`?bedarf=0` = aus): Bei ganz wenig ❤️ fallen Herzen doppelt so oft, und manchmal schwebt ein
  ✨ **Glühwürmchen-Heiler** zum Kobold (+50 % ❤️). Fehlen 🫧, kommt Blasen-Nachschub (+4), fehlen 🧪, ein Trank. Was voll ist
  (🧪 5/5, volles ❤️, volle ✨-Leiste), fällt nicht mehr — dafür eine Münze.
- **Upgrade-Garantie** (`?beutetakt=0`): Wer zwei Ebenen lang kein ⚔️/🪄/💎 aus Beute bekommt, findet es sicher in der nächsten Truhe.
- **Neue Erfahrungskurve** (`?xpkurve=alt`) + **Aufhol-Bonus** (`?aufhol=0`): Level-Aufstiege kommen bis Ebene 20 regelmäßig
  (Bot: Level 20 statt 16 am Ende, kein Stillstand mehr). Wer tiefer geht als sein Level, bekommt dort bis zu 50 % mehr Erfahrung.
- **Zucken** (`?zucken=0`): Wer einen Gegner trifft, während er ausholt (Warnung), lässt ihn zusammenzucken 💫 — der Angriff fällt aus.
- **„Huch!“** (`?schreck=0`): Macht ein Wichtel, Schleim oder eine Fledermaus „Puff“, laufen die gleichen in der Nähe kurz weg 😳.
- **Ziel-Kegel** (`?kegel=0`): 🫧 fliegen zum Gegner in Lauf-/Joystick-Richtung, ein angetippter Gegner bleibt Ziel.
- **Abkürzungen im Keller** (`?schleifen=0`) und **Truhen abseits** (`?truhen=zufall`): kurze Durchgänge zwischen Räumen, die
  sonst nur über Umwege verbunden wären; Truhen stehen lieber in Räumen neben dem Weg zur Treppe — Erkunden lohnt sich.
- **📖 Sammelalbum** (`?album=0`): im 🎒 eine Seite je Gegnerart — Silhouette, nach dem 1. Sieg das Bild, nach 10 erzählt Oma etwas,
  nach 30 goldener Rahmen + Lebenswert. Gehört dem Gerät (wie die Kostüme).
- **✨ Glanz** (`?glanz=0`): Manche neue Waffe glänzt mit einer guten Eigenschaft (👟 schneller, 🧲 weiter, 🫧 +1 Blase, ✨ Funken).
- **Geheimräume** (`?geheim=0`): ab Ebene 5 manchmal eine Wand mit goldenem Riss und Glitzer — zweimal mit ⚔️ draufhauen, dahinter
  wartet eine Schatztruhe mit Upgrade.
- Oma Pilzhut erklärt jede Neuheit in einem Satz (ihre Tipps beginnen mit den Neuheiten). Alle Regler zusammen:
  `?bedarf=0&beutetakt=0&xpkurve=alt&aufhol=0&zucken=0&schreck=0&kegel=0&schleifen=0&truhen=zufall&album=0&glanz=0&geheim=0` = Regeln wie v13.
- Spielstände werden beim ersten Laden übernommen (Datei v3 → v4): Level, Talente, Ausrüstung bleiben, der Fortschritt im
  aktuellen Level wird anteilig auf die neue Kurve umgerechnet.

## Spielspaß-Prüfung (v14.9, [BERICHT_spielspass-koboldkeller-n1.md](BERICHT_spielspass-koboldkeller-n1.md))
Drei Skript-Spieler (Einstieg, Kernschleife, Fortschritt/Ende) spielen mit echten Fingertipps hoch und quer, zwei getrennte Richter
werten nur Bilder + Spur. Repariert (je Regler `?name=0` = wie v14.8):
- **Talentpunkte** (`?sterntipp=0`): auch das pulsierende „+N“ neben ⭐ öffnet die Talente; ⭐/„+N“ haben eine ≥ 48 px große Tippfläche.
- **Meldungs-Ruhe** (`?bannerruhe=0`): während einer großen Einblendung (LEVEL, BESIEGT, GESCHAFFT, Boss-Karte) warten Meldungen und kommen danach.
- **Kobold hinter dem Boss** (`?silhouette=0`): steht er hinter einem Boss, wird er halb durchscheinend darüber gezeichnet.
- **„Los geht's!“ quer** (`?losknopf=0`): klebt unten im Figuren-Fenster, ohne Scrollen sichtbar; Name + 🎲 bleiben frei.
- **Kein leeres Bild** (`?blitzfrei=0`): die Qualitäts-Automatik wechselt die Bildgröße erst vor dem nächsten Bild.
Alle zusammen: `?sterntipp=0&bannerruhe=0&silhouette=0&losknopf=0&blitzfrei=0` = wie v14.8.

## Handy / PWA
Hoch- und Querformat, `100dvh` + Safe-Area, kein Doppeltipp-Zoom, kein Long-Press-Menü, Vibration (dezent, abschaltbar, v7 siehe unten),
Wake-Lock beim Spielen, Pause + Stummschalten beim App-Wechsel, Vollbild-Knopf, Manifest + Icons
(„Zum Startbildschirm hinzufügen"). Canvas-Backbuffer max. DPR 2, adaptive Render-Auflösung.

**Vibration (v7, [V7_BERICHT.md](V7_BERICHT.md)):** nur noch bei großen Ereignissen (Level-Up, Truhe, Treppe/Portal, eigener Treffer,
Boss-Auftritt/-Sieg, Tod, Sieg), jeder Impuls ≥ 35 ms, ≥ 400 ms Abstand. **Android:** braucht eingeschaltete Vibration/
Berührungsfeedback (bzw. Medien-Vibration), kein Lautlos- und kein Energiesparmodus. **iPhone:** Safari kann Webseiten seit iOS 26.5
nicht mehr per Programm vibrieren lassen — es gibt nur noch einen kleinen Tick beim direkten Antippen von Knöpfen (✨, 🧪, ⏸️, 🎒, Menü).
In ⏸️: „📳 Vibration testen“ mit Hinweis, falls nichts zu spüren ist. A/B-Vergleich mit der alten Tabelle: `?hap=alt`.

## Technik
Vanilla-JS-ES-Module + Canvas 2D (Begründung: [ARCHITECTURE.md](ARCHITECTURE.md)). Alles Vektorielle wird einmal
in Offscreen-Caches gezeichnet; Boden in 8×8-Chunks; Licht über eine ¼-Auflösungs-Lightmap (multiply) plus
additive Glows. Akzeptanzkriterien: [CHECKS.md](CHECKS.md). Technik-Nacht (WebGL-Endbild, fester Takt, Automatik, Back-Worker,
Messungen vorher/nachher): [TECHNIK_BERICHT.md](TECHNIK_BERICHT.md).

| Datei | Inhalt |
|---|---|
| `src/art.js` | prozedurale Chibi-Grafik (Figuren, Gegner, Bosse, Items, Kacheln, Props) |
| `src/myth.js` | v9: Mythos-Kostüme (Körper-Überzug, Kopfteil in zwei Lagen, animiertes Rückenteil) |
| `src/render.js` | Iso-Renderer, Kamera, Chunk-Cache, Tiefensortierung, Licht, Glow, Minikarte |
| `src/game.js` | Spiellogik, Kampf, KI, Loot, Ebenen, Treppen-Siegel, Sieg |
| `src/guide.js` | v7: Weg-Pfeil (Ziel-Regel, Stillstand-Timer, Richtung entlang `findPath`) |
| `src/boss.js` | Haupt- und Mini-Bosse, Arena (Tore, Handlanger-Wellen), Sieg/Entsiegeln |
| `src/world.js` | Stadt-/Dungeon-Generator, Kollision, BFS-Wegfindung |
| `src/ui.js` · `src/input.js` | Menüs/HUD · Touch/Joystick/Tastatur |
| `src/audio.js` · `src/music.js` · `src/sfxlib.js` | Audio-Engine (vor-gerenderte Effekte, Busse, Hall, Limiter) · adaptive Musik · Klang-Rezepte |
| `src/fx.js` | Partikel, Shake, Hit-Stop, v13: Lichtblitze, Treffer-Funken |
| `src/deko.js` | v13: Boden-/Wand-Deko (gebacken), Lichtstrahlen, Fackel-Lichtkegel, Glühteilchen, Beute-/Treppen-Glühen (an Qualitätsstufe gekoppelt) |
| `src/save.js` · `src/platform.js` | Speichern/Migration/Ehrenhall · Vollbild, Wake-Lock, Vibration |
| `src/post.js` | Technik (v13.x): WebGL2-Endbild über dem 2D-Zeichner — Hochskalieren + Nachschärfen (CAS), Schein aus der Glow-Ebene, Farbstimmung je Welt, Wärmeflimmern im Glutkeller. Rückfall auf reines 2D bei `?post=0`, ohne WebGL2 oder bei Kontextverlust |
| `src/takt.js` | Technik: fester Spieltakt 60 Hz + Zwischenbild (gleiches Tempo bei 30/60/90/120 Hz), `?takt=0` = alte Schleife |
| `src/automatik.js` | Technik: Qualitäts-Automatik (misst Arbeitszeit, stuft mit 8 s Hysterese auch wieder hoch, erkennt 30-Hz-Stromsparen), `?auto=0` = aus |
| `src/buendel.js` | Technik: Partikel gebündelt (vorgedrehte Bilder statt `save/rotate/restore`), `?pbuendel=0` = alt |
| `src/chunkbacken.js` · `src/backwerk.js` | Technik: Boden-Chunks backen (gemeinsamer Code) · Back-Worker (OffscreenCanvas) beim Ebenenwechsel, `?worker=0` = synchron |

**Version erhöhen:** in `index.html` alle `?v=N` (Import-Map, CSS, Manifest) und `window.KK_VER` anpassen.
Das Startmenü zeigt „🍄 Koboldkeller 2 · vN".

### Debug-API (`window.KK`, für Tests)
`KK.state()` (inkl. Munition, Spezial, Talente, Aussehen, Heim-Portal, Ebenen-Name, Boss-Phase), `KK.start({name,species,mega})`, `KK.goto(d)`, `KK.descend()`, `KK.teleport(x,y | 'stairs'|'boss'|'fountain'|'portal')`,
`KK.kill('all'|'boss'|'near')`, `KK.win('boss'|'portal')`, `KK.god(on)`, `KK.heal()`, `KK.give(kind,n)`,
`KK.attack()/bubbles()/dodge()/potion()/special()`, `KK.skill(id)/respec()/look(o)/magnet(kind)/item(kind,dx,dy)`,
`KK.bossAtk(name)/bossHit()`, `KK.spawn(type,dx,dy,elite)`, `KK.perf(reset)`, `KK.quality(q)`, `KK.save()`, `KK.pause()/resume()`,
`KK.arena()` (Größe, Tore, Handlanger, Deckel, Treppen-Siegel), `KK.wave(n)` (Handlanger-Welle erzwingen),
v7: `KK.guide()` (Weg-Pfeil: Deckkraft, Stillstand, Richtung, Wegpunkt, Ziel), `KK.guideAim()`, `KK.path(x,y)`, `KK.hap()` (Haptik-Zähler je Ereignis-Art),
`KK.editor()` (Editor-Look, Name, Würfe). Technik: `KK.post()` (Endbild an/aus + Grund, Maße; `KK.post(false)` = zur Laufzeit 2D), `KK.takt()`, `KK.auto()` (Automatik: Stufe, fps, Arbeit, gedeckelt, Verlauf), `KK.worker()` (Back-Worker: geliefert/synchron), `KK.perf()` zusätzlich `workMed/workP95/workMax`. v13: `KK.deko()` (Deko-Zustand), `KK.deko(false)` (Effekte pro Frame aus, für Messungen). v11: `KK.rise()` (Boss-Auftritt: Abschnitt, Fortschritt), `KK.freeze(on)` (Spielzeit anhalten für Fotos). v12: `KK.rock()` (Fels-Muster: Bauzeit, Speicher, Chunks), `KK.perf()` liefert zusätzlich `drawMed`/`drawP95` (reine draw()-Zeit). v9: `KK.myths()` (Sammlung, getragen, Sprite-Zahl), `KK.unlock(id|'all')`, `KK.wear(id)`. v8: `KK.G.L.portals` / `KK.G.L.gates` (Stadt), `KK.G.L.wallTraps` (Wand-Schützen: Linie, Takt, Zustand).
v14: `KK.G.stats` (zusätzlich `beute` je Art, `nutzlos`, `ups`, `upSicher`, `windHit`/`windAbort`/`windKill`, `schreck`, `glanz`, `funken`, `geheim`),
`KK.G.upM` (Upgrade-Zähler), `KK.G.album` (Siege je Gegnerart), `KK.G.p.glanz`, `KK.G.L.schleifen` (gebaute Abkürzungen mit Ersparnis), `KK.G.L.weg`
(kürzester Weg Eingang → Treppe, Räume darauf, Raumwechsel je Raum), `KK.G.L.geheim` (Geheimraum: Tür, Rechteck, offen).

### Testen
```bash
python3 tools/serve.py 8731          # Testserver (wie http.server, aber großer Backlog — sonst hängen Modul-Anfragen)
node tools/check.mjs --port=8731 --throttle=4   # Flow hoch+quer, FPS, Saves, v7 → shots/neubau/ (~14 min); Regler für Gegenproben: KK_Q=takt=0 node tools/checks_v7.mjs …
node --test tests/node/*.test.mjs        # Technik: Takt (gleiche Simulation bei 30–144 Hz), Automatik, Endbild, Bündel, Back-Worker, Rauchtest (≈ 5 s)
node tools/perf_gate.mjs --ziele=vorher@8732,nachher@8731 --tag=technik   # Mess-Gate: Hauptthread-Zeit je Bild p95 je Stufe/Szene, hoch+quer, CPU 4×, Ladegröße → tests/perf/
node tools/technik_abnahme.mjs [--engine=webkit]   # Endbild an/Kontextverlust, Back-Worker, Takt; --nur=auto --frei=1 --sw=1 / --nur=rauf,deckel --frei=1: Automatik
node tools/technik_shots.mjs --tag=post [--q=post=0] [--qs=0,2]   # A/B-Bilder Endbild → shots/technik/; Collage: python3 tools/technik_collage.py ab hoch 0 v13 post
node tools/check.mjs --port=8731 --throttle=4 --v7=skip   # Teil 1 (~9 min) …
node tools/check.mjs --port=8731 --throttle=4 --v7=only   # … Teil 2: V18–V31 (~18 min), einzeln: node tools/checks_v7.mjs --only=V20
node tools/checks_v8.mjs --port=8731 --ref=8732          # v8-Checks V22–V25 einzeln; --ref = Server mit altem Stand (Vorher/Nachher)
node tools/checks_v9.mjs --port=8731 --only=V26          # v9-Kostüm-Checks V26–V31 einzeln
node tools/checks_v11.mjs --port=8731 --throttle=4     # v11: Boss-Auftritt (V33), Bildfolgen → shots/neubau/v11/
node tools/checks_v12.mjs --port=8731 --throttle=4     # v12: Fels-Hintergrund (V34), Bilder → shots/neubau/v12/
node tools/checks_v13.mjs --port=8731                  # v13 Deko: V35 an/aus, V35b gleiche Beute, V35c Bewegung reduzieren, V35d Speicher, V35e Kosten (Software-Raster)
node tools/deko_shots.mjs --tag=nachher [--q=deko=0]   # Rundgang-Bilder hoch + quer → tests/shots/deko/; Collage: python3 tools/deko_collage.py vergleich vorher nachher hoch
node tools/deko_perf.mjs --a=8732 --b=8731 --qs=0,3     # vorher/nachher im Wechsel (8732 = alter Stand), CPU 4×, p50/p95, Ladegröße; deko_ab.mjs = Effekte an/aus in einer Seite
node tools/fels_shots.mjs --tag=vorher --q=fels=0      # Fels: Bilder je Welt + Schwarz-Anteil (vorher/nachher); fels_perf.mjs = Kosten je Qualitätsstufe
node tools/mythsheet.mjs 8731 130 out.png                # Kontaktbogen aller Kostüme × 8 Tierarten
node tools/bot.mjs 8731 20 6 --out=v9 --myth=phoenix     # Bot mit angezogenem Kostüm
node tools/icons.mjs 8731            # PWA-Icons aus eigenem Art-Code neu erzeugen
node tools/audiotest.mjs http://localhost:8731/   # Handy-Regeln (ohne Autoplay-Flag): Tap → Audio läuft
node tools/audiorender.mjs --port=8731            # Effekte + Musikzustände → shots/audio/*.wav + Messtabelle
node tools/bot.mjs 8731 20 6 [--mega] [--out=v8]  # Autoplay 1→20 (Tipps nur auf Sichtbares, Stadt zu Fuß) → shots/neubau/bot_<name>.md
node tools/bot.mjs 8731 20 4 --secs=120 --audio   # 2 min Kampf-Bot + Knoten-Leck-Test
node tools/bot.mjs 8731 20 6 --out=v14 [--q=xpkurve=alt&aufhol=0]   # v14: Level-Zeitstempel, Waffenwert je Ebene, Abbruch-Quote, Fluchten
node tools/checks_v14.mjs --port=8731 [--only=V40,V46] [--ref=8732]  # v14: V40 Beute · V41 XP/Spielstand · V42 Kampf · V43 Dungeon (--ref = v13-Server) · V44 Album · V45 Glanz · V46 Geheimraum
node tests/spass/spieler.mjs --gruppe=g1|g2|g3 [--tag=neu] [--q=…]   # Spielspaß: Skript-Spieler hoch+quer → tests/spass/shots/<gruppe>/ (Spur + Bilder)
python3 tests/spass/richter_mappe.py g1 g2 g3                    # Bildbögen + spur.txt für die getrennten Richter (Anleitung tests/spass/richter_prompt.md)
node tests/spass/reparatur_check.mjs                              # Spielspaß-Reparaturen neu + alle Regler aus (PASS/FAIL)
node tests/node/vorlage.test.mjs --zeigen          # v14: Messgrößen (Monte-Carlo Beute, Kills je Level, Ziel-Kegel); dungeon.test.mjs --zeigen: 200 Seeds × 20 Ebenen
```
`check.mjs` misst im Profil „gpu" (Chromium new-headless mit GPU-Raster, ungedrosselter Frame-Takt) und
zusätzlich im reinen Software-Raster (Worst Case). Playwright wird global gesucht (`npm root -g`, nvm).

## Changelog
- **v14.11 (29.11.2026)** — nach Richter-Runden: Meldungs-Ruhe (höchstens 2, quer 1; `?meldungen=0`), keine Meldungen des alten Laufs im
  neuen Spiel, Kobold hinter dem Boss deutlicher (`?koboldvorn=0`), Talente quer ohne Abschneiden, Blenden-Titel nicht doppelt.
- **v14.10 (29.11.2026, [BERICHT_spielspass-koboldkeller-n2-umsetzen-grafik.md](BERICHT_spielspass-koboldkeller-n2-umsetzen-grafik.md))** — Spielspaß-Ideen +
  Verschönerungen: Mutprobe auf Ebene 1 (`?abzweig=0`), neuer Moosbart (`?moosbart=0`), Blende mit Ebenen-Name (`?blende=0`), Fenster quer
  ohne Scrollen (`?querfenster=0`), 10 Verschönerungen in `src/schmuck.js` + CSS (`?schmuck=0` = v14.9, `?deko=0` = v12).
  Prüfungen: `node tests/n2/n2_check.mjs`, `node tests/n2/fenster.mjs`, `node tests/n2/live_check.mjs`, `node tests/node/mutprobe.test.mjs --zeigen`.
- **v14.9 (28.11.2026, [BERICHT_spielspass-koboldkeller-n1.md](BERICHT_spielspass-koboldkeller-n1.md))** — Spielspaß-Prüfung: 5 Mechanik-/Lesbarkeits-Reparaturen
  hinter Reglern, Skript-Spieler + Richter-Mappe unter `tests/spass/`.
- **v14 (13.10.2026, [V14_VORLAGEN_BERICHT.md](V14_VORLAGEN_BERICHT.md))** — Vorlagen: 14.1 Bedarfs-Beute + Upgrade-Garantie ·
  14.2 XP-Kurve als Polynom + Aufhol-Bonus (Spielstand v4) · 14.3 Zucken, „Huch!“, Ziel-Kegel · 14.4 Abkürzungs-Schleifen +
  Truhen abseits · 14.5 Sammelalbum · 14.6 Glanz-Eigenschaften · 14.7 Geheimräume · 14.8 Abnahme (Bericht, Messungen).
- v13 Technik-Nacht ([TECHNIK_BERICHT.md](TECHNIK_BERICHT.md)) · v13 Deko ([DEKO_BERICHT.md](DEKO_BERICHT.md)) ·
  v12 Fels ([V12_BERICHT.md](V12_BERICHT.md)) · v11 Boss-Auftritt ([V11_BERICHT.md](V11_BERICHT.md)) · ältere: V4–V9_BERICHT.md.

## Credits
- Musik: „Town Theme 1" (Geomancer) — CC0 / Public Domain via OpenGameArt.org, bleibt das **Leitmotiv** (Stadt, und alle zwei
  Durchgänge als Zwischenspiel im Keller). Jede Welt hat eigene, selbst komponierte und synthetisierte Musik (Tonart, Tempo,
  Akkorde, Melodien A/B, Instrumente), dazu Stadt-Abendvariante, Kampf-Schichten, Boss-Themen je Welt und Stinger — alles
  eigener Code. `audio/dungeon.*` ist ebenfalls CC0 (ungenutzt).
- Alle Effekte, Instrumente, Ambience und die Hall-Impulsantworten werden im Browser aus eigenem Code erzeugt (keine Samples).
- Alles andere: eigener Code, MIT.
