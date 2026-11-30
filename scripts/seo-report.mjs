// Usage: node scripts/seo-report.mjs  (run after `yarn build`)
// Reads every out/**/index.html and reports title / description lengths and
// the amount of visible text inside <main> (the unique page content).
import fs from 'node:fs';
import path from 'node:path';

const OUT = path.resolve('out');

const decode = (s) =>
  s
    .replace(/&nbsp;/g, ' ')
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&');

const visibleText = (html) =>
  decode(
    html
      .replace(/<script[\s\S]*?<\/script>/gi, ' ')
      .replace(/<style[\s\S]*?<\/style>/gi, ' ')
      .replace(/<[^>]+>/g, ' '),
  )
    .replace(/\s+/g, ' ')
    .trim();

const len = (s) => Array.from(s).length;

const walk = (dir) =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap((d) => {
    const p = path.join(dir, d.name);
    if (d.isDirectory()) return d.name === '_next' ? [] : walk(p);
    return d.name === 'index.html' ? [p] : [];
  });

const rows = walk(OUT)
  .map((file) => {
    const html = fs.readFileSync(file, 'utf8');
    const route = '/' + path.relative(OUT, path.dirname(file)).replace(/\\/g, '/');
    const title = decode((html.match(/<title>([^<]*)<\/title>/) || [])[1] || '');
    const desc = decode((html.match(/<meta name="description" content="([^"]*)"/) || [])[1] || '');
    const h1s = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/g)].map((m) => visibleText(m[1]));
    const main = (html.match(/<main[^>]*>([\s\S]*?)<\/main>/) || [])[1] || '';
    const mainText = visibleText(main);
    const bodyText = visibleText((html.match(/<body[^>]*>([\s\S]*)<\/body>/) || [])[1] || '');
    return {
      route: route === '/.' ? '/' : route.endsWith('/') ? route : `${route}/`,
      title,
      titleLen: len(title),
      descLen: len(desc),
      h1Count: h1s.length,
      h1: h1s[0] || '',
      contentChars: len(mainText),
      contentWords: mainText.split(' ').filter(Boolean).length,
      pageChars: len(bodyText),
    };
  })
  .sort((a, b) => a.route.localeCompare(b.route));

console.log(JSON.stringify(rows, null, 2));
