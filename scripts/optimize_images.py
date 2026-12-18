"""
Gera as imagens otimizadas (WebP em várias larguras) usadas pelo site.

Uso:
    python3 scripts/optimize_images.py <pasta-com-as-fotos-originais>

As fotos originais NÃO ficam no repositório. Para trocar uma foto:
  1. coloque a nova foto na pasta de originais com o mesmo nome de arquivo;
  2. ajuste o recorte em CROPS, se precisar;
  3. rode o script — os arquivos em public/images/ são regenerados.

Requer Pillow (pip install pillow).
"""
import sys
from pathlib import Path
from PIL import Image

OUT = Path(__file__).resolve().parent.parent / "public" / "images"
WIDTHS = (480, 960, 1440)

# nome final: (arquivo original, recorte (esq, topo, dir, baixo) ou None)
CROPS = {
    "hero-nilton": ("1.jpg", (125, 0, 1649, 1945)),
    "antes-1": ("2.jpg", (0, 406, 406, 1252)),
    "depois-1": ("2.jpg", (468, 406, 874, 1252)),
    "antes-2": ("3.jpg", (0, 405, 399, 1194)),
    "depois-2": ("3.jpg", (452, 405, 851, 1194)),
    "ondas-mel": ("5.jpg", (0, 288, 900, 1221)),
    "nilton-liso": ("4.jpg", None),
    "fita-invisivel": ("6.jpg", None),
    "confeccao": ("7.jpg", None),
    "loiro-iluminado": ("8.png", None),
    "castanho-escuro": ("9.png", None),
}


def main(src: Path) -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    for name, (file, box) in CROPS.items():
        im = Image.open(src / file).convert("RGB")
        if box:
            im = im.crop(box)
        sizes = [w for w in WIDTHS if w < im.width] + [min(im.width, WIDTHS[-1])]
        for w in sorted(set(sizes)):
            h = round(im.height * w / im.width)
            im.resize((w, h), Image.LANCZOS).save(
                OUT / f"{name}-{w}.webp", "WEBP", quality=78, method=6
            )
        print(f"{name}: {im.width}x{im.height} -> {sorted(set(sizes))}")


if __name__ == "__main__":
    main(Path(sys.argv[1]))
