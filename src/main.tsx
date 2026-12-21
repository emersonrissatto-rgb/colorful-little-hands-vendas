import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import Sales from "./pages/Sales";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Sales />
  </StrictMode>
);
