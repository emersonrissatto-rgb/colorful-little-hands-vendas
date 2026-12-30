import { renderToString } from "react-dom/server";
import Sales from "./pages/Sales";

/** Prerender SSG da home: gera o HTML inicial completo (sem JS) no build. */
export function render(): string {
  return renderToString(<Sales />);
}
