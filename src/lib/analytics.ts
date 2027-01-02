/**
 * Eventos de conversão (Meta Pixel + GA4) — configuração única em
 * `SALES.analytics` (src/data/sales.ts): `metaPixelId` e `gaMeasurementId`.
 *
 * IDs vazios = nenhum script é carregado, nenhum evento dispara, nenhum erro.
 * Nada carrega sem o aceite de cookies: quem liga e desliga é o CookieNotice,
 * com `startAnalytics` e `stopAnalytics`. Com aceite e IDs preenchidos,
 * carrega leve (stub + script async) e dispara:
 * - ViewContent ao abrir a página de um livro ou kit, com o código e o preço
 *   dele. A home mostra vários pacotes: só o GA4 recebe, como lista
 * - AddToCart em qualquer CTA de checkout Kiwify (content_id + preço). O
 *   InitiateCheckout é da página da Kiwify, que usa o mesmo Pixel: mandar
 *   daqui também contaria dobrado
 * - Lead quando o pedido da amostra grátis é aceito, sem nenhum dado da pessoa
 * No GA4 os equivalentes são view_item (view_item_list na home),
 * begin_checkout e generate_lead.
 *
 * O clique em comprar e o pedido da amostra também somam nos totais próprios
 * (contagem.ts), que não usam cookies e por isso não dependem do aceite.
 */

import { OFFERS, checkoutIdFromUrl, drawingsOf, type Offer } from "../data/catalog";
import { NEW_OFFERS, isOnSale, type NewOffer } from "../data/lancamentos";
import { OFERTA_DO_CHECKOUT } from "../data/medicao";
import { count } from "./contagem";

interface MetaPixelStub {
  (...args: unknown[]): void;
  callMethod?: { apply(self: unknown, args: IArguments): void };
  push: unknown;
  loaded: boolean;
  version: string;
  queue: IArguments[];
  disablePushState?: boolean;
}

declare global {
  interface Window {
    fbq?: MetaPixelStub;
    _fbq?: MetaPixelStub;
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
    google_tag_manager?: unknown;
    [gaDisable: `ga-disable-${string}`]: boolean | undefined;
  }
}

export interface AnalyticsIds {
  metaPixelId: string;
  gaMeasurementId: string;
}

/** content_id (código Kiwify) -> nome e preço de cada oferta à venda. Produto em breve fica de fora: sem evento. */
const CHECKOUT_EVENTS = new Map([
  ...OFFERS.map((offer): [string, { name: string; value: number }] => [
    checkoutIdFromUrl(offer.checkoutUrl)!,
    {
      name: offer.kind === "kit" ? `${offer.title}: ${drawingsOf(offer)} desenhos em PDF A4` : offer.title,
      value: offer.priceCents / 100,
    },
  ]),
  ...NEW_OFFERS.filter(isOnSale).map((offer): [string, { name: string; value: number }] => [
    checkoutIdFromUrl(offer.checkoutUrl)!,
    { name: offer.title, value: offer.priceCents / 100 },
  ]),
]);

export const AMOSTRA_FILENAME = "amostra-gratis-10-desenhos.pdf";

/** Só fica ligado enquanto o aceite vale. Nenhum evento sai com ele desligado. */
let active = false;

/**
 * Cada ferramenta conta a visita uma vez só, mesmo que a pessoa aceite, retire
 * e aceite de novo. `started`: PageView/page_view já pedido. `viewed`:
 * ViewContent, view_item ou view_item_list já pedido.
 */
const meta = { started: false, viewed: false };
const ga = { started: false, viewed: false };

function appendScript(src: string) {
  const script = document.createElement("script");
  script.async = true;
  script.src = src;
  document.head.appendChild(script);
}

function createMetaPixel() {
  // Mesmo stub do código oficial da Meta. Antes de o fbevents.js carregar, as
  // chamadas entram na fila; depois, `callMethod` as entrega. Sem ele, os
  // eventos feitos após o carregamento ficam parados na fila.
  const fbq = function () {
    if (fbq.callMethod) fbq.callMethod.apply(fbq, arguments);
    else fbq.queue.push(arguments);
  } as unknown as MetaPixelStub;
  fbq.push = fbq;
  fbq.loaded = true;
  fbq.version = "2.0";
  fbq.queue = [];
  // Sem isto, cada clique em âncora (#amostra) conta outro PageView.
  fbq.disablePushState = true;
  window.fbq = fbq;
  window._fbq = fbq;
  appendScript("https://connect.facebook.net/en_US/fbevents.js");
  return fbq;
}

function startMetaPixel(id: string) {
  const fbq = window.fbq ?? createMetaPixel();
  fbq("consent", "grant");
  if (meta.started) return;
  meta.started = true;
  // Antes do init: desliga os eventos automáticos, que leem botões e formulários.
  fbq("set", "autoConfig", false, id);
  fbq("init", id);
  fbq("track", "PageView");
}

function createGtag(id: string) {
  window.dataLayer = window.dataLayer || [];
  // O gtag.js só entende o objeto `arguments`; uma lista comum é ignorada.
  window.gtag = function () {
    window.dataLayer?.push(arguments);
  };
  appendScript(`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`);
  return window.gtag;
}

function startGtag(id: string) {
  window[`ga-disable-${id}`] = false;
  const gtag = window.gtag ?? createGtag(id);
  if (ga.started) return;
  ga.started = true;
  gtag("js", new Date());
  gtag("config", id);
}

/** Chamar só com o aceite de cookies. */
export function startAnalytics(ids: AnalyticsIds) {
  if (active) return;
  active = true;
  try {
    if (ids.metaPixelId.trim()) startMetaPixel(ids.metaPixelId.trim());
    if (ids.gaMeasurementId.trim()) startGtag(ids.gaMeasurementId.trim());
  } catch {
    // Tracking nunca pode quebrar a página.
  }
}

/** Sem aceite: para os envios e apaga os cookies de medição. */
export function stopAnalytics(ids: AnalyticsIds) {
  active = false;
  try {
    const gaId = ids.gaMeasurementId.trim();
    if (gaId) window[`ga-disable-${gaId}`] = true;
    // Script ainda a caminho: esvazia a fila, para nada sair quando ele chegar.
    if (window.dataLayer && !window.google_tag_manager) {
      window.dataLayer.length = 0;
      ga.started = ga.viewed = false;
    }
    if (window.fbq?.callMethod) {
      window.fbq("consent", "revoke");
    } else if (window.fbq) {
      window.fbq.queue.length = 0;
      meta.started = meta.viewed = false;
    }
    clearTrackingCookies();
  } catch {
    // Tracking nunca pode quebrar a página.
  }
}

/** Apaga _ga, _ga_*, _fbp e _fbc no endereço do site e nos domínios acima dele. */
function clearTrackingCookies() {
  const names = document.cookie
    .split(";")
    .map((cookie) => cookie.split("=")[0].trim())
    .filter((name) => name.startsWith("_ga") || name === "_fbp" || name === "_fbc");
  const parts = window.location.hostname.split(".");
  const domains = ["", ...parts.slice(0, -1).map((_, i) => `; domain=.${parts.slice(i).join(".")}`)];
  for (const name of names) {
    for (const domain of domains) {
      document.cookie = `${name}=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT${domain}`;
    }
  }
  // Anotações que o Pixel deixa no navegador, fora dos cookies.
  localStorage.removeItem("lastExternalReferrer");
  localStorage.removeItem("lastExternalReferrerTime");
}

function trackMeta(event: string, params: Record<string, unknown>) {
  try {
    window.fbq?.("track", event, params);
  } catch {
    // silêncio: tracking nunca quebra a página
  }
}

function trackGa(event: string, params: Record<string, unknown>) {
  try {
    window.gtag?.("event", event, params);
  } catch {
    // silêncio: tracking nunca quebra a página
  }
}

/** O que a página mostra: uma oferta (livro ou kit) ou a lista de pacotes da home. */
export type PageView = Offer | NewOffer | readonly (Offer | NewOffer)[];

export function trackPageView(view: PageView) {
  if ("kind" in view) trackViewContent(view.checkoutUrl);
  else trackViewList(view);
}

/** Só GA4. O Pixel não recebe ViewContent aqui: a home não é de uma oferta só. */
function trackViewList(offers: readonly (Offer | NewOffer)[]) {
  if (!active || ga.viewed) return;
  ga.viewed = true;
  trackGa("view_item_list", {
    item_list_id: "pacotes_home",
    item_list_name: "Kits e bibliotecas",
    currency: "BRL",
    items: offers.filter(isOnSale).map((offer, index) => {
      const id = checkoutIdFromUrl(offer.checkoutUrl)!;
      const { name, value } = CHECKOUT_EVENTS.get(id)!;
      return { item_id: id, item_name: name, price: value, quantity: 1, index };
    }),
  });
}

function trackViewContent(checkoutUrl: string) {
  const id = checkoutIdFromUrl(checkoutUrl);
  const info = id && CHECKOUT_EVENTS.get(id);
  if (!active || !info) return;
  if (!meta.viewed) {
    meta.viewed = true;
    trackMeta("ViewContent", {
      content_ids: [id],
      content_type: "product",
      content_name: info.name,
      value: info.value,
      currency: "BRL",
    });
  }
  if (!ga.viewed) {
    ga.viewed = true;
    trackGa("view_item", {
      currency: "BRL",
      value: info.value,
      items: [{ item_id: id, item_name: info.name, price: info.value, quantity: 1 }],
    });
  }
}

export function trackBuyClickForUrl(url: string) {
  const id = checkoutIdFromUrl(url);
  const info = id && CHECKOUT_EVENTS.get(id);
  if (id && info) count("checkout", OFERTA_DO_CHECKOUT.get(id));
  if (!active || !info) return;
  const { name, value } = info;
  trackMeta("AddToCart", {
    content_ids: [id],
    content_type: "product",
    content_name: name,
    value,
    currency: "BRL",
  });
  trackGa("begin_checkout", {
    currency: "BRL",
    value,
    items: [{ item_id: id, item_name: name, price: value, quantity: 1 }],
  });
}

export function trackLeadAmostra() {
  count("amostra");
  if (!active) return;
  trackMeta("Lead", {
    content_category: "amostra_gratis",
    content_name: `Amostra grátis: ${AMOSTRA_FILENAME}`,
  });
  trackGa("generate_lead", {
    currency: "BRL",
    value: 0,
    lead_source: AMOSTRA_FILENAME,
  });
}
