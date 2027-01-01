import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowRight, CircleAlert, MailCheck } from "lucide-react";
import { KIT_PEDAGOGICO, brl, drawingsOf } from "../data/catalog";
import { SALES } from "../data/sales";
import { trackLeadAmostra } from "../lib/analytics";
import SiteLink from "./SiteLink";
import { CheckoutLink, type ButtonVariant } from "./shop";

type Status = "idle" | "sending" | "invalid" | "failed" | "success";

const TIMEOUT_MS = 15000;

/** O Brevo responde sucesso até para e-mail inválido, então a conferência é aqui. */
const EMAIL_PATTERN =
  /^[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}$/i;

function isValidEmail(value: string) {
  return value.length <= 254 && EMAIL_PATTERN.test(value);
}

async function sendToBrevo(fields: URLSearchParams) {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const response = await fetch(`${SALES.sampleFormUrl}?isAjax=1`, {
      method: "POST",
      body: fields,
      signal: controller.signal,
    });
    if (!response.ok) return false;
    const result: unknown = await response.json();
    return (result as { success?: unknown } | null)?.success === true;
  } catch {
    return false;
  } finally {
    window.clearTimeout(timer);
  }
}

/** Depois do pedido: os livros de onde a amostra saiu, abaixo do aviso de confirmar o e-mail. */
function KitAfterSample() {
  const kit = KIT_PEDAGOGICO;
  return (
    <div className="clh-form-offer">
      <p>
        <strong>Quer o kit completo?</strong> {kit.name}: {drawingsOf(kit)} desenhos em {kit.bookSlugs.length} livros em PDF
        por&nbsp;{brl(kit.priceCents)}.
      </p>
      <CheckoutLink offer={kit} label="Comprar o kit" variant="primary" />
    </div>
  );
}

/**
 * Pedido da amostra grátis. Com JavaScript, envia sem sair da página.
 * Sem JavaScript, é um formulário comum, que abre a resposta no Brevo.
 */
export default function SampleForm({
  ctaLabel = SALES.sampleCtaLabel,
  ctaVariant = "primary",
}: {
  ctaLabel?: string;
  ctaVariant?: ButtonVariant;
}) {
  const [status, setStatus] = useState<Status>("idle");
  // A validação do navegador só sai de cena quando a nossa já está ativa.
  const [enhanced, setEnhanced] = useState(false);
  const busy = useRef(false);
  const emailRef = useRef<HTMLInputElement | null>(null);
  const successRef = useRef<HTMLHeadingElement | null>(null);

  useEffect(() => setEnhanced(true), []);

  useEffect(() => {
    if (status === "success") successRef.current?.focus();
  }, [status]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy.current) return;

    const fields = new URLSearchParams();
    new FormData(event.currentTarget).forEach((value, name) => fields.append(name, String(value).trim()));

    if (!isValidEmail(fields.get("EMAIL") ?? "")) {
      setStatus("invalid");
      emailRef.current?.focus();
      return;
    }

    busy.current = true;
    setStatus("sending");
    const sent = await sendToBrevo(fields);
    busy.current = false;
    setStatus(sent ? "success" : "failed");
    // Só o evento, sem nenhum dado da pessoa.
    if (sent) trackLeadAmostra();
  }

  const sending = status === "sending";
  const invalid = status === "invalid";

  return (
    <div className="clh-form">
      {status !== "success" && (
        <form
          action={SALES.sampleFormUrl}
          method="post"
          noValidate={enhanced}
          onSubmit={handleSubmit}
          aria-labelledby="amostra-titulo"
          aria-busy={sending}
        >
          <label htmlFor="amostra-email" className="clh-form-label">
            {SALES.sampleEmailLabel}
          </label>
          <input
            ref={emailRef}
            id="amostra-email"
            className="clh-input"
            type="email"
            name="EMAIL"
            autoComplete="email"
            inputMode="email"
            autoCapitalize="none"
            spellCheck={false}
            maxLength={254}
            required
            readOnly={sending}
            aria-invalid={invalid}
            aria-describedby={invalid ? "amostra-erro amostra-uso" : "amostra-uso"}
            onChange={() => invalid && setStatus("idle")}
          />
          <p id="amostra-erro" className="clh-form-error" role="alert">
            {invalid && (
              <>
                <CircleAlert size={20} aria-hidden />
                {SALES.sampleInvalidEmail}
              </>
            )}
          </p>

          <label className="clh-check">
            <input type="checkbox" name="MARKETING_CONSENT" value="1" />
            <span>{SALES.sampleConsentLabel}</span>
          </label>

          {/* Armadilha para robô: fica vazia e fora da tela, do Tab e do leitor de tela. */}
          <div hidden aria-hidden="true">
            <input type="text" name="email_address_check" defaultValue="" tabIndex={-1} autoComplete="off" />
          </div>
          <input type="hidden" name="locale" value="pt" />

          <button type="submit" className={`clh-btn clh-btn-${ctaVariant}`} aria-disabled={sending}>
            {sending ? SALES.sampleSendingLabel : ctaLabel}
            {!sending && <ArrowRight size={19} aria-hidden />}
          </button>
          <p id="amostra-uso" className="clh-note">
            {SALES.sampleEmailUse} <SiteLink href="/privacidade">Política de&nbsp;privacidade</SiteLink>
          </p>
        </form>
      )}

      <div aria-live="polite">
        {sending && <p className="sr-only">{SALES.sampleSendingLabel}</p>}
        {status === "failed" && (
          <p className="clh-form-error">
            <CircleAlert size={20} aria-hidden />
            <span>
              {SALES.sampleFailed}{" "}
              <a href={SALES.sampleFormUrl} target="_blank" rel="noopener noreferrer">
                {SALES.sampleFallbackLabel}
              </a>
            </span>
          </p>
        )}
        {status === "success" && (
          <div className="clh-form-success">
            <MailCheck size={36} aria-hidden />
            <h3 ref={successRef} tabIndex={-1}>
              {SALES.sampleSuccessTitle}
            </h3>
            <p>{SALES.sampleSuccessHint}</p>
          </div>
        )}
      </div>
      {status === "success" && <KitAfterSample />}
    </div>
  );
}
