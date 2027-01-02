import { Mail } from "lucide-react";
import { CONTATO, INSTAGRAM, OUTROS_CONTATOS, REDES } from "../data/contatos";
import SocialIcon from "./SocialIcon";

/** `discreet`: sem título nem moldura, para página de uma oferta só. */
export function SocialLinks({ discreet = false }: { discreet?: boolean }) {
  return (
    <nav aria-label="Redes sociais" className={`clh-social ${discreet ? "clh-social-discreet" : ""}`}>
      {!discreet && <h2>Siga a&nbsp;turma</h2>}
      <ul>
        {REDES.map((rede) => (
          <li key={rede.id}>
            <a href={rede.href} target="_blank" rel="noopener" aria-label={`${rede.name} (abre em outra aba)`}>
              <SocialIcon id={rede.id} />
              {rede.name}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/** O que fazer em cada caso e o botão do Direct. Serve à home e à /contato. */
export function ContactHelp({ page = false }: { page?: boolean }) {
  const Title = page ? "h1" : "h2";
  const CaseTitle = page ? "h2" : "h3";
  const { email, whatsapp } = OUTROS_CONTATOS;
  return (
    <section id="contato" className="clh-section clh-tinted" aria-labelledby="contato-titulo">
      <div className="clh-wrap">
        <Title id="contato-titulo" className="clh-heading">
          {CONTATO.title}
        </Title>
        <p className="clh-lead">{CONTATO.lead}</p>
        <ul className="clh-cases">
          {CONTATO.casos.map((caso) => (
            <li key={caso.title}>
              <CaseTitle>{caso.title}</CaseTitle>
              <p>{caso.body}</p>
              {caso.link && (
                <a href={caso.link.href} target="_blank" rel="noopener" aria-label={`${caso.link.label} (abre em outra aba)`}>
                  {caso.link.label}
                </a>
              )}
            </li>
          ))}
        </ul>
        <div className="clh-actions">
          <a
            href={INSTAGRAM.direct}
            target="_blank"
            rel="noopener"
            className="clh-btn clh-btn-secondary"
            aria-label={`${CONTATO.directLabel} do Instagram (abre em outra aba)`}
          >
            <SocialIcon id="instagram" />
            {CONTATO.directLabel}
          </a>
          {whatsapp && (
            <a href={`https://wa.me/${whatsapp}`} target="_blank" rel="noopener" className="clh-btn clh-btn-secondary">
              Chamar no WhatsApp
            </a>
          )}
          {email && (
            <a href={`mailto:${email}`} className="clh-btn clh-btn-secondary" aria-label={`Mandar e-mail para ${email}`}>
              <Mail size={22} aria-hidden />
              {CONTATO.emailLabel}
            </a>
          )}
        </div>
        {/* Escrito também, para copiar: nem todo celular abre um programa de e-mail. */}
        {email && (
          <p className="clh-contact-email">
            E-mail: <strong>{email}</strong>
          </p>
        )}
        <p className="clh-note">{CONTATO.note}</p>
      </div>
    </section>
  );
}
