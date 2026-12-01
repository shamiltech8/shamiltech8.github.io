from pathlib import Path
from urllib.request import urlopen, Request
from urllib.parse import quote
from concurrent.futures import ThreadPoolExecutor
import hashlib
import os
import time

ROOT = Path(__file__).resolve().parents[1]
DIST = ROOT / "dist"

BASE = os.environ.get(
    "SITE_URL",
    "https://shamiltech8.github.io/"
).rstrip("/") + "/"

if not DIST.is_dir():
    raise SystemExit("Build directory missing. Run build_site.py.")

files = sorted(
    p for p in DIST.rglob("*")
    if p.is_file()
    and (
        p.relative_to(DIST).parts[0] in ("assets", "css", "js")
        or p.name in ("index.html", "robots.txt", "sitemap.xml")
    )
)

if not files:
    raise SystemExit("No files available for verification.")


def verify(path):

    name = path.relative_to(DIST).as_posix()
    expected = hashlib.sha256(path.read_bytes()).hexdigest()

    url = BASE if name == "index.html" else BASE + quote(name)

    for attempt in range(1, 6):

        try:
            request = Request(
                url + f"?verify={expected[:12]}-{attempt}",
                headers={"Cache-Control": "no-cache"}
            )

            with urlopen(request, timeout=30) as response:
                data = response.read()

                valid = (
                    response.status == 200
                    and response.geturl().startswith("https://")
                    and hashlib.sha256(data).hexdigest() == expected
                )

            if valid:
                return name, True, "HTTP 200 / SHA-256 matched"

            error = "Unexpected response or checksum mismatch"

        except Exception as exc:
            error = str(exc)

        if attempt < 5:
            time.sleep(10)

    return name, False, error


print(f"===== PRODUCTION SMOKE TEST: {BASE} =====")

with ThreadPoolExecutor(max_workers=6) as pool:
    results = list(pool.map(verify, files))

for name, passed, detail in results:
    print(f"{'PASS' if passed else 'FAIL'}: {name} | {detail}")

passed = sum(result[1] for result in results)
failed = len(results) - passed

print("\n===== SMOKE TEST SUMMARY =====")
print(f"Total: {len(results)}")
print(f"Passed: {passed}")
print(f"Failed: {failed}")
print("Result:", "PASSED" if failed == 0 else "FAILED")

raise SystemExit(1 if failed else 0)
