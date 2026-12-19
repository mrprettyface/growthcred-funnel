import assert from 'node:assert/strict';
import {readFile,access} from 'node:fs/promises';
import path from 'node:path';
import {eventSession,hasFutureSession} from '../dist-ssr/entry-server.js';
const read=p=>readFile(p,'utf8');
const manifest=JSON.parse(await read('dist/search-manifest.json'));
/* Control for the Event rule below: the ban must still bite somewhere. A route
   with no session must never be allowed one. */
assert.equal(eventSession('/contact'),null,'control: a route with no session reported one');
const publicRoutes=manifest.routes.filter(r=>r.index);
const sitemap=await read('dist/sitemap.xml');
const robots=await read('dist/robots.txt');
function validRobots(text){assert.match(text,/^User-agent: \*/m);assert.match(text,/^Sitemap: https:\/\/growthcred.co.za\/sitemap.xml$/m);assert.doesNotMatch(text,/<html|<!doctype/i);}
validRobots(robots);assert.throws(()=>validRobots('<html><body>Homepage</body></html>'));
function validPage(html,route){
 assert.equal((html.match(/<title>/g)||[]).length,1,route.path+' title count');
 assert.ok(html.includes(route.title.replaceAll('&','&amp;')),route.path+' title');
 assert.match(html,/<meta name="description" content="[^"]+"/);
 assert.ok(html.includes(`href="https://growthcred.co.za${route.canonical??route.path}"`),route.path+' canonical');
 assert.match(html,/<meta property="og:image" content="https:\/\/growthcred\.co\.za\/images\/search-share\.png\?v=2"\s*\/>/,route.path+' og:image');
 assert.match(html,/<meta property="og:image:type" content="image\/png"\s*\/>/,route.path+' og:image:type');
 assert.match(html,/<meta property="og:image:width" content="1200"\s*\/>/,route.path+' og:image:width');
 assert.match(html,/<meta property="og:image:height" content="630"\s*\/>/,route.path+' og:image:height');
 assert.match(html,/<meta property="og:image:alt" content="[^"]+"\s*\/>/,route.path+' og:image:alt');
 assert.match(html,/<meta name="twitter:card" content="summary_large_image"\s*\/>/,route.path+' twitter:card');
 assert.match(html,/<meta name="twitter:image" content="https:\/\/growthcred\.co\.za\/images\/search-share\.png\?v=2"\s*\/>/,route.path+' twitter:image');
 assert.match(html,/<meta name="twitter:image:alt" content="[^"]+"\s*\/>/,route.path+' twitter:image:alt');
 const json=html.match(/<script id="site-schema" type="application\/ld\+json">([\s\S]*?)<\/script>/);assert.ok(json,route.path+' schema');
 const schema=JSON.parse(json[1]);assert.equal(schema['@context'],'https://schema.org');assert.ok(schema['@graph'].length>=4);
 /* No invented proof in markup. AggregateRating and Review are banned outright:
    nobody has given us star ratings. Event is banned everywhere EXCEPT a route
    that src/seo/routes.ts holds a real, dated, still-future session for -- the
    case this rule was written before (every session was undated, so no page
    emitted an Event at all). An Event there is verified by the session file and
    by scripts/verify-event-schema.mjs, which checks its date, price, location
    and availability. */
 const dated=eventSession(route.canonical??route.path);
 const eventAllowed=Boolean(dated&&hasFutureSession(dated.startUtc));
 for(const item of schema['@graph']){
   assert.ok(!['AggregateRating','Review'].includes(item['@type']),route.path+': no unverified rating or review markup');
   if(item['@type']==='Event') assert.ok(eventAllowed,route.path+': Event markup for a session that has no future date in src/lib');
 }
 if(route.prerendered){
   assert.equal((html.match(/<h1(?:\s|>)/g)||[]).length,1,route.path+' H1 count');
   assert.ok(html.includes(`data-prerendered="${route.path}"`));
   assert.doesNotMatch(html,/<!--\$!-->|<template[^>]*data-msg=/,'SSR must resolve Suspense without recovery errors');
 }
 if(route.index){assert.match(html,/content="index, follow, max-image-preview:large"/);assert.ok(html.length>5000);}
 else assert.match(html,/content="noindex, follow"/);
}
let checkedLinks=0;
const known=new Set([...manifest.routes.map(r=>r.path),...Object.keys(manifest.aliases)]);
for(const route of manifest.routes){
 const html=await read('dist/'+route.file);validPage(html,route);
 if(route.index){assert.ok(sitemap.includes(`<loc>https://growthcred.co.za${route.path}</loc>`));assert.doesNotMatch(html,/(?<!\d)9 September 2026|before Wednesday|\[TO COME:/);}
 else assert.ok(!sitemap.includes(`<loc>https://growthcred.co.za${route.path}</loc>`));
 for(const match of html.matchAll(/(?:href|src)="(\/[^"#?]*)(?:[?#][^"]*)?"/g)){
   const dest=match[1];if(known.has(dest)){checkedLinks++;continue;}
   await access(path.join('dist',dest));checkedLinks++;
 }
}
const home=await read('dist/index.html');
assert.throws(()=>validPage(home.replace(/<h1[\s\S]*?<\/h1>/,''),manifest.routes[0]));
// The homepage now sells the high-ticket strategy call, not the R990 workshop.
assert.match(home,/own your intelligence/,'homepage no longer leads with the own-your-intelligence pitch');
assert.match(home,/href="\/call"/,'homepage has no strategy-call CTA');
assert.doesNotMatch(home,/R990/,'homepage must not price the workshop that moved to /workshop');
assert.doesNotMatch(home,/<iframe/,'Homepage player must be click-to-load');
assert.doesNotMatch(home,/fonts\.googleapis\.com/,'Fonts are served locally');
// The R990 workshop funnel moved to /workshop intact, and must keep its terms.
const workshop=await read('dist/workshop.html');
assert.match(workshop,/One day · Online|One-day online/);assert.match(workshop,/R990/);assert.match(workshop,/Confirmed on registration/);
assert.doesNotMatch(workshop,/<iframe/,'Workshop player must be click-to-load');
assert.equal((sitemap.match(/<loc>/g)||[]).length,publicRoutes.length);
for(const privatePath of ['/checkout','/upsell','/downsell','/build','/thank-you','/brain','/call'])assert.equal(manifest.routes.find(r=>r.path===privatePath)?.index,false);
const rules=await read('dist/.htaccess');assert.match(rules,/ErrorDocument 404 \/404\.html/);assert.match(rules,/RewriteCond %\{DOCUMENT_ROOT\}\/\$1\.html -f/);assert.doesNotMatch(rules,/RewriteRule \. \/index\.html/);
assert.match(rules,/\.well-known/);await access('dist/.well-known/apple-developer-merchantid-domain-association');
const imageManifest=JSON.parse(await read('src/content/imageManifest.json'));
for(const key of ['the-drain','the-outcome'])for(const v of imageManifest[key]){assert.ok(v.bytes<160000);await access('dist'+v.src);}
// Favicon: Google shows a grey globe unless it can fetch a square raster icon
// that is a multiple of 48px, linked from the homepage and served from the site.
const pngSize=buf=>({w:buf.readUInt32BE(16),h:buf.readUInt32BE(20)});
const shareCard=await readFile('dist/images/search-share.png');
assert.equal(shareCard.subarray(1,4).toString(),'PNG','search-share.png is not a PNG');
assert.deepEqual(pngSize(shareCard),{w:1200,h:630},'search-share.png must be 1200x630');
const iconOk=buf=>buf.subarray(1,4).toString()==='PNG'&&pngSize(buf).w===pngSize(buf).h&&pngSize(buf).w%48===0;
{const bad=Buffer.alloc(24);bad.write('\x89PNG',0,'latin1');bad.writeUInt32BE(50,16);bad.writeUInt32BE(50,20);assert.ok(!iconOk(bad),'favicon size rule cannot fail');}
for(const icon of ['/favicon-48x48.png','/favicon-96x96.png','/icon-192.png'])assert.ok(iconOk(await readFile('dist'+icon)),icon+' is not a square PNG in a multiple of 48px');
const ico=await readFile('dist/favicon.ico');assert.equal(ico.readUInt16BE(0),0);assert.equal(ico.readUInt16LE(2),1,'favicon.ico is not an icon file');
for(const route of manifest.routes){const html=await read('dist/'+route.file);assert.match(html,/<link rel="icon" href="\/favicon\.ico" sizes="48x48"/,route.path+' does not link the favicon');}
assert.match(home,/"logo":\{"@type":"ImageObject","url":"https:\/\/growthcred\.co\.za\/icon-512\.png"/,'Organization logo is not the raster mark');
console.log(`SEO verification passed: ${manifest.routes.length} routes, ${publicRoutes.length} sitemap URLs, ${checkedLinks} internal references; negative controls passed.`);
