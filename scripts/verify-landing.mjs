#!/usr/bin/env node
/**
 * The landing page at / (rebuilt 25 Dec 2026, brief in BRAND.md).
 *
 *   built    dist/index.html and dist/call.html: sections, copy, header, and
 *            nothing on them we have not agreed (names, prices, timelines).
 *   routes   every page the old header menu listed still ships, and is linked
 *            from the footer.
 *   browser  a real browser: the hero fits the first screen, the page is whole
 *            with reduced motion and with JavaScript off, and the application
 *            events fire once each. Needs PLAYWRIGHT_CORE=<playwright-core folder>.
 *            It starts its own servers, blocks every outside request, and
 *            answers the form's requests itself, so no lead is ever written.
 *
 * Run `npm run build` first.
 */
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { mkdir, readFile } from "node:fs/promises";
import { createRequire } from "node:module";

const mode = process.argv[2];
const text = (html) =>
  html
    .replace(/<(script|style|noscript)\b[\s\S]*?<\/\1>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&").replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"')
    .replace(/\s+/g, " ")
    .replace(/ ([.,?])/g, "$1");
const mainOf = (html) => {
  const i = html.indexOf('<main id="main-content">');
  return i < 0 ? "" : html.slice(i, html.indexOf("</main>", i));
};
const section = (html, id) => (html.match(new RegExp(`<section[^>]*\\bid="${id}"[\\s\\S]*?</section>`)) || [""])[0];

const CTA = "Apply for an AI Work Audit";
const WITHOUTS = ["Built on your own private system", "Set up around your real workflow", "Your data stays in the building"];
const SECTIONS = ["hero", "offer", "pipelines", "how-we-work", "work", "founder", "guarantee", "faq", "close"];
const GUARANTEE = "If the Command Core doesn't give you back at least 20% of your week, the engagement is on us.";
/** Never public (BRAND.md section 5). */
const NAMES = /sandile|k[\s-]?force/i;
/** Nothing here prices the work, promises a date, or threatens a job. */
const PRICE = /\bR\s?\d[\d ,.]*(k|m|\b)/;
const TIMELINE = /\b\d+\s?(days?|hours?|hrs|weeks?|months?)\b/i;
const REPLACE = /replac\w* (your |the )?(staff|people|team|employees)|fewer (staff|people)|cut (staff|headcount|jobs)/i;

/* ---------------- built ---------------- */

function homeProblems(html) {
  const out = [];
  const main = mainOf(html);
  const body = text(main);
  const hero = text(section(main, "hero"));
  let at = -1;
  for (const id of SECTIONS) {
    const i = main.search(new RegExp(`<section[^>]*\\bid="${id}"`));
    if (i < 0) out.push(`missing section #${id}`);
    else if (i < at) out.push(`#${id} is out of order`);
    at = Math.max(at, i);
  }
  if (!hero.includes("For South African owners and specialist firms")) out.push("the hero does not name the buyer");
  if (!/\bBut\b[\s\S]*\bTherefore\b/.test(hero)) out.push("the hero subtext is not joined with but / therefore");
  for (const w of WITHOUTS) if (!hero.includes(w)) out.push(`hero is missing: ${w}`);
  const heroLinks = [...section(main, "hero").matchAll(/<a\b[^>]*href="([^"]+)"/g)].map((m) => m[1]);
  if (heroLinks.join() !== "/call") out.push(`hero links to ${heroLinks.join(", ") || "nothing"}, not one link to /call`);
  if (!hero.includes(CTA)) out.push("the hero button does not say the agreed words");

  const header = (html.match(/<header[\s\S]*?<\/header>/) || [""])[0];
  const hrefs = [...header.matchAll(/href="([^"]+)"/g)].map((m) => m[1]);
  if (hrefs.join() !== "/,#offer,#how-we-work,#work,/call") out.push(`header links are ${hrefs.join(", ")}`);
  if (/<button/.test(header)) out.push("the header has a button that needs JavaScript");
  for (const h of hrefs.filter((h) => h.startsWith("#"))) if (!section(main, h.slice(1))) out.push(`header anchor ${h} goes nowhere`);
  if (!text(header).includes(CTA)) out.push("the header button does not say the agreed words");

  const chart = (section(main, "offer").match(/<figure[\s\S]*?<\/figure>/) || [""])[0];
  const stages = ["Intake", "Execution", "Human sign-off"].map((s) => text(chart).indexOf(s));
  if (stages.some((i) => i < 0) || stages.join() !== [...stages].sort((a, b) => a - b).join())
    out.push("the pipeline chart does not run intake, execution, human sign-off");
  const pipelines = section(main, "pipelines");
  for (const path of ["/company-brain", "/quote-engine", "/new-hire-trainer"])
    if (!pipelines.includes(`href="${path}"`)) out.push(`the offer does not link ${path}`);
  for (const [label, n] of [["AI prepares", 3], ["You approve", 3]])
    if (text(pipelines).split(label).length - 1 !== n) out.push(`"${label}" is not on all three pipelines`);

  const questions = (section(main, "faq").match(/<details/g) || []).length;
  if (questions < 3 || questions > 5) out.push(`${questions} FAQs (3 to 5)`);
  if (!body.includes("Does this replace my staff?")) out.push("FAQ missing: Does this replace my staff?");
  if (!body.includes(GUARANTEE)) out.push("the guarantee is not word for word");
  if (/you don't pay|20% of your week back/i.test(body)) out.push("the guarantee is paraphrased");

  if (NAMES.test(html)) out.push(`names someone we never name: ${html.match(NAMES)[0]}`);
  if (PRICE.test(body)) out.push(`carries a price: ${body.match(PRICE)[0]}`);
  if (TIMELINE.test(body)) out.push(`carries a timeline: ${body.match(TIMELINE)[0]}`);
  const claims = body.replaceAll("Does this replace my staff?", "");
  if (REPLACE.test(claims)) out.push(`implies replacing staff: ${claims.match(REPLACE)[0]}`);
  return out;
}

function callProblems(html) {
  const out = [];
  const main = mainOf(html);
  const form = main.indexOf('id="apply-name"');
  if (form < 0) out.push("/call has no form");
  if (form > main.indexOf("What happens next")) out.push("/call puts the explanation before the form");
  if (!/<noscript>[\s\S]*?wa\.me[\s\S]*?mailto:info@growthcred\.co\.za[\s\S]*?<\/noscript>/.test(main)) out.push("/call has no way to apply without JavaScript");
  if (NAMES.test(html)) out.push("/call names someone we never name");
  return out;
}

async function built() {
  const home = await readFile("dist/index.html", "utf8");
  assert.ok(homeProblems("<main id=\"main-content\"></main>").length > 15, "home rules cannot fail");
  for (const [bad, rule] of [
    ["Sandile", "never name"], ["K Force", "never name"], ["from R45,000", "price"], ["live in 14 days", "timeline"], ["AI that replaces your staff", "replacing"], ["Or you don't pay", "paraphrased"],
  ])
    assert.ok(homeProblems(home.replace("</main>", `<p>${bad}</p></main>`)).some((p) => p.includes(rule)), `control: "${bad}" was not caught`);
  const problems = [...homeProblems(home), ...callProblems(await readFile("dist/call.html", "utf8"))];
  assert.deepEqual(problems, []);
  console.log("landing built verification passed");
}

/* ---------------- routes ---------------- */

/** Every page the header menu listed until 25 Dec 2026. */
const OLD_MENU = [
  "/about", "/ai-automation-south-africa", "/ai-consulting-south-africa", "/ai-for-beauty-and-cosmetics", "/ai-for-events",
  "/ai-for-financial-services", "/ai-for-law-firms", "/ai-for-waste-management", "/ai-implementation-guide", "/ai-training-south-africa",
  "/brain", "/company-brain", "/contact", "/corporate-ai-training", "/data-and-security", "/guides/free-marketing-tools-before-you-buy",
  "/new-hire-trainer", "/private-ai", "/quote-engine", "/quoting-uniforms-for-a-security-company", "/resources", "/senior-dispatcher-on-leave",
  "/shop", "/stories", "/toolkit", "/tools/admin-time-calculator", "/webinar", "/workshop",
];
/** The ones the brief sends to /resources as well. */
const ON_RESOURCES = ["/ai-implementation-guide", "/toolkit", "/workshop", "/webinar", "/tools/admin-time-calculator", "/ai-for-law-firms", "/ai-for-financial-services", "/ai-for-waste-management", "/ai-for-beauty-and-cosmetics", "/ai-for-events"];

async function routes() {
  const manifest = JSON.parse(await readFile("dist/search-manifest.json", "utf8"));
  const home = await readFile("dist/index.html", "utf8");
  const footer = home.slice(home.lastIndexOf("<footer"));
  const resources = mainOf(await readFile("dist/resources.html", "utf8"));
  assert.ok(!footer.includes('href="/no-such-page"'), "control: footer check cannot fail");
  const problems = [];
  for (const path of OLD_MENU) {
    if (!manifest.routes.some((r) => r.path === path && r.prerendered)) problems.push(`${path} is not published`);
    if (!footer.includes(`href="${path}"`)) problems.push(`${path} is not in the footer`);
  }
  for (const path of ON_RESOURCES) if (!resources.includes(`href="${path}"`)) problems.push(`${path} is not on /resources`);
  assert.deepEqual(problems, []);
  console.log(`landing routes verification passed: ${OLD_MENU.length} pages`);
}

/* ---------------- browser ---------------- */

async function serve(args, port, env = {}) {
  const child = spawn(process.execPath, ["node_modules/vite/bin/vite.js", ...args, "--port", String(port), "--strictPort", "--host", "127.0.0.1"], { stdio: "ignore", env: { ...process.env, ...env } });
  const base = `http://127.0.0.1:${port}`;
  for (let i = 0; i < 100; i++) {
    try {
      if ((await fetch(base)).ok) return { base, stop: () => child.kill() };
    } catch {
      await new Promise((r) => setTimeout(r, 100));
    }
  }
  child.kill();
  throw new Error(`no server on ${port}`);
}

const events = (page, name) => page.evaluate((n) => (window.dataLayer ?? []).filter((e) => e.event === `gc_${n}`), name);

async function browser() {
  assert.ok(process.env.PLAYWRIGHT_CORE, "set PLAYWRIGHT_CORE to a playwright-core folder");
  const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT_CORE);
  const shots = process.env.SHOTS;
  if (shots) await mkdir(shots, { recursive: true });
  const FAKE = "https://forms.invalid";
  const built = await serve(["preview"], 4391);
  const dev = await serve([], 4392, { VITE_SUPABASE_URL: FAKE, VITE_SUPABASE_ANON_KEY: "test" });
  const b = await chromium.launch();
  const open = async (url, { w = 1440, h = 900, ...options } = {}) => {
    const context = await b.newContext({ viewport: { width: w, height: h }, ...options });
    await context.route((u) => u.hostname !== "127.0.0.1", (r) => r.abort());
    const page = await context.newPage();
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.goto(url, { waitUntil: "load" });
    return { context, page, errors };
  };
  try {
    /* The first screen: callout, headline, subtext, three withouts, button. */
    for (const [w, h] of [[1440, 900], [1280, 720], [768, 1024], [390, 844], [390, 664], [360, 640], [320, 568]]) {
      const { context, page, errors } = await open(built.base, { w, h });
      await page.waitForTimeout(1200);
      const r = await page.evaluate(() => {
        const cta = document.querySelector('#hero a[href="/call"]').getBoundingClientRect();
        const head = document.querySelector("header a[href='/call']").getBoundingClientRect();
        return { bottom: cta.bottom, tall: cta.height, vh: innerHeight, over: document.documentElement.scrollWidth - innerWidth, head: head.right <= innerWidth && head.height >= 44 };
      });
      assert.ok(r.over <= 0, `${w}px: scrolls sideways by ${r.over}px`);
      assert.ok(r.head, `${w}px: the header button does not fit`);
      assert.ok(r.tall >= 44, `${w}px: the button is ${r.tall}px tall`);
      /* The smallest old phone may scroll a little; everyone else may not. */
      if (h > 600) assert.ok(r.bottom <= r.vh, `${w}x${h}: the hero button ends at ${Math.round(r.bottom)}px, below the fold`);
      assert.deepEqual(errors, [], `${w}px page errors`);
      if (shots) await page.screenshot({ path: `${shots}/fold-${w}x${h}.png` });
      await context.close();
    }

    /* Reduced motion, and no JavaScript: every section is there and opaque. */
    for (const [name, options] of [["reduced", { reducedMotion: "reduce" }], ["nojs", { javaScriptEnabled: false }], ["nojs-phone", { javaScriptEnabled: false, reducedMotion: "reduce", w: 390, h: 844 }]]) {
      const { context, page } = await open(built.base, options);
      await page.waitForTimeout(600);
      for (const id of SECTIONS) {
        const loc = page.locator(`section#${id}`);
        await loc.scrollIntoViewIfNeeded();
        const words = (await loc.innerText()).trim();
        assert.ok(words.length > 40, `${name}: #${id} is empty`);
      }
      if (name !== "nojs") {
        /* With reduced motion nothing may be faded, at any scroll position. */
        await page.evaluate(() => scrollTo(0, 0)).catch(() => {});
        if (name === "reduced") {
          const faded = await page.evaluate(() =>
            [...document.querySelectorAll("main h1, main h2, main h3, main p, main li, main a, main figure")].filter((el) => {
              if (el.closest("details:not([open])") || el.closest(".gc-rail")) return false;
              for (let n = el; n && n !== document.body; n = n.parentElement) if (Number(getComputedStyle(n).opacity) < 0.99) return true;
              return false;
            }).map((el) => el.textContent.slice(0, 40)));
          assert.deepEqual(faded, [], "reduced motion leaves text faded");
          const moving = await page.evaluate(() => document.getAnimations().filter((a) => a.playState === "running" && a.effect?.target?.closest("main")).length);
          assert.equal(moving, 0, "something still moves under reduced motion");
        }
      }
      assert.equal(await page.locator('#hero a[href="/call"]').isVisible(), true, `${name}: no apply button`);
      if (shots) await page.screenshot({ path: `${shots}/${name}.png`, fullPage: true });
      if (name === "nojs") {
        await page.click('#hero a[href="/call"]');
        assert.ok(page.url().endsWith("/call"), "without JavaScript the button does not reach /call");
        await page.waitForLoadState("load");
        assert.match(await page.locator("form").innerText(), /The form needs JavaScript/, "no fallback on /call");
      }
      await context.close();
    }

    /* A header anchor from another page lands on its section, not at the top. */
    {
      const { context, page } = await open(`${built.base}/about`);
      await page.click('header a[href="/#work"]');
      await page.waitForURL("**/#work");
      await page.waitForTimeout(1500);
      const top = await page.evaluate(() => document.getElementById("work").getBoundingClientRect().top);
      assert.ok(top > -20 && top < 300, `/#work landed ${Math.round(top)}px from the top`);
      await context.close();
    }

    /* The events, one each, carrying where the visitor came from. */
    {
      const { context, page } = await open(built.base);
      await page.waitForTimeout(500);
      assert.equal((await events(page, "home_view")).length, 1);
      await page.click('#hero a[href="/call"]');
      await page.waitForSelector("#apply-name");
      const click = await events(page, "apply_click");
      const view = await events(page, "call_view");
      assert.equal(click.length, 1); assert.equal(view.length, 1);
      for (const e of [click[0], view[0]]) assert.deepEqual([e.variant, e.placement], ["audit-pipeline-v1", "hero"]);
      /* An empty form is not an application. */
      await page.click('form button[type="submit"]');
      assert.equal((await events(page, "call_apply")).length, 0, "an empty form counted as an application");
      /* This build has no form keys: it must say so, never "Got it". */
      await fill(page);
      await page.waitForSelector('[role="alert"]');
      const sent = (await events(page, "call_apply")).length + (await events(page, "call_apply_failed")).length;
      assert.equal(sent, 1);
      assert.equal((await events(page, "call_apply_failed")).length, 1, "a build without keys claimed to send the form");
      await context.close();
    }
    {
      const { context, page } = await open(`${built.base}/call`);
      await page.waitForFunction(() => (window.dataLayer ?? []).some((e) => e.event === "gc_call_view"));
      const [view] = await events(page, "call_view");
      assert.deepEqual([view.variant, view.placement], ["none", "direct"]);
      await context.close();
    }
    /* The sent path, with the form's requests answered here. */
    {
      const { context, page } = await open(dev.base);
      await context.route((u) => u.hostname === "forms.invalid", (r) =>
        r.fulfill({ status: r.request().method() === "OPTIONS" ? 204 : 201, headers: { "access-control-allow-origin": "*", "access-control-allow-headers": "*" }, contentType: "application/json", body: "{}" }));
      await page.waitForSelector('#close a[href="/call"]');
      await page.click('#close a[href="/call"]');
      await page.waitForSelector("#apply-name");
      await fill(page);
      await page.getByText("Got it").waitFor();
      const applied = await events(page, "call_apply");
      assert.equal(applied.length, 1);
      assert.deepEqual([applied[0].variant, applied[0].placement, applied[0].configured], ["audit-pipeline-v1", "close", true]);
      assert.doesNotMatch(JSON.stringify(applied[0]), /Test Owner|821234567|test@example/, "the event carries what the visitor typed");
      await context.close();
    }
  } finally {
    await b.close();
    built.stop();
    dev.stop();
  }
  console.log("landing browser verification passed");
}

async function fill(page) {
  await page.fill("#apply-name", "Test Owner");
  await page.fill("#apply-phone", "082 123 4567");
  await page.fill("#apply-email", "test@example.co.za");
  await page.click('form button[type="submit"]');
}

if (mode === "built") await built();
else if (mode === "routes") await routes();
else if (mode === "browser") await browser();
else {
  console.error("usage: verify-landing.mjs built|routes|browser");
  process.exit(2);
}
