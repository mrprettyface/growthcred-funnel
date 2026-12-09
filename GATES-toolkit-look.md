# Gates: /toolkit in the /private-ai look

OWNS: src/pages/Toolkit.tsx, scripts/verify-toolkit-look.mjs, GATES-toolkit-look.md, STATUS.md, dist/**

Scope: restyle /toolkit, both the locked gate and the unlocked vault, to the look and motion of /private-ai (site header and footer, bento gold hero, dark DarkBackdrop sections, stick scenes that play on scroll, Reveal, card hovers, scroll progress, Punch lines, photo close), keeping every word, behaviour and tracking hook (Phila, 9 Dec 2026).

- [x] G1: the page is built from the /private-ai pieces and carries its motion (at least 8 scenes, 6 distinct, 3 reveals, 2 dark sections, 2 punch lines, the photo close), and the old top bar, graph hero and custom progress bar are gone
  CHECK: node scripts/verify-toolkit-look.mjs look
  EXPECT: toolkit look verification passed
  EVIDENCE: automatic-evidence=v1; definition-sha256=469ac8730f76a438a3fdd25977373a2f55cb502d06817bf1ae0fe50633947bd7; exit=0; EXPECT=matched; output-sha256=b76467b30fb3c901035a9a4b05a35d564de4ec0a02016d6a74243f351880f4cd; output-bytes=68; shell=/bin/sh; cwd=/Users/PhilaNgwenya/Projects/growthcred-funnel; path=c2b5dee6feb8/17 entries

- [x] G2: every copy key, data-hm, data-track, tracking event and the gate/save behaviour from the baseline (acb63b6) is still in the page
  CHECK: node scripts/verify-toolkit-look.mjs keep
  EXPECT: toolkit keep verification passed
  EVIDENCE: automatic-evidence=v1; definition-sha256=41182b075572d675c5162ed25ba39489025e0cb99a35ca18050d043a8a9a190b; exit=0; EXPECT=matched; output-sha256=e3866076beb8f7223996e92810a1bde2d167625f963c585e40dfe499225c6b40; output-bytes=64; shell=/bin/sh; cwd=/Users/PhilaNgwenya/Projects/growthcred-funnel; path=c2b5dee6feb8/17 entries

- [x] G3: the site builds, type-checks and prerenders /toolkit as the locked gate in the new look, still noindex
  CHECK: npm run build && node scripts/verify-toolkit-look.mjs built
  EXPECT: toolkit built verification passed
  EVIDENCE: automatic-evidence=v1; definition-sha256=5465837cb86c31f36de4b2cb91b5b1045cac5dd52c68b506f651abc85b36d207; exit=0; EXPECT=matched; output-sha256=2e2b83f51829767ea74c421bf2f95986e0328f1b98377980ec0a4587db9fb6bf; output-bytes=10270; shell=/bin/sh; cwd=/Users/PhilaNgwenya/Projects/growthcred-funnel; path=c2b5dee6feb8/17 entries

- [x] G4: no blur anywhere in the page and no content that starts hidden waiting for an animation
  CHECK: node scripts/verify-toolkit-look.mjs safe
  EXPECT: toolkit safe verification passed
  EVIDENCE: automatic-evidence=v1; definition-sha256=33746da1229655640bdb4964ef00f169b5f06eab56e61ee1f6d1b07d0db05d13; exit=0; EXPECT=matched; output-sha256=e3ad942901b04c5cd2490ba23a45d5a65b8853ee779b7dc9e57029f2e91669ba; output-bytes=33; shell=/bin/sh; cwd=/Users/PhilaNgwenya/Projects/growthcred-funnel; path=c2b5dee6feb8/17 entries

- [x] G5: the house voice check still passes on the build
  CHECK: node scripts/verify-voice.mjs check
  EXPECT: voice verification passed
  EVIDENCE: automatic-evidence=v1; definition-sha256=1598cb4f4d4465c6180728f3ab769ed0b87de40fd5267a3757a5bdf245f4f2f0; exit=0; EXPECT=matched; output-sha256=58b36f6e2af1dcec39fa93ac894fb0865036e1329b690cc14e92ca0ffe372053; output-bytes=26; shell=/bin/sh; cwd=/Users/PhilaNgwenya/Projects/growthcred-funnel; path=c2b5dee6feb8/17 entries

- [x] G6: in the browser at desktop and phone width, gate and vault: scenes draw and play on scroll, unlock flow opens the vault, picking a pain shows the starting file, a guide opens its tabs, the section pills sit below the header, no console errors, nothing overflows; under reduced motion everything is visible and scenes are still frames
  EVIDENCE: 9 Dec 2026, dev server, built-in browser. Desktop 1280x800: gate hero (gold tile, white form tile with the key scene), dark door section with 4 scene cards; submitted a test sign-up with Supabase fetch stubbed and the vault opened (h1 "Welcome, Test. Your kit is ready."); picked a pain and an industry, starting-file panel appeared with the bulb scene; opened the Brain Builder guide and its Ideas tab; section pills sit under the header at top 4.75rem; photo close with both tiles rendered. Phone 375x812: document scrollWidth 375 (no overflow; only the clipped DarkBackdrop glow is wider), hero and route cards stack. Console: only 404s from rest/v1/toolkit_events, the tracking table missing on the live project (pre-existing, not this change). Reduced motion: headless Chrome for Testing with --force-prefers-reduced-motion, gate 5 scenes and vault 10 scenes, 0 hidden elements, 0 running animations; control run without the flag found gcReveal/gcPop/gcScrollProgress running, so the probe can see motion.
