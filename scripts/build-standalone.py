#!/usr/bin/env python3
"""
从源码重新生成《中源AIGC黑客松介绍_单文件直发版.html》。

将 styles.css、Phosphor 图标字体、GSAP、app.js 以及所有图片和 27 张作品封面
以 Base64 内联到单个 HTML 文件中；视频切换为公网在线流，便于直接单文件发送。

用法:
    python3 scripts/build-standalone.py
    python3 scripts/build-standalone.py --output dist/中源AIGC黑客松介绍_单文件直发版.html
"""

import argparse
import base64
import json
import os
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent


def b64_data_uri(path: Path, mime: str) -> str:
    data = base64.b64encode(path.read_bytes()).decode("ascii")
    return f"data:{mime};base64,{data}"


def mime_for(path: Path) -> str:
    return {
        ".png": "image/png",
        ".jpg": "image/jpeg",
        ".jpeg": "image/jpeg",
        ".webp": "image/webp",
        ".woff2": "font/woff2",
    }.get(path.suffix.lower(), "application/octet-stream")


def inline_phosphor(css_path: Path, woff2_path: Path) -> str:
    raw = css_path.read_text(encoding="utf-8")
    uri = b64_data_uri(woff2_path, "font/woff2")
    return re.sub(
        r"src:\s*[^;]+;",
        lambda _: f'src: url("{uri}") format("woff2");',
        raw,
        count=1,
        flags=re.S,
    )


def build(output_path: Path) -> None:
    html = (ROOT / "index.html").read_text(encoding="utf-8")
    css = (ROOT / "styles.css").read_text(encoding="utf-8")
    app_js = (ROOT / "app.js").read_text(encoding="utf-8")
    gsap_js = (ROOT / "assets/vendor/gsap.min.js").read_text(encoding="utf-8")
    st_js = (ROOT / "assets/vendor/ScrollTrigger.min.js").read_text(encoding="utf-8")
    meta = json.loads((ROOT / "assets/works_meta.json").read_text(encoding="utf-8"))

    ph_reg_css = inline_phosphor(
        ROOT / "assets/vendor/phosphor/regular/style.css",
        ROOT / "assets/vendor/phosphor/regular/Phosphor.woff2",
    )
    ph_fill_css = inline_phosphor(
        ROOT / "assets/vendor/phosphor/fill/style.css",
        ROOT / "assets/vendor/phosphor/fill/Phosphor-Fill.woff2",
    )

    def replace_css_urls(match: re.Match) -> str:
        rel = match.group(1).strip("'\"")
        full = ROOT / rel
        if full.exists():
            return f'url("{b64_data_uri(full, mime_for(full))}")'
        return match.group(0)

    css_inlined = re.sub(r'url\("?(assets/[^")]+)"?\)', replace_css_urls, css)

    inline_posters = {
        r["id"]: b64_data_uri(ROOT / f"assets/posters/{r['id']}.jpg", "image/jpeg")
        for r in meta
    }
    inline_images = {
        key: b64_data_uri(ROOT / f"assets/images/{key}.jpg", "image/jpeg")
        for key in ["track-aigc", "track-vibe", "cinema-stage", "awards-stage", "hero-whale"]
    }

    style_block = f"\n  <style>\n{ph_reg_css}\n{ph_fill_css}\n{css_inlined}\n  </style>"
    html = re.sub(
        r'\s*<link rel="stylesheet" href="assets/vendor/phosphor/regular/style\.css">\s*'
        r'<link rel="stylesheet" href="assets/vendor/phosphor/fill/style\.css">\s*'
        r'<link rel="stylesheet" href="styles\.css">',
        lambda _: style_block,
        html,
    )

    html = html.replace(
        'src="assets/videos/festival-opening.mp4"',
        'src="https://demo.orionsheep.com/aigc/2B/01.mp4"',
    )
    html = html.replace(
        'src="assets/videos/2B_01.mp4"',
        'src="https://demo.orionsheep.com/aigc/2B/01.mp4"',
    )
    html = html.replace(
        "中源 AIGC 黑客松 · 结业首映礼氛围示例",
        "学员 AIGC 短片精选 · 《云间寻璞》",
    )

    def replace_html_asset(match: re.Match) -> str:
        prefix, rel, suffix = match.group(1), match.group(2), match.group(3)
        full = ROOT / rel
        if full.exists():
            return f"{prefix}{b64_data_uri(full, mime_for(full))}{suffix}"
        return match.group(0)

    html = re.sub(
        r'((?:src|href|poster)=")(assets/(?:images|posters)/[^"]+)(")',
        replace_html_asset,
        html,
    )
    html = re.sub(
        r"(url\(')(assets/(?:images|posters)/[^']+)('\))",
        replace_html_asset,
        html,
    )

    bootstrap_js = (
        "window.__USE_REMOTE_VIDEO__ = true;\n"
        f"window.__INLINE_POSTERS__ = {json.dumps(inline_posters)};\n"
        f"window.__INLINE_IMAGES__ = {json.dumps(inline_images)};\n"
    )
    script_block = f"\n  <script>\n{bootstrap_js}\n{gsap_js}\n{st_js}\n{app_js}\n  </script>"
    html = re.sub(
        r'\s*<!-- GSAP \+ ScrollTrigger.*?<script src="app\.js" defer></script>',
        lambda _: script_block,
        html,
        flags=re.S,
    )

    output_path.parent.mkdir(parents=True, exist_ok=True)
    output_path.write_text(html, encoding="utf-8")
    size_mb = output_path.stat().st_size / (1024 * 1024)
    print(f"Built {output_path} ({size_mb:.2f} MB, {len(inline_posters)} posters embedded)")


def main() -> None:
    parser = argparse.ArgumentParser(description="Build standalone single-file HTML showcase.")
    parser.add_argument(
        "--output",
        default=str(ROOT / "中源AIGC黑客松介绍_单文件直发版.html"),
        help="Output path for standalone HTML file",
    )
    args = parser.parse_args()
    build(Path(args.output))


if __name__ == "__main__":
    main()
