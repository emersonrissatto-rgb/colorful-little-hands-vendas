/**
 * Escolha de cookies de medição, guardada só no navegador da pessoa.
 * Sem escolha, vencida ou ilegível = não aceitou.
 */
export type CookieChoice = "aceito" | "recusado";

export const CONSENT_KEY = "clh-cookies";
/** 180 dias: depois disso o aviso volta. */
const MAX_AGE_MS = 180 * 24 * 60 * 60 * 1000;

export function readChoice(): CookieChoice | null {
  try {
    const saved = JSON.parse(localStorage.getItem(CONSENT_KEY) ?? "null") as { choice?: unknown; at?: unknown } | null;
    if (!saved || typeof saved.at !== "number") return null;
    const age = Date.now() - saved.at;
    if (age < 0 || age > MAX_AGE_MS) return null;
    return saved.choice === "aceito" || saved.choice === "recusado" ? saved.choice : null;
  } catch {
    return null;
  }
}

export function saveChoice(choice: CookieChoice) {
  try {
    localStorage.setItem(CONSENT_KEY, JSON.stringify({ choice, at: Date.now() }));
  } catch {
    // Navegador sem armazenamento: a escolha vale só para esta visita.
  }
}

const OPEN_EVENT = "clh:preferencias-de-cookies";

/** Reabre o aviso (rodapé e página de privacidade). */
export function openCookiePreferences() {
  window.dispatchEvent(new Event(OPEN_EVENT));
}

export function onOpenCookiePreferences(listener: () => void) {
  window.addEventListener(OPEN_EVENT, listener);
  return () => window.removeEventListener(OPEN_EVENT, listener);
}
