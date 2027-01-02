# Colorful Little Hands: design system da página de vendas

Sistema enxuto construído a partir do roxo e do âmbar da marca. Implementação:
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
| `--clh-amber` | `#F59E0B` | Acento: preenchimentos e botão sobre faixa roxa |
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

Logo "mão pintada", de 31/12/2026: mão roxa com a ponta de cada dedo em uma cor
e o nome em letras cheias. Arquivos em `public/images/logo/`, cópias sem
alteração do pacote final do dono, todos em paths (sem `<text>`).

| Arquivo | Usado em | Quando usar |
|---|---|---|
| `mao-horizontal.svg` | Topo, rodapé e 404, pelo componente `BrandLogo` | Fundo claro, com 40px de altura ou mais |
| `mao-horizontal-reduzida.svg` | O mesmo componente, em tela de menos de 360px | Fundo claro, de 24 a 39px de altura |
| `mao-horizontal-negativa.svg` | Disponível | Só sobre roxo ou fundo escuro |
| `mao-empilhada-negativa.svg` | Imagens de compartilhamento (`scripts/gerar-artes.py`) | Capa, post e selo sobre roxo, com 64px ou mais |
| `mao-favicon.svg` | Favicon, junto de `/favicon.ico` | Só ícone de aba |
| `mao-icone-192.png`, `-512.png`, `-maskable-512.png` | `/site.webmanifest` | Atalho na tela inicial. No iPhone, `/apple-touch-icon.png` |

- **Tamanho no site:** 44px no celular, 52px a partir de 768px, 36px (reduzida)
  abaixo de 360px. O topo tem 84px e 92px de altura, iguais aos de antes.
- **Respiro:** a altura do H de HANDS, cerca de um terço da altura da horizontal,
  livre nos quatro lados.
- **Dedos** (polegar, indicador, médio, anelar, mínimo): `#F59E0B`, `#E93D8F`,
  `#16A34A`, `#0EA5E9`, `#E5352B` no claro; `#FBBF24`, `#FF7AB8`, `#4ADE80`,
  `#5CC8FF`, `#FF6A55` no roxo. São cores só da logo: não entram na interface.
- **Não fazer:** esticar, girar, espelhar a mão, colorir letra por letra ou usar a
  versão de fundo claro sobre roxo.
- Alt padrão: `Colorful Little Hands`.
- Arquivo de imagem alterado ganha nome novo: `/images/*` fica em cache.
- E-mail: `/images/email/email-logo-mao.png`. A anterior, `email-logo.png`, fica
  no ar porque há e-mails enviados que apontam para ela.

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
preenchimento com texto tinta em cima) e âmbar/roxo sobre âmbar =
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
  altura, com idade, preço e compra. `data-cols` (3 ou 4) sai da quantidade.
- `.clh-line`: grupo do catálogo, um por linha, com o link do kit no título. Número
  ímpar de livros ganha o quadro roxo do kit no fim; acima de 8, o resto abre em
  "Ver mais". Livro "Em breve" não tem preço nem botão.
- `.clh-nav` e `.clh-menu`: links diretos a partir de 1024px; abaixo, botão Menu
  (`<details>`), com kits, livros por linha e biblioteca. Alvos de 44px ou mais.
- `.clh-footer-map`: rodapé com todos os livros, uma coluna por linha.
- `.clh-kits`: kits lado a lado, com arte quadrada, preço e dois botões.
- `.clh-packs`: kits e bibliotecas, na home (`.clh-packs-two` para as duas bibliotecas). Três colunas a partir de 960px; abaixo,
  cartões compactos com a arte ao lado. A Biblioteca fecha a lista em roxo, com o
  único botão âmbar do bloco.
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
