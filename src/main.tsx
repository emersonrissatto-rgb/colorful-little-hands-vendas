import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { markKwaiVisit } from "./lib/campaign";
import { count } from "./lib/contagem";
import { routeFor } from "./routes";
import "./index.css";

markKwaiVisit();

const container = document.getElementById("root")!;
const app = <StrictMode>{routeFor(window.location.pathname).element}</StrictMode>;

// Em produção o build pré-renderiza a página no HTML (ver scripts/prerender.mjs):
// hidrata o markup existente. Em dev, o root vem vazio e o React monta do zero.
if (container.innerHTML.trim()) {
  hydrateRoot(container, app);
} else {
  createRoot(container).render(app);
}

count("visita");
