# Gates: Fumba J. Cole weekend page and the site-wide scroll

Scope (Phila, 14 Dec 2026): a new page showing what GrowthCred does for event
companies, built around Fumba Productions' J. Cole weekend and Phila's recap
video. It takes the place of the TaiAscend "3 days / 2 hrs" white card in the
homepage's Client stories. Then a scroll experience across the whole site.

The browser gates need Playwright: set `PLAYWRIGHT_CORE` to a playwright-core
folder and run `npm run build` first. They serve `dist/` themselves.

- [x] G1: The page is built, prerendered, indexed and in the sitemap, with one h1, the recap video id, both posters, and a link to Fumba's site.
  CHECK: node scripts/verify-events-scroll.mjs page
  EXPECT: events page verification passed
  EVIDENCE: automatic-evidence=v1; definition-sha256=4a3e45f56954d9267a7babc967c793ca7f99642b0fb953c7ee17ef61f768ab44; exit=0; EXPECT=matched; output-sha256=8de7afc4ac0647721edfa3d3764248acf56b23fef296205c4c0b88d20712767a; output-bytes=32; shell=/bin/sh; cwd=/Users/PhilaNgwenya/Projects/growthcred-funnel; path=c2b5dee6feb8/17 entries

- [x] G2: The homepage shows the Fumba feature, links to the page, and no longer shows the TaiAscend 3 days / 2 hrs card. The result stays on /stories.
  CHECK: node scripts/verify-events-scroll.mjs home
  EXPECT: events homepage verification passed
  EVIDENCE: automatic-evidence=v1; definition-sha256=d7bb91a8b7b5c00f492755121a615a4d2d52de3cabb893ca008eb20e59fd29f5; exit=0; EXPECT=matched; output-sha256=2bc8c3134c71185bba9f6c113656c741fa81a5a4a2991bf8a1a278111aa7fbba; output-bytes=36; shell=/bin/sh; cwd=/Users/PhilaNgwenya/Projects/growthcred-funnel; path=c2b5dee6feb8/17 entries

- [x] G3: No claim on the page that nobody has confirmed: no attendance, sales or sold-out figures, and the artists are named as not being clients.
  CHECK: node scripts/verify-events-scroll.mjs claims
  EXPECT: events claims verification passed
  EVIDENCE: automatic-evidence=v1; definition-sha256=3586efe635911b5946ff565b9bee16177b0f862cf3a8e8c4f4f8277f3664f3f5; exit=0; EXPECT=matched; output-sha256=75aa23ec98c4fdbd80a5131d1c3d6fb9d996a771032f1090c0fd221016adb341; output-bytes=34; shell=/bin/sh; cwd=/Users/PhilaNgwenya/Projects/growthcred-funnel; path=c2b5dee6feb8/17 entries

- [x] G4: In a real browser, every journey page scrolls top to bottom with no hidden section, no sideways overflow and no console error, on desktop and phone.
  CHECK: node scripts/verify-events-scroll.mjs scroll
  EXPECT: scroll journey verification passed
  EVIDENCE: automatic-evidence=v1; definition-sha256=9f04c1f6346a5840e8433b3397855b5544ec62a265f3477a234731300e56c3cf; exit=0; EXPECT=matched; output-sha256=efa76bd7d24518261cb5f0e31effdf176b1ad6b3e7fd061058de385b69124678; output-bytes=35; shell=/bin/sh; cwd=/Users/PhilaNgwenya/Projects/growthcred-funnel; path=c2b5dee6feb8/17 entries

- [x] G5: The pinned film moves sideways as you scroll on desktop. Under reduced motion there is no smooth scroll, no pin, and every photo is reachable.
  CHECK: node scripts/verify-events-scroll.mjs film
  EXPECT: film verification passed
  EVIDENCE: automatic-evidence=v1; definition-sha256=e22e57df0dfd8f4aac31878526fbe87b4590cf82ebb8cbea32c88b29ec1caae9; exit=0; EXPECT=matched; output-sha256=755b24334a9b2075acbdae5111698247d5f7780b679d99e1b3cfdca2986fe440; output-bytes=25; shell=/bin/sh; cwd=/Users/PhilaNgwenya/Projects/growthcred-funnel; path=c2b5dee6feb8/17 entries

- [x] G6: Nothing that passed before this change fails now (voice, seo, stories, strategy home, menu scenes, bundle budget, mobile motion rules).
  CHECK: node scripts/verify-events-scroll.mjs regressions
  EXPECT: regression verification passed
  EVIDENCE: automatic-evidence=v1; definition-sha256=701804aa4c6dbc26dbc9eace0b47105ab1e0420acf46fb6387b4c7de18fbce7c; exit=0; EXPECT=matched; output-sha256=4311f181d93e44373f6368ab7a72333520818939534b9be0b1f3e956ae299d2e; output-bytes=31; shell=/bin/sh; cwd=/Users/PhilaNgwenya/Projects/growthcred-funnel; path=c2b5dee6feb8/17 entries
