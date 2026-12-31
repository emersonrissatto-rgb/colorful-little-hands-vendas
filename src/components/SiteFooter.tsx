import { SALES } from "../data/sales";
import { openCookiePreferences } from "../lib/consent";
import BrandLogo from "./BrandLogo";

export default function SiteFooter() {
  return (
    <footer className="clh-footer">
      <div className="clh-wrap">
        <BrandLogo />
        <div>
          <p>{SALES.footerNote}</p>
          <ul className="clh-footer-links">
            <li>
              <a href="/privacidade">Política de privacidade</a>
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
