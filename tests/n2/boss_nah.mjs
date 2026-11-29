// n2: Nahaufnahme Moosbart neben dem Kobold (A/B) → tests/n2/shots/boss_nah_<tag>.jpg
import { loadPlaywright } from "../../tools/pw.mjs";
import { GPU_FLAGS } from "../../tools/checks_v9.mjs";
const arg = (k, d) => { const a = process.argv.find(x => x.startsWith("--" + k + "=")); return a ? a.slice(k.length + 3) : d; };
const PORT = +arg("port", 8731), Q = arg("q", ""), TAG = arg("tag", "neu");
const { chromium } = loadPlaywright();
const browser = await chromium.launch({ channel: "chromium", args: GPU_FLAGS });
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true });
const page = await ctx.newPage();
await page.goto(`http://localhost:${PORT}/index.html${Q ? "?" + Q : ""}`);
await page.waitForFunction(() => window.KK && KK.G && KK.G.L, null, { timeout: 30000 });
await page.evaluate(() => { KK.start({ name: "B" }); KK.god(true); KK.goto(4); });
await page.waitForTimeout(1200);
await page.evaluate(() => KK.teleport("boss"));
for (let i = 0; i < 30; i++) { await page.waitForTimeout(300); if (await page.evaluate(() => KK.G.boss && KK.G.boss.awake)) break; }
await page.waitForTimeout(3000);
await page.evaluate(() => { const b = KK.G.boss; b.speed = 0; KK.teleport(b.x + 2.4, b.y - 2.4); });
await page.waitForTimeout(700);
await page.screenshot({ path: `tests/n2/shots/boss_nah_${TAG}.jpg`, type: "jpeg", quality: 85, clip: { x: 0, y: 200, width: 390, height: 420 } });
await browser.close();
