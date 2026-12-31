import type { ReactElement } from "react";
import { BIBLIOTECA, OFFERS, brl, drawingsOf, type Offer } from "./data/catalog";
import { PRIVACY_META } from "./data/privacy";
import { HOME_FAQS, SALES, SITE_URL, offerFaqs, type SalesFaq } from "./data/sales";
import Home from "./pages/Home";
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
}

const plain = (value: string) => value.replace(/\u00a0/g, " ");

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

function offerRoute(offer: Offer): Route {
  const image = `images/og/${offer.slug}.jpg`;
  const url = `${SITE_URL}${offer.slug}`;
  return {
    path: offer.slug,
    element: <OfferPage offer={offer} />,
    title: `${offer.title} em PDF | Colorful Little Hands`,
    description: offer.metaDescription,
    image,
    imageAlt: offer.kind === "book" ? offer.alt : offer.imageAlt,
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Product",
        name: `${offer.title}: ${drawingsOf(offer)} desenhos em PDF A4`,
        description: offer.metaDescription,
        brand: { "@type": "Brand", name: SALES.brandName },
        image: `${SITE_URL}${image}`,
        offers: {
          "@type": "Offer",
          url,
          priceCurrency: "BRL",
          price: (offer.priceCents / 100).toFixed(2),
          availability: "https://schema.org/InStock",
        },
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Início", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: offer.title, item: url },
        ],
      },
      faqLd(offerFaqs(offer)),
    ],
  };
}

export const ROUTES: Route[] = [
  {
    path: "",
    element: <Home />,
    title: "Desenhos para colorir e imprimir em PDF | Colorful Little Hands",
    description: `7 livros de colorir em PDF A4 para imprimir em casa, de 3 a 7 anos. Avulsos por R$ 12,90 ou os 7 por ${plain(brl(BIBLIOTECA.priceCents))}. Peça a amostra grátis!`,
    image: "images/og/home.jpg",
    imageAlt: "As capas dos 7 livros de colorir da Colorful Little Hands",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "WebSite",
        name: SALES.brandName,
        url: SITE_URL,
        inLanguage: "pt-BR",
      },
      {
        "@context": "https://schema.org",
        "@type": "ItemList",
        itemListElement: OFFERS.map((offer, i) => ({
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
    path: PRIVACY_META.path,
    element: <Privacy />,
    title: PRIVACY_META.title,
    description: PRIVACY_META.description,
    image: "images/og/home.jpg",
    imageAlt: "As capas dos 7 livros de colorir da Colorful Little Hands",
    jsonLd: [],
  },
];

/** Aceita /caminho, /caminho/ e /caminho.html. Endereço desconhecido cai na home (só em dev). */
export function routeFor(pathname: string): Route {
  const path = pathname.replace(/^\/|\/$|\.html$/g, "").replace(/\/$/, "");
  return ROUTES.find((route) => route.path === path) ?? ROUTES[0];
}
