import BrandLogo from "../components/BrandLogo";
import "../styles/clh-tokens.css";

export default function NotFound() {
  return (
    <main className="clh-page clh-404">
      <BrandLogo />
      <h1 className="clh-heading">Esta página não&nbsp;existe</h1>
      <p className="clh-lead">O endereço pode ter mudado. Os desenhos continuam na página inicial.</p>
      <a href="/" className="clh-btn clh-btn-primary">
        Ir para a página inicial
      </a>
      <a href="/#livros" className="clh-btn clh-btn-secondary">
        Ver todos os livros
      </a>
    </main>
  );
}
