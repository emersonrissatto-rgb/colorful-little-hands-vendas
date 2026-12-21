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
preview/pronta para usar enquanto o domínio final não é decidido.

Preview já publicado (deploy feito com token temporário, já que nesta máquina
não há `CLOUDFLARE_API_TOKEN`): https://colorful-little-hands-vendas.midi-referee.workers.dev

> A conta temporária precisa ser reivindicada em até 60 minutos pelo dono:
> https://dash.cloudflare.com/claim-preview?claimToken=pBIJWz31ELEz--2zuyYSVBK5TrEUU8D7EVjL5_XWvJQ
> Para um deploy permanente, configurar `CLOUDFLARE_API_TOKEN` e rodar
> `npm run deploy` na conta Cloudflare do dono (aí a URL será
> `https://colorful-little-hands-vendas.<conta>.workers.dev`).

### Domínio final (passo que depende do dono)

O dono ainda precisa dizer o domínio ou subdomínio exato (ex.:
`vendas.exemplododono.com.br` — **nome não informado, não inventar**). Com o
nome em mãos, no Cloudflare:

1. **Workers & Pages → colorful-little-hands-vendas → Settings → Domains & Routes → Add → Custom Domain**.
2. Digitar o domínio/subdomínio final e confirmar; a Cloudflare cria o DNS
   quando o domínio está na mesma conta.
3. Se o domínio estiver em outro provedor, adicionar manualmente o registro
   que a tela mostrar (`CNAME` para
   `colorful-little-hands-vendas.<conta>.workers.dev`, ou `A` com os IPs da
   Cloudflare quando for domínio raiz/apex) e aguardar a propagação/SSL.

Enquanto isso, `index.html` usa `og:image` relativo (`/kit-pedagogico-og-1200x630.jpg`),
que funciona em qualquer domínio. Ao definir o domínio final, trocar para a
URL absoluta: `https://<dominio-final>/kit-pedagogico-og-1200x630.jpg` (o
campo fica em `src/data/sales.ts`, `SALES.meta.ogImage`, e também no
`index.html`). Nunca colar URL de preview de deploy no compartilhamento.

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
