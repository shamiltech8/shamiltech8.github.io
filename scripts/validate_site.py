from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlsplit, unquote
from collections import Counter
import json
import re
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]
passed = 0
failed = 0


def check(name, result):
    global passed, failed

    if result:
        passed += 1
        print(f"PASS: {name}")
    else:
        failed += 1
        print(f"FAIL: {name}")


class SiteParser(HTMLParser):

    def __init__(self):
        super().__init__()
        self.elements = []

    def handle_starttag(self, tag, attrs):
        self.elements.append((tag, dict(attrs)))


print("===== REQUIRED FILES =====")

required = [
    "index.html",
    "css/style.css",
    "css/responsive.css",
    "css/project-details.css",
    "css/project-details-responsive.css",
    "js/main.js",
    "js/projects.js",
    "robots.txt",
    "sitemap.xml",
    ".nojekyll",
    "assets/images/profile.webp",
    "assets/images/social-preview.jpg",
    "assets/images/favicon.svg",
    "assets/resumes/cloud-devops.pdf",
    "assets/resumes/linux-sysadmin.pdf",
    "assets/resumes/it-support.pdf",
]

for name in required:
    check(f"Required file: {name}",
          (ROOT / name).is_file())

if failed:
    raise SystemExit(1)

html = (ROOT / "index.html").read_text(encoding="utf-8")

parser = SiteParser()
parser.feed(html)
elements = parser.elements

ids = Counter(
    a["id"] for t, a in elements if "id" in a
)

js = "\n".join(
    p.read_text(encoding="utf-8")
    for p in (ROOT / "js").glob("*.js")
)

css = "\n".join(
    p.read_text(encoding="utf-8")
    for p in (ROOT / "css").glob("*.css")
)

print("\n===== HTML STRUCTURE =====")

sections = [
    a.get("id") for t, a in elements
    if t == "section"
    and "section" in a.get("class", "").split()
]

check("Seven portfolio sections", sections == [
    "home", "about", "skills", "projects",
    "experience", "education", "contact"
])

check("Unique HTML IDs",
      all(v == 1 for v in ids.values()))

check("Single H1",
      sum(t == "h1" for t, a in elements) == 1)

check("Single main landmark",
      sum(t == "main" for t, a in elements) == 1)

check("Seven navigation links",
      sum("nav-link" in a.get("class", "").split()
          for t, a in elements) == 7)

check("Five project detail tabs",
      sum(a.get("role") == "tab"
          for t, a in elements) == 5)

check("Five project detail panels",
      sum(a.get("role") == "tabpanel"
          for t, a in elements) == 5)

check("Two native dialogs",
      sum(t == "dialog" for t, a in elements) == 2)

check("Four project repositories",
      len(set(re.findall(
          r'github:\s*"https://github\.com/[^"]+"', js
      ))) == 4)

print("\n===== ACCESSIBILITY =====")

check("HTML language",
      any(t == "html" and a.get("lang")
          for t, a in elements))

check("Header landmark",
      any(t == "header" for t, a in elements))

check("Navigation landmark",
      any(t == "nav" for t, a in elements))

check("Image alt attributes",
      all("alt" in a for t, a in elements if t == "img"))

check("Skip navigation link",
      any(t == "a"
          and a.get("href") == "#main-content"
          and "skip-link" in a.get("class", "").split()
          for t, a in elements))

check("No positive tabindex",
      all(int(a.get("tabindex", "0")) <= 0
          for t, a in elements))

check("ARIA references",
      all(ref in ids for t, a in elements
          for attr in [
              "aria-labelledby",
              "aria-describedby",
              "aria-controls"
          ]
          for ref in a.get(attr, "").split()))

check("Named dialogs",
      all(a.get("aria-label") or a.get("aria-labelledby")
          for t, a in elements if t == "dialog"))

check("Mobile menu accessibility",
      any(a.get("id") == "menu-toggle"
          and "aria-expanded" in a
          and "aria-controls" in a
          for t, a in elements))

check("Live announcements",
      any("aria-live" in a for t, a in elements))

check("Visible focus styles", ":focus-visible" in css)
check("Reduced motion", "prefers-reduced-motion" in css)
check("Keyboard handling", "keydown" in js)
check("Escape handling", "Escape" in js)
check("Focus management", ".focus(" in js)

print("\n===== INTERNAL LINKS AND ASSETS =====")

assets = set()

for tag, attrs in elements:

    for attribute in ["src", "href"]:

        value = attrs.get(attribute, "")

        if value.startswith("#") and len(value) > 1:
            check(f"Internal link: {value}",
                  value[1:] in ids)

        parsed = urlsplit(value)

        if (
            not parsed.scheme
            and not parsed.netloc
            and parsed.path
        ):
            assets.add(
                unquote(parsed.path).lstrip("/")
            )

assets.update(re.findall(
    r'["\'](assets/[^"\']+\.(?:webp|svg|jpg|pdf))["\']',
    js
))

for name in sorted(assets):
    check(f"Asset exists: {name}",
          (ROOT / name).is_file())

print("\n===== ASSET VALIDATION =====")

for path in (ROOT / "assets").rglob("*.svg"):
    try:
        valid = ET.parse(path).getroot().tag.endswith("}svg")
    except ET.ParseError:
        valid = False

    check(f"Valid SVG: {path.name}", valid)

for path in (ROOT / "assets/resumes").glob("*.pdf"):
    check(f"Valid PDF header: {path.name}",
          path.read_bytes().startswith(b"%PDF-"))

check("Three CV download links",
      sum(t == "a"
          and "download" in a
          and a.get("href", "").startswith("assets/resumes/")
          for t, a in elements) == 3)

print("\n===== SEO VALIDATION =====")

base = "https://shamiltech8.github.io/"

check("Canonical URL",
      any(t == "link"
          and a.get("rel") == "canonical"
          and a.get("href") == base
          for t, a in elements))

meta = {
    a.get("name") or a.get("property"): a.get("content")
    for t, a in elements if t == "meta"
}

for name in [
    "description",
    "og:title",
    "og:description",
    "og:image",
    "og:url",
    "twitter:card",
    "twitter:image"
]:
    check(f"SEO metadata: {name}", bool(meta.get(name)))

try:
    raw = re.search(
        r'<script type="application/ld\+json">(.*?)</script>',
        html, re.S
    ).group(1)

    check("JSON-LD Person schema",
          json.loads(raw).get("@type") == "Person")

except Exception:
    check("JSON-LD Person schema", False)

try:
    sitemap = ET.parse(ROOT / "sitemap.xml")
    locations = sitemap.findall(
        ".//{http://www.sitemaps.org/schemas/sitemap/0.9}loc"
    )

    check("Sitemap URL",
          [n.text for n in locations] == [base])

except ET.ParseError:
    check("Sitemap XML", False)

check("Robots sitemap reference",
      base + "sitemap.xml"
      in (ROOT / "robots.txt").read_text())

print("\n===== VALIDATION SUMMARY =====")
print(f"Passed: {passed}")
print(f"Failed: {failed}")
print(f"Total: {passed + failed}")
print("Result:", "PASSED" if failed == 0 else "FAILED")

raise SystemExit(1 if failed else 0)
