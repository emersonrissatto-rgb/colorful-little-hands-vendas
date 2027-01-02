/**
 * Origem da visita em grupos fechados, para a contagem de totais. Quem calcula é
 * o navegador: o endereço de onde a pessoa veio não sai dele, só o nome do grupo.
 */
export const ORIGENS = [
  "kwai",
  /** Quem digitou capi.emersonrdsgn.com.br (src/worker.ts). */
  "kwai/video/endereco-curto",
  /** Quem digitou ler.emersonrdsgn.com.br. */
  "kwai/video/ler",
  /** Quem digitou kit.emersonrdsgn.com.br. */
  "kwai/video/kit",
  "instagram",
  "facebook",
  "tiktok",
  "youtube",
  "pinterest",
  "whatsapp",
  "email",
  "google",
  "busca",
  "site",
  "direto",
  "outra-campanha",
  "outro-site",
  /** Visita de teste (?utm_source=teste): fica separada e pode ser apagada. */
  "teste",
] as const;

export type Origem = (typeof ORIGENS)[number];

/** Vale para utm_source ("ig") e para o endereço de quem indicou ("l.instagram.com"). */
const GROUPS: [Origem, RegExp][] = [
  ["teste", /^teste$/],
  ["kwai", /kwai|kuaishou/],
  ["instagram", /instagram|^ig$/],
  ["facebook", /facebook|^fb$|(^|\.)fb\.(com|me)$|messenger|^meta$/],
  ["tiktok", /tiktok/],
  ["youtube", /youtube|youtu\.be|^yt$/],
  ["pinterest", /pinterest|(^|\.)pin\.it$/],
  ["whatsapp", /whatsapp|^wa$|(^|\.)wa\.me$/],
  ["email", /e-?mail|brevo|newsletter|outlook/],
  ["google", /google/],
  ["busca", /(^|\.)(bing|duckduckgo|yahoo|ecosia)(\.|$)/],
];

const groupOf = (name: string) => GROUPS.find(([, pattern]) => pattern.test(name))?.[0];

/** utm_source manda; sem ele, o site de onde a pessoa veio. */
export function originOf(search: string, referrer: string, siteHost: string): Origem {
  const params = new URLSearchParams(search);
  const source = params.get("utm_source")?.trim().toLowerCase();
  if (source === "kwai" && params.get("utm_campaign") === "endereco-curto") return "kwai/video/endereco-curto";
  if (source === "kwai" && params.get("utm_campaign") === "ler") return "kwai/video/ler";
  if (source === "kwai" && params.get("utm_campaign") === "kit") return "kwai/video/kit";
  if (source) return groupOf(source) ?? "outra-campanha";
  let host = "";
  try {
    host = new URL(referrer).hostname.toLowerCase();
  } catch {
    return "direto";
  }
  if (host === siteHost) return "site";
  return groupOf(host) ?? "outro-site";
}
