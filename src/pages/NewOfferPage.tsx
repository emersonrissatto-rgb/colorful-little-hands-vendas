import { Check } from "lucide-react";
import CookieNotice from "../components/CookieNotice";
import SiteFooter from "../components/SiteFooter";
import SiteHeader from "../components/SiteHeader";
import SiteLink from "../components/SiteLink";
import { BuyOrSoon, CompareLibraries, ExpandidaLink, NewGrid, NewKitCards, NewPrice, SoonNote } from "../components/novos";
import { BonusNote, CheckoutLink, Cover, FaqSection, HowItWorks, KitCard, MobileBar, SampleLink, Sheets, SquareImage } from "../components/shop";
import { KIT_PEDAGOGICO, brl } from "../data/catalog";
import {
  EXPANDIDA,
  groupPageOf,
  isOnSale,
  isSoon,
  itemsOfGroup,
  itemsOfKit,
  kitsWith,
  onlyInKit,
  unitsText,
  type ActivityKit,
  type NewKit,
  type NewOffer,
} from "../data/lancamentos";
import { SALES, newOfferFaqs } from "../data/sales";
import "../styles/clh-tokens.css";

/** O que vem no kit. Na expandida, em três grupos, com os livros da Biblioteca Completa primeiro. */
function KitContent({ kit, note }: { kit: NewKit; note: boolean }) {
  const groups = [
    { title: `Os ${kit.current.length} livros da Biblioteca Completa`, items: kit.current },
    { title: `${kit.books.length} livros novos`, items: kit.books },
    { title: `${kit.stories.length} historinhas`, items: kit.stories },
  ].filter((group) => group.items.length > 0);
  const split = kit === EXPANDIDA;
  return (
    <section id="livros" className="clh-section" aria-labelledby="livros-titulo">
      <div className="clh-wrap">
        <h2 id="livros-titulo" className="clh-heading">
          {split ? `Os ${kit.itemSlugs.length} PDFs da biblioteca\u00a0expandida` : "O que vem no\u00a0kit"}
        </h2>
        {note && <SoonNote many />}
        {split ? (
          groups.map((group) => (
            <div key={group.title} className="clh-line">
              <h3>{group.title}</h3>
              <NewGrid items={group.items} level={4} />
            </div>
          ))
        ) : (
          <NewGrid items={itemsOfKit(kit)} />
        )}
      </div>
    </section>
  );
}

/** Kit de atividades: páginas de dentro, o que vem no PDF e o kit que combina com ele. */
function ActivityContent({ kit }: { kit: ActivityKit }) {
  return (
    <>
      <section id="por-dentro" className="clh-section" aria-labelledby="paginas-titulo">
        <div className="clh-wrap">
          <h2 id="paginas-titulo" className="clh-heading">
            Por dentro do&nbsp;kit
          </h2>
          <p className="clh-lead">Páginas de verdade, do jeito que estão no&nbsp;PDF.</p>
        </div>
        <Sheets pages={kit.pages} label={`Páginas de ${kit.title}`} />
      </section>
      <section className="clh-section clh-tinted" aria-labelledby="conteudo-titulo">
        <div className="clh-wrap clh-inside-wide">
          <h2 id="conteudo-titulo" className="clh-heading">
            O que vem no&nbsp;PDF
          </h2>
          <dl>
            {kit.content.map((part) => (
              <div key={part.title}>
                <dt>{part.title}</dt>
                <dd>
                  Atividades {part.from} a {part.to}. {part.detail}
                </dd>
              </div>
            ))}
            <div>
              <dt>{kit.extra.title}</dt>
              <dd>{kit.extra.detail}</dd>
            </div>
          </dl>
        </div>
      </section>
      <section className="clh-section" aria-labelledby="mais-titulo">
        <div className="clh-wrap">
          <h2 id="mais-titulo" className="clh-heading">
            Combina com o Kit&nbsp;Pedagógico
          </h2>
          <ul className="clh-kits" data-count="1">
            <KitCard kit={KIT_PEDAGOGICO} />
          </ul>
        </div>
      </section>
    </>
  );
}

/** Página de um livro novo, de uma historinha ou de um kit novo. */
export default function NewOfferPage({ offer }: { offer: NewOffer }) {
  const onSale = isOnSale(offer);
  /** Sem venda avulsa, mas dentro de um kit à venda: a página leva ao kit. */
  const home = onlyInKit(offer);
  const group = offer.kind === "new" ? groupPageOf(offer) : undefined;
  const kits = offer.kind === "new" ? kitsWith(offer.slug) : [];
  const siblings = offer.kind === "new" ? itemsOfGroup(offer.group).filter((item) => item !== offer) : [];
  // Quatro vizinhos, a partir do próximo da lista: cada página mostra outros.
  const start = offer.kind === "new" ? itemsOfGroup(offer.group).indexOf(offer) : 0;
  const others = [...siblings.slice(start), ...siblings.slice(0, start)].slice(0, 4);
  const facts = [
    ...(offer.kind === "activities" ? ["Letra de forma maiúscula"] : []),
    offer.kind === "activities" ? `1 PDF A4 com ${offer.pdfPages}\u00a0páginas e ${unitsText(offer)}` : `${unitsText(offer)}${offer.kind === "new" ? " em PDF A4" : ", em PDF A4"}`,
    `Para crianças de ${offer.age.replace(/ /g, "\u00a0")}`,
    "Imprima em casa quantas vezes quiser",
  ];
  // Página já à venda que ainda mostra vizinho em breve precisa da explicação.
  // Ela vai uma vez só, na primeira seção que tem algum.
  const hasSoon = (items: NewOffer[]) => (onSale || home !== undefined) && items.some(isSoon);
  const noteInContent = offer.kind === "new-kit" && hasSoon([...offer.books, ...offer.stories]);
  const noteInKits = hasSoon(kits);
  const noteInOthers = !noteInKits && hasSoon(others);

  return (
    <div className="clh-page">
      <a href="#conteudo" className="clh-skip">
        Pular para o conteúdo
      </a>
      {/* Em breve não conta como produto visto: só a visita. */}
      <CookieNotice view={onSale ? offer : undefined} />
      <SiteHeader current={offer.slug} />

      <main id="conteudo" tabIndex={-1}>
        <section
          data-hide-bar
          className={`clh-hero clh-on-purple clh-hero-${offer.kind === "new" ? "book" : "kit"}`}
          aria-labelledby="titulo"
        >
          <div className="clh-wrap">
            <div className="clh-hero-copy">
              <nav aria-label="Você está em" className="clh-crumbs">
                <SiteLink href="/">Início</SiteLink>
                <span aria-hidden>/</span>
                {group && (
                  <>
                    <SiteLink href={`/${group.slug}`}>{group.name}</SiteLink>
                    <span aria-hidden className="clh-crumb-here">/</span>
                  </>
                )}
                <span aria-current="page" className="clh-crumb-here">{offer.name}</span>
              </nav>
              <h1 id="titulo" className="clh-title">
                {offer.name}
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
              {!home && <NewPrice offer={offer} />}
              <div className="clh-actions">
                {home ? (
                  <SiteLink href={`/${home.slug}`} className="clh-btn clh-btn-amber">
                    Ver o {home.name}
                  </SiteLink>
                ) : (
                  <BuyOrSoon offer={offer} label={offer.kind === "new" ? "Comprar" : offer.kind === "activities" ? "Comprar o kit" : "Comprar o kit completo"} variant="amber" />
                )}
                <SampleLink href="/amostra-gratis" label="Quero a amostra grátis" variant={onSale || home ? "ghost" : "amber"} />
              </div>
              {home ? (
                <p className="clh-note">
                  Já disponível dentro do {home.name}: {unitsText(home)} por {brl(home.priceCents)}. Ainda não é vendido{"\u00a0"}avulso.
                </p>
              ) : onSale ? (
                <p className="clh-note">{SALES.offerNote}</p>
              ) : (
                <SoonNote />
              )}
              {offer.kind !== "new" && <BonusNote offer={offer} />}
            </div>
            <div className="clh-hero-art">
              {offer.kind === "new" ? (
                <Cover book={offer} sizes="(min-width: 960px) 420px, min(42vw, 16rem)" eager />
              ) : (
                <SquareImage src={offer.image} alt={offer.imageAlt} sizes="(min-width: 960px) 540px, min(66vw, 24rem)" eager />
              )}
            </div>
          </div>
        </section>

        {offer.kind === "new" && offer.pages && (
          <section id="por-dentro" className="clh-section" aria-labelledby="paginas-titulo">
            <div className="clh-wrap">
              <h2 id="paginas-titulo" className="clh-heading">
                Por dentro {offer.group === "livros" ? "do\u00a0livro" : "da\u00a0historinha"}
              </h2>
              <p className="clh-lead">
                Páginas de verdade, do jeito que saem na impressora. São {unitsText(offer)} como{"\u00a0"}
                {offer.group === "livros" ? "estes" : "estas"}.
              </p>
            </div>
            <Sheets pages={offer.pages} label={`Páginas de ${offer.title}`} />
          </section>
        )}

        {offer.kind === "activities" && <ActivityContent kit={offer} />}

        {offer === EXPANDIDA && <CompareLibraries kit={offer} />}
        {offer.kind === "new-kit" && <KitContent kit={offer} note={noteInContent} />}
        {offer.kind === "new-kit" && offer !== EXPANDIDA && EXPANDIDA && (
          <section className="clh-wrap clh-expandida-link">
            <ExpandidaLink />
          </section>
        )}

        {kits.length > 0 && (
          <section className="clh-section clh-tinted" aria-labelledby="mais-titulo">
            <div className="clh-wrap">
              <h2 id="mais-titulo" className="clh-heading">
                Também vem no&nbsp;kit
              </h2>
              {noteInKits && <SoonNote many />}
              <NewKitCards kits={kits} />
              <ExpandidaLink />
            </div>
          </section>
        )}

        {group && others.length > 0 && (
          <section className="clh-section" aria-labelledby="outros-titulo">
            <div className="clh-wrap">
              <h2 id="outros-titulo" className="clh-heading">
                {group.slug === "livros" ? "Outros livros\u00a0novos" : "Outras\u00a0historinhas"}
              </h2>
              {noteInOthers && <SoonNote many />}
              <NewGrid items={others} />
              <p className="clh-catalog-end">
                <SiteLink href={`/${group.slug}`}>
                  {group.slug === "livros" ? "Ver todos os livros novos" : "Ver todas as historinhas"}
                </SiteLink>
              </p>
            </div>
          </section>
        )}

        {onSale && <HowItWorks />}
        <FaqSection faqs={newOfferFaqs(offer)} />
      </main>

      <SiteFooter />

      <MobileBar>
        {onSale ? (
          <>
            <SampleLink href="/amostra-gratis" label="Amostra grátis" variant="secondary" />
            <CheckoutLink offer={offer} label={`Comprar ${brl(offer.priceCents)}`} variant="primary" />
          </>
        ) : (
          <>
            <SiteLink href={home ? `/${home.slug}` : "/#livros"} className="clh-btn clh-btn-secondary">
              {home ? "Ver o kit" : "Já à venda"}
            </SiteLink>
            <SampleLink href="/amostra-gratis" label="Amostra grátis" variant="primary" />
          </>
        )}
      </MobileBar>
    </div>
  );
}
