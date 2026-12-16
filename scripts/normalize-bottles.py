"""
Padroniza as fotos das garrafas para o BottleVisual.

- Lê os originais de assets/produtos-originais/ (na primeira execução, copia
  public/produtos/*.png para lá como backup).
- Faz auto-trim das bordas transparentes, ignorando pixels com alpha <= 15.
- Redimensiona sem distorcer para a mesma altura (TARGET_H) e centraliza num
  canvas transparente 600×1800.
- Grava o resultado em public/produtos/<slug>.png.

Uso:  python scripts/normalize-bottles.py
"""

from __future__ import annotations

import shutil
import sys
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
PUBLIC = ROOT / "public" / "produtos"
ORIGINALS = ROOT / "assets" / "produtos-originais"

CANVAS_W, CANVAS_H = 600, 1800
TARGET_H = 1760  # 20px de respiro em cima e embaixo
ALPHA_CUTOFF = 15


def backup_originals() -> None:
    ORIGINALS.mkdir(parents=True, exist_ok=True)
    for src in PUBLIC.glob("*.png"):
        dst = ORIGINALS / src.name
        if not dst.exists():
            shutil.copy2(src, dst)


def trim(im: Image.Image) -> Image.Image:
    alpha = im.getchannel("A").point(lambda v: 255 if v > ALPHA_CUTOFF else 0)
    bbox = alpha.getbbox()
    if bbox is None:
        raise ValueError("imagem totalmente transparente")
    return im.crop(bbox)


def normalize(path: Path) -> str:
    im = trim(Image.open(path).convert("RGBA"))
    w, h = im.size
    scale = TARGET_H / h
    new_w, new_h = round(w * scale), TARGET_H
    note = ""
    if new_w > CANVAS_W:
        # Garrafa larga demais para 600px na altura padrão: encaixa pela largura.
        scale = CANVAS_W / w
        new_w, new_h = CANVAS_W, round(h * scale)
        note = " (limitada pela largura)"
    resized = im.resize((new_w, new_h), Image.Resampling.LANCZOS)
    canvas = Image.new("RGBA", (CANVAS_W, CANVAS_H), (0, 0, 0, 0))
    canvas.paste(resized, ((CANVAS_W - new_w) // 2, (CANVAS_H - new_h) // 2), resized)
    out = PUBLIC / path.name
    canvas.save(out, optimize=True)
    return f"{path.name}: {w}×{h} -> {new_w}×{new_h} (escala {scale:.2f}){note}"


def main() -> int:
    backup_originals()
    files = sorted(ORIGINALS.glob("*.png"))
    if not files:
        print("Nenhum PNG em", ORIGINALS)
        return 1
    for f in files:
        print(normalize(f))
    return 0


if __name__ == "__main__":
    sys.exit(main())
