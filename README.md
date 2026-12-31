# Colorful Little Hands — site de vendas

Site separado e próprio da página de vendas do **Kit Pedagógico para Colorir**.
A Home (`/`) é a página de vendas: uma única rota.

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

- `public/_headers`: cabeçalhos de segurança (CSP, bloqueio de iframe) e cache.
  O Web Analytics da Cloudflare, ligado no painel, já está liberado.
  Script de terceiro novo precisa ser liberado na CSP desse arquivo.
- `dist/404.html`: gerado no build; endereço que não existe responde 404.
- `netlify.toml`: só para preview no Netlify.

## Estrutura

- `src/pages/Sales.tsx`: página completa
- `src/components/SampleForm.tsx`: pedido da amostra por e-mail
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
- `public/fonts/`: Baloo 2 e Nunito (licença OFL)

## Eventos (Meta Pixel e GA4)

Configuração única em `src/data/sales.ts` → `SALES.analytics`:

- `metaPixelId` — ID do Meta Pixel (só números).
- `gaMeasurementId` — ID do GA4 (`G-...`).

**Vazios (estado atual) = nenhum script de tracking é carregado, nenhum evento
dispara e nenhum erro acontece.** Quando o dono preencher os IDs reais, o site
carrega leve (stub + script async, ver `src/lib/analytics.ts`) e dispara:

| Ação | Meta Pixel | GA4 | Valor |
|---|---|---|---|
| Abrir a página | `ViewContent` | `view_item` | Kit R$ 24,90 BRL (`JDhKajU`) |
| Clicar em qualquer CTA Kiwify | `InitiateCheckout` | `begin_checkout` | Kit 24,90 (`JDhKajU`); ABC, Formas e Números 12,90 (`Klv55cT`, `Ihul0im`, `l2Ky5YC`), com `content_ids` e `content_name` |
| Pedir a amostra (só quando o Brevo aceita o envio) | `Lead` | `generate_lead` | `content_category: amostra_gratis` |

### Como testar com IDs dummy (sem publicar)

1. Em `src/data/sales.ts`, pôr temporariamente `metaPixelId: "1234567890"` e
   `gaMeasurementId: "G-DUMMYTESTE"` (nunca commitar assim).
2. `npm run build && npm run preview`, abrir a página no navegador.
3. No DevTools: em Rede aparecem pedidos para `connect.facebook.net` e
   `www.googletagmanager.com`; no Console, `window.fbq.queue` lista
   `PageView`/`ViewContent` e, após clicar nos CTAs, `InitiateCheckout`
   com os valores da tabela. O `Lead` sai no envio do formulário: simular a
   resposta do Brevo, para não criar cadastro de teste. No GA4, usar o DebugView.
4. Voltar os IDs para `""`, rebuildar e conferir que nenhum pedido de tracking
   sai.

Só o dono preenche: os IDs reais do Pixel e do GA4 dele. Sem eles, nada muda
para o visitante.

O e-mail da pessoa nunca vai nos eventos. No painel do Meta, manter desligada
a correspondência avançada automática, que lê campos de formulário.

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
