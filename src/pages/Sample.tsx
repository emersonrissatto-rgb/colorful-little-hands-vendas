import CookieNotice from "../components/CookieNotice";
import SampleForm from "../components/SampleForm";
import SiteFooter from "../components/SiteFooter";
import SiteHeader from "../components/SiteHeader";
import { KitCard, Sheets } from "../components/shop";
import { BIBLIOTECA, KIT_PEDAGOGICO } from "../data/catalog";
import { SALES } from "../data/sales";
import "../styles/clh-tokens.css";

export default function Sample() {
  return (
    <div className="clh-page">
      <a href="#conteudo" className="clh-skip">
        Pular para o conteúdo
      </a>
      <CookieNotice />
      <SiteHeader />

      <main id="conteudo" tabIndex={-1}>
        <section id="amostra" className="clh-section clh-sample-page" aria-labelledby="amostra-titulo">
          <div className="clh-wrap">
            <div className="clh-sample-head">
              <div>
                <h1 id="amostra-titulo" className="clh-title">
                  {SALES.sampleTitle}
                </h1>
                <p className="clh-lead">{SALES.sampleBody}</p>
                <p className="clh-note">{SALES.sampleNote}</p>
              </div>
              <SampleForm />
            </div>
          </div>
          <Sheets pages={SALES.samplePages} label={`As ${SALES.samplePages.length} páginas da amostra grátis`} />
        </section>

        <section className="clh-section clh-tinted" aria-labelledby="mais-titulo">
          <div className="clh-wrap">
            <h2 id="mais-titulo" className="clh-heading">
              Gostou dos desenhos? Tem muito&nbsp;mais
            </h2>
            <ul className="clh-kits">
              <KitCard kit={KIT_PEDAGOGICO} />
              <KitCard kit={BIBLIOTECA} />
            </ul>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
