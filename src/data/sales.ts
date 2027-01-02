/**
 * Textos comuns do site: abertura, amostra, dúvidas, garantia e rodapé.
 * Livros, kits, preços e links da Kiwify ficam em catalog.ts.
 * Title, description e Open Graph de cada página ficam em src/routes.tsx.
 * O JSON-LD sai destes mesmos dados no build, então preço e perguntas nunca
 * ficam diferentes entre a página e o Google.
 */
import {
  BIBLIOTECA,
  BOOKS,
  LINES,
  NBSP,
  SAMPLE_PAGES,
  ageText,
  booksOf,
  booksOfLine,
  brl,
  drawingsOf,
  hasBonus,
  listOf,
  plain,
  type Ages,
  type Book,
  type Offer,
} from "./catalog";
import { ACTIVITY_KITS, COLLECTION_TEXT, EXPANDIDA, GROUP_PAGES, NEW_ITEMS, isOnSale, itemsOfGroup, itemsOfKit, notSoldAlone, onlyInKit, unitsText, type ActivityKit, type NewItem, type NewOffer } from "./lancamentos";

export interface SalesFaq {
  question: string;
  answer: string;
}

/** Livros que cederam páginas para a amostra: "dos 3 livros pedagógicos". */
const sampleBooks = BOOKS.filter((book) => book.inSample);
const sampleLines = LINES.filter((line) => sampleBooks.some((book) => book.line === line.slug));
const sampleFrom = `${sampleLines.flatMap(booksOfLine).length === sampleBooks.length ? "dos" : "de"} ${sampleBooks.length} livros ${listOf(sampleLines.map((line) => line.many))}`;

/** Assuntos dos livros à venda, sem repetir. Com muitos livros, para no sexto. */
const themes = [...new Set(BOOKS.map((book) => book.theme))];
const themesText = themes.length > 6 ? `${themes.slice(0, 6).join(", ")} e mais` : listOf(themes);

/** "3 a 7 anos", do mais novo ao mais velho da lista. */
const ageRange = (items: { ages: Ages }[]) =>
  ageText([Math.min(...items.map((item) => item.ages[0])), Math.max(...items.map((item) => item.ages[1]))]);
/** Faixa de idade da coleção inteira. */
export const ALL_AGES = ageRange([...BOOKS, ...NEW_ITEMS]);

export const SITE_URL = "https://colorfullittlehands.emersonrdsgn.com.br/";

export const SALES = {
  brandName: "Colorful Little Hands",

  // Eventos: IDs reais do dono (são públicos).
  // Vazio = o script daquela ferramenta não carrega e nada dispara.
  analytics: {
    metaPixelId: "1532324778749041",
    gaMeasurementId: "G-DSRZWZW6HV",
  },

  heroTitle: "Desenhos para colorir e imprimir em casa, sem tela e sem\u00a0frustração",
  tagline:
    `São ${COLLECTION_TEXT} em PDF para imprimir em minutos nas férias e na rotina em casa, sem tela, com desenhos grandes e traço grosso: ${themesText}. Para crianças de ${ALL_AGES.replace(/ /g, NBSP)}.`,
  heroSampleLabel: "Quero 10 desenhos grátis",
  heroFacts: ["Pix, cartão ou boleto", "PDFs no seu e-mail", "7\u00a0dias de garantia"],

  // Amostra grátis: as 10 páginas reais de dentro do PDF (páginas 2 a 11).
  sampleTitle: "Imprima 10 desenhos grátis e teste em\u00a0casa",
  sampleBody:
    `São páginas de verdade ${sampleFrom}. Deixe seu e-mail, receba o PDF e veja se a criança gosta antes de\u00a0comprar.`,
  sampleCtaLabel: "Quero a amostra grátis",
  // Formulário "Amostra grátis" do Brevo. Ele confirma o endereço e manda o PDF.
  sampleFormUrl:
    "https://11d628fa.sibforms.com/serve/MUIFAEfVknt91PVKgWOmFDxZK1qau7UhijDY3uitiTexofQg2irXRjzHHLE0iIr6tIHqa5EyV0oPaMWps4VWn_-sdseu8aun2sIWvQ6S2yR-u5Of-CEWI-aQGDG_3m8Y2PyAbIDPbSETjtSc0wue2sjVk4fE0snOkKCwKBN7lKfn8ujOnCb6zCmStKmWKts_VNU8_K3qkf9KVdEo5Q==",
  sampleEmailLabel: "Seu e-mail",
  sampleConsentLabel: "Quero receber dicas e ofertas da Colorful Little Hands por email.",
  sampleEmailUse: "Usamos seu e-mail para enviar a amostra. Dicas e ofertas, só se você marcar\u00a0acima.",
  sampleSendingLabel: "Enviando...",
  sampleInvalidEmail: "Confira o e-mail. Ele precisa ser parecido com nome@exemplo.com.",
  sampleFailed: "Não deu para enviar agora. Tente de novo em instantes ou",
  sampleFallbackLabel: "peça pela página do Brevo (abre em outra aba)",
  sampleSuccessTitle: "Quase lá! Confirme no seu email para receber os\u00a0desenhos.",
  sampleSuccessHint:
    "Abra a mensagem que mandamos e toque no botão de confirmar. Não achou? Olhe também no spam e em promoções.",
  sampleNote: "PDF em A4, 12\u00a0páginas, cerca de 1,7\u00a0MB",
  samplePages: SAMPLE_PAGES,

  insideTitle: "Desenho grande e traço grosso, para a mãozinha\u00a0acertar",
  insideFacts: [
    {
      title: "Uma atividade por página",
      body: "Sem excesso de informação. A criança entende o que fazer e consegue terminar.",
    },
    {
      title: "Preto e branco, em A4",
      body: "Funciona em impressora comum, de casa ou da escola, com folha sulfite.",
    },
    {
      title: "Imprima quantas vezes quiser",
      body: "Para os irmãos, para a turma toda ou de novo, quando ela pedir o desenho favorito.",
    },
  ],

  howTitle: "Comprou, baixou, imprimiu",
  steps: [
    {
      title: "Pague pela Kiwify",
      body: "Com Pix, cartão ou boleto, em ambiente seguro.",
    },
    {
      title: "Abra o seu e-mail",
      body: "O acesso aos PDFs chega depois da confirmação do pagamento.",
    },
    {
      title: "Imprima e entregue os lápis",
      body: "Em casa ou na escola, quantas cópias precisar.",
    },
  ],

  offerNote:
    "Pague com Pix, cartão ou boleto. Os PDFs chegam por e-mail depois da confirmação do pagamento. Não tem\u00a0frete.",

  guaranteeTitle: "7 dias de garantia",
  guaranteeBody:
    "Se não gostar, peça o reembolso pela Kiwify dentro do prazo e devolvemos seu\u00a0dinheiro.",

  faqTitle: "Dúvidas frequentes",

  footerNote:
    "Colorful Little Hands © 2026. Livros digitais em PDF, não são livros físicos. Ilustrações criadas com ajuda de inteligência artificial e revisadas por nós, página por página.",
  footerLicense:
    "Licença de impressão: imprima quantas cópias quiser para as suas crianças ou para a sua turma.",
};

/** "Um e Outro são para 3 a 5 anos. Mais um é para 4 a 7 anos." Agrupa por faixa de idade. */
function agesAnswer(books: (Book | NewItem)[]): string {
  const groups = new Map<string, (Book | NewItem)[]>();
  for (const book of [...books].sort((a, b) => a.ages[0] - b.ages[0] || a.ages[1] - b.ages[1]))
    groups.set(book.age, [...(groups.get(book.age) ?? []), book]);
  return [...groups]
    .map(([age, group]) => {
      const note = group.length === 1 && "ageNote" in group[0] && group[0].ageNote ? `, ${group[0].ageNote}` : "";
      return `${listOf(group.map((book) => plain(book.name)))} ${group.length > 1 ? "são" : "é"} para ${age}${note}.`;
    })
    .join(" ");
}

const agesFaq = (books: (Book | NewItem)[]): SalesFaq => ({
  question: "Para que idade é cada livro?",
  answer: agesAnswer(books),
});

const FAQ = {
  digital: {
    question: "Os livros são físicos ou digitais?",
    answer:
      "São 100% digitais: você recebe os livros em PDF A4 e imprime em casa ou na escola, quantas vezes quiser. Não tem frete.",
  },
  receive: {
    question: "Como recebo depois de pagar?",
    answer:
      "Logo após a confirmação do pagamento, o acesso aos PDFs é liberado na área de membros e enviado para o seu e-mail. Com Pix, a liberação é praticamente imediata. Com boleto, é preciso esperar a compensação.",
  },
  reprint: {
    question: "Posso imprimir mais de uma vez?",
    answer:
      "Pode. O arquivo é seu: imprima para irmãos, para a turma inteira ou de novo quando a criança quiser refazer o desenho favorito.",
  },
  printer: {
    question: "Preciso de impressora colorida?",
    answer:
      "Não. Os desenhos são em preto e branco, feitos para imprimir em qualquer impressora doméstica ou da escola, em folha A4 comum.",
  },
  outline: {
    question: "Meu filho ainda sai do contorno. Serve para ele?",
    answer:
      "Serve justamente por isso: os desenhos são grandes e o traço é bem grosso, o que ajuda a mãozinha a ficar dentro das formas e terminar a página sem frustração.",
  },
  sample: {
    question: "Posso testar antes de comprar?",
    answer:
      `Pode: peça a amostra grátis com 10 desenhos ${sampleFrom}. O PDF chega por e-mail, depois que você confirma o endereço. Imprima e veja se combina com seu pequeno antes de decidir.`,
  },
  refund: {
    question: "E se eu não gostar?",
    answer:
      "Você tem 7 dias de garantia. Se não for o que esperava, é só pedir o reembolso dentro do prazo.",
  },
} satisfies Record<string, SalesFaq>;

/** Presente do 8º dia. `ready`: o que foi comprado e sai na hora, sem esperar por ele. */
const bonusFaq = (offer: { checkoutUrl: string; bonus8dia?: boolean }, ready: string): SalesFaq[] =>
  hasBonus(offer)
    ? [
        {
          question: "O que é o presente do 8º dia?",
          answer: `É a Caixinha de brincadeiras, um PDF com 11 páginas para brincar: jogo da memória, dominó, jogo da velha, etiquetas, marca-páginas e mais. Ela aparece sozinha na sua área de compras 8 dias depois da compra, sem custo. ${ready} na hora, assim que o pagamento é confirmado.`,
        },
      ]
    : [];

/** Na home são muitos títulos: a idade vai por grupo, não um a um. */
const collectionAgesFaq: SalesFaq = {
  question: "Para que idade são os livros?",
  answer: `${[
    ...LINES.map((line) => ({ name: line.title, items: booksOfLine(line) })),
    ...GROUP_PAGES.map((page) => ({ name: page.name, items: itemsOfGroup(page.slug) })),
  ]
    .filter(({ items }) => items.length > 0)
    .map(({ name, items }) => `${name}: ${ageRange(items)}.`)
    .concat(ACTIVITY_KITS.map((kit) => `${kit.title}: ${kit.age}.`))
    .join(" ")} A idade de cada título está na página dele.`,
};

const librariesFaq: SalesFaq[] = EXPANDIDA
  ? [
      {
        question: "Qual a diferença entre as duas bibliotecas?",
        answer: `A ${BIBLIOTECA.name} tem ${BIBLIOTECA.bookSlugs.length} livros e custa ${brl(BIBLIOTECA.priceCents)}. A ${EXPANDIDA.title} tem ${EXPANDIDA.itemSlugs.length} PDFs e custa ${brl(EXPANDIDA.priceCents)}: são os mesmos ${EXPANDIDA.current.length} livros, mais ${EXPANDIDA.books.length} livros novos e ${EXPANDIDA.stories.length} historinhas.`,
      },
    ]
  : [];

export const HOME_FAQS: SalesFaq[] = [
  FAQ.digital,
  FAQ.receive,
  FAQ.reprint,
  FAQ.printer,
  collectionAgesFaq,
  ...librariesFaq,
  FAQ.outline,
  FAQ.sample,
  FAQ.refund,
];

export function offerFaqs(offer: Offer): SalesFaq[] {
  const age: SalesFaq =
    offer.kind === "kit"
      ? agesFaq(booksOf(offer))
      : {
          question: "Para que idade é este livro?",
          answer: `${offer.title} é para crianças de ${offer.age}. São ${drawingsOf(offer)} desenhos, com traço grosso.`,
        };
  const bonus = offer.kind === "kit" ? bonusFaq(offer, "Os livros são liberados") : [];
  return [FAQ.digital, FAQ.receive, ...bonus, FAQ.reprint, FAQ.printer, age, FAQ.sample, FAQ.refund];
}

const WHEN_FAQ: SalesFaq = {
  question: "Já posso comprar?",
  answer:
    "Ainda não. Quando a venda abrir, o botão desta página leva à compra pela Kiwify. Por enquanto, você pode pedir a amostra grátis ou escolher um dos livros que já estão à venda.",
};

/** Kit de atividades: um PDF só, com detalhes coloridos. Sem promessa de alfabetizar. */
function activityFaqs(kit: ActivityKit): SalesFaq[] {
  const onSale = isOnSale(kit);
  const parts = kit.content.map((part) => `${part.title.toLowerCase()} (${part.from} a ${part.to})`);
  return [
    ...(onSale ? [] : [WHEN_FAQ]),
    {
      question: "O kit é físico ou digital?",
      answer: `É 100% digital: você recebe um PDF A4 com ${kit.pdfPages} páginas e imprime em casa ou na escola, quantas vezes quiser. Não tem frete.`,
    },
    {
      question: "O que vem no PDF?",
      answer: `São ${unitsText(kit)}: ${listOf(parts)}, mais capa, guia de uso e respostas. A letra é de forma, maiúscula. ${kit.leftOut}`,
    },
    {
      question: "Para que idade é este kit?",
      answer: `É para crianças de ${kit.age}, que estão conhecendo as letras e as sílabas. É um apoio para praticar, com um adulto por perto, e não substitui a escola.`,
    },
    ...(onSale ? [FAQ.receive] : []),
    ...bonusFaq(kit, "O PDF do kit é liberado"),
    {
      question: "Posso imprimir mais de uma vez?",
      answer: "Pode. O arquivo é seu: imprima para irmãos, para a turma inteira ou de novo quando a criança quiser refazer uma atividade.",
    },
    {
      question: "Preciso de impressora colorida?",
      answer:
        "Não. Os desenhos são em preto e branco, para a criança pintar. Só os títulos, os números e alguns detalhes têm cor, e saem em cinza na impressora comum.",
    },
    {
      question: "Posso testar antes?",
      answer: `A amostra grátis tem 10 desenhos ${sampleFrom}. Ela não traz páginas deste kit, mas mostra como um PDF nosso sai na sua impressora.`,
    },
    ...(onSale ? [FAQ.refund] : []),
  ];
}

/** Versão curta, para a /ler: o que vem e a amostra já estão na própria página. */
export const lerFaqs = (kit: ActivityKit): SalesFaq[] =>
  activityFaqs(kit).filter(({ question }) => !/^(O que vem|Posso imprimir|Posso testar)/.test(question));

/** Dúvidas dos livros novos. Em breve, a compra não é explicada como se já existisse. */
export function newOfferFaqs(offer: NewOffer): SalesFaq[] {
  if (offer.kind === "activities") return activityFaqs(offer);
  const age: SalesFaq =
    offer.kind === "new-kit"
      ? agesFaq(itemsOfKit(offer))
      : {
          question: `Para que idade é ${offer.group === "livros" ? "este livro" : "esta historinha"}?`,
          answer: `${offer.title} é para crianças de ${offer.age}. São ${unitsText(offer)}, com traço grosso.`,
        };
  const sample: SalesFaq = {
    question: "Posso testar os desenhos antes?",
    answer: `Pode: a amostra grátis tem 10 desenhos ${sampleFrom}, que já estão à venda. Ela não traz páginas dos lançamentos, mas mostra como um PDF nosso sai na sua impressora.`,
  };
  const extra = offer.kind === "new-kit" ? notSoldAlone(offer) : [];
  const sum: SalesFaq[] = extra.length
    ? [
        {
          question: "Todos os títulos entram na soma dos avulsos?",
          answer: `Não. A soma conta só os títulos vendidos avulsos. ${listOf(extra)} ${extra.length > 1 ? "vêm" : "vem"} junto, mas ainda não ${extra.length > 1 ? "são vendidos avulsos" : "é vendido avulso"}.`,
        },
      ]
    : [];
  const ready =
    offer.kind !== "new-kit" || !offer.stories.length
      ? "Os livros são liberados"
      : offer.books.length + offer.current.length
        ? "Os livros e as historinhas são liberados"
        : "As historinhas são liberadas";
  const bonus = offer.kind === "new-kit" ? bonusFaq(offer, ready) : [];
  if (isOnSale(offer)) return [...sum, FAQ.digital, FAQ.receive, ...bonus, FAQ.reprint, FAQ.printer, age, sample, FAQ.refund];
  const home = onlyInKit(offer);
  const where: SalesFaq = home
    ? {
        question: "Onde encontro este título?",
        answer: `${offer.title} já está disponível dentro do ${home.title}, com ${unitsText(home)}, por ${brl(home.priceCents)}. Ainda não é vendido avulso.`,
      }
    : WHEN_FAQ;
  return [where, FAQ.digital, FAQ.reprint, FAQ.printer, age, sample];
}
