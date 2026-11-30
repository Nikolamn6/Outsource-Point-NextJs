// Runs after `craco build`: writes one HTML file per route with its own
// title, description, Open Graph / Twitter tags and JSON-LD, plus sitemap.xml.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const BUILD = path.join(ROOT, "build");
const DATA = path.join(ROOT, "src", "data");

// Load src/data/*.js as ES modules (rewrites the "@/data/x" alias)
const loadData = async () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "op-seo-"));
  for (const file of fs.readdirSync(DATA).filter((f) => f.endsWith(".js"))) {
    const src = fs
      .readFileSync(path.join(DATA, file), "utf8")
      .replace(/from\s+["']@\/data\/([\w-]+)["']/g, 'from "./$1.mjs"');
    fs.writeFileSync(path.join(tmp, file.replace(/\.js$/, ".mjs")), src);
  }
  const imp = (name) => import(pathToFileURL(path.join(tmp, `${name}.mjs`)).href);
  const [seo, blog] = await Promise.all([imp("seoData"), imp("blogData")]);
  fs.rmSync(tmp, { recursive: true, force: true });
  return { ...seo, ...blog };
};

const esc = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const headTags = (seo) =>
  [
    `<title data-seo>${esc(seo.title)}</title>`,
    ...seo.meta.map((m) => `<meta data-seo ${m.attr}="${m.key}" content="${esc(m.content)}">`),
    seo.canonical && `<link data-seo rel="canonical" href="${esc(seo.canonical)}">`,
    ...seo.jsonLd.map(
      (d) => `<script data-seo type="application/ld+json">${JSON.stringify(d).replace(/</g, "\\u003c")}</script>`
    ),
  ]
    .filter(Boolean)
    .join("");

const noscript = (seo, links) =>
  `<noscript><h1>${esc(seo.name)}</h1><p>${esc(seo.description)}</p><nav>${links}</nav>` +
  `<p>За пълната версия на сайта, моля, разрешете JavaScript.</p></noscript>`;

const main = async () => {
  const { SITE_URL, PAGE_SEO, BLOG_POSTS, buildSeo, getBlogPostSeo } = await loadData();
  const templatePath = path.join(BUILD, "index.html");
  const template = fs
    .readFileSync(templatePath, "utf8")
    .replace(/<title[^>]*>[\s\S]*?<\/title>/i, "")
    .replace(/<meta\s+name="description"[^>]*>/i, "");

  const links = Object.entries(PAGE_SEO)
    .map(([p, v]) => `<a href="${p}">${esc(v.navLabel || v.title)}</a> `)
    .join("");

  const pages = [
    ...Object.keys(PAGE_SEO).map((p) => ({ path: p })),
    ...BLOG_POSTS.map((post) => ({ ...getBlogPostSeo(post), lastmod: post.date })),
  ];

  const render = (opts) => {
    const seo = buildSeo(opts);
    return template
      .replace("</head>", `${headTags(seo)}</head>`)
      .replace(/<noscript>[\s\S]*?<\/noscript>/i, noscript(seo, links));
  };

  for (const page of pages) {
    const file = page.path === "/" ? "index.html" : `${page.path.slice(1)}.html`;
    const out = path.join(BUILD, file);
    fs.mkdirSync(path.dirname(out), { recursive: true });
    fs.writeFileSync(out, render(page));
  }

  fs.writeFileSync(
    path.join(BUILD, "404.html"),
    render({ path: "/404", title: "Страницата не е намерена", description: "Търсената страница не съществува.", noindex: true })
  );

  const urls = pages
    .map(
      (p) =>
        `  <url>\n    <loc>${SITE_URL}${p.path}</loc>\n` +
        (p.lastmod ? `    <lastmod>${p.lastmod}</lastmod>\n` : "") +
        `  </url>`
    )
    .join("\n");
  fs.writeFileSync(
    path.join(BUILD, "sitemap.xml"),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
  );

  console.log(`\nSEO: ${pages.length} pages + 404.html + sitemap.xml written to build/`);
};

main().catch((err) => {
  console.error("SEO prerender failed:", err);
  process.exit(1);
});
