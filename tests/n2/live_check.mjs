// n2: Live-Check GitHub Pages — HTTP 200, Version = lokal, 0 Konsolenfehler hoch + quer, Ebene 1 mit Mutprobe
import { loadPlaywright } from "../../tools/pw.mjs";
import { GPU_FLAGS } from "../../tools/checks_v9.mjs";
import { readFileSync } from "node:fs";
const URL0 = "https://drpeterkalmar.github.io/koboldkeller/";
const lokal = readFileSync("index.html", "utf8").match(/main\.js\?v=([\d.]+)/)[1];
const { chromium } = loadPlaywright();
const browser = await chromium.launch({ channel: "chromium", args: GPU_FLAGS });
let bad = 0;
for (const vp of [{ width: 390, height: 844 }, { width: 844, height: 390 }]) {
  const ctx = await browser.newContext({ viewport: vp, deviceScaleFactor: 2, hasTouch: true, isMobile: true });
  const page = await ctx.newPage(); const err = [];
  page.on("pageerror", e => err.push(e.message)); page.on("console", m => { if (m.type() === "error") err.push(m.text()); });
  const r = await page.goto(URL0 + "?nc=" + Date.now());
  await page.waitForFunction(() => window.KK && KK.G && KK.G.L, null, { timeout: 40000 });
  const v = await page.evaluate(() => document.querySelector('script[type=importmap]').textContent.match(/main\.js\?v=([\d.]+)/)[1]);
  await page.evaluate(() => { KK.start({ name: "Live" }); KK.goto(1); }); await page.waitForTimeout(1500);
  const mut = await page.evaluate(() => !!KK.G.L.mut);
  const ok = r.status() === 200 && v === lokal && err.length === 0 && mut;
  if (!ok) bad++;
  console.log(vp.width > vp.height ? "quer" : "hoch", "HTTP", r.status(), "live", v, "lokal", lokal, "Fehler", err.length, "Mutprobe", mut, ok ? "PASS" : "FAIL", err.slice(0, 2).join(" | "));
  await ctx.close();
}
await browser.close(); process.exit(bad ? 1 : 0);
