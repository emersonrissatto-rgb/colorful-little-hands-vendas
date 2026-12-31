"""Monta as capas dos kits novos e as imagens de compartilhamento (og).

Só composição: usa as capas e páginas reais que já estão em public/images,
sempre inteiras. Nada aqui é ilustração nova.

Uso (na raiz do projeto): python scripts/gerar-artes.py
Precisa de: pip install playwright pillow && playwright install chromium
"""
import io
import pathlib
import random

from PIL import Image
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
PUB = ROOT / "public"
VENDAS = "images/vendas"
PERSONAGENS = ["capivara", "axolote", "squish", "carrinhos"]
PEDAGOGICOS = ["abc", "formas", "numeros"]


def uri(path):
    return (PUB / path).as_uri()


def capa(nome, altura):
    return f'<img class="capa" src="{uri(f"{VENDAS}/capa-{nome}-720.jpg")}" style="height:{altura}px">'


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
.logo {{ position: relative; display: block; height: 104px; aspect-ratio: 554/418; overflow: hidden; margin-bottom: 26px; }}
.logo img {{ position: absolute; top: -9.09%; left: -53.79%; width: 207.58%; }}
.folha {{ height: 390px; background: #fff; border-radius: 3px; box-shadow: 0 14px 28px rgb(24 6 56 / .35); }}
"""

LOGO = f'<span class="logo"><img src="{uri("images/logo/logo-negativa-branca.svg")}"></span>'


def og(titulo, etiqueta, visual):
    return 1200, 630, f'<div class="og"><div>{LOGO}<h1>{titulo}</h1><p>{etiqueta}</p></div>{visual}</div>'


def fila(nomes, altura, vao):
    return f'<div class="fila" style="gap:{vao}px">{"".join(capa(n, altura) for n in nomes)}</div>'


def grade(linhas, altura, vao):
    return f'<div style="display:grid;gap:{vao}px;flex:none">{"".join(fila(n, altura, vao) for n in linhas)}</div>'


def kit_personagens():
    fundo = "background:linear-gradient(#19b3a4,#0f8f88)"
    borda = "color:#fff;-webkit-text-stroke:22px #0b5f63;paint-order:stroke fill"
    return 1080, 1080, (
        f'<style>body{{{fundo}}}</style>'
        + confete(1080, 1080, ["#f8b43f", "#ffffff", "#ff8a5c", "#c9b3f2"], 7, (150, 110, 930, 950))
        + f'<div class="kit" style="gap:44px"><h1 style="{borda}">'
        '<div style="font-size:150px">KIT</div><div style="font-size:138px">PERSONAGENS</div>'
        '<div style="font-size:84px;margin-top:4px">PARA COLORIR</div></h1>'
        + fila(PERSONAGENS, 338, 20)
        + '<div class="pilula">200 desenhos • 4 livros em PDF A4</div></div>'
    )


def biblioteca():
    fundo = "background:linear-gradient(#fbc45c,#f59e0b)"
    return 1080, 1080, (
        f'<style>body{{{fundo}}}</style>'
        + confete(1080, 1080, ["#ffffff", "#5b21b6", "#ff7a4d", "#fff3d6"], 11, (130, 60, 950, 1000))
        + '<div class="kit" style="gap:26px"><h1 style="color:#5b21b6;-webkit-text-stroke:18px #fff;paint-order:stroke fill">'
        '<div style="font-size:122px">BIBLIOTECA</div><div style="font-size:122px">COMPLETA</div></h1>'
        + fila(PERSONAGENS, 306, 20)
        + fila(PEDAGOGICOS, 306, 20)
        + '<div class="pilula">350 desenhos • 7 livros em PDF A4</div></div>'
    )


def folhas(numeros):
    imgs = "".join(f'<img class="folha" src="{uri(f"images/paginas/pagina-{n:02d}.webp")}">' for n in numeros)
    return f'<div class="fila" style="gap:16px;flex:none">{imgs}</div>'


ETIQUETA = "50 desenhos em PDF A4"
OG = {
    "home": og("Desenhos para colorir e&nbsp;imprimir", "7 livros em PDF A4", grade([PERSONAGENS, PEDAGOGICOS], 210, 14)),
    "biblioteca-completa": og("Biblioteca Completa", "350 desenhos em PDF A4", grade([PERSONAGENS, PEDAGOGICOS], 196, 12)),
    "kit-personagens": og("Kit Personagens para&nbsp;Colorir", "200 desenhos em PDF A4", grade([PERSONAGENS[:2], PERSONAGENS[2:]], 262, 18)),
    "kit-pedagogico": og("Kit Pedagógico para&nbsp;Colorir", "150 desenhos em PDF A4", grade([PEDAGOGICOS], 244, 14)),
    "amostra-gratis": og("10 desenhos grátis", "Receba o PDF por e-mail", folhas([1, 5]) ),
    "capivara": og("Capivara e Amigos do&nbsp;Brasil", ETIQUETA, capa("capivara", 540)),
    "axolote": og("Axolote Fofo com o&nbsp;Lote", ETIQUETA, capa("axolote", 540)),
    "squish": og("Turma Squish&nbsp;BR", ETIQUETA, capa("squish", 540)),
    "carrinhos": og("Carrinhos Heróis da&nbsp;Cidade", ETIQUETA, capa("carrinhos", 540)),
    "abc": og("ABC Animais e&nbsp;Coisas", ETIQUETA, capa("abc", 520)),
    "formas-letras-numeros": og("Formas, Letras e&nbsp;Números", ETIQUETA, capa("formas", 520)),
    "colorir-por-numeros": og("Colorir por&nbsp;Números", ETIQUETA, capa("numeros", 520)),
}


def main():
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

        for nome, arte in {"kit-personagens": kit_personagens(), "biblioteca-completa": biblioteca()}.items():
            imagem = foto(arte)
            for lado in (560, 1080):
                imagem.resize((lado, lado), Image.LANCZOS).save(PUB / VENDAS / f"{nome}-{lado}.webp", quality=84, method=6)
        for nome, arte in OG.items():
            foto(arte).save(PUB / "images/og" / f"{nome}.jpg", quality=84, optimize=True, progressive=True)
        browser.close()


main()
