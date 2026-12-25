#!/usr/bin/env node
/** Gate oracle for GATES-events-scroll.md. Run `npm run build` first; browser modes need PLAYWRIGHT_CORE. */
import assert from "node:assert/strict";
import http from "node:http";
import { createRequire } from "node:module";
import { readFile, stat } from "node:fs/promises";
import { spawnSync } from "node:child_process";
import { extname, join } from "node:path";

const mode = process.argv[2];
const text = (h) => h.replace(/<script[\s\S]*?<\/script>/g, " ").replace(/<[^>]+>/g, " ").replace(/&#x27;/g, "'").replace(/ |\s+/g, " ");
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".webp": "image/webp", ".jpg": "image/jpeg", ".png": "image/png", ".svg": "image/svg+xml", ".woff2": "font/woff2" };

async function browser(run) {
  assert.ok(process.env.PLAYWRIGHT_CORE, "set PLAYWRIGHT_CORE to a playwright-core folder");
  const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT_CORE);
  const server = http.createServer(async (q, r) => {
    const p = decodeURIComponent(new URL(q.url, "http://x").pathname);
    for (const c of [p, p + ".html", join(p, "index.html")]) {
      const f = join("dist", c);
      if ((await stat(f).catch(() => null))?.isFile()) {
        r.writeHead(200, { "content-type": TYPES[extname(f)] ?? "application/octet-stream" });
        return r.end(await readFile(f));
      }
    }
    r.writeHead(404).end();
  }).listen(0);
  const base = `http://127.0.0.1:${server.address().port}`;
  const b = await chromium.launch();
  const open = async (path, width, height, reducedMotion = "no-preference") => {
    const c = await b.newContext({ viewport: { width, height }, isMobile: width < 800, hasTouch: width < 800, reducedMotion });
    await c.addInitScript(() => localStorage.setItem("gc_guide_offer", JSON.stringify({ state: "dismissed", at: Date.now() })));
    const page = await c.newPage();
    const errors = [];
    page.on("pageerror", (e) => errors.push(String(e)));
    page.on("console", (m) => m.type() === "error" && !/Failed to load resource|ERR_/.test(m.text()) && errors.push(m.text()));
    await page.goto(base + path);
    await page.waitForTimeout(1200);
    return { page, errors, close: () => c.close() };
  };
  try { await run(open); } finally { await b.close(); server.close(); }
}

if (mode === "page") {
  const h = await readFile("dist/ai-for-events.html", "utf8");
  assert.equal((h.match(/<h1[\s>]/g) ?? []).length, 1);
  for (const s of ["poster-j-cole", "poster-limp-bizkit", 'href="https://fumbaproductions.co.za/"', "Play the recap", 'href="/call"']) assert.ok(h.includes(s), `missing ${s}`);
  assert.match(await readFile("src/lib/events.ts", "utf8"), /YrtTch5NmJw/);
  assert.doesNotMatch(h, /<meta name="robots" content="noindex/);
  assert.match(await readFile("dist/sitemap.xml", "utf8"), /growthcred\.co\.za\/ai-for-events</);
  for (const [, src] of h.matchAll(/src="(\/images\/events\/[^"]+)"/g)) assert.ok((await stat("dist" + src)).isFile());
  console.log("events page verification passed");
} else if (mode === "home") {
  const h = await readFile("dist/index.html", "utf8");
  const stories = h.match(/<section id="work"[\s\S]*?<\/section>/)[0];
  assert.match(stories, /href="\/ai-for-events"/);
  assert.match(text(stories), /Fumba Productions/);
  assert.doesNotMatch(text(stories), /TaiAscend|2 hrs|done in two hours/);
  assert.match(text(await readFile("dist/stories.html", "utf8")), /TaiAscend: a document process that took three days now takes two hours/);
  console.log("events homepage verification passed");
} else if (mode === "claims") {
  const h = await readFile("dist/ai-for-events.html", "utf8");
  const t = text(h.match(/<main[\s\S]*?<footer/)[0]);
  const banned = /sold[ -]out|\d+\s*(guests|tickets|seats|attendees|people came|packages)|\d+\s?%|endorsed by|best[- ]selling/i;
  assert.ok(banned.test("we hosted 40 guests"), "claims rule cannot fail");
  assert.doesNotMatch(t, banned);
  assert.match(t, /are not GrowthCred clients and have not endorsed this page/);
  console.log("events claims verification passed");
} else if (mode === "scroll") {
  await browser(async (open) => {
    for (const [w, h] of [[1440, 900], [390, 844]]) for (const path of ["/", "/ai-for-events", "/private-ai", "/corporate-ai-training", "/stories", "/ai-for-law-firms", "/faq", "/contact", "/shop"]) {
      const { page, errors, close } = await open(path, w, h);
      const bad = await page.evaluate(async () => {
        const out = [];
        if (document.documentElement.dataset.journey !== "1") out.push("journey is off");
        if (document.documentElement.scrollWidth > innerWidth + 1) out.push("sideways overflow");
        /* Each heading and tile must be fully there by the time its top is 45% up the screen. */
        for (const el of document.querySelectorAll("main section h2, main .gc-bento-rise")) {
          if (!el.offsetParent || el.closest(".ev-film")) continue;
          scrollTo({ top: el.getBoundingClientRect().top + scrollY - innerHeight * 0.45, behavior: "instant" });
          await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
          const top = el.getBoundingClientRect().top;
          if (top < innerHeight * 0.5 && Number(getComputedStyle(el).opacity) < 0.97) out.push("faded: " + el.textContent.slice(0, 40));
        }
        return out;
      });
      assert.deepEqual(bad, [], `${path} at ${w}`);
      assert.deepEqual(errors, [], `${path} at ${w}: console`);
      await close();
    }
    const plain = await open("/checkout", 1440, 900);
    assert.equal(await plain.page.evaluate(() => document.documentElement.dataset.journey), undefined, "/checkout must stay plain");
    await plain.close();
    /* The wheel really glides, and the rail really jumps. */
    const { page, close } = await open("/private-ai", 1440, 900);
    await page.mouse.move(700, 500);
    await page.mouse.wheel(0, 900);
    await page.waitForTimeout(60);
    const early = await page.evaluate(() => scrollY);
    await page.waitForTimeout(1500);
    const late = await page.evaluate(() => scrollY);
    assert.ok(early < late - 100 && late > 700, `no glide: ${early} then ${late}`);
    const id = await page.evaluate(() => { const a = document.querySelectorAll(".gc-rail a")[3]; a.click(); return a.hash.slice(1); });
    await page.waitForTimeout(1600);
    const top = await page.evaluate((i) => document.getElementById(i).getBoundingClientRect().top, id);
    assert.ok(top >= 60 && top <= 100, `rail landed ${top}px from the top`);
    await close();
  });
  console.log("scroll journey verification passed");
} else if (mode === "film") {
  await browser(async (open) => {
    const at = (page, f) => page.evaluate(async (f) => {
      const s = document.querySelector("#night");
      scrollTo({ top: s.getBoundingClientRect().top + scrollY + (s.offsetHeight - innerHeight) * f, behavior: "instant" });
      await new Promise((r) => setTimeout(r, 200));
      const last = [...document.querySelectorAll(".ev-frame")].at(-1).getBoundingClientRect();
      return { x: document.querySelector(".ev-track").getBoundingClientRect().left, top: document.querySelector(".ev-stage").getBoundingClientRect().top, lastRight: last.right, lastLeft: last.left };
    }, f);
    const d = await open("/ai-for-events", 1440, 900);
    const a = await at(d.page, 0.05), z = await at(d.page, 1);
    assert.ok(a.x - z.x > 2000, "the film does not move");
    assert.ok(Math.abs(a.top) < 2 && Math.abs(z.top) < 2, "the stage is not pinned");
    assert.ok(z.lastLeft >= 0 && z.lastRight <= 1441, `last photo is cut off: ${z.lastLeft}..${z.lastRight}`);
    await d.close();
    for (const [w, h, rm] of [[1440, 900, "reduce"], [390, 844, "no-preference"]]) {
      const m = await open("/ai-for-events", w, h, rm);
      const r = await m.page.evaluate(async () => {
        const s = document.querySelector(".ev-stage");
        s.scrollLeft = 1e6;
        await new Promise((r) => setTimeout(r, 400));
        return { auto: getComputedStyle(s).overflowX, right: [...document.querySelectorAll(".ev-frame")].at(-1).getBoundingClientRect().right, w: innerWidth, tab: s.tabIndex, lenis: document.documentElement.classList.contains("lenis") };
      });
      assert.equal(r.auto, "auto"); assert.equal(r.tab, 0); assert.equal(r.lenis, false);
      assert.ok(r.right <= r.w + 1, "last photo cannot be reached");
      await m.close();
    }
  });
  console.log("film verification passed");
} else if (mode === "regressions") {
  const was = [["ai-consulting"], ["bundle-budget"], ["event-schema"], ["hosts-reposition"], ["landing", "built"], ["landing", "routes"], ["seo-onpage"], ["seo"], ["shop"], ["stories"], ["strategy-home"], ["voice", "check"], ["workshop-moved"], ...["no-blur", "type-floor", "static-blur-only", "reveal-fails-open", "no-ignored-pt0", "no-invented-proof", "workshop-route", "perf-guards"].map((g) => ["mobile", g])];
  const failed = [];
  for (const [n, ...args] of was) {
    const r = spawnSync("node", [`scripts/verify-${n}.mjs`, ...args], { encoding: "utf8" });
    if (r.status !== 0) failed.push(`${n} ${args}: ${(r.stdout + r.stderr).slice(0, 500)}`);
  }
  assert.deepEqual(failed, []);
  console.log("regression verification passed");
} else throw new Error("Usage: page|home|claims|scroll|film|regressions");
