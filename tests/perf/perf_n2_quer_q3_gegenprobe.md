# Mess-Gate n2_quer_q3_gegenprobe

Profil sw, CPU ×4, DPR 2, 10 s × 4 Wiederholungen. Wert = Hauptthread-Zeit je Bild bis fertig gemalt (ms): **p95** (p50 / max) · JS-Anteil p95.

| Format | Stufe | Szene | vorher | nachher |
|---|---|---|---|---|
| quer | 3 | stadt | **110** (80.2 / 624.3) · 9.8 | **92.7** (78.8 / 102.5) · 9.2 |
| quer | 3 | wechsel | **77.8** (59.8 / 144.2) · 19.7 | **80.2** (62.9 / 162.5) · 19.8 |

| Ladegröße | vorher | nachher |
|---|---|---|
| js (roh / gzip) | 753 KB / 244 KB | 765 KB / 249 KB |
| audio (roh / gzip) | 743 KB / 743 KB | 743 KB / 743 KB |
| andere (roh / gzip) | 94 KB / 64 KB | 101 KB / 65 KB |
| **bis spielbereit** (roh / gzip) | **1590 KB / 1050 KB** | **1609 KB / 1057 KB** |
| inkl. später Nachgeladenem (roh / gzip) | 1970 KB / 1157 KB | 1992 KB / 1165 KB |

**Gate vorher → nachher: NICHT bestanden** (Toleranz 5 % + 0.5 ms).  Ladegröße kleiner: false

Fehler im Browser: 0
