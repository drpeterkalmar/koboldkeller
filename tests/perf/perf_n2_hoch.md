# Mess-Gate n2_hoch

Profil sw, CPU ×4, DPR 2, 10 s × 2 Wiederholungen. Wert = Hauptthread-Zeit je Bild bis fertig gemalt (ms): **p95** (p50 / max) · JS-Anteil p95.

| Format | Stufe | Szene | vorher | nachher |
|---|---|---|---|---|
| hoch | 0 | stadt | **243.6** (207.9 / 322.2) · 241.2 | **226.1** (206.4 / 231.3) · 219.7 |
| hoch | 0 | kampf | **250.4** (208.5 / 340.9) · 250 | **243.5** (207 / 306.7) · 239.5 |
| hoch | 0 | boss | **444.8** (203.8 / 1121) · 425.7 | **236.9** (207.2 / 320.5) · 227 |
| hoch | 0 | wechsel | **225.3** (158.5 / 288.3) · 206.5 | **261.5** (161.8 / 767.5) · 257 |
| hoch | 3 | stadt | **88.3** (76.4 / 151.9) · 10 | **85.4** (73.7 / 92.7) · 8.2 |
| hoch | 3 | kampf | **112** (73.2 / 143.4) · 15.9 | **90.8** (73.1 / 98.4) · 15.6 |
| hoch | 3 | boss | **92.9** (76.5 / 133.3) · 14.4 | **96.2** (73.9 / 219.2) · 15.2 |
| hoch | 3 | wechsel | **69** (51.4 / 88.6) · 8.7 | **64.6** (50.4 / 83.4) · 7.9 |

| Ladegröße | vorher | nachher |
|---|---|---|
| js (roh / gzip) | 753 KB / 244 KB | 765 KB / 249 KB |
| audio (roh / gzip) | 743 KB / 743 KB | 743 KB / 743 KB |
| andere (roh / gzip) | 94 KB / 64 KB | 101 KB / 65 KB |
| **bis spielbereit** (roh / gzip) | **1590 KB / 1050 KB** | **1608 KB / 1057 KB** |
| inkl. später Nachgeladenem (roh / gzip) | 1970 KB / 1157 KB | 1992 KB / 1165 KB |

**Gate vorher → nachher: NICHT bestanden** (Toleranz 5 % + 0.5 ms). Verletzt: hoch q0 wechsel: 225.3 → 261.5 ms Ladegröße kleiner: false

Fehler im Browser: 0
