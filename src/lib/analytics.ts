/**
 * Eventos de conversão (Meta Pixel + GA4) — configuração única em
 * `SALES.analytics` (src/data/sales.ts): `metaPixelId` e `gaMeasurementId`.
 *
 * IDs vazios = nenhum script é carregado, nenhum evento dispara, nenhum erro.
 * IDs preenchidos = carrega leve (stub + script async) e dispara:
 * - ViewContent ao abrir a página (kit, R$ 24,90 BRL)
 * - InitiateCheckout em qualquer CTA de checkout Kiwify (content_id + preço)
 * - Lead quando o pedido da amostra grátis é aceito, sem nenhum dado da pessoa
 * No GA4 os equivalentes são view_item, begin_checkout e generate_lead.
 */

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
  }
}

export interface AnalyticsIds {
  metaPixelId: string;
  gaMeasurementId: string;
}

interface CheckoutEventInfo {
  name: string;
  value: number;
}

/** content_id (código Kiwify) -> nome e preço dos 4 produtos. */
const CHECKOUT_EVENTS: Record<string, CheckoutEventInfo> = {
  JDhKajU: { name: "Kit Pedagógico para Colorir: 150 desenhos em PDF A4", value: 24.9 },
  Klv55cT: { name: "ABC Animais e Coisas", value: 12.9 },
  Ihul0im: { name: "Meu Primeiro Livro: Formas, Letras e Números", value: 12.9 },
  l2Ky5YC: { name: "Colorir por Números: Animais e Veículos", value: 12.9 },
};

export const KIT_CHECKOUT_ID = "JDhKajU";
export const AMOSTRA_FILENAME = "amostra-gratis-10-desenhos.pdf";

export function checkoutIdFromUrl(url: string | null | undefined): string | null {
  if (!url) return null;
  const match = url.match(/pay\.kiwify\.com\.br\/([A-Za-z0-9]+)/);
  return match ? match[1] : null;
}

let loaded = false;

function loadMetaPixel(id: string) {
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
  // Página única: sem isto, cada clique em âncora (#amostra) conta outro PageView.
  fbq.disablePushState = true;
  window.fbq = fbq;
  window._fbq = fbq;
  const script = document.createElement("script");
  script.async = true;
  script.src = "https://connect.facebook.net/en_US/fbevents.js";
  document.head.appendChild(script);
  // Antes do init: desliga os eventos automáticos, que leem botões e formulários.
  fbq("set", "autoConfig", false, id);
  fbq("init", id);
  fbq("track", "PageView");
}

function loadGtag(id: string) {
  window.dataLayer = window.dataLayer || [];
  // O gtag.js só entende o objeto `arguments`; uma lista comum é ignorada.
  window.gtag = function () {
    window.dataLayer?.push(arguments);
  };
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
  document.head.appendChild(script);
  window.gtag("js", new Date());
  window.gtag("config", id);
}

export function loadAnalytics(ids: AnalyticsIds) {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    if (ids.metaPixelId.trim()) loadMetaPixel(ids.metaPixelId.trim());
    if (ids.gaMeasurementId.trim()) loadGtag(ids.gaMeasurementId.trim());
  } catch {
    // Tracking nunca pode quebrar a página.
  }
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

function hasTrackers() {
  return typeof window !== "undefined" && (Boolean(window.fbq) || Boolean(window.gtag));
}

export function trackViewContent() {
  if (!hasTrackers()) return;
  const info = CHECKOUT_EVENTS[KIT_CHECKOUT_ID];
  trackMeta("ViewContent", {
    content_ids: [KIT_CHECKOUT_ID],
    content_type: "product",
    content_name: info.name,
    value: info.value,
    currency: "BRL",
  });
  trackGa("view_item", {
    currency: "BRL",
    value: info.value,
    items: [{ item_id: KIT_CHECKOUT_ID, item_name: info.name, price: info.value, quantity: 1 }],
  });
}

export function trackInitiateCheckoutForUrl(url: string | null | undefined) {
  if (!hasTrackers()) return;
  const id = checkoutIdFromUrl(url) ?? KIT_CHECKOUT_ID;
  const info = CHECKOUT_EVENTS[id];
  const name = info?.name ?? "Produto Colorful Little Hands";
  const value = info?.value ?? 0;
  trackMeta("InitiateCheckout", {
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
  if (!hasTrackers()) return;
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
