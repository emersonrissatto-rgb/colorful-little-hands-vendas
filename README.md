# Colorful Little Hands — site de vendas

Loja da marca: 16 livros de colorir e 6 historinhas em PDF, 7 kits e 2 bibliotecas.

| Endereço | Página |
|---|---|
| `/` | Amostra, Biblioteca, kits e o catálogo por linha (`#pedagogicos`, `#personagens`) |
| `/biblioteca-completa`, `/kit-pedagogico`, `/kit-personagens` | Kits |
| `/capivara`, `/axolote`, `/squish`, `/carrinhos` | Livros de personagens |
| `/abc`, `/formas-letras-numeros`, `/colorir-por-numeros` | Livros pedagógicos |
| `/livros`, `/historinhas` | Livros novos e historinhas, com uma página por título |
| `/kit-livros-novos`, `/kit-historinhas`, `/kit-capi`, `/kit-lote`, `/kit-dino`, `/biblioteca-expandida` | Kits novos e a biblioteca com os 22 PDFs |
| `/kit-primeiras-palavras` | Kit de atividades, um PDF só (`src/data/atividades.ts`) |
| `/amostra-gratis` | Pedido da amostra |
| `/ferias-sem-tela` | Amostra temática de férias: 12 desenhos grátis com download direto (`public/amostra-ferias-sem-tela.pdf`), mais o formulário da amostra pedagógica. Para reels com palavra-chave, Pinterest e QR do PDF |
| `/kwai` | Para quem vem dos vídeos do Kwai: amostra, Kit Pedagógico, Kit Personagens e um avulso. Fora do Google e do sitemap |
| `/ler` | Para quem vem do vídeo "Qual vogal falta?" do Kwai: o desafio e uma oferta só, o kit de atividades. Fora do Google e do sitemap |
| `/contato` | Fale com a gente: o que fazer em cada caso e o Direct do Instagram |
| `/privacidade` | Política de privacidade |

Fonte: código aprovado no PR #1 do repositório `Portfolio` (que permanece
aberto e intocado por esta migração). Stack Vite + React + TypeScript,
mesma do Portfolio.

## Rodar localmente

```sh
npm install
npm run dev      # http://localhost:5173/
npm run build    # tipos, build e prerender -> dist/
npm run preview  # serve dist/
npm test         # catálogo de hoje e com livros de mentira
```

## Livros novos, historinhas e kits novos

Os dados ficam em `src/data/novos.ts`; as regras, em `src/data/lancamentos.ts`.

- **Pôr à venda:** colar o link da Kiwify em `checkoutUrl` do produto. O botão "Em
  breve" vira compra, e entram os eventos e a oferta para o Google. Kit só fica à
  venda com o link do próprio kit. Link repetido ou de fora da Kiwify para o build.
  Ao vender o primeiro, o site para de dizer "todos os livros" na Biblioteca; os
  números da home (livros, historinhas, idades, menor preço) saem da soma com os de `catalog.ts`.
- **Tirar do site:** `publicado: false`. Some a página, os links, o sitemap e os kits
  que trazem o produto.
- **Páginas de dentro:** `pages` do produto, com as imagens de `scripts/gerar-paginas.py
  --prontas`. Sem elas, a seção "Por dentro" não aparece.
- **Trocar capa:** `python scripts/gerar-capas.py <pasta com capa-*.jpg>` e depois
  `npm run artes -- --novos`.

## Como adicionar um livro novo

Tudo fica em `src/data/catalog.ts`. Contagens, somas, economia, idades, menu,
rodapé, grades, dúvidas, sitemap, dados do Google e eventos se ajustam sozinhos.

1. **Kiwify:** criar o produto e copiar o link de compra.
2. **Imagens:** capa em `public/images/vendas/` (`capa-nome-480` e `-720`, em
   `.webp` e `.jpg`) e páginas de dentro com `scripts/gerar-paginas.py`.
3. **Catálogo:** copiar um livro de `CATALOG` e trocar os dados. `line` é a linha
   (`pedagogicos` ou `personagens`). `coverHeight` é a altura da capa com 720 de
   largura. Nos textos, usar `{desenhos}`, `{preco}` e `{idade}`.
4. **Kit ou Biblioteca:** o livro novo fica **só avulso**. Para entrar, primeiro
   colocar o PDF no produto do kit na Kiwify, depois o endereço dele em
   `bookSlugs` do kit ou em `LIBRARY_BOOKS`. Enquanto a Biblioteca não tiver
   tudo, o site para de dizer "todos os livros" sozinho.
5. **Artes:** `npm run artes` refaz as imagens de compartilhamento e as capas dos
   kits que mudaram. A do Kit Pedagógico é montagem do dono: trocar o arquivo e
   rodar `npm run artes -- --conferida vendas/kit-pedagogico`. O mesmo comando refaz
   a última página do PDF da amostra se livro ou preço do Kit Pedagógico mudar. Se
   o arquivo mudar de tamanho, `npm test` pede para acertar `sampleNote`.
6. `npm test && npm run build`. O build para e diz o motivo se houver checkout ou
   endereço repetido, imagem faltando, preço incoerente, livro sem linha, número
   errado no texto ou arte desatualizada.

**Em breve:** com `soon: true` e só endereço, linha, títulos, idade e capa, o
livro aparece no catálogo sem preço, compra, página nem sitemap.

**Linha nova:** um item em `LINES` já cria o grupo, o menu e o rodapé. Kit novo:
`defineKit` e um lugar em `LINE_KITS`.

**Ver antes com livros de mentira:** `node tests/servir-ficticio.mjs 13` abre o site
com 20 livros em `http://localhost:5199/`. Nada disso vai para o ar.

## Kit da semana (home)

Uma lista só, `KIT_DA_SEMANA` em `src/data/semana.ts`: dia em que entra, kit e frase.
A troca acontece sozinha à meia-noite de Brasília, sem publicar de novo; a última
linha vale até entrar outra. Com `enquantoEmBreve`, a linha mostra o reserva até o kit
principal ter `checkoutUrl`. O HTML publicado traz o kit do dia do build e o
navegador acerta ao abrir; sem JavaScript, fica o do build. O build para se o kit
não existir, não estiver à venda ou a data estiver fora de ordem.

## Presente do 8º dia

Quem compra kit ou biblioteca recebe a "Caixinha de brincadeiras" na área de compras, 8
dias depois. `bonus8dia: true` no produto (`catalog.ts`, `novos.ts`, `atividades.ts`) mostra
o aviso e a dúvida na página dele; sem o campo, nada aparece. Os textos estão em `BONUS`
(`catalog.ts`) e `bonusFaq` (`sales.ts`). Só ligar com o presente ativo na Kiwify. Livro e
historinha avulsos não têm, e o PDF nunca entra no repositório.

## Deploy (Cloudflare Workers)

Produção em **Workers · Assets**, servindo `dist/` (ver `wrangler.json`), no
domínio `https://colorfullittlehands.emersonrdsgn.com.br/`. A publicação é manual, de
uma máquina logada na conta Cloudflare do dono (`npx wrangler login`):

```sh
npm ci
npm run deploy            # build + wrangler deploy
npx wrangler rollback     # volta para a versão anterior, se precisar
```

Publicar sempre a partir da `main`, depois do merge.
Redes e contatos ficam só em `src/data/contatos.ts`.

- `public/_headers`: cabeçalhos de segurança (CSP, bloqueio de iframe) e cache.
  O Web Analytics da Cloudflare, ligado no painel, já está liberado.
  Script de terceiro novo precisa ser liberado na CSP desse arquivo.
- `dist/404.html`: gerado no build; endereço que não existe responde 404.
- `src/worker.ts`: 301 do endereço antigo (`colorfullh.`) para o novo e de http
  para https, e de `/abc/`, `/abc.html` e `/ABC` para `/abc`, num salto só, com os
  parâmetros. Arquivo de `/assets` que não existe sai sem cache. `/images`, `/fonts` e os PDFs não redirecionam: e-mails enviados e amostras já baixadas usam o antigo.
  **Não remover o domínio antigo.** Para desligar o 301, trocar
  `REDIRECT_OLD_HOST` para `off` no `wrangler.json` e publicar.
- `scripts/manter-assets.mjs`: roda no deploy e leva junto o JS e o CSS da versão que
  está no ar, para quem abriu o site segundos antes da troca.
- `dist/sitemap.xml`: gerado no build, com todas as rotas.
- `netlify.toml`: só para preview no Netlify.

## Estrutura

- `src/routes.tsx`: todas as páginas, com title, description, imagem de
  compartilhamento e JSON-LD de cada uma
- `src/data/catalog.ts`: linhas, livros, kits, preços, links da Kiwify e capas. É a
  fonte única: o resto do site calcula daqui
- `src/data/validate.ts`: conferência do catálogo, que para o build
- `src/data/artes.json`: o que cada arte pronta mostra. Quem grava é o `npm run artes`
- `tests/`: testes e o site com livros de mentira
- `src/data/sales.ts`: textos comuns, amostra, dúvidas, rodapé e IDs de eventos
- `src/pages/Home.tsx`, `OfferPage.tsx` (livro e kit) e `Sample.tsx`
- `src/components/shop.tsx`: cartões, preço, botões, dúvidas e barra do celular
- `src/lib/campaign.ts`: leva `utm_*` nos links internos e nos da Kiwify
- `scripts/gerar-artes.py`: monta as capas do Kit Personagens e da Biblioteca e
  as imagens de `public/images/og/`, com as capas reais
- `src/components/SampleForm.tsx`: pedido da amostra por e-mail
- `src/data/contatos.ts`: as 5 redes, o Direct, o reembolso e o texto de "Fale com a
  gente". Rodapé, home, `/contato`, privacidade e `sameAs` do Google saem daqui.
  `OUTROS_CONTATOS` guarda o e-mail e o WhatsApp da marca: vazio, nada aparece
- `src/components/contato.tsx` e `SocialIcon.tsx`: redes, "Fale com a gente" e ícones
- `src/pages/Privacy.tsx` e `src/data/privacy.ts`: política, contato e data
- `src/components/CookieNotice.tsx` e `src/lib/consent.ts`: aviso de cookies
- `src/pages/NotFound.tsx`: página 404
- `index.html`: modelo do HTML; o build troca os valores de cada página
- `src/styles/clh-tokens.css`: design system (tokens e componentes)
- `docs/design-system.md`: tokens, variantes de logo, contrastes e regras
- `public/images/logo/`: logo "mão pintada" em paths e ícones do site
- `public/images/vendas/`: capas dos livros e fotos do kit
- `public/images/paginas/`: as 10 páginas reais da amostra, tiradas do PDF.
  Se o PDF mudar, gerar de novo. `capivara-1.webp` e as outras com nome de
  livro saem dos PDFs por `scripts/gerar-paginas.py`: só imagem leve, nunca o PDF
- `public/images/email/`: imagens dos e-mails do Brevo (`email-logo.png`,
  `email-amostra.jpg`, `email-livros.jpg`). O site não usa, mas os e-mails já
  enviados apontam para `/images/email/...`: não renomear, mover nem apagar.
  `email-logo-mao.png` é a logo nova (mão pintada), para os próximos e-mails;
  `email-logo.png` é a anterior e continua no ar
- `public/fonts/`: Baloo 2 e Nunito (licença OFL)

## Aviso de cookies

Google e Meta só carregam depois do "Aceitar". Sem escolha ou com "Recusar",
não há script, pedido nem cookie deles.

- A escolha fica no `localStorage` (`clh-cookies`) por 180 dias e vale para as
  outras abas abertas. "Preferências de cookies", no rodapé, reabre o aviso.
- Ao aceitar, a visita atual conta uma vez só, mesmo com aceite, retirada e novo
  aceite. Cliques feitos antes do aceite não são enviados depois.
- Ao retirar, os envios param e `_ga*`, `_fbp` e `_fbc` são apagados. Eles ficam
  em `.emersonrdsgn.com.br`: um GA ou Pixel em outro subdomínio usa os mesmos.
- O aviso não cobre o botão de compra da abertura: em tela baixa, espera a
  pessoa rolar. A barra do celular sobe para ficar acima dele.
- O Web Analytics da Cloudflare não usa cookies e não depende do aceite.
- Script novo de medição entra em `startAnalytics`, nunca direto na página, e a
  política de privacidade precisa ser atualizada junto.

## Números do site (sem cookies)

```sh
npm run numeros              # últimos 7 dias, por dia e origem
npm run numeros -- 30        # últimos 30 dias
```

Conta todo mundo, com ou sem aceite, mas só totais: dia, evento (`visita`,
`amostra`, `checkout`), página, grupo de origem, tipo de aparelho e oferta. Sem
cookie, sem identificador e sem guardar IP, navegador ou e-mail.

- O navegador manda o evento por `sendBeacon` para `/contar`
  (`src/lib/contagem.ts`); o Worker confere e soma na base D1 `colorful-contagem`
  (`src/contador.ts`). A base é do plano grátis. Se passar do limite do dia, o
  site segue normal e só para de contar.
- Página, origem e oferta só entram se estiverem nas listas de
  `src/data/medicao.ts` e `src/lib/origem.ts`. Livro novo entra sozinho.
- Origem: `utm_source`, que segue nos links internos. Sem ele, o site de onde a
  pessoa veio. `site` é quem já estava navegando aqui sem campanha no endereço.
- Cada abertura de página soma 1: são visitas, não pessoas. Quem abre sem
  JavaScript e robôs conhecidos não contam.
- `/kwai` ou `/ler` sem `utm_source` vira `utm_source=kwai&utm_medium=social&utm_campaign=perfil`
  no próprio endereço, e a campanha segue até a Kiwify.
- **Endereço curto:** `capi.emersonrdsgn.com.br`, para digitar, porque o link do
  perfil do Kwai não abre com um toque. Leva à `/kwai` (302) com
  `utm_source=kwai&utm_medium=video&utm_campaign=endereco-curto` e aparece nos
  números como `kwai/video/endereco-curto`, separado de `kwai`. **Não remover.**
- **Endereço curto da `/ler`:** `ler.emersonrdsgn.com.br` (302), com
  `utm_campaign=ler`. Aparece nos números como `kwai/video/ler`. **Não remover.**
- **Endereço curto da `/kit-personagens`:** `kit.emersonrdsgn.com.br` (302), com
  `utm_campaign=kit`. Aparece nos números como `kwai/video/kit`. **Não remover.**
- **Testar no ar:** abrir com `?utm_source=teste`. Não entra nos números; ver com
  `npm run numeros -- --testes` e apagar com
  `npx wrangler d1 execute colorful-contagem --remote --command "DELETE FROM totais WHERE origem = 'teste'"`.
- **Testar aqui:** `npx wrangler d1 migrations apply colorful-contagem --local` e
  `npx wrangler dev --host localhost`. Base nova no ar: o mesmo comando com `--remote`.

## Eventos (Meta Pixel e GA4)

Configuração única em `src/data/sales.ts` → `SALES.analytics`:

- `gaMeasurementId`: GA4 da Colorful, **ligado** (`G-DSRZWZW6HV`).
- `metaPixelId`: Pixel da Meta da Colorful, **ligado** (`1532324778749041`).

Tudo abaixo só vale depois do aceite. ID vazio = o script daquela ferramenta não carrega e nada dispara. O GA4 entra
direto pelo `gtag.js`, sem GTM. O site dispara (ver `src/lib/analytics.ts`):

| Ação | Meta Pixel | GA4 | Valor |
|---|---|---|---|
| Abrir livro ou kit | `ViewContent` | `view_item` | O preço e o código daquela oferta |
| Abrir a home | nada além do `PageView` | `view_item_list` | Os kits e as bibliotecas da home (`pacotes_home`), com código e preço de cada um |
| Clicar em qualquer CTA Kiwify | `AddToCart` | `begin_checkout` | Preço da oferta clicada, com `content_ids` (código da Kiwify) e `content_name`, vindos de `catalog.ts` |
| Pedir a amostra (só quando o Brevo aceita o envio) | `Lead` | `generate_lead` | `content_category: amostra_gratis` |

O mesmo Pixel está nos produtos da Kiwify, e a página de compra dela já manda
`InitiateCheckout` ao abrir. Por isso o site manda `AddToCart` no clique: **não
voltar para `InitiateCheckout`**, senão a Meta conta dobrado.

`/privacidade` e `/amostra-gratis` não mandam nenhum desses. A home não manda
`ViewContent` nem `view_item`, porque mostra três pacotes e não uma oferta só.

O `page_view` sai sozinho do `gtag("config")`: não criar outro no código. A
medição otimizada do GA4 está ligada e soma eventos próprios (`scroll`,
`form_start`, `click`). Os links de âncora (`#amostra`) não geram `page_view`.

### Como testar sem sujar a conta

Antes de tudo, aceitar os cookies no aviso: sem isso nada sai.

1. `npm run build && npm run preview` e abrir a página com os pedidos para
   `*.google-analytics.com` interceptados (Playwright `route`) ou bloqueados
   no DevTools. O `npm run preview` não aplica a CSP de `public/_headers`.
2. Conferir os pedidos `/g/collect`: `en` é o evento, `cu` a moeda,
   `epn.value` o valor e `pr1` o item. O GA4 junta eventos por até 5 segundos.
3. O `generate_lead` sai no envio do formulário: simular a resposta do Brevo,
   para não criar cadastro de teste.
4. Para o Pixel, interceptar também `www.facebook.com/tr`: `ev` é o evento,
   `cd[content_ids]`, `cd[value]` e `cd[currency]` são os dados.
5. A CSP faz parte da proteção do e-mail (abaixo): testar com ela aplicada.

O e-mail da pessoa nunca vai nos eventos. Os painéis têm coletas automáticas
que leem campos de formulário, e elas devem ficar desligadas:

- GA4: Administrador, Coleta de dados, dados fornecidos pelo usuário. Estava
  ligada em 31/12/2026. Nos testes nada saiu, mas o Google pode mudar isso.
- Meta: correspondência avançada automática. Estava desligada em 31/12/2026.

No Pixel, três proteções que não podem sair:

- `fbq("set", "autoConfig", false, ID)` antes do `init` desliga os eventos
  automáticos de botão e formulário.
- A CSP libera só `/en_US/fbevents.js`, `/signals/config/` e
  `/signals/plugins/` de `connect.facebook.net`. **Não liberar o domínio
  inteiro:** no clique do botão, o Pixel lê o e-mail digitado e tenta mandar uma
  consulta cifrada feita com ele para `/signals/pdl/query`, mesmo com o
  `autoConfig` desligado. O aviso de CSP no console nessa hora é esperado.
- `fbq.disablePushState = true` evita um `PageView` a mais por clique em âncora.

### Barra fixa do celular

Até 767 px, com "Amostra grátis" e a compra da página. Some enquanto um trecho
com `data-hide-bar` está na tela, porque ali os mesmos botões já aparecem.

## Amostra grátis (Brevo)

`src/components/SampleForm.tsx` envia o e-mail para o formulário "Amostra
grátis" do Brevo (`SALES.sampleFormUrl`). O Brevo pede a confirmação do
endereço e só depois manda o PDF. O formulário está na home (`#amostra`),
em `/amostra-gratis` e em `/kwai`. Depois do pedido, oferece o Kit Pedagógico.

- `MARKETING_CONSENT=1` só vai quando a pessoa marca o aceite de ofertas.
- O Brevo responde sucesso até para e-mail inválido: a conferência é no site.
- Sem JavaScript, o formulário abre a resposta na página do Brevo.
- `public/amostra-gratis-10-desenhos.pdf` não pode mudar de endereço: o
  e-mail do Brevo aponta para ele.
- Se o endereço do formulário mudar de domínio, atualizar `connect-src` e
  `form-action` em `public/_headers`.

## Checkouts (Kiwify)

| Oferta | Preço | Soma dos avulsos | Link |
|---|---|---|---|
| Biblioteca Completa | R$ 44,90 | R$ 90,30 | https://pay.kiwify.com.br/PvDxxPm |
| Kit Pedagógico | R$ 24,90 | R$ 38,70 | https://pay.kiwify.com.br/JDhKajU |
| Kit Personagens | R$ 29,90 | R$ 51,60 | https://pay.kiwify.com.br/yBVfRdl |
| Capivara | R$ 12,90 | | https://pay.kiwify.com.br/BhxZ6bT |
| Axolote | R$ 12,90 | | https://pay.kiwify.com.br/mhGEzvx |
| Squish | R$ 12,90 | | https://pay.kiwify.com.br/TV32bY6 |
| Carrinhos | R$ 12,90 | | https://pay.kiwify.com.br/VBPhNqp |
| ABC | R$ 12,90 | | https://pay.kiwify.com.br/Klv55cT |
| Formas, Letras e Números | R$ 12,90 | | https://pay.kiwify.com.br/Ihul0im |
| Colorir por Números | R$ 12,90 | | https://pay.kiwify.com.br/l2Ky5YC |

O valor riscado é sempre a soma real dos avulsos, calculada em `catalog.ts`.
Mudou preço na Kiwify, mude só lá: textos, Google e eventos acompanham.
