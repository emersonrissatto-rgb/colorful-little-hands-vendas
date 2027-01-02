import type { ReactElement } from "react";
import {
  BOOKS,
  OFFERS,
  brl,
  checkoutIdFromUrl,
  drawingsOf,
  lineHref,
  lineOf,
  plain,
  type Offer,
} from "./data/catalog";
import {
  COLLECTION_TEXT,
  GROUP_PAGES,
  HOME_KITS,
  LER_KIT,
  NEW_ITEMS,
  NEW_OFFERS,
  groupPageOf,
  isOnSale,
  itemsOfGroup,
  itemsOfKit,
  unitsText,
  type GroupPage as Group,
  type NewOffer,
} from "./data/lancamentos";
import { CONTATO_META, REDES } from "./data/contatos";
import { PRIVACY_META } from "./data/privacy";
import { ALL_AGES, HOME_FAQS, SALES, SITE_URL, newOfferFaqs, offerFaqs, type SalesFaq } from "./data/sales";
import Contact from "./pages/Contact";
import Ferias from "./pages/Ferias";
import GroupPage from "./pages/GroupPage";
import Home from "./pages/Home";
import Kwai from "./pages/Kwai";
import Ler from "./pages/Ler";
import NewOfferPage from "./pages/NewOfferPage";
import OfferPage from "./pages/OfferPage";
import Privacy from "./pages/Privacy";
import Sample from "./pages/Sample";

export interface Route {
  /** Caminho sem barra. "" é a home. */
  path: string;
  element: ReactElement;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  jsonLd: object[];
  /** Tags de produto (preço, moeda, código) para Meta, Pinterest e WhatsApp. */
  product?: Record<string, string>;
  /** Fora do Google e do sitemap. */
  noindex?: boolean;
}

const HOME_IMAGE_ALT = plain(`As capas dos ${COLLECTION_TEXT} para colorir da Colorful Little Hands`);

const lowest = (offers: { priceCents: number }[]) => Math.min(...offers.map((offer) => offer.priceCents));
const LOWEST_PRICE = lowest([...BOOKS, ...NEW_ITEMS.filter(isOnSale)]);
const LOWEST_KIT_PRICE = lowest(HOME_KITS.filter(isOnSale));

const ORGANIZATION_ID = `${SITE_URL}#marca`;
const ORGANIZATION = {
  "@type": "Organization",
  "@id": ORGANIZATION_ID,
  name: SALES.brandName,
  url: SITE_URL,
  logo: `${SITE_URL}images/logo/mao-icone-512.png`,
  sameAs: REDES.map((rede) => rede.href),
};

/** Os 7 dias de garantia da Kiwify. */
const RETURN_POLICY = {
  "@type": "MerchantReturnPolicy",
  applicableCountry: "BR",
  returnPolicyCategory: "https://schema.org/MerchantReturnFiniteReturnWindow",
  merchantReturnDays: 7,
  returnFees: "https://schema.org/FreeReturn",
};

/** O Google corta perto de 65 letras: título longo usa o nome curto do livro. */
function pageTitle(offer: Offer): string {
  const full = `${offer.title} em PDF | ${SALES.brandName}`;
  return full.length > 65 ? `${plain(offer.name)} em PDF | ${SALES.brandName}` : full;
}

const crumbsLd = (items: { name: string; item: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((crumb, i) => ({ "@type": "ListItem", position: i + 1, ...crumb })),
});

/** Migalhas do Google, iguais às da página: Início > linha > livro, ou Início > kit. */
function crumbs(offer: Offer) {
  const line = offer.kind === "book" ? lineOf(offer) : null;
  return [
    { name: "Início", item: SITE_URL },
    ...(line ? [{ name: line.name, item: `${SITE_URL}${lineHref(line).slice(1)}` }] : []),
    { name: offer.title, item: `${SITE_URL}${offer.slug}` },
  ];
}

function faqLd(faqs: SalesFaq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: plain(faq.question),
      acceptedAnswer: { "@type": "Answer", text: plain(faq.answer) },
    })),
  };
}

/** Tags e dados do Google de um produto à venda. Nunca chamar para produto em breve. */
function saleData(
  offer: { slug: string; checkoutUrl: string; priceCents: number; metaDescription: string },
  name: string,
  images: string[],
  category = "Livros de colorir em PDF",
) {
  const url = `${SITE_URL}${offer.slug}`;
  const sku = checkoutIdFromUrl(offer.checkoutUrl)!;
  const price = (offer.priceCents / 100).toFixed(2);
  return {
    product: {
      "product:price:amount": price,
      "product:price:currency": "BRL",
      "product:availability": "in stock",
      "product:condition": "new",
      "product:brand": SALES.brandName,
      "product:retailer_item_id": sku,
    },
    productLd: {
      "@context": "https://schema.org",
      "@type": "Product",
      "@id": `${url}#produto`,
      sku,
      url,
      category,
      name,
      description: offer.metaDescription,
      brand: { "@type": "Brand", name: SALES.brandName },
      image: images,
      offers: {
        "@type": "Offer",
        url,
        priceCurrency: "BRL",
        price,
        availability: "https://schema.org/InStock",
        itemCondition: "https://schema.org/NewCondition",
        seller: ORGANIZATION,
        hasMerchantReturnPolicy: RETURN_POLICY,
      },
    },
  };
}

function offerRoute(offer: Offer): Route {
  const image = `images/og/${offer.slug}.jpg`;
  const { product, productLd } = saleData(offer, `${offer.title}: ${drawingsOf(offer)} desenhos em PDF A4`, [
    `${SITE_URL}${image}`,
    `${SITE_URL}${(offer.kind === "book" ? `${offer.cover}-720.jpg` : `${offer.image}-1080.webp`).slice(1)}`,
  ]);
  return {
    path: offer.slug,
    element: <OfferPage offer={offer} />,
    title: pageTitle(offer),
    description: offer.metaDescription,
    image,
    imageAlt: offer.kind === "book" ? offer.alt : offer.imageAlt,
    product,
    jsonLd: [productLd, crumbsLd(crumbs(offer)), faqLd(offerFaqs(offer))],
  };
}

const itemListLd = (name: string, items: { title: string; slug: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "ItemList",
  name,
  itemListElement: items.map((item, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: item.title,
    url: `${SITE_URL}${item.slug}`,
  })),
});

/** Livro novo, historinha ou kit novo. Em breve: o Google recebe o que é, sem preço nem oferta. */
function newOfferRoute(offer: NewOffer): Route {
  const image = `images/og/${offer.slug}.jpg`;
  const url = `${SITE_URL}${offer.slug}`;
  const picture = `${SITE_URL}${(offer.kind === "new" ? `${offer.cover}-720.jpg` : `${offer.image}-1080.webp`).slice(1)}`;
  const group = offer.kind === "new" ? groupPageOf(offer) : undefined;
  const sale = isOnSale(offer)
    ? saleData(offer, `${offer.title}: ${plain(unitsText(offer))} em PDF A4`, [`${SITE_URL}${image}`, picture], offer.kind === "activities" ? "Atividades para imprimir em PDF" : undefined)
    : undefined;
  const about =
    offer.kind !== "new-kit"
      ? {
          "@context": "https://schema.org",
          "@type": "Book",
          "@id": `${url}#livro`,
          url,
          name: offer.title,
          description: offer.metaDescription,
          image: picture,
          bookFormat: "https://schema.org/EBook",
          numberOfPages: offer.kind === "activities" ? offer.pdfPages : offer.group === "historinhas" ? offer.units : undefined,
          typicalAgeRange: offer.ages.join("-"),
          inLanguage: "pt-BR",
          publisher: ORGANIZATION,
        }
      : itemListLd(offer.title, itemsOfKit(offer));
  const title = `${offer.title} em PDF | ${SALES.brandName}`;
  return {
    path: offer.slug,
    element: <NewOfferPage offer={offer} />,
    title: title.length > 65 ? `${offer.title} | ${SALES.brandName}` : title,
    description: offer.metaDescription,
    image,
    imageAlt: offer.kind === "new" ? offer.alt : offer.imageAlt,
    product: sale?.product,
    jsonLd: [
      sale?.productLd ?? about,
      crumbsLd([
        { name: "Início", item: SITE_URL },
        ...(group ? [{ name: group.name, item: `${SITE_URL}${group.slug}` }] : []),
        { name: offer.title, item: url },
      ]),
      faqLd(newOfferFaqs(offer)),
    ],
  };
}

function groupRoute(page: Group): Route {
  return {
    path: page.slug,
    element: <GroupPage page={page} />,
    title: page.metaTitle,
    description: page.metaDescription,
    image: `images/og/${page.slug}.jpg`,
    imageAlt: `As capas ${page.slug === "livros" ? "dos livros novos" : "das historinhas"} da Colorful Little Hands`,
    jsonLd: [
      itemListLd(plain(page.title), itemsOfGroup(page.slug)),
      crumbsLd([
        { name: "Início", item: SITE_URL },
        { name: page.name, item: `${SITE_URL}${page.slug}` },
      ]),
    ],
  };
}

export const ROUTES: Route[] = [
  {
    path: "",
    element: <Home />,
    title: "Desenhos para colorir e imprimir em PDF | Colorful Little Hands",
    description: plain(
      `${COLLECTION_TEXT} para colorir em PDF A4, de ${ALL_AGES}. Avulsos a partir de ${brl(LOWEST_PRICE)} e kits a partir de ${brl(LOWEST_KIT_PRICE)}. Peça a amostra grátis!`,
    ),
    image: "images/og/home.jpg",
    imageAlt: HOME_IMAGE_ALT,
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "WebSite",
        name: SALES.brandName,
        url: SITE_URL,
        inLanguage: "pt-BR",
        publisher: { "@id": ORGANIZATION_ID },
      },
      { "@context": "https://schema.org", ...ORGANIZATION },
      {
        "@context": "https://schema.org",
        "@type": "ItemList",
        itemListElement: [...OFFERS, ...NEW_OFFERS].map((offer, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: offer.title,
          url: `${SITE_URL}${offer.slug}`,
        })),
      },
      faqLd(HOME_FAQS),
    ],
  },
  ...OFFERS.map(offerRoute),
  ...GROUP_PAGES.map(groupRoute),
  ...NEW_OFFERS.map(newOfferRoute),
  {
    path: "amostra-gratis",
    element: <Sample />,
    title: "10 desenhos para colorir grátis em PDF | Colorful Little Hands",
    description:
      "Receba por e-mail 10 desenhos grátis para colorir em PDF A4: letras, formas e colorir por números. Imprima em casa e teste com a criança.",
    image: "images/og/amostra-gratis.jpg",
    imageAlt: "Três páginas da amostra grátis: letra C com capivara, sol sorrindo e leão para colorir por números",
    jsonLd: [],
  },
  {
    path: "ferias-sem-tela",
    element: <Ferias />,
    title: "Férias sem tela: 12 desenhos grátis para imprimir | Colorful Little Hands",
    description:
      "Baixe grátis 12 desenhos de férias para colorir em PDF A4: Capi, Dino, Lote e Turma Squish em piquenique, praia, pipa e bicicleta. Imprima em casa, preto e branco.",
    image: "images/og/amostra-gratis.jpg",
    imageAlt: "Páginas da amostra Férias sem Tela: Capi de bicicleta, Dino no piquenique e Lote na praia",
    jsonLd: [],
  },
  {
    path: "kwai",
    element: <Kwai />,
    title: "10 desenhos grátis para quem veio do Kwai | Colorful Little Hands",
    description: "Receba por e-mail 10 desenhos grátis para colorir em PDF A4: letras, formas e colorir por números.",
    image: "images/og/amostra-gratis.jpg",
    imageAlt: "Três páginas da amostra grátis: letra C com capivara, sol sorrindo e leão para colorir por números",
    jsonLd: [],
    noindex: true,
  },
  ...(LER_KIT
    ? [
        {
          path: "ler",
          element: <Ler kit={LER_KIT} />,
          title: "Qual vogal falta? 100 atividades em PDF | Colorful Little Hands",
          description: LER_KIT.metaDescription,
          image: `images/og/${LER_KIT.slug}.jpg`,
          imageAlt: LER_KIT.imageAlt,
          jsonLd: [],
          noindex: true,
        },
      ]
    : []),
  {
    path: CONTATO_META.path,
    element: <Contact />,
    title: CONTATO_META.title,
    description: CONTATO_META.description,
    image: "images/og/home.jpg",
    imageAlt: HOME_IMAGE_ALT,
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "ContactPage",
        name: CONTATO_META.title,
        url: `${SITE_URL}${CONTATO_META.path}`,
        inLanguage: "pt-BR",
        mainEntity: ORGANIZATION,
      },
    ],
  },
  {
    path: PRIVACY_META.path,
    element: <Privacy />,
    title: PRIVACY_META.title,
    description: PRIVACY_META.description,
    image: "images/og/home.jpg",
    imageAlt: HOME_IMAGE_ALT,
    jsonLd: [],
  },
];

/** Aceita /caminho, /caminho/ e /caminho.html. Endereço desconhecido cai na home (só em dev). */
export function routeFor(pathname: string): Route {
  const path = pathname.replace(/^\/|\/$|\.html$/g, "").replace(/\/$/, "");
  return ROUTES.find((route) => route.path === path) ?? ROUTES[0];
}
