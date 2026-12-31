import { Check } from "lucide-react";
import CookieNotice from "../components/CookieNotice";
import SiteFooter from "../components/SiteFooter";
import SiteHeader from "../components/SiteHeader";
import SiteLink from "../components/SiteLink";
import {
  BookGrid,
  BookSheets,
  CheckoutLink,
  Cover,
  FaqSection,
  HowItWorks,
  InsideFacts,
  KitCard,
  MobileBar,
  Price,
  SampleLink,
  Sheets,
  SquareImage,
} from "../components/shop";
import {
  BIBLIOTECA,
  KIT_PEDAGOGICO,
  KIT_PERSONAGENS,
  booksOf,
  brl,
  drawingsOf,
  kitOf,
  type Kit,
  type Offer,
} from "../data/catalog";
import { SALES, offerFaqs } from "../data/sales";
import "../styles/clh-tokens.css";

/** Páginas reais: várias do livro, ou uma de cada livro nos kits. */
function PagesSection({ offer }: { offer: Offer }) {
  if (offer.kind === "kit") {
    return (
      <section id="por-dentro" className="clh-section clh-pages-kit" aria-labelledby="paginas-titulo">
        <div className="clh-wrap">
          <h2 id="paginas-titulo" className="clh-heading">
            Uma página de cada&nbsp;livro
          </h2>
        </div>
        <BookSheets books={booksOf(offer)} label="Uma página de cada livro" />
      </section>
    );
  }
  return (
    <section id="por-dentro" className="clh-section" aria-labelledby="paginas-titulo">
      <div className="clh-wrap">
        <h2 id="paginas-titulo" className="clh-heading">
          Por dentro do&nbsp;livro
        </h2>
        <p className="clh-lead">
          {offer.inSample
            ? "Páginas de verdade, que também vêm na amostra grátis. Imprima e teste antes de\u00a0comprar."
            : `Páginas de verdade, do jeito que saem na impressora. São ${offer.drawings} desenhos como\u00a0estes.`}
        </p>
      </div>
      <Sheets pages={offer.pages} label={`Páginas do livro ${offer.title}`} />
    </section>
  );
}

function InsideSection({ offer }: { offer: Offer }) {
  const pedagogico = offer === KIT_PEDAGOGICO;
  return (
    <section className="clh-section" aria-labelledby="dentro-titulo">
      <div className={`clh-wrap ${pedagogico ? "clh-inside" : "clh-inside-wide"}`}>
        {pedagogico && (
          <SquareImage src={SALES.insideImage} alt={SALES.insideImageAlt} sizes="(min-width: 768px) 520px, 92vw" />
        )}
        <div>
          <h2 id="dentro-titulo" className="clh-heading">
            {SALES.insideTitle}
          </h2>
          <InsideFacts />
        </div>
      </div>
    </section>
  );
}

function CrossSell({ offer }: { offer: Offer }) {
  if (offer === BIBLIOTECA) return null;
  const more = (kit: Kit, base: Offer, count: number) =>
    `São mais ${count} livros por ${brl(kit.priceCents - base.priceCents)} a\u00a0mais.`;
  const count = (item: Offer) => (item.kind === "kit" ? item.bookSlugs.length : 1);
  const kits = offer.kind === "book" ? [kitOf(offer), BIBLIOTECA] : [BIBLIOTECA];
  return (
    <section className="clh-section clh-tinted" aria-labelledby="mais-titulo">
      <div className="clh-wrap">
        <h2 id="mais-titulo" className="clh-heading">
          {offer.kind === "book" ? "Leve mais livros e pague menos em\u00a0cada" : "Leve os 7 livros de uma\u00a0vez"}
        </h2>
        <ul className="clh-kits" data-count={kits.length}>
          {kits.map((kit) => (
            <KitCard key={kit.slug} kit={kit} extra={more(kit, offer, count(kit) - count(offer))} />
          ))}
        </ul>
      </div>
    </section>
  );
}

export default function OfferPage({ offer }: { offer: Offer }) {
  const facts = [
    `${drawingsOf(offer)} desenhos em PDF A4`,
    `Para crianças de ${offer.age.replace(/ /g, "\u00a0")}`,
    "Imprima em casa quantas vezes quiser",
    "7\u00a0dias de garantia pela Kiwify",
  ];

  return (
    <div className="clh-page">
      <a href="#conteudo" className="clh-skip">
        Pular para o conteúdo
      </a>
      <CookieNotice productUrl={offer.checkoutUrl} />
      <SiteHeader />

      <main id="conteudo" tabIndex={-1}>
        <section
          data-hide-bar
          className={`clh-hero clh-on-purple clh-hero-${offer.kind}`}
          aria-labelledby="titulo"
        >
          <div className="clh-wrap">
            <div className="clh-hero-copy">
              <nav aria-label="Você está em" className="clh-crumbs">
                <SiteLink href="/">Início</SiteLink>
                <span aria-hidden>/</span>
                {offer.kind === "book" ? (
                  <SiteLink href="/#livros">Livros</SiteLink>
                ) : (
                  <SiteLink href="/#kits">Kits</SiteLink>
                )}
              </nav>
              <h1 id="titulo" className="clh-title">
                {offer.title}
              </h1>
              <p className="clh-lead">{offer.body}</p>
              <ul className="clh-checks">
                {facts.map((fact) => (
                  <li key={fact}>
                    <Check size={20} strokeWidth={3} aria-hidden />
                    {fact}
                  </li>
                ))}
              </ul>
              <Price offer={offer} />
              <div className="clh-actions">
                <CheckoutLink
                  offer={offer}
                  label={
                    offer.kind === "book"
                      ? "Comprar este livro"
                      : offer === BIBLIOTECA
                        ? "Comprar os 7 livros"
                        : "Comprar o kit completo"
                  }
                  variant="amber"
                />
                <SampleLink href="/amostra-gratis" label="Quero a amostra grátis" variant="ghost" />
              </div>
              <p className="clh-note">{SALES.offerNote}</p>
            </div>
            <div className="clh-hero-art">
              {offer.kind === "book" ? (
                <Cover book={offer} sizes="(min-width: 960px) 420px, 62vw" eager />
              ) : (
                <SquareImage src={offer.image} alt={offer.imageAlt} sizes="(min-width: 960px) 540px, 92vw" eager />
              )}
            </div>
          </div>
        </section>

        {offer.kind === "book" && <PagesSection offer={offer} />}

        {offer.kind === "kit" && (
          <section id="livros" className="clh-section" aria-labelledby="livros-titulo">
            <div className="clh-wrap">
              <h2 id="livros-titulo" className="clh-heading">
                Os {offer.bookSlugs.length} livros que vêm {offer === BIBLIOTECA ? "na\u00a0biblioteca" : "no\u00a0kit"}
              </h2>
              <p className="clh-lead">
                {offer === KIT_PERSONAGENS
                  ? "Cada personagem tem o seu livro. Se preferir, leve só\u00a0um."
                  : "Cada livro tem 50 desenhos. Se preferir, leve só\u00a0um."}
              </p>
              <BookGrid kit={offer} />
            </div>
          </section>
        )}

        {/* O Kit Pedagógico já mostra as páginas na montagem "Por dentro do kit". */}
        {offer.kind === "kit" && offer !== KIT_PEDAGOGICO && <PagesSection offer={offer} />}

        <CrossSell offer={offer} />
        <InsideSection offer={offer} />
        <HowItWorks />
        <FaqSection faqs={offerFaqs(offer)} />
      </main>

      <SiteFooter />

      <MobileBar>
        <SampleLink href="/amostra-gratis" label="Amostra grátis" variant="secondary" />
        <CheckoutLink offer={offer} label={`Comprar ${brl(offer.priceCents)}`} variant="primary" />
      </MobileBar>
    </div>
  );
}
