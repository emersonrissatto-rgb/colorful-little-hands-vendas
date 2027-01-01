import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const rootDir = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const distDir = resolve(rootDir, "dist");
const serverEntry = resolve(rootDir, "dist-server", "entry-server.js");

const { renderPages, renderNotFound, catalogProblems } = await import(pathToFileURL(serverEntry).href);

// Catálogo com problema não vira site.
const art = JSON.parse(readFileSync(resolve(rootDir, "src/data/artes.json"), "utf8"));
const problems = catalogProblems((path) => existsSync(resolve(rootDir, "public", `.${path}`)), art);
if (problems.length) {
  console.error(`\nCatálogo com ${problems.length} problema(s):\n- ${problems.join("\n- ")}\n`);
  process.exit(1);
}

const escapeHtml = (value) =>
  value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Troca um trecho obrigatório do HTML; falha o build se ele não existir. */
function swap(html, target, value) {
  if (!html.includes(target)) {
    throw new Error(`prerender: ${target} não encontrado em dist/index.html`);
  }
  return html.replace(target, () => value);
}

const ROOT = '<div id="root"></div>';
const JSONLD = "<!--jsonld-->";
const PRODUCT = "<!--product-->";
const template = readFileSync(resolve(distDir, "index.html"), "utf8");

// Uma página por rota de src/routes.tsx: /capivara sai de dist/capivara.html
const pages = renderPages();
for (const page of pages) {
  const scripts = page.jsonLd
    .map((data) => `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, "\\u003c")}</script>`)
    .join("\n    ");
  let html = swap(template, ROOT, `<div id="root">${page.html}</div>`);
  html = swap(
    html,
    PRODUCT,
    Object.entries(page.product ?? {})
      .map(([property, value]) => `<meta property="${property}" content="${escapeHtml(value)}" />`)
      .join("\n    "),
  );
  html = swap(html, JSONLD, scripts);
  for (const [pattern, value] of [
    [/(<title>)[^<]*(<\/title>)/, page.title],
    [/(<meta name="description" content=")[^"]*(")/, page.description],
    [/(<link rel="canonical" href=")[^"]*(")/, page.url],
    [/(<meta property="og:type" content=")[^"]*(")/, page.product ? "product" : "website"],
    [/(<meta property="og:title" content=")[^"]*(")/, page.title],
    [/(<meta property="og:description" content=")[^"]*(")/, page.description],
    [/(<meta property="og:url" content=")[^"]*(")/, page.url],
    [/(<meta property="og:image" content=")[^"]*(")/, page.image],
    [/(<meta property="og:image:alt" content=")[^"]*(")/, page.imageAlt],
    [/(<meta name="twitter:title" content=")[^"]*(")/, page.title],
    [/(<meta name="twitter:description" content=")[^"]*(")/, page.description],
    [/(<meta name="twitter:image" content=")[^"]*(")/, page.image],
  ]) {
    if (!pattern.test(html)) throw new Error(`prerender: ${pattern} não encontrado em dist/index.html`);
    html = html.replace(pattern, (_, before, after) => before + escapeHtml(value) + after);
  }
  if (page.noindex) html = swap(html, '<meta name="robots" content="max-image-preview:large" />', '<meta name="robots" content="noindex" />');
  writeFileSync(resolve(distDir, `${page.path || "index"}.html`), html, "utf8");
}

const urls = pages.filter((page) => !page.noindex).map((page) => `  <url>\n    <loc>${page.url}</loc>\n  </url>`).join("\n");
writeFileSync(
  resolve(distDir, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
  "utf8",
);

// 404: página estática, sem JS e fora do Google
let notFound = swap(template, ROOT, `<div id="root">${renderNotFound()}</div>`);
notFound = swap(notFound, PRODUCT, "").replace(/\s*<meta name="robots"[^>]*>/, "");
notFound = swap(notFound, JSONLD, '<meta name="robots" content="noindex" />')
  .replace(/<title>[^<]*<\/title>/, "<title>Página não encontrada | Colorful Little Hands</title>")
  .replace(/\s*<link rel="canonical"[^>]*>/, "")
  .replace(/\s*<meta (?:property="og:|name="twitter:|name="description")[^>]*>/g, "")
  .replace(/\s*<script type="module"[^>]*><\/script>/, "");
writeFileSync(resolve(distDir, "404.html"), notFound, "utf8");

console.log(`prerender: ${pages.length} páginas, sitemap.xml e 404.html em dist/`);
