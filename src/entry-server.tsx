import { renderToString } from "react-dom/server";
import { SITE_URL } from "./data/sales";
import NotFound from "./pages/NotFound";
import { ROUTES } from "./routes";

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
