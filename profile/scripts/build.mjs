// Build the Star Angels company profile documents.
//
//   node profile/scripts/build.mjs            build everything
//   node profile/scripts/build.mjs profile    build one document
//
// For each document this writes, in profile/output/:
//   <name>-print.pdf     A4 + 3 mm bleed on every side, for the printer
//   <name>-digital.pdf   A4 trim size, for email and tender uploads
//                        (uses the lighter assets/photos-web image set)
//   previews/<name>-NN.png  one image per page (trim size) for review
import { createRequire } from "node:module";
import { existsSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const OUT = join(ROOT, "output");
const PREVIEWS = join(OUT, "previews");

const DOCS = {
  profile: { src: "src/profile.html", w: 210, h: 297, bleed: 3 },
  "brand-sheet": { src: "src/brand-sheet.html", w: 297, h: 210, bleed: 0 },
};

const mm = (n) => `${n}mm`;

async function load(browser, file, trim, web = false) {
  const page = await browser.newPage({ deviceScaleFactor: Number(process.env.SCALE || 1.5) });
  if (web) {
    // swap print-resolution photos for the web set, file by file
    await page.route(/\/assets\/photos\/[^/]+$/, (route) => {
      const url = new URL(route.request().url());
      const swap = decodeURIComponent(url.pathname).replace("/assets/photos/", "/assets/photos-web/");
      if (!existsSync(swap)) return route.continue();
      return route.fulfill({ body: readFileSync(swap), contentType: "image/jpeg" });
    });
  }
  await page.goto(pathToFileURL(join(ROOT, file)).href, { waitUntil: "load" });
  await page.evaluate((t) => document.documentElement.classList.toggle("trim", t), trim);
  await page.evaluate(() => document.fonts.ready);
  await page.waitForFunction(() => [...document.images].every((i) => i.complete && i.naturalWidth > 0));
  return page;
}

async function build(browser, name, doc) {
  const sizes = doc.bleed
    ? [["print", doc.w + 2 * doc.bleed, doc.h + 2 * doc.bleed, false], ["digital", doc.w, doc.h, true]]
    : [["digital", doc.w, doc.h, true]];

  for (const [kind, w, h, trim] of sizes) {
    const page = await load(browser, doc.src, trim, kind === "digital");
    await page.emulateMedia({ media: "print" });
    const file = join(OUT, `${name}-${kind}.pdf`);
    await page.pdf({ path: file, width: mm(w), height: mm(h), printBackground: true, margin: { top: 0, right: 0, bottom: 0, left: 0 } });
    console.log(`  ${kind.padEnd(8)} ${w}×${h} mm  →  ${file}`);
    await page.close();
  }

  const page = await load(browser, doc.src, true, true);
  await page.emulateMedia({ media: "print" });
  const sheets = await page.$$(".sheet");
  for (const [i, sheet] of sheets.entries()) {
    const file = join(PREVIEWS, `${name}-${String(i + 1).padStart(2, "0")}.png`);
    await sheet.screenshot({ path: file });
    // light JPEG thumbnail, used where a page is shown small (brand sheet)
    await sheet.screenshot({ path: file.replace(/\.png$/, ".jpg"), type: "jpeg", quality: 78 });
  }
  console.log(`  previews ${sheets.length} page(s)  →  ${PREVIEWS}`);
  await page.close();
}

mkdirSync(PREVIEWS, { recursive: true });
const only = process.argv[2];
const browser = await chromium.launch();
try {
  for (const [name, doc] of Object.entries(DOCS)) {
    if (only && only !== name) continue;
    console.log(name);
    await build(browser, name, doc);
  }
} finally {
  await browser.close();
}
