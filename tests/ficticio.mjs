/**
 * Livros de mentira, só para teste. Entram na memória, por um plugin do Vite que
 * acrescenta itens ao CATALOG: nenhum arquivo do site muda e nada é publicado.
 */
import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { createServer } from "vite";

export const root = fileURLToPath(new URL("..", import.meta.url));
const MARK = "const CATALOG: (BookInput | SoonInput)[] = [";

/** Um livro à venda, com capa e página emprestadas da Capivara. */
export const fakeBook = (n, extra = {}) => ({
  slug: `livro-ficticio-${n}`,
  line: n % 2 ? "pedagogicos" : "personagens",
  theme: `tema ${n}`,
  title: `Livro Fictício Número ${n}`,
  name: `Livro Fictício ${n}`,
  ages: [2, 8],
  body: "Livro de teste com {desenhos} desenhos.",
  priceCents: 1490,
  drawings: 40,
  checkoutUrl: `https://pay.kiwify.com.br/Teste${n}`,
  cover: "/images/vendas/capa-capivara",
  coverHeight: 1018,
  alt: "Capa de teste",
  pages: [{ src: "/images/paginas/capivara-1.webp", alt: "Página de teste" }],
  metaDescription: "Livro de teste com {desenhos} desenhos, de {idade}, por {preco}.",
  ...extra,
});

export const fakeSoon = {
  slug: "livro-em-breve",
  line: "personagens",
  soon: true,
  title: "Livro Que Vem Aí",
  name: "Livro Que Vem Aí",
  ages: [3, 6],
  cover: "/images/vendas/capa-axolote",
  coverHeight: 1018,
  alt: "Capa de teste",
};

/** `edits`, `newEdits` e `activityEdits`: trocas no catalog.ts, no novos.ts e no atividades.ts, para simular erro, kit alterado ou link novo. */
export function startServer(items = [], { edits = [], newEdits = [], activityEdits = [], port } = {}) {
  const plugin = {
    name: "livros-ficticios",
    enforce: "pre",
    transform(code, id) {
      const file = id.replace(/\\/g, "/");
      for (const [name, list] of [["novos.ts", newEdits], ["atividades.ts", activityEdits]])
        if (list.length && file.endsWith(`/src/data/${name}`))
          return list.reduce((text, [from, to]) => {
            if (!from.test(text)) throw new Error(`teste: não achei ${from} em ${name}`);
            return text.replace(from, to);
          }, code);
      if (!id.replace(/\\/g, "/").endsWith("/src/data/catalog.ts")) return;
      let next = code.replace(/\r\n/g, "\n");
      const swap = (from, to) => {
        if (!next.includes(from)) throw new Error(`teste: não achei "${from}" em catalog.ts`);
        next = next.replace(from, () => to);
      };
      swap(MARK, `${MARK}\n${items.map((item) => `${JSON.stringify(item)},`).join("\n")}`);
      for (const [from, to] of edits) swap(from, to);
      return next;
    },
  };
  return createServer({
    root,
    configFile: false,
    logLevel: "error",
    plugins: [plugin, react(), tailwindcss()],
    cacheDir: `node_modules/.vite-teste-${port ?? "ssr"}`,
    server: port ? { port, strictPort: true } : { middlewareMode: true, hmr: false, ws: false },
    optimizeDeps: port ? {} : { noDiscovery: true },
    appType: port ? "spa" : "custom",
  });
}
