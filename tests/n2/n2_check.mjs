// n2: gezielter Browser-Nachweis der umgesetzten Ideen + Verschönerungen (hoch + quer, 0 Seitenfehler, Regler aus = alt).
//   node tests/n2/n2_check.mjs [--port=8731]   → tests/n2/shots/*.jpg + Konsole PASS/FAIL
import { loadPlaywright } from "../../tools/pw.mjs";
import { GPU_FLAGS } from "../../tools/checks_v9.mjs";
import { mkdirSync } from "node:fs";
const arg = (k, d) => { const a = process.argv.find(x => x.startsWith("--" + k + "=")); return a ? a.slice(k.length + 3) : d; };
const PORT = +arg("port", 8731), DIR = "tests/n2/shots/"; mkdirSync(DIR, { recursive: true });
const { chromium } = loadPlaywright();
const browser = await chromium.launch({ channel: "chromium", args: GPU_FLAGS });
const res = []; const ok = (name, cond, info = "") => { res.push([name, !!cond, info]); console.log((cond ? "PASS " : "FAIL ") + name + (info ? "  " + info : "")); };
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function seite(fmt, q = "") {
  const vp = fmt === "quer" ? { width: 844, height: 390 } : { width: 390, height: 844 };
  const ctx = await browser.newContext({ viewport: vp, deviceScaleFactor: 2, hasTouch: true, isMobile: true });
  await ctx.addInitScript(() => { let s = 4711; Math.random = () => ((s = (s * 1103515245 + 12345) >>> 0) / 4294967296); try { localStorage.clear(); } catch (e) { } });
  const page = await ctx.newPage(); const err = [];
  page.on("pageerror", e => err.push(e.message)); page.on("console", m => { if (m.type() === "error") err.push(m.text()); });
  await page.goto(`http://localhost:${PORT}/index.html${q ? "?" + q : ""}`);
  await page.waitForFunction(() => window.KK && KK.G && KK.G.L, null, { timeout: 30000 });
  await sleep(1200);
  return { ctx, page, err };
}
for (const fmt of ["hoch", "quer"]) {
  // --- Idee 1: Mutprobe ---
  let { ctx, page, err } = await seite(fmt);
  await page.evaluate(() => { KK.start({ name: "Mut" }); KK.finishTut && KK.finishTut(); KK.goto(1); });
  await sleep(1500);
  const m = await page.evaluate(() => { const L = KK.G.L; return { mut: L.mut, chest: L.props.filter(p => p.mut).length, plates: L.traps.filter(t => t.mut).length }; });
  ok(fmt + " Mutprobe auf Ebene 1", m.mut && m.chest === 1 && m.plates === 5, JSON.stringify(m));
  if (m.mut) {
    await page.evaluate(([x, y]) => { KK.teleport(x + (KK.G.L.map.block ? 0 : 0), y); }, [m.mut.x, m.mut.y]);
    await page.evaluate(() => { const L = KK.G.L, t = L.traps.filter(t => t.mut); const c = t.reduce((a, b) => ({ x: a.x + b.x / t.length, y: a.y + b.y / t.length }), { x: 0, y: 0 }); KK.teleport(2 * c.x - L.mut.x, 2 * c.y - L.mut.y); });
    let toast = "";
    for (let i = 0; i < 20 && !/Mutprobe/.test(toast); i++) { await sleep(250); toast = await page.evaluate(() => [...document.querySelectorAll("#toasts .toast")].map(e => e.textContent).join(" | ")); }
    ok(fmt + " Mutprobe-Hinweis erscheint in Sichtweite", /Mutprobe/.test(toast), toast.slice(0, 90));
    await page.screenshot({ path: `${DIR}mutprobe_${fmt}.jpg`, type: "jpeg", quality: 80 });
    await page.evaluate(() => { KK.god(true); const L = KK.G.L; KK.teleport(L.mut.x, L.mut.y); });
    await sleep(800);
    const offen = await page.evaluate(() => ({ open: KK.G.L.props.find(p => p.mut).open, mut: KK.G.stats.mut || 0 }));
    ok(fmt + " Mutprobe-Truhe öffnet (sicheres Upgrade)", offen.open && offen.mut === 1, JSON.stringify(offen));
  }
  // --- Idee 3: Blende mit Inhalt (echter Treppenwechsel) ---
  await page.evaluate(() => { KK.god(true); const s = KK.G.L.stairs; KK.teleport(s.x - 1.6, s.y); if (!KK.path(s.x, s.y)) KK.teleport(s.x, s.y + 1.6); KK.G.p.goal = { x: s.x, y: s.y }; });
  let info = null;
  for (let i = 0; i < 40 && !info; i++) { await sleep(60); info = await page.evaluate(() => { const f = document.getElementById("fade"); return f.classList.contains("info") && f.classList.contains("on") ? document.getElementById("fadeName").textContent + " / " + document.getElementById("fadeSub").textContent : null; }); if (!info) await page.evaluate(() => { const s = KK.G.L.stairs, p = KK.G.p; if (KK.G.depth === 1 && !p.path) { p.path = KK.path(s.x, s.y); } }); }
  if (info) await page.screenshot({ path: `${DIR}blende_${fmt}.jpg`, type: "jpeg", quality: 80 });
  ok(fmt + " Blende zeigt Ebenen-Name", info && /Ebene 2/.test(info), info || "keine Info gesehen");
  // --- Idee 2: Moosbart ---
  await page.evaluate(() => { KK.goto(4); }); await sleep(1500);
  await page.evaluate(() => KK.teleport("boss")); 
  for (let i = 0; i < 30; i++) { await sleep(300); if (await page.evaluate(() => KK.G.boss && KK.G.boss.awake)) break; }
  await sleep(2500);
  await page.evaluate(() => { const b = KK.G.boss; KK.teleport(b.x + 2.2, b.y + 1.2); });
  await sleep(500);
  const lk = await page.evaluate(() => { const b = KK.G.boss; return b && b.rig ? { ears: b.rig.look.ears, skin: b.rig.look.skin, outfit: b.rig.outfit } : null; });
  ok(fmt + " Moosbart: Rinde + Zweig-Geweih", lk && lk.ears === "zweige" && lk.skin === "#a8784a", JSON.stringify(lk));
  await page.screenshot({ path: `${DIR}moosbart_${fmt}.jpg`, type: "jpeg", quality: 80 });
  // --- Verschönerung: Level-Up-Säule + Treffer-Stern sichtbar im Zustand ---
  await page.evaluate(() => { KK.kill("all"); const p = KK.G.p; for (let i = 0; i < 400 && p.lvl < 3; i++) KK.give("xp", 5); });
  await sleep(150);
  const s = await page.evaluate(() => ({ body: document.body.classList.contains("schmuck") }));
  ok(fmt + " Schmuck an (body.schmuck)", s.body);
  await page.screenshot({ path: `${DIR}levelup_${fmt}.jpg`, type: "jpeg", quality: 80 });
  // --- Meldungs-Ruhe: höchstens 2 (quer 1) gleichzeitig, der Rest kommt der Reihe nach ---
  await sleep(3200);
  const mx = fmt === "quer" ? 1 : 2;
  const n0 = await page.evaluate(async () => { const UI = await import("./src/ui.js?v=" + document.querySelector('script[type=importmap]').textContent.match(/ui\.js\?v=([\d.]+)/)[1]); UI.clearToasts(); document.getElementById("toasts").replaceChildren(); for (let i = 1; i <= 4; i++) UI.toast("Test-Meldung " + i); return document.querySelectorAll("#toasts .toast").length; });
  let n1 = "";
  for (let i = 0; i < 1; i++) { await sleep(100); n1 = await page.evaluate(() => [...document.querySelectorAll("#toasts .toast")].map(e => e.textContent).join("|")); }
  ok(fmt + " Meldungen: höchstens " + mx + " gleichzeitig, die neueste ist zu sehen", n0 <= mx && /Test-Meldung 4/.test(n1), n0 + " sichtbar: " + n1);
  ok(fmt + " 0 Seitenfehler (neu)", err.length === 0, err.slice(0, 2).join(" | "));
  await ctx.close();
  // --- alle Regler aus = alt ---
  ({ ctx, page, err } = await seite(fmt, "abzweig=0&moosbart=0&blende=0&querfenster=0&schmuck=0"));
  await page.evaluate(() => { KK.start({ name: "Alt" }); KK.goto(1); }); await sleep(1200);
  const alt = await page.evaluate(() => ({ mut: KK.G.L.mut, n: KK.G.L.traps.length, body: document.body.classList.contains("schmuck") }));
  ok(fmt + " Regler aus: keine Mutprobe, kein Schmuck", !alt.mut && alt.n === 0 && !alt.body, JSON.stringify(alt));
  await page.evaluate(() => KK.goto(4)); await sleep(1200);
  await page.evaluate(() => KK.teleport("boss"));
  for (let i = 0; i < 30; i++) { await sleep(300); if (await page.evaluate(() => KK.G.boss && KK.G.boss.awake)) break; }
  const lk2 = await page.evaluate(() => KK.G.boss && KK.G.boss.rig.look.ears);
  ok(fmt + " Regler aus: Moosbart wie v14.9", lk2 === "pointy", lk2);
  ok(fmt + " 0 Seitenfehler (alt)", err.length === 0, err.slice(0, 2).join(" | "));
  await ctx.close();
}
await browser.close();
const f = res.filter(r => !r[1]).length;
console.log(`\n${res.length - f}/${res.length} PASS`);
process.exit(f ? 1 : 0);
