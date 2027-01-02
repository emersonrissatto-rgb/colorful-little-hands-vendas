import { Check } from "lucide-react";
import CookieNotice from "../components/CookieNotice";
import SiteFooter from "../components/SiteFooter";
import SiteHeader from "../components/SiteHeader";
import SiteLink from "../components/SiteLink";
import { NewKitCards } from "../components/novos";
import { ACTIVITY_KITS, isOnSale } from "../data/lancamentos";
import {
  BonusNote,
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
  buyLabel,
} from "../components/shop";
import {
  BIBLIOTECA,
  KIT_PEDAGOGICO,
  LIBRARY_HAS_ALL,
  booksOf,
  booksOfLine,
  brl,
  drawingsOf,
  includesOffer,
  kitOfLine,
  lineHref,
  lineOf,
  lineOfKit,
  sameDrawings,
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
  const inside = offer.kind === "kit" ? offer.inside : undefined;
  return (
    <section className="clh-section" aria-labelledby="dentro-titulo">
      <div className={`clh-wrap ${inside ? "clh-inside" : "clh-inside-wide"}`}>
        {inside && (
          <SquareImage src={inside.image} alt={inside.alt} sizes="(min-width: 768px) 520px, 92vw" />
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

/** Só com link de compra: a página do Kit Pedagógico não anuncia o que ainda não vende. */
const activityKits = ACTIVITY_KITS.filter(isOnSale);

function CrossSell({ offer }: { offer: Offer }) {
  if (offer === BIBLIOTECA) return null;
  const count = (item: Offer) => (item.kind === "kit" ? item.bookSlugs.length : 1);
  // A conta só vale se o kit trouxer tudo o que está nesta página.
  const more = (kit: Kit) => {
    if (!includesOffer(kit, offer)) return undefined;
    const extra = count(kit) - count(offer);
    return `${extra === 1 ? "É mais 1 livro" : `São mais ${extra} livros`} por ${brl(kit.priceCents - offer.priceCents)} a\u00a0mais.`;
  };
  const lineKit = offer.kind === "book" ? kitOfLine(lineOf(offer)) : undefined;
  const kits = lineKit ? [lineKit, BIBLIOTECA] : [BIBLIOTECA];
  const inAll = kits.every((kit) => includesOffer(kit, offer));
  let title = "Conheça também";
  if (inAll && offer.kind === "book") title = "Leve mais livros e pague menos em\u00a0cada";
  else if (inAll) title = `Leve ${LIBRARY_HAS_ALL ? "os " : ""}${count(BIBLIOTECA)} livros de uma\u00a0vez`;
  return (
    <section className="clh-section clh-tinted" aria-labelledby="mais-titulo">
      <div className="clh-wrap">
        <h2 id="mais-titulo" className="clh-heading">
          {title}
        </h2>
        <ul className="clh-kits" data-count={kits.length}>
          {kits.map((kit) => (
            <KitCard key={kit.slug} kit={kit} extra={more(kit)} />
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Livro: outros da mesma linha. Kit: livros da linha que não vêm nele. */
function SameLine({ offer }: { offer: Offer }) {
  const line = offer.kind === "book" ? lineOf(offer) : lineOfKit(offer);
  if (!line) return null;
  const all = booksOfLine(line).filter((book) => (offer.kind === "kit" ? !includesOffer(offer, book) : book !== offer));
  const books = offer.kind === "book" ? all.slice(0, 4) : all;
  if (!books.length) return null;
  return (
    <section className="clh-section clh-same-line" aria-labelledby="linha-titulo">
      <div className="clh-wrap">
        <h2 id="linha-titulo" className="clh-heading">
          {offer.kind === "book"
            ? `${books.length === 1 ? "Outro livro" : "Outros livros"} ${books.length === 1 ? line.one : line.many}`
            : "Vendidos à parte, fora do\u00a0kit"}
        </h2>
        <BookGrid books={books} />
      </div>
    </section>
  );
}

export default function OfferPage({ offer }: { offer: Offer }) {
  const line = offer.kind === "book" ? lineOf(offer) : undefined;
  const drawingsEach = offer.kind === "kit" ? sameDrawings(booksOf(offer)) : null;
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
      <CookieNotice view={offer} />
      <SiteHeader current={offer.slug} />

      <main id="conteudo" tabIndex={-1}>
        <section
          data-hide-bar
          data-oferta={offer.slug}
          className={`clh-hero clh-on-purple clh-hero-${offer.kind}`}
          aria-labelledby="titulo"
        >
          <div className="clh-wrap">
            <div className="clh-hero-copy">
              <nav aria-label="Você está em" className="clh-crumbs">
                <SiteLink href="/">Início</SiteLink>
                <span aria-hidden>/</span>
                {line && (
                  <>
                    <SiteLink href={lineHref(line)}>{line.name}</SiteLink>
                    <span aria-hidden className="clh-crumb-here">/</span>
                  </>
                )}
                <span aria-current="page" className="clh-crumb-here">{offer.name}</span>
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
                  label={buyLabel(offer, "Comprar o kit completo")}
                  variant="amber"
                />
                <SampleLink href="/amostra-gratis" label="Quero a amostra grátis" variant="ghost" />
              </div>
              <p className="clh-note">{SALES.offerNote}</p>
              {offer.kind === "kit" && <BonusNote offer={offer} />}
            </div>
            <div className="clh-hero-art">
              {offer.kind === "book" ? (
                <Cover book={offer} sizes="(min-width: 960px) 420px, min(42vw, 16rem)" eager />
              ) : (
                <SquareImage src={offer.image} alt={offer.imageAlt} sizes="(min-width: 960px) 540px, min(66vw, 24rem)" eager />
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
                {offer.booksLead ??
                  `${drawingsEach ? `Cada livro tem ${drawingsEach} desenhos. ` : ""}Se preferir, leve só\u00a0um.`}
              </p>
              <BookGrid books={booksOf(offer)} />
            </div>
          </section>
        )}

        {/* Kit com foto "Por dentro" já mostra as páginas nela. */}
        {offer.kind === "kit" && !offer.inside && <PagesSection offer={offer} />}

        {offer === KIT_PEDAGOGICO && activityKits.length > 0 && (
          <section className="clh-section" aria-labelledby="atividades-titulo">
            <div className="clh-wrap">
              <h2 id="atividades-titulo" className="clh-heading">
                Depois das letras, as primeiras&nbsp;palavras
              </h2>
              <NewKitCards kits={activityKits} />
            </div>
          </section>
        )}
        <CrossSell offer={offer} />
        <SameLine offer={offer} />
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
