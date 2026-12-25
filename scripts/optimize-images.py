"""Make web-sized copies of the images in public/ as public/img/<name>.webp and <name>-sm.webp.

Run from the project root after adding a new image:  python3 scripts/optimize-images.py
Needs Pillow (pip install pillow). Originals are never changed; existing copies are skipped.
"""
import re
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path

from PIL import Image, ImageOps

PUBLIC = Path(__file__).resolve().parent.parent / 'public'
OUT = PUBLIC / 'img'
SKIP = re.compile(r"(^logo-placeholder|^Earth's|-placeholder\.|^gallery-)")

# Hand-tuned files: source, crop to visible pixels, output name, max size
SPECIAL = [
    ('logo-placeholder.png', True, 'logo-light.webp', (640, 200)),
    ('logo-placeholder-dark.png', True, 'logo-dark.webp', (640, 200)),
    ("Earth's.png", True, 'favicon.png', (96, 96)),
]


def save(im, path, size, quality):
    im = im.copy()
    im.thumbnail(size, Image.LANCZOS)
    if path.suffix == '.webp':
        im.save(path, quality=quality, method=5)
    else:
        im.save(path, optimize=True)


def load(path):
    im = ImageOps.exif_transpose(Image.open(path))
    has_alpha = 'A' in im.getbands() or 'transparency' in im.info
    return im.convert('RGBA' if has_alpha else 'RGB')


def convert(path):
    big, small = OUT / f'{path.stem}.webp', OUT / f'{path.stem}-sm.webp'
    if big.exists() and small.exists():
        return
    im = load(path)
    save(im, big, (1280, 1600), 80)
    save(im, small, (640, 800), 76)


def special(job):
    src, crop, name, size = job
    if (OUT / name).exists():
        return
    im = load(PUBLIC / src)
    if crop:
        im = im.crop(im.getchannel('A').point(lambda v: 255 if v > 20 else 0).getbbox())
    save(im, OUT / name, size, 82)


if __name__ == '__main__':
    OUT.mkdir(exist_ok=True)
    files = [p for p in sorted(PUBLIC.iterdir())
             if p.suffix.lower() in {'.jpg', '.jpeg', '.png'} and not SKIP.search(p.name)]
    with ProcessPoolExecutor(4) as pool:
        list(pool.map(convert, files))
        list(pool.map(special, SPECIAL))
    total = sum(p.stat().st_size for p in OUT.iterdir())
    print(f'{len(files)} images, {total / 1048576:.1f} MB in {OUT}')
