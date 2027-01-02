import type { ReactNode } from "react";
import type { RedeId } from "../data/contatos";

const line = { fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } as const;

/** Desenhos próprios, de uma cor só, numa grade de 24. */
const ICONS: Record<RedeId, ReactNode> = {
  instagram: (
    <g {...line}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17" cy="7" r="0.6" fill="currentColor" strokeWidth="1" />
    </g>
  ),
  facebook: (
    <path
      fill="currentColor"
      d="M13.6 21.5v-8h2.8l.5-3.4h-3.3V8c0-1 .4-1.8 1.8-1.8h1.6v-3c-.6-.1-1.4-.2-2.3-.2-2.8 0-4.6 1.7-4.6 4.6v2.5H7v3.4h3.1v8z"
    />
  ),
  tiktok: (
    <path
      fill="currentColor"
      d="M12.6 2.5h3.3c.2 2.4 1.7 4 4.1 4.2v3.3c-1.5 0-2.9-.5-4-1.3v6.6a6.1 6.1 0 1 1-6.9-6v3.4a2.7 2.7 0 1 0 3.5 2.6z"
    />
  ),
  pinterest: (
    <g {...line}>
      <circle cx="12" cy="12" r="9.5" />
      <path d="M12.3 9.8 9.8 20.5M8.6 13c-1.3-3.3.7-6.2 3.8-6.2 2.6 0 4.2 1.8 4 4.2-.2 2.3-1.6 3.9-3.3 3.9-1 0-1.7-.4-2-1.1" />
    </g>
  ),
  kwai: (
    <g {...line}>
      <circle cx="8.5" cy="6.5" r="2.5" />
      <circle cx="16" cy="6" r="3" />
      <rect x="8" y="12" width="12.5" height="9" rx="2.5" />
      <path d="m8 15-4.5-2v7L8 18" />
    </g>
  ),
};

export default function SocialIcon({ id }: { id: RedeId }) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false">
      {ICONS[id]}
    </svg>
  );
}
