/**
 * Conteúdo/config do site de vendas — Kit Pedagógico para Colorir.
 * Site próprio: a página é a raiz "/".
 *
 * Edite TUDO por aqui: textos, preço, garantia, FAQ, imagens e o link do
 * checkout. Conteúdo fornecido pelo dono em pagina-vendas-base-preenchida.md.
 *
 * Fluxo: pagamento via Kiwify (Pix, cartão ou boleto); após a confirmação
 * do pagamento, os PDFs são entregues por e-mail. Ver checkoutUrl abaixo.
 */

export interface SalesStep {
  title: string;
  body: string;
}

export interface SalesBenefit {
  title: string;
  meta: string;
  body: string;
}

export interface SalesFaq {
  question: string;
  answer: string;
}

export const SALES = {
  brandName: "Colorful Little Hands",

  meta: {
    title: "Desenhos para Colorir em PDF A4 — 150 atividades + amostra grátis | Colorful Little Hands",
    description:
      "150 desenhos grandes para colorir e imprimir em casa: ABC, formas, letras, números e colorir por números. PDF A4 para 3 a 7 anos. Baixe a amostra grátis!",
    ogType: "website",
    ogTitle: "150 desenhos para colorir em PDF A4 — amostra grátis",
    ogDescription:
      "ABC, formas, letras, números e colorir por números para crianças de 3 a 7 anos. Imprima em casa quantas vezes quiser.",
    // Domínio final definido pelo dono — nunca URL de preview.
    // Fonte única das metas absolutas: index.html (crawlers leem o HTML).
    siteUrl: "https://colorfullh.emersonrdsgn.com.br/",
    ogImage: "https://colorfullh.emersonrdsgn.com.br/kit-pedagogico-og-1200x630.jpg",
    ogImageWidth: "1200",
    ogImageHeight: "630",
    twitterCard: "summary_large_image",
    twitterTitle: "150 desenhos para colorir em PDF A4 — amostra grátis",
    twitterDescription:
      "Livros de colorir infantis em PDF para imprimir em casa. ABC, formas e colorir por números, 3 a 7 anos.",
    twitterImage: "https://colorfullh.emersonrdsgn.com.br/kit-pedagogico-og-1200x630.jpg",
    // Eventos (P0): preencher com os IDs reais do dono.
    // Vazios = nenhum script de tracking é carregado e nada dispara (sem erro).
    metaPixelId: "",
    gaMeasurementId: "",
  },

  // Miniaturas de prévia dentro do bloco da amostra (mesmas imagens do
  // "Por dentro do kit", reutilizadas do cache; sem legenda sobre a imagem).
  amostraThumbs: [
    {
      src: "/images/vendas/por-dentro-folhas-mesa.jpg",
      alt: "Folhas para colorir sobre a mesa: letra C com capivara, sol de triângulos e leão de colorir por números",
    },
    {
      src: "/images/vendas/por-dentro-infografico.jpg",
      alt: "Três páginas lado a lado: letra C com capivara, sol de triângulos e leão numerado de 1 a 5",
    },
    {
      src: "/images/vendas/por-dentro-tablets-roxo.jpg",
      alt: "Três tablets com páginas para colorir: capivara, sol sorrindo e leão de colorir por números",
    },
  ],

  // Logo principal empilhada em paths (arquivo corrigido do dono; a versão
  // em <text> do zip dependia da fonte e foi removida). Usada no header e
  // rodapé sobre o papel quente (ver docs/design-system.md).
  logoUrl: "/images/logo/logo-principal.svg",
  logoAlt: "Colorful Little Hands",
  faviconUrl: "/images/logo/logo-icone.svg",

  topSeal: "Pagamento seguro via Kiwify • Pix, cartão e boleto",
  topSealShort: "Kiwify · Pix, cartão e boleto",

  eyebrow: "Produto digital • PDF para imprimir",
  productName: "Desenhos para colorir e imprimir em casa, sem tela e sem frustração",
  tagline:
    "150 desenhos prontos para imprimir que ensinam brincando: ABC com animais brasileiros, formas, letras, números e colorir por números, para crianças de 3 a 7 anos.",

  // Principal (fundo teal; melhor contraste com o hero escuro). Arquivo do
  // dono otimizado de 1600px para 1080px (272 KB).
  heroImage: "/images/vendas/anuncio-combo-kiwify-quadrado.jpg",
  heroImageAlt:
    "Kit com 3 livros de colorir infantis em PDF A4: ABC Animais e Coisas, Formas Letras e Números e Colorir por Números",

  deliveryNote: "Receba os 3 PDFs no seu e-mail após a confirmação do pagamento. Sem frete, sem espera.",

  heroCtaLabel: "Quero o kit completo por R$ 24,90",

  trustItems: [
    "Pix, cartão e boleto",
    "PDFs por e-mail após a confirmação do pagamento",
    "7 dias de garantia",
  ],

  benefitsTitle: "Os 3 livros do kit pedagógico (150 desenhos em PDF A4)",
  benefits: [
    {
      title: "ABC Animais e Coisas — o alfabeto colorindo (3 a 5 anos)",
      meta: "Para 3 a 5 anos",
      body: "Cada letra bem grande para colorir, com um animal ou coisa brasileira. A de abelha, C de capivara, O de onça.",
    },
    {
      title: "Meu Primeiro Livro: formas, letras e números (3 a 5 anos)",
      meta: "Para 3 a 5 anos",
      body: "Formas que viram desenho, números de 1 a 10 com a quantidade certinha, vogais, grande e pequeno, dentro e fora.",
    },
    {
      title: "Colorir por Números: autonomia seguindo a legenda (4 a 7 anos)",
      meta: "Para 4 a 7 anos",
      body: "Páginas numeradas de 1 a 5, com guia de cores, para trabalhar número, cor e atenção.",
    },
  ] as SalesBenefit[],
  printNote: {
    title: "Imprima quantas vezes quiser",
    body: "PDF A4 em preto e branco, traço bem grosso para mãozinhas de 3 a 5 anos, uma atividade por página. Para a turma toda, reforço ou lição de casa.",
  },

  galleryTitle: "Por que desenho grande e traço grosso funcionam melhor",
  // Paisagem (2000x1493), otimizada para 1400px a partir do arquivo do dono.
  insideWideImage: "/images/vendas/por-dentro-folhas-mesa.jpg",
  insideWideImageAlt:
    "Página para colorir letra C de capivara, desenho grande com traço grosso para imprimir em A4",
  // Quadradas (1600x1600), otimizadas para 1080px a partir dos arquivos do dono.
  insideSquareImages: [
    {
      src: "/images/vendas/por-dentro-infografico.jpg",
      alt: "Infográfico Por dentro dos livros com três páginas lado a lado: letra C com capivara do ABC Animais e Coisas, sol de triângulos de Formas, Letras e Números e leão numerado de Colorir por Números, com o texto Traço grosso, desenhos grandes e fáceis de pintar, 50 desenhos em cada livro, PDF A4 para imprimir",
    },
    {
      src: "/images/vendas/por-dentro-tablets-roxo.jpg",
      alt: "Por dentro do kit: três tablets com a letra C e uma capivara, um sol sorrindo e um leão para colorir por números de 1 a 5, sobre fundo roxo com o selo 150 desenhos para imprimir e páginas de tartaruga e elefante sobre a mesa",
    },
  ],

  howTitle: "Como funciona: comprou, baixou, imprimiu",
  steps: [
    {
      title: "Pague no checkout",
      body: "Pix, cartão ou boleto, com processamento seguro pela Kiwify.",
    },
    {
      title: "Receba no seu e-mail",
      body: "Os 3 PDFs chegam no seu e-mail após a confirmação do pagamento.",
    },
    {
      title: "Imprima e use",
      body: "Em casa ou na escola, quantas cópias precisar. Não precisa de impressora colorida.",
    },
  ] as SalesStep[],

  offerTitle: "Oferta",
  priceWasLabel: "De R$ 39,90",
  priceLabel: "R$ 24,90",
  priceNote: "no Pix",
  offerSummary: "Os 3 livros completos · 150 desenhos",
  offerCtaLabel: "Garantir meu kit agora",

  // Avulsos: links conferidos no LEIA-ME.md do zip do dono (19/12/2026).
  singleTitle: "Prefere começar com um só?",
  singleSubtitle: "Cada livro também sai avulso, em PDF A4 para imprimir quantas vezes quiser.",
  singleBooks: [
    {
      title: "ABC Animais e Coisas",
      meta: "3 a 5 anos · 50 desenhos",
      price: "R$ 12,90",
      checkoutUrl: "https://pay.kiwify.com.br/Klv55cT",
      cover: "/images/vendas/capa-abc",
      alt: "Capa do livro de colorir ABC Animais e Coisas para crianças de 3 a 5 anos, com abelha, baleia e capivara",
    },
    {
      title: "Formas, Letras e Números",
      meta: "3 a 5 anos · 50 desenhos",
      price: "R$ 12,90",
      checkoutUrl: "https://pay.kiwify.com.br/Ihul0im",
      cover: "/images/vendas/capa-formas",
      alt: "Capa do livro Meu Primeiro Livro de formas, letras e números para colorir, 3 a 5 anos",
    },
    {
      title: "Colorir por Números",
      meta: "4 a 7 anos · 50 desenhos",
      price: "R$ 12,90",
      checkoutUrl: "https://pay.kiwify.com.br/l2Ky5YC",
      cover: "/images/vendas/capa-numeros",
      alt: "Capa do livro Colorir por Números Animais e Veículos para crianças de 4 a 7 anos, com leão e carrinho",
    },
  ],
  singlesTotal: "R$ 38,70",
  singleSavings: "R$ 13,80",

  guaranteeTitle: "Garantia",
  guaranteeBody:
    "7 dias de garantia: se não gostar, peça o reembolso pela Kiwify e devolvemos seu dinheiro.",

  faqTitle: "Perguntas frequentes",
  faqs: [
    {
      question: "O kit é físico ou digital?",
      answer:
        "É 100% digital: você recebe os livros em PDF A4 e imprime em casa ou na escola, quantas vezes quiser. Sem frete e sem espera.",
    },
    {
      question: "Como recebo depois de pagar?",
      answer:
        "Logo após a confirmação do pagamento, o acesso aos PDFs é liberado na área de membros e enviado para o seu e-mail. No Pix, a liberação é praticamente imediata.",
    },
    {
      question: "Posso imprimir mais de uma vez?",
      answer:
        "Pode. O arquivo é seu: imprima para irmãos, para a turma inteira ou de novo quando a criança quiser refazer o desenho favorito.",
    },
    {
      question: "Preciso de impressora colorida?",
      answer:
        "Não. Os desenhos são em preto e branco, feitos para imprimir em qualquer impressora doméstica ou da escola, em folha A4 comum.",
    },
    {
      question: "Para que idade é cada livro?",
      answer:
        "ABC Animais e Coisas e Meu Primeiro Livro são para 3 a 5 anos. Colorir por Números é para 4 a 7 anos, quando a criança já reconhece os números e segue a legenda de cores sozinha.",
    },
    {
      question: "Meu filho ainda sai do contorno. Serve pra ele?",
      answer:
        "Serve justamente por isso: os desenhos são grandes e o traço é bem grosso, o que ajuda a mãozinha a ficar dentro das formas e terminar a página sem frustração.",
    },
    {
      question: "Posso testar antes de comprar?",
      answer:
        "Pode: baixe a amostra grátis com 10 desenhos dos 3 livros, imprima e veja se combina com seu pequeno antes de decidir.",
    },
    {
      question: "E se eu não gostar?",
      answer:
        "Você tem 7 dias de garantia. Se não for o que esperava, é só pedir o reembolso dentro do prazo.",
    },
  ] as SalesFaq[],

  footerNote:
    "Colorful Little Hands © 2026. Kit digital em PDF, não é livro físico. Ilustrações produzidas com auxílio de ferramentas digitais e revisadas manualmente, página por página.",

  // Checkout real da Kiwify (produto ativo; Pix, cartão e boleto; entrega
  // do zip dos 3 PDFs com liberação imediata após a confirmação).
  // O preço âncora de R$ 39,90 é exibido só na página — a Kiwify não tem campo de âncora.
  checkoutUrl: "https://pay.kiwify.com.br/JDhKajU",
};

/** Checkout só é clicável com URL https real (sem placeholder). */
export const SALES_CHECKOUT_URL = (() => {
  const url = SALES.checkoutUrl.trim();
  if (!/^https:\/\/.+/i.test(url)) return null;
  if (/TODO|seu-dominio|example/i.test(url)) return null;
  return url;
})();
