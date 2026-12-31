// Antes de publicar: leva junto o JS e o CSS da versão que está no ar. Quem abriu
// o site segundos antes da troca ainda pede esses arquivos.
import { existsSync, readFileSync, writeFileSync } from "node:fs";

const site = readFileSync(new URL("../public/robots.txt", import.meta.url), "utf8").match(/Sitemap: (https:\/\/[^/]+)/)[1];
try {
  const html = await (await fetch(`${site}/`, { signal: AbortSignal.timeout(15000) })).text();
  for (const [path] of html.matchAll(/\/assets\/[\w.-]+\.(?:js|css)/g)) {
    const file = new URL(`../dist${path}`, import.meta.url);
    if (existsSync(file)) continue;
    const response = await fetch(site + path, { signal: AbortSignal.timeout(15000) });
    if (!response.ok) throw new Error(`${path}: ${response.status}`);
    writeFileSync(file, Buffer.from(await response.arrayBuffer()));
    console.log(`mantido da versão no ar: ${path}`);
  }
} catch (error) {
  console.warn(`aviso: não deu para manter os arquivos da versão no ar (${error.message}). A publicação continua.`);
}
