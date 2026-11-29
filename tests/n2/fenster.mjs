// n2: Fenster quer (Rucksack/Talente, Sieg, Menü nach Sieg) — passt der Inhalt ohne Scrollen? → tests/n2/shots/fenster_<tag>_*.jpg
import { loadPlaywright } from "../../tools/pw.mjs";
import { GPU_FLAGS } from "../../tools/checks_v9.mjs";
const arg = (k, d) => { const a = process.argv.find(x => x.startsWith("--" + k + "=")); return a ? a.slice(k.length + 3) : d; };
const PORT = +arg("port", 8731), Q = arg("q", ""), TAG = arg("tag", "neu");
const { chromium } = loadPlaywright();
const browser = await chromium.launch({ channel: "chromium", args: GPU_FLAGS });
const out = {};
for (const [fmt, vp] of [["quer", { width: 844, height: 390 }], ["hoch", { width: 390, height: 844 }]]) {
  const ctx = await browser.newContext({ viewport: vp, deviceScaleFactor: 2, hasTouch: true, isMobile: true });
  const page = await ctx.newPage(); const err = []; page.on("pageerror", e => err.push(e.message));
  await page.goto(`http://localhost:${PORT}/index.html${Q ? "?" + Q : ""}`);
  await page.waitForFunction(() => window.KK && KK.G && KK.G.L, null, { timeout: 30000 });
  await page.evaluate(() => { localStorage.clear(); KK.start({ name: "Fenster" }); KK.finishTut(); KK.give("skpt", 4); });
  await page.waitForTimeout(800);
  const mess = id => page.evaluate((id) => { const c = document.querySelector("#" + id + " .card"); return c ? { sh: c.scrollHeight, ch: c.clientHeight, passt: c.scrollHeight <= c.clientHeight + 2 } : null; }, id);
  { const bb = await page.locator("#btnBag").boundingBox(); await page.touchscreen.tap(bb.x + bb.width / 2, bb.y + bb.height / 2); } await page.waitForTimeout(700);
  out[fmt + "_rucksack"] = await mess("scrBag"); await page.screenshot({ path: `tests/n2/shots/fenster_${TAG}_${fmt}_rucksack.jpg`, type: "jpeg", quality: 75 });
  await page.evaluate(() => document.getElementById("btnBagClose").click()); await page.waitForTimeout(400);
  await page.evaluate(() => KK.win("portal")); await page.waitForTimeout(3500);
  out[fmt + "_sieg"] = await mess("scrWin"); await page.screenshot({ path: `tests/n2/shots/fenster_${TAG}_${fmt}_sieg.jpg`, type: "jpeg", quality: 75 });
  await page.evaluate(() => document.getElementById("btnWinMenu").click()); await page.waitForTimeout(900);
  out[fmt + "_menue"] = await mess("scrMenu"); await page.screenshot({ path: `tests/n2/shots/fenster_${TAG}_${fmt}_menue.jpg`, type: "jpeg", quality: 75 });
  out[fmt + "_fehler"] = err.length;
  await ctx.close();
}
await browser.close();
console.log(JSON.stringify(out));
