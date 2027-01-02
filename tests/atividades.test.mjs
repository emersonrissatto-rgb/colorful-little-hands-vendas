/** Kit "Primeiras palavras com a Capi": em breve e, só com o link colado, à venda em todo lugar. */
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { root, startServer } from "./ficticio.mjs";

const SLUG = "kit-primeiras-palavras";
const text = (html) => html.replace(/<!--.*?-->/g, "").replace(/<[^>]+>/g, " ").replace(/\u00a0|&nbsp;/g, " ").replace(/\s+/g, " ");
const art = JSON.parse(readFileSync(join(root, "src/data/artes.json"), "utf8"));

async function load(link) {
  const server = await startServer([], { activityEdits: [[/checkoutUrl: "[^"]*"/, `checkoutUrl: "${link}"`]] });
  try {
    const site = await server.ssrLoadModule("/src/entry-server.tsx");
    const semana = await server.ssrLoadModule("/src/data/semana.ts");
    const { OFERTAS, PAGINAS } = await server.ssrLoadModule("/src/data/medicao.ts");
    return {
      problems: site.catalogProblems((path) => existsSync(join(root, "public", path)), art),
      pages: Object.fromEntries(site.renderPages().map((page) => [page.path, page])),
      week: (day) => semana.kitDaLinha(semana.linhaDaSemana(Date.parse(`${day}T12:00:00-03:00`))),
      OFERTAS,
      PAGINAS,
    };
  } finally {
    await server.close();
  }
}

describe("kit de atividades", { concurrency: true }, () => {
  it("conteúdo certo, sem preço riscado, economia nem promessa", async () => {
    const { pages, problems } = await load("");
    assert.deepEqual(problems, []);
    const { html, jsonLd, description } = pages[SLUG];
    const main = text(html.slice(html.indexOf("<main"), html.indexOf('id="mais-titulo"')));
    for (const part of ["R$ 24,90", "106 páginas", "100 atividades", "5 a 7 anos", "Atividades 1 a 20.", "Atividades 21 a 72. B, C, D, F, G, L, M, N, P, R, S, T e V.", "Atividades 73 a 90.", "Atividades 91 a 100.", "Guia de uso e respostas"])
      assert.ok(main.includes(part), part);
    assert.doesNotMatch(main, /Economi|avulsos|Soma dos/);
    assert.ok(!html.slice(html.indexOf("clh-hero "), html.indexOf("</section>")).includes("<s>"));
    assert.match(text(html), /CE, CI, GE e GI não entram/);
    assert.doesNotMatch(text(html) + description + JSON.stringify(jsonLd), /alfabetiz|BNCC|método|garantimos|aprende a ler/i);
    assert.ok(html.includes('href="/kit-pedagogico"'));
    for (let i = 1; i <= 5; i++) assert.ok(html.includes(`/images/paginas/${SLUG}-${i}.webp`));
    assert.ok(!readdirSync(join(root, "public")).some((file) => /palavras.*\.pdf/i.test(file)), "o PDF não vai para o site");
  });

  it("em breve: sem compra, sem oferta, e o pedagógico segue na semana de 18/01", async () => {
    const { pages, week, OFERTAS, PAGINAS } = await load("");
    assert.match(pages[SLUG].html, /aria-label="Em breve: Primeiras palavras com a Capi"/);
    assert.doesNotMatch(JSON.stringify(pages[SLUG].jsonLd), /"Offer"/);
    assert.equal(pages[SLUG].html.match(/id="checkout-em-breve"/g).length, 1);
    assert.equal(pages[""].html.match(/id="checkout-em-breve"/g).length, 1, "a home explica o Em breve uma vez");
    assert.equal(week("2027-01-20").kit.slug, "kit-pedagogico");
    assert.ok(PAGINAS.has(SLUG) && !OFERTAS.has(SLUG));
    for (const page of Object.values(pages)) if (!["kwai", "ler"].includes(page.path)) assert.ok(page.html.includes(`href="/${SLUG}"`), page.path);
  });

  it("só com o link: à venda na página, na home, no pedagógico, na contagem e na semana de 18/01", async () => {
    const { pages, problems, week, OFERTAS } = await load("https://pay.kiwify.com.br/TestePP");
    assert.deepEqual(problems, []);
    for (const path of [SLUG, "", "kit-pedagogico"]) assert.ok(pages[path].html.includes("https://pay.kiwify.com.br/TestePP?split=1"), path);
    assert.match(JSON.stringify(pages[SLUG].jsonLd), /"Product".*"price":"24.90".*InStock/);
    for (const path of [SLUG, ""]) assert.ok(!pages[path].html.includes("checkout-em-breve"), path);
    assert.ok(OFERTAS.has(SLUG));
    assert.deepEqual(["2027-01-17", "2027-01-18", "2027-01-24", "2027-01-25", "2027-02-01"].map((day) => week(day).kit.slug), ["kit-capi", SLUG, SLUG, "kit-dino", "kit-pedagogico"]);
  });
});
