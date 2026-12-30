import { SALES } from "../data/sales";

/**
 * Logo empilhada (arquivo do dono, sem alteração). O SVG tem muita margem
 * vazia em volta do desenho; o recorte é feito só na moldura, pelo CSS.
 */
export default function BrandLogo({ negative = false }: { negative?: boolean }) {
  return (
    <span className="clh-logo">
      <img
        src={`/images/logo/logo-${negative ? "negativa-branca" : "principal"}.svg`}
        alt={SALES.brandName}
        width={1150}
        height={520}
      />
    </span>
  );
}
