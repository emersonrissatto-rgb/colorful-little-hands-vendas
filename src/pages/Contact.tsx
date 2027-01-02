import CookieNotice from "../components/CookieNotice";
import SiteFooter from "../components/SiteFooter";
import SiteHeader from "../components/SiteHeader";
import { ContactHelp } from "../components/contato";
import "../styles/clh-tokens.css";

export default function Contact() {
  return (
    <div className="clh-page">
      <a href="#conteudo" className="clh-skip">
        Pular para o conteúdo
      </a>
      <CookieNotice />
      <SiteHeader />
      <main id="conteudo" tabIndex={-1}>
        <ContactHelp page />
      </main>
      <SiteFooter />
    </div>
  );
}
