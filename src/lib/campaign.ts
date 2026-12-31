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

const subscribe = () => () => {};

export function useCampaign(): string {
  return useSyncExternalStore(subscribe, readCampaign, () => "");
}

export function withCampaign(href: string, campaign: string): string {
  if (!campaign || href.startsWith("#")) return href;
  const [path, hash] = href.split("#");
  return `${path}${path.includes("?") ? "&" : "?"}${campaign}${hash ? `#${hash}` : ""}`;
}
