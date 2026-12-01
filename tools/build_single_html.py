#!/usr/bin/env python3
"""Pack Where is Brysa Melbey? into one self-contained HTML file.

Inlines CSS, JS, fonts (base64 @font-face) and images (WebP/JPEG data URIs).
The result can be opened by double-clicking — no other files required.

Usage:
  python3 tools/build_single_html.py
  python3 tools/build_single_html.py --out /path/to/game.html
  python3 tools/build_single_html.py --quality 80 --no-webp
"""
from __future__ import annotations

import argparse
import base64
import io
import os
import re
import shutil
import sys
from pathlib import Path

try:
    from PIL import Image
except ImportError:
    Image = None


ROOT = Path(__file__).resolve().parent.parent
IMG_DIR = ROOT / "assets" / "img"
FONT_DIR = ROOT / "assets" / "fonts"
JS_ORDER = ["worldmap.js", "data.js", "art.js", "audio.js", "game.js"]
FONTS = [
    ("Bungee", "Bungee-Regular.ttf", None),
    ("Fredoka", "Fredoka.ttf", "300 700"),
    ("Special Elite", "SpecialElite-Regular.ttf", None),
    ("Share Tech Mono", "ShareTechMono-Regular.ttf", None),
]


def b64(data: bytes) -> str:
    return base64.b64encode(data).decode("ascii")


def compress_image(path: Path, quality: int, use_webp: bool) -> tuple[bytes, str]:
    """Return (bytes, mime) for a well-compressed still of the source image."""
    raw = path.read_bytes()
    orig_mime = "image/jpeg" if path.suffix.lower() in {".jpg", ".jpeg"} else "image/png"
    if Image is None:
        return raw, orig_mime
    im = Image.open(path)
    if im.mode not in ("RGB", "L"):
        im = im.convert("RGB")
    elif im.mode == "P":
        im = im.convert("RGB")

    candidates: list[tuple[bytes, str]] = [(raw, orig_mime)]

    jpg = io.BytesIO()
    im.convert("RGB").save(jpg, "JPEG", quality=max(quality, 82), optimize=True, subsampling=0)
    candidates.append((jpg.getvalue(), "image/jpeg"))

    if use_webp:
        webp = io.BytesIO()
        im.save(webp, "WEBP", quality=quality, method=6)
        candidates.append((webp.getvalue(), "image/webp"))

    best, mime = min(candidates, key=lambda c: len(c[0]))
    # Never pick a "compressed" file that's barely smaller than the original
    # if it's a different format — always prefer the smaller of webp/jpeg.
    if mime != orig_mime and len(best) >= len(raw) * 0.98:
        return raw, orig_mime
    return best, mime


def font_face_css(quality_unused=None) -> str:
    parts = []
    for family, fname, weight in FONTS:
        data = (FONT_DIR / fname).read_bytes()
        uri = f"data:font/ttf;base64,{b64(data)}"
        w = f"font-weight:{weight};" if weight else ""
        parts.append(
            "@font-face{{font-family:'{fam}';src:url({uri}) format('truetype');"
            "{w}font-display:block}}".format(fam=family, uri=uri, w=w)
        )
    return "\n".join(parts)


def load_css() -> str:
    css = (ROOT / "css" / "style.css").read_text(encoding="utf-8")
    # Drop original @font-face rules — replaced with inlined ones.
    css = re.sub(r"@font-face\{[^}]+\}", "", css, count=8)
    return font_face_css() + "\n" + css.lstrip()


def image_map(quality: int, use_webp: bool, log) -> dict[str, str]:
    mapping = {}
    files = sorted(p for p in IMG_DIR.iterdir() if p.suffix.lower() in {".jpg", ".jpeg", ".png", ".webp", ".gif"})
    total_in = total_out = 0
    for path in files:
        key = path.stem
        raw_len = path.stat().st_size
        data, mime = compress_image(path, quality, use_webp)
        mapping[key] = f"data:{mime};base64,{b64(data)}"
        total_in += raw_len
        total_out += len(data)
        log(f"  {path.name}: {raw_len/1024:.0f}k → {len(data)/1024:.0f}k ({mime.split('/')[-1]})")
    log(f"Images: {total_in/1e6:.2f} MB source → {total_out/1e6:.2f} MB packed "
        f"(~{total_out * 4 / 3 / 1e6:.2f} MB as base64)")
    return mapping


def patch_game_js(src: str) -> str:
    """Point IMG() at the inlined data-URI map, with a file-path fallback."""
    old = "const IMG = n => `assets/img/${n}.jpg`;"
    new = (
        "const IMG = n => (typeof WIBM_IMG !== 'undefined' && WIBM_IMG[n])"
        " ? WIBM_IMG[n] : `assets/img/${n}.jpg`;"
    )
    if old not in src:
        raise SystemExit("Could not find IMG helper in js/game.js — update the build script.")
    return src.replace(old, new, 1)


def build(out_path: Path, quality: int, use_webp: bool, copy_to: list[Path], log=print) -> Path:
    log("Compressing and encoding images…")
    images = image_map(quality, use_webp, log)

    css = load_css()
    js_parts = []
    # Image map first, so IMG() can see it.
    img_json_lines = [f"{k!r}:{v!r}" for k, v in images.items()]
    js_parts.append("/* inlined image data URIs */\nconst WIBM_IMG = {\n" +
                    ",\n".join(f"  {line}" for line in img_json_lines) + "\n};\n")

    for name in JS_ORDER:
        text = (ROOT / "js" / name).read_text(encoding="utf-8")
        if name == "game.js":
            text = patch_game_js(text)
        js_parts.append(f"/* ===== {name} ===== */\n{text}")

    favicon = (
        "data:image/svg+xml,"
        "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 160 120'>"
        "<polygon points='0,40 30,10 80,10 80,110' fill='%23e0193a'/>"
        "<polygon points='160,40 130,10 80,10 80,110' fill='%2312c766'/>"
        "</svg>"
    )

    html = f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="description" content="Where is Brysa Melbey? — a C.L.U.E. Agency mystery. Catch Brysa Melbey, M.D. before time runs out.">
<title>Where is Brysa Melbey?</title>
<link rel="icon" href="{favicon}">
<style>
{css}
</style>
</head>
<body>
<div id="stage">
  <div id="root"></div>
  <div id="corner"></div>
  <div id="iris"></div>
</div>
<script>
{chr(10).join(js_parts)}
</script>
</body>
</html>
"""
    out_path.parent.mkdir(parents=True, exist_ok=True)
    out_path.write_text(html, encoding="utf-8")
    size = out_path.stat().st_size
    log(f"Wrote {out_path}  ({size/1e6:.2f} MB, {size:,} bytes)")
    for dest in copy_to:
        dest = Path(dest)
        dest.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(out_path, dest)
        log(f"Copied to {dest}")
    if size > 15 * 1024 * 1024:
        log(f"WARNING: file is over 15 MB. Re-run with a lower --quality (current {quality}).")
    return out_path


def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("--out", type=Path, default=ROOT / "where-is-brysa-melbey.html")
    p.add_argument("--copy", type=Path, action="append", default=[],
                   help="Additional path(s) to copy the result to. "
                        "Defaults to /workspace/where-is-brysa-melbey-single.html")
    p.add_argument("--quality", type=int, default=80, help="WebP/JPEG quality (default 80)")
    p.add_argument("--no-webp", action="store_true", help="Encode as JPEG only")
    args = p.parse_args()
    copies = list(args.copy)
    default_copy = Path("/workspace/where-is-brysa-melbey-single.html")
    if not copies and default_copy.parent.exists():
        copies.append(default_copy)
    build(args.out, args.quality, not args.no_webp, copies)


if __name__ == "__main__":
    main()
