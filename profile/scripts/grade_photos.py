"""Grade the real Star Angels site photos into one consistent print look.

Phone photos arrive with mixed white balance, hazy skies and heavy saturation.
This applies one restrained, repeatable grade: auto-contrast with a small clip,
a touch of warmth, reduced saturation, and a gentle S-curve. Output is full
resolution JPEG (q=92) in profile/assets/photos/.

Usage: python3 -I profile/scripts/grade_photos.py
"""
from pathlib import Path

from PIL import Image, ImageEnhance, ImageOps

ROOT = Path(__file__).resolve().parents[2]
SRC = ROOT / "client" / "public" / "images"
OUT = ROOT / "profile" / "assets" / "photos"

# output name -> source file (real Star Angels site photography only)
PHOTOS = {
    "tower-finished": "20260505_140957_02699100.jpg",
    "tower-progress": "20260425_171520_df787677.jpg",
    "tower-frame": "20260506_153901_10cb2b21.jpg",
    "rope-access": "20260314_130701_aab6853d.jpg",
    "rope-access-b": "20260314_130703_255be6fb.jpg",
    "rebar-crew": "20260822_103127_56eb0e53.jpg",
    "rebar-cages": "20260822_103122_a25b5275.jpg",
    "rebar-deck": "20260822_102620_e1b83017.jpg",
    "formwork-crew": "20260724_153509_5860a770.jpg",
    "formwork-wall": "20260718_123150_c95d4037.jpg",
    "crew-jackets": "20260506_121229_4d364c8e.jpg",
    "crew-finishing": "CamScanner 23-01-2026 15.41_39fff258.jpg",
    "tsega-a": "20251215_174336_fbe0e42b.jpg",
    "tsega-b": "20251215_174342_f7dd517a.jpg",
}

# S-curve lookup: lift shadows slightly, settle highlights
def _curve(v: int) -> int:
    x = v / 255
    y = x + 0.08 * (x - 0.5) * (1 - abs(2 * x - 1)) * 2  # mild contrast
    return max(0, min(255, round(y * 255)))

CURVE = [_curve(i) for i in range(256)]


def grade(img: Image.Image) -> Image.Image:
    img = ImageOps.exif_transpose(img).convert("RGB")
    img = ImageOps.autocontrast(img, cutoff=(0.6, 0.4), preserve_tone=True)
    r, g, b = img.split()
    r = r.point(lambda v: min(255, round(v * 1.02 + 1)))
    b = b.point(lambda v: round(v * 0.97))
    img = Image.merge("RGB", (r, g, b))
    img = ImageEnhance.Color(img).enhance(0.82)
    img = img.point(CURVE * 3)
    return img


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    for name, src in PHOTOS.items():
        with Image.open(SRC / src) as im:
            out = grade(im)
            out.save(OUT / f"{name}.jpg", quality=92, subsampling=0)
            print(f"{name:16s} {out.size[0]}x{out.size[1]}  <- {src}")


if __name__ == "__main__":
    main()
