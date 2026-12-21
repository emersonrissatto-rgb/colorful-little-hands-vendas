# Colorful Little Hands — design system da página `/vendas`

Sistema enxuto para a página de vendas do Kit Pedagógico para Colorir,
construído a partir das cores reais da logo (SVGs do dono) e dos tokens do
Portfolio. Implementação: `src/styles/clh-tokens.css` (variáveis + classes
de componentes) e `src/data/sales.ts` (conteúdo). Nada fora da família da
logo além de neutros/tints derivados, listados abaixo.

## Cores

| Token | Valor | Papel |
|---|---|---|
| `--clh-purple` | `#5B21B6` | Primário de marca: botões, títulos de apoio, ícones, links |
| `--clh-purple-deep` | `#4B1B95` | Hover do primário (sombra do roxo com preto) |
| `--clh-purple-tint` | `#EFE9F8` | Fundos suaves (faixa de impressão, selos, círculos de ícone) |
| `--clh-purple-border` | `#D9C9F2` | Bordas brandadas suaves |
| `--clh-purple-muted-on` | `#EFE9F8` | Texto secundário sobre roxo |
| `--clh-purple-struck-on` | `#D9CFF2` | Preço âncora riscado sobre roxo |
| `--clh-amber` | `#F59E0B` | Acento/estrela: preenchimentos e botão sobre faixa roxa |
| `--clh-amber-hover` | `#F6AC2F` | Hover do botão âmbar (tint com branco) |
| `--clh-amber-tint` | `#FEF5E7` | Fundo âmbar suave |
| `--clh-amber-50` | `#FFFBEB` | Fundo âmbar mínimo |
| `--clh-paper` | `#FFFDF7` | Fundo da página (branco quente derivado) |
| `--clh-white` | `#FFFFFF` | Cartões |
| `--clh-ink` | `#111111` | Texto principal (preto mono da marca) |
| `--clh-ink-soft` | `#57534E` | Texto secundário/corpo |
| `--clh-ink-mute` | `#78716C` | Texto grande/riscado apenas |
| `--clh-border` | `#EADFC8` | Bordas neutras quentes |

Derivação: tints = cor da marca misturada com branco; deep = roxo misturado
com preto; neutros quentes = tinta/branco/amarelo em papéis baixos de
saturação. Não introduzir outras famílias de cor.

## Tipografia

| Token | Uso |
|---|---|
| `--clh-font-display`: Baloo 2 → Fredoka → Arial Rounded → Arial | Títulos (h1/h2/h3), números, preço, logo em texto |
| `--clh-font-body`: Nunito → Fredoka → Arial Rounded → Arial | Corpo, botões, FAQ, rodapé (arredondada e legível) |
| `--clh-type-h1` clamp(2.5rem, 6vw, 4.25rem) | Título do hero |
| `--clh-type-h2` clamp(1.5rem, 3vw, 2rem) | Títulos de seção |
| `--clh-type-h3` 1.25rem, `--clh-type-lead` 1.1875rem, `--clh-type-body` 1rem, `--clh-type-small` 0.875rem | Apoio, abertura, corpo e miudezas |

Baloo 2 + Nunito carregam só na rota `/vendas` (link injetado e removido ao
sair da página, em `src/pages/Sales.tsx`); titulo/fallback usam a pilha acima.

## Espaço, raio e sombra

- Espaçamento em escala de 4px: `--clh-space-1..16` (0.25rem–4rem) e
  `--clh-space-section` clamp(3rem, 8vw, 5rem) para respiro entre seções.
- Raios playful minimalistas: `--clh-radius-sm` 0.75rem, `md` 1.125rem,
  `lg` 1.5rem (cartões/imagens), `xl` 2rem (faixa de oferta), `pill` 999px
  (botões/selos).
- Sombras sutis roxas: `--clh-shadow-card` 0 10px 30px roxo@8% e
  `--clh-shadow-lift` no hover.

## Logo: variantes e quando usar

Arquivos em `public/images/logo/` (arquivos corrigidos do dono em paths —
sem `<text>`, portanto independentes de fonte; desenho = arco roxo
`#5B21B6` + estrela âmbar `#F59E0B` + wordmark em outline). Logotipo é
exceção de contraste (WCAG isenta logotipos), mas mesmo assim o uso abaixo
evita texto de logo ilegível por tamanho.

| Variante | Usada em | Quando usar |
|---|---|---|
| `logo-principal.svg` (1150×520 empilhada, paths) | Header (56–64px de altura) e rodapé (64px) da `/vendas`, proporção preservada | Lockup principal em fundos claros/papel |
| `logo-icone.svg` (símbolo, 512×512) | Favicon só na rota `/vendas` | Avatar, favicon, marca pequena sem texto |
| `logo-negativa-branca.svg` (empilhada branca, paths) | Faixa roxa da oferta (topo direito, 64–80px) | Sobre fundos roxos/escuros em tamanho de selo |
| `logo-mono-preta.svg` (empilhada 1 cor tinta, paths) | Arquivada para usos 1 cor | Impressão/docs em preto puro, carimbo |
| `logo-mono-roxa.svg` | **Não copiada**: a versão do zip era `<text>` dependente de fonte | Somente quando o dono enviar a versão em paths |
| `logo-horizontal.svg` | **Removida do repo**: versão do zip era `<text>` dependente da Baloo e renderizava errado | Não usar; aguardar horizontal em paths se precisar |

As demais variantes do zip original em `<text>` não foram copiadas: copiar
somente arquivos em paths. Alt padrão: `Colorful Little Hands`.

## Contraste (WCAG AA, medido sobre os pares usados)

| Combinação | Uso | Razão |
|---|---|---|
| Tinta `#111111` sobre papel `#FFFDF7` | Texto principal | **18,56:1** |
| Tinta suave `#57534E` sobre papel | Corpo/secundário | **7,50:1** |
| Tinta suave sobre branco | Texto em cartões | **7,63:1** |
| Tinta suave sobre tint roxo `#EFE9F8` | Faixa de impressão | **6,42:1** |
| Tinta suave sobre âmbar-50 `#FFFBEB` | Fundos âmbar suaves | **7,36:1** |
| Tinta `#111111` sobre branco / tint roxo | Títulos em cartões/faixas | **18,9:1 / 15,90:1** |
| Roxo `#5B21B6` sobre papel / branco | Títulos de apoio, ícones, metadados | **8,83:1 / 8,98:1** |
| Branco sobre roxo `#5B21B6` | Botão primário, textos da faixa | **8,98:1** |
| Branco sobre roxo deep `#4B1B95` | Hover do primário | **11,11:1** |
| Tint `#EFE9F8` sobre roxo | Texto secundário da oferta | **7,56:1** |
| Riscado `#D9CFF2` sobre roxo | Preço âncora na faixa | **6,06:1** |
| Tinta sobre âmbar `#F59E0B` | Botão sobre a faixa roxa | **8,79:1** |
| Tinta sobre âmbar hover `#F6AC2F` | Hover desse botão | **9,77:1** |
| Tinta suave sobre âmbar tint `#FEF5E7` | Blocos âmbar suaves | **7,06:1** |
| Roxo sobre âmbar tint | Texto brandado suave | **8,31:1** |
| Tinta mute `#78716C` sobre papel | Somente texto grande/riscado | **4,72:1** |

**Evitar:** âmbar sobre branco = **2,15:1** (nunca texto pequeno; âmbar é
preenchimento/estrela com texto tinta em cima) e âmbar/roxo sobre âmbar =
4,18:1 (somente desenho grande/ícone, nunca texto corrido).

## Componentes

Classes em `src/styles/clh-tokens.css`, consumidas em `src/pages/Sales.tsx`:

- `.clh-btn .clh-btn-primary` — ação principal (roxo/branco, 56px, pill,
  hover sobe 2px + sombra, active comprime, `:disabled`/`[aria-disabled]`
  atenuados). Focus-visible: anel roxo 3px dentro de `.clh-page`.
- `.clh-btn-secondary` — contornado (branco, borda roxa suave, hover tint).
- `.clh-btn-on-purple` — âmbar/tinta para uso sobre a faixa roxa.
- `.clh-seal` — selo Pix/Kiwify (tint roxo, texto roxo, pill).
- `.clh-card` — cartões dos livros e passos (branco, borda quente, sombra,
  hover discreto com `motion-safe`).
- Preço: âncora riscada (mute sobre papel; tint riscado sobre roxo) + preço
  em Baloo 2 roxo (papel) ou branco (faixa).
- FAQ: `<button aria-expanded aria-controls>` 56px + painel
  `role="region"`; foco visível herda o anel roxo da página.
- Imagens do produto: raio `lg`, borda quente, sombra de cartão, proporção
  exata da fonte (quadrada 1:1 ou paisagem 2000/1493), hero com
  `fetchPriority="high"`, demais `loading="lazy"`, sem legenda sob a foto.

Exemplo mínimo:

```html
<a class="clh-btn clh-btn-primary" href="https://pay.kiwify.com.br/XXXX">Comprar o kit</a>
<span class="clh-seal">Pagamento seguro via Kiwify • Pix, cartão e boleto</span>
```

## Regras rápidas

1. Uma ação principal por tela; botão primário sempre roxo (âmbar só sobre roxo).
2. Âmbar nunca é cor de texto pequeno sobre fundo claro.
3. `prefers-reduced-motion`: transições dos componentes desligam e a
   entrada do hero já é coberta pela regra global do site.
4. Alvos de toque ≥44px (CTA 56px, FAQ 56px); foco visível sempre roxo.
5. Logo: principal em barras claras, negativa sobre roxo/escuro, ícone em
   avatar/favicon; nunca esticar (proporção do viewBox) nem usar SVG com
   `<text>` dependente de fonte fora da máquina do dono.
