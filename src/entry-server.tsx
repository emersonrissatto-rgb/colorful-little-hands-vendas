import { renderToString } from "react-dom/server";
import { PRIVACY_META } from "./data/privacy";
import { SALES, SITE_URL } from "./data/sales";
import NotFound from "./pages/NotFound";
import Privacy from "./pages/Privacy";
import Sales from "./pages/Sales";

/** Prerender SSG: gera o HTML inicial completo (sem JS) no build. */
export function render(): string {
  return renderToString(<Sales />);
}

export function renderPrivacy(): string {
  return renderToString(<Privacy />);
}

export const privacyMeta = { ...PRIVACY_META, url: `${SITE_URL}${PRIVACY_META.path}` };

export function renderNotFound(): string {
  return renderToString(<NotFound />);
}

/** Dados estruturados, tirados do mesmo conteúdo que aparece na página. */
export function jsonLd(): object[] {
  const text = (value: string) => value.replace(/\u00a0/g, " ");
  return [
    {
      "@context": "https://schema.org",
      "@type": "Product",
      name: "Kit Pedagógico para Colorir: 150 desenhos em PDF A4",
      description:
        "3 livros de colorir infantis em PDF A4 para imprimir em casa: ABC Animais e Coisas, Formas, Letras e Números e Colorir por Números. Para crianças de 3 a 7 anos.",
      brand: { "@type": "Brand", name: SALES.brandName },
      image: `${SITE_URL}kit-pedagogico-og-1200x630.jpg`,
      offers: {
        "@type": "Offer",
        url: SITE_URL,
        priceCurrency: "BRL",
        price: SALES.priceValue,
        availability: "https://schema.org/InStock",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: SALES.faqs.map((faq) => ({
        "@type": "Question",
        name: text(faq.question),
        acceptedAnswer: { "@type": "Answer", text: text(faq.answer) },
      })),
    },
  ];
}
