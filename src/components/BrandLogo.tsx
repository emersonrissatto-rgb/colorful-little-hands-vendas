import { SALES } from "../data/sales";

/**
 * Logo horizontal, fundo claro. Abaixo de 360px de tela ela fica com 36px de
 * altura, e o guia da marca pede a versão reduzida para menos de 40px.
 */
export default function BrandLogo() {
  return (
    <picture className="clh-logo">
      <source media="(max-width: 359px)" srcSet="/images/logo/mao-horizontal-reduzida.svg" width={975} height={248} />
      <img src="/images/logo/mao-horizontal.svg" alt={SALES.brandName} width={961} height={248} />
    </picture>
  );
}
