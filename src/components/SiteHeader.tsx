import { useEffect, useRef } from "react";
import { ChevronDown, Menu } from "lucide-react";
import { BIBLIOTECA, LINES, booksOfLine, brl, kitOfLine } from "../data/catalog";
import { EXPANDIDA, GROUP_PAGES, HOME_KITS, NEW_KITS, itemsOfGroup } from "../data/lancamentos";
import BrandLogo from "./BrandLogo";
import SiteLink from "./SiteLink";

/**
 * Topo de todas as páginas, montado pelas linhas do catálogo. No computador,
 * links diretos; no celular e no tablet, o botão Menu abre a lista com kits e
 * livros. É um <details>: abre pelo teclado e sem JavaScript.
 */
export default function SiteHeader({ home = false, current }: { home?: boolean; current?: string }) {
  const base = home ? "" : "/";
  const sample = home ? "#amostra" : "/amostra-gratis";
  const menu = useRef<HTMLDetailsElement>(null);
  const here = (slug?: string) => (slug && slug === current ? "page" : undefined);

  // Fecha com Esc, com toque fora e ao escolher uma âncora da própria página.
  useEffect(() => {
    const close = () => menu.current?.removeAttribute("open");
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || !menu.current?.open) return;
      close();
      menu.current.querySelector("summary")?.focus();
    };
    const onPointer = (event: Event) => {
      if (!menu.current?.contains(event.target as Node)) close();
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("focusin", onPointer);
    window.addEventListener("hashchange", close);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("focusin", onPointer);
      window.removeEventListener("hashchange", close);
    };
  }, []);

  return (
    <header className="clh-header">
      <div className="clh-wrap">
        <SiteLink href="/" aria-label="Colorful Little Hands, página inicial">
          <BrandLogo />
        </SiteLink>
        <nav aria-label="Principal" className="clh-nav">
          <SiteLink href={`${base}#kits`}>Kits</SiteLink>
          {GROUP_PAGES.map((page) => (
            <SiteLink key={page.slug} href={`/${page.slug}`} aria-current={here(page.slug)}>
              {page.name}
            </SiteLink>
          ))}
          <SiteLink href={`${base}#bibliotecas`}>Bibliotecas</SiteLink>
          <SiteLink href={`${base}#livros`}>Todos os livros</SiteLink>
          <SiteLink href={`${base}#duvidas`}>Dúvidas</SiteLink>
        </nav>
        <SiteLink href={sample} className="clh-header-cta">
          Amostra grátis
        </SiteLink>

        <details ref={menu} className="clh-menu">
          <summary>
            <Menu size={24} aria-hidden />
            Menu
          </summary>
          <nav aria-label="Menu" onClick={(event) => (event.target as Element).closest("a") && menu.current?.removeAttribute("open")}>
            {LINES.map((line) => {
              const kit = kitOfLine(line);
              const books = booksOfLine(line);
              return (
                <div key={line.slug}>
                  {kit && (
                    <SiteLink href={`/${kit.slug}`} aria-current={here(kit.slug)} className="clh-menu-kit">
                      {kit.name}
                      <span>
                        {kit.bookSlugs.length} livros, {brl(kit.priceCents)}
                      </span>
                    </SiteLink>
                  )}
                  {books.length > 0 && (
                    <details className="clh-menu-books">
                      <summary>
                        {line.title}
                        <ChevronDown size={20} aria-hidden />
                      </summary>
                      <ul>
                        {books.map((book) => (
                          <li key={book.slug}>
                            <SiteLink href={`/${book.slug}`} aria-current={here(book.slug)}>
                              {book.name}
                            </SiteLink>
                          </li>
                        ))}
                      </ul>
                    </details>
                  )}
                </div>
              );
            })}
            {NEW_KITS.length > 0 && (
              <details className="clh-menu-books">
                <summary>
                  Mais kits
                  <ChevronDown size={20} aria-hidden />
                </summary>
                <ul>
                  {HOME_KITS.filter((kit) => kit.kind === "new-kit").map((kit) => (
                    <li key={kit.slug}>
                      <SiteLink href={`/${kit.slug}`} aria-current={here(kit.slug)}>
                        {kit.name}
                      </SiteLink>
                    </li>
                  ))}
                </ul>
              </details>
            )}
            {GROUP_PAGES.map((page) => (
              <SiteLink key={page.slug} href={`/${page.slug}`} aria-current={here(page.slug)} className="clh-menu-kit">
                {page.name}
                <span>{itemsOfGroup(page.slug).length} títulos</span>
              </SiteLink>
            ))}
            <SiteLink href={`/${BIBLIOTECA.slug}`} aria-current={here(BIBLIOTECA.slug)} className="clh-menu-kit">
              {BIBLIOTECA.name}
              <span>
                {BIBLIOTECA.bookSlugs.length} livros, {brl(BIBLIOTECA.priceCents)}
              </span>
            </SiteLink>
            {EXPANDIDA && (
              <SiteLink href={`/${EXPANDIDA.slug}`} aria-current={here(EXPANDIDA.slug)} className="clh-menu-kit">
                Biblioteca Expandida
                <span>
                  {EXPANDIDA.itemSlugs.length} PDFs, {brl(EXPANDIDA.priceCents)}
                </span>
              </SiteLink>
            )}
            <SiteLink href={`${base}#livros`}>Todos os livros</SiteLink>
            <SiteLink href={sample}>Amostra grátis</SiteLink>
            <SiteLink href={`${base}#duvidas`}>Dúvidas</SiteLink>
          </nav>
        </details>
      </div>
    </header>
  );
}
