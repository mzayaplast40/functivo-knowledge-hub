#!/usr/bin/env python3
"""Create non-upscaled WebP responsive derivatives for bundled knowledge photos.

The source photographs remain unchanged. The generated variants are presentation
assets only; source, licence and rights metadata remain in the private JSON records source.
"""
from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path
from typing import Any

from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parents[1]
DATA_FILE = ROOT / "server" / "private" / "records-data.json"
MANIFEST_FILE = ROOT / "assets" / "knowledge-image-responsive-manifest.json"
JS_FILE = ROOT / "src" / "image-variants.js"
TARGET_WIDTHS = (480, 768, 1024, 1440, 1920, 2560)
SUPPORTED_EXTENSIONS = {".jpg", ".jpeg", ".png", ".webp"}


def load_records() -> list[dict[str, Any]]:
    try:
        payload = json.loads(DATA_FILE.read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError) as exc:
        raise ValueError("Unable to read the private records source.") from exc
    records = payload.get("records")
    if not isinstance(records, list):
        raise ValueError("FUNCTIVO_RECORDS.records is missing or invalid.")
    return records


def collect_local_assets(records: list[dict[str, Any]]) -> dict[str, dict[str, Any]]:
    assets: dict[str, dict[str, Any]] = {}

    def is_publicly_cleared(item: dict[str, Any]) -> bool:
        permission = item.get("reusePermissionType")
        evidence = item.get("licenseEvidenceUrl")
        return (
            item.get("publicDisplayAllowed") is True
            and permission in {"cc0", "public-domain", "explicit-permission"}
            and isinstance(evidence, str)
            and evidence.startswith("https://")
        )
    for record in records:
        candidates = []
        for key in ("image", "userProvidedImage", "illustrationImage"):
            candidate = record.get(key)
            if isinstance(candidate, dict):
                candidates.append(candidate)
        gallery = record.get("imageGallery")
        if isinstance(gallery, list):
            candidates.extend(item for item in gallery if isinstance(item, dict))

        for item in candidates:
            if not is_publicly_cleared(item):
                continue
            for asset_key in ("assetPath", "cardAssetPath"):
                relative = item.get(asset_key)
                if (
                    not isinstance(relative, str)
                    or Path(relative).suffix.lower() not in SUPPORTED_EXTENSIONS
                    or not relative.startswith("assets/")
                    or "user-provided" in Path(relative).parts
                ):
                    continue
                path = (ROOT / relative).resolve()
                if ROOT.resolve() not in path.parents:
                    raise ValueError(f"Asset path escapes project root: {relative}")
                if path.is_file():
                    assets[relative] = {"path": path, "recordId": record.get("id", "")}
    return assets


def save_variant(source: Image.Image, destination: Path, width: int) -> tuple[int, int, int]:
    ratio = width / source.width
    height = max(1, round(source.height * ratio))
    resized = source.resize((width, height), Image.Resampling.LANCZOS)
    if resized.mode not in ("RGB", "RGBA"):
        resized = resized.convert("RGBA" if "A" in resized.getbands() else "RGB")
    destination.parent.mkdir(parents=True, exist_ok=True)
    resized.save(destination, "WEBP", quality=82, method=4, optimize=True)
    return width, height, destination.stat().st_size


def main() -> int:
    parser = argparse.ArgumentParser(description="Build WebP responsive variants for local Functivo knowledge photos.")
    parser.add_argument("--dry-run", action="store_true", help="Report eligible files without writing variants.")
    args = parser.parse_args()

    assets = collect_local_assets(load_records())
    manifest: dict[str, dict[str, Any]] = {}
    source_count = 0
    variant_count = 0

    for relative, details in sorted(assets.items()):
        source_path: Path = details["path"]
        with Image.open(source_path) as opened:
            source = ImageOps.exif_transpose(opened).copy()
        if source.width < 1 or source.height < 1:
            raise ValueError(f"Invalid image dimensions: {relative}")
        variants = []
        base = source_path.with_suffix("")
        for target in TARGET_WIDTHS:
            if target >= source.width:
                continue
            destination = base.with_name(f"{base.name}-r{target}.webp")
            if not args.dry_run:
                width, height, byte_count = save_variant(source, destination, target)
                variants.append({
                    "path": destination.relative_to(ROOT).as_posix(),
                    "width": width,
                    "height": height,
                    "bytes": byte_count
                })
                variant_count += 1
            else:
                variants.append({"path": destination.relative_to(ROOT).as_posix(), "width": target})
        if variants:
            source_count += 1
            manifest[relative] = {
                "sourceWidth": source.width,
                "sourceHeight": source.height,
                "variants": variants
            }
            print(f"{'CHECK' if args.dry_run else 'OK'} {relative}: {source.width}x{source.height}, {len(variants)} variants")

    if not args.dry_run:
        MANIFEST_FILE.parent.mkdir(parents=True, exist_ok=True)
        MANIFEST_FILE.write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        JS_FILE.write_text(
            "/* Generated by scripts/build-responsive-images.py. */\n"
            "window.FUNCTIVO_IMAGE_VARIANTS = Object.freeze(" + json.dumps(manifest, ensure_ascii=False, separators=(",", ":")) + ");\n",
            encoding="utf-8"
        )

    print(f"Responsive images: {source_count} local source images, {variant_count} WebP variants.")
    if args.dry_run:
        print("Dry run: no files were written.")
    return 0


if __name__ == "__main__":
    try:
        raise SystemExit(main())
    except Exception as error:
        print(f"Responsive image generation failed: {error}", file=sys.stderr)
        raise SystemExit(1)
