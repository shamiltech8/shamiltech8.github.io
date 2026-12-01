from pathlib import Path
import shutil

ROOT = Path(__file__).resolve().parents[1]
DIST = ROOT / "dist"

if DIST.exists():
    shutil.rmtree(DIST)

DIST.mkdir()

public_directories = [
    "assets",
    "css",
    "js",
    "licenses",
]

public_files = [
    "index.html",
    "robots.txt",
    "sitemap.xml",
    ".nojekyll",
    "THIRD_PARTY_NOTICES.md",
]

for name in public_directories:
    source = ROOT / name

    if not source.is_dir():
        raise SystemExit(f"Missing directory: {name}")

    shutil.copytree(source, DIST / name)
    print(f"PACKAGED: {name}/")

for name in public_files:
    source = ROOT / name

    if not source.is_file():
        raise SystemExit(f"Missing file: {name}")

    shutil.copy2(source, DIST / name)
    print(f"PACKAGED: {name}")

files = [p for p in DIST.rglob("*") if p.is_file()]
size = sum(p.stat().st_size for p in files)

print("\n===== BUILD SUMMARY =====")
print(f"Files packaged: {len(files)}")
print(f"Artifact size: {size / 1024 / 1024:.2f} MiB")
print("Output directory: dist/")
print("Result: PASSED")
