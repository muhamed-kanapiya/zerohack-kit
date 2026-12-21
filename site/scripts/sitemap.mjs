// Writes dist/sitemap.xml from the built HTML pages (run after astro build).
import { readdirSync, statSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';
const DIST = new URL('../dist/', import.meta.url).pathname;
const SITE = 'https://muhamed-kanapiya.github.io/zerohack-kit/';
const walk = (d) => readdirSync(d).flatMap((f) => {
  const p = join(d, f);
  return statSync(p).isDirectory() ? (f === 'pagefind' ? [] : walk(p)) : p.endsWith('index.html') ? [p] : [];
});
const today = new Date().toISOString().slice(0, 10);
const urls = walk(DIST).map((p) => relative(DIST, p).replace(/index\.html$/, '')).sort();
const prio = (u) => (u === '' ? '1.0' : /^(ru|kk)\/$/.test(u) ? '0.9' : /hackathons/.test(u) ? '0.8' : '0.6');
const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${SITE}${u}</loc><lastmod>${today}</lastmod><changefreq>${/hackathons/.test(u) ? 'daily' : 'weekly'}</changefreq><priority>${prio(u)}</priority></url>`).join('\n')}
</urlset>
`;
writeFileSync(join(DIST, 'sitemap.xml'), xml);
console.log(`sitemap.xml: ${urls.length} urls`);
