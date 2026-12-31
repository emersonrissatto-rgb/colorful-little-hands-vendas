import { useEffect, useState, type ReactNode } from "react";
import { ArrowDown, ArrowRight, ChevronDown, ShieldCheck } from "lucide-react";
import {
  BIBLIOTECA,
  booksOf,
  brl,
  drawingsOf,
  singlesCents,
  type Book,
  type Kit,
  type Offer,
  type Page,
} from "../data/catalog";
import { SALES, type SalesFaq } from "../data/sales";
import { trackBuyClickForUrl } from "../lib/analytics";
import SiteLink from "./SiteLink";

export type ButtonVariant = "primary" | "secondary" | "amber" | "ghost";

export function CheckoutLink({
  offer,
  label,
  variant,
  className = "",
}: {
  offer: Offer;
  label: string;
  variant: ButtonVariant;
  className?: string;
}) {
  return (
    <SiteLink
      href={offer.checkoutUrl}
      aria-label={`${label}: ${offer.title}, ${brl(offer.priceCents)}`}
      onClick={() => trackBuyClickForUrl(offer.checkoutUrl)}
      className={`clh-btn clh-btn-${variant} ${className}`}
    >
      {label}
      <ArrowRight size={19} aria-hidden />
    </SiteLink>
  );
}

/** Leva ao formulário da amostra. O PDF chega por e-mail. */
export function SampleLink({
  href,
  label,
  variant,
}: {
  href: "#amostra" | "/amostra-gratis";
  label: string;
  variant: ButtonVariant;
}) {
  return (
    <SiteLink href={href} className={`clh-btn clh-btn-${variant}`}>
      {href === "#amostra" && <ArrowDown size={19} aria-hidden />}
      {label}
    </SiteLink>
  );
}

export function Cover({
  book,
  sizes,
  eager = false,
  decorative = false,
}: {
  book: Book;
  sizes: string;
  eager?: boolean;
  /** O nome do livro já está escrito ao lado: o leitor de tela não repete. */
  decorative?: boolean;
}) {
  return (
    <picture>
      <source
        type="image/webp"
        srcSet={`${book.cover}-480.webp 480w, ${book.cover}-720.webp 720w`}
        sizes={sizes}
      />
      <img
        src={`${book.cover}-480.jpg`}
        srcSet={`${book.cover}-480.jpg 480w, ${book.cover}-720.jpg 720w`}
        sizes={sizes}
        width={720}
        height={book.coverHeight}
        alt={decorative ? "" : book.alt}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : undefined}
        decoding="async"
      />
    </picture>
  );
}

export function SquareImage({
  src,
  alt,
  sizes,
  eager = false,
}: {
  src: string;
  alt: string;
  sizes: string;
  eager?: boolean;
}) {
  return (
    <img
      className="clh-square"
      src={`${src}-1080.webp`}
      srcSet={`${src}-560.webp 560w, ${src}-1080.webp 1080w`}
      sizes={sizes}
      alt={alt}
      width={1080}
      height={1080}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : undefined}
      decoding="async"
    />
  );
}

/** Kit: soma dos avulsos (riscada), preço e economia, nessa ordem. Livro: só o preço. */
export function Price({ offer, large = false }: { offer: Offer; large?: boolean }) {
  if (offer.kind === "book") {
    return (
      <div className="clh-price">
        <p className="clh-price-kit">
          <strong>{brl(offer.priceCents)}</strong>
        </p>
      </div>
    );
  }
  const singles = singlesCents(offer);
  return (
    <div className={`clh-price ${large ? "clh-price-large" : ""}`}>
      <p>
        {offer.bookSlugs.length}
        {"\u00a0"}livros avulsos: <s>{brl(singles)}</s>
      </p>
      <p className="clh-price-kit">
        {offer === BIBLIOTECA ? "Todos:" : "No\u00a0kit:"} <strong>{brl(offer.priceCents)}</strong>
      </p>
      <p className="clh-saving">Economize {brl(singles - offer.priceCents)}</p>
    </div>
  );
}

/** Livro avulso na grade: capa inteira, idade, preço e compra. */
export function BookCard({ book }: { book: Book }) {
  return (
    <li className="clh-card">
      <SiteLink href={`/${book.slug}`} className="clh-card-cover" tabIndex={-1} aria-hidden="true">
        <Cover book={book} decorative sizes="(min-width: 960px) 230px, (min-width: 640px) 200px, 38vw" />
      </SiteLink>
      <div className="clh-card-text">
        <h3>
          <SiteLink href={`/${book.slug}`}>{book.name}</SiteLink>
        </h3>
        <p className="clh-book-age">{book.age}</p>
        <p>{book.drawings} desenhos</p>
      </div>
      <div className="clh-card-buy">
        <strong>{brl(book.priceCents)}</strong>
        <CheckoutLink offer={book} label="Comprar" variant="secondary" />
      </div>
    </li>
  );
}

/** Último quadro da grade, do mesmo tamanho dos livros. */
export function LibraryCard() {
  return (
    <li className="clh-card clh-card-library clh-on-purple">
      <h3>Quer todos os livros?</h3>
      <p>
        Os {BIBLIOTECA.bookSlugs.length} juntos por {brl(BIBLIOTECA.priceCents)}, com {drawingsOf(BIBLIOTECA)}
        {"\u00a0"}desenhos
      </p>
      <SiteLink href={`/${BIBLIOTECA.slug}`} className="clh-btn clh-btn-amber">
        Ver a biblioteca
      </SiteLink>
    </li>
  );
}

export function KitCard({ kit, extra }: { kit: Kit; extra?: string }) {
  return (
    <li className="clh-kit">
      <SiteLink href={`/${kit.slug}`} tabIndex={-1} aria-hidden="true">
        <SquareImage src={kit.image} alt="" sizes="(min-width: 768px) 540px, 92vw" />
      </SiteLink>
      <h3>
        <SiteLink href={`/${kit.slug}`}>{kit.name}</SiteLink>
      </h3>
      <p>
        {drawingsOf(kit)} desenhos em {kit.bookSlugs.length} livros, de {kit.age.replace(/ /g, "\u00a0")}.{" "}
        {extra ?? kit.body}
      </p>
      <Price offer={kit} />
      <div className="clh-actions">
        <CheckoutLink offer={kit} label={kit === BIBLIOTECA ? "Comprar os 7 livros" : "Comprar o kit"} variant="primary" />
        <SiteLink href={`/${kit.slug}`} className="clh-btn clh-btn-secondary">
          Ver os livros
        </SiteLink>
      </div>
    </li>
  );
}

function Sheet({ page }: { page: Page }) {
  return (
    <img
      className="clh-sheet"
      src={page.src}
      alt={page.alt}
      width={560}
      height={792}
      loading="lazy"
      decoding="async"
    />
  );
}

/** Folhas reais em fila: rolagem lateral no celular, grade no computador. */
export function Sheets({ pages, label }: { pages: Page[]; label: string }) {
  return (
    <div className="clh-sheets-scroll" role="region" aria-label={label} tabIndex={0}>
      <ul className="clh-sheets" data-count={pages.length}>
        {pages.map((page) => (
          <li key={page.src}>
            <Sheet page={page} />
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Uma página de cada livro, com o nome dele embaixo. */
export function BookSheets({ books, label }: { books: Book[]; label: string }) {
  return (
    <div className="clh-sheets-scroll" role="region" aria-label={label} tabIndex={0}>
      <ul className="clh-sheets" data-count={books.length}>
        {books.map((book) => (
          <li key={book.slug}>
            <Sheet page={book.pages[0]} />
            <SiteLink href={`/${book.slug}`} className="clh-sheet-name">
              {book.name}
            </SiteLink>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function InsideFacts() {
  return (
    <dl>
      {SALES.insideFacts.map((fact) => (
        <div key={fact.title}>
          <dt>{fact.title}</dt>
          <dd>{fact.body}</dd>
        </div>
      ))}
    </dl>
  );
}

export function HowItWorks() {
  return (
    <section className="clh-section clh-how" aria-labelledby="como-titulo">
      <div className="clh-wrap">
        <h2 id="como-titulo" className="clh-heading">
          {SALES.howTitle}
        </h2>
        <ol>
          {SALES.steps.map((step, i) => (
            <li key={step.title}>
              <span aria-hidden>{i + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function FaqSection({ faqs }: { faqs: SalesFaq[] }) {
  return (
    <section id="duvidas" className="clh-section" aria-labelledby="duvidas-titulo">
      <div className="clh-wrap clh-faq">
        <div>
          <h2 id="duvidas-titulo" className="clh-heading">
            {SALES.faqTitle}
          </h2>
          <div className="clh-guarantee">
            <ShieldCheck size={32} aria-hidden />
            <h3>{SALES.guaranteeTitle}</h3>
            <p>{SALES.guaranteeBody}</p>
          </div>
        </div>
        {/* <details> nativo: abre pelo teclado e funciona mesmo sem JavaScript */}
        <div className="clh-faq-list">
          {faqs.map((faq, i) => (
            <details key={faq.question} name="duvidas" open={i === 0}>
              <summary>
                <h3>{faq.question}</h3>
                <ChevronDown size={22} aria-hidden />
              </summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * Barra fixa do celular. Some enquanto algum trecho marcado com
 * `data-hide-bar` está na tela, porque ali os mesmos botões já aparecem.
 */
export function MobileBar({ children }: { children: ReactNode }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const onScreen = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) onScreen.add(entry.target);
          else onScreen.delete(entry.target);
        }
        setVisible(onScreen.size === 0);
      },
      { rootMargin: "-10% 0px -10% 0px" },
    );
    document.querySelectorAll("[data-hide-bar]").forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="clh-mobile-bar" data-visible={visible} aria-hidden={!visible}>
      {children}
    </div>
  );
}

/** Livros do kit, na ordem do catálogo. */
export function BookGrid({ kit, withLibrary = false }: { kit: Kit; withLibrary?: boolean }) {
  const books = booksOf(kit);
  return (
    <ul className="clh-cards" data-count={books.length}>
      {books.map((book) => (
        <BookCard key={book.slug} book={book} />
      ))}
      {withLibrary && <LibraryCard />}
    </ul>
  );
}
