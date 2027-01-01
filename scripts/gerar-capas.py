"""Gera as capas do site a partir das capas prontas (JPG de 1200 x 1697).

Só reduz: a capa sai inteira, sem corte. Trocou uma capa na pasta, é só rodar
de novo e depois refazer as artes que a mostram:
  python scripts/gerar-capas.py <pasta com capa-*.jpg>
  npm run artes -- --novos
Precisa de: pip install pillow
"""
import pathlib
import sys

from PIL import Image

SAIDA = pathlib.Path(__file__).resolve().parent.parent / "public/images/vendas"

capas = sorted(pathlib.Path(sys.argv[1]).glob("capa-*.jpg"))
if not capas:
    raise SystemExit("nenhuma capa-*.jpg na pasta")
for arquivo in capas:
    capa = Image.open(arquivo).convert("RGB")
    if capa.size != (1200, 1697):
        raise SystemExit(f"{arquivo.name}: {capa.size}, era para ser 1200 x 1697")
    for largura in (480, 720):
        menor = capa.resize((largura, round(largura * 1697 / 1200)), Image.LANCZOS)
        menor.save(SAIDA / f"{arquivo.stem}-{largura}.webp", quality=82, method=6)
        menor.save(SAIDA / f"{arquivo.stem}-{largura}.jpg", quality=82, optimize=True, progressive=True)
print(f"{len(capas)} capas em {SAIDA}")
