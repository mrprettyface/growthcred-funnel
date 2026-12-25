# Gates: landing page rebuild (25 Dec 2026, preview only)

OWNS: src/pages/Home.tsx, src/pages/HomeFallback.tsx, src/pages/Call.tsx, src/components/home/**, src/components/Layout.tsx, src/lib/home.ts, src/lib/applyFunnel.ts, scripts/verify-landing.mjs

Scope: `/` becomes a landing page with one job: get a fit owner to apply at `/call`.

- [x] G1: the project typechecks, builds and prerenders
  CHECK: npm run build
  EXPECT: complete pages; 82 route documents generated
  EVIDENCE: automatic-evidence=v1; definition-sha256=f8c4751ab4364ac8e2f70b192632a6509ecc8b327f13f989c1516ba543e9862e; exit=0; EXPECT=matched; output-sha256=65576262465e14519a82a3a083fa72417159d6ac4ac776f74654ffa959bee652; output-bytes=10556; shell=/bin/sh; cwd=/Users/PhilaNgwenya/Projects/growthcred-landing-rebuild; path=c2b5dee6feb8/17 entries

- [x] G2: SEO verification passes
  CHECK: npm run verify:seo
  EXPECT: SEO verification passed
  EVIDENCE: automatic-evidence=v1; definition-sha256=85ffee319f7386085e10a2b24e8181dd38f64877c67f8a1a5f5cca5294df4b35; exit=0; EXPECT=matched; output-sha256=a2a0c1f116c7e7004b58bb477176ea5a3075ac100420a1fc185521d46dd7ab1e; output-bytes=174; shell=/bin/sh; cwd=/Users/PhilaNgwenya/Projects/growthcred-landing-rebuild; path=c2b5dee6feb8/17 entries

- [x] G3: every page is in the house voice
  CHECK: node scripts/verify-voice.mjs check
  EXPECT: voice verification passed
  EVIDENCE: automatic-evidence=v1; definition-sha256=1598cb4f4d4465c6180728f3ab769ed0b87de40fd5267a3757a5bdf245f4f2f0; exit=0; EXPECT=matched; output-sha256=58b36f6e2af1dcec39fa93ac894fb0865036e1329b690cc14e92ca0ffe372053; output-bytes=26; shell=/bin/sh; cwd=/Users/PhilaNgwenya/Projects/growthcred-landing-rebuild; path=c2b5dee6feb8/17 entries

- [x] G4: the built homepage has the agreed sections, copy, slim header and no banned names, prices or timelines
  CHECK: node scripts/verify-landing.mjs built
  EXPECT: landing built verification passed
  EVIDENCE: automatic-evidence=v1; definition-sha256=d96ef6b4adbf49a817716a0066cdcd8c19fa63af29c5ba91cf25f3465e1c9071; exit=0; EXPECT=matched; output-sha256=2e84cc0d14c38d9c45b8ea461b3caea59f289d730070b4ebe5cb909943477afc; output-bytes=34; shell=/bin/sh; cwd=/Users/PhilaNgwenya/Projects/growthcred-landing-rebuild; path=c2b5dee6feb8/17 entries

- [x] G5: every route the old menu listed is still published, and linked from the footer
  CHECK: node scripts/verify-landing.mjs routes
  EXPECT: landing routes verification passed
  EVIDENCE: automatic-evidence=v1; definition-sha256=cfa3b42800c45e8f655709dcadc80910ffe242fb67ad63c6f43b827e7603d626; exit=0; EXPECT=matched; output-sha256=eb1781ea44fdb583e93123de9c0f3221e8be277bdb94a7ff28bb212afeb046f0; output-bytes=45; shell=/bin/sh; cwd=/Users/PhilaNgwenya/Projects/growthcred-landing-rebuild; path=c2b5dee6feb8/17 entries

- [x] G6: in a real browser the hero fits above the fold, reduced motion and JavaScript off show the whole page, and the /call events fire once with the right payload (needs PLAYWRIGHT_CORE and a running preview)
  CHECK: node scripts/verify-landing.mjs browser
  EXPECT: landing browser verification passed
  EVIDENCE: automatic-evidence=v1; definition-sha256=82ab7214a93c32888827fd30b0c827841021e4d1191ed4f9fe114adb144214a5; exit=0; EXPECT=matched; output-sha256=fd61c5870c316dba41d1fe91247c9eced084f2bc8a16b3c634bd2caef014230c; output-bytes=36; shell=/bin/sh; cwd=/Users/PhilaNgwenya/Projects/growthcred-landing-rebuild; path=c2b5dee6feb8/17 entries

- [x] G7: the checks that passed before this work still pass
  CHECK: node scripts/verify-own-intelligence.mjs suite
  EXPECT: own-intelligence suite passed
  EVIDENCE: automatic-evidence=v1; definition-sha256=af3f3800e9d26624d03559fe78ed683f991c1c11931a554b3f27bd15dc361f1a; exit=0; EXPECT=matched; output-sha256=6c669d6f2879d06b00079a37cab09c9069a37c6bb2a79cafd9bae2d0e563f794; output-bytes=50; shell=/bin/sh; cwd=/Users/PhilaNgwenya/Projects/growthcred-landing-rebuild; path=c2b5dee6feb8/17 entries

- [x] G8: screenshots at desktop and phone width were looked at, section by section
  EVIDENCE: looked at every section at 1440 and 390, /call at both, and the fold at 1440x900, 1280x720 and 390x664. Fixed: headline marker clipping, photo sliver, collapsed FAQ column, empty /call panel. Accepted: the site's back-to-top and WhatsApp buttons float over content on phones, as they already did.
