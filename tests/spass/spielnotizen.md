# Spielnotizen Koboldkeller (für den nächsten Spieler-Lauf)

Stand 28.11.2026, Job spielspass-koboldkeller-n1. Spieler: `tests/spass/spieler.mjs` (Playwright, echte Fingertipps, Seed 7,
hoch 390×844 + quer 844×390). Richter-Mappe: `tests/spass/richter_mappe.py <gruppe>`; Anleitung `richter_prompt.md`.
Gezielte Reparatur-Prüfung: `node tests/spass/reparatur_check.mjs` (neu + alle Regler aus).

## Test-Browser (wichtig, sonst falsche Befunde)
- **Immer `--disable-gpu-vsync --disable-frame-rate-limit`.** Ohne die Flags läuft headless/Metal nur ~7 Bilder/s, der feste
  Spieltakt kommt nicht hinterher → das Spiel läuft in Zeitlupe (31 % der echten Zeit). Lauf 1 hat deshalb „Laufen stockt“
  gemeldet — war ein Test-Fehler (Belege in `shots/_lauf1/`).
- Bei ~7 Bildern/s schaltet die Qualitäts-Automatik oft um → vor v14.9 entstand dabei je ein schwarzes Bild (echt, behoben, `?blitzfrei=0`).
- Mess-Gate (`tools/perf_gate.mjs`) auf diesem Mac nur mit Gegenprobe deuten: gleiche Einstellung zweimal schwankt um Faktor 2–10.

## Was der Spieler gelernt hat
- Neues Spiel: `btnNew` → (bei Spielstand Rückfrage `btnYes`) → Editor → `btnGo`. Quer war „Los geht's!“ vor v14.9 nur nach Scrollen erreichbar.
- Oma-Einführung in der Stadt: 0 laufen (Tipp auf Boden) · 1 Strohwichtel hauen (⚔️) · 2 🫧 · 3 💨 · 4 ✨ (Oma schenkt Pilze) · 5 Portal 1.
  Schritt 1 kann schon durch das Laufen erledigt sein (Wichtel steht im Weg).
- **Friseur-Spiegel**: läuft/springt die Figur nah an den Spiegel (vor dem Haus), öffnet sich der Editor (Absicht seit v4).
  Spieler muss dann `btnEditOk` tippen (G1 hoch ist so einmal 50 s im Editor hängen geblieben).
- Finger auf dem Boden halten = weiterlaufen. Nur so lange halten, bis der Fingerpunkt erreicht ist, sonst pendelt die Figur
  über das Ziel (z. B. Arena-Eingang) hinaus und zurück. Halten auf einem Strohwichtel = Figur haut ihn statt zu laufen.
- Talentpunkte: ab v14.9 öffnen ⭐ **und** das pulsierende „+N“ den Rucksack (vorher nur ⭐, 40×24 px).
- Boss-Ebenen: Boss ist erst da, wenn man ganz in der Arena steht (≈ 2,5 s Auftritt). Mit Schwert +8 dauert Moosbart (Ebene 4)
  hoch ≈ 90 s echt; quer kam der Spieler in 110 s bis 206/354 ❤️ (dann Abkürzung `KK.kill`).
- Kellerkönig (Ebene 20) mit Level-1-Figur: ⚔️ macht ~16 Schaden bei 2106 ❤️ — nur per Abkürzung testbar.
- Niederlage: Ebene 5, 3 ❤️, 4 Schleime daneben, nichts tun → nach ~6 s „Oh nein!“ → `btnRevive` → Stadt.
- Test-Abkürzungen verfälschen die Ehrenhall („Schnellster Durchlauf 0:23“) und den Tränke-Zähler („7/5“) — Richter melden das,
  ist kein Spielfehler. Nächstes Mal: Tränke nicht über das Maximum geben, `KK.goto` erst nach dem Speichern der Bestzeit.

## Unbestätigt / nächstes Mal ansehen
- „Figur steht ~3 s trotz Laufweg“ (G2 nach einem Doppel-Sieg): vermutlich alter Weg zum besiegten Gegner im Speicher, kein
  verlorener Tipp. Nicht nachgestellt.
- Schwarzbild 1–1,5 s beim Ebenenwechsel = Blende wartet auf das Vorbacken (Technik E4, Absicht); quer ohne Ebenen-Titel darin.
- Quer: Talent-Fenster, Sieg-Fenster und Menü nach dem Sieg sind nur durch Scrollen ganz zu sehen.
- Zu erkunden (bisher nie gespielt): Geheimräume (ab Ebene 5), Truhen abseits, Glanz-Waffen, MEGASCHWER, Weg-Pfeil nach 2 s Stillstand.

## Stand 29.11.2026 (Job spielspass-koboldkeller-n2-umsetzen-grafik, v14.10)
- Ebene 1 hat eine **Mutprobe**: Truhe in einer Raumecke hinter 5 Pieks-Platten (alle im selben Takt, nur 0,4 s von 3,4 s oben),
  Truhe = sicheres Upgrade. Ansage 4,2 s nach Ankunft + erneut in 7,5 Kacheln Nähe. `KK.G.L.mut` = Truhen-Ort, `KK.G.stats.mut` = geöffnet.
  Der G1-Spieler sieht die Meldung (~38 s), läuft aber nicht hin — nächstes Mal: in G1 einmal zur Truhe gehen (💨 über die Platten).
- Moosbart sieht jetzt anders aus (Rinde, Zweig-Geweih). Blende beim Ebenenwechsel zeigt Name + Ebene (nicht mehr schwarz).
- Quer: Menü/Sieg/Talente passen ohne Scrollen (`?querfenster=0` = alt). `tippe()` braucht dort nicht mehr zu wischen.
