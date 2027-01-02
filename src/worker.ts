/**
 * Quatro tarefas; o resto são os arquivos de dist/.
 *
 * 1. Endereço único, com 301 e um salto só, mantendo os parâmetros (utm):
 *    colorfullh -> novo, http -> https, /abc/ e /abc.html -> /abc, /ABC -> /abc.
 * 2. Arquivo de /assets que não existe (troca de versão no ar) sai sem cache. O
 *    _headers mandaria o navegador guardar o erro por 1 ano, e a página ficaria
 *    sem JavaScript para aquela pessoa.
 *
 * 3. /contar soma visitas, pedidos de amostra e cliques em comprar (contador.ts).
 * 4. Endereços curtos falados nos vídeos: capi.emersonrdsgn.com.br leva à /kwai e
 *    ler.emersonrdsgn.com.br, à /ler; kit.emersonrdsgn.com.br, à /kit-personagens.
 *
 * /images, /fonts e os PDFs nem passam por aqui (run_worker_first no
 * wrangler.json): continuam respondendo nos dois endereços, porque e-mails já
 * enviados apontam para o antigo.
 */
import { countRequest, type Database } from "./contador";
import { ROTA_CONTAGEM } from "./lib/contagem";

interface Env {
  ASSETS: { fetch(request: Request): Promise<Response> };
  /** "on" liga o 301. Desligar aqui e publicar de novo volta a servir os dois. */
  REDIRECT_OLD_HOST: string;
  /** Base D1 dos totais. Sem ela, o site funciona e nada é contado. */
  CONTAGEM?: Database;
}

const OLD_HOST = "colorfullh.emersonrdsgn.com.br";
const NEW_HOST = "colorfullittlehands.emersonrdsgn.com.br";

/** Endereços para digitar: no Kwai, o link do perfil não abre com um toque. */
const SHORT_HOSTS: Record<string, { path: string; campaign: string }> = {
  "capi.emersonrdsgn.com.br": { path: "/kwai", campaign: "endereco-curto" },
  "ler.emersonrdsgn.com.br": { path: "/ler", campaign: "ler" },
  "kit.emersonrdsgn.com.br": { path: "/kit-personagens", campaign: "kit" },
};

/**
 * Qualquer caminho do endereço curto vai para a página dele, num salto só. É 302 e sem
 * cache: o destino pode mudar. Campanha que já veio no endereço fica como está.
 */
function shortRedirect(url: URL, { path, campaign }: { path: string; campaign: string }): Response {
  const target = new URL(`https://${NEW_HOST}${path}`);
  target.search = url.search;
  if (!target.searchParams.get("utm_source"))
    for (const [name, value] of Object.entries({ utm_source: "kwai", utm_medium: "video", utm_campaign: campaign })) target.searchParams.set(name, value);
  return new Response(null, { status: 302, headers: { Location: target.href, "Cache-Control": "no-store" } });
}

/** Página que mudou de endereço: 301 para o novo, com os parâmetros. Não apagar: há links publicados. */
const RENAMED: Record<string, string> = { "/robozinho-espaco": "/aventura-no-espaco" };

/** Forma única do caminho de uma página: minúsculo, sem .html e sem barra no fim. */
function pagePath(path: string): string {
  const page = path.replace(/\.html$/i, "").replace(/\/+$/, "").replace(/^\/+/, "/").replace(/^\/index$/i, "");
  // Com ponto é arquivo (favicon.ico, robots.txt): fica como veio.
  if (page.includes(".")) return path;
  const lower = page.toLowerCase() || "/";
  return RENAMED[lower] ?? lower;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    const short = SHORT_HOSTS[url.hostname];
    if (short) return shortRedirect(url, short);

    if (url.pathname === ROTA_CONTAGEM) return countRequest(request, env.CONTAGEM);

    if (url.pathname.startsWith("/assets/")) {
      const response = await env.ASSETS.fetch(request);
      if (response.status !== 404) return response;
      return new Response("Arquivo não encontrado", {
        status: 404,
        headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" },
      });
    }

    const host = url.hostname === OLD_HOST && env.REDIRECT_OLD_HOST === "on" ? NEW_HOST : url.hostname;
    // Só os dois domínios do site: em localhost não há https.
    const protocol = host === NEW_HOST || host === OLD_HOST ? "https:" : url.protocol;
    const path = pagePath(url.pathname);
    if (host !== url.hostname || protocol !== url.protocol || path !== url.pathname) {
      const target = new URL(url);
      target.protocol = protocol;
      target.hostname = host;
      target.pathname = path;
      return new Response(null, {
        status: 301,
        headers: { Location: target.href, "Cache-Control": "public, max-age=86400" },
      });
    }
    return env.ASSETS.fetch(request);
  },
};
