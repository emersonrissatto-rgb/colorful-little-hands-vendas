/** Regras dos livros novos, das historinhas e dos kits novos. Os dados ficam em novos.ts. */
import { BIBLIOTECA, BOOKS, LINE_KITS, NBSP, ageText, brl, listOf, type Ages, type Book, type Kit } from "./catalog";
import { ACTIVITY_KITS_DATA, type ActivityKitInput } from "./atividades";
import { NEW_ITEMS_DATA, newKitsData, type Group, type NewItemInput, type NewKitInput } from "./novos";

export interface NewItem extends NewItemInput {
  kind: "new";
  name: string;
  age: string;
  alt: string;
}

export interface NewKit extends NewKitInput {
  kind: "new-kit";
  name: string;
  ages: Ages;
  age: string;
  /** Livros já à venda que vêm no kit. */
  current: Book[];
  books: NewItem[];
  stories: NewItem[];
  imageAlt: string;
}

/** Um PDF só, com várias atividades (atividades.ts). */
export interface ActivityKit extends ActivityKitInput {
  kind: "activities";
  name: string;
  age: string;
  alt: string;
  imageAlt: string;
}

export type NewOffer = NewItem | NewKit | ActivityKit;

/** Palavra curta no fim ("de Escola") desce junto com a anterior. Par comprido fica solto, para caber no celular. */
const noWidow = (title: string) =>
  title.replace(/(?<=\s)(\S+) (\S+)$/, (pair, a: string, b: string) => (pair.length <= 13 ? `${a}${NBSP}${b}` : pair));

export const NEW_ITEMS: NewItem[] = NEW_ITEMS_DATA.filter((item) => item.publicado).map((item) => ({
  ...item,
  kind: "new",
  name: noWidow(item.title),
  age: ageText(item.ages),
  alt: `Capa ${item.group === "livros" ? "do livro de colorir" : "da historinha para colorir"} ${item.title}, de ${ageText(item.ages)}: ${item.coverShows}`,
}));

export const itemsOfGroup = (group: Group): NewItem[] => NEW_ITEMS.filter((item) => item.group === group);

/** "9 livros (450 desenhos) e 6 historinhas (90 páginas)" */
function contentText(books: { units: number }[], stories: { units: number }[]): string {
  const total = (items: { units: number }[]) => items.reduce((sum, item) => sum + item.units, 0);
  const parts: string[] = [];
  if (books.length) parts.push(`${books.length}${NBSP}${books.length === 1 ? "livro" : "livros"} (${total(books)}${NBSP}desenhos)`);
  if (stories.length)
    parts.push(`${stories.length}${NBSP}${stories.length === 1 ? "historinha" : "historinhas"} (${total(stories)}${NBSP}páginas)`);
  return listOf(parts);
}

/** Kit com algum produto fora do site também não aparece. */
export const NEW_KITS: NewKit[] = newKitsData(BIBLIOTECA.bookSlugs)
  .filter((kit) => kit.publicado && kit.itemSlugs.every((slug) => [...BOOKS, ...NEW_ITEMS].some((item) => item.slug === slug)))
  .map((kit) => {
    const current = BOOKS.filter((book) => kit.itemSlugs.includes(book.slug));
    const items = NEW_ITEMS.filter((item) => kit.itemSlugs.includes(item.slug));
    const all = [...current, ...items];
    const ages: Ages = [Math.min(...all.map((item) => item.ages[0])), Math.max(...all.map((item) => item.ages[1]))];
    return {
      ...kit,
      kind: "new-kit",
      name: noWidow(kit.title),
      ages,
      age: ageText(ages),
      current,
      books: items.filter((item) => item.group === "livros"),
      stories: items.filter((item) => item.group === "historinhas"),
      imageAlt: `${kit.title}: as capas ${kit.itemSlugs.length > 4 ? `dos ${kit.itemSlugs.length} PDFs` : `de ${listOf(items.map((item) => item.title))}`}, de ${ageText(ages)}`,
    };
  });

export const ACTIVITY_KITS: ActivityKit[] = ACTIVITY_KITS_DATA.filter((kit) => kit.publicado).map((kit) => {
  const alt = `Capa de ${kit.title}, ${kit.units} atividades de ${ageText(kit.ages)}: ${kit.coverShows}`;
  return { ...kit, kind: "activities", name: noWidow(kit.title), age: ageText(kit.ages), alt, imageAlt: alt };
});

/** Kit da página /ler, do vídeo do Kwai. Fora do site, a página some junto. */
export const LER_KIT = ACTIVITY_KITS.find((kit) => kit.slug === "kit-primeiras-palavras");

export const NEW_OFFERS: NewOffer[] = [...NEW_ITEMS, ...NEW_KITS, ...ACTIVITY_KITS];

/** A biblioteca grande tem destaque próprio: não entra nos "kits que trazem este livro". */
export const EXPANDIDA: NewKit | undefined = NEW_KITS.find((kit) => kit.slug === "biblioteca-expandida");

/** A coleção inteira: os livros de catalog.ts, os livros novos e as historinhas. */
export const ALL_BOOKS_COUNT = BOOKS.length + itemsOfGroup("livros").length;
export const ALL_STORIES_COUNT = itemsOfGroup("historinhas").length;
/** "16 livros e 6 historinhas" */
export const COLLECTION_TEXT = listOf([
  `${ALL_BOOKS_COUNT}${NBSP}livros`,
  ...(ALL_STORIES_COUNT ? [`${ALL_STORIES_COUNT}${NBSP}${ALL_STORIES_COUNT === 1 ? "historinha" : "historinhas"}`] : []),
]);

/** Kits da home, sem as bibliotecas, dos menores para os maiores. */
export type AnyKit = Kit | NewKit | ActivityKit;
export const HOME_KITS: AnyKit[] = [
  ...LINE_KITS,
  ...[...NEW_KITS.filter((kit) => kit.slug !== "biblioteca-expandida"), ...ACTIVITY_KITS].sort((a, b) => a.priceCents - b.priceCents),
];

/** À venda só com o link do próprio produto na Kiwify. */
export const isOnSale = (offer: { checkoutUrl: string }): boolean => offer.checkoutUrl !== "";

/** "50 desenhos", "15 páginas", "100 atividades" ou o conteúdo do kit. */
export function unitsText(offer: NewOffer): string {
  if (offer.kind === "activities") return `${offer.units}${NBSP}atividades`;
  if (offer.kind === "new") return `${offer.units} ${offer.group === "livros" ? "desenhos" : "páginas"}`;
  return contentText([...offer.current.map((book) => ({ units: book.drawings })), ...offer.books], offer.stories);
}

/** Tudo o que vem no kit, na ordem da página. */
export const itemsOfKit = (kit: NewKit): (Book | NewItem)[] => [...kit.current, ...kit.books, ...kit.stories];

/** Soma real dos avulsos, em centavos. Só entra o que tem venda avulsa. */
export const newSinglesCents = (kit: NewKit): number =>
  itemsOfKit(kit).reduce((sum, item) => sum + (isOnSale(item) ? item.priceCents : 0), 0);

/** O que vem no kit e não é vendido avulso: fica fora da soma até ter link de compra. */
export const notSoldAlone = (kit: NewKit): string[] => itemsOfKit(kit).filter((item) => !isOnSale(item)).map((item) => item.title);

/** O menor kit à venda que traz um produto sem venda avulsa. */
export const onlyInKit = (offer: NewOffer): NewKit | undefined =>
  offer.kind === "new" && !isOnSale(offer) ? kitsWith(offer.slug).find(isOnSale) : undefined;

/** "Em breve" de verdade: sem link próprio e sem kit à venda que o traga. */
export const isSoon = (offer: NewOffer): boolean => !isOnSale(offer) && !onlyInKit(offer);

/** Kits novos que trazem o produto, do menor para o maior. */
export const kitsWith = (slug: string): NewKit[] =>
  NEW_KITS.filter((kit) => kit !== EXPANDIDA && kit.itemSlugs.includes(slug)).sort((a, b) => a.itemSlugs.length - b.itemSlugs.length);

export const expandidaLinkText = EXPANDIDA
  ? `${EXPANDIDA.title}: ${EXPANDIDA.itemSlugs.length} PDFs por ${brl(EXPANDIDA.priceCents)}${isOnSale(EXPANDIDA) ? "" : ", em breve"}`
  : "";

export interface GroupPage {
  slug: Group;
  /** Nome no menu, no rodapé e nas migalhas. */
  name: string;
  title: string;
  metaTitle: string;
  lead: string;
  metaDescription: string;
  kits: NewKit[];
}

const count = (group: Group) => itemsOfGroup(group).length;
const agesOf = (group: Group) => {
  const items = itemsOfGroup(group);
  return ageText([Math.min(...items.map((item) => item.ages[0])), Math.max(...items.map((item) => item.ages[1]))]);
};
const kitsWithGroup = (group: Group) =>
  NEW_KITS.filter((kit) => kit !== EXPANDIDA && (group === "livros" ? kit.books : kit.stories).length > 0);

export const GROUP_PAGES: GroupPage[] = (
  [
    {
      slug: "livros",
      name: "Livros novos",
      title: "Livros novos para colorir",
      metaTitle: "Livros novos para colorir em PDF | Colorful Little Hands",
      lead: `São ${count("livros")} livros com 50 desenhos grandes de traço grosso, em PDF A4, para crianças de ${agesOf("livros").replace(/ /g, NBSP)}.`,
      metaDescription: `Conheça os ${count("livros")} livros novos da Colorful Little Hands: Capi, monstrinhos, vaquinha, dino, oceano, dragãozinho e espaço. 50 desenhos em PDF A4 cada.`,
    },
    {
      slug: "historinhas",
      name: "Historinhas",
      title: "Historinhas para ler e\u00a0colorir",
      metaTitle: "Historinhas para ler e colorir em PDF | Colorful Little Hands",
      lead: `São ${count("historinhas")} histórias com 15 páginas, frases curtas e desenhos grandes, em PDF A4, para crianças de ${agesOf("historinhas").replace(/ /g, NBSP)}.`,
      metaDescription: `${count("historinhas")} historinhas para ler e colorir com a Capi, o Lote, a Turma Squish, os Carrinhos Heróis, o Beto e o Dino Bebê. 15 páginas em PDF A4 cada uma.`,
    },
  ] as const
)
  .filter((page) => count(page.slug) > 0)
  .map((page) => ({ ...page, kits: kitsWithGroup(page.slug) }));

export const groupPageOf = (item: NewItem): GroupPage => GROUP_PAGES.find((page) => page.slug === item.group)!;
