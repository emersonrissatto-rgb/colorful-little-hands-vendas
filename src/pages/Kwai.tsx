import { Check } from "lucide-react";
import BrandLogo from "../components/BrandLogo";
import CookieNotice from "../components/CookieNotice";
import SampleForm from "../components/SampleForm";
import SiteFooter from "../components/SiteFooter";
import SiteLink from "../components/SiteLink";
import { CheckoutLink, Cover, Price, Sheets, SquareImage } from "../components/shop";
import { NewPrice } from "../components/novos";
import { KIT_PEDAGOGICO, booksOf, drawingsOf } from "../data/catalog";
import { NEW_ITEMS, isOnSale, unitsText } from "../data/lancamentos";
import { SALES } from "../data/sales";
import "../styles/clh-tokens.css";

const kit = KIT_PEDAGOGICO;
const books = booksOf(kit);
/** Duas páginas de cada livro do kit. */
const pages = books.flatMap((book) => book.pages.slice(0, 2));
const KIT_FACTS = [
  "Livros digitais em PDF A4: não são livros\u00a0físicos",
  "Os PDFs chegam no seu\u00a0e-mail",
  "Pix, cartão ou\u00a0boleto",
  "7\u00a0dias de garantia pela\u00a0Kiwify",
];
/** Avulso da época. Fora do site ou sem venda, a seção some. */
const seasonal = NEW_ITEMS.find((item) => item.slug === "volta-as-aulas-capi" && isOnSale(item));

/**
 * Para quem chega do vídeo do Kwai, pelo celular. Uma decisão por vez: primeiro a
 * amostra, depois o kit dos livros dos vídeos, depois um avulso. Sem menu, fora
 * do Google e do sitemap.
 */
export default function Kwai() {
  return (
    <div className="clh-page clh-kwai">
      <a href="#conteudo" className="clh-skip">
        Pular para o conteúdo
      </a>
      <CookieNotice />

      <main id="conteudo" tabIndex={-1}>
        <section className="clh-hero clh-on-purple" aria-labelledby="amostra-titulo">
          <div className="clh-wrap">
            <div className="clh-kwai-open">
              <div className="clh-kwai-logo">
                <BrandLogo />
              </div>
              <h1 id="amostra-titulo" className="clh-title">
                <span>Gostou do vídeo?</span> Imprima 10&nbsp;desenhos&nbsp;grátis
              </h1>
              <p className="clh-lead">Letras, formas e colorir por números, em&nbsp;PDF.</p>
              <img className="clh-sheet" src={SALES.samplePages[0].src} alt={SALES.samplePages[0].alt} width={560} height={792} fetchPriority="high" />
            </div>
            <SampleForm ctaLabel={SALES.heroSampleLabel} ctaVariant="amber" />
          </div>
        </section>

        <section className="clh-section" aria-labelledby="kit-titulo">
          <div className="clh-wrap clh-kwai-offer">
            <SquareImage src={kit.image} alt={kit.imageAlt} sizes="(min-width: 768px) 520px, 92vw" />
            <div>
              <h2 id="kit-titulo" className="clh-heading">
                Os livros dos vídeos, juntos no {kit.name.replace(" ", "\u00a0")}
              </h2>
              <p className="clh-lead">
                {drawingsOf(kit)} desenhos em {books.length} livros, para crianças de {kit.age.replace(/ /g, "\u00a0")}:
              </p>
              <ul className="clh-kwai-books">
                {books.map((book) => (
                  <li key={book.slug}>
                    {book.name} <span>({book.drawings}&nbsp;desenhos)</span>
                  </li>
                ))}
              </ul>
              <Price offer={kit} />
              <div className="clh-actions">
                <CheckoutLink offer={kit} label="Comprar o kit completo" variant="primary" />
              </div>
              <ul className="clh-checks">
                {KIT_FACTS.map((fact) => (
                  <li key={fact}>
                    <Check size={20} strokeWidth={3} aria-hidden />
                    <span>{fact}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="clh-wrap clh-kwai-pages">
            <h3>Páginas de dentro dos&nbsp;livros</h3>
          </div>
          <Sheets pages={pages} label={`Páginas de dentro do ${kit.name}`} />
        </section>

        {seasonal && (
          <section className="clh-section clh-tinted" aria-labelledby="avulso-titulo">
            <div className="clh-wrap clh-kwai-single">
              <Cover book={seasonal} sizes="(min-width: 768px) 260px, 38vw" />
              <div>
                <h2 id="avulso-titulo" className="clh-heading">
                  {seasonal.name}
                </h2>
                <p className="clh-lead">
                  Prefere um livro só? São {unitsText(seasonal)} em PDF, para crianças de {seasonal.age.replace(/ /g, "\u00a0")}.
                </p>
              </div>
              <div className="clh-kwai-buy">
                <NewPrice offer={seasonal} />
                <div className="clh-actions">
                  <CheckoutLink offer={seasonal} label="Comprar este livro" variant="secondary" />
                </div>
                <p className="clh-note">{SALES.offerNote}</p>
              </div>
            </div>
          </section>
        )}

        <p className="clh-wrap clh-kwai-more">
          <SiteLink href="/#livros">Ver todos os livros</SiteLink>
        </p>
      </main>

      <SiteFooter minimal />
    </div>
  );
}
