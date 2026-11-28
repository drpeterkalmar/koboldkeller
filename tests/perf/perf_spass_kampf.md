# Mess-Gate spass_kampf

Profil sw, CPU ×4, DPR 2, 6 s × 2 Wiederholungen. Wert = Hauptthread-Zeit je Bild bis fertig gemalt (ms): **p95** (p50 / max) · JS-Anteil p95.

| Format | Stufe | Szene | vorher | nachher |
|---|---|---|---|---|
| hoch | 0 | kampf | **390.3** (201 / 430) · 326.9 | **398.6** (247.7 / 617) · 368.1 |
| hoch | 0 | boss | **838.9** (326.2 / 1173.1) · 694.8 | **756.4** (366.7 / 1979.4) · 630.5 |
| quer | 0 | kampf | **311** (171 / 458.9) · 344.9 | **501.2** (268.7 / 742.7) · 375.1 |
| quer | 0 | boss | **363.6** (205.6 / 404) · 287.2 | **717.5** (282.6 / 839) · 522.2 |

| Ladegröße | vorher | nachher |
|---|---|---|
| js (roh / gzip) | 750 KB / 243 KB | 753 KB / 244 KB |
| audio (roh / gzip) | 743 KB / 743 KB | 743 KB / 743 KB |
| andere (roh / gzip) | 94 KB / 64 KB | 94 KB / 64 KB |
| **bis spielbereit** (roh / gzip) | **1587 KB / 1049 KB** | **1590 KB / 1050 KB** |
| inkl. später Nachgeladenem (roh / gzip) | 1587 KB / 1049 KB | 1590 KB / 1050 KB |

**Gate vorher → nachher: NICHT bestanden** (Toleranz 5 % + 0.5 ms). Verletzt: quer q0 kampf: 311 → 501.2 ms; quer q0 boss: 363.6 → 717.5 ms Ladegröße kleiner: false

Fehler im Browser: 0
