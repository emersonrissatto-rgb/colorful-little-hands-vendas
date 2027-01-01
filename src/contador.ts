/**
 * POST /contar: soma 1 no total do dia. Guarda só dia, evento, página, grupo de
 * origem, tipo de aparelho e oferta. O navegador (user-agent) é lido para saber o
 * aparelho e barrar robôs, e descartado. Nada de IP, cookie ou identificador.
 */
import { OFERTAS, PAGINAS, PAGINAS_COM_AMOSTRA } from "./data/medicao";
import { ORIGENS } from "./lib/origem";

interface Statement {
  bind(...values: unknown[]): { run(): Promise<unknown> };
}
export interface Database {
  prepare(sql: string): Statement;
}

const MAX_BODY = 300;

/** "Cubot" é marca de celular, não robô. */
const BOT = /(?<!cu)bot|crawl|spider|slurp|preview|facebookexternalhit|headless|lighthouse|pagespeed|phantomjs|selenium|curl|wget|python|java\/|okhttp|node|axios|go-http/i;

const SQL = `INSERT INTO totais (dia, evento, pagina, origem, aparelho, oferta, total) VALUES (?, ?, ?, ?, ?, ?, 1)
ON CONFLICT (dia, evento, pagina, origem, aparelho, oferta) DO UPDATE SET total = total + 1`;

export function deviceOf(agent: string) {
  if (/ipad|tablet|kindle|silk/i.test(agent) || (/android/i.test(agent) && !/mobile/i.test(agent))) return "tablet";
  return /mobi|iphone|ipod|android/i.test(agent) ? "celular" : "computador";
}

/** Dia no horário de Brasília, como 2027-01-31. */
const today = () => new Intl.DateTimeFormat("en-CA", { timeZone: "America/Sao_Paulo" }).format(new Date());

/** Lê só até o limite: corpo grande nem chega a ser carregado inteiro. */
async function readBody(request: Request): Promise<string | null> {
  if (Number(request.headers.get("Content-Length") ?? 0) > MAX_BODY || !request.body) return null;
  const reader = request.body.getReader();
  const decoder = new TextDecoder();
  let size = 0;
  let text = "";
  for (;;) {
    const { done, value } = await reader.read();
    if (done) return text;
    size += value.byteLength;
    if (size > MAX_BODY) {
      await reader.cancel();
      return null;
    }
    text += decoder.decode(value, { stream: true });
  }
}

function parse(body: string) {
  let data: Record<string, unknown>;
  try {
    data = JSON.parse(body);
  } catch {
    return null;
  }
  const { evento, pagina, origem, oferta } = data ?? {};
  if (typeof evento !== "string" || typeof pagina !== "string" || typeof origem !== "string" || typeof oferta !== "string") return null;
  if (!PAGINAS.has(pagina) || !(ORIGENS as readonly string[]).includes(origem)) return null;
  const valid =
    evento === "checkout"
      ? OFERTAS.has(oferta)
      : oferta === "" && (evento === "visita" || (evento === "amostra" && PAGINAS_COM_AMOSTRA.has(pagina)));
  return valid ? { evento, pagina, origem, oferta } : null;
}

const reply = (status: number) => new Response(null, { status, headers: { "Cache-Control": "no-store" } });

export async function countRequest(request: Request, db: Database | undefined): Promise<Response> {
  if (request.method !== "POST") return reply(405);
  // Só páginas do próprio site.
  let from = "";
  try {
    from = new URL(request.headers.get("Origin") ?? "").hostname;
  } catch {
    return reply(403);
  }
  if (from !== new URL(request.url).hostname) return reply(403);

  const body = await readBody(request);
  const data = body === null ? null : parse(body);
  if (!data) return reply(400);

  const agent = request.headers.get("User-Agent") ?? "";
  if (!agent || BOT.test(agent)) return reply(204);
  try {
    await db?.prepare(SQL).bind(today(), data.evento, data.pagina, data.origem, deviceOf(agent), data.oferta).run();
  } catch (error) {
    // Sem base ou no limite do plano grátis: o site segue normal, só não conta.
    console.error("contagem:", error instanceof Error ? error.message : error);
  }
  return reply(204);
}
