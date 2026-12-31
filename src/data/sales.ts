/**
 * Textos comuns do site: abertura, amostra, dúvidas, garantia e rodapé.
 * Livros, kits, preços e links da Kiwify ficam em catalog.ts.
 * Title, description e Open Graph de cada página ficam em src/routes.tsx.
 * O JSON-LD sai destes mesmos dados no build, então preço e perguntas nunca
 * ficam diferentes entre a página e o Google.
 */
import { drawingsOf, type Offer } from "./catalog";

export interface SalesFaq {
  question: string;
  answer: string;
}

export const SITE_URL = "https://colorfullittlehands.emersonrdsgn.com.br/";

export const INSTAGRAM = {
  label: "@colorfullittlehandsbr",
  href: "https://www.instagram.com/colorfullittlehandsbr/",
};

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
    "São 7 livros em PDF com desenhos grandes e traço grosso: alfabeto, números, capivara, axolote, comidinhas e carrinhos. Para crianças de 3\u00a0a\u00a07\u00a0anos.",
  heroSampleLabel: "Quero 10 desenhos grátis",
  heroFacts: ["Pix, cartão ou boleto", "PDFs no seu e-mail", "7\u00a0dias de garantia"],

  // Amostra grátis: as 10 páginas reais de dentro do PDF (páginas 2 a 11).
  sampleTitle: "Imprima 10 desenhos grátis e teste em\u00a0casa",
  sampleBody:
    "São páginas de verdade dos 3 livros pedagógicos. Deixe seu e-mail, receba o PDF e veja se a criança gosta antes de\u00a0comprar.",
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
  sampleNote: "PDF em A4, 12\u00a0páginas, cerca de 1,5\u00a0MB",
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

  insideTitle: "Desenho grande e traço grosso, para a mãozinha\u00a0acertar",
  // Montagem do dono, com as páginas reais do sol e do leão nas telas.
  insideImage: "/images/vendas/por-dentro-kit",
  insideImageAlt:
    "Por dentro do Kit Pedagógico: três tablets com a letra C e uma capivara, um sol sorrindo e um leão para colorir por números. Na mesa, folhas com tartaruga, elefante e foguete",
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
  ages: {
    question: "Para que idade é cada livro?",
    answer:
      "ABC Animais e Coisas, Formas, Letras e Números e Carrinhos Heróis da Cidade são para 3 a 5 anos. Capivara e Amigos do Brasil, Axolote Fofo com o Lote e Turma Squish BR são para 3 a 6 anos. Colorir por Números é para 4 a 7 anos, quando a criança já reconhece os números e segue a legenda de cores sozinha.",
  },
  outline: {
    question: "Meu filho ainda sai do contorno. Serve para ele?",
    answer:
      "Serve justamente por isso: os desenhos são grandes e o traço é bem grosso, o que ajuda a mãozinha a ficar dentro das formas e terminar a página sem frustração.",
  },
  sample: {
    question: "Posso testar antes de comprar?",
    answer:
      "Pode: peça a amostra grátis com 10 desenhos dos 3 livros pedagógicos. O PDF chega por e-mail, depois que você confirma o endereço. Imprima e veja se combina com seu pequeno antes de decidir.",
  },
  refund: {
    question: "E se eu não gostar?",
    answer:
      "Você tem 7 dias de garantia. Se não for o que esperava, é só pedir o reembolso dentro do prazo.",
  },
} satisfies Record<string, SalesFaq>;

export const HOME_FAQS: SalesFaq[] = [
  FAQ.digital,
  FAQ.receive,
  FAQ.reprint,
  FAQ.printer,
  FAQ.ages,
  FAQ.outline,
  FAQ.sample,
  FAQ.refund,
];

export function offerFaqs(offer: Offer): SalesFaq[] {
  const age: SalesFaq =
    offer.kind === "kit"
      ? FAQ.ages
      : {
          question: "Para que idade é este livro?",
          answer: `${offer.title} é para crianças de ${offer.age}. São ${drawingsOf(offer)} desenhos, com traço grosso.`,
        };
  return [FAQ.digital, FAQ.receive, FAQ.reprint, FAQ.printer, age, FAQ.sample, FAQ.refund];
}
