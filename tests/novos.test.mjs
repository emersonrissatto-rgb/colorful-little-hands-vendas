/** Livros novos, historinhas e kits novos: em breve, à venda e fora do site. */
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, it } from "node:test";
import { root, startServer } from "./ficticio.mjs";

const hasFile = (path) => existsSync(join(root, "public", path));
const art = JSON.parse(readFileSync(join(root, "src/data/artes.json"), "utf8"));
const text = (html) => html.replace(/<!--.*?-->|<[^>]+>/g, "").replace(/\u00a0|&nbsp;/g, " ");

async function load(newEdits = []) {
  const server = await startServer([], { newEdits });
  try {
    const site = await server.ssrLoadModule("/src/entry-server.tsx");
    const news = await server.ssrLoadModule("/src/data/lancamentos.ts");
    const pages = Object.fromEntries(site.renderPages().map((page) => [page.path || "home", page]));
    return { problems: site.catalogProblems(hasFile, art), pages, news };
  } finally {
    await server.close();
  }
}

/** Cola um link de mentira no produto, como o dono fará com o de verdade. */
const sell = (slug, code) => [new RegExp(`(slug: "${slug}",[^]*?checkoutUrl: )"[^"]*"`), `$1"https://pay.kiwify.com.br/${code}"`];
/** Tira o link do produto: volta a ser "Em breve". */
const unsell = (slug) => [new RegExp(`(slug: "${slug}",[^]*?checkoutUrl: )"[^"]*"`), '$1""'];
const hide = (slug) => [new RegExp(`(slug: "${slug}",[^]*?publicado: )true`), "$1false"];

/** Produtos novos já à venda, com o código da Kiwify de cada um. Novo lote: acrescentar aqui. */
const ON_SALE = {
  "volta-as-aulas-capi": "8o7ZnR5",
  "mini-mundo-capi": "a23bdMD",
  monstrinhos: "yVtRuOa",
  "vaquinha-peluda": "lgRsVZh",
  "dino-bebe": "KTe0kfq",
  "gatinho-pao": "0L6iuiU",
  "oceano-lote": "lDxnQya",
  "dragaozinho-gentil": "9hLeTsu",
  "historinha-bolo-cenoura": "nlC57e5",
  "historinha-lote-medo-agua": "TljqQ29",
  "historinha-squish-feira": "ysMF6p0",
  "historinha-carrinhos-gatinho": "7U2s7Hd",
  "historinha-beto-boto": "9M5inJ5",
  "historinha-dino-escola": "XJzp215",
  "kit-capi": "RqxPiab",
  "kit-lote": "vH6zegs",
  "kit-dino": "MHINQUm",
  "kit-historinhas": "4NVuHs0",
  "kit-livros-novos": "EeSZ4qf",
  "biblioteca-expandida": "74azNRD",
  "kit-primeiras-palavras": "6RabIR9",
  "aventura-no-espaco": "zbqT3zU",
};

describe("livros novos", { concurrency: true }, () => {
  it("preços, somas e conteúdo combinados", async () => {
    const { problems, news } = await load();
    assert.deepEqual(problems, []);
    assert.equal(news.itemsOfGroup("livros").length, 9);
    assert.equal(news.itemsOfGroup("historinhas").length, 6);
    for (const item of news.NEW_ITEMS) assert.deepEqual([item.priceCents, item.units], item.group === "livros" ? [1290, 50] : [990, 15], item.slug);
    assert.deepEqual(Object.fromEntries(news.NEW_KITS.map((kit) => [kit.slug, [kit.itemSlugs.length, news.newSinglesCents(kit), kit.priceCents]])), {
      "kit-livros-novos": [9, 11610, 4990],
      "kit-historinhas": [6, 5940, 2990],
      "kit-capi": [3, 3570, 1990],
      "kit-lote": [2, 2280, 1490],
      "kit-dino": [2, 2280, 1490],
      "biblioteca-expandida": [22, 26580, 7990],
    });
  });

  it("todo título mostra três páginas de dentro, só dele e com texto próprio", async () => {
    const { pages, news } = await load();
    for (const item of news.NEW_ITEMS) {
      const { html } = pages[item.slug];
      const inside = html.slice(html.indexOf('id="por-dentro"'));
      assert.match(text(inside), new RegExp(item.group === "livros" ? "Por dentro do livro" : "Por dentro da historinha"), item.slug);
      assert.deepEqual(item.pages.map((page) => page.src), [1, 2, 3].map((n) => `/images/paginas/${item.slug}-${n}.webp`));
      for (const page of item.pages) assert.ok(html.includes(`src="${page.src}"`), page.src);
    }
    const alts = news.NEW_ITEMS.flatMap((item) => item.pages.map((page) => page.alt));
    assert.equal(new Set(alts).size, 45);
  });

  it("em breve: sem link da Kiwify próprio, sem oferta no Google e com a amostra ao lado", async () => {
    // Hoje está tudo à venda: tira o link de dois livros e de dois kits.
    const { pages, news } = await load(["aventura-no-espaco", "dino-bebe", "kit-dino", "kit-livros-novos"].map(unsell));
    const soon = news.NEW_OFFERS.filter((offer) => news.isSoon(offer));
    assert.deepEqual(soon.map((offer) => offer.slug).sort(), ["aventura-no-espaco", "dino-bebe", "kit-dino", "kit-livros-novos"]);
    for (const offer of soon) {
      const page = pages[offer.slug];
      const hero = page.html.slice(page.html.indexOf("clh-hero "), page.html.indexOf("</section>"));
      assert.match(hero, /href="#checkout-em-breve" role="link" aria-disabled="true"/, offer.slug);
      assert.ok(hero.includes('href="/amostra-gratis"') && !hero.includes("pay.kiwify"), offer.slug);
      assert.equal(page.html.match(/id="checkout-em-breve"/g).length, 1, offer.slug);
      assert.equal(page.product, undefined, offer.slug);
      assert.doesNotMatch(JSON.stringify(page.jsonLd), /"Offer"|InStock|"price"|"Product"/, offer.slug);
    }
  });

  it("livro sem venda avulsa: leva ao kit e fica fora da soma; com link, volta à soma", async () => {
    const [now, later] = await Promise.all([load([unsell("aventura-no-espaco")]), load()]);
    const { html, jsonLd } = now.pages["aventura-no-espaco"];
    const hero = html.slice(html.indexOf("clh-hero "), html.indexOf("</section>"));
    assert.match(text(hero), /Ver o Kit Livros Novos.*Já disponível dentro do Kit Livros Novos: 9 livros \(450 desenhos\) por R\$ 49,90\. Ainda não é vendido avulso/);
    assert.ok(hero.includes('href="/kit-livros-novos"') && !hero.includes("Em breve") && !text(hero).includes("12,90"));
    assert.doesNotMatch(JSON.stringify(jsonLd), /"Offer"/);
    for (const page of Object.values(now.pages)) assert.doesNotMatch(page.html + page.title + page.description + page.imageAlt + JSON.stringify(page.jsonLd), /Robozinho no Espaço|robozinho-espaco/, page.path);
    for (const [slug, sum, saving, where] of [["kit-livros-novos", "103,20", "53,30", "no kit"], ["biblioteca-expandida", "252,90", "173,00", "na biblioteca"]])
      for (const path of [slug, "home"]) {
        const page = text(now.pages[path].html);
        for (const part of [`Soma dos livros avulsos: R$ ${sum}`, `Economia de R$ ${saving}`, `Aventura no Espaço vem junto ${where}, sem entrar na soma.`]) assert.ok(page.includes(part), `${path}: ${part}`);
      }
    for (const page of Object.values(now.pages)) assert.doesNotMatch(text(page.html) + JSON.stringify(page.jsonLd), /116,10|265,80|66,20|185,90/, page.path);

    // Ganhou link: volta à soma e o aviso some, sem mexer em mais nada.
    assert.match(text(later.pages["kit-livros-novos"].html), /R\$ 116,10.*Economia de R\$ 66,20/);
    assert.match(text(later.pages["biblioteca-expandida"].html), /R\$ 265,80.*Economia de R\$ 185,90/);
    // E hoje está tudo à venda: nenhuma página fala em "Em breve" nem em "Só em kit".
    for (const page of Object.values(later.pages))
      assert.doesNotMatch(page.html, /sem entrar na.soma|vendido.avulso\.|Só em kit|vem só em pacotes|em breve/i, page.path);
  });

  it("à venda: link próprio, oferta no Google e Comprar também nos cartões; o resto continua em breve", async () => {
    const { pages, news } = await load();
    assert.deepEqual(Object.fromEntries(news.NEW_OFFERS.filter(news.isOnSale).map((offer) => [offer.slug, offer.checkoutUrl.split("/").pop()])), ON_SALE);
    for (const [slug, code] of Object.entries(ON_SALE)) {
      const page = pages[slug];
      const item = news.NEW_OFFERS.find((other) => other.slug === slug);
      // Livro: no grupo e nos kits dele. Kit: na página de cada livro que ele traz. Expandida: na home.
      const shown = slug === "biblioteca-expandida" ? [""] : item.kind === "activities" ? ["", "kit-pedagogico"] : item.kind === "new-kit" ? item.itemSlugs : [item.group, ...news.NEW_KITS.filter((kit) => kit.itemSlugs.includes(slug)).map((kit) => kit.slug)];
      const hero = page.html.slice(page.html.indexOf("clh-hero "), page.html.indexOf("</section>"));
      assert.ok(hero.includes(`https://pay.kiwify.com.br/${code}?split=1`) && !hero.includes("checkout-em-breve"), slug);
      assert.doesNotMatch(text(page.html), /Ainda não está à venda|Já posso comprar\?/, slug);
      assert.match(JSON.stringify(page.jsonLd), new RegExp(`"Product".*"Offer".*"price":"${(item.priceCents / 100).toFixed(2)}".*InStock`), slug);
      assert.equal(page.product["product:retailer_item_id"], code);
      // Em qualquer página, o cartão do livro vende: nunca "Em breve".
      for (const { path, html } of Object.values(pages)) {
        assert.ok(!html.includes(`aria-label="Em breve: ${item.title}"`), `${path}: ${slug}`);
        if (shown.includes(path)) assert.ok(html.includes(code), `${path}: ${slug}`);
      }
    }
  });

  it("com o link, o livro fica à venda sozinho; o kit ainda sem link continua em breve", async () => {
    const { problems, pages } = await load([sell("dino-bebe", "TesteDino"), unsell("biblioteca-expandida"), unsell("aventura-no-espaco")]);
    assert.deepEqual(problems, []);
    const page = pages["dino-bebe"];
    assert.ok(page.html.includes("https://pay.kiwify.com.br/TesteDino?split=1"));
    assert.match(JSON.stringify(page.jsonLd), /"price":"12.90".*InStock/);
    assert.equal(page.product["product:retailer_item_id"], "TesteDino");
    assert.ok(!page.html.includes("checkout-em-breve"), "sem vizinho em breve, sem aviso");
    for (const slug of ["dragaozinho-gentil", "livros", "kit-livros-novos"]) {
      assert.ok(text(pages[slug].html).includes("Só em kit"), slug);
      assert.ok(!pages[slug].html.includes("checkout-em-breve"), `${slug}: Aventura no Espaço vem em kit, não está "Em breve"`);
    }
    assert.doesNotMatch(JSON.stringify(pages["biblioteca-expandida"].jsonLd), /"Offer"/);
    assert.match(pages["biblioteca-expandida"].html, /aria-label="Em breve: Biblioteca Completa Expandida"/);
    // A biblioteca de hoje deixa de ter todos os livros à venda, e o site para de dizer isso.
    assert.doesNotMatch(text(pages["biblioteca-completa"].html), /Todos os livros da/);
  });

  it("fora do site: some com os kits que o trazem", async () => {
    const { pages } = await load([hide("dino-bebe")]);
    for (const slug of ["dino-bebe", "kit-dino", "kit-livros-novos", "biblioteca-expandida"]) {
      assert.equal(pages[slug], undefined, slug);
      for (const page of Object.values(pages)) {
        assert.ok(!page.html.includes(`href="/${slug}"`), `${page.path} leva a ${slug}`);
        assert.ok(!JSON.stringify(page.jsonLd).includes(`/${slug}"`), `${page.path}: ${slug} no JSON-LD`);
      }
    }
    assert.match(text(pages.home.html), /8 livros novos/);
  });

  it("a conferência recusa link repetido ou de outro lugar", async () => {
    const [repeated, other] = await Promise.all([load([sell("dino-bebe", "PvDxxPm")]), load([[/checkoutUrl: "[^"]*"/, 'checkoutUrl: "https://exemplo.com/x"']])]);
    assert.ok(repeated.problems.some((problem) => /checkout repetido/.test(problem)));
    assert.ok(other.problems.some((problem) => /link da Kiwify inválido/.test(problem)));
  });
});
