import { useEffect, useState, type ReactNode } from "react";
import { ArrowDown, ArrowRight, ChevronDown, ShieldCheck } from "lucide-react";
import {
  BIBLIOTECA,
  BONUS,
  LIBRARY_HAS_ALL,
  LINES,
  SOON_BOOKS,
  booksOfLine,
  brl,
  checkoutHref,
  drawingsOf,
  hasBonus,
  kitOfLine,
  packTag,
  perBookCents,
  singlesCents,
  type Book,
  type Kit,
  type Line,
  type Offer,
  type Page,
  type SoonBook,
} from "../data/catalog";
import { SALES, type SalesFaq } from "../data/sales";
import { trackBuyClickForUrl } from "../lib/analytics";
import SiteLink from "./SiteLink";

/** "Comprar os 7 livros" só quando a biblioteca tem mesmo todos. */
export const buyLabel = (offer: Offer, kitLabel: string) => {
  if (offer.kind === "book") return "Comprar este livro";
  if (offer !== BIBLIOTECA) return kitLabel;
  return LIBRARY_HAS_ALL ? `Comprar os ${BIBLIOTECA.bookSlugs.length} livros` : "Comprar a biblioteca";
};

export type ButtonVariant = "primary" | "secondary" | "amber" | "ghost";

export function CheckoutLink({
  offer,
  label,
  variant,
  className = "",
}: {
  offer: { title: string; priceCents: number; checkoutUrl: string };
  label: string;
  variant: ButtonVariant;
  className?: string;
}) {
  return (
    <SiteLink
      href={checkoutHref(offer)}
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
  book: Pick<Book | SoonBook, "cover" | "coverHeight" | "alt">;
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
export function Price({ offer }: { offer: Offer }) {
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
    <div className={"clh-price"}>
      <p>
        {offer.bookSlugs.length}
        {"\u00a0"}livros avulsos: <s>{brl(singles)}</s>
      </p>
      <p className="clh-price-kit">
        {offer === BIBLIOTECA ? (LIBRARY_HAS_ALL ? "Todos:" : "Juntos:") : "No\u00a0kit:"} <strong>{brl(offer.priceCents)}</strong>
      </p>
      <p className="clh-saving">Economize {brl(singles - offer.priceCents)}</p>
    </div>
  );
}

/** Livro avulso na grade: capa inteira, idade, preço e compra. */
export function BookCard({ book, level = 3 }: { book: Book; level?: 3 | 4 }) {
  const Heading = `h${level}` as const;
  return (
    <li className="clh-card">
      <SiteLink href={`/${book.slug}`} className="clh-card-cover" tabIndex={-1} aria-hidden="true">
        <Cover book={book} decorative sizes="(min-width: 960px) 230px, (min-width: 640px) 200px, 38vw" />
      </SiteLink>
      <div className="clh-card-text">
        <Heading>
          <SiteLink href={`/${book.slug}`}>{book.name}</SiteLink>
        </Heading>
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

/** Livro anunciado: sem preço, sem página e sem compra. */
function SoonCard({ book }: { book: SoonBook }) {
  return (
    <li className="clh-card clh-card-soon">
      <div className="clh-card-cover">
        <Cover book={book} decorative sizes="(min-width: 960px) 230px, (min-width: 640px) 200px, 38vw" />
      </div>
      <div className="clh-card-text">
        <h4>{book.name}</h4>
        <p className="clh-book-age">{book.age}</p>
        <p>Em breve</p>
      </div>
    </li>
  );
}

/** Quadro do kit ou da biblioteca no meio dos livros, do mesmo tamanho deles. */
function OfferTile({ kit, title, button }: { kit: Kit; title: string; button: string }) {
  return (
    <li className="clh-card clh-card-library clh-on-purple">
      <h4>{title}</h4>
      <p>
        {kit.bookSlugs.length} livros e {drawingsOf(kit)}{"\u00a0"}desenhos por{"\u00a0"}
        {brl(kit.priceCents)}
      </p>
      <SiteLink href={`/${kit.slug}`} className="clh-btn clh-btn-amber">
        {button}
      </SiteLink>
    </li>
  );
}

/** Acima disto, o resto da linha fica atrás de "Ver mais". Par, para fechar as fileiras. */
const LINE_LIMIT = 8;

function CatalogLine({ line }: { line: Line }) {
  const books = booksOfLine(line);
  const soon = SOON_BOOKS.filter((book) => book.line === line.slug);
  const kit = kitOfLine(line);
  const first = books.slice(0, LINE_LIMIT);
  const rest = books.slice(LINE_LIMIT);
  if (!books.length && !soon.length) return null;
  const title = `${line.slug}-titulo`;
  return (
    <section id={line.slug} className="clh-line" aria-labelledby={title}>
      <div className="clh-line-head">
        <h3 id={title}>{line.title}</h3>
        {kit && (
          <SiteLink href={`/${kit.slug}`}>
            {kit.name}: {kit.bookSlugs.length} livros por {brl(kit.priceCents)}
          </SiteLink>
        )}
      </div>
      <ul className="clh-cards" data-cols="4">
        {first.map((book) => (
          <BookCard key={book.slug} book={book} level={4} />
        ))}
        {!rest.length && soon.map((book) => <SoonCard key={book.slug} book={book} />)}
        {/* Número ímpar deixaria um vazio no fim da fileira. */}
        {kit && !rest.length && (first.length + soon.length) % 2 === 1 && (
          <OfferTile kit={kit} title={"Quer levar o\u00a0kit?"} button="Ver o kit" />
        )}
      </ul>
      {rest.length > 0 && (
        <details className="clh-more">
          <summary className="clh-btn clh-btn-secondary">
            Ver mais {rest.length} {rest.length === 1 ? `livro ${line.one}` : `livros ${line.many}`}
          </summary>
          <ul className="clh-cards" data-cols="4">
            {rest.map((book) => (
              <BookCard key={book.slug} book={book} level={4} />
            ))}
            {soon.map((book) => (
              <SoonCard key={book.slug} book={book} />
            ))}
          </ul>
        </details>
      )}
    </section>
  );
}

/** Todos os livros, um grupo por linha. */
export function Catalog() {
  return (
    <>
      {LINES.map((line) => (
        <CatalogLine key={line.slug} line={line} />
      ))}
    </>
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
        <CheckoutLink offer={kit} label={buyLabel(kit, "Comprar o kit")} variant="primary" />
        <SiteLink href={`/${kit.slug}`} className="clh-btn clh-btn-secondary">
          Ver os livros
        </SiteLink>
      </div>
    </li>
  );
}

/** Pacote da home: compacto no celular (arte pequena ao lado), coluna no computador. */
export function PackCard({ kit }: { kit: Kit }) {
  const library = kit === BIBLIOTECA;
  const tag = packTag(kit);
  const count = kit.bookSlugs.length;
  return (
    <li id={library ? "biblioteca" : undefined} className={`clh-pack ${library ? "clh-pack-main clh-on-purple" : ""}`}>
      {tag && <p className="clh-badge">{tag}</p>}
      <SiteLink href={`/${kit.slug}`} className="clh-pack-art" tabIndex={-1} aria-hidden="true">
        <SquareImage src={kit.image} alt="" sizes="(min-width: 960px) 330px, 92px" />
      </SiteLink>
      <div className="clh-pack-text">
        <h3>
          <SiteLink href={`/${kit.slug}`}>{kit.name}</SiteLink>
        </h3>
        <p>
          {count} livros, {drawingsOf(kit)} desenhos
        </p>
        <p>De {kit.age}</p>
        <p>{brl(perBookCents(kit))} por livro</p>
      </div>
      <Price offer={kit} />
      <div className="clh-pack-buy">
        <CheckoutLink offer={kit} label={buyLabel(kit, "Comprar o kit")} variant={library ? "amber" : "primary"} />
        <SiteLink href={`/${kit.slug}`} className="clh-pack-more" aria-label={`Ver livros: ${kit.name}`}>
          Ver livros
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

/** Folhas por fileira no computador: 4, 5, ou 7 na tela larga. 12 fecha em 4+4+4, sem sobrar duas órfãs. */
const sheetCols = (count: number) => (count === 7 ? 7 : count <= 4 || count === 8 || count === 12 ? 4 : 5);

/** Folhas reais em fila: rolagem lateral no celular, grade no computador. */
export function Sheets({ pages, label }: { pages: Page[]; label: string }) {
  return (
    <div className="clh-sheets-scroll" role="region" aria-label={label} tabIndex={0}>
      <ul className="clh-sheets" data-cols={sheetCols(pages.length)}>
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
      <ul className="clh-sheets" data-cols={sheetCols(books.length)}>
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

/** Presente do 8º dia, logo abaixo da compra: nunca acima do preço nem do botão. */
export function BonusNote({ offer }: { offer: { checkoutUrl: string; bonus8dia?: boolean } }) {
  if (!hasBonus(offer)) return null;
  return (
    <div className="clh-bonus">
      <div className="clh-bonus-art" aria-hidden>
        {BONUS.images.map((src) => (
          <img key={src} src={src} alt="" width={240} height={339} loading="lazy" decoding="async" />
        ))}
      </div>
      <div>
        <p className="clh-bonus-title">
          <span>{BONUS.title[0]}</span> <span>{BONUS.title[1]}</span>
        </p>
        <p>{BONUS.body}</p>
      </div>
    </div>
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

/** Livros em grade. As colunas saem da quantidade, para a última fileira não ficar com um livro só. */
export function BookGrid({ books }: { books: Book[] }) {
  return (
    <ul className="clh-cards" data-cols={[1, 2, 3, 5, 6, 9].includes(books.length) ? 3 : 4}>
      {books.map((book) => (
        <BookCard key={book.slug} book={book} />
      ))}
    </ul>
  );
}
