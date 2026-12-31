// Entrega o catálogo para scripts/gerar-artes.py (dist-server/catalogo.json).
import { writeFileSync } from "node:fs";

const { artData } = await import(new URL("../dist-server/entry-server.js", import.meta.url).href);
writeFileSync(new URL("../dist-server/catalogo.json", import.meta.url), JSON.stringify(artData()), "utf8");
