import { renderToString } from "react-dom/server";
import { SITE_URL } from "./data/sales";
import NotFound from "./pages/NotFound";
import { ROUTES } from "./routes";
import { expectedArt, validateCatalog } from "./data/validate";
import { BOOKS, KITS, LINES, plain } from "./data/catalog";
import { ACTIVITY_KITS, COLLECTION_TEXT, GROUP_PAGES, NEW_ITEMS, NEW_KITS, itemsOfGroup, itemsOfKit, unitsText } from "./data/lancamentos";

/** Problemas do catálogo. O build para se houver algum. */
export function catalogProblems(hasFile: (path: string) => boolean, art: Record<string, string>): string[] {
  return validateCatalog({ hasFile, art, paths: [...ROUTES.map((route) => route.path), "index", "404"] });
}

/** Dados que scripts/gerar-artes.py usa para montar capas de kits e imagens de compartilhamento. */
export function artData() {
  const etiqueta = (text: string) => `${plain(text)} em PDF A4`;
  return {
    lines: LINES,
    books: BOOKS,
    kits: KITS,
    content: expectedArt(),
    /** Capas que entram na imagem da home, além de `books`. */
    colecao: { etiqueta: `${plain(COLLECTION_TEXT)} em PDF`, capas: NEW_ITEMS },
    novos: [
      ...NEW_ITEMS.map((item) => ({ slug: item.slug, name: item.name, etiqueta: etiqueta(unitsText(item)), capas: [item] })),
      ...GROUP_PAGES.map((page) => {
        const items = itemsOfGroup(page.slug);
        return { slug: page.slug, name: page.title, etiqueta: etiqueta(`${items.length} ${page.name.toLowerCase()}`), capas: items };
      }),
      ...NEW_KITS.map((kit) => ({
        slug: kit.slug,
        name: kit.name,
        etiqueta: `${kit.itemSlugs.length} PDFs em A4`,
        capas: itemsOfKit(kit),
        image: kit.image,
      })),
      ...ACTIVITY_KITS.map((kit) => ({ slug: kit.slug, name: kit.name, etiqueta: etiqueta(unitsText(kit)), capas: [kit], image: kit.image, titulo: kit.artTitle })),
    ],
  };
}

/** Prerender SSG: o HTML inicial completo (sem JS) de cada página, no build. */
export function renderPages() {
  return ROUTES.map(({ element, path, image, ...meta }) => ({
    ...meta,
    path,
    url: `${SITE_URL}${path}`,
    image: `${SITE_URL}${image}`,
    html: renderToString(element),
  }));
}

export function renderNotFound(): string {
  return renderToString(<NotFound />);
}
