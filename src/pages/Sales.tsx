import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Check,
  ChevronDown,
  CreditCard,
  Download,
  Mail,
  Printer,
  ShieldCheck,
} from "lucide-react";
import { SALES, SALES_CHECKOUT_URL } from "../data/sales";
import {
  loadAnalytics,
  trackInitiateCheckoutForUrl,
  trackLeadAmostra,
  trackViewContent,
} from "../lib/analytics";
import "../styles/clh-tokens.css";

function MicroNote({ onPurple = false }: { onPurple?: boolean }) {
  return (
    <p
      className={`text-center text-sm leading-relaxed sm:text-left ${
        onPurple ? "text-[var(--clh-purple-muted-on)]" : "text-[var(--clh-ink-soft)]"
      }`}
    >
      {SALES.deliveryNote}
    </p>
  );
}

function CheckoutButton({
  label,
  onPurple = false,
  onClick,
}: {
  label: string;
  onPurple?: boolean;
  onClick?: () => void;
}) {
  return (
    <a
      href={SALES_CHECKOUT_URL ?? undefined}
      onClick={() => {
        trackInitiateCheckoutForUrl(SALES_CHECKOUT_URL);
        onClick?.();
      }}
      className={`clh-btn ${onPurple ? "clh-btn-on-purple" : "clh-btn-primary"} w-full sm:w-auto sm:min-w-80`}
    >
      {label}
      <ArrowRight size={19} aria-hidden />
    </a>
  );
}

const AMOSTRA_HREF = "/amostra-gratis-10-desenhos.pdf";
const AMOSTRA_ARIA = "Baixar a amostra grátis em PDF, arquivo amostra-gratis-10-desenhos.pdf";

/** Barra fixa mobile (P0): amostra + kit, some quando o bloco da amostra está visível. */
function MobileBar({ visible }: { visible: boolean }) {
  return (
    <div
      aria-hidden={!visible}
      className={`clh-mobile-bar fixed inset-x-0 bottom-0 z-50 md:hidden ${
        visible
          ? "visible translate-y-0"
          : "invisible translate-y-full"
      } motion-safe:transition-transform motion-safe:duration-200`}
    >
      <div className="flex gap-2 border-t border-[var(--clh-border)] bg-[var(--clh-paper)] p-2 shadow-[0_-8px_24px_rgb(91_33_182/0.12)]">
        <a
          href={AMOSTRA_HREF}
          download="amostra-gratis-10-desenhos.pdf"
          aria-label={AMOSTRA_ARIA}
          tabIndex={visible ? undefined : -1}
          onClick={() => trackLeadAmostra()}
          className="clh-btn min-h-14 flex-1 bg-[var(--clh-amber)] px-3 text-[15px] leading-tight text-[var(--clh-ink)]"
        >
          <Download size={18} aria-hidden className="shrink-0" />
          Amostra grátis (PDF)
        </a>
        <a
          href={SALES_CHECKOUT_URL ?? undefined}
          tabIndex={visible ? undefined : -1}
          onClick={() => trackInitiateCheckoutForUrl(SALES_CHECKOUT_URL)}
          className="clh-btn clh-btn-primary min-h-14 flex-1 px-3 text-[15px] leading-tight"
        >
          Kit R$ 24,90
          <ArrowRight size={18} aria-hidden className="shrink-0" />
        </a>
      </div>
    </div>
  );
}

function BrandLogo({ imgClassName }: { imgClassName: string }) {
  if (!SALES.logoUrl) {
    return (
      <span className="clh-display min-w-0 truncate text-lg font-bold tracking-tight">
        {SALES.brandName}
      </span>
    );
  }
  return (
    <img
      src={SALES.logoUrl}
      alt={SALES.logoAlt}
      width={1150}
      height={520}
      className={imgClassName}
    />
  );
}

const TRUST_ICONS = [CreditCard, Mail, ShieldCheck];

function TrustRow() {
  return (
    <ul
      aria-label="Pagamento, entrega e garantia"
      className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-[13px] font-bold leading-snug text-[var(--clh-ink-soft)] sm:justify-start"
    >
      {SALES.trustItems.map((item, i) => {
        const Icon = TRUST_ICONS[i] ?? Check;
        return (
          <li key={item} className="flex items-center gap-1.5">
            <Icon size={15} className="shrink-0 text-[var(--clh-purple)]" aria-hidden />
            {item}
          </li>
        );
      })}
    </ul>
  );
}

export default function Sales() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const amostraRef = useRef<HTMLElement | null>(null);
  const [showMobileBar, setShowMobileBar] = useState(false);

  // Site próprio: title, description, OG, favicon e fontes já estão no index.html.
  // Mantemos apenas o idioma do documento atualizado por aqui.
  useEffect(() => {
    document.documentElement.lang = "pt-BR";
  }, []);

  // Eventos (P0): sem IDs configurados, loadAnalytics não carrega nada.
  useEffect(() => {
    loadAnalytics(SALES.meta);
    trackViewContent();
  }, []);

  // Barra fixa mobile: some enquanto o bloco da amostra está visível.
  useEffect(() => {
    const target = amostraRef.current;
    if (!target || typeof IntersectionObserver === "undefined") {
      setShowMobileBar(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => setShowMobileBar(!entry.isIntersecting),
      { threshold: 0.12 },
    );
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  const cardClass =
    "clh-card flex min-w-0 flex-col p-6 motion-safe:transition motion-safe:duration-200 motion-safe:hover:-translate-y-0.5 hover:border-[var(--clh-purple-border)] hover:shadow-[var(--clh-shadow-lift)]";

  return (
    <div className="clh-page min-h-[100dvh]">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-[60] focus:rounded-full focus:bg-[var(--clh-purple)] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white"
      >
        Pular para o conteúdo
      </a>

      <header className="border-b border-[var(--clh-border)] bg-[var(--clh-paper)]">
        <div className="wrap flex h-20 items-center justify-between gap-4">
          <BrandLogo imgClassName="h-14 w-auto shrink-0 sm:h-16" />
          <span className="clh-seal hidden shrink-0 min-[420px]:inline-flex">
            <span className="hidden sm:inline">{SALES.topSeal}</span>
            <span className="sm:hidden">{SALES.topSealShort}</span>
          </span>
        </div>
      </header>

      <div className="wrap">
        <div className="mx-auto w-full max-w-6xl">
          {/* Hero — produto grande, preço âncora e uma ação principal */}
          <section className="py-12 md:py-16 lg:py-20" aria-labelledby="vendas-title">
            <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-x-14 lg:gap-y-8">
              <div className="min-w-0">
                <p className="clh-display enter enter-1 text-sm font-bold uppercase tracking-[0.14em] text-[var(--clh-purple)]">
                  {SALES.eyebrow}
                </p>
                <h1
                  id="vendas-title"
                  className="clh-title enter enter-2 mt-5 [overflow-wrap:anywhere]"
                >
                  {SALES.productName}
                </h1>
                <p className="clh-lead enter enter-3 mt-5 max-w-xl text-[var(--clh-ink-soft)]">
                  {SALES.tagline}
                </p>
                <p className="enter enter-3 mt-7 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span className="text-lg text-[var(--clh-ink-mute)] line-through">{SALES.priceWasLabel}</span>
                  <span className="clh-display text-3xl font-extrabold tracking-tight text-[var(--clh-purple)] md:text-4xl">
                    {SALES.priceLabel}
                  </span>
                  <span className="text-base font-bold text-[var(--clh-ink-soft)]">{SALES.priceNote}</span>
                </p>
              </div>

              <div className="min-w-0 lg:col-start-2 lg:row-span-2 lg:row-start-1">
                <img
                  src={SALES.heroImage}
                  alt={SALES.heroImageAlt}
                  width={1080}
                  height={1080}
                  className="enter enter-3 mx-auto aspect-square w-full max-w-md rounded-[var(--clh-radius-lg)] border border-[var(--clh-border)] object-cover shadow-[var(--clh-shadow-card)] lg:max-w-none"
                  loading="eager"
                  fetchPriority="high"
                />
              </div>

              <div className="enter enter-4 flex min-w-0 flex-col gap-4 lg:col-start-1 lg:row-start-2">
                <CheckoutButton label={SALES.heroCtaLabel} />
                <a
                  href={AMOSTRA_HREF}
                  download="amostra-gratis-10-desenhos.pdf"
                  aria-label={AMOSTRA_ARIA}
                  onClick={() => trackLeadAmostra()}
                  className="clh-btn clh-btn-secondary min-h-14 w-full sm:w-auto sm:min-w-80"
                >
                  <Download size={19} aria-hidden />
                  Baixar amostra grátis (PDF)
                </a>
                <MicroNote />
                <TrustRow />
              </div>
            </div>
          </section>

          {/* Amostra grátis — logo após o hero, antes da oferta paga */}
          <section ref={amostraRef} className="clh-amostra" aria-label="Amostra grátis para colorir">
            <p className="clh-amostra__selo">Grátis · sem cadastro</p>
            <h2 className="clh-amostra__titulo">Baixe a amostra grátis com 10 desenhos</h2>
            <p className="clh-amostra__texto">
              <strong>10 desenhos para colorir</strong> tirados dos nossos livros: ABC, formas,
              letras e números e colorir por números. Para crianças de{" "}
              <strong>3 a 7 anos</strong> — é só baixar e imprimir em casa.
            </p>
            <ul aria-label="Prévia de páginas dos livros" className="mx-auto mb-6 grid max-w-xl grid-cols-3 gap-2 sm:gap-3">
              {SALES.amostraThumbs.map((thumb) => (
                <li key={thumb.src} className="min-w-0">
                  <img
                    src={thumb.src}
                    alt={thumb.alt}
                    width={720}
                    height={540}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/3] w-full rounded-[var(--clh-radius-md)] object-cover"
                  />
                </li>
              ))}
            </ul>
            <a
              className="clh-amostra__botao"
              href="/amostra-gratis-10-desenhos.pdf"
              download="amostra-gratis-10-desenhos.pdf"
              aria-label="Baixar os 10 desenhos da amostra grátis em PDF, arquivo amostra-gratis-10-desenhos.pdf"
              onClick={() => trackLeadAmostra()}
            >
              <Download size={19} aria-hidden />
              Baixar os 10 desenhos (PDF)
            </a>
            <p className="clh-amostra__nota">
              PDF em tamanho A4 · 12 páginas · cerca de 1,5&nbsp;MB · imprima quantas vezes quiser
            </p>
          </section>

          {/* O que você recebe — 3 livros em cards + faixa de impressão */}
          <section className="border-t border-[var(--clh-border)] py-12 md:py-16" aria-labelledby="vendas-benefits">
            <h2 id="vendas-benefits" className="clh-heading">
              {SALES.benefitsTitle}
            </h2>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {SALES.benefits.map((benefit) => (
                <li key={benefit.title} className={`${cardClass} gap-3`}>
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--clh-purple-tint)] text-[var(--clh-purple)]">
                    <Check size={16} aria-hidden />
                  </span>
                  <h3 className="clh-display text-xl font-bold leading-snug tracking-tight">
                    {benefit.title}
                  </h3>
                  <p className="clh-display text-xs font-bold uppercase tracking-[0.14em] text-[var(--clh-purple)]">
                    {benefit.meta}
                  </p>
                  <p className="text-base leading-relaxed text-[var(--clh-ink-soft)]">{benefit.body}</p>
                </li>
              ))}
            </ul>
            <div className="mt-4 flex items-start gap-4 rounded-[var(--clh-radius-lg)] border border-[var(--clh-purple-border)] bg-[var(--clh-purple-tint)] p-6">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--clh-purple)] text-white">
                <Printer size={20} aria-hidden />
              </span>
              <div className="min-w-0">
                <h3 className="clh-display text-xl font-bold tracking-tight">{SALES.printNote.title}</h3>
                <p className="mt-1.5 text-base leading-relaxed text-[var(--clh-ink-soft)]">{SALES.printNote.body}</p>
              </div>
            </div>
          </section>

          {/* Por dentro do kit — páginas reais, sem corte nem legenda */}
          <section className="border-t border-[var(--clh-border)] py-12 md:py-16" aria-labelledby="vendas-gallery">
            <h2 id="vendas-gallery" className="clh-heading">
              {SALES.galleryTitle}
            </h2>
            <div className="mt-8 grid gap-4 lg:gap-6">
              <img
                src={SALES.insideWideImage}
                alt={SALES.insideWideImageAlt}
                width={1400}
                height={1045}
                className="aspect-[2000/1493] w-full min-w-0 rounded-[var(--clh-radius-lg)] border border-[var(--clh-border)] object-cover shadow-[var(--clh-shadow-card)]"
                loading="lazy"
                decoding="async"
              />
              <div className="grid gap-4 sm:grid-cols-2 lg:gap-6">
                {SALES.insideSquareImages.map((img) => (
                  <img
                    key={img.src}
                    src={img.src}
                    alt={img.alt}
                    width={1080}
                    height={1080}
                    className="aspect-square w-full min-w-0 rounded-[var(--clh-radius-lg)] border border-[var(--clh-border)] object-cover shadow-[var(--clh-shadow-card)]"
                    loading="lazy"
                    decoding="async"
                  />
                ))}
              </div>
            </div>
          </section>

          {/* Como funciona — 3 passos numerados */}
          <section className="border-t border-[var(--clh-border)] py-12 md:py-16" aria-labelledby="vendas-how">
            <h2 id="vendas-how" className="clh-heading">
              {SALES.howTitle}
            </h2>
            <ol className="mt-8 grid gap-4 sm:grid-cols-3">
              {SALES.steps.map((step, i) => (
                <li key={step.title} className={`${cardClass}`}>
                  <span className="clh-display text-xl font-extrabold text-[var(--clh-purple)]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="clh-display mt-3 text-xl font-bold tracking-tight">{step.title}</h3>
                  <p className="mt-2 text-base leading-relaxed text-[var(--clh-ink-soft)]">{step.body}</p>
                </li>
              ))}
            </ol>
          </section>

          {/* Oferta — faixa roxa com logo negativa e ação em âmbar */}
          <section className="border-t border-[var(--clh-border)] py-12 md:py-16" aria-labelledby="vendas-offer">
            <div className="rounded-[var(--clh-radius-xl)] bg-[var(--clh-purple)] p-6 shadow-[var(--clh-shadow-lift)] md:p-10">
              <div className="flex items-start justify-between gap-6">
                <p
                  className="clh-display text-sm font-bold uppercase tracking-[0.18em] text-[var(--clh-purple-muted-on)]"
                  id="vendas-offer"
                >
                  {SALES.offerTitle}
                </p>
                <img
                  src="/images/logo/logo-negativa-branca.svg"
                  alt="Colorful Little Hands"
                  width={1150}
                  height={520}
                  className="h-16 w-auto shrink-0 sm:h-20"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="mt-6 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
                <div className="min-w-0">
                  <p className="text-lg text-[var(--clh-purple-struck-on)] line-through">{SALES.priceWasLabel}</p>
                  <p className="mt-1 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <span className="clh-display text-5xl font-extrabold tracking-tight text-white md:text-6xl">
                      {SALES.priceLabel}
                    </span>
                    <span className="text-base font-bold text-[var(--clh-purple-muted-on)]">{SALES.priceNote}</span>
                  </p>
                  <p className="mt-3 text-base text-[var(--clh-purple-muted-on)]">{SALES.offerSummary}</p>
                </div>
                <div className="flex w-full flex-col gap-3 md:w-80 md:shrink-0">
                  <CheckoutButton label={SALES.offerCtaLabel} onPurple />
                  <MicroNote onPurple />
                </div>
              </div>
            </div>
          </section>

          {/* Avulsos — um livro só, com checkout próprio conferido */}
          <section className="border-t border-[var(--clh-border)] py-12 md:py-16" aria-labelledby="vendas-avulsos">
            <div className="max-w-5xl">
              <h2 id="vendas-avulsos" className="clh-heading">
                {SALES.singleTitle}
              </h2>
              <p className="clh-lead mt-3 max-w-2xl text-[var(--clh-ink-soft)]">
                {SALES.singleSubtitle}
              </p>
              <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {SALES.singleBooks.map((book) => (
                  <li key={book.title} className="clh-card flex min-w-0 flex-col overflow-hidden">
                    <picture>
                      <source
                        srcSet={`${book.cover}-720.webp`}
                        type="image/webp"
                        media="(min-width: 480px)"
                      />
                      <source srcSet={`${book.cover}-480.webp`} type="image/webp" />
                      <img
                        src={`${book.cover}-720.jpg`}
                        srcSet={`${book.cover}-480.jpg 480w, ${book.cover}-720.jpg 720w`}
                        sizes="(min-width: 1024px) 320px, (min-width: 640px) 45vw, 90vw"
                        width={720}
                        height={932}
                        alt={book.alt}
                        loading="lazy"
                        decoding="async"
                        className="aspect-[720/932] w-full border-b border-[var(--clh-border)] object-cover"
                      />
                    </picture>
                    <div className="flex flex-1 flex-col p-5">
                      <h3 className="clh-display text-lg font-bold leading-snug tracking-tight">
                        {book.title}
                      </h3>
                      <p className="mt-1 text-sm font-bold text-[var(--clh-ink-soft)]">{book.meta}</p>
                      <p className="clh-display mt-3 text-2xl font-extrabold text-[var(--clh-purple)]">
                        {book.price}
                      </p>
                      <a
                        href={book.checkoutUrl}
                        onClick={() => trackInitiateCheckoutForUrl(book.checkoutUrl)}
                        className="clh-btn clh-btn-secondary mt-4 w-full"
                      >
                        Comprar só este
                        <ArrowRight size={18} aria-hidden />
                      </a>
                    </div>
                  </li>
                ))}
              </ul>
              <p className="mt-6 rounded-[var(--clh-radius-md)] bg-[var(--clh-amber-tint)] p-4 text-base leading-relaxed text-[var(--clh-ink-soft)]">
                Os 3 avulsos somam{" "}
                <strong className="font-extrabold text-[var(--clh-ink)]">{SALES.singlesTotal}</strong>.
                No kit completo saem por{" "}
                <a
                  href={SALES_CHECKOUT_URL ?? undefined}
                  onClick={() => trackInitiateCheckoutForUrl(SALES_CHECKOUT_URL)}
                  className="inline-flex min-h-11 items-center rounded-[var(--clh-radius-sm)] px-1 font-extrabold text-[var(--clh-purple)] underline underline-offset-2"
                >
                  {SALES.priceLabel}
                </a>{" "}
                — economia de{" "}
                <strong className="font-extrabold text-[var(--clh-purple)]">{SALES.singleSavings}</strong>.
              </p>
            </div>
          </section>

          {/* Garantia — bloco próprio */}
          <section className="border-t border-[var(--clh-border)] py-12 md:py-16" aria-labelledby="vendas-guarantee">
            <div className="clh-card flex max-w-3xl items-start gap-4 p-6 md:p-8">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[var(--clh-purple-tint)] text-[var(--clh-purple)]">
                <ShieldCheck size={24} aria-hidden />
              </span>
              <div className="min-w-0">
                <h2 id="vendas-guarantee" className="clh-heading">
                  {SALES.guaranteeTitle}
                </h2>
                <p className="mt-2 text-base leading-relaxed text-[var(--clh-ink-soft)] md:text-lg">{SALES.guaranteeBody}</p>
              </div>
            </div>
          </section>

          {/* FAQ — acordeão acessível */}
          <section className="border-t border-[var(--clh-border)] py-12 md:py-16" aria-labelledby="vendas-faq">
            <div className="max-w-3xl">
              <h2 id="vendas-faq" className="clh-heading">
                {SALES.faqTitle}
              </h2>
              <div className="mt-6 divide-y divide-[var(--clh-border)] rounded-[var(--clh-radius-lg)] border border-[var(--clh-border)] bg-[var(--clh-white)] px-6 shadow-[var(--clh-shadow-card)]">
                {SALES.faqs.map((faq, i) => {
                  const open = openFaq === i;
                  const buttonId = `vendas-faq-button-${i}`;
                  const panelId = `vendas-faq-panel-${i}`;
                  return (
                    <div key={faq.question}>
                      <h3>
                        <button
                          type="button"
                          id={buttonId}
                          aria-expanded={open}
                          aria-controls={panelId}
                          onClick={() => setOpenFaq(open ? null : i)}
                          className="clh-display flex min-h-14 w-full items-center justify-between gap-4 py-4 text-left text-lg font-bold tracking-tight"
                        >
                          {faq.question}
                          <ChevronDown
                            size={20}
                            aria-hidden
                            className={`shrink-0 text-[var(--clh-purple)] motion-safe:transition-transform motion-safe:duration-200 ${open ? "rotate-180" : ""}`}
                          />
                        </button>
                      </h3>
                      <div id={panelId} role="region" aria-labelledby={buttonId} hidden={!open}>
                        <p className="pb-6 pr-10 text-base leading-relaxed text-[var(--clh-ink-soft)]">{faq.answer}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          <footer className="flex flex-col gap-3 border-t border-[var(--clh-border)] py-8 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
            <p className="min-w-0 max-w-md text-sm leading-relaxed text-[var(--clh-ink-soft)]">{SALES.footerNote}</p>
            <div className="shrink-0 self-start">
              <BrandLogo imgClassName="h-16 w-auto shrink-0" />
            </div>
          </footer>
        </div>
      </div>

      <MobileBar visible={showMobileBar} />
    </div>
  );
}
