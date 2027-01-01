const fs=require("node:fs"),path=require("node:path"),assert=require("node:assert/strict");
const root=path.resolve(__dirname,"..");
const read=p=>fs.readFileSync(path.join(root,p),"utf8");
const seo=read("src/seo.js"),config=read("src/site-config.js"),builder=read("scripts/build-seo.mjs");
assert.match(seo,/canonical/);assert.match(seo,/hreflang/);assert.match(seo,/og:description/);assert.match(seo,/application\/ld\+json|application\/ld/);
assert.match(config,/origin:\s*"https:\/\/functivo\.com"/,"Configured production origin must match https://functivo.com");
assert.match(config,/hubOrigin:\s*"https:\/\/functivo\.com\/hub"/,"Configured hubOrigin must match https://functivo.com/hub");
assert.match(builder,/--origin=/);assert.match(builder,/sitemap\.xml/);assert.match(builder,/robots\.txt/);
assert.match(read("src/app.js"),/new URLSearchParams\(window\.location\.search\)/);
assert.match(read("src/pages.js"),/URLSearchParams\(location\.search\)\.get\("lang"\)/);
assert.match(read("src/phase4.js"),/new URLSearchParams\(location\.search\)/);
const policies=read("src/policies.js");
for(const key of ["about","privacy","cookies","terms","copyright","sources","contact"])assert.ok(policies.includes(`["${key}"`),`Missing policy ${key}`);
assert.match(policies,/const copy = \{\s*ar:/);assert.match(policies,/en:\{/);
assert.match(read("ads.txt.example"),/real publisher authorization/);
assert.match(read("src/analytics.js"),/privacy-consent-v1/);
assert.match(read("src/analytics.js"),/readConsent\(\)\?\.analytics !== true/);
assert.match(read("src/analytics.js"),/data-consent-action="allow"/);
assert.match(read("src/analytics.js"),/data-consent-action="essential"/);
assert.match(read(".env.example"),/ANALYTICS_ENABLED=false/);
assert.ok(!fs.existsSync(path.join(root,"ads.txt")),"A real ads.txt must not be created without publisher authorization");
assert.ok(fs.existsSync(path.join(root,"sitemap.xml")),"Production sitemap.xml must be generated for https://functivo.com/hub");
assert.ok(fs.existsSync(path.join(root,"robots.txt")),"Production robots.txt must be generated for https://functivo.com/hub");
assert.match(read("robots.txt"),/Sitemap:\s*https:\/\/functivo\.com\/hub\/sitemap\.xml/);
for(const file of ["index.html","category.html","topic.html","search.html","saved.html","catalog.html","record.html","software.html","drivers.html","operating-systems.html","policies.html","technical-update-center.html","my-updates.html"]){
 const html=read(file);assert.match(html,/src\/site-config\.js/);assert.match(html,/src\/seo\.js/);
}
for(const file of ["search.html","saved.html","my-updates.html"])assert.match(read(file),/noindex,follow/);
for(const file of fs.readdirSync(root).filter(file=>file.endsWith(".html"))){
 const html=read(file);
 assert.doesNotMatch(html,/adsbygoogle|ca-pub-\d+|google_ad_client/i,`Ad code must remain disabled in ${file}`);
 for(const match of html.matchAll(/<[^>]*data-ad-slot[^>]*>/g))assert.match(match[0],/\shidden(?:\s|>)/,`Future ad slots must remain hidden in ${file}`);
}
console.log("PASS: Phase 05 SEO bootstrap, language URLs, legal center, consent-gated analytics, disabled ads, and deployment prerequisites.");
