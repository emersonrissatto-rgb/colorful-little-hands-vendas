import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { SALES } from "../data/sales";
import { startAnalytics, stopAnalytics, trackPageView, type PageView } from "../lib/analytics";
import SiteLink from "./SiteLink";
import { CONSENT_KEY, onOpenCookiePreferences, readChoice, saveChoice, type CookieChoice } from "../lib/consent";

/**
 * Aviso de cookies e única porta de entrada da medição: Google e Meta só
 * carregam daqui, depois do aceite. Fica fora do HTML pré-renderizado, porque
 * a escolha só existe no navegador. `view` é a oferta da página, ou a lista
 * de pacotes da home (sempre a mesma lista, para não medir de novo).
 */
export default function CookieNotice({ view }: { view?: PageView }) {
  const [open, setOpen] = useState(false);
  const [choice, setChoice] = useState<CookieChoice | null>(null);
  const [status, setStatus] = useState("");
  // Tela baixa: o aviso espera enquanto cobriria o botão da abertura ou o "Ver os kits" da /kwai.
  const [waiting, setWaiting] = useState(false);
  const noticeRef = useRef<HTMLElement | null>(null);
  const openerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    function apply(next: CookieChoice | null) {
      setChoice(next);
      setOpen(next === null);
      if (next === "aceito") {
        startAnalytics(SALES.analytics);
        if (view) trackPageView(view);
      } else {
        stopAnalytics(SALES.analytics);
      }
    }
    apply(readChoice());

    // Escolha feita em outra aba vale nesta também.
    const onStorage = (event: StorageEvent) => {
      if (event.key === CONSENT_KEY || event.key === null) apply(readChoice());
    };
    window.addEventListener("storage", onStorage);
    const offOpen = onOpenCookiePreferences(() => {
      openerRef.current = document.activeElement as HTMLElement | null;
      setStatus("");
      setOpen(true);
      // Se o aviso já estava aberto, o efeito abaixo não roda de novo.
      noticeRef.current?.focus();
    });
    return () => {
      window.removeEventListener("storage", onStorage);
      offOpen();
    };
  }, [view]);

  // Só leva o foco ao aviso quando a pessoa pediu para abrir.
  useEffect(() => {
    if (open && openerRef.current) noticeRef.current?.focus();
  }, [open]);

  // A altura do aviso empurra a barra de compra do celular e o fim da página.
  useLayoutEffect(() => {
    const notice = noticeRef.current;
    if (!open || !notice) return;
    const root = document.documentElement;
    const keep = [...document.querySelectorAll(".clh-hero .clh-btn-amber, .clh-kwai-jump")];
    const update = () => {
      const height = notice.offsetHeight;
      root.style.setProperty("--clh-cookie-h", `${height}px`);
      const covered = (rect: DOMRect) => rect.bottom > window.innerHeight - height && rect.top < window.innerHeight;
      setWaiting(keep.some((element) => covered(element.getBoundingClientRect())));
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(notice);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      root.style.removeProperty("--clh-cookie-h");
    };
  }, [open]);

  function choose(next: CookieChoice) {
    saveChoice(next);
    setChoice(next);
    if (next === "aceito") {
      startAnalytics(SALES.analytics);
      if (view) trackPageView(view);
    } else {
      stopAnalytics(SALES.analytics);
    }
    // O aviso vai sumir: devolve o foco para onde a pessoa estava.
    const target = openerRef.current ?? document.getElementById("conteudo");
    openerRef.current = null;
    target?.focus({ preventScroll: true });
    setStatus(next === "aceito" ? "Cookies de medição aceitos." : "Cookies de medição recusados.");
    setOpen(false);
  }

  return (
    <>
      <p className="sr-only" role="status">
        {status}
      </p>
      {open && (
        <section
          ref={noticeRef}
          className="clh-cookies"
          data-waiting={waiting}
          aria-label="Aviso de cookies"
          tabIndex={-1}
        >
          <div className="clh-wrap">
            <p>
              Podemos usar cookies do Google e da Meta para medir visitas e&nbsp;anúncios?{" "}
              {choice && <>Sua escolha atual: {choice}. </>}
              <SiteLink href="/privacidade">Política de&nbsp;privacidade</SiteLink>
            </p>
            <div className="clh-cookies-actions">
              <button type="button" className="clh-btn clh-btn-secondary" onClick={() => choose("recusado")}>
                Recusar
              </button>
              <button type="button" className="clh-btn clh-btn-secondary" onClick={() => choose("aceito")}>
                Aceitar
              </button>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
