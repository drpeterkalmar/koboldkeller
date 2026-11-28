// Spielspaß-Prüfung (Methode: ~/.hermes/skills/creative/3d-webgame-vision-loop/references/spielspass-pruefung.md)
// Skript-Spieler für drei Szenario-Gruppen. Echte Fingertipps (page.touchscreen.tap) auf Knöpfe und auf sichtbare
// Stellen im Bild; KK.* nur zum LESEN des Zustands (Spur) und für ausgewiesene Test-Abkürzungen in G3 (stehen in der Spur).
//   node tests/spass/spieler.mjs --gruppe=g1|g2|g3 [--url=http://localhost:8731/] [--seed=7] [--q=regler=0] [--tag=neu] [--geraete=hoch,quer]
// → tests/spass/shots/<gruppe>[_tag]/trace.json + hoch_NN_*.png / quer_NN_*.png (zeitliche Reihenfolge, Bursts = 3 Bilder in ~0,25 s)
import { loadPlaywright } from "../../tools/pw.mjs";
import { mkdirSync, writeFileSync, readdirSync, rmSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const arg = (k, d) => { const a = process.argv.find(x => x.startsWith("--" + k + "=")); return a ? a.slice(k.length + 3) : d; };
const GRUPPE = arg("gruppe", "g1"), URL0 = arg("url", "http://localhost:8731/"), SEED = +arg("seed", 7), Q = arg("q", ""), TAG = arg("tag", "");
const GERAETE = arg("geraete", "hoch,quer").split(",");
const HERE = dirname(fileURLToPath(import.meta.url));
const OUT = join(HERE, "shots", GRUPPE + (TAG ? "_" + TAG : ""));
mkdirSync(OUT, { recursive: true });
for (const f of readdirSync(OUT)) if (f.endsWith(".png") || f.endsWith(".jpg") || f === "trace.json") rmSync(join(OUT, f));

const VP = { hoch: { width: 390, height: 844 }, quer: { width: 844, height: 390 } };
const { chromium } = loadPlaywright();
const browser = await chromium.launch({ channel: "chromium", args: [process.platform === "darwin" ? "--use-angle=metal" : "--use-angle=default", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist", "--disable-gpu-vsync", "--disable-frame-rate-limit", "--mute-audio", "--disable-background-timer-throttling", "--disable-renderer-backgrounding"] });
const trace = { gruppe: GRUPPE, seed: SEED, q: Q, url: URL0, start: new Date().toISOString(), geraete: {} };

async function fahre(ger) {
  const ctx = await browser.newContext({ viewport: VP[ger], deviceScaleFactor: 2, hasTouch: true, isMobile: true });
  // fester Zufall (gleicher Seed → gleiche Würfe/Beute, soweit die Bildrate es zulässt)
  await ctx.addInitScript((seed) => {
    let s = seed >>> 0; Math.random = () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
    try { if (!sessionStorage.getItem("__spass")) { localStorage.clear(); sessionStorage.setItem("__spass", "1"); } } catch (e) { }
  }, SEED);
  const page = await ctx.newPage();
  const cdp = await ctx.newCDPSession(page);
  const T = { spur: [], fehler: [], abbruch: null, knoepfe: {} };
  trace.geraete[ger] = T;
  page.on("pageerror", e => T.fehler.push("pageerror: " + e.message));
  page.on("console", m => { if (m.type() === "error") T.fehler.push("console: " + m.text()); });
  page.on("requestfailed", r => T.fehler.push("requestfailed: " + r.url()));
  const t0 = Date.now(); let nr = 0;
  const takt = () => +((Date.now() - t0) / 1000).toFixed(1);
  const zustand = () => page.evaluate(() => {
    const G = window.KK && KK.G; if (!G || !G.p) return { screen: G ? G.screen : "laden" };
    const s = KK.state(), vis = id => { const e = document.getElementById(id); return !!e && e.offsetParent !== null && getComputedStyle(e).visibility !== "hidden" && +getComputedStyle(e).opacity > 0.05; };
    const toasts = [...document.querySelectorAll("#toasts .toast")].map(e => e.textContent).slice(-3);
    const fen = ["scrMenu", "scrCreate", "scrConfirm", "scrPause", "scrBag", "scrDead", "scrWin", "scrHall"].filter(vis);
    return { screen: s.screen, ebene: s.depth, name: s.levelName, hp: s.hp, maxHp: s.maxHp, lvl: s.lvl, gold: s.gold, ammo: s.ammo, spec: s.spec, tr: s.potions,
      gegner: s.ents, kills: G.stats.kills, schaden: Math.round(G.stats.dmgTaken), boss: s.boss ? s.boss.name + " " + Math.ceil(s.boss.hp) : null, phase: s.phase,
      treppe: G.L && G.L.stairs ? (G.L.stairs.sealed ? "versiegelt" : "offen") : null, tut: s.tut, oma: vis("tut") ? document.getElementById("tutText").textContent.slice(0, 80) : "",
      x: s.x, y: s.y, toasts, fenster: fen, banner: vis("banner") ? document.getElementById("bannerT").textContent : "" };
  });
  const log = async (eingabe, ziel = "") => { const z = await zustand().catch(e => ({ fehler: e.message })); T.spur.push({ takt: takt(), eingabe, ziel, zustand: z }); return z; };
  const shot = async (name) => { nr++; const f = `${ger}_${String(nr).padStart(3, "0")}_${name}.jpg`; await page.screenshot({ path: join(OUT, f), type: "jpeg", quality: 80 }); T.spur.push({ takt: takt(), bild: f }); return f; };
  const burst = async (name, n = 3, gap = 110) => { for (let i = 0; i < n; i++) { await shot(name + "_" + (i + 1)); if (i < n - 1) await page.waitForTimeout(gap); } };
  const warte = ms => page.waitForTimeout(ms);
  /** Knopf echt antippen (Mitte der sichtbaren Box), Größe für den 48-px-Check merken */
  const tippe = async (id, ziel = "") => {
    let bb = await page.locator("#" + id).boundingBox().catch(() => null);
    const { width: W, height: H } = VP[ger];
    if (bb && bb.width >= 2 && (bb.y + bb.height / 2 > H || bb.y + bb.height / 2 < 0)) {   // außerhalb: wie ein Kind wischen (Liste scrollen)
      await page.locator("#" + id).scrollIntoViewIfNeeded().catch(() => { }); await warte(300);
      bb = await page.locator("#" + id).boundingBox().catch(() => null); await log("gewischt (gescrollt) bis " + id + " sichtbar", ziel); await shot("gescrollt_" + id);
    }
    if (!bb || bb.width < 2) { await log("tippe " + id + " (nicht sichtbar)", ziel); return false; }
    T.knoepfe[id] = { w: Math.round(bb.width), h: Math.round(bb.height), x: Math.round(bb.x), y: Math.round(bb.y) };
    await page.touchscreen.tap(bb.x + bb.width / 2, bb.y + bb.height / 2);
    await log("tippe " + id, ziel); return true;
  };
  /** Weltpunkt echt antippen (nur wenn sichtbar und nicht unter HUD/Knöpfen bzw. Joystick-Zone) */
  let sperr = [];                              // Bildschirm-Bereiche, die keine Boden-Tipps sind (HUD, Knöpfe, Karte) — aus dem echten Layout
  const sperrLesen = async () => { sperr = await page.evaluate(() => ["hudTL", "hudTR", "mini", "bAtk", "bBub", "bSpec", "bDash", "bPot", "toasts", "tut", "bossBar", "mapName"].map(id => document.getElementById(id)).filter(e => e && e.offsetParent).map(e => { const r = e.getBoundingClientRect(); return [r.left - 14, r.top - 14, r.right + 14, r.bottom + 14]; })); };
  const frei = (sx, sy) => {
    const { width: W, height: H } = VP[ger];
    if (sx < 20 || sx > W - 20 || sy < 20 || sy > H - 20) return false;
    if (sx < W * 0.42 && sy > H * 0.55) return false;       // Joystick-Zone links unten
    return !sperr.some(r => sx > r[0] && sx < r[2] && sy > r[1] && sy < r[3]);
  };
  const tippeWelt = async (x, y, ziel) => {
    const [sx, sy] = await page.evaluate(([x, y]) => KK.screenOf(x, y), [x, y]);
    await sperrLesen(); if (!frei(sx, sy)) return false;
    await page.touchscreen.tap(sx, sy); await log(`tippe Boden (${sx | 0},${sy | 0})`, ziel); return true;
  };
  /** weitester sichtbarer Punkt auf dem Weg zum Ziel antippen (wie ein Kind: nur, was es sieht) */
  const geheZu = async (x, y, ziel) => {
    const pts = await page.evaluate(([x, y]) => { const p = KK.path(x, y) || []; const G = KK.G; let ax = G.p.x, ay = G.p.y; const out = [];
      for (const q of p) { const l = Math.hypot(q.x - ax, q.y - ay), n = Math.max(1, Math.ceil(l / 0.5)); for (let i = 1; i <= n; i++) { const px = ax + (q.x - ax) * i / n, py = ay + (q.y - ay) * i / n; out.push([px, py, ...KK.screenOf(px, py)]); } ax = q.x; ay = q.y; }
      if (!out.length) out.push([x, y, ...KK.screenOf(x, y)]); return out; }, [x, y]);
    await sperrLesen();
    let best = null; for (const p of pts) { if (frei(p[2], p[3])) best = p; else if (best) break; }
    if (!best) return false;
    const weit = Math.hypot(pts.at(-1)[0] - pts[0][0], pts.at(-1)[1] - pts[0][1]) > 4 || pts.length > 10;
    const p0 = await page.evaluate(() => [KK.G.p.x, KK.G.p.y]);
    if (weit && !(haltLeer >= 2)) {                                   // langer Weg: Finger auf den Boden legen und halten (Spiel: „Finger halten = weiterlaufen“)
      await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x: best[2], y: best[3] }] });
      const halteMs = Math.max(300, Math.min(2200, Math.hypot(best[0] - p0[0], best[1] - p0[1]) / 4.7 * 1000));   // nur bis zum Fingerpunkt, nicht darüber hinaus
      await warte(halteMs);
      await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
      const p1 = await page.evaluate(() => [KK.G.p.x, KK.G.p.y]);
      haltLeer = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]) < 1 ? haltLeer + 1 : 0;
      await log(`halte Finger (${best[2] | 0},${best[3] | 0}) ${(halteMs / 1000).toFixed(1)} s`, ziel); return true;
    }
    haltLeer = 0;
    await page.touchscreen.tap(best[2], best[3]); await log(`tippe Boden (${best[2] | 0},${best[3] | 0})`, ziel); return true;
  };
  const lage = () => page.evaluate(() => {
    const G = KK.G, p = G.p; let n = null, nd = 99;
    for (const e of G.ents) { if (e.type === "dummy" && G.depth > 0) continue; const d = Math.hypot(e.x - p.x, e.y - p.y); if (d < nd) { nd = d; n = e; } }
    const danger = G.teles.some(t => t.t >= 0 && t.dmg && (t.kind === "line" ? false : Math.hypot(p.x - t.x, p.y - t.y) < t.r + 0.3));
    return { screen: G.screen, d: G.depth, hp: p.hp, maxHp: p.maxHp, ammo: p.ammo, spec: p.spec, tr: p.potions, nd, n: n ? { x: n.x, y: n.y, type: n.type, boss: n === G.boss } : null,
      stairs: G.L.stairs ? { x: G.L.stairs.x, y: G.L.stairs.y, sealed: !!G.L.stairs.sealed } : null, boss: G.boss && G.ents.includes(G.boss) ? { x: G.boss.x, y: G.boss.y, awake: !!G.boss.awake } : null,
      danger, moving: !!(p.path && p.path.length), dashCd: p.dashCd, kills: G.stats.kills, dmg: G.stats.dmgTaken, gold: G.gold, lvl: p.lvl, sk: p.skPts };
  });
  /** eine Kampf-/Erkundungs-Runde wie ein Kind: Gegner nah → ⚔️, mittel → antippen / 🫧, Warnkreis → 💨, wenig ❤️ → 🧪, sonst zur Treppe */
  let talentT = 0, letztPos = null, standT = 0, haltLeer = 0;
  let letzte = { kills: 0, dmg: 0, gold: 0, lvl: 1, d: -1 };
  const runde = async (bild) => {
    const L = await lage();
    if (L.screen === "edit") { if (bild) await shot("spiegel_editor"); await tippe("btnEditOk", "Spiegel zu"); return L; }
    if (L.screen !== "play") return L;
    const ev = [];
    if (L.kills > letzte.kills) ev.push("besiegt+" + (L.kills - letzte.kills)); if (L.dmg > letzte.dmg + 0.5) ev.push("getroffen −" + Math.round(L.dmg - letzte.dmg));
    if (L.gold > letzte.gold) ev.push("Münzen+" + (L.gold - letzte.gold)); if (L.lvl > letzte.lvl) ev.push("LEVEL " + L.lvl); if (L.d !== letzte.d && letzte.d >= 0) ev.push("Ebene " + L.d);
    if (ev.length) T.spur.push({ takt: takt(), ereignisse: ev });
    const neu = L.lvl > letzte.lvl || L.d !== letzte.d;
    if (bild && (ev.some(e => e.startsWith("besiegt") || e.startsWith("getroffen") || e.startsWith("LEVEL")) || neu)) await burst(ev.length ? ev[0].split(/[ +−]/)[0] : "ebene");
    letzte = { kills: L.kills, dmg: L.dmg, gold: L.gold, lvl: L.lvl, d: L.d };
    if (L.danger && L.dashCd <= 0) { await tippe("bDash", "raus aus Warnkreis"); return L; }
    if (L.hp < L.maxHp * 0.35 && L.tr > 0) { await tippe("bPot", "wenig Leben"); return L; }
    if (L.sk > 0 && !talentT) {          // Talentpunkt: Kind tippt zuerst das pulsierende „+N“, sonst das ⭐
      talentT = 1;
      const offen = () => page.evaluate(() => { const s = document.getElementById("scrBag"); return !!(s && s.offsetParent); });
      await tippe("skPill", "Talentpunkt (+N)"); await warte(500);
      if (!(await offen())) { await log("Rucksack NICHT offen nach Tipp auf +N"); if (bild) await shot("plus_tipp_ohne_wirkung"); await tippe("lvlBadge", "Talent über ⭐"); await warte(500); }
      if (await offen()) {
        if (bild) await shot("talente");
        for (let i = 0; i < L.sk; i++) { const k = await page.$("#bagBody .skPlus:not([disabled])"); if (!k) break; await k.scrollIntoViewIfNeeded().catch(() => { }); const bb = await k.boundingBox(); if (bb) { await page.touchscreen.tap(bb.x + bb.width / 2, bb.y + bb.height / 2); await log("tippe Talent +"); await warte(250); } }
        if (bild) await shot("talente_verteilt");
        await tippe("btnBagClose", "Rucksack zu"); await warte(300);
      }
      talentT = 0; return L;
    }
    if (L.spec >= 1 && L.n && L.nd < 3.5) { await tippe("bSpec", "Spezial"); if (bild) await burst("spezial"); return L; }
    if (L.n && L.nd < 2.6) { await tippe("bAtk", "Gegner nah"); return L; }
    if (L.n && L.nd < 6 && L.ammo > 0 && Math.random() < 0.4) { await tippe("bBub", "Gegner mittel"); return L; }
    if (L.n && L.nd < 7) { if (await tippeWelt(L.n.x, L.n.y, "Gegner " + L.n.type)) return L; }
    const tg = L.stairs && L.stairs.sealed && L.boss ? L.boss : L.stairs;
    const pos = (await page.evaluate(() => [KK.G.p.x, KK.G.p.y]));
    const steht = letztPos && Math.hypot(pos[0] - letztPos[0], pos[1] - letztPos[1]) < 0.05; letztPos = pos;
    standT = steht ? standT + 1 : 0;
    if (L.moving && standT >= 12) { T.spur.push({ takt: takt(), ereignisse: ["Figur steht trotz Laufweg ~3 s (" + pos.map(v => v.toFixed(1)) + ")"] }); standT = 0; await geheZu(tg.x, tg.y, "nochmal tippen (hing)"); return L; }
    const ruhe = takt() - (T.spur.filter(e => e.eingabe && (e.eingabe.startsWith("tippe") || e.eingabe.startsWith("halte"))).at(-1) || { takt: 0 }).takt;
    if (tg && (!L.moving || ruhe > 6)) await geheZu(tg.x, tg.y, L.stairs.sealed ? "Boss-Arena" : "Treppe");
    return L;
  };

  try {
    await page.goto(URL0 + (Q ? "?" + Q : ""), { waitUntil: "load" });
    await page.waitForFunction(() => window.KK && KK.G && KK.G.L, null, { timeout: 30000 });
    await warte(1500); await log("geladen"); await shot("menue");
    if (GRUPPE === "g1") {
      // ---------- G1 Einstieg: erste 60 s wie ein Kind, das das Spiel zum ersten Mal öffnet ----------
      await tippe("btnNew", "Neues Spiel"); await warte(700); await shot("editor");
      await tippe("btnDice", "Würfeln"); await warte(600); await shot("gewuerfelt");
      await tippe("btnGo", "Los"); await warte(1800); await burst("stadt_start");
      const tEnde = Date.now() + 60000; let schritt = -2, tDummy = 0;
      while (Date.now() < tEnde) {
        const z = await zustand(); const L = await lage();
        if (L.screen === "edit") { await shot("spiegel_editor"); await tippe("btnEditOk", "Spiegel zu"); await warte(600); continue; }
        if (L.screen !== "play") { await warte(300); continue; }
        if (z.tut !== schritt) { schritt = z.tut; await log("Oma-Schritt " + schritt); await shot("oma_" + schritt); }
        if (L.d > 0) { await burst("keller_ankunft"); await warte(1500); await burst("keller_1"); for (let i = 0; i < 40 && Date.now() < tEnde; i++) { await runde(i % 6 === 0); await warte(250); } break; }
        if (z.tut === 0 || z.tut === -1 && L.d === 0 && !tDummy) { // laufen: ein Stück vom Startpunkt weg, rechts oben
          const ax = VP[ger].width * (0.55 + 0.15 * Math.random()), ay = VP[ger].height * (0.3 + 0.1 * Math.random());
          await page.touchscreen.tap(ax, ay); await log(`tippe Boden (${ax | 0},${ay | 0})`, "laufen"); await warte(900);
        } else if (z.tut === 1) {                // Strohwichtel: hingehen und ⚔️
          const d = await page.evaluate(() => { const G = KK.G, p = G.p; const e = G.ents.filter(e => e.type === "dummy").sort((a, b) => Math.hypot(a.x - p.x, a.y - p.y) - Math.hypot(b.x - p.x, b.y - p.y))[0]; return e ? { x: e.x, y: e.y, d: Math.hypot(e.x - p.x, e.y - p.y) } : null; });
          if (d && d.d > 2.2) { if (!(await tippeWelt(d.x, d.y, "Strohwichtel"))) await geheZu(d.x, d.y, "Strohwichtel"); await warte(700); }
          else { await tippe("bAtk", "Strohwichtel hauen"); if (!tDummy++) await burst("wichtel_hieb"); await warte(350); }
        } else if (z.tut === 2) { await tippe("bBub", "Blasen"); await burst("blasen"); await warte(500); }
        else if (z.tut === 3) { await tippe("bDash", "Sprung"); await burst("sprung"); await warte(500); }
        else if (z.tut === 4) { await tippe("bSpec", "Spezial"); await burst("spezial"); await warte(700); }
        else {                                   // Schritt 5 / fertig: zum Portal Ebene 1
          const po = await page.evaluate(() => { const p = (KK.G.L.portals || []).find(x => x.depth === 1); return p && { x: p.x, y: p.y }; });
          if (po) { if (!(await page.evaluate(() => KK.G.p.path && KK.G.p.path.length))) await geheZu(po.x, po.y, "Portal 1"); }
          await warte(600);
          if ((Date.now() / 1000 | 0) % 8 === 0) await shot("weg_zum_portal");
        }
      }
      await burst("nach_60s"); await log("60 s um");
    } else if (GRUPPE === "g2") {
      // ---------- G2 Kernschleife: ~150 s (quer 75 s) Keller ab Ebene 1 spielen ----------
      await tippe("btnNew", "Neues Spiel"); await warte(600); await tippe("btnGo", "Los"); await warte(1500);
      await page.evaluate(() => KK.finishTut()); await log("Test-Abkürzung: Oma-Einführung übersprungen (G1 prüft sie)");
      const po = await page.evaluate(() => { const p = KK.G.L.portals.find(x => x.depth === 1); return { x: p.x, y: p.y }; });
      for (let i = 0; i < 60; i++) { const L = await lage(); if (L.d > 0) break; if (!L.moving) await geheZu(po.x, po.y, "Portal 1"); await warte(400); }
      await burst("keller_start");
      const dauer = ger === "hoch" ? 150000 : 75000, tEnde = Date.now() + dauer; let tBild = Date.now();
      while (Date.now() < tEnde) {
        const viel = Date.now() - tBild > 12000; const L = await runde(true); if (viel) { await shot("lauf"); tBild = Date.now(); }
        if (L.screen === "dead") { await burst("tot"); await tippe("btnRevive", "Weiter"); await warte(1500); }
        await warte(220);
      }
      await burst("ende_g2"); await log("Ende G2");
    } else {
      // ---------- G3 Fortschritt/Ende: Treppe → Boss → Niederlage + Neustart → Sieg + Neustart ----------
      await tippe("btnNew", "Neues Spiel"); await warte(600); await tippe("btnGo", "Los"); await warte(1500);
      await page.evaluate(() => { KK.finishTut(); KK.goto(3); }); await warte(2500);
      await log("Test-Abkürzung: Ebene 3 direkt (KK.goto)"); await shot("ebene3");
      await page.evaluate(() => { const s = KK.G.L.stairs; const pa = KK.G.L.map; KK.teleport(s.x - 2.5, s.y); if (!KK.path(s.x, s.y)) KK.teleport(s.x, s.y + 2.5); });
      await log("Test-Abkürzung: neben die Treppe gestellt"); await warte(800); await shot("vor_treppe");
      for (let i = 0; i < 25; i++) { const L = await lage(); if (L.d === 4) break; if (!L.moving) { if (!(await tippeWelt(L.stairs.x, L.stairs.y, "Treppe"))) await geheZu(L.stairs.x, L.stairs.y, "Treppe"); } await warte(300); }
      await warte(300); await burst("ebenenwechsel", 4, 250); await warte(1500); await burst("ebene4");
      // Boss: stärker machen (Test-Abkürzung, damit der Kampf in ~1 min fertig ist), dann echt kämpfen
      await page.evaluate(() => { KK.give("sword", 8); KK.give("potion", 3); });
      await log("Test-Abkürzung: Schwert +8, 3 Tränke dazu (Boss-Kampf kürzer)");
      let bossT = Date.now(), gesehen = false, sieg = false;
      while (Date.now() - bossT < 110000) {
        const L = await runde(true);
        if (L.boss && L.boss.awake && !gesehen) { gesehen = true; await burst("boss_auftritt", 4, 300); await warte(2500); await burst("boss_kampf"); bossT = Date.now(); }
        if (L.screen === "dead") { await burst("tot_boss"); await tippe("btnRevive", "Weiter"); break; }
        if (gesehen && !L.boss) { sieg = true; await burst("boss_sieg", 5, 300); await warte(2500); await burst("treppe_offen"); break; }
        await warte(200);
      }
      if (!sieg) { await page.evaluate(() => KK.kill("boss")); await log("Test-Abkürzung: Boss besiegt (KK.kill), Kampf zu lang"); await warte(800); await burst("boss_sieg_abk"); await warte(2500); }
      // Niederlage: Ebene 5, wenig Leben, nichts tun
      await page.evaluate(() => { KK.goto(5); }); await warte(2500);
      await page.evaluate(() => { const G = KK.G; G.p.hp = 3; G.p.potions = 0; for (let i = 0; i < 4; i++) KK.spawn("slime", 1.2 * Math.cos(i * 1.6), 1.2 * Math.sin(i * 1.6)); });
      await log("Test-Abkürzung: Ebene 5, 3 ❤️, 0 🧪, 4 Schleime daneben — Spieler tut nichts");
      await shot("gefahr");
      for (let i = 0; i < 60; i++) { const z = await zustand(); if (z.screen === "dead") break; await warte(250); if (i % 4 === 0) await shot("niederlage_naht"); }
      await warte(1200); await burst("niederlage"); await log("Niederlage");
      await tippe("btnRevive", "Weiterspielen nach Niederlage"); await warte(2000); await burst("nach_niederlage_stadt");
      // Sieg: Ebene 20, Kellerkönig
      await page.evaluate(() => KK.goto(20)); await warte(2500); await log("Test-Abkürzung: Ebene 20 (KK.goto)"); await shot("ebene20");
      await page.evaluate(() => { KK.god(true); KK.teleport("boss"); }); await log("Test-Abkürzung: in die Arena gestellt, unverwundbar"); await warte(800);
      for (let i = 0; i < 30; i++) { const L = await lage(); if (L.boss && L.boss.awake) break; if (L.boss && !L.moving) await geheZu(L.boss.x, L.boss.y, "Arena-Mitte"); await warte(300); }
      await warte(2000); await burst("koenig_auftritt", 3, 400); await warte(2200);
      for (let i = 0; i < 20; i++) { await tippe("bAtk", "Kellerkönig hauen"); await warte(180); } await burst("koenig_kampf");
      await page.evaluate(() => KK.kill("boss")); await log("Test-Abkürzung: Kellerkönig besiegt (KK.kill)");
      await burst("koenig_sieg", 4, 400);
      for (let i = 0; i < 40; i++) { const z = await zustand(); if (z.screen === "win" || z.fenster.includes("scrWin")) break; await warte(250); }
      await warte(1500); await burst("sieg_bildschirm"); await log("Siegesbildschirm");
      await tippe("btnWinMenu", "Zum Menü"); await warte(1200); await shot("menue_nach_sieg");
      await tippe("btnNew", "Neues Spiel nach Sieg"); await warte(800); await shot("neu_frage");
      await tippe("btnYes", "Ja, ersetzen"); await warte(800); await tippe("btnGo", "Los"); await warte(2000); await burst("neustart");
      await log("Neustart fertig");
    }
  } catch (e) { T.abbruch = String(e.message || e).split("\n")[0]; try { await shot("abbruch"); } catch (e2) { } }
  T.dauer = takt();
  await ctx.close();
}
for (const g of GERAETE) await fahre(g);
await browser.close();
writeFileSync(join(OUT, "trace.json"), JSON.stringify(trace, null, 1));
for (const [g, T] of Object.entries(trace.geraete)) console.log(GRUPPE, g, "Bilder", T.spur.filter(x => x.bild).length, "Fehler", T.fehler.length, "Abbruch", T.abbruch, "Dauer", T.dauer, "s", T.fehler.slice(0, 3).join(" | "));
