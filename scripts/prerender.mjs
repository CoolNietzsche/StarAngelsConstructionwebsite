// Build-time prerendering.
//
// The site is a client-rendered SPA (React + wouter): every route serves the
// same empty `<div id="root">` shell until the JS bundle runs. Google can
// execute JS, but most AI crawlers (GPTBot, ClaudeBot, PerplexityBot, ...) and
// social-link-preview bots fetch raw HTML only — they see nothing.
//
// This script boots a static server over the freshly built `dist/public`,
// visits every real route in a headless browser, waits for it to fully
// render (including scrolling through once so scroll-triggered reveal
// animations settle at their visible end state), and writes the resulting
// HTML to disk per route. The original JS bundle reference stays in the
// output, so a real browser still boots the SPA for interactivity — this
// only changes what a non-JS fetch sees.
//
// Keep ROUTES in sync with client/src/App.tsx.

import { chromium } from "playwright";
import { createServer } from "node:http";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST_DIR = path.resolve(__dirname, "..", "dist", "public");
const PORT = 4173;
const LOCAL_ORIGIN = `http://localhost:${PORT}`;
// Canonical/OG URLs should always point at production, even when these same
// static files are served from staging — matching how the homepage's static
// canonical tag already behaves.
const PRODUCTION_ORIGIN = "https://starangelsconstruction.com";

const ROUTES = ["/", "/about", "/founder", "/services", "/approach", "/work", "/gallery", "/procurement", "/team", "/faq", "/contact"];

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript",
  ".css": "text/css",
  ".json": "application/json",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".ico": "image/x-icon",
  ".xml": "application/xml",
  ".txt": "text/plain",
};

// Minimal static server that mirrors the production .htaccess SPA fallback:
// serve the requested file if it exists, otherwise fall back to index.html.
function startServer() {
  const server = createServer(async (req, res) => {
    try {
      const url = new URL(req.url, `http://localhost:${PORT}`);
      let filePath = path.join(DIST_DIR, decodeURIComponent(url.pathname));
      let ext = path.extname(filePath);
      if (!ext) filePath = path.join(filePath, "index.html");
      ext = path.extname(filePath);

      let body;
      try {
        body = await readFile(filePath);
      } catch {
        body = await readFile(path.join(DIST_DIR, "index.html"));
        ext = ".html";
      }
      res.writeHead(200, { "Content-Type": MIME_TYPES[ext] || "application/octet-stream" });
      res.end(body);
    } catch (err) {
      res.writeHead(500);
      res.end(String(err));
    }
  });
  return new Promise((resolve) => server.listen(PORT, () => resolve(server)));
}

async function settleReveals(page) {
  const height = await page.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y < height; y += 500) {
    await page.evaluate((y) => window.scrollTo(0, y), y);
    await page.waitForTimeout(120);
  }
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(150);
}

async function prerender() {
  const server = await startServer();
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

  for (const route of ROUTES) {
    const url = `http://localhost:${PORT}${route}`;
    await page.goto(url, { waitUntil: "load", timeout: 30000 });
    // Home and every inner page are behind React.lazy — "load" fires before
    // the dynamically-imported chunk resolves and mounts, so wait for a
    // selector that only exists once the real page has actually rendered.
    await page.waitForSelector(route === "/" ? "#hero-heading" : ".inner-hero", { timeout: 15000 });
    await settleReveals(page);
    const html = (await page.content()).replaceAll(LOCAL_ORIGIN, PRODUCTION_ORIGIN);

    const outPath = route === "/" ? path.join(DIST_DIR, "index.html") : path.join(DIST_DIR, route.slice(1), "index.html");
    await mkdir(path.dirname(outPath), { recursive: true });
    await writeFile(outPath, html);
    console.log(`prerendered ${route} -> ${path.relative(DIST_DIR, outPath)}`);
  }

  await browser.close();
  server.close();
}

prerender().catch((err) => {
  console.error(err);
  process.exit(1);
});
