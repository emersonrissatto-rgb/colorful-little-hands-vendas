import { Check } from "lucide-react";
import CookieNotice from "../components/CookieNotice";
import SampleForm from "../components/SampleForm";
import SiteFooter from "../components/SiteFooter";
import SiteHeader from "../components/SiteHeader";
import {
  BookSheets,
  Catalog,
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
import SiteLink from "../components/SiteLink";
import {
  BIBLIOTECA,
  BOOKS,
  KITS,
  KIT_PEDAGOGICO,
  KIT_PERSONAGENS,
  LIBRARY_HAS_ALL,
  LINE_KITS,
  booksOf,
  brl,
  countByLine,
  drawingsOf,
  perBookCents,
  sameDrawings,
  singlesPriceText,
} from "../data/catalog";
import { HOME_FAQS, SALES } from "../data/sales";
import "../styles/clh-tokens.css";

/** A foto "Por dentro" da home é a do Kit Pedagógico, de onde sai a amostra. */
const inside = KIT_PEDAGOGICO.inside!;
const book = (slug: string) => BOOKS.find((item) => item.slug === slug)!;

/** O selo só aparece enquanto for verdade. */
const libraryIsCheapest = KITS.every((kit) => kit === BIBLIOTECA || perBookCents(kit) > perBookCents(BIBLIOTECA));
const libraryCount = BIBLIOTECA.bookSlugs.length;
const kitsLead = LINE_KITS.map((kit, i) => `${i ? "outro" : "Um"} ${kit.pitch}`).join(", ");

export default function Home() {
  const drawings = sameDrawings(BOOKS);

  return (
    <div className="clh-page">
      <a href="#conteudo" className="clh-skip">
        Pular para o conteúdo
      </a>
      <CookieNotice productUrl={BIBLIOTECA.checkoutUrl} />
      <SiteHeader home />

      <main id="conteudo" tabIndex={-1}>
        <section data-hide-bar className="clh-hero clh-on-purple" aria-labelledby="titulo">
          <div className="clh-wrap">
            <div className="clh-hero-copy">
              <h1 id="titulo" className="clh-title">
                {SALES.heroTitle}
              </h1>
              <p className="clh-lead">{SALES.tagline}</p>
              <div className="clh-actions">
                <SampleLink href="#amostra" label={SALES.heroSampleLabel} variant="amber" />
                <a href="#livros" className="clh-btn clh-btn-ghost">
                  Ver os {BOOKS.length} livros
                </a>
              </div>
              <ul className="clh-facts" aria-label="Pagamento, entrega e garantia">
                {SALES.heroFacts.map((fact) => (
                  <li key={fact}>
                    <Check size={16} strokeWidth={3} aria-hidden />
                    {fact}
                  </li>
                ))}
              </ul>
            </div>

            <div className="clh-fan">
              <img className="clh-sheet clh-fan-p1" src={SALES.samplePages[0].src} alt="" width={560} height={792} />
              <img className="clh-sheet clh-fan-p2" src={SALES.samplePages[5].src} alt="" width={560} height={792} />
              <div className="clh-fan-c1">
                <Cover book={book("abc")} sizes="(min-width: 960px) 260px, 38vw" eager />
              </div>
              <div className="clh-fan-c3">
                <Cover book={book("axolote")} sizes="(min-width: 960px) 260px, 38vw" eager />
              </div>
              <div className="clh-fan-c2">
                <Cover book={book("capivara")} sizes="(min-width: 960px) 300px, 44vw" eager />
              </div>
            </div>
          </div>
        </section>

        <section data-hide-bar id="amostra" className="clh-section" aria-labelledby="amostra-titulo">
          <div className="clh-wrap">
            <div className="clh-sample-head">
              <div>
                <h2 id="amostra-titulo" className="clh-heading">
                  {SALES.sampleTitle}
                </h2>
                <p className="clh-lead">{SALES.sampleBody}</p>
                <p className="clh-note">{SALES.sampleNote}</p>
              </div>
              <SampleForm />
            </div>
          </div>
          <Sheets pages={SALES.samplePages} label={`As ${SALES.samplePages.length} páginas da amostra grátis`} />
        </section>

        <section data-hide-bar id="biblioteca" className="clh-offer clh-on-purple" aria-labelledby="biblioteca-titulo">
          <div className="clh-wrap">
            <SquareImage src={BIBLIOTECA.image} alt={BIBLIOTECA.imageAlt} sizes="(min-width: 768px) 520px, 92vw" />
            <div>
              {libraryIsCheapest && <p className="clh-badge">Melhor custo por livro</p>}
              <h2 id="biblioteca-titulo" className="clh-heading">
                {BIBLIOTECA.name}: {LIBRARY_HAS_ALL && "os "}
                {libraryCount} livros de uma&nbsp;vez
              </h2>
              <ul>
                {[
                  `${drawingsOf(BIBLIOTECA)} desenhos em PDF A4`,
                  countByLine(BIBLIOTECA.bookSlugs),
                  `Cada livro sai por ${brl(perBookCents(BIBLIOTECA))}`,
                ].map((item) => (
                  <li key={item}>
                    <Check size={20} strokeWidth={3} aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="clh-offer-buy">
              <Price offer={BIBLIOTECA} large />
              <div className="clh-actions">
                <CheckoutLink offer={BIBLIOTECA} label={buyLabel(BIBLIOTECA, "")} variant="amber" />
                <SiteLink href={`/${BIBLIOTECA.slug}`} className="clh-btn clh-btn-ghost">
                  Ver o que vem
                </SiteLink>
              </div>
              <p className="clh-note">{SALES.offerNote}</p>
            </div>
          </div>
        </section>

        {/* #oferta era a oferta do kit na página antiga: links já publicados continuam caindo nos kits. */}
        <section id="kits" className="clh-section" aria-labelledby="kits-titulo">
          <span id="oferta" />
          <div className="clh-wrap">
            <h2 id="kits-titulo" className="clh-heading">
              Ou escolha um&nbsp;kit
            </h2>
            <p className="clh-lead">{kitsLead}.</p>
            <ul className="clh-kits">
              {LINE_KITS.map((kit) => (
                <KitCard key={kit.slug} kit={kit} />
              ))}
            </ul>
          </div>
        </section>

        <section id="livros" className="clh-section clh-tinted" aria-labelledby="livros-titulo">
          <div className="clh-wrap">
            <h2 id="livros-titulo" className="clh-heading">
              Só um livro? Também&nbsp;pode
            </h2>
            <p className="clh-lead">
              Cada livro {drawings ? `tem ${drawings} desenhos em PDF A4 e ` : "vem em PDF A4 e "}
              custa {singlesPriceText()}.
            </p>
            <Catalog />
            <p className="clh-catalog-end">
              {LIBRARY_HAS_ALL ? "Quer todos os livros?" : "Quer levar mais livros?"}{" "}
              <SiteLink href={`/${BIBLIOTECA.slug}`}>
                {BIBLIOTECA.name}: {libraryCount} livros por {brl(BIBLIOTECA.priceCents)}
              </SiteLink>
            </p>
          </div>
        </section>

        <section id="por-dentro" className="clh-section" aria-labelledby="dentro-titulo">
          <div className="clh-wrap clh-inside">
            <SquareImage src={inside.image} alt={inside.alt} sizes="(min-width: 768px) 520px, 92vw" />
            <div>
              <h2 id="dentro-titulo" className="clh-heading">
                {SALES.insideTitle}
              </h2>
              <InsideFacts />
            </div>
          </div>
          <div className="clh-wrap clh-inside-more">
            <h3>E por dentro dos livros de&nbsp;personagens</h3>
          </div>
          <BookSheets books={booksOf(KIT_PERSONAGENS)} label="Uma página de cada livro de personagens" />
        </section>

        <HowItWorks />
        <FaqSection faqs={HOME_FAQS} />
      </main>

      <SiteFooter />

      <MobileBar>
        <SampleLink href="#amostra" label="Amostra grátis" variant="secondary" />
        <CheckoutLink offer={BIBLIOTECA} label={`${libraryCount} livros ${brl(BIBLIOTECA.priceCents)}`} variant="primary" />
      </MobileBar>
    </div>
  );
}
