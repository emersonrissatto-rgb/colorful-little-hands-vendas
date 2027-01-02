/** Redes e contatos: os endereços certos em todo lugar e nada pessoal publicado. */
import assert from "node:assert/strict";
import { it } from "node:test";
import { startServer } from "./ficticio.mjs";

const server = await startServer();
const site = await server.ssrLoadModule("/src/entry-server.tsx");
const { OUTROS_CONTATOS } = await server.ssrLoadModule("/src/data/contatos.ts");
await server.close();

const pages = site.renderPages();
const REDES = [
  "https://www.instagram.com/colorfullittlehandsbr/",
  "https://www.facebook.com/colorfullittlehandsbr",
  "https://www.tiktok.com/@colorfullittlehandsbr",
  "https://br.pinterest.com/colorfullittlehandsbr/",
  "https://www.kwai.com/@colorfulllhandsbr",
];
/** Uma oferta ou uma decisão por vez: redes sem destaque. */
const DISCRETAS = new Set(["kwai", "ler"]);
const page = (path) => pages.find((item) => item.path === path);

it("o rodapé de toda página traz as 5 redes, em outra aba e com rótulo", () => {
  for (const { path, html } of pages) {
    const nav = html.match(/<nav aria-label="Redes sociais".*?<\/nav>/s)?.[0];
    assert.ok(nav, `/${path}: sem redes`);
    const links = [...nav.matchAll(/<a [^>]*>/g)].map(([tag]) => tag);
    assert.deepEqual(links.map((tag) => tag.match(/href="([^"]+)"/)[1]), REDES, path);
    for (const tag of links) assert.match(tag, /target="_blank" rel="noopener" aria-label="\w+ \(abre em outra aba\)"/, path);
    assert.equal(nav.includes("Siga a"), !DISCRETAS.has(path), `/${path}: nas páginas do Kwai as redes são discretas`);
    assert.equal(html.includes('href="/contato"'), !DISCRETAS.has(path), path);
  }
});

it("home e /contato dizem o que fazer em cada caso", () => {
  for (const path of ["", "contato"]) {
    const { html, noindex } = page(path);
    assert.ok(!noindex);
    for (const part of ["Não recebi o", "ajuda para", "reembolso", "https://ig.me/m/colorfullittlehandsbr", "https://reembolso.kiwify.com.br", "7 dias depois da compra"])
      assert.ok(html.includes(part), `/${path}: ${part}`);
  }
});

it("o Google recebe as 5 redes na organização", () => {
  const organization = page("").jsonLd.find((data) => data["@type"] === "Organization");
  assert.deepEqual(organization.sameAs, REDES);
});

it("nada pessoal: sem e-mail, telefone ou WhatsApp enquanto os campos estão vazios", () => {
  assert.deepEqual(OUTROS_CONTATOS, { email: "", whatsapp: "" });
  for (const { path, html, jsonLd } of pages) assert.doesNotMatch(html + JSON.stringify(jsonLd), /mailto:|tel:|wa\.me|@rissatto/i, path);
});
