import { Check } from "lucide-react";
import BrandLogo from "../components/BrandLogo";
import CookieNotice from "../components/CookieNotice";
import Desafio from "../components/Desafio";
import SiteFooter from "../components/SiteFooter";
import { BonusNote, CheckoutLink, FaqSection, HowItWorks, MobileBar, SampleLink, Sheets, SquareImage } from "../components/shop";
import { BuyOrSoon, NewPrice } from "../components/novos";
import { brl } from "../data/catalog";
import { isOnSale, unitsText, type ActivityKit } from "../data/lancamentos";
import { lerFaqs } from "../data/sales";
import "../styles/clh-tokens.css";

/**
 * Para quem chega do vídeo "Qual vogal falta?" do Kwai. Uma oferta só: o kit de
 * atividades. Sem menu, fora do Google e do sitemap. É apoio para praticar: não
 * prometer alfabetização, método, prazo nem resultado.
 */
export default function Ler({ kit }: { kit: ActivityKit }) {
  const onSale = isOnSale(kit);
  const age = kit.age.replace(/ /g, "\u00a0");
  const facts = [
    `1 PDF A4 com ${kit.pdfPages}\u00a0páginas: não é livro\u00a0físico`,
    `Para crianças de ${age}, com um adulto por\u00a0perto`,
    "Letra de forma\u00a0maiúscula",
    "O PDF chega no seu\u00a0e-mail",
    "Pix, cartão ou\u00a0boleto",
    "7\u00a0dias de garantia pela\u00a0Kiwify",
  ];
  return (
    <div className="clh-page clh-kwai clh-ler">
      <a href="#conteudo" className="clh-skip">
        Pular para o conteúdo
      </a>
      <CookieNotice view={onSale ? kit : undefined} />

      <main id="conteudo" tabIndex={-1}>
        <section data-hide-bar className="clh-hero clh-on-purple" aria-labelledby="desafio-titulo">
          <div className="clh-wrap">
            <div className="clh-ler-open">
              <div className="clh-kwai-logo">
                <BrandLogo />
              </div>
              <h1 id="desafio-titulo" className="clh-title">
                Qual vogal&nbsp;falta?
              </h1>
            </div>
            <Desafio labelledBy="desafio-titulo" />
            <div className="clh-ler-buy">
              <p>
                <strong>{kit.title}</strong>: {unitsText(kit)} em PDF, para crianças de&nbsp;{age}
              </p>
              <BuyOrSoon offer={kit} label={`Comprar o kit por ${brl(kit.priceCents)}`} variant="amber" />
            </div>
          </div>
        </section>

        <section className="clh-section" aria-labelledby="conteudo-titulo">
          <div className="clh-wrap clh-kwai-offer">
            <SquareImage src={kit.image} alt={kit.imageAlt} sizes="(min-width: 768px) 520px, 92vw" />
            <div>
              <h2 id="conteudo-titulo" className="clh-heading">
                O que vem no&nbsp;kit
              </h2>
              <ul className="clh-ler-parts">
                {kit.content.map((part) => (
                  <li key={part.title}>
                    <strong>{part.to - part.from + 1}</strong>
                    <div>
                      <h3>{part.title}</h3>
                      <p>{part.detail}</p>
                    </div>
                  </li>
                ))}
                <li>
                  <strong aria-hidden="true">+</strong>
                  <div>
                    <h3>{kit.extra.title}</h3>
                    <p>{kit.extra.detail}</p>
                  </div>
                </li>
              </ul>
              <ul className="clh-checks">
                {facts.map((fact) => (
                  <li key={fact}>
                    <Check size={20} strokeWidth={3} aria-hidden />
                    <span>{fact}</span>
                  </li>
                ))}
              </ul>
              <NewPrice offer={kit} />
              <div className="clh-actions">
                <BuyOrSoon offer={kit} label="Comprar o kit" variant="primary" />
              </div>
              <BonusNote offer={kit} />
            </div>
          </div>
        </section>

        <section className="clh-section clh-tinted" aria-labelledby="paginas-titulo">
          <div className="clh-wrap">
            <h2 id="paginas-titulo" className="clh-heading">
              Por dentro do&nbsp;kit
            </h2>
            <p className="clh-lead">Páginas de verdade, do jeito que estão no&nbsp;PDF.</p>
          </div>
          <Sheets pages={kit.pages} label={`Páginas de ${kit.title}`} />
        </section>

        {onSale && <HowItWorks />}
        <FaqSection faqs={lerFaqs(kit)} />

        <section className="clh-section clh-tinted" aria-labelledby="amostra-titulo">
          <div className="clh-wrap">
            <h2 id="amostra-titulo" className="clh-heading">
              Ainda não quer&nbsp;comprar?
            </h2>
            <p className="clh-lead">
              Peça a amostra grátis: são 10&nbsp;desenhos para colorir. Ela não traz atividades deste kit, mas mostra como
              um PDF nosso sai na sua&nbsp;impressora.
            </p>
            <div className="clh-actions">
              <SampleLink href="/amostra-gratis" label="Quero 10 desenhos grátis" variant="secondary" />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter minimal />

      {onSale && (
        <MobileBar>
          <CheckoutLink offer={kit} label={`Comprar o kit: ${brl(kit.priceCents)}`} variant="primary" />
        </MobileBar>
      )}
    </div>
  );
}
