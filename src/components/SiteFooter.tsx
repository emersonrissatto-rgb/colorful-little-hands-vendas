import { BIBLIOTECA, LINES, booksOfLine, kitOfLine } from "../data/catalog";
import { EXPANDIDA, GROUP_PAGES, HOME_KITS, NEW_KITS } from "../data/lancamentos";
import { INSTAGRAM, SALES } from "../data/sales";
import { openCookiePreferences } from "../lib/consent";
import BrandLogo from "./BrandLogo";
import SiteLink from "./SiteLink";

/** `minimal`: sem a lista de livros, para página com uma oferta só. */
export default function SiteFooter({ minimal = false }: { minimal?: boolean }) {
  return (
    <footer className="clh-footer">
      <div className="clh-wrap">
        <BrandLogo />
        {!minimal && (
          <nav aria-label="Rodapé" className="clh-footer-map">
            {LINES.map((line) => {
              const kit = kitOfLine(line);
              return (
                <div key={line.slug}>
                  <h2>{line.name}</h2>
                  <ul>
                    {kit && (
                      <li>
                        <SiteLink href={`/${kit.slug}`}>{kit.name}</SiteLink>
                      </li>
                    )}
                    {booksOfLine(line).map((book) => (
                      <li key={book.slug}>
                        <SiteLink href={`/${book.slug}`}>{book.name}</SiteLink>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
            {NEW_KITS.length > 0 && (
              <div>
                <h2>Mais kits</h2>
                <ul>
                  {HOME_KITS.filter((kit) => kit.kind === "new-kit").map((kit) => (
                    <li key={kit.slug}>
                      <SiteLink href={`/${kit.slug}`}>{kit.name}</SiteLink>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <div>
              <h2>Loja</h2>
              <ul>
                <li>
                  <SiteLink href={`/${BIBLIOTECA.slug}`}>{BIBLIOTECA.name}</SiteLink>
                </li>
                {EXPANDIDA && (
                  <li>
                    <SiteLink href={`/${EXPANDIDA.slug}`}>{EXPANDIDA.name}</SiteLink>
                  </li>
                )}
                <li>
                  <SiteLink href="/#livros">Todos os livros</SiteLink>
                </li>
                {GROUP_PAGES.map((page) => (
                  <li key={page.slug}>
                    <SiteLink href={`/${page.slug}`}>{page.name}</SiteLink>
                  </li>
                ))}
                <li>
                  <SiteLink href="/amostra-gratis">Amostra grátis</SiteLink>
                </li>
                <li>
                  <SiteLink href="/#duvidas">Dúvidas</SiteLink>
                </li>
              </ul>
            </div>
          </nav>
        )}
        <div className="clh-footer-legal">
          <p>{SALES.footerNote}</p>
          <p>{SALES.footerLicense}</p>
          <ul className="clh-footer-links">
            <li>
              <a href={INSTAGRAM.href}>Contato: Instagram {INSTAGRAM.label}</a>
            </li>
            <li>
              <SiteLink href="/privacidade">Política de privacidade</SiteLink>
            </li>
            <li>
              <button type="button" onClick={openCookiePreferences}>
                Preferências de cookies
              </button>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
