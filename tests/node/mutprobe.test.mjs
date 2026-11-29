// n2 (Spielspaß-Idee 1, D1): Mutprobe auf Ebene 1 — 500 Seeds. Truhe in einer Raumecke, L-Reihe Pieks-Platten davor, der Winkel
// dahinter ist nur über die Platten erreichbar, Eingang → Treppe führt nicht über die Platten, Karte bleibt unverändert.
// Aufruf: node --test tests/node/   ·   Messwerte: node tests/node/mutprobe.test.mjs --zeigen
import { test } from "node:test";
import assert from "node:assert/strict";
import { VORLAGE, diffOf, biomeOf } from "../../src/config.js";
import { buildDungeon, placeMutprobe } from "../../src/world.js";
import { mulberry32 } from "../../src/util.js";

const SEEDS = 500;
function feld(m, from, sperr) {
  const { w, h, block } = m, d = new Int32Array(w * h).fill(-1), q = new Int32Array(w * h); let qh = 0, qt = 0;
  const s = Math.floor(from.y) * w + Math.floor(from.x); d[s] = 0; q[qt++] = s;
  while (qh < qt) { const c = q[qh++], x = c % w, y = (c / w) | 0; for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const nx = x + dx, ny = y + dy, ni = ny * w + nx; if (nx < 0 || ny < 0 || nx >= w || ny >= h || d[ni] >= 0 || block[ni] || sperr.has(ni)) continue; d[ni] = d[c] + 1; q[qt++] = ni; } }
  return d;
}
function messen() {
  const r = { n: 0, mit: 0, abgeschirmt: 0, treppeFrei: 0, weg: [], kartenGleich: 0 };
  for (let s = 0; s < SEEDS; s++) {
    const seed = 7000 + s * 97;
    const L = buildDungeon(seed, 1, biomeOf(1), diffOf(1).room, null, { ...VORLAGE });
    const vorher = L.map.block.slice();
    r.n++;
    const mp = placeMutprobe(L, mulberry32((seed ^ 0x6d757431) >>> 0));
    if (!mp) continue;
    r.mit++;
    if (vorher.every((v, i) => v === L.map.block[i])) r.kartenGleich++;
    const W = L.map.w, idx = q => Math.floor(q.y) * W + Math.floor(q.x), sperr = new Set(mp.plates.map(idx));
    const ohne = feld(L.map, L.entry, sperr), mit = feld(L.map, L.entry, new Set());
    if (ohne[idx(mp.chest)] < 0 && mit[idx(mp.chest)] > 0) r.abgeschirmt++;
    if (ohne[idx(L.stairs)] > 0) r.treppeFrei++;
    r.weg.push(mit[idx(mp.chest)]);
  }
  r.weg.sort((a, b) => a - b);
  return r;
}
const R = messen();
if (process.argv.includes("--zeigen")) console.log({ ...R, weg: { median: R.weg[R.weg.length >> 1], p90: R.weg[Math.floor(R.weg.length * 0.9)], max: R.weg[R.weg.length - 1] } });
test("Mutprobe: fast immer vorhanden, Truhe nur über die Platten, Treppe ohne Platten erreichbar, Karte unverändert", () => {
  assert.ok(R.mit / R.n >= 0.9, "Anteil mit Mutprobe " + R.mit + "/" + R.n);
  assert.equal(R.abgeschirmt, R.mit);
  assert.equal(R.treppeFrei, R.mit);
  assert.equal(R.kartenGleich, R.mit);
});
