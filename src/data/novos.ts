/**
 * Livros novos, historinhas e kits novos: só os dados. As regras (somas, quem
 * está em breve, quem aparece) ficam em lancamentos.ts.
 *
 * Cada produto tem dois campos de estado:
 *   checkoutUrl  Vazio = "Em breve": a página mostra o preço, sem compra, sem
 *                evento e sem oferta para o Google. Quando o produto existir na
 *                Kiwify, é só colar aqui o link dele ("https://pay.kiwify.com.br/CODIGO").
 *                Kit só fica à venda com o link do próprio kit.
 *   publicado    false = some do site inteiro (página, links, sitemap e Google),
 *                junto com os kits que trazem o produto.
 *
 * Preços em centavos. Nunca inventar link nem usar o checkout de outro produto.
 */
import type { Ages, Page } from "./catalog";

export type Group = "livros" | "historinhas";

export interface NewItemInput {
  slug: string;
  group: Group;
  title: string;
  ages: Ages;
  /** Desenhos do livro ou páginas da historinha. */
  units: number;
  priceCents: number;
  checkoutUrl: string;
  publicado: boolean;
  cover: string;
  coverHeight: number;
  /** O que a capa mostra. Título e idade entram sozinhos no texto da imagem. */
  coverShows: string;
  body: string;
  metaDescription: string;
  /** Páginas reais de dentro, geradas por scripts/gerar-paginas.py. Sem elas, a página não mostra "Por dentro". */
  pages?: Page[];
}

export interface NewKitInput {
  slug: string;
  title: string;
  priceCents: number;
  checkoutUrl: string;
  publicado: boolean;
  /** Ganha o presente do 8º dia (BONUS, em catalog.ts). Ligar só depois de ligar na Kiwify. */
  bonus8dia?: boolean;
  /** Endereços do que vem no kit, dos livros atuais e dos novos. */
  itemSlugs: string[];
  image: string;
  /** Para quem é, em uma linha, no cartão da home. A biblioteca não usa. */
  paraQuem?: string;
  body: string;
  metaDescription: string;
}

const LIVRO = { group: "livros", units: 50, priceCents: 1290, coverHeight: 1018 } as const;
const HISTORINHA = { group: "historinhas", units: 15, priceCents: 990, coverHeight: 1018 } as const;

/** Páginas geradas por scripts/gerar-paginas.py --prontas, na mesma ordem. Nas historinhas, com a frase impressa. */
const pagesOf = (slug: string, alts: string[]): Page[] =>
  alts.map((alt, i) => ({ src: `/images/paginas/${slug}-${i + 1}.webp`, alt }));

/** Na ordem em que aparecem em /livros e /historinhas. */
export const NEW_ITEMS_DATA: NewItemInput[] = [
  {
    ...LIVRO,
    slug: "volta-as-aulas-capi",
    title: "Volta às Aulas da Capi",
    ages: [4, 7],
    checkoutUrl: "https://pay.kiwify.com.br/8o7ZnR5",
    publicado: true,
    cover: "/images/vendas/capa-volta-as-aulas-capi",
    coverShows: "a capivara Capi de mochila na frente da escola",
    body: "A Capi voltou pra escola! 50 desenhos grandes e fáceis pra colorir: mochila, ônibus escolar, biblioteca, recreio, professora coruja e muito mais. Traços grossos, pra mãozinhas de 4 a 7 anos. PDF A4 pra imprimir em casa quantas vezes quiser, sem tela e sem espera de entrega.",
    metaDescription:
      "A Capi voltou para a escola: 50 desenhos para colorir de mochila, ônibus escolar, recreio e professora coruja. PDF A4 para imprimir, de 4 a 7 anos.",
    pages: pagesOf("volta-as-aulas-capi", [
      "Capivara Capi de mochila chegando à escola, recebida na porta pela professora coruja",
      "Capivara Capi descendo no escorregador, com o sol sorrindo",
      "Capivara Capi de capacete e mochila indo de bicicleta, com a escola ao fundo",
    ]),
  },
  {
    ...LIVRO,
    slug: "monstrinhos",
    title: "Monstrinhos Engraçados",
    ages: [5, 7],
    checkoutUrl: "https://pay.kiwify.com.br/yVtRuOa",
    publicado: true,
    cover: "/images/vendas/capa-monstrinhos-engracados",
    coverShows: "monstrinhos coloridos com balões e um arco-íris",
    body: "Monstrinhos fofos e engraçados, nada assustadores! 50 desenhos grandes de skate, banho de espuma, bolo de aniversário, bicicleta e outras trapalhadas. Traços grossos e simples pra crianças de 5 a 7 anos. PDF A4, imprima em casa.",
    metaDescription:
      "Monstrinhos fofos, nada assustadores: 50 desenhos para colorir de skate, banho de espuma, bolo e bicicleta. PDF A4 para imprimir, de 5 a 7 anos.",
    pages: pagesOf("monstrinhos", [
      "Monstrinho de chifres na banheira cheia de espuma, com um patinho de borracha",
      "Monstrinho peludo de capacete andando de skate",
      "Monstrinho de três olhos com chapéu de festa, ao lado de um bolo de aniversário e balões",
    ]),
  },
  {
    ...LIVRO,
    slug: "vaquinha-peluda",
    title: "Vaquinha Peluda e a Fazenda Mini",
    ages: [3, 6],
    checkoutUrl: "https://pay.kiwify.com.br/lgRsVZh",
    publicado: true,
    cover: "/images/vendas/capa-vaquinha-peluda",
    coverShows: "uma vaquinha peluda de laço com um girassol e um pintinho na fazenda",
    body: "A vaquinha mais fofa da fazenda! 50 desenhos grandes e fáceis com girassol, celeiro, pintinho, horta e passeio de patinete. Traços bem grossos pra crianças de 3 a 6 anos. PDF A4 pra imprimir em casa quantas vezes quiser.",
    metaDescription:
      "Vaquinha peluda na fazenda: 50 desenhos para colorir com girassol, celeiro, pintinho, horta e patinete. PDF A4 para imprimir, de 3 a 6 anos.",
    pages: pagesOf("vaquinha-peluda", [
      "Vaquinha peluda de laço regando girassóis na fazenda",
      "Vaquinha peluda andando de patinete, com o celeiro ao fundo",
      "Vaquinha peluda na beira da lagoa com três patinhos",
    ]),
  },
  {
    ...LIVRO,
    slug: "dino-bebe",
    title: "Dino Bebê no Dia a Dia",
    ages: [3, 6],
    checkoutUrl: "https://pay.kiwify.com.br/KTe0kfq",
    publicado: true,
    cover: "/images/vendas/capa-dino-bebe",
    coverShows: "um dinossauro bebê verde acenando na frente de casa",
    body: "Um dinossauro bebê vivendo o dia a dia como seu filho: acordar, café da manhã, brincar, tomar banho e dormir abraçado na pelúcia. 50 desenhos grandes, traços grossos, pra 3 a 6 anos. PDF A4, imprima em casa.",
    metaDescription:
      "Dinossauro bebê do café da manhã à hora de dormir: 50 desenhos grandes para colorir, de traço grosso. PDF A4 para imprimir em casa, de 3 a 6 anos.",
    pages: pagesOf("dino-bebe", [
      "Dino Bebê na banheira cheia de espuma, com um patinho de borracha",
      "Dino Bebê tomando café da manhã, com uma pilha de panquecas e um copo de suco",
      "Dino Bebê dormindo abraçado com um dinossauro de pelúcia, sob a lua e as estrelas",
    ]),
  },
  {
    ...LIVRO,
    slug: "mini-mundo-capi",
    title: "Mini Mundo da Capi",
    ages: [4, 7],
    checkoutUrl: "https://pay.kiwify.com.br/a23bdMD",
    publicado: true,
    cover: "/images/vendas/capa-mini-mundo-capi",
    coverShows: "a capivara Capi de mochila em uma vila com casinhas e trenzinho",
    body: "A Capi num mundinho miniatura cheio de casinhas, lojinhas, parque e trenzinho. 50 desenhos grandes e fáceis pra imaginar, colorir e inventar histórias, pra 4 a 7 anos. PDF A4 pra imprimir em casa.",
    metaDescription:
      "A capivara Capi num mundo em miniatura: 50 desenhos para colorir com casinhas, lojinhas, parque e trenzinho. PDF A4 para imprimir, de 4 a 7 anos.",
    pages: pagesOf("mini-mundo-capi", [
      "Capivara Capi acenando em cima de um trenzinho",
      "Capivara Capi na varanda de uma casinha com porta redonda, ao lado de uma xícara",
      "Capivara Capi escolhendo uma fruta em uma lojinha cheia de cestas",
    ]),
  },
  {
    ...LIVRO,
    slug: "gatinho-pao",
    title: "Gatinho Pão, Sapinho e Patinho",
    ages: [3, 6],
    checkoutUrl: "https://pay.kiwify.com.br/0L6iuiU",
    publicado: true,
    cover: "/images/vendas/capa-gatinho-pao",
    coverShows: "um gatinho, um sapinho e um patinho abraçados no jardim",
    body: "Três amiguinhos inseparáveis: um gatinho redondinho igual pão, um sapinho e um patinho. 50 desenhos grandes e fofos de jardim, lagoa, piquenique e brincadeiras, pra 3 a 6 anos. PDF A4, imprima em casa.",
    metaDescription:
      "Um gatinho redondinho, um sapinho e um patinho: 50 desenhos para colorir de jardim, lagoa e piquenique. PDF A4 para imprimir, de 3 a 6 anos.",
    pages: pagesOf("gatinho-pao", [
      "Gatinho, sapinho e patinho fazendo piquenique na grama, com sanduíches e frutas",
      "Gatinho, sapinho e patinho passeando de barco a remo na lagoa",
      "Gatinho, sapinho e patinho no jardim, entre flores grandes e borboletas",
    ]),
  },
  {
    ...LIVRO,
    slug: "oceano-lote",
    title: "Animais do Oceano com o Lote",
    ages: [3, 6],
    checkoutUrl: "https://pay.kiwify.com.br/lDxnQya",
    publicado: true,
    cover: "/images/vendas/capa-oceano-lote",
    coverShows: "o axolote Lote no fundo do mar com tartaruga, golfinho e polvo",
    body: "Mergulhe com o Lote, o axolote fofo, e conheça tartaruga, polvo, golfinho, baleia, cavalo-marinho e muitos amigos do oceano. 50 desenhos grandes, traços grossos, pra 3 a 6 anos. PDF A4 pra imprimir em casa.",
    metaDescription:
      "O axolote Lote no fundo do mar: 50 desenhos para colorir de tartaruga, polvo, golfinho, baleia e cavalo-marinho. PDF A4, de 3 a 6 anos.",
    pages: pagesOf("oceano-lote", [
      "Axolote Lote abraçado com tartaruga, polvo, golfinho, estrela-do-mar e outro amigo do mar, entre corações e bolhas",
      "Axolote Lote passeando em cima de um polvo",
      "Axolote Lote nadando ao lado de um cavalo-marinho, entre algas",
    ]),
  },
  {
    ...LIVRO,
    slug: "dragaozinho-gentil",
    title: "Dragãozinho Gentil",
    ages: [4, 7],
    checkoutUrl: "https://pay.kiwify.com.br/9hLeTsu",
    publicado: true,
    cover: "/images/vendas/capa-dragaozinho-gentil",
    coverShows: "um dragãozinho verde soltando bolhas perto de um castelo",
    body: "Um dragãozinho que não solta fogo: solta bolhas e flores! 50 desenhos grandes de castelo, jardim, biblioteca, trem, balão e amigos, pra 4 a 7 anos. Traços grossos e simples. PDF A4, imprima em casa.",
    metaDescription:
      "Um dragãozinho que solta bolhas e flores: 50 desenhos para colorir de castelo, jardim, trem e balão. PDF A4 para imprimir, de 4 a 7 anos.",
    pages: pagesOf("dragaozinho-gentil", [
      "Dragãozinho soltando bolhas sentado no jardim, com um regador e uma borboleta",
      "Dragãozinho acenando no caminho de um castelo com duas torres",
      "Dragãozinho acenando de um balão, por cima das casinhas",
    ]),
  },
  {
    ...LIVRO,
    slug: "aventura-no-espaco",
    title: "Aventura no Espaço",
    ages: [4, 7],
    checkoutUrl: "https://pay.kiwify.com.br/zbqT3zU",
    publicado: true,
    cover: "/images/vendas/capa-aventura-no-espaco",
    coverShows: "um robozinho acenando na Lua ao lado de um foguete, com planetas ao fundo",
    body: "Uma viagem divertida pelo espaço: nave espacial, Lua, planetas, estrelas, amigos alienígenas e até pizza na cozinha da nave! São 50 desenhos grandes, com traços grossos, para crianças de 4 a 7 anos. Arquivo digital em PDF A4, enviado por e-mail após a confirmação do pagamento. Imprima em casa quantas vezes quiser. Não é livro físico.",
    metaDescription:
      "Uma viagem divertida pelo espaço: 50 desenhos para colorir de nave espacial, Lua, planetas e amigos alienígenas. PDF A4 para imprimir, de 4 a 7 anos.",
    pages: pagesOf("aventura-no-espaco", [
      "Robozinho acenando montado em um foguete, entre planetas e estrelas",
      "Robozinho passeando no espaço em cima de uma baleia, com estrelas e planetas em volta",
      "Robozinho pousando na Lua de paraquedas, ao lado de um foguete",
    ]),
  },
  {
    ...HISTORINHA,
    slug: "historinha-bolo-cenoura",
    title: "Capi e o Bolo de Cenoura da Vovó",
    ages: [3, 6],
    checkoutUrl: "https://pay.kiwify.com.br/nlC57e5",
    publicado: true,
    cover: "/images/vendas/capa-bolo-cenoura",
    coverShows: "a capivara Capi e a vovó segurando um bolo de cenoura",
    body: "Uma historinha pra ler e colorir: a Capi ajuda a vovó a fazer bolo de cenoura, da horta até dividir com todo mundo. 15 páginas com frase curtinha em cada uma, desenhos grandes e traços grossos, pra 3 a 6 anos. PDF A4.",
    metaDescription:
      "Historinha para ler e colorir: a Capi ajuda a vovó a fazer bolo de cenoura, da horta à mesa. 15 páginas com frases curtas, PDF A4, de 3 a 6 anos.",
    pages: pagesOf("historinha-bolo-cenoura", [
      "Capi puxando uma cenoura enorme da horta, com a vovó comemorando. Frase: Puxa, Capi! Que cenoura grandona!",
      "Vovó ralando cenoura em uma tigela, com a ajuda da Capi. Frase: A vovó ralou a cenoura na tigela.",
      "Capi e a vovó abraçadas ao lado do bolo de cenoura, com a tartaruga e o passarinho comendo uma fatia. Frase: Dividir o bolo deixa tudo mais gostoso!",
    ]),
  },
  {
    ...HISTORINHA,
    slug: "historinha-lote-medo-agua",
    title: "Lote e o Medo da Água",
    ages: [3, 6],
    checkoutUrl: "https://pay.kiwify.com.br/TljqQ29",
    publicado: true,
    cover: "/images/vendas/capa-lote-medo-agua",
    coverShows: "o axolote Lote na lagoa com um peixinho e um sapinho",
    body: "O Lote tinha medo de entrar na água… até descobrir, com ajuda dos amigos, que nadar é uma delícia. Historinha de coragem pra ler e colorir, 15 páginas com frases curtas, pra 3 a 6 anos. PDF A4.",
    metaDescription:
      "Historinha de coragem para ler e colorir: o Lote tinha medo da água até os amigos ajudarem. 15 páginas com frases curtas, PDF A4, de 3 a 6 anos.",
    pages: pagesOf("historinha-lote-medo-agua", [
      "Lote atravessando a lagoa em cima do casco da tartaruga Tita. Frase: Segura em mim, disse a Tita.",
      "Lote nadando debaixo da água, com uma tartaruga e um peixinho. Frase: Ele estava nadando de verdade!",
      "Lote na lagoa abraçado com a tartaruga, o sapo e o peixinho, ao pôr do sol. Frase: Coragem é ir devagarinho, com amigos.",
    ]),
  },
  {
    ...HISTORINHA,
    slug: "historinha-squish-feira",
    title: "Turma Squish e a Feira do Bairro",
    ages: [4, 7],
    checkoutUrl: "https://pay.kiwify.com.br/ysMF6p0",
    publicado: true,
    cover: "/images/vendas/capa-squish-feira",
    coverShows: "coxinha, pão de queijo, brigadeiro, açaí, melancia e milho na feira",
    body: "Pão de queijo, brigadeiro, coxinha e a turma toda passeando na feira do bairro. Historinha pra ler e colorir em 15 páginas com frases curtas e desenhos grandes, pra 4 a 7 anos. PDF A4.",
    metaDescription:
      "Pão de queijo, brigadeiro e coxinha passeiam na feira: historinha para ler e colorir em 15 páginas com frases curtas. PDF A4, de 4 a 7 anos.",
    pages: pagesOf("historinha-squish-feira", [
      "Coxinha, pão de queijo, brigadeiro, açaí, melancia e milho chegando à feira enfeitada com bandeirinhas. Frase: Chegaram! Que feira colorida e animada!",
      "Tigela de açaí em uma barraca com bananas, morangos e abacaxis. Frase: Açaí escolheu frutas para sua tigela.",
      "A Turma Squish reunida em um piquenique no parque. Frase: No piquenique, dividiram tudo e sorriram.",
    ]),
  },
  {
    ...HISTORINHA,
    slug: "historinha-carrinhos-gatinho",
    title: "Carrinhos Heróis e o Gatinho na Árvore",
    ages: [3, 5],
    checkoutUrl: "https://pay.kiwify.com.br/7U2s7Hd",
    publicado: true,
    cover: "/images/vendas/capa-carrinhos-gatinho",
    coverShows: "carrinhos de bombeiro, ambulância e polícia perto de um gatinho na árvore",
    body: "Um gatinho preso na árvore e três carrinhos heróis pra resgatar: bombeiro, ambulância e polícia trabalhando juntos. Historinha pra ler e colorir, 15 páginas, frases curtas, pra 3 a 5 anos. PDF A4.",
    metaDescription:
      "Bombeiro, ambulância e polícia resgatam um gatinho na árvore: historinha para ler e colorir, 15 páginas com frases curtas. PDF A4, de 3 a 5 anos.",
    pages: pagesOf("historinha-carrinhos-gatinho", [
      "Caminhão de bombeiros com a escada erguida até o gatinho na árvore, com a ambulância e o carro de polícia por perto. Frase: O bombeiro levantou a escada bem alto.",
      "Caminhão de bombeiros, ambulância e carro de polícia saindo da garagem. Frase: Saíram da garagem para ajudar!",
      "Os três carrinhos heróis em volta do gatinho, com corações. Frase: Todos deram um abraço apertado no gatinho.",
    ]),
  },
  {
    ...HISTORINHA,
    slug: "historinha-beto-boto",
    title: "Beto, o Boto que Adorava Brincar",
    ages: [3, 6],
    checkoutUrl: "https://pay.kiwify.com.br/9M5inJ5",
    publicado: true,
    cover: "/images/vendas/capa-beto-boto",
    coverShows: "um boto cor-de-rosa saltando no rio",
    body: "Beto é um boto cor-de-rosa que adora brincar no rio com os peixinhos e a tartaruga. Historinha brasileira pra ler e colorir, 15 páginas com frases curtas e desenhos grandes, pra 3 a 6 anos. PDF A4.",
    metaDescription:
      "Beto, um boto cor-de-rosa, brinca no rio com os peixinhos e a tartaruga. Historinha para ler e colorir em 15 páginas, PDF A4, de 3 a 6 anos.",
    pages: pagesOf("historinha-beto-boto", [
      "Boto Beto saltando sobre o rio, com quatro peixinhos olhando. Frase: Deu um salto bem alto sobre o rio!",
      "Boto Beto debaixo da água com uma tartaruga, entre peixinhos e plantas. Frase: Encontrou a tartaruga no caminho.",
      "Boto Beto tocando tambor no rio, com peixinhos cantando em volta. Frase: Tocou tambor e fez muita música.",
    ]),
  },
  {
    ...HISTORINHA,
    slug: "historinha-dino-escola",
    title: "Dino Bebê: Primeiro Dia de Escola",
    ages: [3, 6],
    checkoutUrl: "https://pay.kiwify.com.br/XJzp215",
    publicado: true,
    cover: "/images/vendas/capa-dino-escola",
    coverShows: "o Dino Bebê de mochila chegando à escola, com a professora coruja na porta",
    body: "O primeiro dia de escola do Dino Bebê: mochila, ônibus, professora coruja, amigos novos e um abraço apertado na volta. Historinha pra conversar com seu filho sobre a escola, 15 páginas pra ler e colorir, pra 3 a 6 anos. PDF A4.",
    metaDescription:
      "O primeiro dia de escola do Dino Bebê, da mochila ao abraço na volta. Historinha para ler e colorir em 15 páginas, PDF A4, de 3 a 6 anos.",
    pages: pagesOf("historinha-dino-escola", [
      "Dino Bebê de mochila subindo no ônibus escolar. Frase: Subiu no ônibus da escola.",
      "Dino Bebê na sala de aula com a professora coruja de asas abertas. Frase: A professora coruja deu boas-vindas.",
      "Professora coruja lendo um livro para o Dino Bebê, um coelho e uma tartaruga. Frase: Ouviu uma historinha com a turma.",
    ]),
  },
];

const LIVROS_NOVOS = NEW_ITEMS_DATA.filter((item) => item.group === "livros").map((item) => item.slug);
const HISTORINHAS = NEW_ITEMS_DATA.filter((item) => item.group === "historinhas").map((item) => item.slug);

/** Contagens dos textos dos kits: saem da lista, para nunca ficarem velhas. */
const NOVOS = LIVROS_NOVOS.length;

/** `bibliotecaAtual`: os livros que já vêm na Biblioteca Completa de hoje. */
export const newKitsData = (bibliotecaAtual: string[]): NewKitInput[] => [
  {
    slug: "kit-livros-novos",
    title: "Kit Livros Novos",
    priceCents: 4990,
    checkoutUrl: "https://pay.kiwify.com.br/EeSZ4qf",
    publicado: true,
    bonus8dia: true,
    itemSlugs: LIVROS_NOVOS,
    image: "/images/vendas/kit-livros-novos",
    paraQuem: "Para quem quer bastante desenho de\u00a0uma\u00a0vez",
    body: `Capi na escola e na vila em miniatura, monstrinhos, vaquinha, dino, gatinho pão, oceano, dragãozinho e aventura no espaço. Os ${NOVOS} livros novos juntos.`,
    metaDescription:
      `Os ${NOVOS} livros novos de colorir juntos: Capi, monstrinhos, vaquinha, dino, gatinho, oceano, dragãozinho e aventura no espaço. ${NOVOS * LIVRO.units} desenhos em PDF A4.`,
  },
  {
    slug: "kit-historinhas",
    title: "Kit Coleção Historinhas",
    priceCents: 2990,
    checkoutUrl: "https://pay.kiwify.com.br/4NVuHs0",
    publicado: true,
    bonus8dia: true,
    itemSlugs: HISTORINHAS,
    image: "/images/vendas/kit-historinhas",
    paraQuem: "Para quem gosta de ouvir a história e depois colorir",
    body: "As seis historinhas pra ler e colorir, com frases curtas: Capi, Lote, Turma Squish, Carrinhos Heróis, Beto e Dino Bebê.",
    metaDescription:
      "6 historinhas para ler e colorir: Capi, Lote, Turma Squish, Carrinhos Heróis, Beto e Dino Bebê. 90 páginas em PDF A4 para imprimir em casa.",
  },
  {
    slug: "kit-capi",
    title: "Kit Capi Completo",
    priceCents: 1990,
    checkoutUrl: "https://pay.kiwify.com.br/RqxPiab",
    publicado: true,
    bonus8dia: true,
    itemSlugs: ["volta-as-aulas-capi", "mini-mundo-capi", "historinha-bolo-cenoura"],
    image: "/images/vendas/kit-capi",
    paraQuem: "Para quem é fã de capivara",
    body: "A capivara Capi na escola, no mundinho em miniatura e na cozinha da vovó: dois livros de desenhos e uma historinha.",
    metaDescription:
      "A capivara Capi em 2 livros de colorir e 1 historinha: Volta às Aulas, Mini Mundo e Bolo de Cenoura. PDF A4 para imprimir em casa, de 3 a 7 anos.",
  },
  {
    slug: "kit-lote",
    title: "Kit Lote Completo",
    priceCents: 1490,
    checkoutUrl: "https://pay.kiwify.com.br/vH6zegs",
    publicado: true,
    bonus8dia: true,
    itemSlugs: ["oceano-lote", "historinha-lote-medo-agua"],
    image: "/images/vendas/kit-lote",
    paraQuem: "Para quem ama axolote e bichos do mar",
    body: "O axolote Lote com os animais do oceano e na historinha em que ele perde o medo da água.",
    metaDescription:
      "O axolote Lote em 1 livro de colorir e 1 historinha: Animais do Oceano e o Medo da Água. PDF A4 para imprimir em casa, de 3 a 6 anos.",
  },
  {
    slug: "kit-dino",
    title: "Kit Dino Completo",
    priceCents: 1490,
    checkoutUrl: "https://pay.kiwify.com.br/MHINQUm",
    publicado: true,
    bonus8dia: true,
    itemSlugs: ["dino-bebe", "historinha-dino-escola"],
    image: "/images/vendas/kit-dino",
    paraQuem: "Para quem gosta de dinossauro e está começando na escola",
    body: "O Dino Bebê no dia a dia de casa e na historinha do primeiro dia de escola.",
    metaDescription:
      "O Dino Bebê em 1 livro de colorir e 1 historinha: o Dia a Dia e o Primeiro Dia de Escola. PDF A4 para imprimir em casa, de 3 a 6 anos.",
  },
  {
    slug: "biblioteca-expandida",
    title: "Biblioteca Completa Expandida",
    priceCents: 7990,
    checkoutUrl: "https://pay.kiwify.com.br/74azNRD",
    publicado: true,
    bonus8dia: true,
    itemSlugs: [...bibliotecaAtual, ...LIVROS_NOVOS, ...HISTORINHAS],
    image: "/images/vendas/biblioteca-expandida",
    body: `São ${bibliotecaAtual.length + NOVOS + HISTORINHAS.length} PDFs: os ${bibliotecaAtual.length} livros da Biblioteca Completa, mais os ${NOVOS} livros novos e as ${HISTORINHAS.length} historinhas.`,
    metaDescription:
      `${bibliotecaAtual.length + NOVOS + HISTORINHAS.length} PDFs para colorir: os ${bibliotecaAtual.length} livros da Biblioteca Completa, ${NOVOS} livros novos e ${HISTORINHAS.length} historinhas. ${(bibliotecaAtual.length + NOVOS) * LIVRO.units} desenhos e ${HISTORINHAS.length * HISTORINHA.units} páginas de historinha.`,
  },
];
