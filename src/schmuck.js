/* schmuck.js — n2 (29.11.2026): Verschönerungen nach Wirkung pro Kosten (MIT). Nur additive, vorgezeichnete Sprites im vorhandenen
   Glow-Pass, kein neuer Zeichen-Takt, kein Vollbild-Effekt. Aus mit ?schmuck=0 (Aussehen wie v14.9) bzw. ?deko=0 (wie v12).
   Qualitätsstufe (Auto-Drosselung): q 0 alles · q 1–2 ohne Bodennebel · q 3 nur der Leuchtring (1 Sprite).
   „Bewegung reduzieren“: kein Nebel, Ring ohne Puls. */
import * as A from "./art.js";
import { SCHMUCK, CALM } from "./config.js";
import { FX } from "./fx.js";

export const SM = { on: SCHMUCK, calm: CALM };

// Nebelschwaden: wenige große, sehr schwache Flecken, die langsam über den Boden ziehen (Position aus der Zeit, kein Zustand)
const NEBEL = [[0.0, 0.0, 1.0], [3.7, -2.1, 0.8], [-2.9, 3.3, 1.1]];

/** im Glow-Pass (additiv). g = (x, y, z, size, col, alpha) des Renderers */
export function glow(ctx, G, R, g, toScreen, T) {
  if (!SM.on || !G.p) return;
  const p = G.p, Z = R.Z, q = R.q;
  // S2 Leuchtring unter dem Kobold: flacher Ring in Weltfarbe — der Spieler ist sofort zu finden (auch zwischen Gegnern)
  if (G.screen === "play" || G.screen === "pause") {
    const ring = A.tinted(A.fx("ring"), G.depth > 0 ? "#fff1b0" : "#e8ffd0");
    const [sx, sy] = toScreen(p.x, p.y, p.z || 0);
    const w = 70 * Z * (SM.calm ? 1 : 1 + Math.sin(T * 2.4) * 0.05);
    ctx.globalAlpha = 0.34;
    ctx.drawImage(ring.cv, sx - w / 2, sy - w * 0.25 + 2 * Z, w, w * 0.5);
  }
  if (q >= 3) return;
  // S3 Level-Up-Lichtsäule: hoher, schmaler Schein über dem Kobold, wächst schnell und verblasst
  if (FX.saeulen.length) {
    const s = A.tinted(A.fx("glow"), "#fff38a");
    for (const c of FX.saeulen) {
      const k = c.t / c.max, [sx, sy] = toScreen(c.x, c.y);
      const h = 320 * Z * Math.min(1, k * 5), w = 74 * Z * (1 - k * 0.5);
      ctx.globalAlpha = 0.75 * (1 - k);
      ctx.drawImage(s.cv, sx - w / 2, sy - h, w, h * 1.05);
      ctx.globalAlpha = 0.5 * (1 - k);
      ctx.drawImage(s.cv, sx - w, sy - w * 0.35, w * 2, w * 0.7);
    }
  }
  // S8 Bodennebel in den Kellern (nicht in der Stadt), nur volle/hohe Qualität
  if (q < 1 && !SM.calm && G.depth > 0 && G.B) {
    const s = A.tinted(A.fx("glow"), G.B.dust || "#ffffff");
    for (let i = 0; i < NEBEL.length; i++) {
      const [ox, oy, sc] = NEBEL[i];
      const x = p.x + ox + Math.sin(T * 0.07 + i * 2.1) * 3, y = p.y + oy + Math.cos(T * 0.05 + i) * 3;
      const [sx, sy] = toScreen(x, y, 6);
      const w = 300 * Z * sc;
      if (sx < -w || sx > R.VW + w || sy < -w || sy > R.VH + w) continue;
      ctx.globalAlpha = 0.06 + 0.02 * Math.sin(T * 0.3 + i);
      ctx.drawImage(s.cv, sx - w / 2, sy - w * 0.17, w, w * 0.34);
    }
  }
}

/** S1 Atmen im Stand: kleiner Squash je Gegner (0 Zeichen-Kosten, nur ein anderer Maßstab) */
export function atem(e, t) {
  if (!SM.on || e.moving) return 0;
  const k = e.type === "slime" ? 0.06 : e.type === "dummy" ? 0 : 0.03;
  return Math.sin(t * 3.1 + e.x * 1.7) * k;
}
