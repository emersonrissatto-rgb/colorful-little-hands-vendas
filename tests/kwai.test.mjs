/** Página /kwai e contagem de totais, com o SQL de verdade (SQLite, como o D1). */
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { DatabaseSync } from "node:sqlite";
import { it } from "node:test";
import { root, startServer } from "./ficticio.mjs";

const server = await startServer();
const site = await server.ssrLoadModule("/src/entry-server.tsx");
const { default: worker } = await server.ssrLoadModule("/src/worker.ts");
const { PAGINAS, OFERTAS } = await server.ssrLoadModule("/src/data/medicao.ts");
const { originOf, ORIGENS } = await server.ssrLoadModule("/src/lib/origem.ts");
const { deviceOf } = await server.ssrLoadModule("/src/contador.ts");
await server.close();

const pages = site.renderPages();
const text = (html) => html.replace(/<!--.*?-->|<[^>]+>/g, "").replace(/\u00a0|&nbsp;/g, " ");
const HOST = "https://colorfullittlehands.emersonrdsgn.com.br";
const PHONE = "Mozilla/5.0 (Linux; Android 13; CUBOT P80) AppleWebKit/537.36 Chrome/120.0 Mobile Safari/537.36";

function database() {
  const db = new DatabaseSync(":memory:");
  db.exec(readFileSync(join(root, "migrations/0001_totais.sql"), "utf8"));
  return {
    rows: () => db.prepare("SELECT * FROM totais ORDER BY evento, oferta").all().map((row) => ({ ...row })),
    prepare: (sql) => ({ bind: (...values) => ({ run: async () => db.prepare(sql).run(...values) }) }),
  };
}

const VISIT = { evento: "visita", pagina: "kwai", origem: "kwai", oferta: "" };
function send(db, body, { headers = {}, method = "POST" } = {}) {
  const request = new Request(`${HOST}/contar`, {
    method,
    headers: { Origin: HOST, "User-Agent": PHONE, ...headers },
    body: method === "POST" ? (typeof body === "string" ? body : JSON.stringify(body)) : undefined,
  });
  return worker.fetch(request, { CONTAGEM: db, ASSETS: { fetch: async () => new Response("ok") } });
}

it("/kwai: amostra primeiro, três ofertas, um link para o resto e fora do Google", () => {
  const page = pages.find((item) => item.path === "kwai");
  assert.equal(page.noindex, true);
  assert.deepEqual(pages.filter((item) => item.noindex).map((item) => item.path), ["kwai", "ler"]);
  const checkouts = [...page.html.matchAll(/href="(https:\/\/pay\.kiwify[^"]+)"/g)].map((match) => match[1]);
  assert.deepEqual(checkouts, ["https://pay.kiwify.com.br/JDhKajU?split=1", "https://pay.kiwify.com.br/yBVfRdl?split=1", "https://pay.kiwify.com.br/8o7ZnR5?split=1"]);
  assert.ok(page.html.indexOf('name="EMAIL"') < page.html.indexOf("pay.kiwify"));
  const internal = [...page.html.matchAll(/<a [^>]*?href="(\/[^"]*)"/g)].map((match) => match[1]);
  assert.deepEqual([...new Set(internal)].sort(), ["/#livros", "/privacidade"]);
  assert.ok(page.html.indexOf('name="EMAIL"') < page.html.indexOf('href="#kits"') && page.html.includes('<section id="kits"'));
  const copy = text(page.html);
  for (const part of ["Quero 10 desenhos grátis", "150 desenhos em 3 livros", "R$ 24,90", "200 desenhos em 4 livros", "R$ 51,60", "R$ 29,90", "Economize R$ 21,70", "R$ 12,90", "não são livros físicos", "7 dias de garantia", "Pix, cartão ou boleto"])
    assert.ok(copy.includes(part), part);
  assert.doesNotMatch(copy, /só hoje|últimas|corra|depoimento|restam|acaba em/i);
  assert.match(text(pages.find((item) => item.path === "privacidade").html), /sem cookies e sem guardar nada que identifique você/);
});

it("a lista de páginas da contagem é a mesma do site", () => {
  assert.deepEqual([...PAGINAS].sort(), pages.map((page) => page.path).sort());
});

it("origem em grupos: utm_source manda, depois o site de onde veio", () => {
  const host = new URL(HOST).hostname;
  for (const [search, referrer, expected] of [
    ["?utm_source=kwai", "https://www.instagram.com/", "kwai"],
    ["?utm_source=kwai&utm_medium=video&utm_campaign=endereco-curto", "", "kwai/video/endereco-curto"],
    ["?utm_source=kwai&utm_medium=video&utm_campaign=ler", "", "kwai/video/ler"],
    ["?utm_source=kwai&utm_medium=video&utm_campaign=kit", "", "kwai/video/kit"],
    ["?utm_source=teste&utm_medium=video&utm_campaign=kit", "", "teste"],
    ["?utm_source=kwai&utm_medium=social&utm_campaign=perfil", "", "kwai"],
    ["?utm_source=IG", "", "instagram"],
    ["?utm_source=teste", "", "teste"],
    ["?utm_source=maria@exemplo.com", "", "outra-campanha"],
    ["", "https://l.instagram.com/?u=x", "instagram"],
    ["", "android-app://com.kwai.video/", "kwai"],
    ["", "https://www.google.com.br/", "google"],
    ["", "https://br.search.yahoo.com/", "busca"],
    ["", `${HOST}/abc`, "site"],
    ["", "https://exemplo.com/x", "outro-site"],
    ["", "", "direto"],
  ]) {
    assert.equal(originOf(search, referrer, host), expected, `${search} ${referrer}`);
    assert.ok(ORIGENS.includes(expected));
  }
});

it("aparelho", () => {
  assert.equal(deviceOf(PHONE), "celular");
  assert.equal(deviceOf("Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) Mobile/15E148"), "celular");
  assert.equal(deviceOf("Mozilla/5.0 (Linux; Android 13; SM-X200) Chrome/120.0 Safari/537.36"), "tablet");
  assert.equal(deviceOf("Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/120.0"), "computador");
});

it("soma os totais e não guarda nada da pessoa", async () => {
  const db = database();
  const headers = { "CF-Connecting-IP": "203.0.113.9" };
  for (const body of [VISIT, VISIT, { ...VISIT, evento: "amostra" }, { ...VISIT, evento: "checkout", oferta: "kit-pedagogico" }]) {
    const response = await send(db, body, { headers });
    assert.deepEqual([response.status, response.headers.get("Set-Cookie")], [204, null]);
  }
  const rows = db.rows();
  assert.deepEqual(rows.map((row) => [row.evento, row.oferta, row.total]), [["amostra", "", 1], ["checkout", "kit-pedagogico", 1], ["visita", "", 2]]);
  assert.deepEqual(Object.keys(rows[0]), ["dia", "evento", "pagina", "origem", "aparelho", "oferta", "total"]);
  assert.match(rows[0].dia, /^\d{4}-\d{2}-\d{2}$/);
  assert.doesNotMatch(JSON.stringify(rows), /203\.0\.113|CUBOT|Mozilla/);
});

it("recusa o que está fora das listas, corpo grande, outro site e robô", async () => {
  const db = database();
  for (const [name, status, body, options] of [
    ["evento", 400, { ...VISIT, evento: "compra" }],
    ["página", 400, { ...VISIT, pagina: "inventada" }],
    ["origem", 400, { ...VISIT, origem: "x".repeat(20) }],
    ["oferta em visita", 400, { ...VISIT, oferta: "abc" }],
    ["oferta inexistente", 400, { ...VISIT, evento: "checkout", oferta: "nada" }],
    ["checkout sem oferta", 400, { ...VISIT, evento: "checkout" }],
    ["amostra em página sem formulário", 400, { ...VISIT, evento: "amostra", pagina: "abc" }],
    ["valor que não é texto", 400, { ...VISIT, pagina: ["kwai"] }],
    ["JSON quebrado", 400, "{"],
    ["null", 400, "null"],
    ["corpo grande", 400, JSON.stringify({ ...VISIT, extra: "x".repeat(400) })],
    ["outro site", 403, VISIT, { headers: { Origin: "https://exemplo.com" } }],
    ["sem Origin válido", 403, VISIT, { headers: { Origin: "null" } }],
    ["GET", 405, null, { method: "GET" }],
    ["robô", 204, VISIT, { headers: { "User-Agent": "Mozilla/5.0 (compatible; Googlebot/2.1)" } }],
    ["navegador automático", 204, VISIT, { headers: { "User-Agent": "Mozilla/5.0 HeadlessChrome/140.0" } }],
  ])
    assert.equal((await send(db, body, options)).status, status, name);
  assert.deepEqual(db.rows(), []);
  assert.ok(OFERTAS.has("volta-as-aulas-capi") && OFERTAS.has("kit-personagens"));
  for (const slug of ["kit-capi", "kit-lote", "kit-dino", "kit-historinhas", "kit-livros-novos", "biblioteca-expandida", "kit-primeiras-palavras"]) assert.ok(OFERTAS.has(slug), slug);
  assert.ok(OFERTAS.has("aventura-no-espaco"));
});

it("sem a base, ou com erro nela, o site continua normal", async () => {
  assert.equal((await send(undefined, VISIT)).status, 204);
  const original = console.error;
  console.error = () => {};
  try {
    const broken = { prepare: () => ({ bind: () => ({ run: async () => { throw new Error("limite"); } }) }) };
    assert.equal((await send(broken, VISIT)).status, 204);
  } finally {
    console.error = original;
  }
});
