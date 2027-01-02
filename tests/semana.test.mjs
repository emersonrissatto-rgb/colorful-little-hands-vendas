/** Home com a coleção de hoje: hierarquia das ofertas e kit da semana com o relógio simulado. */
import assert from "node:assert/strict";
import { after, before, describe, it, mock } from "node:test";
import { startServer } from "./ficticio.mjs";

const text = (html) => html.replace(/<!--.*?-->|<[^>]+>/g, " ").replace(/\u00a0|&nbsp;/g, " ").replace(/\s+/g, " ");
const names = (html) => [...html.matchAll(/<h3><a [^>]*>([^<]+)/g)].map((match) => match[1].replace(/\u00a0/g, " "));

describe("home e kit da semana", () => {
  let server, site, semana;
  before(async () => {
    server = await startServer();
    site = await server.ssrLoadModule("/src/entry-server.tsx");
    semana = await server.ssrLoadModule("/src/data/semana.ts");
  });
  after(() => server.close());

  /** A home como sai em um instante, com fuso de Brasília. */
  function homeAt(when) {
    mock.timers.enable({ apis: ["Date"], now: new Date(when) });
    try {
      const { html } = site.renderPages().find((page) => page.path === "");
      const at = (id) => html.indexOf(`id="${id}"`);
      return { html, at, week: html.slice(at("kits"), at("outros-kits-titulo")), others: html.slice(at("outros-kits-titulo"), at("bibliotecas")) };
    } finally {
      mock.timers.reset();
    }
  }

  const PERSONAGENS = ["Kit Personagens", "Férias sem tela", "yBVfRdl", "R$ 29,90"];
  const CAPI = ["Kit Capi Completo", "Uma semana com a Capi", "RqxPiab", "R$ 19,90"];
  const PEDAGOGICO = ["Kit Pedagógico", "Letras e números, colorindo", "JDhKajU", "R$ 24,90"];
  const PALAVRAS = ["Primeiras palavras com a Capi", "Vogais, sílabas e leitura", "6RabIR9", "R$ 24,90"];
  const DINO = ["Kit Dino Completo", "O primeiro dia de escola do Dino Bebê", "MHINQUm", "R$ 14,90"];

  for (const [when, [kit, phrase, code, price]] of [
    ["2027-01-01T12:00:00-03:00", PERSONAGENS],
    ["2027-01-02T00:00:00-03:00", PERSONAGENS],
    ["2027-01-10T23:59:59-03:00", PERSONAGENS],
    ["2027-01-11T00:00:00-03:00", CAPI],
    ["2027-01-17T23:59:59-03:00", CAPI],
    ["2027-01-18T00:00:00-03:00", PALAVRAS],
    ["2027-01-24T23:59:59-03:00", PALAVRAS],
    ["2027-01-25T00:00:00-03:00", DINO],
    ["2027-01-31T23:59:59-03:00", DINO],
    ["2027-02-01T00:00:00-03:00", PEDAGOGICO],
    ["2027-07-15T12:00:00-03:00", PEDAGOGICO],
  ])
    it(`${when.slice(0, 16)}: ${kit}`, () => {
      const { week, others } = homeAt(when);
      assert.deepEqual(names(week), [kit]);
      for (const part of [phrase, price]) assert.ok(text(week).includes(part), part);
      assert.ok(week.includes(`https://pay.kiwify.com.br/${code}?split=1`));
      assert.equal(names(others).length, 7);
      assert.ok(!names(others).includes(kit), "o kit da semana não se repete embaixo");
    });

  it("um caminho por momento: amostra, kit da semana, outros kits e bibliotecas por último", () => {
    const { html, at, others } = homeAt("2027-01-05T12:00:00-03:00");
    const order = ["titulo", "amostra", "kits", "outros-kits-titulo", "bibliotecas", "livros", "duvidas"].map(at);
    assert.ok(order.every((place, i) => place > 0 && (i === 0 || place > order[i - 1])), String(order));
    assert.equal((text(others).match(/Para quem (?!gostou)/g) ?? []).length, 7, "cada kit diz para quem é");
    const libraries = text(html.slice(at("bibliotecas"), at("livros")));
    assert.match(libraries, /mais 15 PDFs, por R\$ 35,00 de diferença.*Biblioteca Completa.*R\$ 44,90.*Os mesmos 7 livros, mais 9 livros novos e 6 historinhas.*R\$ 79,90/);
    for (const id of ["oferta", "biblioteca", "pedagogicos", "personagens"]) assert.ok(at(id) > 0, `#${id} continua valendo`);
  });

  it("a home fala da coleção inteira, no texto, na descrição e no JSON-LD", () => {
    const home = site.renderPages().find((page) => page.path === "");
    const visible = text(home.html);
    assert.match(visible, /São 16 livros e 6 historinhas em PDF/);
    assert.match(home.description, /^16 livros e 6 historinhas .* a partir de R\$ 9,90 e kits a partir de R\$ 14,90/);
    assert.ok(home.description.length <= 160, String(home.description.length));
    assert.match(home.imageAlt, /16 livros e 6 historinhas/);
    assert.doesNotMatch(visible + home.description, /São 7 livros|Ver os 7 livros|Melhor custo por livro|[Úú]ltimas|só hoje|corra/);
    const list = home.jsonLd.find((item) => item["@type"] === "ItemList").itemListElement;
    assert.equal(list.length, 32, "10 ofertas de antes e 22 novas");
    const faq = JSON.stringify(home.jsonLd.find((item) => item["@type"] === "FAQPage"));
    assert.match(faq, /diferença entre as duas bibliotecas.*7 livros e custa R\$ 44,90.*22 PDFs e custa R\$ 79,90/);
  });

  it("a conferência do build recusa kit errado ou data fora de ordem", () => {
    assert.deepEqual(semana.problemasDaSemana(), []);
    semana.KIT_DA_SEMANA.push({ de: "2027-01-05", kit: "kit-que-nao-existe", frase: "x" });
    try {
      const problems = semana.problemasDaSemana().join("\n");
      assert.match(problems, /kit-que-nao-existe não existe/);
      assert.match(problems, /2027-01-05 fora de ordem/);
    } finally {
      semana.KIT_DA_SEMANA.pop();
    }
  });
});
