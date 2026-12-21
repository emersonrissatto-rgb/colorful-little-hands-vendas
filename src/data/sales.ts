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
    title: "Kit Pedagógico para Colorir — 150 desenhos em PDF A4 | Colorful Little Hands",
    description:
      "3 livros de colorir em PDF A4 para crianças de 3 a 7 anos: ABC com animais brasileiros, formas, letras e números e colorir por números. 150 desenhos grandes e fáceis, imprima quantas vezes quiser para a turma ou em casa.",
    ogType: "product",
    ogTitle: "Kit Pedagógico para Colorir — 150 desenhos em PDF A4",
    ogDescription:
      "ABC, formas, letras, números e colorir por números para 3 a 7 anos. PDF A4 para imprimir quantas vezes quiser.",
    // Domínio final definido pelo dono — nunca URL de preview.
    // Fonte única das metas absolutas: index.html (crawlers leem o HTML).
    siteUrl: "https://colorfullh.emersonrdsgn.com.br/",
    ogImage: "https://colorfullh.emersonrdsgn.com.br/kit-pedagogico-og-1200x630.jpg",
    ogImageWidth: "1200",
    ogImageHeight: "630",
    twitterCard: "summary_large_image",
    twitterImage: "https://colorfullh.emersonrdsgn.com.br/kit-pedagogico-og-1200x630.jpg",
  },

  // Logo principal empilhada em paths (arquivo corrigido do dono; a versão
  // em <text> do zip dependia da fonte e foi removida). Usada no header e
  // rodapé sobre o papel quente (ver docs/design-system.md).
  logoUrl: "/images/logo/logo-principal.svg",
  logoAlt: "Colorful Little Hands",
  faviconUrl: "/images/logo/logo-icone.svg",

  topSeal: "Pagamento seguro via Kiwify • Pix, cartão e boleto",
  topSealShort: "Kiwify · Pix, cartão e boleto",

  eyebrow: "Produto digital • PDF para imprimir",
  productName: "Kit Pedagógico para Colorir",
  tagline:
    "150 desenhos prontos para imprimir que ensinam brincando: ABC com animais brasileiros, formas, letras, números e colorir por números, para crianças de 3 a 7 anos.",

  // Principal (fundo teal; melhor contraste com o hero escuro). Arquivo do
  // dono otimizado de 1600px para 1080px (272 KB).
  heroImage: "/images/vendas/anuncio-combo-kiwify-quadrado.jpg",
  heroImageAlt:
    "Kit Pedagógico para Colorir: capas dos 3 livros — ABC Animais e Coisas, Formas, Letras e Números e Colorir por Números — 150 desenhos em PDF A4",

  deliveryNote: "Receba os 3 PDFs no seu e-mail após a confirmação do pagamento. Sem frete, sem espera.",

  heroCtaLabel: "Quero o kit completo por R$ 24,90",

  trustItems: [
    "Pix, cartão e boleto",
    "PDFs por e-mail após a confirmação do pagamento",
    "7 dias de garantia",
  ],

  benefitsTitle: "O que você recebe",
  benefits: [
    {
      title: "ABC Animais e Coisas — 50 desenhos",
      meta: "Para 3 a 5 anos",
      body: "Cada letra bem grande para colorir, com um animal ou coisa brasileira. A de abelha, C de capivara, O de onça.",
    },
    {
      title: "Meu Primeiro Livro: Formas, Letras e Números — 50 desenhos",
      meta: "Para 3 a 5 anos",
      body: "Formas que viram desenho, números de 1 a 10 com a quantidade certinha, vogais, grande e pequeno, dentro e fora.",
    },
    {
      title: "Colorir por Números: Animais e Veículos — 50 desenhos",
      meta: "Para 4 a 7 anos",
      body: "Páginas numeradas de 1 a 5, com guia de cores, para trabalhar número, cor e atenção.",
    },
  ] as SalesBenefit[],
  printNote: {
    title: "Imprima quantas vezes quiser",
    body: "PDF A4 em preto e branco, traço bem grosso para mãozinhas de 3 a 5 anos, uma atividade por página. Para a turma toda, reforço ou lição de casa.",
  },

  galleryTitle: "Por dentro do kit",
  // Paisagem (2000x1493), otimizada para 1400px a partir do arquivo do dono.
  insideWideImage: "/images/vendas/por-dentro-folhas-mesa.jpg",
  insideWideImageAlt:
    "Folhas para colorir sobre mesa de madeira com lápis e giz de cera: letra C com capivara, sol com raios em forma de triângulos e leão numerado para colorir por números",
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

  howTitle: "Como funciona",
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
      alt: "Capa do livro ABC Animais e Coisas, para crianças de 3 a 5 anos",
    },
    {
      title: "Formas, Letras e Números",
      meta: "3 a 5 anos · 50 desenhos",
      price: "R$ 12,90",
      checkoutUrl: "https://pay.kiwify.com.br/Ihul0im",
      cover: "/images/vendas/capa-formas",
      alt: "Capa do livro Meu Primeiro Livro: Formas, Letras e Números, para crianças de 3 a 5 anos",
    },
    {
      title: "Colorir por Números",
      meta: "4 a 7 anos · 50 desenhos",
      price: "R$ 12,90",
      checkoutUrl: "https://pay.kiwify.com.br/l2Ky5YC",
      cover: "/images/vendas/capa-numeros",
      alt: "Capa do livro Colorir por Números: Animais e Veículos, para crianças de 4 a 7 anos",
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
      question: "É livro físico?",
      answer:
        "Não, é um kit digital em PDF A4. Depois da confirmação do pagamento você recebe o acesso aos 3 arquivos e imprime onde quiser, em casa, na escola ou numa gráfica. Sem frete e sem esperar entrega.",
    },
    {
      question: "Posso imprimir para a turma toda?",
      answer:
        "Sim. Comprou uma vez, imprime quantas cópias precisar para seus alunos ou filhos, quantas vezes quiser. Só não pode revender nem compartilhar os arquivos.",
    },
    {
      question: "Para que idade?",
      answer:
        "ABC Animais e Coisas e Formas, Letras e Números são para 3 a 5 anos, com desenhos grandes e traços grossos. Colorir por Números é para 4 a 7 anos. No total são 150 desenhos.",
    },
    {
      question: "Precisa de impressora colorida?",
      answer:
        "Não. Os desenhos são em preto e branco, feitos para imprimir em qualquer impressora comum, gastando pouca tinta. As capas coloridas são só a apresentação de cada livro.",
    },
    {
      question: "Como recebo depois de pagar?",
      answer:
        "Pagando no Pix, a liberação é rápida após a confirmação. Você recebe o acesso no e-mail cadastrado na compra e baixa os PDFs na área de membros da Kiwify.",
    },
    {
      question: "E se eu não gostar?",
      answer:
        "Você tem 7 dias de garantia pela Kiwify. Se não for para você, pede o reembolso dentro do prazo e recebe o valor de volta.",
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
