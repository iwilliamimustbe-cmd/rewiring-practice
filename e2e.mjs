// Chrome check: with data-donate-url set, the Water the Branch · Donate button
// appears on the home page and on About the Empty.
import assert from "node:assert/strict";
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";
import { createServer as netServer } from "node:net";
import { tmpdir } from "node:os";
import { extname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright-core";

const root = fileURLToPath(new URL(".", import.meta.url));
const CHROME = process.env.CHROME_PATH || "/usr/bin/google-chrome";
const DONATE = process.env.E2E_DONATE_URL || "https://example.com/donate";

const tmp = mkdtempSync(join(tmpdir(), "rewiring-practice-e2e-"));
cpSync(root, tmp, {
  recursive: true,
  filter: (src) => !src.includes("node_modules") && !src.includes(".git"),
});
for (const name of ["index.html", "about.html"]) {
  const file = join(tmp, name);
  const html = readFileSync(file, "utf8").replace(
    'data-donate-url=""',
    `data-donate-url="${DONATE}"`,
  );
  if (!html.includes(`data-donate-url="${DONATE}"`)) {
    throw new Error(`${name} did not contain an empty data-donate-url to fill`);
  }
  writeFileSync(file, html);
}

const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".woff": "font/woff", ".woff2": "font/woff2" };
const port = await new Promise((ok, fail) => {
  const s = netServer();
  s.once("error", fail);
  s.listen(0, "127.0.0.1", () => {
    const { port } = s.address();
    s.close(() => ok(port));
  });
});
const server = createServer((req, res) => {
  const url = new URL(req.url || "/", `http://127.0.0.1:${port}`);
  let file = join(tmp, url.pathname === "/" ? "index.html" : url.pathname);
  if (!file.startsWith(tmp)) {
    res.statusCode = 403;
    res.end();
    return;
  }
  try {
    const body = readFileSync(file);
    res.setHeader("content-type", types[extname(file)] || "application/octet-stream");
    res.end(body);
  } catch {
    res.statusCode = 404;
    res.end("not found");
  }
}).listen(port, "127.0.0.1");

const base = `http://127.0.0.1:${port}`;
const browser = await chromium.launch({ executablePath: CHROME, headless: true, args: ["--no-sandbox"] });
try {
  const page = await browser.newPage();
  await page.goto(base, { waitUntil: "networkidle" });
  await page.getByRole("link", { name: "Water the Branch · Donate" }).first().waitFor({ timeout: 15_000 });
  await page.getByText("Support The Empty Branch with a donation of any amount.").first().waitFor();
  assert.equal(await page.getByRole("link", { name: "Water the Branch · Donate" }).first().getAttribute("href"), DONATE);
  await page.getByRole("link", { name: "About the Empty" }).first().click();
  await page.getByRole("heading", { name: "About the Empty" }).waitFor();
  await page.getByRole("link", { name: "Water the Branch · Donate" }).first().waitFor();
  await page.getByText("Support The Empty Branch with a donation of any amount.").first().waitFor();
  console.log("ok   - donate button is on the home page and on About the Empty");
} finally {
  await browser.close();
  server.close();
  rmSync(tmp, { recursive: true, force: true });
}
