"""Gera as versões web da logo oficial a partir de assets/logo-original.svg.

Saídas:
  public/logo.svg          logo completa (MANSÃO / símbolo / MAROMBA), recortada no conteúdo
  public/logo-simbolo.svg  só o símbolo (alien + facões + ondas)

Ambas usam fill="currentColor" com color="#F5F5F7" na raiz: herdam a cor quando
inline e ficam brancas quando usadas como <img> ou máscara CSS. Paths sem fundo,
sem opacity por path e com coordenadas arredondadas a 1 casa.

Uso: python scripts/build-logo.py
"""

from __future__ import annotations

import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "assets" / "logo-original.svg"
OUT_FULL = ROOT / "public" / "logo.svg"
OUT_MARK = ROOT / "public" / "logo-simbolo.svg"

COLOR = "#F5F5F7"
MARGIN = 6  # unidades do viewBox original (1024)

NUM = re.compile(r"-?\d+(?:\.\d+)?")


def compact(d: str) -> str:
    d = NUM.sub(lambda m: f"{float(m.group()):.1f}".rstrip("0").rstrip("."), d)
    return re.sub(r"\s+", " ", d).strip()


def bbox(d: str) -> tuple[float, float, float, float]:
    nums = [float(n) for n in NUM.findall(d)]
    xs, ys = nums[0::2], nums[1::2]
    return min(xs), min(ys), max(xs), max(ys)


def union(boxes):
    return (
        min(b[0] for b in boxes),
        min(b[1] for b in boxes),
        max(b[2] for b in boxes),
        max(b[3] for b in boxes),
    )


def write(path: Path, ds: list[str], title: str) -> None:
    x0, y0, x1, y1 = union([bbox(d) for d in ds])
    x0, y0, x1, y1 = x0 - MARGIN, y0 - MARGIN, x1 + MARGIN, y1 + MARGIN
    w, h = round(x1 - x0), round(y1 - y0)
    body = "\n".join(f'<path d="{compact(d)}"/>' for d in ds)
    svg = (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{round(x0)} {round(y0)} {w} {h}" '
        f'width="{w}" height="{h}" fill="currentColor" color="{COLOR}" role="img">\n'
        f"<title>{title}</title>\n{body}\n</svg>\n"
    )
    path.write_text(svg, encoding="utf-8")
    print(f"{path.relative_to(ROOT)}: viewBox {round(x0)} {round(y0)} {w} {h}, {len(ds)} paths, {len(svg)/1024:.1f} KB")


def main() -> None:
    src = SRC.read_text(encoding="utf-8")
    ds = re.findall(r'<path[^>]*\sd="([^"]+)"', src)
    if not ds:
        raise SystemExit("nenhum path encontrado")

    # Agrupa pela altura: MANSÃO no topo, MAROMBA na base, símbolo no meio.
    mark = [d for d in ds if bbox(d)[1] > 220 and bbox(d)[3] < 780]

    write(OUT_FULL, ds, "Mansão Maromba")
    write(OUT_MARK, mark, "Mansão Maromba, símbolo")


if __name__ == "__main__":
    main()
