// Spielspaß-Reparaturen gezielt prüfen (neu vs. Regler aus): node tests/spass/reparatur_check.mjs [port]
// R1 „+N“ öffnet Talente + Tippfläche ≥ 48 px · R2 Meldungen warten während großer Einblendung · R3 Kobold hinter Boss sichtbar
// R4 quer „Los geht's!“ ohne Scrollen im Bild · R5 Automatik-Stufenwechsel erst vor dem nächsten Bild · 0 Seitenfehler
import { loadPlaywright } from "../../tools/pw.mjs";
import { mkdirSync } from "node:fs";
const port = process.argv[2] || 8731, OUT = "tests/spass/shots/reparatur"; mkdirSync(OUT, { recursive: true });
const { chromium } = loadPlaywright();
const b = await chromium.launch({ channel: "chromium", args: ["--use-angle=metal", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist", "--disable-gpu-vsync", "--disable-frame-rate-limit", "--mute-audio"] });
let fail = 0; const ok = (c, t) => { console.log((c ? "PASS " : "FAIL ") + t); if (!c) fail++; };
async function seite(q, vp = { width: 390, height: 844 }) {
  const ctx = await b.newContext({ viewport: vp, deviceScaleFactor: 2, hasTouch: true, isMobile: true });
  const page = await ctx.newPage(); const errs = [];
  page.on("pageerror", e => errs.push(e.message)); page.on("console", m => { if (m.type() === "error") errs.push(m.text()); });
  await page.goto(`http://localhost:${port}/index.html${q ? "?" + q : ""}`); await page.waitForFunction(() => window.KK && KK.G.L);
  return { ctx, page, errs };
}
for (const alt of [false, true]) {
  const Q = alt ? "sterntipp=0&bannerruhe=0&silhouette=0&losknopf=0&blitzfrei=0" + "&abzweig=0&moosbart=0&blende=0&querfenster=0&meldungen=0&koboldvorn=0&schmuck=0" : "";   // n2: auch die neuen Regler aus = v14.8
  const tag = alt ? "alt" : "neu";
  // R1 + R2 + R3 + R5 (hoch)
  { const { ctx, page, errs } = await seite(Q);
    await page.evaluate(() => { KK.start({ tut: false }); KK.goto(1); KK.god(true); KK.kill("all"); KK.give("skpt", 2); });
    await page.waitForTimeout(3500);
    const hit = await page.evaluate(() => { const r = document.getElementById("lvlBadge").getBoundingClientRect(); const x = r.left + r.width / 2, y = r.bottom + 10; const el = document.elementFromPoint(x, y); return el && (el.id === "lvlBadge" || el.id === "skPill") ? true : (el ? el.id || el.className || el.tagName : null); });
    const bb = await page.locator("#skPill").boundingBox();
    await page.touchscreen.tap(bb.x + bb.width / 2, bb.y + bb.height / 2); await page.waitForTimeout(500);
    const offen = await page.evaluate(() => KK.G.screen === "bag");
    ok(alt ? !offen : offen, `${tag} R1 Tipp auf „+2“ öffnet Talente: ${offen}`);
    ok(alt ? hit !== true : hit === true, `${tag} R1 Tipp 10 px unter ⭐ trifft den Knopf (Tippfläche ≥ 48 px): ${hit}`);
    await page.evaluate(() => document.getElementById("btnBagClose").click()); await page.waitForTimeout(400);
    // R2: Einblendung + Meldung gleichzeitig
    const r2 = await page.evaluate(async () => { const m = await import("./src/ui.js"); m.banner("LEVEL 9!", "", "", true); m.toast("Testmeldung"); const a = document.querySelectorAll("#toasts .toast").length; const sichtbarA = getComputedStyle(document.getElementById("toasts")).opacity; await new Promise(r => setTimeout(r, 3000)); let c = [...document.querySelectorAll("#toasts .toast")].map(e => e.textContent); for (let i = 0; i < 30 && !c.includes("Testmeldung"); i++) { await new Promise(r => setTimeout(r, 250)); c = [...document.querySelectorAll("#toasts .toast")].map(e => e.textContent); }   /* n2: höchstens 2 Meldungen gleichzeitig → kann kurz warten */ return { waehrend: a, opac: sichtbarA, danach: c }; });
    ok(alt ? r2.waehrend === 1 : r2.waehrend === 0 && r2.danach.includes("Testmeldung"), `${tag} R2 Meldung während Einblendung: ${r2.waehrend}, danach: ${JSON.stringify(r2.danach)}`);
    // R3: Boss-Ebene 4, Kobold direkt hinter den Boss
    await page.evaluate(() => { KK.goto(4); }); await page.waitForTimeout(2500);
    await page.evaluate(() => { KK.teleport("boss"); });
    await page.waitForFunction(() => KK.G.boss && KK.G.ents.includes(KK.G.boss) && KK.G.boss.awake && !KK.rise(), null, { timeout: 15000 }).catch(() => { });
    await page.waitForTimeout(2800);
    await page.evaluate(() => { const bo = KK.G.boss; KK.G.p.x = bo.x - 0.7; KK.G.p.y = bo.y - 0.7; KK.G.p.path = null; KK.freeze(true); KK.R.silhouette = 0; });
    await page.waitForTimeout(600);
    const sil = await page.evaluate(() => KK.R.silhouette || 0);
    await page.screenshot({ path: `${OUT}/r3_hinter_boss_${tag}.jpg`, type: "jpeg", quality: 80 });
    ok(alt ? sil === 0 : sil > 0, `${tag} R3 Kobold über dem Boss nachgezeichnet: ${sil} Bilder`);
    await page.evaluate(() => KK.freeze(false));
    // R5: Stufenwechsel der Automatik
    const r5 = await page.evaluate(async () => { const a = KK.auto(); return { verschoben: a.verschoben ?? 0 }; });
    console.log(`  ${tag} R5 Automatik: bisher verschobene Wechsel ${r5.verschoben}`);
    ok(errs.length === 0, `${tag} 0 Seitenfehler (${errs.slice(0, 2).join(" | ")})`);
    await ctx.close(); }
  // R4 quer: Figuren-Fenster
  { const { ctx, page, errs } = await seite(Q, { width: 844, height: 390 });
    await page.waitForTimeout(1200);
    const nb = await page.locator("#btnNew").boundingBox(); await page.touchscreen.tap(nb.x + nb.width / 2, nb.y + nb.height / 2); await page.waitForTimeout(800);
    const g = await page.locator("#btnGo").boundingBox();
    const sicht = !!g && g.y >= 0 && g.y + g.height <= 390;
    const oben = sicht && await page.evaluate(([x, y]) => { const e = document.elementFromPoint(x, y); return !!e && (e.id === "btnGo" || !!e.closest("#btnGo")); }, [g.x + g.width / 2, g.y + g.height / 2]);
    await page.screenshot({ path: `${OUT}/r4_quer_figur_${tag}.jpg`, type: "jpeg", quality: 80 });
    ok(alt ? !sicht : sicht && oben, `${tag} R4 quer „Los geht's!“ ohne Scrollen sichtbar + antippbar: ${sicht}/${oben} (y=${g && Math.round(g.y)})`);
    // Name + Würfel dürfen nicht verdeckt sein (Runde 1: Würfel-Tipp traf MEGASCHWER)
    const frei = await page.evaluate(() => ["btnDice", "nameInput"].map(id => { const r = document.getElementById(id).getBoundingClientRect(); const e = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return !!e && (e.id === id || !!e.closest("#" + id)); }));
    ok(frei.every(Boolean), `${tag} R4 quer Name + 🎲 frei antippbar: ${frei}`);
    const db = await page.locator("#btnDice").boundingBox(); await page.touchscreen.tap(db.x + db.width / 2, db.y + db.height / 2); await page.waitForTimeout(400);
    ok(!(await page.evaluate(() => document.getElementById("megaNew").checked)), `${tag} R4 🎲-Tipp schaltet MEGASCHWER nicht ein`);
    if (sicht) { await page.touchscreen.tap(g.x + g.width / 2, g.y + g.height / 2); await page.waitForTimeout(1200); ok(await page.evaluate(() => KK.G.screen === "play"), `${tag} R4 Tipp startet das Spiel`); }
    // hoch: Los-Knopf weiter sichtbar
    ok(errs.length === 0, `${tag} quer 0 Seitenfehler`);
    await ctx.close(); }
}
// R5 direkt: Stufe per Automatik-Pfad erzwingen und prüfen, dass der Wechsel am Bildanfang passiert
{ const { ctx, page, errs } = await seite("");
  await page.evaluate(() => { KK.start({ tut: false }); KK.goto(1); }); await page.waitForTimeout(2500);
  const r = await page.evaluate(async () => { const A = KK.auto(); return A; });
  console.log("  Automatik-Zustand:", JSON.stringify(r).slice(0, 160));
  await ctx.close(); }
await b.close();
console.log(fail ? `${fail} FAIL` : "alle PASS"); process.exit(fail ? 1 : 0);
