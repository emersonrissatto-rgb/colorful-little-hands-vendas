import { readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const rootDir = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const indexPath = resolve(rootDir, "dist", "index.html");
const serverEntry = resolve(rootDir, "dist-server", "entry-server.js");

const { render } = await import(pathToFileURL(serverEntry).href);
const appHtml = render();

const html = readFileSync(indexPath, "utf8");
const emptyRoot = '<div id="root"></div>';
if (!html.includes(emptyRoot)) {
  throw new Error("prerender: <div id=\"root\"></div> não encontrado em dist/index.html");
}
writeFileSync(indexPath, html.replace(emptyRoot, `<div id="root">${appHtml}</div>`), "utf8");
console.log(`prerender: ${appHtml.length} caracteres injetados em dist/index.html`);
