import CookieNotice from "../components/CookieNotice";
import SiteFooter from "../components/SiteFooter";
import SiteHeader from "../components/SiteHeader";
import SiteLink from "../components/SiteLink";
import { ExpandidaLink, NewGrid, NewKitCards, SoonNote } from "../components/novos";
import { MobileBar, PackCard, SampleLink } from "../components/shop";
import { BIBLIOTECA, PACKS } from "../data/catalog";
import { isOnSale, itemsOfGroup, type GroupPage as Group } from "../data/lancamentos";
import "../styles/clh-tokens.css";

/** /livros e /historinhas: a grade, os kits e os pacotes dos primeiros livros. */
export default function GroupPage({ page }: { page: Group }) {
  const items = itemsOfGroup(page.slug);
  const soon = [...items, ...page.kits].some((offer) => !isOnSale(offer));
  return (
    <div className="clh-page">
      <a href="#conteudo" className="clh-skip">
        Pular para o conteúdo
      </a>
      <CookieNotice />
      <SiteHeader current={page.slug} />

      <main id="conteudo" tabIndex={-1}>
        <section data-hide-bar className="clh-hero clh-hero-group clh-on-purple" aria-labelledby="titulo">
          <div className="clh-wrap">
            <div className="clh-hero-copy">
              <nav aria-label="Você está em" className="clh-crumbs">
                <SiteLink href="/">Início</SiteLink>
                <span aria-hidden>/</span>
                <span aria-current="page">{page.name}</span>
              </nav>
              <h1 id="titulo" className="clh-title">
                {page.title}
              </h1>
              <p className="clh-lead">{page.lead}</p>
              {soon && <SoonNote many />}
            </div>
          </div>
        </section>

        <section className="clh-section clh-group-items" aria-labelledby="grade-titulo">
          <div className="clh-wrap">
            <h2 id="grade-titulo" className="clh-heading">
              {page.slug === "livros" ? "Escolha pelo\u00a0personagem" : "Escolha a\u00a0história"}
            </h2>
            <NewGrid items={items} />
          </div>
        </section>

        {page.kits.length > 0 && (
          <section className="clh-section clh-tinted" aria-labelledby="kits-titulo">
            <div className="clh-wrap">
              <h2 id="kits-titulo" className="clh-heading">
                Juntos no&nbsp;kit
              </h2>
              <NewKitCards kits={page.kits} />
              <ExpandidaLink />
            </div>
          </section>
        )}

        <section data-hide-bar className="clh-section clh-packs-section" aria-labelledby="hoje-titulo">
          <div className="clh-wrap">
            <h2 id="hoje-titulo" className="clh-heading">
              Mais pacotes para&nbsp;colorir
            </h2>
            <p className="clh-lead">Os kits e a biblioteca dos nossos {BIBLIOTECA.bookSlugs.length} primeiros&nbsp;livros.</p>
            <ul className="clh-packs">
              {PACKS.map((kit) => (
                <PackCard key={kit.slug} kit={kit} />
              ))}
            </ul>
          </div>
        </section>
      </main>

      <SiteFooter />

      <MobileBar>
        <SiteLink href="/#livros" className="clh-btn clh-btn-secondary">
          Ver a coleção
        </SiteLink>
        <SampleLink href="/amostra-gratis" label="Amostra grátis" variant="primary" />
      </MobileBar>
    </div>
  );
}
