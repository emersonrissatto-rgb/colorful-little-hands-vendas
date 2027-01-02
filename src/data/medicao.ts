/** Listas fechadas da contagem: o Worker recusa página ou oferta fora delas. */
import { OFFERS, checkoutIdFromUrl } from "./catalog";
import { GROUP_PAGES, LER_KIT, NEW_OFFERS, isOnSale } from "./lancamentos";

/** Caminhos das páginas, iguais aos de src/routes.tsx ("" é a home). Um teste confere. */
export const PAGINAS = new Set<string>([
  "",
  "kwai",
  "amostra-gratis",
  "ferias-sem-tela",
  "privacidade",
  "contato",
  ...(LER_KIT ? ["ler"] : []),
  ...OFFERS.map((offer) => offer.slug),
  ...GROUP_PAGES.map((page) => page.slug),
  ...NEW_OFFERS.map((offer) => offer.slug),
]);

/** Páginas com o formulário da amostra. */
export const PAGINAS_COM_AMOSTRA = new Set(["", "kwai", "amostra-gratis", "ferias-sem-tela"]);

/** Código da Kiwify -> endereço da oferta à venda. */
export const OFERTA_DO_CHECKOUT = new Map<string, string>(
  [...OFFERS, ...NEW_OFFERS.filter(isOnSale)].map((offer) => [checkoutIdFromUrl(offer.checkoutUrl)!, offer.slug]),
);

export const OFERTAS = new Set(OFERTA_DO_CHECKOUT.values());
