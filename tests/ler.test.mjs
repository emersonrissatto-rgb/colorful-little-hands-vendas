/** Página /ler: o desafio, uma oferta só e nenhuma promessa de alfabetizar. */
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { it } from "node:test";
import { root, startServer } from "./ficticio.mjs";

const server = await startServer();
const site = await server.ssrLoadModule("/src/entry-server.tsx");
await server.close();
const page = site.renderPages().find((item) => item.path === "ler");
const copy = page.html.replace(/<!--.*?-->/g, "").replace(/<[^>]+>/g, " ").replace(/\u00a0|&nbsp;/g, " ").replace(/\s+/g, " ");

it("uma oferta só, sem menu, fora do Google", () => {
  assert.equal(page.noindex, true);
  const checkouts = new Set([...page.html.matchAll(/href="(https:\/\/pay\.kiwify[^"]+)"/g)].map((match) => match[1]));
  assert.deepEqual([...checkouts], ["https://pay.kiwify.com.br/6RabIR9?split=1"]);
  const internal = new Set([...page.html.matchAll(/<a [^>]*?href="(\/[^"]*)"/g)].map((match) => match[1]));
  assert.deepEqual([...internal].sort(), ["/amostra-gratis", "/privacidade"]);
});

it("o HTML sem JavaScript já mostra a atividade e a compra logo depois", () => {
  for (const name of ["sol", "lua", "bolo"]) {
    assert.ok(page.html.includes(`/images/ler/${name}.webp`), name);
    assert.ok(existsSync(join(root, `public/images/ler/${name}.webp`)), name);
  }
  const quiz = page.html.slice(page.html.indexOf("clh-desafio"), page.html.indexOf("clh-ler-buy"));
  assert.ok(!quiz.includes("<button"), "sem JavaScript, vogal não é botão morto");
  assert.ok(page.html.indexOf("clh-desafio") < page.html.indexOf("pay.kiwify"));
});

it("conteúdo certo, verdade sobre a amostra e sem promessa", () => {
  for (const part of ["Qual vogal falta?", "100 atividades", "20 Vogais", "52 Famílias de sílabas", "18 Palavras", "10 Frases e leitura", "Guia de uso e respostas", "R$ 24,90", "106 páginas", "não é livro físico", "5 a 7 anos", "7 dias de garantia", "Pix, cartão ou boleto", "são 10 desenhos para colorir", "não traz atividades deste kit"])
    assert.ok(copy.includes(part), part);
  assert.equal(page.html.match(/images\/paginas\/kit-primeiras-palavras-\d/g).length >= 5, true);
  assert.doesNotMatch(copy, /alfabetiza|método|aprende a ler|garantimos|só hoje|últimas|corra|restam|acaba em|Economi/i);
});
