# Mess-Gate n2_wechsel_gegenprobe

Profil sw, CPU ×4, DPR 2, 10 s × 4 Wiederholungen. Wert = Hauptthread-Zeit je Bild bis fertig gemalt (ms): **p95** (p50 / max) · JS-Anteil p95.

| Format | Stufe | Szene | vorher | nachher | ohneblende |
|---|---|---|---|---|---|
| hoch | 0 | wechsel | **204.8** (169.9 / 222.5) · 202.3 | **211.8** (169.3 / 232.2) · 209.8 | **215** (170.4 / 343.5) · 208.3 |

| Ladegröße | vorher | nachher | ohneblende |
|---|---|---|---|
| js (roh / gzip) | 753 KB / 244 KB | 765 KB / 249 KB | 765 KB / 249 KB |
| audio (roh / gzip) | 743 KB / 743 KB | 743 KB / 743 KB | 743 KB / 743 KB |
| andere (roh / gzip) | 94 KB / 64 KB | 101 KB / 65 KB | 101 KB / 65 KB |
| **bis spielbereit** (roh / gzip) | **1590 KB / 1050 KB** | **1608 KB / 1057 KB** | **1608 KB / 1057 KB** |
| inkl. später Nachgeladenem (roh / gzip) | 1970 KB / 1157 KB | 1992 KB / 1165 KB | 1992 KB / 1165 KB |

**Gate vorher → nachher: NICHT bestanden** (Toleranz 5 % + 0.5 ms).  Ladegröße kleiner: false

Fehler im Browser: 0
