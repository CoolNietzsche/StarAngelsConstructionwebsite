"""Prepare every photograph used in the Star Angels company profile.

One repeatable, restrained grade so photos from different phones, days and
sites read as a single body of work:

  * neutral white balance (gray-world, half strength, capped)
  * levels set from the luminance histogram (hue-preserving)
  * a gentle S-curve and a small saturation trim
  * light output sharpening after resizing

Portraits are cropped to one 3:4 head-and-shoulders frame and converted to
monochrome, so four different backdrops read as one set.

Two sizes are written:
  assets/photos/<name>.jpg      long edge 2800 px  (print PDF)
  assets/photos-web/<name>.jpg  long edge 1500 px  (digital PDF, email/tender)

Originals live in profile/source/ (git-ignored; see README).

Usage: python3 -I profile/scripts/grade_photos.py
"""
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter, ImageOps

ROOT = Path(__file__).resolve().parents[1]
SRC = ROOT / "source"
OUT = {"photos": 2800, "photos-web": 1500}

# name: (source path, crop box as fractions (l, t, r, b) or None)
PHOTOS = {
    # PPP Piassa (National Premix): rope-access painting and the finished blocks
    "piassa-rope": ("PPP Piassa Primix Project/20260226_163414.jpg", None),
    "piassa-rope-b": ("PPP Piassa Primix Project/20260223_130349.jpg", None),
    "piassa-rope-c": ("PPP Piassa Primix Project/20260314_132925.jpg", None),
    "piassa-finished": ("PPP Piassa Primix Project/20251215_174214.jpg", None),
    "piassa-finished-b": ("PPP Piassa Primix Project/20251215_174342.jpg", None),
    # Anbessa, Tor Hailoch (National Premix)
    "anbessa-tower": ("Anbessa Project Tor-hailoch/20260418_120717.jpg", None),
    "anbessa-tower-b": ("Anbessa Project Tor-hailoch/20260420_093519.jpg", None),
    "anbessa-facade": ("Anbessa Project Tor-hailoch/20260505_160237.jpg", None),
    "anbessa-wide": ("Anbessa Project Tor-hailoch/20260425_171527.jpg", None),
    "anbessa-crew": ("Anbessa Project Tor-hailoch/20260506_120932.jpg", (0, 0.04, 1, 1)),
    # DMC: structural works
    "dmc-formwork": ("DMC Project/IMG_1615.jpg", None),
    "dmc-rebar-wall": ("DMC Project/IMG_1613.jpg", None),
    "dmc-crane": ("DMC Project/IMG_2382.jpg", None),
    "dmc-deck": ("DMC Project/IMG_2383.jpg", None),
    "dmc-cages": ("DMC Project/IMG_2281.jpg", None),
    "dmc-shaft": ("DMC Project/IMG_1792.jpg", None),
    "dmc-site": ("DMC Project/IMG_1612.jpg", None),
    "dmc-columns": ("DMC Project/IMG_1619.jpg", None),
    "dmc-walls": ("DMC Project/IMG_1702.jpg", None),
    "dmc-crane-base": ("DMC Project/IMG_1865.jpg", None),
    "dmc-crew": ("DMC Project/IMG_2282.jpg", None),
    # Portfolio
    "eaglehills-tower": ("Eagle Hill/IMG_2624.jpg", None),
    "eaglehills-tower-b": ("Eagle Hill/IMG_2621.jpg", None),
    "eaglehills-tower-c": ("Eagle Hill/IMG_2622.jpg", None),
    "sunbird": ("Sunbird project/IMG_2595.jpg", None),
    "kafdem-night": ("Kafdem/IMG_1125.jpg", None),
    "jemo-mall": ("Jemo Mall/IMG_2631.jpg", None),
    "bereka": ("Bereka/IMG_2635.jpg", None),
    "fikima": ("Fikima Realestate/IMG_2632.jpg", (0, 0.04, 1, 0.80)),
}

# colour portraits (same 3:4 crop, normal grade) where a page calls for colour
COLOUR_PORTRAITS = {"portrait-yared-colour": "portrait-yared"}

# name: (source, centre-x, top, width) as fractions; frame is always 3:4
PORTRAITS = {
    "portrait-yared": ("website/yared-kebede-founder-portrait_9e1d8bd1.webp", 0.50, 0.03, 0.92),
    "portrait-hibist": ("website/hibist.jpg", 0.49, 0.04, 0.78),
    "portrait-birhanu": ("website/birhanu.jpg", 0.56, 0.02, 0.78),
    "portrait-tamrat": ("website/tamrat.jpg", 0.51, 0.12, 0.62),
}


def _curve(x: np.ndarray, amount: float = 0.07) -> np.ndarray:
    """Gentle S-curve around mid-grey."""
    return x + amount * np.sin(2 * np.pi * (x - 0.5)) * -0.5 * 2 * (x * (1 - x)) * 4


def grade(img: Image.Image) -> Image.Image:
    a = np.asarray(img.convert("RGB"), dtype=np.float32) / 255.0

    # white balance: pull mid-tone channel means toward grey, half strength, max ±6%
    lum = a @ np.array([0.2126, 0.7152, 0.0722], dtype=np.float32)
    mid = (lum > 0.25) & (lum < 0.85)
    means = a[mid].mean(axis=0) if mid.any() else a.reshape(-1, 3).mean(axis=0)
    gain = np.clip((means.mean() / means) ** 0.5, 0.94, 1.06)
    a = a * gain

    # levels on luminance (same scale on all channels, so hue is preserved)
    lum = a @ np.array([0.2126, 0.7152, 0.0722], dtype=np.float32)
    lo, hi = np.percentile(lum, [0.35, 99.6])
    a = (a - lo) / max(hi - lo, 1e-3)
    a = np.clip(a, 0, 1)

    # shadows lifted a touch, then gentle contrast
    a = a ** 0.96
    a = np.clip(_curve(a), 0, 1)

    # saturation trim
    g = (a @ np.array([0.2126, 0.7152, 0.0722], dtype=np.float32))[..., None]
    a = g + (a - g) * 0.9
    return Image.fromarray((np.clip(a, 0, 1) * 255 + 0.5).astype(np.uint8))


def mono(img: Image.Image) -> Image.Image:
    a = np.asarray(img.convert("RGB"), dtype=np.float32) / 255.0
    l = a @ np.array([0.30, 0.59, 0.11], dtype=np.float32)
    lo, hi = np.percentile(l, [0.5, 99.5])
    l = np.clip((l - lo) / max(hi - lo, 1e-3), 0, 1)
    l = np.clip(_curve(l, 0.09), 0, 1)
    # a whisper of warmth so the greys sit on the paper colour
    rgb = np.stack([l * 1.0, l * 0.992, l * 0.975], axis=-1)
    return Image.fromarray((rgb * 255 + 0.5).astype(np.uint8))


def save(img: Image.Image, name: str) -> None:
    for folder, edge in OUT.items():
        out = img.copy()
        if max(out.size) > edge:
            out.thumbnail((edge, edge), Image.Resampling.LANCZOS)
        out = out.filter(ImageFilter.UnsharpMask(radius=1.1, percent=45 if folder == "photos" else 35, threshold=3))
        dest = ROOT / "assets" / folder / f"{name}.jpg"
        dest.parent.mkdir(parents=True, exist_ok=True)
        out.save(dest, quality=90 if folder == "photos" else 82, subsampling=0 if folder == "photos" else 2, optimize=True)


def main() -> None:
    for name, (src, crop) in PHOTOS.items():
        with Image.open(SRC / src) as im:
            im = ImageOps.exif_transpose(im)
            if crop:
                w, h = im.size
                im = im.crop((round(crop[0] * w), round(crop[1] * h), round(crop[2] * w), round(crop[3] * h)))
            save(grade(im), name)
            print(f"{name:20s} {im.size[0]}x{im.size[1]}")

    for name, (src, cx, top, width) in PORTRAITS.items():
        with Image.open(SRC / src) as im:
            im = ImageOps.exif_transpose(im)
            w, h = im.size
            cw = round(width * w)
            ch = round(cw * 4 / 3)
            left = max(0, min(w - cw, round(cx * w - cw / 2)))
            t = max(0, min(h - ch, round(top * h)))
            crop = im.crop((left, t, left + cw, t + ch))
            save(mono(crop), name)
            print(f"{name:20s} {cw}x{ch} (mono)")
            for colour, base in COLOUR_PORTRAITS.items():
                if base == name:
                    save(grade(crop), colour)
                    print(f"{colour:20s} {cw}x{ch} (colour)")


if __name__ == "__main__":
    main()
