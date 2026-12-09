// Gates for /toolkit in the /private-ai look (GATES-toolkit-look.md).
//
//   node scripts/verify-toolkit-look.mjs look   — source uses the /private-ai pieces and motion
//   node scripts/verify-toolkit-look.mjs keep   — every copy key, data-hm and data-track from the
//                                                 9 Dec 2026 baseline (commit acb63b6) is still there
//   node scripts/verify-toolkit-look.mjs built  — prerendered dist/toolkit.html is the new look, locked
//   node scripts/verify-toolkit-look.mjs safe   — no blur, no content gated on motion
//
// Each mode prints a success line only after every assertion passed.

import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync, existsSync } from "node:fs";

const SRC = "src/pages/Toolkit.tsx";
const BASE = "acb63b6";
const mode = process.argv[2];
const src = readFileSync(SRC, "utf8");

const count = (text, re) => (text.match(re) || []).length;

if (mode === "look") {
  // The same building blocks /private-ai is made of.
  for (const piece of [
    /import \{[^}]*\bHeader\b[^}]*\} from "\.\.\/components\/Layout"/,
    /import \{[^}]*\bFooter\b[^}]*\} from "\.\.\/components\/Layout"/,
    /import \{[^}]*\bBento\b[^}]*\bTile\b[^}]*\} from "\.\.\/components\/bento"/,
    /import \{ PrivateAiScene \} from "\.\.\/components\/PrivateAiScenes"/,
    /import \{ Reveal \} from "\.\.\/components\/Reveal"/,
    /\bDarkBackdrop\b/,
    /\bPillLink\b/,
  ]) {
    assert.ok(piece.test(src), `missing /private-ai piece: ${piece}`);
  }
  // The motion /private-ai has.
  for (const cls of ["gc-scroll-progress", "gc-hero-settle", "gc-hero-frame", "cc-card", "cc-gold-text"]) {
    assert.ok(src.includes(cls), `missing motion class ${cls}`);
  }
  const scenes = new Set([...src.matchAll(/<PrivateAiScene[^>]*name="([a-z]+)"/g)].map((m) => m[1]));
  const sceneProps = count(src, /<PrivateAiScene\b/g);
  assert.ok(sceneProps >= 8, `only ${sceneProps} PrivateAiScene uses; want 8 or more`);
  assert.ok(scenes.size >= 6, `only ${scenes.size} distinct literal scene names; want 6 or more`);
  assert.ok(count(src, /<Reveal\b/g) >= 3, "fewer than 3 Reveal groups");
  assert.ok(count(src, /<DarkBackdrop\b/g) >= 2, "fewer than 2 dark DarkBackdrop sections");
  assert.ok(count(src, /<Punch\b/g) >= 2, "fewer than 2 Punch lines");
  assert.ok(/PHOTOS\.joburg/.test(src), "the photo close (PHOTOS.joburg) is missing");
  // The old look is gone.
  for (const old of ["function TopBar", "<HeroGraph", "function ScrollProgress"]) {
    assert.ok(!src.includes(old), `old look still present: ${old}`);
  }
  console.log(`toolkit look verification passed: ${sceneProps} scenes (${scenes.size} distinct), ${count(src, /<Reveal\b/g)} reveals`);
} else if (mode === "keep") {
  const base = execFileSync("git", ["show", `${BASE}:${SRC}`], { encoding: "utf8" });
  const grab = (text, re) => new Set([...text.matchAll(re)].map((m) => m[1]));
  const lost = [];
  const checks = [
    ["data-hm", /data-hm=\{?[`"]([^`"]+)[`"]/g],
    ["data-track", /data-track=\{?[`"]([^`"]+)[`"]/g],
    ["copy key", /\b((?:TOOLKIT|TOOLKIT_FAQ|GROUPS|RESOURCES|INDUSTRIES|PAINS|FIRST_WEEK|ZIP_FILE)(?:\.[A-Za-z]+)?)\b/g],
    ["tracking call", /trackToolkit\(\{ event: "([a-z_]+)"/g],
    ["analytics event", /track\("([a-z_]+)"/g],
  ];
  let total = 0;
  for (const [what, re] of checks) {
    const before = grab(base, re);
    const after = grab(src, re);
    total += before.size;
    for (const v of before) if (!after.has(v)) lost.push(`${what}: ${v}`);
  }
  assert.ok(total > 40, `baseline parse looks wrong: only ${total} items`);
  assert.deepEqual(lost, [], `lost from the baseline:\n  ${lost.join("\n  ")}`);
  // Behaviour that must survive: the gate writes, the save, the remembered industry.
  for (const must of ["captureMagnetSignup(row)", "captureLead(", "saveAccess(access)", "INDUSTRY_KEY", "loadAccess()", "startToolkitHeatmap()"]) {
    assert.ok(src.includes(must), `behaviour missing: ${must}`);
  }
  console.log(`toolkit keep verification passed: ${total} baseline items all present`);
} else if (mode === "built") {
  const file = "dist/toolkit.html";
  assert.ok(existsSync(file), "dist/toolkit.html missing: run npm run build");
  const html = readFileSync(file, "utf8");
  assert.ok(/<form[^>]*data-hm="gate-form"/.test(html), "prerender is not the locked gate with its form");
  assert.ok(html.includes("gc-header"), "site header not in the prerender");
  const scenes = count(html, /data-scene="/g);
  assert.ok(scenes >= 4, `only ${scenes} scenes in the prerendered gate; want 4 or more`);
  assert.ok(html.includes("gc-hero-settle") && html.includes("gc-hero-frame"), "hero motion classes missing in prerender");
  assert.ok(/noindex/.test(html), "toolkit lost its noindex");
  console.log(`toolkit built verification passed: ${scenes} scenes in the locked page`);
} else if (mode === "safe") {
  assert.ok(!/blur\(|backdrop-blur/.test(src), "blur found in Toolkit.tsx");
  // Positive control: the same regex catches a blur.
  assert.ok(/blur\(|backdrop-blur/.test("filter: blur(4px)"), "blur regex control failed");
  // No inline opacity:0 or hidden-until-animated content in this file.
  assert.ok(!/opacity:\s*0\b|opacity-0(?![\d.])/.test(src.replace(/pointer-events-none -translate-y-4 opacity-0/, "")), "content starts hidden in Toolkit.tsx");
  assert.ok(/opacity-0(?![\d.])/.test("x opacity-0 y"), "opacity regex control failed");
  console.log("toolkit safe verification passed");
} else {
  console.error("usage: verify-toolkit-look.mjs look|keep|built|safe");
  process.exit(2);
}
