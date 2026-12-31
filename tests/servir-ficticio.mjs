// Abre o site com livros de mentira para olhar: node tests/servir-ficticio.mjs [quantos=13] [porta=5199]
import { fakeBook, fakeSoon, startServer } from "./ficticio.mjs";

const [count = 13, port = 5199] = process.argv.slice(2).map(Number);
const server = await startServer([...Array.from({ length: count }, (_, i) => fakeBook(i + 1)), fakeSoon], { port });
await server.listen();
console.log(`http://localhost:${port}/ com ${count} livro(s) de mentira e um em breve`);
