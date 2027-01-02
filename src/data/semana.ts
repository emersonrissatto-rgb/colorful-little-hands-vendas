/**
 * Kit da semana, em destaque na home. Só esta lista decide o kit, a frase e o dia
 * da troca. Cada linha vale do dia `de` até a véspera da linha seguinte; a última
 * vale até alguém acrescentar outra. Antes da primeira data, aparece a primeira.
 *
 * Trocar na mão: mudar o `kit` e a `frase` da linha e publicar. A virada na data
 * marcada acontece sozinha, à meia-noite de Brasília, sem publicar de novo.
 */
import { HOME_KITS, isOnSale, type AnyKit } from "./lancamentos";

export const KIT_DA_SEMANA = [
  { de: "2027-01-02", kit: "kit-personagens", frase: "Férias sem\u00a0tela" },
  { de: "2027-01-11", kit: "kit-capi", frase: "Uma semana com a\u00a0Capi" },
  { de: "2027-01-18", kit: "kit-pedagogico", frase: "Letras e números, colorindo" },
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

/** Kit fora do site ou em breve não vira destaque: fica o primeiro kit à venda, sem frase própria. */
export function kitDaLinha(linha: number): KitDaSemana {
  const { kit: slug, frase } = KIT_DA_SEMANA[linha] ?? KIT_DA_SEMANA[0];
  const kit = HOME_KITS.find((item) => item.slug === slug && isOnSale(item));
  return kit ? { kit, frase } : { kit: HOME_KITS[0], frase: HOME_KITS[0].name };
}

/** Erros da lista. O build para se houver algum. */
export function problemasDaSemana(): string[] {
  return KIT_DA_SEMANA.flatMap(({ de, kit }, i) => [
    ...(HOME_KITS.some((item) => item.slug === kit && isOnSale(item)) ? [] : [`kit da semana: ${kit} não existe ou não está à venda`]),
    ...(/^\d{4}-\d\d-\d\d$/.test(de) && !Number.isNaN(Date.parse(de)) ? [] : [`kit da semana: data inválida ${de}`]),
    ...(i && de <= KIT_DA_SEMANA[i - 1].de ? [`kit da semana: ${de} fora de ordem`] : []),
  ]);
}
