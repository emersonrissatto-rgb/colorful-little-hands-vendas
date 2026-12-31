import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import Privacy from "./pages/Privacy";
import Sales from "./pages/Sales";
import "./index.css";

const container = document.getElementById("root")!;
const isPrivacy = /^\/privacidade(\.html)?\/?$/.test(window.location.pathname);
const app = (
  <StrictMode>
    {isPrivacy ? <Privacy /> : <Sales />}
  </StrictMode>
);

// Em produção o build pré-renderiza a página no HTML (ver scripts/prerender.mjs):
// hidrata o markup existente. Em dev, o root vem vazio e o React monta do zero.
if (container.innerHTML.trim()) {
  hydrateRoot(container, app);
} else {
  createRoot(container).render(app);
}
