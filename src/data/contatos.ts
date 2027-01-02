/**
 * Redes e contatos da marca. Fonte única: rodapé, home, /contato, política de
 * privacidade e dados do Google saem daqui.
 * Nunca colocar e-mail pessoal, telefone pessoal, CPF, endereço nem o nome do dono.
 */
export type RedeId = "instagram" | "facebook" | "tiktok" | "pinterest" | "kwai";

export const REDES: { id: RedeId; name: string; href: string }[] = [
  { id: "instagram", name: "Instagram", href: "https://www.instagram.com/colorfullittlehandsbr/" },
  { id: "facebook", name: "Facebook", href: "https://www.facebook.com/colorfullittlehandsbr" },
  { id: "tiktok", name: "TikTok", href: "https://www.tiktok.com/@colorfullittlehandsbr" },
  { id: "pinterest", name: "Pinterest", href: "https://br.pinterest.com/colorfullittlehandsbr/" },
  // São três letras L seguidas mesmo: "colorfulllhandsbr".
  { id: "kwai", name: "Kwai", href: "https://www.kwai.com/@colorfulllhandsbr" },
];

/** Atendimento: e-mail (OUTROS_CONTATOS) e Direct do Instagram. Quem não está no Instagram vê o pedido de login. */
export const INSTAGRAM = {
  label: "@colorfullittlehandsbr",
  href: REDES[0].href,
  direct: "https://ig.me/m/colorfullittlehandsbr",
};

/** Vazio = não aparece nada na página. */
export const OUTROS_CONTATOS = {
  /** Só e-mail da marca: "contato@dominio". */
  email: "contato@emersonrdsgn.com.br",
  /** Só número da marca, com país e DDD, sem sinais: "5511900000000". */
  whatsapp: "",
};

/** Página oficial da Kiwify para quem comprou, citada na central de ajuda dela. */
export const REEMBOLSO_URL = "https://reembolso.kiwify.com.br";

export interface Caso {
  title: string;
  body: string;
  link?: { label: string; href: string };
}

export const CONTATO = {
  title: "Fale com a\u00a0gente",
  lead: "O atendimento é por e-\u2060mail ou pelo Direct do Instagram. Veja antes se o seu caso já se resolve\u00a0aqui.",
  directLabel: "Chamar no Direct",
  emailLabel: "Mandar e-\u2060mail",
  note: "Não mande senha, documento nem dados do cartão pela\u00a0mensagem.",
  // \u2060 impede a quebra "e-" / "mail" no fim da linha.
  casos: [
    {
      title: "Não recebi o\u00a0PDF",
      body: "Procure no spam e em promoções, no e-\u2060mail que você usou na compra. No boleto, o acesso só chega depois da compensação. Não achou? Fale com a gente e diga o que comprou, o dia e o e-\u2060mail da\u00a0compra.",
    },
    {
      title: "Quero ajuda para\u00a0imprimir",
      body: "Abra o PDF, escolha o papel A4 e a opção de ajustar à página. Se ainda sair cortado ou pequeno, mande uma foto da folha para a\u00a0gente.",
    },
    {
      title: "Quero\u00a0reembolso",
      body: "Você tem 7 dias depois da compra. Peça na página de reembolso da Kiwify, com o mesmo e-\u2060mail que usou para\u00a0comprar.",
      link: { label: "Pedir reembolso na Kiwify", href: REEMBOLSO_URL },
    },
  ] as Caso[],
};

export const CONTATO_META = {
  path: "contato",
  title: "Fale com a gente | Colorful Little Hands",
  description:
    "Não recebeu o PDF, quer ajuda para imprimir ou pedir reembolso? Veja o que fazer em cada caso e fale com a Colorful Little Hands por e-mail ou Instagram.",
};
