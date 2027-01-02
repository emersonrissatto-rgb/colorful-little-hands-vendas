/** Ofertas da home, na ordem da página: kit da semana, outros kits, bibliotecas e avulsos novos. */
import {
  BIBLIOTECA,
  brl,
  countByLine,
  drawingsOf,
  listOf,
  packTag,
  perBookCents,
  type Kit,
} from "../data/catalog";
import {
  EXPANDIDA,
  GROUP_PAGES,
  HOME_KITS,
  isOnSale,
  itemsOfGroup,
  kitsWith,
  unitsText,
  type AnyKit,
  type NewKit,
} from "../data/lancamentos";
import { kitDaLinha } from "../data/semana";
import { useLinhaDaSemana } from "../lib/semana";
import { BuyOrSoon, NewKitCard, NewPrice, SoonNote } from "./novos";
import { CheckoutLink, Cover, KitCard, Price, SquareImage } from "./shop";
import SiteLink from "./SiteLink";

const NBSP = "\u00a0";

/** O destaque da semana e os outros kits. A lista de data/semana.ts diz qual kit é o da vez. */
export function KitSections({ note }: { note: string }) {
  const linha = useLinhaDaSemana();
  const { kit, frase } = kitDaLinha(linha);
  const others = HOME_KITS.filter((other) => other !== kit);
  return (
    <>
      <section data-hide-bar data-semana={linha} id="kits" className="clh-section clh-week" aria-labelledby="semana-titulo">
        <div className="clh-wrap">
          <p className="clh-badge">Kit da semana</p>
          <h2 id="semana-titulo" className="clh-heading">
            {frase}
          </h2>
          <ul className="clh-kits" data-count="1">
            {kit.kind === "kit" ? <KitCard kit={kit} /> : <NewKitCard kit={kit} extra={kit.kind === "activities" ? kit.body.replace(/^\d+ atividades para praticar/, "Para praticar") : kit.body} />}
          </ul>
          <p className="clh-note">{note}</p>
        </div>
      </section>

      <section className="clh-section clh-packs-section" aria-labelledby="outros-kits-titulo">
        <div className="clh-wrap">
          <h2 id="outros-kits-titulo" className="clh-heading">
            Outros kits, um para cada&nbsp;criança
          </h2>
          {others.some((other) => !isOnSale(other)) && <SoonNote many />}
          <ul className="clh-packs clh-packs-kits">
            {others.map((other) => (
              <HomePack key={other.slug} kit={other} tag={other.kind === "kit" ? packTag(other) : null} line={other.paraQuem} />
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

function HomePack({
  kit,
  tag,
  line,
  each,
  id,
  main = false,
}: {
  kit: AnyKit;
  tag?: string | null;
  /** Para quem é ou o que muda, em uma linha. */
  line?: string;
  each?: string;
  id?: string;
  main?: boolean;
}) {
  const variant = main ? "amber" : "primary";
  const label = main ? "Comprar a expandida" : id ? "Comprar a biblioteca" : "Comprar o kit";
  return (
    <li id={id} className={`clh-pack ${main ? "clh-pack-main clh-on-purple" : ""}`}>
      {tag && <p className="clh-badge">{tag}</p>}
      <SiteLink href={`/${kit.slug}`} className="clh-pack-art" tabIndex={-1} aria-hidden="true">
        <SquareImage src={kit.image} alt="" sizes="(min-width: 960px) 330px, 92px" />
      </SiteLink>
      <div className="clh-pack-text">
        <h3>
          <SiteLink href={`/${kit.slug}`}>{kit.name}</SiteLink>
        </h3>
        {line && <p className="clh-pack-who">{line}</p>}
        <p>{kit.kind === "kit" ? `${kit.bookSlugs.length} livros (${drawingsOf(kit)}${NBSP}desenhos)` : unitsText(kit)}</p>
        <p>De {kit.age.replace(/ /g, NBSP)}</p>
        {each && <p>{each}</p>}
      </div>
      {kit.kind === "kit" ? <Price offer={kit} /> : <NewPrice offer={kit} />}
      <div className="clh-pack-buy">
        {kit.kind === "kit" ? (
          <CheckoutLink offer={kit} label={label} variant={variant} />
        ) : (
          <BuyOrSoon offer={kit} label={label} variant={variant} />
        )}
        <SiteLink href={`/${kit.slug}`} className="clh-pack-more" aria-label={`Ver o que vem: ${kit.name}`}>
          Ver o que vem
        </SiteLink>
      </div>
    </li>
  );
}

/** "Os mesmos 7 livros, mais 9 livros novos e 6 historinhas" */
export const expandidaExtra = (kit: NewKit) =>
  `Os mesmos ${kit.current.length}${NBSP}livros, mais ${kit.books.length}${NBSP}livros novos e ${kit.stories.length}${NBSP}historinhas`;

export function Libraries() {
  const small: Kit = BIBLIOTECA;
  const big = EXPANDIDA;
  return (
    <section data-hide-bar id="bibliotecas" className="clh-section clh-tinted" aria-labelledby="bibliotecas-titulo">
      <div className="clh-wrap">
        <h2 id="bibliotecas-titulo" className="clh-heading">
          {big ? "Quer mais livros? São duas\u00a0bibliotecas" : "Quer mais\u00a0livros?"}
        </h2>
        {big && (
          <p className="clh-lead">
            A expandida traz tudo o que vem na completa e mais {big.itemSlugs.length - small.bookSlugs.length}
            {NBSP}PDFs, por {brl(big.priceCents - small.priceCents)} de{NBSP}diferença.
          </p>
        )}
        <ul className="clh-packs clh-packs-two">
          <HomePack
            id="biblioteca"
            kit={small}
            line={countByLine(small.bookSlugs).replace(/ de personagens/, `${NBSP}de${NBSP}personagens`)}
            each={`${brl(perBookCents(small))} por livro`}
          />
          {big && (
            <HomePack
              id="biblioteca-maior"
              kit={big}
              main
              line={expandidaExtra(big)}
              each={`${brl(Math.round(big.priceCents / big.itemSlugs.length))} por PDF`}
            />
          )}
        </ul>
      </div>
    </section>
  );
}

/** Livros novos e historinhas na home: só as capas, cada uma com o link da sua página. */
export function NewShelves() {
  return (
    <>
      {GROUP_PAGES.map((page) => {
        const items = itemsOfGroup(page.slug);
        const title = `${page.slug}-novos-titulo`;
        // Avulso em breve, mas dentro de um kit à venda.
        const onlyInKit = items.flatMap((item) => {
          const kit = isOnSale(item) ? undefined : kitsWith(item.slug).find(isOnSale);
          return kit ? [`${item.title} vem só em pacotes, como o ${kit.title.replace(/ /g, NBSP)}`] : [];
        });
        return (
          <section key={page.slug} className="clh-line" aria-labelledby={title}>
            <div className="clh-line-head">
              <h3 id={title}>{page.name}</h3>
              <SiteLink href={`/${page.slug}`}>
                Ver {page.slug === "livros" ? `os ${items.length} livros novos` : `as ${items.length} historinhas`}
              </SiteLink>
            </div>
            <ul className="clh-shelf" data-count={items.length}>
              {items.map((item) => (
                <li key={item.slug}>
                  <SiteLink href={`/${item.slug}`} aria-label={item.title}>
                    <Cover book={item} decorative sizes="(min-width: 960px) 120px, 30vw" />
                  </SiteLink>
                </li>
              ))}
            </ul>
            {onlyInKit.length > 0 && <p className="clh-note">Por enquanto, {listOf(onlyInKit)}.</p>}
          </section>
        );
      })}
    </>
  );
}
