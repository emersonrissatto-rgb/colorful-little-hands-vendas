/**
 * Conferência do catálogo, feita no build (scripts/prerender.mjs). Devolve a
 * lista de problemas em português; com qualquer um, o site não é gerado.
 */
import {
  BIBLIOTECA,
  BONUS,
  BOOKS,
  KITS,
  KIT_PEDAGOGICO,
  LINES,
  OFFERS,
  SAMPLE_PAGES,
  SOON_BOOKS,
  booksOf,
  brl,
  drawingsOf,
  includesOffer,
  plain,
  singlesCents,
  type Book,
  type Offer,
} from "./catalog";
import { ACTIVITY_KITS, GROUP_PAGES, NEW_ITEMS, NEW_KITS, NEW_OFFERS, itemsOfGroup, itemsOfKit, newSinglesCents } from "./lancamentos";
import { problemasDaSemana } from "./semana";

/** Última página do PDF da amostra: os livros e os preços impressos nela. */
const samplePdf = [...booksOf(KIT_PEDAGOGICO), KIT_PEDAGOGICO].map((offer) => `${offer.slug} ${offer.priceCents}`).join("+");

/** O que está escrito e desenhado em cada arte pronta. gerar-artes.py grava em artes.json. */
export function expectedArt(): Record<string, string> {
  const slugs = (books: Book[]) => books.map((book) => book.slug).sort().join("+");
  const content = (offer: Offer) =>
    offer.kind === "kit" ? `${slugs(booksOf(offer))} ${drawingsOf(offer)}` : `${offer.slug} ${offer.drawings}`;
  return Object.fromEntries([
    ["pdf/amostra", samplePdf],
    ["og/home", [...BOOKS, ...NEW_ITEMS].map((item) => item.slug).sort().join("+")],
    ...OFFERS.map((offer) => [`og/${offer.slug}`, content(offer)]),
    ...KITS.map((kit) => [`vendas/${kit.slug}`, content(kit)]),
    ...NEW_ITEMS.map((item) => [`og/${item.slug}`, `${item.slug} ${item.units}`]),
    ...GROUP_PAGES.map((page) => [`og/${page.slug}`, itemsOfGroup(page.slug).map((item) => item.slug).join("+")]),
    ...ACTIVITY_KITS.flatMap((kit) => ["og", "vendas"].map((type) => [`${type}/${kit.slug}`, `${kit.slug} ${kit.units}`])),
    ...NEW_KITS.flatMap((kit) => ["og", "vendas"].map((type) => [`${type}/${kit.slug}`, itemsOfKit(kit).map((item) => item.slug).join("+")])),
  ]);
}

export function validateCatalog({
  hasFile,
  art,
  paths,
}: {
  /** Existe em public/? Recebe "/images/...". */
  hasFile: (path: string) => boolean;
  /** Conteúdo de src/data/artes.json. */
  art: Record<string, string>;
  /** Endereços de todas as páginas do site. */
  paths: string[];
}): string[] {
  const problems: string[] = [];
  const check = (ok: boolean, message: string) => ok || problems.push(message);
  const repeated = (values: string[]) => [...new Set(values.filter((value, i) => values.indexOf(value) !== i))];

  for (const slug of repeated([...paths, ...SOON_BOOKS.map((book) => book.slug), ...LINES.map((line) => line.slug)]))
    problems.push(`endereço repetido: ${slug}`);
  for (const url of repeated([...OFFERS, ...NEW_OFFERS].map((offer) => offer.checkoutUrl).filter(Boolean))) problems.push(`checkout repetido: ${url}`);

  const images = new Map<string, string>();
  const need = (owner: string, ...paths: string[]) => paths.forEach((path) => images.set(path, owner));
  need("amostra", ...SAMPLE_PAGES.map((page) => page.src), "/images/og/home.jpg", "/images/og/amostra-gratis.jpg");

  for (const book of [...BOOKS, ...SOON_BOOKS]) {
    check(LINES.some((line) => line.slug === book.line), `${book.slug}: linha "${book.line}" não existe em LINES`);
    check(book.ages[0] > 0 && book.ages[0] <= book.ages[1], `${book.slug}: idade incoerente`);
    need(book.slug, ...["480.webp", "720.webp", "480.jpg", "720.jpg"].map((end) => `${book.cover}-${end}`));
  }

  for (const offer of OFFERS) {
    const { slug } = offer;
    check(/^[a-z0-9-]+$/.test(slug), `${slug}: endereço só pode ter letras minúsculas, números e hífen`);
    check(/^https:\/\/pay\.kiwify\.com\.br\/[A-Za-z0-9]+$/.test(offer.checkoutUrl), `${slug}: link da Kiwify inválido`);
    check(Number.isInteger(offer.priceCents) && offer.priceCents > 0, `${slug}: preço inválido (use centavos)`);
    need(slug, `/images/og/${slug}.jpg`);

    // Número escrito à mão no texto tem de bater com o catálogo.
    const text = plain(`${offer.body} ${offer.metaDescription}`);
    for (const [, count] of text.matchAll(/(\d+) desenhos/g))
      check(Number(count) === drawingsOf(offer), `${slug}: o texto diz ${count} desenhos e são ${drawingsOf(offer)}`);
    for (const [price] of text.matchAll(/R\$ [\d.]+,\d\d/g))
      check(price === plain(brl(offer.priceCents)), `${slug}: o texto diz ${price} e o preço é ${plain(brl(offer.priceCents))}`);
    check(!/[{}]/.test(text), `${slug}: marcador desconhecido entre chaves no texto`);
  }

  for (const book of BOOKS) {
    check(Number.isInteger(book.drawings) && book.drawings > 0, `${book.slug}: quantidade de desenhos inválida`);
    check(book.pages.length > 0, `${book.slug}: falta pelo menos uma página de dentro`);
    need(book.slug, ...book.pages.map((page) => page.src));
  }

  for (const kit of KITS) {
    need(kit.slug, `${kit.image}-560.webp`, `${kit.image}-1080.webp`);
    if (kit.inside) need(kit.slug, `${kit.inside.image}-560.webp`, `${kit.inside.image}-1080.webp`);
    for (const slug of kit.bookSlugs)
      check(BOOKS.some((book) => book.slug === slug), `${kit.slug}: o livro "${slug}" não existe ou não está à venda`);
    for (const slug of repeated(kit.bookSlugs)) problems.push(`${kit.slug}: livro repetido: ${slug}`);
    check(kit.bookSlugs.length > 1, `${kit.slug}: kit precisa de 2 livros ou mais`);
    check(kit.priceCents < singlesCents(kit), `${kit.slug}: preço não é menor que a soma dos avulsos`);
    for (const offer of OFFERS) {
      if (offer !== kit && includesOffer(kit, offer))
        check(kit.priceCents > offer.priceCents, `${kit.slug}: custa o mesmo ou menos que ${offer.slug}, que vem dentro dele`);
    }
  }

  // Livros novos: link vazio é "Em breve"; com link, as mesmas regras dos outros.
  for (const offer of NEW_OFFERS) {
    const { slug } = offer;
    check(/^[a-z0-9-]+$/.test(slug), `${slug}: endereço só pode ter letras minúsculas, números e hífen`);
    check(
      offer.checkoutUrl === "" || /^https:\/\/pay\.kiwify\.com\.br\/[A-Za-z0-9]+$/.test(offer.checkoutUrl),
      `${slug}: link da Kiwify inválido`,
    );
    check(Number.isInteger(offer.priceCents) && offer.priceCents > 0, `${slug}: preço inválido (use centavos)`);
    need(slug, `/images/og/${slug}.jpg`);
  }
  for (const page of GROUP_PAGES) need(page.slug, `/images/og/${page.slug}.jpg`);
  for (const item of NEW_ITEMS) {
    check(item.ages[0] > 0 && item.ages[0] <= item.ages[1], `${item.slug}: idade incoerente`);
    for (const [, count] of `${item.body} ${item.metaDescription}`.matchAll(/(\d+) (?:desenhos|páginas)/g))
      check(Number(count) === item.units, `${item.slug}: o texto diz ${count} e são ${item.units}`);
    need(item.slug, ...(item.pages ?? []).map((page) => page.src));
    need(item.slug, ...["480.webp", "720.webp", "480.jpg", "720.jpg"].map((end) => `${item.cover}-${end}`));
  }
  for (const kit of NEW_KITS) {
    need(kit.slug, `${kit.image}-560.webp`, `${kit.image}-1080.webp`);
    for (const slug of repeated(kit.itemSlugs)) problems.push(`${kit.slug}: livro repetido: ${slug}`);
    check(kit.priceCents < newSinglesCents(kit), `${kit.slug}: preço não é menor que a soma dos avulsos`);
  }
  for (const kit of ACTIVITY_KITS) {
    need(kit.slug, `${kit.image}-560.webp`, `${kit.image}-1080.webp`, ...kit.pages.map((page) => page.src));
    need(kit.slug, ...["480.webp", "720.webp", "480.jpg", "720.jpg"].map((end) => `${kit.cover}-${end}`));
    for (const [, count] of `${kit.body} ${kit.metaDescription}`.matchAll(/(\d+) atividades/g))
      check(Number(count) === kit.units, `${kit.slug}: o texto diz ${count} e são ${kit.units}`);
    const last = kit.content.reduce((end, part) => (part.from === end + 1 && part.to >= part.from ? part.to : NaN), 0);
    check(last === kit.units, `${kit.slug}: as partes não somam ${kit.units} atividades`);
  }
  for (const line of LINES)
    check(!line.kitSlug || KITS.some((kit) => kit.slug === line.kitSlug && kit !== BIBLIOTECA), `linha ${line.slug}: kit "${line.kitSlug}" não existe`);

  need("presente do 8º dia", ...BONUS.images);
  for (const [path, owner] of images) check(hasFile(path), `${owner}: imagem faltando: public${path}`);

  for (const [name, content] of Object.entries(expectedArt()))
    check(
      art[name] === content,
      `arte desatualizada: ${name} (rode npm run artes; as do dono, ver README)`,
    );
  problems.push(...problemasDaSemana());
  return problems;
}
