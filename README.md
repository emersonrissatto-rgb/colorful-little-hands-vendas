# Colorful Little Hands — site de vendas

Site separado e próprio da página de vendas do **Kit Pedagógico para Colorir**.
A Home (`/`) **é** a página de vendas: uma única rota, sem `/vendas`.

Fonte: código aprovado no PR #1 do repositório `Portfolio` (que permanece
aberto e intocado por esta migração). Stack Vite + React + TypeScript,
mesma do Portfolio.

## Rodar localmente

```sh
npm install
npm run dev      # http://localhost:5173/
npm run build    # tsc --noEmit && vite build -> dist/
npm run preview  # serve dist/
```

## Deploy (Cloudflare Workers)

Produção como os outros projetos do dono: **Workers · Assets**, servindo
`dist/` com `not_found_handling = single-page-application` (ver `wrangler.json`).

```sh
npm install
npm run deploy   # wrangler deploy -> https://colorful-little-hands-vendas.<conta>.workers.dev
```

O `npm run deploy` gera a URL `*.workers.dev` automaticamente. Essa é a URL de
preview/pronta para usar até o domínio final ser conectado.

**Domínio final definido:** `https://colorfullh.emersonrdsgn.com.br/` — já está
em `index.html` (canonical, `og:url`, `og:image`, `twitter:image`) e em
`src/data/sales.ts` (`SALES.meta`). Nunca usar URL de preview nestas metas.

Preview já publicado (deploy feito com token temporário, já que nesta máquina
não há `CLOUDFLARE_API_TOKEN`): https://colorful-little-hands-vendas.midi-referee.workers.dev

> A conta temporária precisa ser reivindicada em até 60 minutos pelo dono:
> https://dash.cloudflare.com/claim-preview?claimToken=pBIJWz31ELEz--2zuyYSVBK5TrEUU8D7EVjL5_XWvJQ
> Para um deploy permanente, configurar `CLOUDFLARE_API_TOKEN` e rodar
> `npm run deploy` na conta Cloudflare do dono (aí a URL será
> `https://colorful-little-hands-vendas.<conta>.workers.dev`).

### Conectar o domínio final (clique do dono no Cloudflare dele)

O dono confirmou a zona `emersonrdsgn.com.br` na Cloudflare (NS elias/irena).
O subdomínio `colorfullh` ainda não existe no DNS — **isso é uma ação no painel
do dono**, não dá para fazer daqui sem as credenciais dele. Não foi adicionada
rota `custom_domain` ao `wrangler.json` de propósito: numa conta temporária ou
diferente da dona da zona, o `wrangler deploy` tentaria criar rota/DNS na conta
errada. O fluxo abaixo é o padrão confiável para Workers com assets estáticos
(cria rota + DNS + HTTPS automaticamente):

1. Se ainda não reivindicou o worker de preview, abrir o link de claim do
   README (válido por 60 min) — ou, melhor, configurar `CLOUDFLARE_API_TOKEN`
   da conta do dono e rodar `npm run deploy` para gerar o worker definitivo.
2. No Cloudflare: **Workers & Pages → colorful-little-hands-vendas → Settings
   → Domains & Routes → Add → Custom Domain**.
3. Digitar **colorfullh.emersonrdsgn.com.br** e confirmar. Como a zona
   `emersonrdsgn.com.br` está na mesma conta, a Cloudflare cria o registro DNS
   e o certificado HTTPS sozinha; não é preciso criar o subdomínio antes.
4. Alternativa por DNS (se o domínio estivesse em outro provedor): criar
   `CNAME colorfullh -> colorful-little-hands-vendas.<conta>.workers.dev` e
   aguardar propagação/SSL. Use a URL `workers.dev` **definitiva** da conta do
   dono, nunca a temporária `midi-referee` deste preview.

Depois de conectado, conferir `https://colorfullh.emersonrdsgn.com.br/` e o
 compartilhamento (as metas já apontam para esse domínio).

## Netlify preview

`netlify.toml` configura build (`npm run build`), `publish = dist` e fallback
SPA para deep links. Conectar este repo no Netlify gera o deploy preview; a
produção continua no Workers, sem conflito.

## Estrutura

- `src/Sales.tsx` — página completa (hero, benefícios, galeria, como funciona,
  oferta, avulsos, garantia, FAQ, rodapé)
- `src/data/sales.ts` — todo o conteúdo editável: textos, preços, links da
  Kiwify, imagens, alts e metas
- `src/styles/clh-tokens.css` — design system (tokens + componentes)
- `docs/design-system.md` — tokens, variantes de logo, contrastes AA, uso
- `public/images/logo/` — logo em paths (principal, negativa, mono-preta, ícone)
- `public/images/vendas/` — combo e "Por dentro do kit" + capas dos avulsos
- `public/kit-pedagogico-og-1200x630.jpg` — prévia de compartilhamento
- `wrangler.json`, `netlify.toml` — deploys

## Checkouts (Kiwify)

- Kit completo R$ 24,90 — https://pay.kiwify.com.br/JDhKajU
- ABC Animais e Coisas R$ 12,90 — https://pay.kiwify.com.br/Klv55cT
- Formas, Letras e Números R$ 12,90 — https://pay.kiwify.com.br/Ihul0im
- Colorir por Números R$ 12,90 — https://pay.kiwify.com.br/l2Ky5YC

Economia: 3 × R$ 12,90 = R$ 38,70; kit R$ 24,90; economia R$ 13,80.
