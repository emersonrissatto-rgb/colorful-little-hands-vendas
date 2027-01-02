import { Check } from "lucide-react";
import CookieNotice from "../components/CookieNotice";
import SampleForm from "../components/SampleForm";
import SiteFooter from "../components/SiteFooter";
import SiteHeader from "../components/SiteHeader";
import SiteLink from "../components/SiteLink";
import {
  BookSheets,
  Catalog,
  Cover,
  FaqSection,
  HowItWorks,
  InsideFacts,
  MobileBar,
  SampleLink,
  Sheets,
  SquareImage,
} from "../components/shop";
import { ContactHelp } from "../components/contato";
import { KitSections, Libraries, NewShelves } from "../components/pacotes";
import {
  BIBLIOTECA,
  BOOKS,
  KIT_PEDAGOGICO,
  KIT_PERSONAGENS,
  booksOf,
  brl,
  sameDrawings,
  singlesPriceText,
} from "../data/catalog";
import { EXPANDIDA, HOME_KITS, NEW_ITEMS, NEW_OFFERS, itemsOfGroup, unitsText } from "../data/lancamentos";
import { HOME_FAQS, SALES } from "../data/sales";
import "../styles/clh-tokens.css";

/** A foto "Por dentro" da home é a do Kit Pedagógico, de onde sai a amostra. */
const inside = KIT_PEDAGOGICO.inside!;
const book = (slug: string) => BOOKS.find((item) => item.slug === slug)!;

const story = itemsOfGroup("historinhas")[0];

/** Pacotes da página, para a medição. A ordem não muda com o kit da semana. */
const HOME_LIST = [...HOME_KITS, BIBLIOTECA, ...(EXPANDIDA ? [EXPANDIDA] : [])];

/** Guia rápido por idade: cada título com a idade real dele no catálogo. */
const ageGuideItem = (slug: string) => {
  const offer = NEW_OFFERS.find((item) => item.slug === slug);
  const bookItem = [...BOOKS, ...NEW_ITEMS].find((item) => item.slug === slug);
  if (!offer && !bookItem) return null;
  return {
    slug,
    title: offer?.title ?? bookItem?.title ?? slug,
    age: offer?.age ?? bookItem?.age ?? "",
    units: offer ? unitsText(offer) : bookItem && "drawings" in bookItem ? `${bookItem.drawings} desenhos` : "",
  };
};

function AgeGuide() {
  const groups = [
    {
      titulo: "Começando agora — 3 a 4 anos",
      texto: "Traço bem grosso e pouca informação por página, para a mãozinha terminar sem frustração.",
      itens: ["capivara", "axolote", "abc", "dino-bebe"],
    },
    {
      titulo: "Já segurando o lápis — 5 a 7 anos",
      texto: "Um pouco mais de detalhe, letras e números — sempre com um adulto por perto, sem trocar a escola.",
      itens: ["colorir-por-numeros", "kit-primeiras-palavras", "mini-mundo-capi", "volta-as-aulas-capi"],
    },
  ];
  return (
    <section className="clh-section clh-tinted" aria-labelledby="idades-titulo">
      <div className="clh-wrap">
        <h2 id="idades-titulo" className="clh-heading">
          Não sabe por onde começar? Pela&nbsp;idade
        </h2>
        <p className="clh-lead">
          Cada livro tem uma idade na página dele. Estes são os caminhos mais curtos: os de 3 a 4 anos também servem
          depois, e os de 5 a 7 anos continuam bons para quem gosta de detalhe.
        </p>
        <ul className="clh-compare">
          {groups.map((grupo) => (
            <li key={grupo.titulo}>
              <h3>{grupo.titulo}</h3>
              <p>{grupo.texto}</p>
              <ul>
                {grupo.itens.flatMap((slug) => {
                  const item = ageGuideItem(slug);
                  if (!item) return [];
                  return [
                    <li key={slug}>
                      <SiteLink href={`/${slug}`}>
                        <strong>{item.title}</strong>
                      </SiteLink>{" "}
                      ({item.age}
                      {item.units ? ` · ${item.units}` : ""})
                    </li>,
                  ];
                })}
              </ul>
            </li>
          ))}
        </ul>
        <p className="clh-lead">
          Para ler junto antes de dormir, as historinhas têm a mesma cena para ouvir e colorir.{" "}
          <SiteLink href="/historinhas">Ver as historinhas</SiteLink>
        </p>
      </div>
    </section>
  );
}

/** Comparação honesta com pacote genérico, sem citar concorrente pelo nome. */
function GenericCompare() {
  const linhas: [string, string][] = [
    ["Personagens próprios que voltam em cada página: Capi, Lote, Dino e Turma Squish", "Desenhos soltos, sem personagem conhecido"],
    ["Historinhas para ler junto e colorir a mesma cena", "Só desenho, sem história"],
    ["Organizado por idade e tema, com guia para escolher", "Tudo misturado num arquivo só"],
    ["Traço grosso, uma atividade por página", "Páginas com muita informação de uma vez"],
    ["Amostra grátis para testar na sua impressora antes de comprar", "Nem sempre dá para ver por dentro antes"],
  ];
  return (
    <section className="clh-section" aria-labelledby="comparar-titulo">
      <div className="clh-wrap">
        <h2 id="comparar-titulo" className="clh-heading">
          Por que não é só mais um pacote de&nbsp;desenhos?
        </h2>
        <ul className="clh-compare">
          <li>
            <h3>Colorful Little Hands</h3>
            <ul>
              {linhas.map(([colorful]) => (
                <li key={colorful}>{colorful}</li>
              ))}
            </ul>
          </li>
          <li>
            <h3>Pacote genérico de desenhos soltos</h3>
            <ul>
              {linhas.map(([, generico]) => (
                <li key={generico}>{generico}</li>
              ))}
            </ul>
          </li>
        </ul>
        <p className="clh-lead">
          Quantidade ajuda, mas quem segura a criança é o personagem, a história e uma página que ela consegue
          terminar. É isso que os kits e as bibliotecas organizam.
        </p>
      </div>
    </section>
  );
}

export default function Home() {
  const drawings = sameDrawings(BOOKS);

  return (
    <div className="clh-page">
      <a href="#conteudo" className="clh-skip">
        Pular para o conteúdo
      </a>
      <CookieNotice view={HOME_LIST} />
      <SiteHeader home />

      <main id="conteudo" tabIndex={-1}>
        <section data-hide-bar className="clh-hero clh-on-purple" aria-labelledby="titulo">
          <div className="clh-wrap">
            <div className="clh-hero-copy">
              <h1 id="titulo" className="clh-title">
                {SALES.heroTitle}
              </h1>
              <p className="clh-lead">{SALES.tagline}</p>
              <div className="clh-actions">
                <SampleLink href="#amostra" label={SALES.heroSampleLabel} variant="amber" />
                <a href="#kits" className="clh-btn clh-btn-ghost">
                  Ver a coleção
                </a>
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
                <Cover book={book("abc")} sizes="(min-width: 960px) 260px, 38vw" eager />
              </div>
              <div className="clh-fan-c3">
                <Cover book={book("axolote")} sizes="(min-width: 960px) 260px, 38vw" eager />
              </div>
              <div className="clh-fan-c2">
                <Cover book={book("capivara")} sizes="(min-width: 960px) 300px, 44vw" eager />
              </div>
            </div>
          </div>
        </section>

        <section data-hide-bar id="amostra" className="clh-section" aria-labelledby="amostra-titulo">
          <div className="clh-wrap">
            <div className="clh-sample-head">
              <div>
                <h2 id="amostra-titulo" className="clh-heading">
                  {SALES.sampleTitle}
                </h2>
                <p className="clh-lead">{SALES.sampleBody}</p>
                <p className="clh-note">{SALES.sampleNote}</p>
              </div>
              <SampleForm />
            </div>
          </div>
          <Sheets pages={SALES.samplePages} label={`As ${SALES.samplePages.length} páginas da amostra grátis`} />
        </section>

        {/* Um caminho por momento: kit da semana, outros kits e, por último, as bibliotecas.
            #biblioteca fica no cartão dela e #oferta era a oferta do kit na página antiga:
            links já publicados continuam valendo. */}
        <AgeGuide />
        <span id="oferta" />
        <KitSections note={SALES.offerNote} />
        <Libraries />
        <GenericCompare />

        <section id="livros" className="clh-section" aria-labelledby="livros-titulo">
          <div className="clh-wrap">
            <h2 id="livros-titulo" className="clh-heading">
              Só um livro? Também&nbsp;pode
            </h2>
            <p className="clh-lead">
              Cada livro {drawings ? `tem ${drawings} desenhos em PDF A4 e ` : "vem em PDF A4 e "}
              custa {singlesPriceText()}.
              {story && ` Cada historinha tem ${unitsText(story)} e custa ${brl(story.priceCents)}.`}
            </p>
            <Catalog />
            <NewShelves />
          </div>
        </section>

        <section id="por-dentro" className="clh-section" aria-labelledby="dentro-titulo">
          <div className="clh-wrap clh-inside">
            <SquareImage src={inside.image} alt={inside.alt} sizes="(min-width: 768px) 520px, 92vw" />
            <div>
              <h2 id="dentro-titulo" className="clh-heading">
                {SALES.insideTitle}
              </h2>
              <InsideFacts />
            </div>
          </div>
          <div className="clh-wrap clh-inside-more">
            <h3>E por dentro dos livros de&nbsp;personagens</h3>
          </div>
          <BookSheets books={booksOf(KIT_PERSONAGENS)} label="Uma página de cada livro de personagens" />
        </section>

        <HowItWorks />
        <FaqSection faqs={HOME_FAQS} />
        <ContactHelp />
      </main>

      <SiteFooter />

      <MobileBar>
        <SampleLink href="#amostra" label="Amostra grátis" variant="secondary" />
        <a href="#kits" className="clh-btn clh-btn-primary">
          Ver os kits
        </a>
      </MobileBar>
    </div>
  );
}
