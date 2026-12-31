# Colorful Little Hands — site de vendas

Site separado e próprio da página de vendas do **Kit Pedagógico para Colorir**.
A Home (`/`) é a página de vendas. `/privacidade` é a política de privacidade.

Fonte: código aprovado no PR #1 do repositório `Portfolio` (que permanece
aberto e intocado por esta migração). Stack Vite + React + TypeScript,
mesma do Portfolio.

## Rodar localmente

```sh
npm install
npm run dev      # http://localhost:5173/
npm run build    # tipos, build e prerender -> dist/
npm run preview  # serve dist/
```

## Deploy (Cloudflare Workers)

Produção em **Workers · Assets**, servindo `dist/` (ver `wrangler.json`), no
domínio `https://colorfullh.emersonrdsgn.com.br/`. A publicação é manual, de
uma máquina logada na conta Cloudflare do dono (`npx wrangler login`):

```sh
npm ci
npm run deploy            # build + wrangler deploy
npx wrangler rollback     # volta para a versão anterior, se precisar
```

Publicar sempre a partir da `main`, depois do merge.
O contato de privacidade fica em `src/data/privacy.ts`.

- `public/_headers`: cabeçalhos de segurança (CSP, bloqueio de iframe) e cache.
  O Web Analytics da Cloudflare, ligado no painel, já está liberado.
  Script de terceiro novo precisa ser liberado na CSP desse arquivo.
- `dist/404.html`: gerado no build; endereço que não existe responde 404.
- `netlify.toml`: só para preview no Netlify.

## Estrutura

- `src/pages/Sales.tsx`: página completa
- `src/components/SampleForm.tsx`: pedido da amostra por e-mail
- `src/pages/Privacy.tsx` e `src/data/privacy.ts`: política, contato e data
- `src/components/CookieNotice.tsx` e `src/lib/consent.ts`: aviso de cookies
- `src/pages/NotFound.tsx`: página 404
- `src/data/sales.ts`: conteúdo editável (textos, preços, links da Kiwify,
  imagens e IDs de eventos). O JSON-LD do Google sai daqui no build
- `index.html`: title, description e Open Graph
- `src/styles/clh-tokens.css`: design system (tokens e componentes)
- `docs/design-system.md`: tokens, variantes de logo, contrastes e regras
- `public/images/logo/`: logo em paths (principal, negativa, mono preta, ícone)
- `public/images/vendas/`: capas dos livros e fotos do kit
- `public/images/paginas/`: as 10 páginas reais da amostra, tiradas do PDF.
  Se o PDF mudar, gerar de novo
- `public/images/email/`: imagens dos e-mails do Brevo (`email-logo.png`,
  `email-amostra.jpg`, `email-livros.jpg`). O site não usa, mas os e-mails já
  enviados apontam para `/images/email/...`: não renomear, mover nem apagar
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

## Eventos (Meta Pixel e GA4)

Configuração única em `src/data/sales.ts` → `SALES.analytics`:

- `gaMeasurementId`: GA4 da Colorful, **ligado** (`G-DSRZWZW6HV`).
- `metaPixelId`: Pixel da Meta da Colorful, **ligado** (`1532324778749041`).

Tudo abaixo só vale depois do aceite. ID vazio = o script daquela ferramenta não carrega e nada dispara. O GA4 entra
direto pelo `gtag.js`, sem GTM. O site dispara (ver `src/lib/analytics.ts`):

| Ação | Meta Pixel | GA4 | Valor |
|---|---|---|---|
| Abrir a página | `ViewContent` | `view_item` | Kit R$ 24,90 BRL (`JDhKajU`) |
| Clicar em qualquer CTA Kiwify | `AddToCart` | `begin_checkout` | Kit 24,90 (`JDhKajU`); ABC, Formas e Números 12,90 (`Klv55cT`, `Ihul0im`, `l2Ky5YC`), com `content_ids` e `content_name` |
| Pedir a amostra (só quando o Brevo aceita o envio) | `Lead` | `generate_lead` | `content_category: amostra_gratis` |

O mesmo Pixel está nos 4 produtos da Kiwify, e a página de compra dela já manda
`InitiateCheckout` ao abrir. Por isso o site manda `AddToCart` no clique: **não
voltar para `InitiateCheckout`**, senão a Meta conta dobrado.

A página `/privacidade` manda só `PageView` e `page_view`.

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

Até 767 px, com "Amostra grátis" e "Kit R$ 24,90". Some na abertura, na
amostra e na oferta, onde os mesmos botões já estão na tela.

## Amostra grátis (Brevo)

`src/components/SampleForm.tsx` envia o e-mail para o formulário "Amostra
grátis" do Brevo (`SALES.sampleFormUrl`). O Brevo pede a confirmação do
endereço e só depois manda o PDF. Os outros botões de amostra levam a `#amostra`.

- `MARKETING_CONSENT=1` só vai quando a pessoa marca o aceite de ofertas.
- O Brevo responde sucesso até para e-mail inválido: a conferência é no site.
- Sem JavaScript, o formulário abre a resposta na página do Brevo.
- `public/amostra-gratis-10-desenhos.pdf` não pode mudar de endereço: o
  e-mail do Brevo aponta para ele.
- Se o endereço do formulário mudar de domínio, atualizar `connect-src` e
  `form-action` em `public/_headers`.

## Checkouts (Kiwify)

- Kit completo R$ 24,90 — https://pay.kiwify.com.br/JDhKajU
- ABC Animais e Coisas R$ 12,90 — https://pay.kiwify.com.br/Klv55cT
- Formas, Letras e Números R$ 12,90 — https://pay.kiwify.com.br/Ihul0im
- Colorir por Números R$ 12,90 — https://pay.kiwify.com.br/l2Ky5YC

O valor riscado na página é a soma dos 3 avulsos: 3 × R$ 12,90 = R$ 38,70.
Kit R$ 24,90, economia de R$ 13,80. Se um preço mudar, atualizar os três em
`src/data/sales.ts`.
