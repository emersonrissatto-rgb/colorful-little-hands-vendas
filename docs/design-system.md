# Colorful Little Hands: design system da página de vendas

Sistema enxuto construído a partir das cores reais da logo. Implementação:
`src/styles/clh-tokens.css` (tokens e componentes) e `src/data/sales.ts`
(conteúdo).

Ideia central: os livros e as folhas impressas são o visual. Capas e páginas
reais fazem o papel de ilustração; a interface em volta fica quieta.

## Cores

| Token | Valor | Papel |
|---|---|---|
| `--clh-purple` | `#5B21B6` | Primário de marca: botões, títulos de apoio, ícones, links |
| `--clh-purple-deep` | `#4B1B95` | Hover do primário (sombra do roxo com preto) |
| `--clh-purple-tint` | `#EFE9F8` | Fundos suaves (garantia, hover) e texto secundário sobre roxo |
| `--clh-purple-border` | `#D9C9F2` | Bordas brandadas suaves |
| `--clh-purple-wash` | `#F7F3FC` | Fundo da seção dos livros |
| `--clh-purple-control` | `#8F6BCF` | Contorno de botão secundário (3:1 sobre branco) |
| `--clh-amber` | `#F59E0B` | Acento/estrela: preenchimentos e botão sobre faixa roxa |
| `--clh-amber-hover` | `#F8B43F` | Hover do botão âmbar (tint com branco) |
| `--clh-paper` | `#FFFDF7` | Fundo da página (branco quente derivado) |
| `--clh-white` | `#FFFFFF` | Cartões |
| `--clh-ink` | `#111111` | Texto principal (preto mono da marca) |
| `--clh-ink-soft` | `#57534E` | Texto secundário/corpo |
| `--clh-border` | `#EADFC8` | Bordas neutras quentes |

Derivação: tints = cor da marca misturada com branco; deep = roxo misturado
com preto; neutros quentes = tinta/branco/amarelo em papéis baixos de
saturação. Não introduzir outras famílias de cor.

## Tipografia

Baloo 2 nos títulos e preços, Nunito no resto. Arquivos em `public/fonts/`,
servidos pelo próprio site e pré-carregados no `index.html`.

| Token | Uso |
|---|---|
| `--clh-type-h1` 34 a 60px | Título da abertura |
| `--clh-type-h2` 28 a 44px | Títulos de seção |
| `--clh-type-h3` 22px | Livros, passos, garantia |
| `--clh-type-lead` 17 a 20px | Texto de abertura das seções |

Corpo em 17px; notas em 15px, o menor tamanho da página. Títulos com
`text-wrap: balance` e espaço fixo (`\u00a0`) antes da última palavra curta,
para nunca sobrar palavra sozinha.

## Espaço, raio e sombra

- `--clh-section`: respiro vertical das seções (56 a 104px).
- Raio 8px nas capas, 20px na foto e na garantia, pílula nos botões. Folha
  impressa quase reta (2px), porque é papel.
- Sombra só em papel e capa: `--clh-shadow-sheet` no claro, `--clh-shadow-fan`
  sobre o roxo. Botão e bloco de texto não têm sombra.

## Logo: variantes e quando usar

Arquivos em `public/images/logo/` (arquivos corrigidos do dono em paths —
sem `<text>`, portanto independentes de fonte; desenho = arco roxo
`#5B21B6` + estrela âmbar `#F59E0B` + wordmark em outline). Logotipo é
exceção de contraste (WCAG isenta logotipos), mas mesmo assim o uso abaixo
evita texto de logo ilegível por tamanho.

| Variante | Usada em | Quando usar |
|---|---|---|
| `logo-principal.svg` (1150×520 empilhada, paths) | Topo e rodapé, pelo componente `BrandLogo`, que corta a margem vazia do arquivo sem alterar o SVG | Lockup principal em fundos claros/papel |
| `logo-icone.svg` (símbolo, 512×512) | Favicon e `apple-touch-icon.png` | Avatar, favicon, marca pequena sem texto |
| `logo-negativa-branca.svg` (empilhada branca, paths) | Disponível (`<BrandLogo negative />`) | Sobre fundos roxos/escuros em tamanho de selo |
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
| Tinta `#111111` sobre branco / tint roxo | Títulos em cartões/faixas | **18,9:1 / 15,90:1** |
| Roxo `#5B21B6` sobre papel / branco | Títulos de apoio, ícones, metadados | **8,83:1 / 8,98:1** |
| Branco sobre roxo `#5B21B6` | Botão primário, textos da faixa | **8,98:1** |
| Branco sobre roxo deep `#4B1B95` | Hover do primário | **11,11:1** |
| Tint `#EFE9F8` sobre roxo | Texto secundário da oferta | **7,56:1** |
| Tinta sobre âmbar `#F59E0B` | Botão sobre a faixa roxa | **8,79:1** |

**Evitar:** âmbar sobre branco = **2,15:1** (nunca texto pequeno; âmbar é
preenchimento/estrela com texto tinta em cima) e âmbar/roxo sobre âmbar =
4,18:1 (somente desenho grande/ícone, nunca texto corrido).

## Componentes

- `.clh-btn` com `-primary` (roxo), `-secondary` (contorno roxo), `-amber` e
  `-ghost` (os dois últimos só sobre roxo).
- `.clh-on-purple`: faixa roxa. Troca o anel de foco para branco.
- `.clh-price`: soma dos avulsos riscada, preço do kit e etiqueta branca de
  economia. A etiqueta não usa âmbar, que fica só para o botão.
- `.clh-fan`: leque da abertura, com 3 capas na frente e 2 páginas atrás. Abre
  uma vez ao carregar; parado com `prefers-reduced-motion`.
- `.clh-sheet`: folha impressa. Só para página real do livro.
- `.clh-sheets`: as 10 páginas da amostra. Grade de 5 no computador, rolagem
  lateral no celular.
- `.clh-form`: pedido da amostra. Fundo tint roxo, campo branco com contorno
  `--clh-purple-control`. Erro em tinta com ícone, sem vermelho.
- `.clh-square`: quadros prontos do dono (anúncio do kit na oferta, "Por dentro do
  kit" na seção por dentro).
- `.clh-cards`: livros avulsos. Capa inteira sobre quadro tint, todas na mesma
  altura, com idade, preço e compra. O último quadro da home leva à Biblioteca.
- `.clh-kits`: kits lado a lado, com arte quadrada, preço e dois botões.
- `.clh-badge`: selo branco sobre roxo, só para fato conferível.
- Artes dos kits: `scripts/gerar-artes.py`, com as capas reais.
- `.clh-cookies`: aviso de cookies. Faixa no papel, com os dois botões iguais
  (`-secondary`): nenhum pode ter mais destaque que o outro.
- `.clh-policy`: texto corrido da política, em coluna de 44rem.
- `.clh-faq-list`: `<details>` nativo, abre sem JavaScript.

## Regras rápidas

1. Compra do kit é o botão mais forte da tela: âmbar sobre roxo, roxo no claro.
2. Âmbar nunca é cor de texto sobre fundo claro.
3. Alvo de toque com pelo menos 44px; foco sempre visível.
4. Logo nunca esticada, recolorida ou com `<text>` dependente de fonte.
5. Texto simples, sem travessão. Nada de depoimento, número ou selo sem prova.
