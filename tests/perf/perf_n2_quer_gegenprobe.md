# Mess-Gate n2_quer_gegenprobe

Profil sw, CPU ×4, DPR 2, 10 s × 3 Wiederholungen. Wert = Hauptthread-Zeit je Bild bis fertig gemalt (ms): **p95** (p50 / max) · JS-Anteil p95.

| Format | Stufe | Szene | vorher | nachher | ohneschmuck |
|---|---|---|---|---|---|
| quer | 0 | kampf | **258.8** (223.8 / 313.3) · 257.3 | **246.6** (213.8 / 317.6) · 244.9 | **238.4** (207.9 / 264.8) · 237.2 |
| quer | 0 | boss | **269.1** (243.4 / 281.8) · 259.7 | **253.5** (224.7 / 315.3) · 246.9 | **252.6** (219 / 877.7) · 240.1 |
| quer | 0 | wechsel | **254.6** (179.5 / 317.6) · 240.1 | **212** (171.5 / 272.6) · 206.1 | **265.8** (172.2 / 452.7) · 246.2 |

| Ladegröße | vorher | nachher | ohneschmuck |
|---|---|---|---|
| js (roh / gzip) | 753 KB / 244 KB | 765 KB / 249 KB | 765 KB / 249 KB |
| audio (roh / gzip) | 743 KB / 743 KB | 743 KB / 743 KB | 743 KB / 743 KB |
| andere (roh / gzip) | 94 KB / 64 KB | 101 KB / 65 KB | 101 KB / 65 KB |
| **bis spielbereit** (roh / gzip) | **1590 KB / 1050 KB** | **1608 KB / 1057 KB** | **1608 KB / 1057 KB** |
| inkl. später Nachgeladenem (roh / gzip) | 1970 KB / 1157 KB | 1992 KB / 1165 KB | 1992 KB / 1165 KB |

**Gate vorher → nachher: NICHT bestanden** (Toleranz 5 % + 0.5 ms).  Ladegröße kleiner: false

Fehler im Browser: 0
