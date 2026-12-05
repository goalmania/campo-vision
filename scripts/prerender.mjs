// Writes one static HTML per route so crawlers without JS (GPTBot, ClaudeBot, PerplexityBot) read the real page.
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const dist = path.resolve("dist");
const { render, ROUTES, ARTICLES } = await import(pathToFileURL(path.resolve("dist-server/entry-server.js")).href);
const template = fs.readFileSync(path.join(dist, "index.html"), "utf8");
const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

// The site-wide graph in index.html describes the home page; subpages keep only the entities.
const HOME_ONLY = new Set(["WebPage", "FAQPage", "SpeakableSpecification", "VideoObject"]);
const subTemplate = template.replace(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g, (m, body) => {
  const d = JSON.parse(body);
  if (!d["@graph"]) return m;
  d["@graph"] = d["@graph"].filter((n) => !HOME_ONLY.has(n["@type"]));
  return `<script type="application/ld+json">${JSON.stringify(d)}</script>`;
});

for (const url of ROUTES) {
  const { html, meta, jsonld } = render(url);
  let out = (url === "/" ? template : subTemplate).replace('<div id="root"></div>', `<div id="root">${html}</div>`);
  if (meta) {
    const t = esc(meta.title), d = esc(meta.description), c = esc(meta.canonical);
    out = out
      .replace(/<title>[^<]*<\/title>/, `<title>${t}</title>`)
      .replace(/(<meta name="description" content=")[^"]*/, `$1${d}`)
      .replace(/(<link rel="canonical" href=")[^"]*/, `$1${c}`)
      .replace(/(<meta property="og:title" content=")[^"]*/, `$1${t}`)
      .replace(/(<meta property="og:description" content=")[^"]*/, `$1${d}`)
      .replace(/(<meta property="og:url" content=")[^"]*/, `$1${c}`)
      .replace(/(<meta name="twitter:title" content=")[^"]*/, `$1${t}`)
      .replace(/(<meta name="twitter:description" content=")[^"]*/, `$1${d}`);
  }
  const ld = jsonld.map((j) => `<script type="application/ld+json">${JSON.stringify(j).replace(/</g, "\\u003c")}</script>`).join("");
  out = out.replace("</head>", `${ld}</head>`);
  const file = url === "/" ? "index.html" : `${url.slice(1)}.html`;
  fs.mkdirSync(path.dirname(path.join(dist, file)), { recursive: true });
  fs.writeFileSync(path.join(dist, file), out);
  if (html.length < 500) throw new Error(`prerender ${url}: only ${html.length} chars`);
  console.log(`prerender ${url} -> ${file} (${html.length} chars, ${jsonld.length} ld)`);
}
const today = new Date().toISOString().slice(0, 10);
const published = Object.fromEntries(ARTICLES.map((a) => [`/risorse/${a.slug}`, a.publishDate]));
const urls = ROUTES.map((u) => `  <url><loc>https://dmfootballservices.it${u === "/" ? "/" : u}</loc><lastmod>${published[u] ?? today}</lastmod></url>`);
fs.writeFileSync(path.join(dist, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`);
console.log(`sitemap: ${urls.length} urls`);
fs.rmSync("dist-server", { recursive: true, force: true });
