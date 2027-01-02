/**
 * Catálogo: a única fonte de linhas, livros, kits, preços e links da Kiwify.
 *
 * Contagens, somas, economia, preço por livro, faixas de idade, menu, rodapé,
 * grades, sitemap, JSON-LD e relacionados saem daqui. O build confere tudo em
 * validate.ts e para se algo não bater.
 *
 * Para pôr um livro novo: README, "Como adicionar um livro novo".
 * Os preços ficam em centavos. Nos textos, {desenhos}, {livros}, {preco} e
 * {idade} viram o valor real; {Livros} vira o número por extenso.
 */

import { NEW_ITEMS_DATA } from "./novos";

export const NBSP = "\u00a0";

export interface Page {
  src: string;
  alt: string;
}

/** De tal a tal idade, em anos. */
export type Ages = [min: number, max: number];

export interface Line {
  slug: string;
  /** Nome no menu e nas migalhas. */
  name: string;
  /** Título do grupo no catálogo: "Livros pedagógicos". */
  title: string;
  /** Completa "1 livro ..." e "3 livros ...". */
  one: string;
  many: string;
  /** Kit que representa a linha. Sem kit, o menu leva ao grupo no catálogo da home. */
  kitSlug?: string;
}

interface BookBase {
  slug: string;
  line: string;
  /** Nome completo: página do livro, Google e eventos. */
  title: string;
  /** Nome curto dos cartões. */
  name: string;
  ages: Ages;
  cover: string;
  coverHeight: number;
  alt: string;
}

interface BookInput extends BookBase {
  /** Assunto em uma palavra, para o texto de abertura da home. */
  theme: string;
  /** Explicação da idade, só nas dúvidas. */
  ageNote?: string;
  body: string;
  priceCents: number;
  drawings: number;
  checkoutUrl: string;
  /** Páginas reais de dentro do livro. A primeira representa o livro nos kits e na home. */
  pages: Page[];
  /** As páginas mostradas fazem parte da amostra grátis. */
  inSample?: boolean;
  metaDescription: string;
}

/** Livro anunciado e ainda sem venda: só o cartão "Em breve", sem página nem botão. */
interface SoonInput extends BookBase {
  soon: true;
}

export interface Book extends BookInput {
  kind: "book";
  age: string;
}

export interface SoonBook extends SoonInput {
  kind: "soon";
  age: string;
}

interface KitInput {
  slug: string;
  title: string;
  name: string;
  /** Completa "Um ..." na abertura dos kits da home. */
  pitch?: string;
  /** Para quem é, em uma linha, no cartão da home. */
  paraQuem?: string;
  body: string;
  priceCents: number;
  checkoutUrl: string;
  image: string;
  /** Descrição da arte, sem os números: "150 desenhos, 3 livros em PDF A4" entra sozinho. */
  imageAlt: string;
  /** Exatamente o que o cliente recebe na Kiwify. Livro novo não entra sozinho. */
  bookSlugs: string[];
  /** Frase acima dos livros do kit. */
  booksLead?: string;
  /** Foto "Por dentro" própria. Sem ela, o kit mostra uma página de cada livro. */
  inside?: { image: string; alt: string };
  /** Ganha o presente do 8º dia (BONUS, em catalog.ts). Ligar só depois de ligar na Kiwify. */
  bonus8dia?: boolean;
  metaDescription: string;
}

export interface Kit extends KitInput {
  kind: "kit";
  age: string;
}

export type Offer = Book | Kit;

/**
 * Presente do 8º dia: aparece sozinho na área de compras, sem custo. Liga e desliga por
 * produto com `bonus8dia`. Só kit e biblioteca; livro e historinha avulsos não têm.
 * O PDF nunca entra no repositório: aqui só as duas miniaturas, que não servem para imprimir.
 */
export const BONUS = {
  /** Cada parte desce inteira no celular. */
  title: ["Presente no 8º\u00a0dia:", "Caixinha de\u00a0brincadeiras"],
  body: "11\u00a0páginas com jogo da memória, dominó e\u00a0mais. Aparece na sua área de compras 8\u00a0dias depois da\u00a0compra.",
  images: ["/images/paginas/caixinha-1.webp", "/images/paginas/caixinha-2.webp"],
};

/** Em breve não anuncia presente. */
export const hasBonus = (offer: { checkoutUrl: string; bonus8dia?: boolean }): boolean =>
  offer.bonus8dia === true && offer.checkoutUrl !== "";

/** As 10 páginas da amostra grátis (páginas 2 a 11 do PDF dela). */
export const SAMPLE_PAGES: Page[] = [
  "Letra C com uma capivara sentada",
  "Letra L com um leão",
  "Letra O com uma onça",
  "Letra Z com uma zebra",
  "Sol sorrindo com raios em forma de triângulo",
  "Estrela sorrindo",
  "Coração sorrindo, com corações pequenos em volta",
  "Leão para colorir por números de 1 a 5",
  "Borboleta para colorir por números de 1 a 5",
  "Capivara para colorir por números de 1 a 5",
].map((alt, i) => ({ src: `/images/paginas/pagina-${String(i + 1).padStart(2, "0")}.webp`, alt }));

/** Páginas geradas por scripts/gerar-paginas.py, na mesma ordem. */
const bookPages = (slug: string, alts: string[]): Page[] =>
  alts.map((alt, i) => ({ src: `/images/paginas/${slug}-${i + 1}.webp`, alt }));

/** Linhas, na ordem do menu e do catálogo. */
export const LINES: Line[] = [
  {
    slug: "pedagogicos",
    name: "Pedagógicos",
    title: "Livros pedagógicos",
    one: "pedagógico",
    many: "pedagógicos",
    kitSlug: "kit-pedagogico",
  },
  {
    slug: "personagens",
    name: "Personagens",
    title: "Livros de personagens",
    one: "de personagens",
    many: "de personagens",
    kitSlug: "kit-personagens",
  },
];

const BOOK_PRICE = 1290;
const BOOK_DRAWINGS = 50;

/** Todos os livros. Dentro de cada linha, aparecem nesta ordem. */
const CATALOG: (BookInput | SoonInput)[] = [
  {
    slug: "abc",
    title: "ABC Animais e Coisas",
    name: "ABC Animais e\u00a0Coisas",
    line: "pedagogicos",
    theme: "alfabeto",
    ages: [3, 5],
    body: "O alfabeto em letras bem grandes, cada uma com um desenho que começa com ela. A de abelha, C de capivara, O de\u00a0onça.",
    priceCents: BOOK_PRICE,
    drawings: BOOK_DRAWINGS,
    checkoutUrl: "https://pay.kiwify.com.br/Klv55cT",
    cover: "/images/vendas/capa-abc",
    coverHeight: 932,
    alt: "Capa do livro ABC Animais e Coisas, com abelha, baleia e capivara",
    pages: SAMPLE_PAGES.slice(0, 4),
    inSample: true,
    metaDescription:
      "Alfabeto para colorir: {desenhos} desenhos com letras bem grandes, animais e coisas. PDF A4 para imprimir em casa, de {idade}, por {preco}.",
  },
  {
    slug: "formas-letras-numeros",
    title: "Meu Primeiro Livro: Formas, Letras e Números",
    name: "Formas, Letras e\u00a0Números",
    line: "pedagogicos",
    theme: "números",
    ages: [3, 5],
    body: "Formas que viram desenho, números de 1 a 10 com a quantidade certinha, vogais, grande e pequeno, dentro e\u00a0fora.",
    priceCents: BOOK_PRICE,
    drawings: BOOK_DRAWINGS,
    checkoutUrl: "https://pay.kiwify.com.br/Ihul0im",
    cover: "/images/vendas/capa-formas",
    coverHeight: 932,
    alt: "Capa do livro Meu Primeiro Livro: Formas, Letras e Números, com sol, triângulo, quadrado, coração e estrela sorrindo",
    pages: SAMPLE_PAGES.slice(4, 7),
    inSample: true,
    metaDescription:
      "Formas, vogais e números de 1 a 10 para colorir em {desenhos} desenhos grandes. PDF A4 para imprimir em casa, de {idade}, por {preco}.",
  },
  {
    slug: "colorir-por-numeros",
    title: "Colorir por Números: Animais e Veículos",
    name: "Colorir por\u00a0Números",
    line: "pedagogicos",
    theme: "números",
    ages: [4, 7],
    ageNote: "quando a criança já reconhece os números e segue a legenda de cores sozinha",
    body: "Páginas numeradas de 1 a 5 com guia de cores. A criança segue a legenda sozinha e treina número, cor e\u00a0atenção.",
    priceCents: BOOK_PRICE,
    drawings: BOOK_DRAWINGS,
    checkoutUrl: "https://pay.kiwify.com.br/l2Ky5YC",
    cover: "/images/vendas/capa-numeros",
    coverHeight: 932,
    alt: "Capa do livro Colorir por Números: Animais e Veículos, com leão, peixe e carrinho",
    pages: SAMPLE_PAGES.slice(7, 10),
    inSample: true,
    metaDescription:
      "{desenhos} desenhos de animais e veículos para colorir por números de 1 a 5, com guia de cores. PDF A4, de {idade}, por {preco}.",
  },
  {
    slug: "capivara",
    title: "Capivara e Amigos do Brasil",
    name: "Capivara e Amigos do\u00a0Brasil",
    line: "personagens",
    theme: "capivara",
    ages: [3, 6],
    body: "A Capi e a turma dela em {desenhos} desenhos grandes de traço grosso: tucano, preguiça, arara, oncinha e outros amigos do Brasil para colorir sem\u00a0frustração.",
    priceCents: BOOK_PRICE,
    drawings: BOOK_DRAWINGS,
    checkoutUrl: "https://pay.kiwify.com.br/BhxZ6bT",
    cover: "/images/vendas/capa-capivara",
    coverHeight: 1018,
    alt: "Capa do livro de colorir Capivara e Amigos do Brasil, com a capivara Capi e animais brasileiros sorrindo",
    pages: bookPages("capivara", [
      "Capivara andando de bicicleta com flores na cesta, ao lado de um tucano",
      "Capivara boiando no mar em uma boia de melancia, com um passarinho na cabeça",
      "Capivara se protegendo da chuva com uma folha grande, ao lado de um passarinho",
      "Capivara empinando pipa, com uma arara voando ao lado",
      "Capivara, oncinha e tucano debaixo de um arco-íris",
    ]),
    metaDescription:
      "{desenhos} desenhos grandes de capivara, tucano, preguiça, arara e oncinha para colorir. PDF A4 para imprimir em casa, de {idade}, por {preco}.",
  },
  {
    slug: "axolote",
    title: "Axolote Fofo com o Lote",
    name: "Axolote Fofo com o\u00a0Lote",
    line: "personagens",
    theme: "axolote",
    ages: [3, 6],
    body: "O Lote, um axolote rosa e redondinho, em {desenhos} desenhos grandes e fofos de traço bem grosso, feitos para mãozinhas que estão\u00a0começando.",
    priceCents: BOOK_PRICE,
    drawings: BOOK_DRAWINGS,
    checkoutUrl: "https://pay.kiwify.com.br/mhGEzvx",
    cover: "/images/vendas/capa-axolote",
    coverHeight: 1018,
    alt: "Capa do livro de colorir Axolote Fofo com o Lote, com um axolote rosa sorrindo",
    pages: bookPages("axolote", [
      "Axolote com chapéu de cozinheiro segurando um cupcake",
      "Axolote lendo um livro sentado em uma folha no lago",
      "Axolote de capacete andando de skate",
      "Axolote astronauta ao lado de um foguete, com planetas e estrelas",
      "Axolote fazendo um castelo de areia na praia",
    ]),
    metaDescription:
      "{desenhos} desenhos fofos de axolote para colorir, com traço bem grosso. PDF A4 para imprimir em casa, de {idade}, por {preco}.",
  },
  {
    slug: "squish",
    title: "Turma Squish BR",
    name: "Turma Squish\u00a0BR",
    line: "personagens",
    theme: "comidinhas",
    ages: [3, 6],
    body: "Pão de queijo, brigadeiro, coxinha, açaí, melancia e milho viram personagens squish em {desenhos} desenhos grandes para colorir e\u00a0colecionar.",
    priceCents: BOOK_PRICE,
    drawings: BOOK_DRAWINGS,
    checkoutUrl: "https://pay.kiwify.com.br/TV32bY6",
    cover: "/images/vendas/capa-squish",
    coverHeight: 1018,
    alt: "Capa do livro de colorir Turma Squish BR, com comidinhas brasileiras fofas e sorrindo",
    pages: bookPages("squish", [
      "Tigela de açaí sorrindo, com frutas e borboletas em volta",
      "Milho tocando violão entre flores",
      "Melancia sorrindo na frente de um arco-íris",
      "Pão de queijo e melancia passeando de balão",
      "Milho tocando sanfona em uma festa com bandeirinhas",
    ]),
    metaDescription:
      "{desenhos} desenhos de comidinhas brasileiras fofas para colorir: pão de queijo, brigadeiro, coxinha e açaí. PDF A4, de {idade}, por {preco}.",
  },
  {
    slug: "carrinhos",
    title: "Carrinhos Heróis da Cidade",
    name: "Carrinhos Heróis da\u00a0Cidade",
    line: "personagens",
    theme: "carrinhos",
    ages: [3, 5],
    body: "Carrinhos com carinha que ajudam a cidade em {desenhos} desenhos grandes de traço grosso, um veículo por página para colorir sem se\u00a0perder.",
    priceCents: BOOK_PRICE,
    drawings: BOOK_DRAWINGS,
    checkoutUrl: "https://pay.kiwify.com.br/VBPhNqp",
    cover: "/images/vendas/capa-carrinhos",
    coverHeight: 1018,
    alt: "Capa do livro de colorir Carrinhos Heróis da Cidade, com carrinhos sorrindo de bombeiro, polícia e ambulância",
    pages: bookPages("carrinhos", [
      "Caminhão de bombeiros com a escada erguida para salvar um gatinho na árvore",
      "Barquinho de resgate sorrindo nas ondas",
      "Caminhão betoneira sorrindo enquanto despeja concreto",
      "Ambulância de portas abertas com um ursinho na maca",
      "Carro de polícia sorrindo e acenando, ao lado de cones",
    ]),
    metaDescription:
      "{desenhos} desenhos de carrinhos para colorir: bombeiro, polícia, ambulância e mais. Traço grosso, PDF A4, de {idade}, por {preco}.",
  },
];

const NUMBERS = ["Zero", "Um", "Dois", "Três", "Quatro", "Cinco", "Seis", "Sete", "Oito", "Nove", "Dez"];

export const ageText = ([min, max]: Ages) => `${min} a ${max} anos`;

/** 1290 -> "R$ 12,90", com espaço que não quebra. */
export function brl(cents: number): string {
  return `R$${NBSP}${Math.floor(cents / 100)},${String(cents % 100).padStart(2, "0")}`;
}

/** Sem espaço fixo, para o Google e os metadados. */
export const plain = (value: string) => value.replace(/\u00a0/g, " ");

/** "a, b e c" */
export function listOf(items: string[]): string {
  return items.length < 2 ? items.join("") : `${items.slice(0, -1).join(", ")} e ${items[items.length - 1]}`;
}

function fill(text: string, values: Record<string, string | number>): string {
  return text.replace(/\{(\S+?)\}/g, (mark, key: string) => String(values[key] ?? mark));
}

const lineIndex = (book: { line: string }) => LINES.findIndex((line) => line.slug === book.line);
const byLine = <T extends { line: string }>(books: T[]) => books.sort((a, b) => lineIndex(a) - lineIndex(b));

/** Livros à venda. */
export const BOOKS: Book[] = byLine(
  CATALOG.filter((item): item is BookInput => !("soon" in item)).map((item) => {
    const values = { desenhos: item.drawings, preco: plain(brl(item.priceCents)), idade: ageText(item.ages) };
    return {
      ...item,
      kind: "book",
      age: ageText(item.ages),
      body: fill(item.body, values),
      metaDescription: fill(item.metaDescription, values),
    };
  }),
);

/** Livros anunciados, sem venda. */
export const SOON_BOOKS: SoonBook[] = byLine(
  CATALOG.filter((item): item is SoonInput => "soon" in item).map((item) => ({
    ...item,
    kind: "soon",
    age: ageText(item.ages),
  })),
);

const pick = (slugs: string[]) => BOOKS.filter((book) => slugs.includes(book.slug));
const drawingsIn = (books: Book[]) => books.reduce((sum, book) => sum + book.drawings, 0);

function defineKit(kit: KitInput): Kit {
  const books = pick(kit.bookSlugs);
  const age = ageText([Math.min(...books.map((b) => b.ages[0])), Math.max(...books.map((b) => b.ages[1]))]);
  const values = {
    livros: books.length,
    Livros: NUMBERS[books.length] ?? books.length,
    desenhos: drawingsIn(books),
    preco: plain(brl(kit.priceCents)),
    idade: age,
  };
  return {
    ...kit,
    kind: "kit",
    age,
    body: fill(kit.body, values),
    metaDescription: fill(kit.metaDescription, values),
    imageAlt: `${kit.imageAlt}. ${values.desenhos} desenhos, ${books.length} livros em PDF A4`,
  };
}

/** "3 livros pedagógicos e 4 de personagens", com `article` "os 3 pedagógicos e os 4 de personagens". */
export function countByLine(slugs: string[], article = false): string {
  const parts = LINES.map((line) => {
    const count = pick(slugs).filter((book) => book.line === line.slug).length;
    return { count, label: count === 1 ? line.one : line.many };
  }).filter((part) => part.count > 0);
  return listOf(
    parts.map(({ count, label }, i) => {
      if (article) return `${count === 1 ? "o" : "os"} ${count} ${label}`;
      return i ? `${count} ${label}` : `${count} ${count === 1 ? "livro" : "livros"} ${label}`;
    }),
  );
}

export const KIT_PEDAGOGICO = defineKit({
  slug: "kit-pedagogico",
  title: "Kit Pedagógico para Colorir",
  name: "Kit Pedagógico",
  pitch: "para aprender letras e números",
  paraQuem: "Para quem está aprendendo letras e números",
  body: "Alfabeto, formas, letras, números e colorir por números. {Livros} livros para quem está\u00a0aprendendo.",
  priceCents: 2490,
  checkoutUrl: "https://pay.kiwify.com.br/JDhKajU",
  bonus8dia: true,
  image: "/images/vendas/anuncio-kit",
  imageAlt: "Kit Pedagógico para Colorir: os livros em tablets e folhas com dinossauro, foguete e borboleta",
  bookSlugs: ["abc", "formas-letras-numeros", "colorir-por-numeros"],
  // Montagem do dono, com as páginas reais do sol e do leão nas telas.
  inside: {
    image: "/images/vendas/por-dentro-kit",
    alt: "Por dentro do Kit Pedagógico: três tablets com a letra C e uma capivara, um sol sorrindo e um leão para colorir por números. Na mesa, folhas com tartaruga, elefante e foguete",
  },
  metaDescription:
    "{livros} livros de colorir em PDF A4: alfabeto, formas e números, e colorir por números. {desenhos} desenhos para imprimir em casa, de {idade}, por {preco}.",
});

export const KIT_PERSONAGENS = defineKit({
  slug: "kit-personagens",
  title: "Kit Personagens para Colorir",
  name: "Kit Personagens",
  pitch: "para brincar com os\u00a0personagens",
  paraQuem: "Para quem já tem um personagem favorito",
  body: "Capivara, axolote, comidinhas squish e carrinhos heróis. {Livros} turmas para a criança escolher a\u00a0favorita.",
  priceCents: 2990,
  checkoutUrl: "https://pay.kiwify.com.br/yBVfRdl",
  bonus8dia: true,
  image: "/images/vendas/kit-personagens",
  imageAlt:
    "Kit Personagens para Colorir: capas dos livros Capivara, Axolote Fofo, Turma Squish e Carrinhos Heróis",
  bookSlugs: ["capivara", "axolote", "squish", "carrinhos"],
  booksLead: "Cada personagem tem o seu livro. Se preferir, leve só\u00a0um.",
  metaDescription:
    "{livros} livros de colorir em PDF A4: capivara, axolote, comidinhas squish e carrinhos heróis. {desenhos} desenhos para imprimir em casa por {preco}.",
});

const LIBRARY_BOOKS = ["abc", "formas-letras-numeros", "colorir-por-numeros", "capivara", "axolote", "squish", "carrinhos"];

/**
 * A biblioteca tem mesmo todos os livros à venda? Só então o site diz "todos".
 * Livro novo entra em LIBRARY_BOOKS depois de entrar no produto da Kiwify.
 * Os de novos.ts contam a partir do dia em que tiverem link de compra.
 */
export const LIBRARY_HAS_ALL =
  BOOKS.every((book) => LIBRARY_BOOKS.includes(book.slug)) && !NEW_ITEMS_DATA.some((item) => item.publicado && item.checkoutUrl);

export const BIBLIOTECA = defineKit({
  slug: "biblioteca-completa",
  title: "Biblioteca Completa para Colorir",
  name: "Biblioteca Completa",
  body: LIBRARY_HAS_ALL
    ? `Todos os livros da Colorful Little Hands de uma vez: ${countByLine(LIBRARY_BOOKS, true).replace(/ (\S+)$/, `${NBSP}$1`)}.`
    : `{livros} livros da Colorful Little Hands de uma vez: ${countByLine(LIBRARY_BOOKS)}.`,
  priceCents: 4490,
  checkoutUrl: "https://pay.kiwify.com.br/PvDxxPm",
  bonus8dia: true,
  image: "/images/vendas/biblioteca-completa",
  imageAlt: "Biblioteca Completa: as capas dos livros de colorir",
  bookSlugs: LIBRARY_BOOKS,
  metaDescription: `${LIBRARY_HAS_ALL ? "Os " : ""}{livros} livros de colorir da Colorful Little Hands em PDF A4: {desenhos} desenhos grandes para imprimir em casa, de {idade}, por {preco}.`,
});

/** Kits, sem a biblioteca, na ordem do menu e da home. */
export const LINE_KITS: Kit[] = [KIT_PEDAGOGICO, KIT_PERSONAGENS];
export const KITS: Kit[] = [BIBLIOTECA, ...LINE_KITS];
/** Os pacotes dos primeiros livros, em /livros e /historinhas: a biblioteca fecha a lista, em destaque. */
export const PACKS: Kit[] = [...LINE_KITS, BIBLIOTECA];
export const OFFERS: Offer[] = [...KITS, ...BOOKS];

export const booksOf = (kit: Kit): Book[] => pick(kit.bookSlugs);

export const booksOfLine = (line: Line): Book[] => BOOKS.filter((book) => book.line === line.slug);

export const lineOf = (book: Book): Line => LINES.find((line) => line.slug === book.line)!;

export const kitOfLine = (line: Line): Kit | undefined => LINE_KITS.find((kit) => kit.slug === line.kitSlug);

export const lineOfKit = (kit: Kit): Line | undefined => LINES.find((line) => line.kitSlug === kit.slug);

/** Endereço da linha: a página do kit dela ou, sem kit, o grupo no catálogo da home. */
export const lineHref = (line: Line): string => `/${kitOfLine(line)?.slug ?? `#${line.slug}`}`;

/** `kit` traz tudo de `offer`? Só então vale dizer "são mais 2 livros por tanto". */
export function includesOffer(kit: Kit, offer: Offer): boolean {
  return (offer.kind === "kit" ? offer.bookSlugs : [offer.slug]).every((slug) => kit.bookSlugs.includes(slug));
}

export function drawingsOf(offer: Offer): number {
  return offer.kind === "book" ? offer.drawings : drawingsIn(booksOf(offer));
}

/** Soma real dos avulsos do kit, em centavos. */
export function singlesCents(kit: Kit): number {
  return booksOf(kit).reduce((sum, book) => sum + book.priceCents, 0);
}

export const perBookCents = (kit: Kit) => Math.round(kit.priceCents / kit.bookSlugs.length);

/** Etiqueta do pacote. Só aparece enquanto for verdade. */
export function packTag(kit: Kit): string | null {
  const sample = BOOKS.filter((book) => book.inSample);
  if (kit === BIBLIOTECA) return null;
  return sample.length > 0 && sample.every((book) => kit.bookSlugs.includes(book.slug)) ? "Para quem gostou da amostra" : null;
}

/** "R$ 12,90" quando todos os avulsos custam o mesmo, senão "a partir de R$ 9,90". */
export function singlesPriceText(): string {
  const prices = BOOKS.map((book) => book.priceCents);
  const lowest = Math.min(...prices);
  return `${prices.some((price) => price !== lowest) ? "a partir de " : ""}${brl(lowest)}`;
}

/** Desenhos por livro, ou null se os livros tiverem quantidades diferentes. */
export function sameDrawings(books: Book[]): number | null {
  return books.every((book) => book.drawings === books[0].drawings) ? books[0].drawings : null;
}

/**
 * Link do botão de comprar. Sem `split=1` a Kiwify abre o cartão na parcela
 * maior (10x de R$ 5,40), e o preço não bate com o anunciado. O cliente ainda
 * pode parcelar no checkout.
 */
export function checkoutHref(offer: { checkoutUrl: string }): string {
  return `${offer.checkoutUrl}?split=1`;
}

/** Código da Kiwify, usado como content_id nos eventos. */
export function checkoutIdFromUrl(url: string | null | undefined): string | null {
  return url?.match(/pay\.kiwify\.com\.br\/([A-Za-z0-9]+)/)?.[1] ?? null;
}
