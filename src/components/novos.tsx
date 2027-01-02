/** Cartões, preço e botões dos livros novos (src/data/novos.ts). */
import { Clock } from "lucide-react";
import { BIBLIOTECA, brl, countByLine, listOf, type Book } from "../data/catalog";
import {
  EXPANDIDA,
  expandidaLinkText,
  isOnSale,
  newSinglesCents,
  notSoldAlone,
  onlyInKit,
  unitsText,
  type ActivityKit,
  type NewItem,
  type NewKit,
  type NewOffer,
} from "../data/lancamentos";
import SiteLink from "./SiteLink";
import { BookCard, CheckoutLink, Cover, SquareImage, type ButtonVariant } from "./shop";

const SOON_ID = "checkout-em-breve";

/**
 * Lugar do botão de comprar enquanto não há link da Kiwify. Recebe o foco e é
 * anunciado como indisponível, com o motivo; não sai da página nem gera evento.
 */
export function SoonButton({ offer }: { offer: NewOffer }) {
  return (
    <a
      href={`#${SOON_ID}`}
      role="link"
      aria-disabled="true"
      aria-describedby={SOON_ID}
      aria-label={`Em breve: ${offer.title}`}
      onClick={(event) => event.preventDefault()}
      className="clh-btn clh-btn-soon"
    >
      <Clock size={19} aria-hidden />
      Em breve
    </a>
  );
}

/** Explica o "Em breve". Uma por página, com o destino de todos os botões dela. */
export function SoonNote({ many = false }: { many?: boolean }) {
  return (
    <p id={SOON_ID} className="clh-note clh-soon-note">
      {many ? "Os títulos com “Em breve” ainda não estão à venda." : "Ainda não está à venda."} Para colorir hoje, peça os{" "}
      <SiteLink href="/amostra-gratis">10 desenhos grátis</SiteLink> ou veja os{" "}
      <SiteLink href="/#livros">livros que já estão à venda</SiteLink>.
    </p>
  );
}

/** Comprar, se o produto tiver link próprio; senão, "Em breve". */
export function BuyOrSoon({ offer, label, variant }: { offer: NewOffer; label: string; variant: ButtonVariant }) {
  return isOnSale(offer) ? <CheckoutLink offer={offer} label={label} variant={variant} /> : <SoonButton offer={offer} />;
}

/** Kit: soma real dos livros avulsos riscada, preço e economia. Livro: só o preço. */
export function NewPrice({ offer }: { offer: NewOffer }) {
  const singles = offer.kind === "new-kit" ? newSinglesCents(offer) : 0;
  const saves = singles > offer.priceCents;
  const extra = offer.kind === "new-kit" && saves ? notSoldAlone(offer) : [];
  return (
    <div className="clh-price">
      {saves && (
        <p>
          Soma dos livros avulsos: <s>{brl(singles)}</s>
        </p>
      )}
      <p className="clh-price-kit">
        {offer.kind === "new-kit" && (offer === EXPANDIDA ? "Juntos: " : "No\u00a0kit: ")}
        <strong>{brl(offer.priceCents)}</strong>
      </p>
      {saves && <p className="clh-saving">Economia de {brl(singles - offer.priceCents)}</p>}
      {extra.length > 0 && (
        <p className="clh-price-extra">
          {listOf(extra)} {extra.length > 1 ? "vêm" : "vem"} junto {offer === EXPANDIDA ? "na biblioteca" : "no kit"}, sem entrar na{"\u00a0"}soma.
        </p>
      )}
    </div>
  );
}

function NewCard({ item, level }: { item: NewItem; level: 3 | 4 }) {
  const Heading = `h${level}` as const;
  return (
    <li className="clh-card">
      <SiteLink href={`/${item.slug}`} className="clh-card-cover" tabIndex={-1}>
        <Cover book={item} sizes="(min-width: 960px) 230px, (min-width: 640px) 200px, 38vw" />
      </SiteLink>
      <div className="clh-card-text">
        <Heading>
          <SiteLink href={`/${item.slug}`}>{item.name}</SiteLink>
        </Heading>
        <p className="clh-book-age">{item.age}</p>
        <p>{unitsText(item)}</p>
      </div>
      <div className="clh-card-buy">
        {onlyInKit(item) ? (
          <>
            <strong>Só em kit</strong>
            <SiteLink href={`/${item.slug}`} className="clh-btn clh-btn-secondary" aria-label={`Ver em qual kit vem: ${item.title}`}>
              Ver o kit
            </SiteLink>
          </>
        ) : (
          <>
            <strong>{brl(item.priceCents)}</strong>
            <BuyOrSoon offer={item} label="Comprar" variant="secondary" />
          </>
        )}
        {/* Sempre um link embaixo: mantém preço e botão alinhados entre cartões à venda e em breve. */}
        {isOnSale(item) ? (
          <SiteLink href={`/${item.slug}`} className="clh-card-sample" aria-label={`Ver ${item.group === "livros" ? "o livro" : "a historinha"}: ${item.title}`}>
            {item.group === "livros" ? "Ver o livro" : "Ver a historinha"}
          </SiteLink>
        ) : (
          <SiteLink href="/amostra-gratis" className="clh-card-sample">
            Amostra grátis
          </SiteLink>
        )}
      </div>
    </li>
  );
}

/** Livros novos em grade, e também os atuais nos kits que os trazem. */
export function NewGrid({ items, level = 3 }: { items: (Book | NewItem)[]; level?: 3 | 4 }) {
  return (
    <ul className="clh-cards clh-cards-new" data-cols={[1, 2, 3, 5, 6, 9].includes(items.length) ? 3 : 4}>
      {items.map((item) =>
        item.kind === "new" ? (
          <NewCard key={item.slug} item={item} level={level} />
        ) : (
          <BookCard key={item.slug} book={item} level={level} />
        ),
      )}
    </ul>
  );
}

export function NewKitCard({ kit, extra }: { kit: NewKit | ActivityKit; extra?: string }) {
  return (
    <li className="clh-kit">
      <SiteLink href={`/${kit.slug}`} tabIndex={-1} aria-hidden="true">
        <SquareImage src={kit.image} alt="" sizes="(min-width: 768px) 540px, 92vw" />
      </SiteLink>
      <h3>
        <SiteLink href={`/${kit.slug}`}>{kit.name}</SiteLink>
      </h3>
      <p>
        {unitsText(kit)}, de {kit.age.replace(/ /g, "\u00a0")}.{extra && ` ${extra}`}
      </p>
      <NewPrice offer={kit} />
      <div className="clh-actions">
        <BuyOrSoon offer={kit} label="Comprar o kit" variant="primary" />
        <SiteLink href={`/${kit.slug}`} className="clh-btn clh-btn-secondary">
          Ver o que vem
        </SiteLink>
      </div>
    </li>
  );
}

export function NewKitCards({ kits }: { kits: (NewKit | ActivityKit)[] }) {
  return (
    <ul className="clh-kits" data-count={kits.length}>
      {kits.map((kit) => (
        <NewKitCard key={kit.slug} kit={kit} />
      ))}
    </ul>
  );
}

export function ExpandidaLink() {
  if (!EXPANDIDA) return null;
  return (
    <p className="clh-catalog-end">
      Quer levar mais? <SiteLink href={`/${EXPANDIDA.slug}`}>{expandidaLinkText}</SiteLink>
    </p>
  );
}

/** As duas bibliotecas lado a lado, para ninguém confundir uma com a outra. */
export function CompareLibraries({ kit }: { kit: NewKit }) {
  return (
    <section className="clh-section clh-tinted" aria-labelledby="comparar-titulo">
      <div className="clh-wrap">
        <h2 id="comparar-titulo" className="clh-heading">
          Qual a diferença entre as duas&nbsp;bibliotecas?
        </h2>
        <p className="clh-lead">
          A expandida não é só mais desenho solto: são {kit.current.length + kit.books.length} livros e{" "}
          {kit.stories.length} historinhas organizados por idade e tema, com os mesmos personagens em cada página —
          Capi, Lote, Dino e Turma Squish. É essa organização, e não a quantidade sozinha, que justifica o preço
          frente a um pacote genérico de desenhos sem ordem.
        </p>
        <ul className="clh-compare">
          <li>
            <h3>{BIBLIOTECA.name}</h3>
            <p className="clh-compare-count">{BIBLIOTECA.bookSlugs.length} PDFs</p>
            <p>Os {BIBLIOTECA.bookSlugs.length} primeiros livros: {countByLine(BIBLIOTECA.bookSlugs)}.</p>
            <p className="clh-compare-price">{brl(BIBLIOTECA.priceCents)}</p>
            <SiteLink href={`/${BIBLIOTECA.slug}`} className="clh-btn clh-btn-primary">
              Ver a de {BIBLIOTECA.bookSlugs.length} livros
            </SiteLink>
          </li>
          <li>
            <h3>{kit.name}</h3>
            <p className="clh-compare-count">{kit.itemSlugs.length} PDFs</p>
            <p>
              Os mesmos {kit.current.length} livros, mais {kit.books.length} livros novos e {kit.stories.length}
              {"\u00a0"}historinhas.
            </p>
            <p className="clh-compare-price">{brl(kit.priceCents)}</p>
            <BuyOrSoon offer={kit} label="Comprar a expandida" variant="primary" />
          </li>
        </ul>
      </div>
    </section>
  );
}
