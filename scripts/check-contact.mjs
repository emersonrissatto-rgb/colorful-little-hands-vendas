import { readFileSync } from "node:fs";

// A página de privacidade não pode ir ao ar sem um contato para os pedidos da LGPD.
if (readFileSync("dist/privacidade.html", "utf8").includes("data-falta-contato")) {
  console.error("Publicação parada: falta o contato de privacidade. Preencha PRIVACY_CONTACT em src/data/privacy.ts.");
  process.exit(1);
}
