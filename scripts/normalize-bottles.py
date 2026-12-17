"""
Padroniza as fotos das garrafas para o BottleVisual e exporta em WebP.

- Lê os originais de assets/produtos-originais/*.png (fonte da verdade, nunca
  sobrescritos).
- Faz auto-trim das bordas transparentes, ignorando pixels com alpha <= 15.
- Redimensiona sem distorcer para a mesma altura (TARGET_H) e centraliza num
  canvas transparente 600×1800 (proporção 1:3, a mesma do placeholder SVG).
- Grava duas larguras em public/produtos/:
    <slug>.webp       600×1800  (palco dos atos, destaque do hero, ficha)
    <slug>-300.webp   300×900   (órbita do hero, barra de edições, cards)
  O BottleVisual escolhe entre elas por srcset/sizes.
- WebP com perda na cor e alpha sem perda: borda recortada limpa, rótulo nítido.
- Remove PNGs antigos de public/produtos/ (os originais continuam em assets/).

Uso:  python scripts/normalize-bottles.py
"""

from __future__ import annotations

import sys
from pathlib import Path

from PIL import Image, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
PUBLIC = ROOT / "public" / "produtos"
ORIGINALS = ROOT / "assets" / "produtos-originais"

CANVAS_W, CANVAS_H = 600, 1800
TARGET_H = 1760  # 20px de respiro em cima e embaixo
ALPHA_CUTOFF = 15

# (sufixo, largura do canvas, qualidade da cor)
VARIANTS = (("", 600, 84), ("-300", 300, 82))


def trim(im: Image.Image) -> Image.Image:
    alpha = im.getchannel("A").point(lambda v: 255 if v > ALPHA_CUTOFF else 0)
    bbox = alpha.getbbox()
    if bbox is None:
        raise ValueError("imagem totalmente transparente")
    return im.crop(bbox)


def fit(im: Image.Image, canvas_w: int) -> Image.Image:
    """Encaixa a garrafa recortada no canvas 1:3 da largura pedida."""
    canvas_h = canvas_w * 3
    target_h = round(TARGET_H * canvas_w / CANVAS_W)
    w, h = im.size
    scale = target_h / h
    new_w, new_h = round(w * scale), target_h
    if new_w > canvas_w:
        # Garrafa larga demais para a altura padrão: encaixa pela largura.
        scale = canvas_w / w
        new_w, new_h = canvas_w, round(h * scale)
    resized = im.resize((new_w, new_h), Image.Resampling.LANCZOS)
    if scale < 0.75:
        # Redução forte amacia o rótulo: devolve um pouco de nitidez.
        resized = resized.filter(ImageFilter.UnsharpMask(radius=0.8, percent=60, threshold=2))
    canvas = Image.new("RGBA", (canvas_w, canvas_h), (0, 0, 0, 0))
    canvas.paste(resized, ((canvas_w - new_w) // 2, (canvas_h - new_h) // 2), resized)
    return canvas


def export(path: Path) -> tuple[str, int]:
    src = trim(Image.open(path).convert("RGBA"))
    total = 0
    parts = []
    for suffix, width, quality in VARIANTS:
        out = PUBLIC / f"{path.stem}{suffix}.webp"
        fit(src, width).save(out, "WEBP", quality=quality, alpha_quality=100, method=6)
        size = out.stat().st_size
        total += size
        parts.append(f"{out.name} {size / 1024:.0f} KB")
    return f"{path.name} ({src.width}×{src.height}): " + ", ".join(parts), total


def main() -> int:
    files = sorted(ORIGINALS.glob("*.png"))
    if not files:
        print("Nenhum PNG em", ORIGINALS)
        return 1
    PUBLIC.mkdir(parents=True, exist_ok=True)
    grand = 0
    for f in files:
        line, size = export(f)
        grand += size
        print(line)
    stale = [p for p in PUBLIC.glob("*.png") if (ORIGINALS / p.name).exists()]
    for p in stale:
        p.unlink()
    print(f"Total WebP: {grand / 1024:.0f} KB; PNGs antigos removidos: {len(stale)}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
