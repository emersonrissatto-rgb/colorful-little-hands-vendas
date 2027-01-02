import { useSyncExternalStore } from "react";
import { linhaDaSemana } from "../data/semana";

const semAssinatura = () => () => {};
const agora = () => linhaDaSemana(Date.now());

/**
 * O HTML sai do build com o kit daquele dia, e a página pode ficar semanas no ar.
 * Na hidratação o React parte da linha que está no HTML (`data-semana`) e, antes
 * de pintar, troca pela linha de hoje.
 */
function doHtml(): number {
  if (typeof document === "undefined") return agora();
  const escrita = document.querySelector<HTMLElement>("[data-semana]")?.dataset.semana;
  return escrita === undefined ? agora() : Number(escrita);
}

export const useLinhaDaSemana = (): number => useSyncExternalStore(semAssinatura, agora, doHtml);
