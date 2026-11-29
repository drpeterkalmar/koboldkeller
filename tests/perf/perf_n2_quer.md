# Mess-Gate n2_quer

Profil sw, CPU ×4, DPR 2, 10 s × 2 Wiederholungen. Wert = Hauptthread-Zeit je Bild bis fertig gemalt (ms): **p95** (p50 / max) · JS-Anteil p95.

| Format | Stufe | Szene | vorher | nachher |
|---|---|---|---|---|
| quer | 0 | stadt | **238.4** (210.1 / 257) · 233.2 | **249.1** (212.4 / 264.2) · 247 |
| quer | 0 | kampf | **244.7** (215.5 / 271.3) · 238.6 | **263.4** (226.8 / 504.8) · 265.2 |
| quer | 0 | boss | **257.7** (226.9 / 347) · 253 | **278.6** (236 / 360.6) · 265.9 |
| quer | 0 | wechsel | **230.3** (177.4 / 337.4) · 197.4 | **260.2** (183.5 / 316.9) · 244.8 |
| quer | 3 | stadt | **95.1** (74.9 / 127.8) · 10.2 | **101.2** (79.6 / 242.6) · 12.6 |
| quer | 3 | kampf | **105.4** (76.1 / 136.2) · 32.9 | **93.1** (77 / 104.7) · 15.3 |
| quer | 3 | boss | **101.4** (83.1 / 153) · 18.8 | **96.6** (84 / 105.5) · 13.6 |
| quer | 3 | wechsel | **72.9** (53.3 / 134) · 18.1 | **79.5** (62.4 / 129.1) · 14.4 |

| Ladegröße | vorher | nachher |
|---|---|---|
| js (roh / gzip) | 753 KB / 244 KB | 765 KB / 249 KB |
| audio (roh / gzip) | 743 KB / 743 KB | 743 KB / 743 KB |
| andere (roh / gzip) | 94 KB / 64 KB | 101 KB / 65 KB |
| **bis spielbereit** (roh / gzip) | **1590 KB / 1050 KB** | **1608 KB / 1057 KB** |
| inkl. später Nachgeladenem (roh / gzip) | 1970 KB / 1157 KB | 1992 KB / 1165 KB |

**Gate vorher → nachher: NICHT bestanden** (Toleranz 5 % + 0.5 ms). Verletzt: quer q0 kampf: 244.7 → 263.4 ms; quer q0 boss: 257.7 → 278.6 ms; quer q0 wechsel: 230.3 → 260.2 ms; quer q3 stadt: 95.1 → 101.2 ms; quer q3 wechsel: 72.9 → 79.5 ms Ladegröße kleiner: false

Fehler im Browser: 0
