/**
 * Só redireciona, com 301 e um salto só, mantendo caminho e parâmetros (utm):
 * endereço antigo (colorfullh) -> novo, e http -> https. O resto são os
 * arquivos de dist/.
 *
 * /images, /assets, /fonts e os PDFs nem passam por aqui (run_worker_first no
 * wrangler.json): continuam respondendo nos dois endereços, porque e-mails já
 * enviados apontam para o antigo.
 */
interface Env {
  ASSETS: { fetch(request: Request): Promise<Response> };
  /** "on" liga o 301. Desligar aqui e publicar de novo volta a servir os dois. */
  REDIRECT_OLD_HOST: string;
}

const OLD_HOST = "colorfullh.emersonrdsgn.com.br";
const NEW_HOST = "colorfullittlehands.emersonrdsgn.com.br";

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const host = url.hostname === OLD_HOST && env.REDIRECT_OLD_HOST === "on" ? NEW_HOST : url.hostname;
    // Só os dois domínios do site: em localhost não há https.
    const toHttps = url.protocol === "http:" && (host === NEW_HOST || host === OLD_HOST);
    if (host !== url.hostname || toHttps) {
      return new Response(null, {
        status: 301,
        headers: {
          Location: `https://${host}${url.pathname}${url.search}`,
          "Cache-Control": "public, max-age=86400",
        },
      });
    }
    return env.ASSETS.fetch(request);
  },
};
