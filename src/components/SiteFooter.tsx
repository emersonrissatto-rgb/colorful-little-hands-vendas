import { KITS } from "../data/catalog";
import { INSTAGRAM, SALES } from "../data/sales";
import { openCookiePreferences } from "../lib/consent";
import BrandLogo from "./BrandLogo";
import SiteLink from "./SiteLink";

export default function SiteFooter() {
  return (
    <footer className="clh-footer">
      <div className="clh-wrap">
        <BrandLogo />
        <div>
          <ul className="clh-footer-links">
            {KITS.map((kit) => (
              <li key={kit.slug}>
                <SiteLink href={`/${kit.slug}`}>{kit.name}</SiteLink>
              </li>
            ))}
            <li>
              <SiteLink href="/amostra-gratis">Amostra grátis</SiteLink>
            </li>
          </ul>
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
