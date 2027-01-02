/** npm test: o site de hoje e o site com livros de mentira. */
import assert from "node:assert/strict";
import { existsSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, it } from "node:test";
import { fakeBook, fakeSoon, root, startServer } from "./ficticio.mjs";

const hasFile = (path) => existsSync(join(root, "public", path));
const art = JSON.parse(readFileSync(join(root, "src/data/artes.json"), "utf8"));

async function load(items, options) {
  const server = await startServer(items, options);
  try {
    const site = await server.ssrLoadModule("/src/entry-server.tsx");
    const catalog = await server.ssrLoadModule("/src/data/catalog.ts");
    const problems = site.catalogProblems(hasFile, art);
    let pages = {};
    try {
      pages = Object.fromEntries(site.renderPages().map((page) => [page.path || "home", page]));
    } catch {
      // Catálogo quebrado de propósito: só os problemas interessam.
    }
    return { problems, pages, catalog };
  } finally {
    await server.close();
  }
}

/** Texto visível, sem marcação nem espaço fixo. */
const text = (html) => html.replace(/<!--.*?-->|<[^>]+>/g, "").replace(/\u00a0|&nbsp;/g, " ");
const hrefs = (html) => new Set([...html.matchAll(/<a [^>]*?href="([^"]+)"/g)].map((match) => match[1]));
const FAKE_ART = /imagem faltando: public\/images\/og\/livro-ficticio|arte desatualizada/;

describe("catálogo de hoje", { concurrency: true }, () => {
  it("passa na conferência e mantém os endereços, preços e checkouts", async () => {
    const { problems, pages, catalog } = await load([]);
    assert.deepEqual(problems, []);
    assert.deepEqual(
      Object.keys(pages).sort(),
      [
        "home", "biblioteca-completa", "kit-pedagogico", "kit-personagens", "capivara", "axolote", "squish", "carrinhos",
        "abc", "formas-letras-numeros", "colorir-por-numeros", "amostra-gratis", "ferias-sem-tela", "privacidade", "contato", "kwai", "ler",
        "livros", "volta-as-aulas-capi", "monstrinhos", "vaquinha-peluda", "dino-bebe", "mini-mundo-capi", "gatinho-pao", "oceano-lote", "dragaozinho-gentil", "aventura-no-espaco",
        "historinhas", "historinha-bolo-cenoura", "historinha-lote-medo-agua", "historinha-squish-feira", "historinha-carrinhos-gatinho",
        "historinha-beto-boto", "historinha-dino-escola",
        "kit-livros-novos", "kit-historinhas", "kit-capi", "kit-lote", "kit-dino", "biblioteca-expandida", "kit-primeiras-palavras",
      ].sort(),
    );
    assert.deepEqual(Object.fromEntries(catalog.OFFERS.map((o) => [catalog.checkoutIdFromUrl(o.checkoutUrl), [o.slug, o.priceCents]])), {
      PvDxxPm: ["biblioteca-completa", 4490],
      JDhKajU: ["kit-pedagogico", 2490],
      yBVfRdl: ["kit-personagens", 2990],
      BhxZ6bT: ["capivara", 1290],
      mhGEzvx: ["axolote", 1290],
      TV32bY6: ["squish", 1290],
      VBPhNqp: ["carrinhos", 1290],
      Klv55cT: ["abc", 1290],
      Ihul0im: ["formas-letras-numeros", 1290],
      l2Ky5YC: ["colorir-por-numeros", 1290],
    });
    const home = text(pages.home.html);
    for (const part of ["São 16 livros e 6 historinhas", "Ver a coleção", "350 desenhos", "R$ 90,30", "Economize R$ 45,40", "R$ 6,41 por livro", "R$ 3,63 por PDF", "Comprar a biblioteca"])
      assert.ok(home.includes(part), part);
    assert.match(text(pages["biblioteca-completa"].html), /7 livros da Colorful Little Hands de uma vez: 3 livros pedagógicos e 4 de personagens\./);
  });

  it("home diz o tamanho certo da amostra", async () => {
    const { pages } = await load([]);
    const home = pages.home.html;
    const size = statSync(join(root, "public/amostra-gratis-10-desenhos.pdf")).size / 1e6;
    assert.ok(text(home).includes(`cerca de ${size.toFixed(1).replace(".", ",")} MB`), `o PDF tem ${size.toFixed(2)} MB`);
  });

  it("férias sem tela mostra as 12 páginas do PDF e o botão de baixar", async () => {
    const { pages } = await load([]);
    const html = pages["ferias-sem-tela"].html;
    const list = html.match(/<ul[^>]*clh-sheets[\s\S]*?<\/ul>/)[0];
    const expected = Array.from({ length: 12 }, (_, i) => `/images/paginas/ferias-${String(i + 1).padStart(2, "0")}.webp`);
    assert.deepEqual([...list.matchAll(/<img[^>]*?src="([^"]+)"/g)].map((match) => match[1]), expected);
    for (const src of expected) assert.ok(statSync(join(root, "public", src)).size > 0, src);
    const hero = html.slice(html.indexOf("<main"), html.indexOf('id="paginas-titulo"'));
    assert.match(hero, /<a [^>]*href="\/amostra-ferias-sem-tela\.pdf"[^>]*download/);
  });

  it("toda página leva a todos os livros, kits e biblioteca, e nenhum link interno quebra", async () => {
    const { pages, catalog } = await load([]);
    for (const [path, page] of Object.entries(pages)) {
      const links = hrefs(page.html);
      // A /kwai tem só três ofertas e a /ler, uma, de propósito.
      if (!["kwai", "ler"].includes(path)) for (const offer of catalog.OFFERS) assert.ok(links.has(`/${offer.slug}`), `${path} não leva a ${offer.slug}`);
      for (const link of links) {
        const [target, hash] = link.split("#");
        if (/^(https?|mailto):/.test(link)) continue;
        // PDF da amostra temática é arquivo, não página: confere o arquivo em public/.
        if (target.endsWith(".pdf")) {
          assert.ok(statSync(join(root, "public", target.slice(1))).isFile(), `${path}: ${link} não existe`);
          continue;
        }
        const to = target === "" ? page : pages[target.slice(1) || "home"];
        assert.ok(to, `${path}: ${link} não existe`);
        if (hash) assert.ok(to.html.includes(`id="${hash}"`), `${path}: ${link} sem destino`);
      }
      assert.equal(page.html.match(/<h1/g)?.length, 1, `${path}: um H1`);
    }
  });
});

describe("livro novo", { concurrency: true }, () => {
  it("livro 8 é vendido avulso, sem entrar nos kits nem na biblioteca", async () => {
    const { problems, pages, catalog } = await load([fakeBook(1)]);
    assert.ok(problems.length && problems.every((problem) => FAKE_ART.test(problem)), problems.join("\n"));
    assert.ok(problems.some((problem) => problem.includes("og/home")), "a imagem da home mostra a coleção");

    const home = text(pages.home.html);
    for (const part of ["São 17 livros e 6 historinhas", "a partir de R$ 12,90", "Comprar a biblioteca", "7 livros, R$ 44,90", "de 2 a 8 anos"])
      assert.ok(home.includes(part), part);
    assert.match(pages.home.description, /^17 livros e 6 historinhas .* a partir de R\$ 9,90/);
    // A expandida fala dos 7 livros da Biblioteca Completa, e isso continua verdade.
    for (const page of Object.values(pages).filter((page) => page.path !== "biblioteca-expandida"))
      assert.doesNotMatch(text(page.html) + page.description, /todos os livros da|quer todos os livros|\bos 7 livros(?! que vêm)|Todos:/i, page.path);

    const book = pages["livro-ficticio-1"];
    assert.ok(book.html.includes("https://pay.kiwify.com.br/Teste1"));
    // Todo botão de comprar abre a Kiwify no valor à vista, e não na parcela maior.
    for (const page of Object.values(pages))
      for (const [, href] of page.html.matchAll(/href="(https:\/\/pay\.kiwify[^"]*)"/g)) assert.match(href, /^https:\/\/pay\.kiwify\.com\.br\/\w+\?split=1$/, page.path);
    assert.doesNotMatch(text(book.html), /São mais \d+ livros/, "o kit não traz este livro");
    assert.ok(text(book.html).includes("Outros livros pedagógicos"));
    assert.ok(text(pages["kit-pedagogico"].html).includes("Vendidos à parte, fora do kit"));
    assert.equal(catalog.drawingsOf(catalog.BIBLIOTECA), 350);
    assert.equal(catalog.singlesCents(catalog.BIBLIOTECA), 9030);
    assert.ok(JSON.stringify(book.jsonLd).includes('"price":"14.90"'));
    assert.ok(JSON.stringify(pages.home.jsonLd).includes("/livro-ficticio-1"));
  });

  it("dentro da biblioteca, tudo soma sozinho e volta a dizer todos", async () => {
    const { pages, catalog } = await load([fakeBook(1)], {
      edits: [["const LIBRARY_BOOKS = [", 'const LIBRARY_BOOKS = ["livro-ficticio-1", ']],
      // Sem os livros novos à venda, que não vêm na biblioteca.
      newEdits: [[/checkoutUrl: "https[^"]+"/g, 'checkoutUrl: ""']],
    });
    assert.equal(catalog.LIBRARY_HAS_ALL, true);
    const page = text(pages["biblioteca-completa"].html);
    for (const part of ["Todos os livros da", "os 4 pedagógicos e os 4 de personagens", "390 desenhos", "R$ 105,20", "Economize R$ 60,30", "Comprar os 8 livros"])
      assert.ok(page.includes(part), part);
  });

  it("aguenta 20 livros: tudo no catálogo, menu e rodapé", async () => {
    const { problems, pages, catalog } = await load(Array.from({ length: 13 }, (_, i) => fakeBook(i + 1)));
    assert.ok(problems.every((problem) => FAKE_ART.test(problem)), problems.join("\n"));
    assert.equal(catalog.BOOKS.length, 20);
    const links = hrefs(pages.home.html);
    for (const book of catalog.BOOKS) assert.ok(links.has(`/${book.slug}`), book.slug);
    assert.match(text(pages.home.html), /Ver mais 2 livros pedagógicos/);
  });

  it("em breve aparece no catálogo sem página, preço, compra nem Google", async () => {
    const { problems, pages, catalog } = await load([fakeSoon]);
    assert.deepEqual(problems, []);
    assert.equal(pages["livro-em-breve"], undefined);
    assert.equal(catalog.BOOKS.length, 7);
    assert.match(text(pages.home.html), /Livro Que Vem Aí3 a 6 anosEm breve/);
    assert.ok(!hrefs(pages.home.html).has("/livro-em-breve"));
    assert.ok(!JSON.stringify(Object.values(pages).map((page) => page.jsonLd)).includes("livro-em-breve"));
  });
});

describe("a conferência para o build", { concurrency: true }, () => {
  const cases = [
    ["checkout repetido", [fakeBook(1, { checkoutUrl: "https://pay.kiwify.com.br/PvDxxPm" })], [], /checkout repetido/],
    ["endereço repetido", [fakeBook(1, { slug: "amostra-gratis" })], [], /endereço repetido: amostra-gratis/],
    ["imagem faltando", [fakeBook(1, { cover: "/images/vendas/capa-que-nao-existe" })], [], /imagem faltando: .*capa-que-nao-existe-480\.webp/],
    ["livro sem linha", [fakeBook(1, { line: "nenhuma" })], [], /linha "nenhuma" não existe/],
    ["preço zerado", [fakeBook(1, { priceCents: 0 })], [], /preço inválido/],
    ["número escrito à mão errado", [fakeBook(1, { body: "São 50 desenhos." })], [], /diz 50 desenhos e são 40/],
    ["kit mais caro que os avulsos", [], [["priceCents: 2490", "priceCents: 3990"]], /kit-pedagogico: preço não é menor/],
    ["biblioteca mais barata que um kit", [], [["priceCents: 4490", "priceCents: 2690"]], /biblioteca-completa: custa o mesmo ou menos que kit-personagens/],
    ["livro em breve dentro da biblioteca", [fakeSoon], [["const LIBRARY_BOOKS = [", 'const LIBRARY_BOOKS = ["livro-em-breve", ']], /"livro-em-breve" não existe ou não está à venda/],
  ];
  for (const [name, items, edits, expected] of cases)
    it(name, async () => {
      const { problems } = await load(items, { edits });
      assert.ok(problems.some((problem) => expected.test(problem)), problems.join("\n") || "nenhum problema achado");
    });
});
