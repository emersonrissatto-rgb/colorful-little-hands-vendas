import { useSyncExternalStore } from "react";

/**
 * Mantém os parâmetros utm_* da visita nos links internos e nos da Kiwify,
 * para a venda aparecer com a campanha certa. Nada é guardado no navegador:
 * a campanha viaja só no endereço.
 */
function readCampaign(): string {
  const kept = new URLSearchParams();
  new URLSearchParams(window.location.search).forEach((value, name) => {
    if (/^utm_[a-z_]+$/.test(name) && value) kept.set(name, value);
  });
  return kept.toString();
}

/**
 * Página /kwai ou /ler sem utm: a visita vem do perfil do Kwai. Os parâmetros entram no
 * endereço, e daí em diante links e medição seguem como em qualquer campanha.
 */
export function markKwaiVisit() {
  const url = new URL(window.location.href);
  if (!/^\/(kwai|ler)\/?$/.test(url.pathname) || url.searchParams.get("utm_source")) return;
  for (const [name, value] of Object.entries({ utm_source: "kwai", utm_medium: "social", utm_campaign: "perfil" }))
    if (!url.searchParams.get(name)) url.searchParams.set(name, value);
  window.history.replaceState(window.history.state, "", url);
}

const subscribe = () => () => {};

export function useCampaign(): string {
  return useSyncExternalStore(subscribe, readCampaign, () => "");
}

export function withCampaign(href: string, campaign: string): string {
  if (!campaign || href.startsWith("#")) return href;
  const [path, hash] = href.split("#");
  return `${path}${path.includes("?") ? "&" : "?"}${campaign}${hash ? `#${hash}` : ""}`;
}
