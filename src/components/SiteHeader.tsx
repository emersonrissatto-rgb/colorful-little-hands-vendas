import BrandLogo from "./BrandLogo";
import SiteLink from "./SiteLink";

/** Topo de todas as páginas. Na home, os links são âncoras da própria página. */
export default function SiteHeader({ home = false }: { home?: boolean }) {
  const base = home ? "" : "/";
  return (
    <header className="clh-header">
      <div className="clh-wrap">
        <SiteLink href="/" aria-label="Colorful Little Hands, página inicial">
          <BrandLogo />
        </SiteLink>
        <nav aria-label="Principal">
          <SiteLink href={`${base}#kits`}>Kits</SiteLink>
          <SiteLink href={`${base}#livros`}>Livros</SiteLink>
          <SiteLink href={`${base}#duvidas`}>Dúvidas</SiteLink>
        </nav>
        <SiteLink href={home ? "#amostra" : "/amostra-gratis"} className="clh-header-cta">
          Amostra grátis
        </SiteLink>
      </div>
    </header>
  );
}
