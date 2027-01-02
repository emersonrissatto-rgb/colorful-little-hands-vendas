/**
 * Kits de atividades: um PDF só, com várias atividades. Não é soma de livros, então
 * não tem preço riscado nem economia. Como em novos.ts, `checkoutUrl` vazio é
 * "Em breve" e `publicado: false` tira do site. O PDF nunca entra no repositório.
 *
 * É apoio para praticar: não prometer alfabetização, método nem resultado.
 */
import type { Ages, Page } from "./catalog";

export interface ActivityKitInput {
  slug: string;
  title: string;
  priceCents: number;
  checkoutUrl: string;
  publicado: boolean;
  /** Ganha o presente do 8º dia (BONUS, em catalog.ts). Ligar só depois de ligar na Kiwify. */
  bonus8dia?: boolean;
  ages: Ages;
  /** Atividades e páginas do PDF, com capa, guia de uso e respostas. */
  units: number;
  pdfPages: number;
  /** Arte quadrada e imagem de compartilhamento: npm run artes. */
  image: string;
  cover: string;
  coverHeight: number;
  coverShows: string;
  /** Título em duas linhas na arte quadrada. */
  artTitle: [string, string];
  paraQuem: string;
  body: string;
  metaDescription: string;
  /** O que vem, na ordem do PDF. `from` e `to` são os números das atividades. */
  content: { title: string; from: number; to: number; detail: string }[];
  /** O que vem além das atividades. */
  extra: { title: string; detail: string };
  /** O que não entra. Vai para as dúvidas. */
  leftOut: string;
  pages: Page[];
}

export const ACTIVITY_KITS_DATA: ActivityKitInput[] = [
  {
    slug: "kit-primeiras-palavras",
    title: "Primeiras palavras com a Capi",
    priceCents: 2490,
    checkoutUrl: "https://pay.kiwify.com.br/6RabIR9",
    publicado: true,
    bonus8dia: true,
    ages: [5, 7],
    units: 100,
    pdfPages: 106,
    image: "/images/vendas/kit-primeiras-palavras",
    cover: "/images/vendas/capa-primeiras-palavras",
    coverHeight: 1018,
    coverShows: "a capivara Capi de lenço roxo, com um lápis grande na mão e um caderno aberto",
    artTitle: ["Primeiras palavras", "com a Capi"],
    paraQuem: "Para quem está começando a juntar as\u00a0sílabas",
    body: "100 atividades para praticar vogais, sílabas, palavras e leitura, em letra de forma maiúscula. A criança passa o lápis, circula, liga e pinta junto com a\u00a0Capi.",
    metaDescription:
      "100 atividades em PDF A4 para praticar vogais, sílabas, palavras e leitura com a Capi. Letra de forma maiúscula, de 5 a 7 anos, para imprimir em casa.",
    content: [
      { title: "Vogais", from: 1, to: 20, detail: "A, E, I, O e U, com traçado e palavras." },
      { title: "Famílias de sílabas", from: 21, to: 72, detail: "B, C, D, F, G, L, M, N, P, R, S, T e\u00a0V." },
      { title: "Palavras", from: 73, to: 90, detail: "Palavras inteiras, com desenhos e\u00a0rimas." },
      { title: "Frases e leitura", from: 91, to: 100, detail: "Frases curtas para ler e ligar ao\u00a0desenho." },
    ],
    extra: { title: "Guia de uso e respostas", detail: "Para o adulto acompanhar e\u00a0conferir." },
    leftOut: "As sílabas CE, CI, GE e GI não entram neste kit.",
    pages: [
      "Atividade 2, Letra E: estrela sorrindo, a letra E pontilhada com a ordem dos traços e palavras para circular, como MESA e VELA",
      "Atividade 22, Começa com B: bola, bota, bala e boné, cada um com três sílabas para circular a que começa a palavra",
      "Atividade 66, Começa com T: tomate, tapete, telefone e tijolo, cada um com três sílabas para circular a que começa a palavra",
      "Atividade 88, Palavras que rimam: desenhos para ligar, como gato e pato, uva e luva, limão e avião",
      "Atividade 93, Leia e ligue: frases como O MACACO COME BANANA para ligar ao macaco, ao tomate, à mala e ao robô",
    ].map((alt, i) => ({ src: `/images/paginas/kit-primeiras-palavras-${i + 1}.webp`, alt })),
  },
];
