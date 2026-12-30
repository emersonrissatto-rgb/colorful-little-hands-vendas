import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, ChevronDown, Download, ShieldCheck } from "lucide-react";
import BrandLogo from "../components/BrandLogo";
import { SALES, SALES_CHECKOUT_URL } from "../data/sales";
import {
  AMOSTRA_FILENAME,
  loadAnalytics,
  trackInitiateCheckoutForUrl,
  trackLeadAmostra,
  trackViewContent,
} from "../lib/analytics";
import "../styles/clh-tokens.css";

type ButtonVariant = "primary" | "secondary" | "amber" | "ghost";

function CheckoutLink({
  label,
  ariaLabel,
  url = SALES_CHECKOUT_URL,
  variant,
  className = "",
}: {
  label: string;
  ariaLabel?: string;
  url?: string;
  variant: ButtonVariant;
  className?: string;
}) {
  return (
    <a
      href={url}
      aria-label={ariaLabel}
      onClick={() => trackInitiateCheckoutForUrl(url)}
      className={`clh-btn clh-btn-${variant} ${className}`}
    >
      {label}
      <ArrowRight size={19} aria-hidden />
    </a>
  );
}

function SampleLink({
  label,
  variant,
  className = "",
}: {
  label: string;
  variant: ButtonVariant;
  className?: string;
}) {
  return (
    <a
      href={`/${AMOSTRA_FILENAME}`}
      download={AMOSTRA_FILENAME}
      onClick={() => trackLeadAmostra()}
      className={`clh-btn clh-btn-${variant} ${className}`}
    >
      <Download size={19} aria-hidden />
      {label}
    </a>
  );
}

function Cover({
  cover,
  alt,
  sizes,
  eager = false,
}: {
  cover: string;
  alt: string;
  sizes: string;
  eager?: boolean;
}) {
  return (
    <picture>
      <source
        type="image/webp"
        srcSet={`${cover}-480.webp 480w, ${cover}-720.webp 720w`}
        sizes={sizes}
      />
      <img
        src={`${cover}-480.jpg`}
        srcSet={`${cover}-480.jpg 480w, ${cover}-720.jpg 720w`}
        sizes={sizes}
        width={720}
        height={932}
        alt={alt}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : undefined}
        decoding="async"
      />
    </picture>
  );
}

function SquareImage({ src, alt, sizes }: { src: string; alt: string; sizes: string }) {
  return (
    <img
      className="clh-square"
      src={`${src}-1080.webp`}
      srcSet={`${src}-560.webp 560w, ${src}-1080.webp 1080w`}
      sizes={sizes}
      alt={alt}
      width={1080}
      height={1080}
      loading="lazy"
      decoding="async"
    />
  );
}

function Price({ large = false }: { large?: boolean }) {
  return (
    <p className={`clh-price ${large ? "clh-price-large" : ""}`}>
      <s>
        <span className="sr-only">De </span>
        {SALES.priceWasLabel}
      </s>
      <strong>
        <span className="sr-only">por </span>
        {SALES.priceLabel}
      </strong>
    </p>
  );
}

/**
 * Barra fixa do celular. Só aparece quando nenhum outro botão da mesma ação
 * está na tela: some no topo, na amostra e na oferta.
 */
function MobileBar({ visible }: { visible: boolean }) {
  return (
    <div className="clh-mobile-bar" data-visible={visible} aria-hidden={!visible}>
      <SampleLink label="Amostra grátis" variant="secondary" />
      <CheckoutLink label={`Kit ${SALES.priceLabel}`} variant="primary" />
    </div>
  );
}

export default function Sales() {
  const heroRef = useRef<HTMLElement | null>(null);
  const sampleRef = useRef<HTMLElement | null>(null);
  const offerRef = useRef<HTMLElement | null>(null);
  const [showMobileBar, setShowMobileBar] = useState(false);

  // Sem IDs configurados, loadAnalytics não carrega nada.
  useEffect(() => {
    loadAnalytics(SALES.analytics);
    trackViewContent();
  }, []);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const onScreen = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) onScreen.add(entry.target);
          else onScreen.delete(entry.target);
        }
        setShowMobileBar(onScreen.size === 0);
      },
      { rootMargin: "-10% 0px -10% 0px" },
    );
    for (const ref of [heroRef, sampleRef, offerRef]) {
      if (ref.current) observer.observe(ref.current);
    }
    return () => observer.disconnect();
  }, []);

  const [abc, formas, numeros] = SALES.books;

  return (
    <div className="clh-page">
      <a href="#conteudo" className="clh-skip">
        Pular para o conteúdo
      </a>

      <header className="clh-header">
        <div className="clh-wrap">
          <BrandLogo />
          <nav aria-label="Seções da página">
            <a href="#livros">Os livros</a>
            <a href="#por-dentro">Por dentro</a>
            <a href="#duvidas">Dúvidas</a>
          </nav>
          <a href="#amostra" className="clh-header-cta">
            Amostra grátis
          </a>
        </div>
      </header>

      <main id="conteudo" tabIndex={-1}>
        <section ref={heroRef} className="clh-hero clh-on-purple" aria-labelledby="titulo">
          <div className="clh-wrap">
            <div className="clh-hero-copy">
              <h1 id="titulo" className="clh-title">
                {SALES.productName}
              </h1>
              <p className="clh-lead">{SALES.tagline}</p>
              <Price />
              <div className="clh-actions">
                <CheckoutLink label={SALES.heroCtaLabel} variant="amber" />
                <SampleLink label="Baixar amostra grátis" variant="ghost" />
              </div>
              <ul className="clh-facts" aria-label="Pagamento, entrega e garantia">
                {SALES.heroFacts.map((fact) => (
                  <li key={fact}>
                    <Check size={16} strokeWidth={3} aria-hidden />
                    {fact}
                  </li>
                ))}
              </ul>
            </div>

            <div className="clh-fan">
              <img className="clh-sheet clh-fan-p1" src={SALES.samplePages[0].src} alt="" width={560} height={792} />
              <img className="clh-sheet clh-fan-p2" src={SALES.samplePages[5].src} alt="" width={560} height={792} />
              <div className="clh-fan-c1">
                <Cover cover={abc.cover} alt={abc.alt} sizes="(min-width: 960px) 260px, 38vw" eager />
              </div>
              <div className="clh-fan-c3">
                <Cover cover={numeros.cover} alt={numeros.alt} sizes="(min-width: 960px) 260px, 38vw" eager />
              </div>
              <div className="clh-fan-c2">
                <Cover cover={formas.cover} alt={formas.alt} sizes="(min-width: 960px) 300px, 44vw" eager />
              </div>
            </div>
          </div>
        </section>

        <section ref={sampleRef} id="amostra" className="clh-section" aria-labelledby="amostra-titulo">
          <div className="clh-wrap">
            <div className="clh-sample-head">
              <div>
                <h2 id="amostra-titulo" className="clh-heading">
                  {SALES.sampleTitle}
                </h2>
                <p className="clh-lead">{SALES.sampleBody}</p>
              </div>
              <div className="clh-sample-action">
                <SampleLink label={SALES.sampleCtaLabel} variant="primary" />
                <p className="clh-note">{SALES.sampleNote}</p>
              </div>
            </div>
          </div>
          <div
            className="clh-sheets-scroll"
            role="region"
            aria-label="As 10 páginas da amostra grátis"
            tabIndex={0}
          >
            <ul className="clh-sheets">
              {SALES.samplePages.map((page) => (
                <li key={page.src}>
                  <img
                    className="clh-sheet"
                    src={page.src}
                    alt={page.alt}
                    width={560}
                    height={792}
                    loading="lazy"
                    decoding="async"
                  />
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="livros" className="clh-section clh-tinted" aria-labelledby="livros-titulo">
          <div className="clh-wrap">
            <h2 id="livros-titulo" className="clh-heading">
              {SALES.booksTitle}
            </h2>
            <p className="clh-lead">{SALES.booksBody}</p>
            <ul className="clh-books">
              {SALES.books.map((book) => (
                <li key={book.title}>
                  <Cover
                    cover={book.cover}
                    alt={book.alt}
                    sizes="(min-width: 960px) 350px, (min-width: 640px) 220px, 34vw"
                  />
                  <div className="clh-book-text">
                    <h3>{book.title}</h3>
                    <p className="clh-book-age">{book.age}</p>
                    <p>{book.body}</p>
                  </div>
                  <div className="clh-book-buy">
                    <p>
                      Avulso <strong>{book.price}</strong>
                    </p>
                    <CheckoutLink
                      label="Comprar só este"
                      ariaLabel={`Comprar só este: ${book.title}, ${book.price}`}
                      url={book.checkoutUrl}
                      variant="secondary"
                    />
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="por-dentro" className="clh-section" aria-labelledby="dentro-titulo">
          <div className="clh-wrap clh-inside">
            <SquareImage src={SALES.insideImage} alt={SALES.insideImageAlt} sizes="(min-width: 768px) 520px, 92vw" />
            <div>
              <h2 id="dentro-titulo" className="clh-heading">
                {SALES.insideTitle}
              </h2>
              <dl>
                {SALES.insideFacts.map((fact) => (
                  <div key={fact.title}>
                    <dt>{fact.title}</dt>
                    <dd>{fact.body}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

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

        <section ref={offerRef} id="oferta" className="clh-offer clh-on-purple" aria-labelledby="oferta-titulo">
          <div className="clh-wrap">
            <SquareImage src={SALES.offerImage} alt={SALES.offerImageAlt} sizes="(min-width: 768px) 520px, 92vw" />
            <div>
              <h2 id="oferta-titulo" className="clh-heading">
                {SALES.offerTitle}
              </h2>
              <ul>
                {SALES.offerItems.map((item) => (
                  <li key={item}>
                    <Check size={20} strokeWidth={3} aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="clh-offer-math">
                Comprando um por um, os 3 livros somam {SALES.singlesTotal}. No kit você economiza{" "}
                <strong>{SALES.singleSavings}</strong>.
              </p>
            </div>
            <div className="clh-offer-buy">
              <Price large />
              <CheckoutLink label={SALES.offerCtaLabel} variant="amber" />
              <p className="clh-note">{SALES.offerNote}</p>
            </div>
          </div>
        </section>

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
              {SALES.faqs.map((faq, i) => (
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
      </main>

      <footer className="clh-footer">
        <div className="clh-wrap">
          <BrandLogo />
          <p>{SALES.footerNote}</p>
        </div>
      </footer>

      <MobileBar visible={showMobileBar} />
    </div>
  );
}
