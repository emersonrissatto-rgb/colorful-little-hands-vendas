/**
 * Kit da semana, em destaque na home. Só esta lista decide o kit, a frase e o dia
 * da troca. Cada linha vale do dia `de` até a véspera da linha seguinte; a última
 * vale até alguém acrescentar outra. Antes da primeira data, aparece a primeira.
 *
 * Trocar na mão: mudar o `kit` e a `frase` da linha e publicar. A virada na data
 * marcada acontece sozinha, à meia-noite de Brasília, sem publicar de novo.
 */
import { HOME_KITS, isOnSale, type AnyKit } from "./lancamentos";

interface Linha {
  de: string;
  kit: string;
  frase: string;
  /** Quem aparece enquanto o `kit` não tem link de compra. Colou o link, a troca é automática. */
  enquantoEmBreve?: { kit: string; frase: string };
}

export const KIT_DA_SEMANA: Linha[] = [
  { de: "2027-01-02", kit: "kit-personagens", frase: "Férias sem\u00a0tela" },
  { de: "2027-01-11", kit: "kit-capi", frase: "Uma semana com a\u00a0Capi" },
  {
    de: "2027-01-18",
    kit: "kit-primeiras-palavras",
    frase: "Vogais, sílabas e\u00a0leitura",
    enquantoEmBreve: { kit: "kit-pedagogico", frase: "Letras e números, colorindo" },
  },
  { de: "2027-01-25", kit: "kit-dino", frase: "O primeiro dia de escola do Dino\u00a0Bebê" },
  { de: "2027-02-01", kit: "kit-pedagogico", frase: "Letras e números, colorindo" },
];

export interface KitDaSemana {
  kit: AnyKit;
  frase: string;
}

/** Dia em Brasília, "2027-01-11". O Brasil não tem horário de verão: são sempre 3 horas. */
export const diaEmBrasilia = (agora: number): string => new Date(agora - 3 * 3600e3).toISOString().slice(0, 10);

/** Posição na lista da linha que vale naquele momento. */
export function linhaDaSemana(agora: number): number {
  const dia = diaEmBrasilia(agora);
  return Math.max(0, KIT_DA_SEMANA.filter((linha) => linha.de <= dia).length - 1);
}

const aVenda = (slug: string) => HOME_KITS.find((item) => item.slug === slug && isOnSale(item));

/** Kit em breve ou fora do site não vira destaque: entra o reserva da linha ou, sem ele, o primeiro kit. */
export function kitDaLinha(linha: number): KitDaSemana {
  const escolhida = KIT_DA_SEMANA[linha] ?? KIT_DA_SEMANA[0];
  for (const opcao of [escolhida, escolhida.enquantoEmBreve]) {
    const kit = opcao && aVenda(opcao.kit);
    if (kit) return { kit, frase: opcao.frase };
  }
  return { kit: HOME_KITS[0], frase: HOME_KITS[0].name };
}

/** Erros da lista. O build para se houver algum. */
export function problemasDaSemana(): string[] {
  return KIT_DA_SEMANA.flatMap(({ de, kit, enquantoEmBreve }, i) => [
    ...(HOME_KITS.some((item) => item.slug === kit) ? [] : [`kit da semana: ${kit} não existe`]),
    ...(aVenda(kit) || (enquantoEmBreve && aVenda(enquantoEmBreve.kit)) ? [] : [`kit da semana: ${kit} não está à venda e não tem reserva à venda`]),
    ...(/^\d{4}-\d\d-\d\d$/.test(de) && !Number.isNaN(Date.parse(de)) ? [] : [`kit da semana: data inválida ${de}`]),
    ...(i && de <= KIT_DA_SEMANA[i - 1].de ? [`kit da semana: ${de} fora de ordem`] : []),
  ]);
}
