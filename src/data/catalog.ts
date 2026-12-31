/**
 * Catálogo: a única fonte de livros, kits, preços e links da Kiwify.
 *
 * Os preços ficam em centavos. Soma dos avulsos, economia, preço por livro e
 * total de desenhos são calculados daqui: o valor riscado é sempre a soma real.
 */

export const NBSP = "\u00a0";

export interface Page {
  src: string;
  alt: string;
}

export interface Book {
  kind: "book";
  slug: string;
  /** Nome completo: página do livro, Google e eventos. */
  title: string;
  /** Nome curto dos cartões. */
  name: string;
  age: string;
  body: string;
  priceCents: number;
  drawings: number;
  checkoutUrl: string;
  cover: string;
  coverHeight: number;
  alt: string;
  kitSlug: string;
  /** Páginas reais de dentro do livro. A primeira representa o livro nos kits e na home. */
  pages: Page[];
  /** As páginas mostradas fazem parte da amostra grátis. */
  inSample?: boolean;
  metaDescription: string;
}

export interface Kit {
  kind: "kit";
  slug: string;
  title: string;
  name: string;
  age: string;
  body: string;
  priceCents: number;
  checkoutUrl: string;
  image: string;
  imageAlt: string;
  bookSlugs: string[];
  metaDescription: string;
}

export type Offer = Book | Kit;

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

const BOOK_PRICE = 1290;
const BOOK_DRAWINGS = 50;

export const BOOKS: Book[] = [
  {
    kind: "book",
    slug: "capivara",
    title: "Capivara e Amigos do Brasil",
    name: "Capivara e Amigos do\u00a0Brasil",
    age: "3 a 6 anos",
    body: "A Capi e a turma dela em 50 desenhos grandes de traço grosso: tucano, preguiça, arara, oncinha e outros amigos do Brasil para colorir sem\u00a0frustração.",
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
    kitSlug: "kit-personagens",
    metaDescription:
      "50 desenhos grandes de capivara, tucano, preguiça, arara e oncinha para colorir. PDF A4 para imprimir em casa, de 3 a 6 anos, por R$ 12,90.",
  },
  {
    kind: "book",
    slug: "axolote",
    title: "Axolote Fofo com o Lote",
    name: "Axolote Fofo com o\u00a0Lote",
    age: "3 a 6 anos",
    body: "O Lote, um axolote rosa e redondinho, em 50 desenhos grandes e fofos de traço bem grosso, feitos para mãozinhas que estão\u00a0começando.",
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
    kitSlug: "kit-personagens",
    metaDescription:
      "50 desenhos fofos de axolote para colorir, com traço bem grosso. PDF A4 para imprimir em casa, de 3 a 6 anos, por R$ 12,90.",
  },
  {
    kind: "book",
    slug: "squish",
    title: "Turma Squish BR",
    name: "Turma Squish\u00a0BR",
    age: "3 a 6 anos",
    body: "Pão de queijo, brigadeiro, coxinha, açaí, melancia e milho viram personagens squish em 50 desenhos grandes para colorir e\u00a0colecionar.",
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
    kitSlug: "kit-personagens",
    metaDescription:
      "50 desenhos de comidinhas brasileiras fofas para colorir: pão de queijo, brigadeiro, coxinha e açaí. PDF A4, de 3 a 6 anos, por R$ 12,90.",
  },
  {
    kind: "book",
    slug: "carrinhos",
    title: "Carrinhos Heróis da Cidade",
    name: "Carrinhos Heróis da\u00a0Cidade",
    age: "3 a 5 anos",
    body: "Carrinhos com carinha que ajudam a cidade em 50 desenhos grandes de traço grosso, um veículo por página para colorir sem se\u00a0perder.",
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
    kitSlug: "kit-personagens",
    metaDescription:
      "50 desenhos de carrinhos para colorir: bombeiro, polícia, ambulância e mais. Traço grosso, PDF A4, de 3 a 5 anos, por R$ 12,90.",
  },
  {
    kind: "book",
    slug: "abc",
    title: "ABC Animais e Coisas",
    name: "ABC Animais e\u00a0Coisas",
    age: "3 a 5 anos",
    body: "O alfabeto em letras bem grandes, cada uma com um desenho que começa com ela. A de abelha, C de capivara, O de\u00a0onça.",
    priceCents: BOOK_PRICE,
    drawings: BOOK_DRAWINGS,
    checkoutUrl: "https://pay.kiwify.com.br/Klv55cT",
    cover: "/images/vendas/capa-abc",
    coverHeight: 932,
    alt: "Capa do livro ABC Animais e Coisas, com abelha, baleia e capivara",
    kitSlug: "kit-pedagogico",
    pages: SAMPLE_PAGES.slice(0, 4),
    inSample: true,
    metaDescription:
      "Alfabeto para colorir: 50 desenhos com letras bem grandes, animais e coisas. PDF A4 para imprimir em casa, de 3 a 5 anos, por R$ 12,90.",
  },
  {
    kind: "book",
    slug: "formas-letras-numeros",
    title: "Meu Primeiro Livro: Formas, Letras e Números",
    name: "Formas, Letras e\u00a0Números",
    age: "3 a 5 anos",
    body: "Formas que viram desenho, números de 1 a 10 com a quantidade certinha, vogais, grande e pequeno, dentro e\u00a0fora.",
    priceCents: BOOK_PRICE,
    drawings: BOOK_DRAWINGS,
    checkoutUrl: "https://pay.kiwify.com.br/Ihul0im",
    cover: "/images/vendas/capa-formas",
    coverHeight: 932,
    alt: "Capa do livro Meu Primeiro Livro: Formas, Letras e Números, com sol, triângulo, quadrado, coração e estrela sorrindo",
    kitSlug: "kit-pedagogico",
    pages: SAMPLE_PAGES.slice(4, 7),
    inSample: true,
    metaDescription:
      "Formas, vogais e números de 1 a 10 para colorir em 50 desenhos grandes. PDF A4 para imprimir em casa, de 3 a 5 anos, por R$ 12,90.",
  },
  {
    kind: "book",
    slug: "colorir-por-numeros",
    title: "Colorir por Números: Animais e Veículos",
    name: "Colorir por\u00a0Números",
    age: "4 a 7 anos",
    body: "Páginas numeradas de 1 a 5 com guia de cores. A criança segue a legenda sozinha e treina número, cor e\u00a0atenção.",
    priceCents: BOOK_PRICE,
    drawings: BOOK_DRAWINGS,
    checkoutUrl: "https://pay.kiwify.com.br/l2Ky5YC",
    cover: "/images/vendas/capa-numeros",
    coverHeight: 932,
    alt: "Capa do livro Colorir por Números: Animais e Veículos, com leão, peixe e carrinho",
    kitSlug: "kit-pedagogico",
    pages: SAMPLE_PAGES.slice(7, 10),
    inSample: true,
    metaDescription:
      "50 desenhos de animais e veículos para colorir por números de 1 a 5, com guia de cores. PDF A4, de 4 a 7 anos, por R$ 12,90.",
  },
];

const slugsOf = (kitSlug: string) => BOOKS.filter((book) => book.kitSlug === kitSlug).map((book) => book.slug);

export const KIT_PEDAGOGICO: Kit = {
  kind: "kit",
  slug: "kit-pedagogico",
  title: "Kit Pedagógico para Colorir",
  name: "Kit Pedagógico",
  age: "3 a 7 anos",
  body: "Alfabeto, formas, letras, números e colorir por números. Três livros para quem está\u00a0aprendendo.",
  priceCents: 2490,
  checkoutUrl: "https://pay.kiwify.com.br/JDhKajU",
  image: "/images/vendas/anuncio-kit",
  imageAlt:
    "Kit Pedagógico para Colorir: os 3 livros em tablets e folhas com dinossauro, foguete e borboleta. 150 desenhos, 3 livros em PDF A4",
  bookSlugs: slugsOf("kit-pedagogico"),
  metaDescription:
    "3 livros de colorir em PDF A4: alfabeto, formas e números, e colorir por números. 150 desenhos para imprimir em casa, de 3 a 7 anos, por R$ 24,90.",
};

export const KIT_PERSONAGENS: Kit = {
  kind: "kit",
  slug: "kit-personagens",
  title: "Kit Personagens para Colorir",
  name: "Kit Personagens",
  age: "3 a 6 anos",
  body: "Capivara, axolote, comidinhas squish e carrinhos heróis. Quatro turmas para a criança escolher a\u00a0favorita.",
  priceCents: 2990,
  checkoutUrl: "https://pay.kiwify.com.br/yBVfRdl",
  image: "/images/vendas/kit-personagens",
  imageAlt:
    "Kit Personagens para Colorir: capas dos livros Capivara, Axolote Fofo, Turma Squish e Carrinhos Heróis. 200 desenhos, 4 livros em PDF A4",
  bookSlugs: slugsOf("kit-personagens"),
  metaDescription:
    "4 livros de colorir em PDF A4: capivara, axolote, comidinhas squish e carrinhos heróis. 200 desenhos para imprimir em casa por R$ 29,90.",
};

export const BIBLIOTECA: Kit = {
  kind: "kit",
  slug: "biblioteca-completa",
  title: "Biblioteca Completa para Colorir",
  name: "Biblioteca Completa",
  age: "3 a 7 anos",
  body: "Todos os livros da Colorful Little Hands de uma vez: os 3 pedagógicos e os 4 de\u00a0personagens.",
  priceCents: 4490,
  checkoutUrl: "https://pay.kiwify.com.br/PvDxxPm",
  image: "/images/vendas/biblioteca-completa",
  imageAlt: "Biblioteca Completa: as capas dos 7 livros de colorir. 350 desenhos, 7 livros em PDF A4",
  bookSlugs: BOOKS.map((book) => book.slug),
  metaDescription:
    "Os 7 livros de colorir da Colorful Little Hands em PDF A4: 350 desenhos grandes para imprimir em casa, de 3 a 7 anos, por R$ 44,90.",
};

export const KITS: Kit[] = [BIBLIOTECA, KIT_PEDAGOGICO, KIT_PERSONAGENS];
export const OFFERS: Offer[] = [...KITS, ...BOOKS];

export function booksOf(kit: Kit): Book[] {
  return BOOKS.filter((book) => kit.bookSlugs.includes(book.slug));
}

export function kitOf(book: Book): Kit {
  return KITS.find((kit) => kit.slug === book.kitSlug)!;
}

export function drawingsOf(offer: Offer): number {
  return offer.kind === "book" ? offer.drawings : booksOf(offer).reduce((sum, book) => sum + book.drawings, 0);
}

/** Soma real dos avulsos do kit, em centavos. */
export function singlesCents(kit: Kit): number {
  return booksOf(kit).reduce((sum, book) => sum + book.priceCents, 0);
}

/** 1290 -> "R$ 12,90", com espaço que não quebra. */
export function brl(cents: number): string {
  return `R$${NBSP}${Math.floor(cents / 100)},${String(cents % 100).padStart(2, "0")}`;
}

/** Código da Kiwify, usado como content_id nos eventos. */
export function checkoutIdFromUrl(url: string | null | undefined): string | null {
  return url?.match(/pay\.kiwify\.com\.br\/([A-Za-z0-9]+)/)?.[1] ?? null;
}
