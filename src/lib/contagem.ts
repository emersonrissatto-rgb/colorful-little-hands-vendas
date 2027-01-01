/**
 * Contagem de totais, sem depender do aceite de cookies: não guarda nada no
 * navegador e não manda nada que identifique a pessoa. Quem soma é o Worker
 * (src/contador.ts). O Google e a Meta continuam só com aceite (analytics.ts).
 */
import { originOf } from "./origem";

export type Evento = "visita" | "amostra" | "checkout";

export const ROTA_CONTAGEM = "/contar";

export function count(evento: Evento, oferta = "") {
  try {
    if (!import.meta.env.PROD) return;
    const { hostname, pathname, search } = window.location;
    const origem = originOf(search, document.referrer, hostname);
    // Navegador controlado por programa não é visita, a não ser no nosso teste.
    if (navigator.webdriver && origem !== "teste") return;
    const pagina = pathname.replace(/^\/|\/$|\.html$/g, "");
    navigator.sendBeacon(ROTA_CONTAGEM, JSON.stringify({ evento, pagina, origem, oferta }));
  } catch {
    // Contagem nunca pode quebrar a página.
  }
}
