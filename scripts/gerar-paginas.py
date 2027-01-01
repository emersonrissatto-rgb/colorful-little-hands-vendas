"""Gera as imagens de "Por dentro do livro" a partir dos PDFs dos livros de personagens.

Saída leve de propósito (560 x 792, WebP): serve para ver na tela, não para
imprimir. Os PDFs nunca entram no repositório.

Uso: python scripts/gerar-paginas.py <pasta com capivara-atual.pdf, axolote-atual.pdf...>
     python scripts/gerar-paginas.py --prontas <pasta> <nome> <endereço>
       páginas já exportadas (<nome>_1.png, _2.png...) de um livro de src/data/novos.ts
Precisa de: pip install pymupdf pillow
Mudou a ordem ou a página, mude também os textos de `pages` em src/data/catalog.ts.
"""
import pathlib
import sys

import pymupdf
from PIL import Image

# Página do PDF (a 1 é a capa). No axolote, não usar 13, 16, 29, 30 e 31.
PAGINAS = {
    "capivara": [36, 6, 15, 26, 40],
    "axolote": [6, 3, 36, 48, 44],
    "squish": [51, 26, 35, 23, 38],
    "carrinhos": [20, 2, 9, 3, 32],
}
SAIDA = pathlib.Path(__file__).resolve().parent.parent / "public/images/paginas"


def salvar(folha, nome):
    folha.convert("L").resize((560, 792), Image.LANCZOS).save(SAIDA / f"{nome}.webp", quality=80, method=6)


if sys.argv[1] == "--prontas":
    pasta, nome, endereco = sys.argv[2:5]
    prontas = sorted(pathlib.Path(pasta).glob(f"{nome}_[0-9].png"))
    if not prontas:
        raise SystemExit(f"nenhuma {nome}_1.png em {pasta}")
    for i, arquivo in enumerate(prontas, 1):
        salvar(Image.open(arquivo).convert("RGB"), f"{endereco}-{i}")
    raise SystemExit

for livro, paginas in PAGINAS.items():
    pdf = pymupdf.open(pathlib.Path(sys.argv[1]) / f"{livro}-atual.pdf")
    for i, numero in enumerate(paginas, 1):
        pix = pdf[numero - 1].get_pixmap(dpi=190)
        folha = Image.frombytes("RGB", (pix.width, pix.height), pix.samples)
        salvar(folha, f"{livro}-{i}")
