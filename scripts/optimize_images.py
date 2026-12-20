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
    "nilton-ondas-escuras": ("12.jpg", None),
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




# ---------------------------------------------------------------------------
# Logotipo: remove o fundo escuro da arte original (10.jpg) e gera versões
# com transparência. Uso: python3 scripts/optimize_images.py <pasta> --logo
# ---------------------------------------------------------------------------
LOGO_FILE = "10.jpg"
LOGO_PARTS = {
    # nome: (recorte, largura final)
    "logo-completo": ((170, 168, 850, 830), 680),
    "logo-monograma": ((180, 170, 815, 642), 400),
    "logo-texto": ((180, 648, 840, 822), 660),
}


def extract_logo(src: Path) -> None:
    import numpy as np

    a = np.asarray(Image.open(src / LOGO_FILE).convert("RGB")).astype(float)
    bg = np.array([30.0, 35.0, 41.0])  # azul-escuro do fundo da arte
    # dourado/creme tem R bem maior que B; o fundo tem R < B
    alpha = np.clip((a[..., 0] - a[..., 2] - 4) / 46, 0, 1)
    safe = np.maximum(alpha, 1e-3)[..., None]
    rgb = np.clip((a - (1 - alpha[..., None]) * bg) / safe, 0, 255)
    rgba = np.dstack([rgb, alpha * 255]).astype("uint8")
    img = Image.fromarray(rgba, "RGBA")
    for name, (box, width) in LOGO_PARTS.items():
        part = img.crop(box)
        part = part.crop(part.getbbox())
        h = round(part.height * width / part.width)
        part = part.resize((width, h), Image.LANCZOS)
        part.save(OUT.parent / f"{name}.webp", "WEBP", quality=90, method=6)
        part.save(OUT.parent / f"{name}.png", optimize=True)
        print(f"{name}: {width}x{h}")


if __name__ == "__main__":
    if "--logo" in sys.argv:
        extract_logo(Path(sys.argv[1]))
    else:
        main(Path(sys.argv[1]))
