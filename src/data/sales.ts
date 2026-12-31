/**
 * Conteúdo do site de vendas (Kit Pedagógico para Colorir).
 *
 * Edite por aqui: textos, preços, garantia, FAQ, imagens e links do checkout.
 * O JSON-LD (Product e FAQPage) sai destes mesmos dados no build, então preço
 * e perguntas nunca ficam diferentes entre a página e o Google.
 * Title, description e Open Graph ficam no index.html.
 */

export interface SalesBook {
  title: string;
  age: string;
  body: string;
  price: string;
  checkoutUrl: string;
  cover: string;
  alt: string;
}

export interface SalesFaq {
  question: string;
  answer: string;
}

export const SITE_URL = "https://colorfullh.emersonrdsgn.com.br/";

export const SALES = {
  brandName: "Colorful Little Hands",

  // Eventos: IDs reais do dono (são públicos).
  // Vazio = o script daquela ferramenta não carrega e nada dispara.
  analytics: {
    metaPixelId: "1532324778749041",
    gaMeasurementId: "G-DSRZWZW6HV",
  },

  productName: "Desenhos para colorir e imprimir em casa, sem tela e sem\u00a0frustração",
  tagline:
    "São 150 desenhos grandes, de traço grosso, em 3 livros de PDF: alfabeto, formas e números, e colorir por números. Para crianças de 3\u00a0a\u00a07\u00a0anos.",
  heroCtaLabel: "Quero o kit por R$\u00a024,90",
  heroFacts: ["Pix, cartão ou boleto", "PDFs no seu e-mail", "7\u00a0dias de garantia"],

  // Preço do kit. O valor riscado é a soma dos 3 avulsos (3 x R$ 12,90).
  singlesLabel: "3\u00a0livros avulsos:",
  singlesTotal: "R$\u00a038,70",
  kitLabel: "No\u00a0kit:",
  savingsLabel: "Economize R$\u00a013,80",
  priceLabel: "R$\u00a024,90",
  priceValue: "24.90",

  // Amostra grátis: as 10 páginas reais de dentro do PDF (páginas 2 a 11).
  sampleTitle: "Imprima 10 desenhos grátis e teste em\u00a0casa",
  sampleBody:
    "São páginas de verdade dos 3 livros. Deixe seu e-mail, receba o PDF e veja se a criança gosta antes de comprar o\u00a0kit.",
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
  sampleNote: "PDF em A4, 12\u00a0páginas, cerca de 1,6\u00a0MB",
  samplePages: [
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
  ].map((alt, i) => ({
    src: `/images/paginas/pagina-${String(i + 1).padStart(2, "0")}.webp`,
    alt,
  })),

  booksTitle: "Três livros, um para cada\u00a0fase",
  booksBody: "Cada livro tem 50 desenhos em PDF A4. Leve os três no kit ou escolha um só.",
  books: [
    {
      title: "ABC Animais e Coisas",
      age: "3 a 5 anos",
      body: "O alfabeto em letras bem grandes, cada uma com um desenho que começa com ela. A de abelha, C de capivara, O de onça.",
      price: "R$\u00a012,90",
      checkoutUrl: "https://pay.kiwify.com.br/Klv55cT",
      cover: "/images/vendas/capa-abc",
      alt: "Capa do livro ABC Animais e Coisas, com abelha, baleia e capivara",
    },
    {
      title: "Formas, Letras e\u00a0Números",
      age: "3 a 5 anos",
      body: "Formas que viram desenho, números de 1 a 10 com a quantidade certinha, vogais, grande e pequeno, dentro e fora.",
      price: "R$\u00a012,90",
      checkoutUrl: "https://pay.kiwify.com.br/Ihul0im",
      cover: "/images/vendas/capa-formas",
      alt: "Capa do livro Meu Primeiro Livro: Formas, Letras e Números, com sol, triângulo, quadrado, coração e estrela sorrindo",
    },
    {
      title: "Colorir por\u00a0Números",
      age: "4 a 7 anos",
      body: "Páginas numeradas de 1 a 5 com guia de cores. A criança segue a legenda sozinha e treina número, cor e atenção.",
      price: "R$\u00a012,90",
      checkoutUrl: "https://pay.kiwify.com.br/l2Ky5YC",
      cover: "/images/vendas/capa-numeros",
      alt: "Capa do livro Colorir por Números: Animais e Veículos, com leão, peixe e carrinho",
    },
  ] as SalesBook[],

  insideTitle: "Desenho grande e traço grosso, para a mãozinha\u00a0acertar",
  // Montagem do dono, com as páginas reais do sol e do leão nas telas.
  insideImage: "/images/vendas/por-dentro-kit",
  insideImageAlt:
    "Por dentro do kit: três tablets com a letra C e uma capivara, um sol sorrindo e um leão para colorir por números. Na mesa, folhas com tartaruga, elefante e foguete",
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
      body: "Os 3 PDFs chegam depois da confirmação do pagamento.",
    },
    {
      title: "Imprima e entregue os lápis",
      body: "Em casa ou na escola, quantas cópias precisar.",
    },
  ],

  offerTitle: "Leve os 3 livros no kit\u00a0completo",
  offerItems: [
    "150 desenhos em PDF A4",
    "ABC, Formas e Colorir por Números",
    "7\u00a0dias de garantia pela Kiwify",
  ],
  offerImage: "/images/vendas/anuncio-kit",
  offerImageAlt:
    "Kit Pedagógico para Colorir: os 3 livros em tablets e folhas com dinossauro, foguete e borboleta. 150 desenhos, 3 livros em PDF A4",
  offerCtaLabel: "Comprar o kit completo",
  offerNote: "Pague com Pix, cartão ou boleto. Você recebe os 3 PDFs por e-mail depois da confirmação do pagamento. Não tem frete.",

  guaranteeTitle: "7 dias de garantia",
  guaranteeBody:
    "Se não gostar, peça o reembolso pela Kiwify dentro do prazo e devolvemos seu dinheiro.",

  faqTitle: "Dúvidas frequentes",
  faqs: [
    {
      question: "O kit é físico ou digital?",
      answer:
        "É 100% digital: você recebe os livros em PDF A4 e imprime em casa ou na escola, quantas vezes quiser. Não tem frete.",
    },
    {
      question: "Como recebo depois de pagar?",
      answer:
        "Logo após a confirmação do pagamento, o acesso aos PDFs é liberado na área de membros e enviado para o seu e-mail. Com Pix, a liberação é praticamente imediata. Com boleto, é preciso esperar a compensação.",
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
        "ABC Animais e Coisas e Formas, Letras e Números são para 3 a 5 anos. Colorir por Números é para 4 a 7 anos, quando a criança já reconhece os números e segue a legenda de cores sozinha.",
    },
    {
      question: "Meu filho ainda sai do contorno. Serve para ele?",
      answer:
        "Serve justamente por isso: os desenhos são grandes e o traço é bem grosso, o que ajuda a mãozinha a ficar dentro das formas e terminar a página sem frustração.",
    },
    {
      question: "Posso testar antes de comprar?",
      answer:
        "Pode: peça a amostra grátis com 10 desenhos dos 3 livros. O PDF chega por e-mail, depois que você confirma o endereço. Imprima e veja se combina com seu pequeno antes de decidir.",
    },
    {
      question: "E se eu não gostar?",
      answer:
        "Você tem 7 dias de garantia. Se não for o que esperava, é só pedir o reembolso dentro do prazo.",
    },
  ] as SalesFaq[],

  footerNote:
    "Colorful Little Hands © 2026. Kit digital em PDF, não é livro físico. Ilustrações produzidas com auxílio de ferramentas digitais e revisadas manualmente, página por página.",

  // Checkout do kit na Kiwify (Pix, cartão e boleto).
  checkoutUrl: "https://pay.kiwify.com.br/JDhKajU",
};

export const SALES_CHECKOUT_URL = SALES.checkoutUrl;
