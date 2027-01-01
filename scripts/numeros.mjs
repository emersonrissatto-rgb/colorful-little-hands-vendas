/**
 * npm run numeros: totais por dia e origem, direto da base da Cloudflare.
 *   npm run numeros -- 30          últimos 30 dias (padrão: 7)
 *   npm run numeros -- --local     base do wrangler dev
 *   npm run numeros -- --testes    só as visitas de teste (utm_source=teste)
 */
import { execSync } from "node:child_process";

const args = process.argv.slice(2);
const days = Math.min(Math.max(Number(args.find((arg) => /^\d+$/.test(arg)) ?? 7), 1), 400);
const where = args.includes("--local") ? "--local" : "--remote";
const filter = args.includes("--testes") ? "origem = 'teste'" : "origem <> 'teste'";
const sql = `SELECT dia, evento, pagina, origem, aparelho, oferta, total FROM totais WHERE ${filter} AND dia > date('now', '-3 hours', '-${days} days') ORDER BY dia DESC`;

let rows;
try {
  const out = execSync(`npx wrangler d1 execute colorful-contagem ${where} --json --command "${sql}"`, {
    encoding: "utf8",
    stdio: ["ignore", "pipe", "pipe"],
  });
  rows = JSON.parse(out.slice(out.indexOf("[")))[0].results;
} catch (error) {
  console.error("Não deu para ler os números. Confira o acesso com: npx wrangler login\n");
  console.error(String(error.stdout || error.stderr || error.message).slice(0, 800));
  process.exit(1);
}

/** Soma as linhas que têm a mesma chave. */
function group(list, keyOf) {
  const groups = new Map();
  for (const row of list) {
    const key = keyOf(row);
    const sum = groups.get(key) ?? { visita: 0, celular: 0, amostra: 0, checkout: 0 };
    sum[row.evento] += row.total;
    if (row.evento === "visita" && row.aparelho === "celular") sum.celular += row.total;
    groups.set(key, sum);
  }
  return [...groups];
}

const columns = (sum) => ({ Visitas: sum.visita, "No celular": sum.celular, "Amostras pedidas": sum.amostra, "Cliques em comprar": sum.checkout });
const byVisits = ([, a], [, b]) => b.visita - a.visita || b.checkout - a.checkout;

if (!rows.length) {
  console.log(`Nada contado nos últimos ${days} dias.`);
} else {
  console.log(`\nPor dia e origem, últimos ${days} dias (horário de Brasília)`);
  console.table(
    group(rows, (row) => `${row.dia}|${row.origem}`)
      .sort((a, b) => b[0].slice(0, 10).localeCompare(a[0].slice(0, 10)) || byVisits(a, b))
      .map(([key, sum]) => ({ Dia: key.split("|")[0], Origem: key.split("|")[1], ...columns(sum) })),
  );
  console.log("\nPor página");
  console.table(
    group(rows, (row) => row.pagina)
      .sort(byVisits)
      .map(([page, sum]) => ({ Página: `/${page}`, ...columns(sum) })),
  );
  const clicks = rows.filter((row) => row.evento === "checkout");
  if (clicks.length) {
    console.log("\nCliques em comprar, por oferta");
    console.table(
      group(clicks, (row) => row.oferta)
        .sort(byVisits)
        .map(([offer, sum]) => ({ Oferta: offer, Cliques: sum.checkout })),
    );
  }
}
