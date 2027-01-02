"""Monta as capas dos kits e as imagens de compartilhamento (og).

Só composição: usa as capas e páginas reais que já estão em public/images,
sempre inteiras. Nada aqui é ilustração nova. Livros, kits, títulos e contagens
vêm de src/data/catalog.ts.

Uso, na raiz do projeto (o npm antes lê o catálogo):
  npm run artes                          refaz só o que mudou
  npm run artes -- og/home og/abc        refaz estas, mesmo sem mudança
  npm run artes -- --novos               refaz as dos livros novos (capa trocada)
  npm run artes -- pdf/amostra           refaz a última página do PDF da amostra
  npm run artes -- --conferida vendas/kit-pedagogico
      a arte é do dono e já foi trocada à mão: só anota que está em dia
O que cada arte mostra fica anotado em src/data/artes.json, e o build para se
alguma estiver desatualizada.
Precisa de: pip install playwright pillow pymupdf && playwright install chromium
"""
import argparse
import io
import json
import pathlib
import random

from PIL import Image
from playwright.sync_api import sync_playwright

from pdf_amostra import trocar_ultima_pagina

ROOT = pathlib.Path(__file__).resolve().parent.parent
PUB = ROOT / "public"
VENDAS = "images/vendas"
ANOTADO = ROOT / "src/data/artes.json"
# Montagem feita pelo dono: o script não refaz.
DO_DONO = {"vendas/kit-pedagogico"}


def uri(path):
    return (PUB / path.lstrip("/")).as_uri()


def capa(livro, altura):
    return f'<img class="capa" src="{uri(livro["cover"] + "-720.jpg")}" style="height:{altura:.0f}px">'


def confete(largura, altura, cores, semente, livre):
    """Estrelas e tiras só nas bordas: `livre` é a caixa do conteúdo (x0, y0, x1, y1)."""
    sorteio = random.Random(semente)
    pontos, itens = [], []
    while len(itens) < 26:
        x, y = sorteio.uniform(10, largura - 40), sorteio.uniform(10, altura - 40)
        if livre[0] - 45 < x < livre[2] + 10 and livre[1] - 45 < y < livre[3] + 10:
            continue
        if any(abs(x - a) < 80 and abs(y - b) < 80 for a, b in pontos):
            livre = tuple(v + (0.5 if i < 2 else -0.5) for i, v in enumerate(livre))
            continue
        pontos.append((x, y))
        cor, giro = cores[len(itens) % len(cores)], sorteio.randint(-50, 50)
        forma = (
            f'<path d="M15 1l4 9 10 1-7.5 7 2 10L15 23l-8.5 5 2-10L1 11l10-1z" fill="{cor}"/>'
            if len(itens) % 2
            else f'<rect x="2" y="10" width="28" height="11" rx="4" fill="{cor}"/>'
        )
        itens.append(f'<svg width="32" height="32" style="left:{x}px;top:{y}px;transform:rotate({giro}deg)">{forma}</svg>')
    return "".join(itens)


CSS = f"""
@font-face {{ font-family: Baloo; src: url({uri("fonts/baloo-2-latin-wght-normal.woff2")}); font-weight: 400 800; }}
* {{ box-sizing: border-box; margin: 0; }}
body {{ position: relative; overflow: hidden; font-family: Baloo; font-weight: 800; }}
body > svg {{ position: absolute; }}
.capa {{ display: block; width: auto; border-radius: 10px; box-shadow: 0 4px 8px rgb(24 6 56 / .22), 0 14px 28px rgb(24 6 56 / .28); }}
.fila {{ display: flex; justify-content: center; align-items: center; }}
.kit {{ position: relative; height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; }}
.kit h1 {{ text-align: center; line-height: .92; letter-spacing: -.01em; }}
.pilula {{ padding: 12px 38px 8px; border-radius: 99px; background: #5b21b6; color: #fff; font-size: 40px; line-height: 1.2; white-space: nowrap; }}
.og {{ position: relative; height: 100%; display: flex; align-items: center; justify-content: space-between; gap: 48px; padding: 0 72px; background: #5b21b6; color: #fff; }}
.og h1 {{ font-size: 66px; line-height: 1.04; text-wrap: balance; }}
.og p {{ width: fit-content; margin-top: 28px; padding: 9px 28px 5px; border-radius: 99px; background: #f59e0b; color: #111; font-size: 32px; line-height: 1.3; white-space: nowrap; }}
.logo {{ display: block; height: 132px; margin-bottom: 34px; }}
.folha {{ height: 390px; background: #fff; border-radius: 3px; box-shadow: 0 14px 28px rgb(24 6 56 / .35); }}
"""

LOGO = f'<img class="logo" src="{uri("images/logo/mao-empilhada-negativa.svg")}">'


def og(titulo, etiqueta, visual):
    return 1200, 630, f'<div class="og"><div>{LOGO}<h1>{titulo}</h1><p>{etiqueta}</p></div>{visual}</div>'


def fila(livros, altura, vao):
    return f'<div class="fila" style="gap:{vao}px">{"".join(capa(livro, altura) for livro in livros)}</div>'


def grade(livros, largura, altura, teto, vao):
    """Capas em fileiras iguais, no maior tamanho que cabe em largura x altura."""
    melhor = (0, [])
    for por_fila in range(1, len(livros) + 1):
        linhas = [livros[i : i + por_fila] for i in range(0, len(livros), por_fila)]
        lados = [(largura - vao * (len(n) - 1)) / sum(720 / v["coverHeight"] for v in n) for n in linhas]
        cabe = min(teto, (altura - vao * (len(linhas) - 1)) / len(linhas), *lados)
        if cabe > melhor[0]:
            melhor = (cabe, linhas)
    return f'<div style="display:grid;gap:{vao}px;flex:none">{"".join(fila(n, melhor[0], vao) for n in melhor[1])}</div>'


def etiqueta(livros):
    return f'{sum(v["drawings"] for v in livros)} desenhos • {len(livros)} livros em PDF A4'


def arte_kit(kit, livros, rotulo=None):
    """Kit de atividades (`titulo`) é um PDF só: capa maior e sem "PARA COLORIR"."""
    titulo = kit.get("titulo")
    nome, rodape = (t.upper() for t in titulo or (kit["name"].split(" ", 1)[-1], "para colorir"))
    corpo = min(138, 138 * 11 / len(nome))
    borda = "color:#fff;-webkit-text-stroke:22px #0b5f63;paint-order:stroke fill"
    return 1080, 1080, (
        "<style>body{background:linear-gradient(#19b3a4,#0f8f88)}</style>"
        + confete(1080, 1080, ["#f8b43f", "#ffffff", "#ff8a5c", "#c9b3f2"], 7, (150, 110, 930, 950))
        + f'<div class="kit" style="gap:44px"><h1 style="{borda}">'
        f'<div style="font-size:150px">KIT</div><div style="font-size:{corpo:.0f}px">{nome}</div>'
        '<div style="font-size:84px;margin-top:4px">' + rodape + "</div></h1>"
        + grade(livros, 1016, 470, 460 if titulo else 338, 20)
        + f'<div class="pilula">{rotulo or etiqueta(livros)}</div></div>'
    )


def arte_biblioteca(livros, nome="COMPLETA", rotulo=None):
    return 1080, 1080, (
        "<style>body{background:linear-gradient(#fbc45c,#f59e0b)}</style>"
        + confete(1080, 1080, ["#ffffff", "#5b21b6", "#ff7a4d", "#fff3d6"], 11, (130, 60, 950, 1000))
        + '<div class="kit" style="gap:26px"><h1 style="color:#5b21b6;-webkit-text-stroke:18px #fff;paint-order:stroke fill">'
        '<div style="font-size:122px">BIBLIOTECA</div><div style="font-size:122px">' + nome + '</div></h1>'
        + grade(livros, 960, 632, 306, 20)
        + f'<div class="pilula">{rotulo or etiqueta(livros)}</div></div>'
    )


def folhas(numeros):
    imgs = "".join(f'<img class="folha" src="{uri(f"images/paginas/pagina-{n:02d}.webp")}">' for n in numeros)
    return f'<div class="fila" style="gap:16px;flex:none">{imgs}</div>'


def montar(nome, dados):
    """nome: "og/<endereço>" ou "vendas/<endereço do kit>", como em artes.json."""
    tipo, slug = nome.split("/")
    livros = {livro["slug"]: livro for livro in dados["books"]}
    if slug == "home":
        todos = dados["books"] + dados["colecao"]["capas"]
        return og("Desenhos para colorir e&nbsp;imprimir", dados["colecao"]["etiqueta"], grade(todos, 490, 542, 262, 12))
    if slug == "amostra-gratis":
        return og("10 desenhos grátis", "Receba o PDF por e-mail", folhas([1, 5]))
    novo = next((n for n in dados["novos"] if n["slug"] == slug), None)
    if novo:
        capas, rotulo = novo["capas"], novo["etiqueta"]
        if tipo == "vendas":
            return arte_biblioteca(capas, "EXPANDIDA", rotulo) if slug == "biblioteca-expandida" else arte_kit(novo, capas, rotulo)
        return og(novo["name"], rotulo, grade(capas, *((402, 540, 540, 0) if len(capas) == 1 else (600, 542, 420, 14))))
    if slug in livros:
        livro = livros[slug]
        return og(livro["name"], f'{livro["drawings"]} desenhos em PDF A4', grade([livro], 402, 540, 540, 0))
    kit = next(k for k in dados["kits"] if k["slug"] == slug)
    dentro = [v for v in dados["books"] if v["slug"] in kit["bookSlugs"]]
    if tipo == "og":
        desenhos = sum(v["drawings"] for v in dentro)
        return og(kit["title"].replace("Completa para Colorir", "Completa"), f"{desenhos} desenhos em PDF A4", grade(dentro, 600, 542, 262, 14))
    return arte_biblioteca(dentro) if slug == "biblioteca-completa" else arte_kit(kit, dentro)


def main():
    opcoes = argparse.ArgumentParser()
    opcoes.add_argument("artes", nargs="*")
    opcoes.add_argument("--conferida", action="store_true")
    opcoes.add_argument("--novos", action="store_true", help="refaz as artes de todos os livros novos, depois de trocar capa")
    opcoes.add_argument("--dados", type=pathlib.Path, default=ROOT / "dist-server/catalogo.json")
    opcoes.add_argument("--saida", type=pathlib.Path, help="pasta de teste: não mexe em public/ nem em artes.json")
    op = opcoes.parse_args()
    dados = json.loads(op.dados.read_text("utf8"))
    certo = dados["content"]
    anotado = json.loads(ANOTADO.read_text("utf8")) if ANOTADO.exists() else {}
    novos = {n["slug"] for n in dados["novos"]}
    fazer = [n for n in certo if op.novos and n.split("/")[1] in novos] or op.artes or [nome for nome in certo if anotado.get(nome) != certo[nome]]
    estranhas = [n for n in fazer if n not in certo and n != "og/amostra-gratis"]
    if estranhas:
        raise SystemExit(f"arte desconhecida: {estranhas}. Existem: {list(certo)}")

    def anotar(feitas):
        novo = {n: certo[n] if n in feitas else anotado.get(n) for n in certo}
        ANOTADO.write_text(json.dumps({n: v for n, v in novo.items() if v}, indent=2) + "\n", "utf8", newline="\n")

    if op.conferida:
        return anotar(op.artes)
    if not op.saida:
        for nome in DO_DONO & set(fazer):
            print(f"{nome}: arte do dono. Troque o arquivo e rode npm run artes -- --conferida {nome}")
    fazer = [n for n in fazer if n not in DO_DONO]
    if not fazer:
        return print("nenhuma arte para refazer")
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()
        rascunho = ROOT / "dist-server" / "arte.html"
        rascunho.parent.mkdir(exist_ok=True)

        def foto(arte):
            largura, altura, corpo = arte
            page.set_viewport_size({"width": largura, "height": altura})
            rascunho.write_text(f'<meta charset="utf-8"><style>{CSS}html,body{{height:{altura}px}}</style>{corpo}', "utf8")
            page.goto(rascunho.as_uri())
            page.evaluate("document.fonts.ready")
            # Confete nunca encosta em capa, título ou etiqueta.
            page.evaluate(
                """() => { const caixas = [...document.querySelectorAll('.kit .capa,.kit h1 div,.pilula')].map(e => {
                  const faixa = document.createRange(); faixa.selectNodeContents(e);
                  return (e.tagName === 'DIV' && !e.className ? faixa : e).getBoundingClientRect() });
                  document.querySelectorAll('body > svg').forEach(s => { const r = s.getBoundingClientRect();
                    if (caixas.some(c => r.right > c.left - 16 && r.left < c.right + 16 && r.bottom > c.top - 16 && r.top < c.bottom + 16)) s.remove() }) }"""
            )
            # Nenhuma capa, título ou etiqueta pode passar da borda.
            fora = page.evaluate(
                """() => [...document.querySelectorAll('.capa,.folha,h1,.pilula,.og p')].filter(e => {
                  const r = e.getBoundingClientRect();
                  return r.left < 20 || r.top < 20 || r.right > innerWidth - 20 || r.bottom > innerHeight - 20 }).length"""
            )
            if fora:
                raise SystemExit(f"{fora} elemento(s) fora da margem: {corpo[:400]}")
            return Image.open(io.BytesIO(page.screenshot())).convert("RGB")

        arquivos = {f"vendas/{k['slug']}": k["image"].rsplit("/", 1)[-1] for k in dados["kits"] + [n for n in dados["novos"] if "image" in n]}
        for nome in fazer:
            if nome == "pdf/amostra":
                trocar_ultima_pagina(browser, dados, PUB, op.saida)
                print("feita:", nome)
                continue
            imagem = foto(montar(nome, dados))
            pasta = (op.saida or PUB / "images") / nome.split("/")[0]
            pasta.mkdir(parents=True, exist_ok=True)
            if nome in arquivos:
                for lado in (560, 1080):
                    imagem.resize((lado, lado), Image.LANCZOS).save(pasta / f"{arquivos[nome]}-{lado}.webp", quality=84, method=6)
            else:
                imagem.save(pasta / f"{nome.split('/')[1]}.jpg", quality=84, optimize=True, progressive=True)
            print("feita:", nome)
        browser.close()
    if not op.saida:
        anotar(fazer)


main()
