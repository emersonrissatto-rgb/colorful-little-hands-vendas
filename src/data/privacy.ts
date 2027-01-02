import { INSTAGRAM, OUTROS_CONTATOS } from "./contatos";

/**
 * Contato público para pedidos de privacidade (LGPD): o e-mail da marca e, como
 * segunda opção, o Instagram. Os dois vêm de contatos.ts. Nunca e-mail pessoal.
 */
export const PRIVACY_CONTACT = {
  email: OUTROS_CONTATOS.email,
  instagram: INSTAGRAM,
};

export const PRIVACY_META = {
  title: "Política de privacidade | Colorful Little Hands",
  description:
    "Quais dados o site da Colorful Little Hands usa, para quê, com quem são compartilhados e como mudar sua escolha de cookies ou pedir a exclusão.",
  path: "privacidade",
  updatedIso: "2027-01-02",
  updatedLabel: "2 de janeiro de 2027",
};
