/** Presente do 8º dia: nos 10 kits e bibliotecas e na /ler, e em nenhuma outra página. */
import assert from "node:assert/strict";
import { readdirSync } from "node:fs";
import { join } from "node:path";
import { it } from "node:test";
import { root, startServer } from "./ficticio.mjs";

const server = await startServer();
const site = await server.ssrLoadModule("/src/entry-server.tsx");
await server.close();
const pages = site.renderPages();
const text = (html) => html.replace(/<!--.*?-->/g, "").replace(/<[^>]+>/g, " ").replace(/\u00a0|&nbsp;/g, " ").replace(/\s+/g, " ");
const WITH = ["kit-capi", "kit-lote", "kit-dino", "kit-historinhas", "kit-livros-novos", "kit-primeiras-palavras", "ler", "kit-personagens", "kit-pedagogico", "biblioteca-completa", "biblioteca-expandida"];

it("só os kits, as bibliotecas e a /ler anunciam", () => {
  const found = pages.filter((page) => /Caixinha|8º/.test(page.html + JSON.stringify(page.jsonLd))).map((page) => page.path);
  assert.deepEqual(found.sort(), [...WITH].sort());
});

it("um bloco, depois do preço e do botão, e uma dúvida que libera os livros na hora", () => {
  for (const path of WITH) {
    const { html } = pages.find((page) => page.path === path);
    assert.equal(html.split('class="clh-bonus"').length, 2, path);
    const before = html.slice(0, html.indexOf('class="clh-bonus"'));
    assert.ok(before.includes("clh-price") && before.includes("pay.kiwify"), path);
    const copy = text(html);
    assert.ok(copy.includes("Presente no 8º dia: Caixinha de brincadeiras"), path);
    assert.ok(copy.includes("Aparece na sua área de compras 8 dias depois da compra."), path);
    const answer = copy.match(/O que é o presente do 8º dia\?(.*?)pagamento é confirmado\./)?.[1];
    assert.match(answer, /sem custo\. .* (são liberados|são liberadas|é liberado) na hora/, path);
    assert.doesNotMatch(answer, /R\$|reembolso|garantia/, path);
  }
});

it("o presente não é produto para o Google e o PDF não está no site", () => {
  for (const page of pages)
    for (const item of page.jsonLd.filter((data) => data["@type"] !== "FAQPage"))
      assert.doesNotMatch(JSON.stringify(item), /Caixinha/, page.path);
  const files = readdirSync(join(root, "public"), { recursive: true }).map(String);
  // Só as duas amostras grátis podem ficar em link aberto; PDF pago, nunca.
  assert.deepEqual(files.filter((file) => file.endsWith(".pdf")).sort(), ["amostra-ferias-sem-tela.pdf", "amostra-gratis-10-desenhos.pdf"]);
});
