import { renderToString } from "react-dom/server";
import { SITE_URL } from "./data/sales";
import NotFound from "./pages/NotFound";
import { ROUTES } from "./routes";
import { expectedArt, validateCatalog } from "./data/validate";
import { BOOKS, KITS, LINES } from "./data/catalog";

/** Problemas do catálogo. O build para se houver algum. */
export function catalogProblems(hasFile: (path: string) => boolean, art: Record<string, string>): string[] {
  return validateCatalog({ hasFile, art, paths: [...ROUTES.map((route) => route.path), "index", "404"] });
}

/** Dados que scripts/gerar-artes.py usa para montar capas de kits e imagens de compartilhamento. */
export function artData() {
  return { lines: LINES, books: BOOKS, kits: KITS, content: expectedArt() };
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
