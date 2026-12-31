import { readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const rootDir = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const distDir = resolve(rootDir, "dist");
const serverEntry = resolve(rootDir, "dist-server", "entry-server.js");

const { render, renderPrivacy, privacyMeta, renderNotFound, jsonLd } = await import(pathToFileURL(serverEntry).href);

/** Troca um trecho obrigatório do HTML; falha o build se ele não existir. */
function swap(html, target, value) {
  if (!html.includes(target)) {
    throw new Error(`prerender: ${target} não encontrado em dist/index.html`);
  }
  return html.replace(target, () => value);
}

const ROOT = '<div id="root"></div>';
const JSONLD = "<!--jsonld-->";
const template = readFileSync(resolve(distDir, "index.html"), "utf8");

// Home
const appHtml = render();
const scripts = jsonLd()
  .map((data) => `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, "\\u003c")}</script>`)
  .join("\n    ");
let home = swap(template, ROOT, `<div id="root">${appHtml}</div>`);
home = swap(home, JSONLD, scripts);
writeFileSync(resolve(distDir, "index.html"), home, "utf8");

// Privacidade: /privacidade (a Cloudflare serve privacidade.html sem a extensão)
let privacy = swap(template, ROOT, `<div id="root">${renderPrivacy()}</div>`);
privacy = swap(privacy, JSONLD, "");
for (const [pattern, value] of [
  [/(<title>)[^<]*(<\/title>)/, privacyMeta.title],
  [/(<meta name="description" content=")[^"]*(")/, privacyMeta.description],
  [/(<link rel="canonical" href=")[^"]*(")/, privacyMeta.url],
  [/(<meta property="og:title" content=")[^"]*(")/, privacyMeta.title],
  [/(<meta property="og:description" content=")[^"]*(")/, privacyMeta.description],
  [/(<meta property="og:url" content=")[^"]*(")/, privacyMeta.url],
  [/(<meta name="twitter:title" content=")[^"]*(")/, privacyMeta.title],
  [/(<meta name="twitter:description" content=")[^"]*(")/, privacyMeta.description],
]) {
  if (!pattern.test(privacy)) throw new Error(`prerender: ${pattern} não encontrado em dist/index.html`);
  privacy = privacy.replace(pattern, (_, before, after) => before + value + after);
}
writeFileSync(resolve(distDir, `${privacyMeta.path}.html`), privacy, "utf8");

// 404: página estática, sem JS e fora do Google
let notFound = swap(template, ROOT, `<div id="root">${renderNotFound()}</div>`);
notFound = swap(notFound, JSONLD, '<meta name="robots" content="noindex" />')
  .replace(/<title>[^<]*<\/title>/, "<title>Página não encontrada | Colorful Little Hands</title>")
  .replace(/\s*<link rel="canonical"[^>]*>/, "")
  .replace(/\s*<meta (?:property="og:|name="twitter:|name="description")[^>]*>/g, "")
  .replace(/\s*<script type="module"[^>]*><\/script>/, "");
writeFileSync(resolve(distDir, "404.html"), notFound, "utf8");

console.log(`prerender: ${appHtml.length} caracteres em dist/index.html, mais dist/privacidade.html e dist/404.html`);
