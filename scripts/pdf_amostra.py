"""Última página do PDF da amostra grátis: oferta do Kit Pedagógico.

Livros, idades e preços vêm do catálogo. As outras páginas não são tocadas.
Quem chama é scripts/gerar-artes.py (npm run artes).
"""
import pathlib

import pymupdf

ARQUIVO = "amostra-gratis-10-desenhos.pdf"
SITE = "https://colorfullittlehands.emersonrdsgn.com.br"


def preco(centavos):
    return f"R$&nbsp;{centavos // 100},{centavos % 100:02d}"


def pagina(dados, pub):
    kit = next(k for k in dados["kits"] if k["slug"] == "kit-pedagogico")
    livros = [v for v in dados["books"] if v["slug"] in kit["bookSlugs"]]
    desenhos = sum(v["drawings"] for v in livros)
    fonte = (pub / "fonts/baloo-2-latin-wght-normal.woff2").as_uri()
    cartoes = "".join(
        f'<a href="{SITE}/{v["slug"]}"><img src="{(pub / v["cover"].lstrip("/")).as_uri()}-720.jpg">'
        f'<h2>{v["name"]}</h2><p>{v["age"]} · {v["drawings"]} desenhos</p><b>{preco(v["priceCents"])}</b></a>'
        for v in livros
    )
    fatos = [("PDF A4", "pronto para imprimir"), ("Sem tela", "atividade no papel"), (kit["age"], "traço grosso e fácil")]
    return f"""<!doctype html><meta charset="utf-8"><title>Amostra grátis</title><style>
@font-face {{ font-family: Baloo; src: url({fonte}); font-weight: 400 800; }}
@page {{ size: 210mm 297mm; margin: 0; }}
* {{ box-sizing: border-box; margin: 0; }}
body {{ width: 210mm; height: 296.8mm; overflow: hidden; background: #fff; font: 500 15.5px/1.3 Baloo; color: #57534e; text-align: center; -webkit-print-color-adjust: exact; }}
a {{ color: inherit; text-decoration: none; }}
header {{ height: 185px; padding-top: 44px; border-bottom: 6px solid #f59e0b; background: #5b21b6; color: #efe9f8; font-size: 18px; }}
h1 {{ margin-bottom: 14px; font-size: 38px; font-weight: 700; line-height: 1.2; color: #fff; }}
main {{ padding: 60px 54px 0; }}
.livros, .fatos {{ display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }}
.livros img {{ display: block; width: 100%; border-radius: 6px; }}
h2 {{ display: grid; place-items: center; min-height: 52px; margin: 14px 0 6px; font-size: 20px; font-weight: 700; line-height: 1.25; text-wrap: balance; color: #2e1065; }}
.livros b {{ font-size: 22px; font-weight: 700; color: #5b21b6; }}
.kit {{ display: block; margin: 40px 0; padding: 34px 20px 30px; border-radius: 20px; background: #f59e0b; color: #111; font-size: 16.5px; }}
.kit b {{ display: block; margin-bottom: 8px; font-size: 28px; font-weight: 700; line-height: 1.2; }}
.fatos div {{ padding: 14px 10px 12px; border-radius: 14px; background: #efe9f8; font-size: 14.5px; }}
.fatos b {{ display: block; font-size: 19px; font-weight: 700; color: #5b21b6; }}
.site {{ display: block; margin-top: 48px; font-size: 25px; font-weight: 700; color: #5b21b6; }}
.mais {{ display: inline-block; margin-top: 6px; font-size: 15.5px; text-decoration: underline; text-underline-offset: 3px; }}
</style><header><h1>Conheça o Kit Pedagógico</h1>{len(livros)} livros em PDF A4 para imprimir em casa</header>
<main><div class="livros">{cartoes}</div>
<a class="kit" href="{SITE}/{kit["slug"]}"><b>Leve os {len(livros)} livros no kit por {preco(kit["priceCents"])}</b>{desenhos} desenhos · imprima quantas vezes quiser · garantia de 7 dias</a>
<div class="fatos">{"".join(f"<div><b>{a}</b>{b}</div>" for a, b in fatos)}</div>
<a class="site" href="{SITE}/">{SITE.split("//")[1]}</a>
<a class="mais" href="{SITE}/kit-personagens">Veja também os livros de personagens</a></main>"""


def trocar_ultima_pagina(browser, dados, pub, saida=None):
    rascunho = pathlib.Path(__file__).resolve().parent.parent / "dist-server/pdf.html"
    rascunho.write_text(pagina(dados, pub), "utf8")
    aba = browser.new_page()
    aba.goto(rascunho.as_uri())
    aba.evaluate("document.fonts.ready")
    if aba.evaluate("document.querySelector('.mais').getBoundingClientRect().bottom > 1100"):
        raise SystemExit("PDF da amostra: a última página não coube em uma folha")
    nova = pymupdf.open("pdf", aba.pdf(prefer_css_page_size=True, print_background=True))
    aba.close()
    if len(nova) != 1:
        raise SystemExit(f"PDF da amostra: a última página virou {len(nova)}")

    pdf = pymupdf.open(stream=(pub / ARQUIVO).read_bytes(), filetype="pdf")
    antes = [pagina.get_pixmap(dpi=100).samples for pagina in pdf][:-1]
    pdf.delete_page(-1)
    pdf.insert_pdf(nova)
    dados_pdf = pdf.tobytes(garbage=4, deflate=True)
    depois = [pagina.get_pixmap(dpi=100).samples for pagina in pymupdf.open("pdf", dados_pdf)][:-1]
    if antes != depois:
        raise SystemExit("PDF da amostra: outra página mudou, nada foi gravado")
    ((saida or pub) / ARQUIVO).write_bytes(dados_pdf)
