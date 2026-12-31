import type { AnchorHTMLAttributes } from "react";
import { useCampaign, withCampaign } from "../lib/campaign";

/** Link interno (ou da Kiwify) que leva junto a campanha da visita. */
export default function SiteLink({ href, ...rest }: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) {
  return <a href={withCampaign(href, useCampaign())} {...rest} />;
}
