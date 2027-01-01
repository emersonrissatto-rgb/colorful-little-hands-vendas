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
  MobileBar,
  PackCard,
  SampleLink,
  Sheets,
  SquareImage,
} from "../components/shop";
import SiteLink from "../components/SiteLink";
import {
  BIBLIOTECA,
  BOOKS,
  KIT_PEDAGOGICO,
  KIT_PERSONAGENS,
  LIBRARY_HAS_ALL,
  LINE_KITS,
  PACKS,
  booksOf,
  brl,
  sameDrawings,
  singlesPriceText,
} from "../data/catalog";
import { GROUP_PAGES, isOnSale, itemsOfGroup } from "../data/lancamentos";
import { HOME_FAQS, SALES } from "../data/sales";
import "../styles/clh-tokens.css";

/** A foto "Por dentro" da home é a do Kit Pedagógico, de onde sai a amostra. */
const inside = KIT_PEDAGOGICO.inside!;
const book = (slug: string) => BOOKS.find((item) => item.slug === slug)!;

const libraryCount = BIBLIOTECA.bookSlugs.length;
const packsLead = `${LINE_KITS.map((kit, i) => `${i ? "outro" : "Um"} ${kit.pitch}`).join(", ")}. A biblioteca junta ${LIBRARY_HAS_ALL ? "os " : ""}${libraryCount}\u00a0livros.`;

export default function Home() {
  const drawings = sameDrawings(BOOKS);

  return (
    <div className="clh-page">
      <a href="#conteudo" className="clh-skip">
        Pular para o conteúdo
      </a>
      <CookieNotice view={PACKS} />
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

        {/* #biblioteca fica no cartão dela. #oferta era a oferta do kit na página antiga. Links já publicados continuam valendo. */}
        <section data-hide-bar id="kits" className="clh-section clh-packs-section" aria-labelledby="kits-titulo">
          <span id="oferta" />
          <div className="clh-wrap">
            <h2 id="kits-titulo" className="clh-heading">
              Escolha seu&nbsp;pacote
            </h2>
            <p className="clh-lead">{packsLead}</p>
            <ul className="clh-packs">
              {PACKS.map((kit) => (
                <PackCard key={kit.slug} kit={kit} />
              ))}
            </ul>
            <p className="clh-note">{SALES.offerNote}</p>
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
            {/* Lançamentos: uma linha só. O foco da home é o que já está à venda. */}
            {GROUP_PAGES.length > 0 && (
              <p className="clh-catalog-new">
                {GROUP_PAGES.some((page) => itemsOfGroup(page.slug).some(isOnSale)) ? "Novidades:" : "Em breve:"}{" "}
                {GROUP_PAGES.map((page, i) => (
                  <span key={page.slug}>
                    {i > 0 && " e "}
                    <SiteLink href={`/${page.slug}`}>
                      {itemsOfGroup(page.slug).length} {page.name.toLowerCase()}
                    </SiteLink>
                  </span>
                ))}
              </p>
            )}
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
