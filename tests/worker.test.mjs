import assert from "node:assert/strict";
import { it } from "node:test";
import { startServer } from "./ficticio.mjs";

const server = await startServer();
const { default: worker } = await server.ssrLoadModule("/src/worker.ts");
await server.close();

const NEW = "https://colorfullittlehands.emersonrdsgn.com.br";
const OLD = "colorfullh.emersonrdsgn.com.br";
const env = (status = 200) => ({
  REDIRECT_OLD_HOST: "on",
  ASSETS: { fetch: async () => new Response("ok", { status, headers: { "Cache-Control": "public, max-age=31536000, immutable" } }) },
});

it("endereço único com 301 em um salto", async () => {
  for (const [from, to] of [
    [`http://${OLD}/abc/?utm_source=x`, `${NEW}/abc?utm_source=x`],
    [`https://${OLD}/`, `${NEW}/`],
    [`${NEW.replace("https", "http")}/capivara`, `${NEW}/capivara`],
    [`${NEW}/abc.html`, `${NEW}/abc`],
    [`${NEW}/ABC`, `${NEW}/abc`],
    [`${NEW}/robozinho-espaco?utm_source=kwai&utm_medium=video`, `${NEW}/aventura-no-espaco?utm_source=kwai&utm_medium=video`],
    [`http://${OLD}/Robozinho-Espaco.html?utm_source=x`, `${NEW}/aventura-no-espaco?utm_source=x`],
    [`${NEW}/index.html`, `${NEW}/`],
    [`${NEW}//outro.site/`, `${NEW}//outro.site/`],
  ]) {
    const response = await worker.fetch(new Request(from), env());
    if (from === to) assert.equal(response.status, 200, from);
    else assert.deepEqual([response.status, response.headers.get("Location")], [301, to], from);
  }
});

it("endereço certo, arquivos e localhost não redirecionam", async () => {
  for (const url of [`${NEW}/`, `${NEW}/abc?utm_source=X`, `${NEW}/favicon.ico`, `${NEW}/robots.txt`, `${NEW}/sitemap.xml`, `https://${OLD}/assets/a.js`, "http://localhost:8787/abc"])
    assert.equal((await worker.fetch(new Request(url), env())).status, 200, url);
});

it("asset que não existe nunca fica guardado no navegador", async () => {
  const missing = await worker.fetch(new Request(`${NEW}/assets/velho.js`), env(404));
  assert.deepEqual([missing.status, missing.headers.get("Cache-Control")], [404, "no-store"]);
  const found = await worker.fetch(new Request(`${NEW}/assets/novo.js`), env());
  assert.match(found.headers.get("Cache-Control"), /immutable/);
});

it("endereços curtos levam à /kwai, à /ler e à /kit-personagens com a origem, num salto só e sem cache", async () => {
  const utm = "utm_source=kwai&utm_medium=video&utm_campaign=endereco-curto";
  const LER = "utm_source=kwai&utm_medium=video&utm_campaign=ler";
  const KIT = "utm_source=kwai&utm_medium=video&utm_campaign=kit";
  for (const [from, query, path = "/kwai"] of [
    ["http://capi.emersonrdsgn.com.br", utm],
    ["https://capi.emersonrdsgn.com.br/", utm],
    ["https://capi.emersonrdsgn.com.br/Kwai/?x=1", `x=1&${utm}`],
    ["https://capi.emersonrdsgn.com.br/assets/a.js", utm],
    ["http://capi.emersonrdsgn.com.br/contar", utm],
    ["https://capi.emersonrdsgn.com.br/?utm_source=teste", "utm_source=teste"],
    ["http://ler.emersonrdsgn.com.br", LER, "/ler"],
    ["https://ler.emersonrdsgn.com.br/Ler/?x=1", `x=1&${LER}`, "/ler"],
    ["https://ler.emersonrdsgn.com.br/?utm_source=teste", "utm_source=teste", "/ler"],
    ["http://kit.emersonrdsgn.com.br", KIT, "/kit-personagens"],
    ["https://kit.emersonrdsgn.com.br/Kit/?x=1", `x=1&${KIT}`, "/kit-personagens"],
    ["https://kit.emersonrdsgn.com.br/?utm_source=teste", "utm_source=teste", "/kit-personagens"],
  ]) {
    const response = await worker.fetch(new Request(from), env());
    assert.deepEqual([response.status, response.headers.get("Location"), response.headers.get("Cache-Control")], [302, `${NEW}${path}?${query}`, "no-store"], from);
  }
});
