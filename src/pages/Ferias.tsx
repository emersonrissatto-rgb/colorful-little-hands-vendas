import CookieNotice from "../components/CookieNotice";
import SampleForm from "../components/SampleForm";
import SiteFooter from "../components/SiteFooter";
import SiteHeader from "../components/SiteHeader";
import SiteLink from "../components/SiteLink";
import { KitCard, MobileBar, Sheets } from "../components/shop";
import { BIBLIOTECA, BOOKS, KIT_PEDAGOGICO, KIT_PERSONAGENS } from "../data/catalog";
import "../styles/clh-tokens.css";

/** Amostra temática "Férias sem Tela": PDF grátis de download direto, sem e-mail. */
const FERIAS_PAGES = [
  ...BOOKS.find((book) => book.slug === "capivara")!.pages.slice(0, 4),
  ...BOOKS.find((book) => book.slug === "axolote")!.pages.slice(0, 4),
  ...BOOKS.find((book) => book.slug === "squish")!.pages.slice(0, 4),
];

export const FERIAS_PDF = "/amostra-ferias-sem-tela.pdf";

export default function Ferias() {
  return (
    <div className="clh-page">
      <a href="#conteudo" className="clh-skip">
        Pular para o conteúdo
      </a>
      <CookieNotice />
      <SiteHeader />

      <main id="conteudo" tabIndex={-1}>
        <section data-hide-bar className="clh-hero clh-on-purple" aria-labelledby="ferias-titulo">
          <div className="clh-wrap">
            <div className="clh-hero-copy">
              <h1 id="ferias-titulo" className="clh-title">
                Férias sem tela: 12 desenhos grátis para imprimir
              </h1>
              <p className="clh-lead">
                Capi, Dino, Lote e Turma Squish em cenas de férias — piquenique, praia, pipa e bicicleta. Baixe o PDF,
                imprima em casa em minutos e entregue os lápis. Sem precisar de e-mail.
              </p>
              <div className="clh-actions">
                <SiteLink href={FERIAS_PDF} download className="clh-btn clh-btn-amber">
                  Baixar os 12 desenhos grátis (PDF)
                </SiteLink>
                <a href="#kits" className="clh-btn clh-btn-ghost">
                  Ver os kits
                </a>
              </div>
              <p className="clh-note">
                PDF em A4, preto e branco, 14 páginas. Imprima quantas vezes quiser para usar em casa. Não é livro
                físico.
              </p>
            </div>
          </div>
        </section>

        <section className="clh-section" aria-labelledby="paginas-titulo">
          <div className="clh-wrap">
            <h2 id="paginas-titulo" className="clh-heading">
              Páginas de verdade, dos livros de&nbsp;personagens
            </h2>
            <p className="clh-lead">
              A amostra usa páginas dos livros completos, do jeito que saem na sua impressora.
            </p>
          </div>
          <Sheets pages={FERIAS_PAGES} label="Páginas dos livros de personagens da amostra Férias sem Tela" />
        </section>

        <section className="clh-section clh-tinted" aria-labelledby="como-titulo">
          <div className="clh-wrap">
            <h2 id="como-titulo" className="clh-heading">
              Como aproveitar nas&nbsp;férias
            </h2>
            <ul className="clh-checks">
              <li>Imprima 2 ou 3 desenhos por vez, em papel A4 comum — preto e branco funciona.</li>
              <li>Monte uma pastinha com lápis e a página do dia: um desenho por dia das férias.</li>
              <li>Reimprima quantas vezes quiser para irmãos ou para refazer o favorito.</li>
            </ul>
          </div>
        </section>

        <section id="amostra-email" className="clh-section" aria-labelledby="email-titulo">
          <div className="clh-wrap">
            <div className="clh-sample-head">
              <div>
                <h2 id="email-titulo" className="clh-heading">
                  Quer também a amostra de letras, formas e&nbsp;números?
                </h2>
                <p className="clh-lead">
                  São mais 10 desenhos grátis, dos livros pedagógicos. Deixe seu e-mail, confirme a mensagem e receba
                  o PDF.
                </p>
              </div>
              <SampleForm />
            </div>
          </div>
        </section>

        <section id="kits" className="clh-section clh-tinted" aria-labelledby="mais-titulo">
          <div className="clh-wrap">
            <h2 id="mais-titulo" className="clh-heading">
              Gostou dos desenhos? Tem muito&nbsp;mais
            </h2>
            <ul className="clh-kits">
              <KitCard kit={KIT_PERSONAGENS} />
              <KitCard kit={KIT_PEDAGOGICO} />
              <KitCard kit={BIBLIOTECA} />
            </ul>
          </div>
        </section>
      </main>

      <SiteFooter />

      <MobileBar>
        <SiteLink href={FERIAS_PDF} download className="clh-btn clh-btn-secondary">
          Baixar grátis
        </SiteLink>
        <a href="#kits" className="clh-btn clh-btn-primary">
          Ver os kits
        </a>
      </MobileBar>
    </div>
  );
}
