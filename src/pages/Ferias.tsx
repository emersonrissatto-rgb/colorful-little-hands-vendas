import { Check } from "lucide-react";
import CookieNotice from "../components/CookieNotice";
import SampleForm from "../components/SampleForm";
import SiteFooter from "../components/SiteFooter";
import SiteHeader from "../components/SiteHeader";
import SiteLink from "../components/SiteLink";
import { Cover, KitCard, MobileBar, Sheets } from "../components/shop";
import { BIBLIOTECA, BOOKS, KIT_PEDAGOGICO, KIT_PERSONAGENS } from "../data/catalog";
import "../styles/clh-tokens.css";

/**
 * Amostra temática "Férias sem Tela": PDF grátis de download direto, sem e-mail.
 * Os previews são as páginas que estão no PDF: Capi (4), Dino Bebê (3), Lote (3) e Turma Squish (2).
 */
const FERIAS_PAGES = [
  "Capivara Capi andando de bicicleta com cestinha de flores, ao lado de um tucano",
  "Capivara Capi e uma oncinha fazendo castelo de areia na praia",
  "Capivara Capi no piquenique com tucano, melancia e banana",
  "Capivara Capi empinando pipa, com passarinho voando ao lado",
  "Dino Bebê no piquenique, com cesta, maçã e sanduíche",
  "Dino Bebê de capacete andando de bicicleta entre flores",
  "Dino Bebê descendo de escorregador no parque",
  "Axolote Lote fazendo castelo de areia na praia, com baldinho, pá e conchas",
  "Axolote Lote boiando no mar com boia e bola de praia",
  "Axolote Lote com mapa do tesouro numa ilha com palmeira",
  "Coxinha e milho da Turma Squish no piquenique",
  "Tigela de açaí da Turma Squish fazendo castelinho de areia na praia",
].map((alt, i) => ({ src: `/images/paginas/ferias-${String(i + 1).padStart(2, "0")}.webp`, alt }));

const TIPS = [
  "Imprima 2 ou 3 desenhos por vez, em papel A4 comum — preto e branco funciona.",
  "Monte uma pastinha com lápis e a página do dia: um desenho por dia das férias.",
  "Reimprima quantas vezes quiser para irmãos ou para refazer o favorito.",
];

const book = (slug: string) => BOOKS.find((item) => item.slug === slug)!;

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
                Férias sem tela: 12&nbsp;desenhos grátis para imprimir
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

            <div className="clh-fan">
              <img className="clh-sheet clh-fan-p1" src={FERIAS_PAGES[0].src} alt="" width={560} height={792} />
              <img className="clh-sheet clh-fan-p2" src={FERIAS_PAGES[4].src} alt="" width={560} height={792} />
              <div className="clh-fan-c1">
                <Cover book={book("axolote")} sizes="(min-width: 960px) 260px, 38vw" eager />
              </div>
              <div className="clh-fan-c3">
                <Cover book={book("squish")} sizes="(min-width: 960px) 260px, 38vw" eager />
              </div>
              <div className="clh-fan-c2">
                <Cover book={book("capivara")} sizes="(min-width: 960px) 300px, 44vw" eager />
              </div>
            </div>
          </div>
        </section>

        <section className="clh-section" aria-labelledby="paginas-titulo">
          <div className="clh-wrap">
            <h2 id="paginas-titulo" className="clh-heading">
              Páginas de verdade, dos livros de&nbsp;personagens
            </h2>
            <p className="clh-lead">
              São as 12 páginas do PDF grátis, do jeito que saem na sua impressora: Capi, Dino, Lote e Turma Squish em
              cenas de férias.
            </p>
          </div>
          <Sheets pages={FERIAS_PAGES} label="As 12 páginas do PDF grátis Férias sem Tela" />
          <div className="clh-wrap">
            <div className="clh-actions md:pt-6">
              <SiteLink href={FERIAS_PDF} download className="clh-btn clh-btn-primary">
                Baixar os 12 desenhos grátis (PDF)
              </SiteLink>
              <a href="#kits" className="clh-btn clh-btn-secondary">
                Ver os kits
              </a>
            </div>
          </div>
        </section>

        <section className="clh-section clh-tinted" aria-labelledby="como-titulo">
          <div className="clh-wrap">
            <h2 id="como-titulo" className="clh-heading">
              Como aproveitar nas&nbsp;férias
            </h2>
            <ul className="clh-checks">
              {TIPS.map((tip) => (
                <li key={tip}>
                  <Check size={20} strokeWidth={3} aria-hidden />
                  <span>{tip}</span>
                </li>
              ))}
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
            </ul>
            <ul className="clh-kits" data-count="1">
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
