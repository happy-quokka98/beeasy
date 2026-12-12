"""Assemble the static site.

Each page body lives in src/<name>.html. Its first line is a comment with
the page title and description:
    <!-- title: ... | description: ... -->
The shared header/footer live in src/_layout.html. Run:  python build.py
"""
import pathlib
import re

ROOT = pathlib.Path(__file__).parent
SRC = ROOT / "src"
CHEV = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M6 9l6 6 6-6"/></svg>'

# Reusable snippets usable in page bodies as {{name}}
SNIPPETS = {
    "chev": CHEV,
    "play": '<a class="store" href="https://play.google.com/store/apps/details?id=com.georgify.beeasy" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 2.5v19c0 .4.4.6.7.4L15 12 4.7 2.1c-.3-.2-.7 0-.7.4zM16.5 13.5l-2-1.5 2-1.5 3.6 2c.5.3.5 1 0 1.3zM15 12l-9.6 9.3 10.6-6.1zM5.4 2.7 15 12l1-3.2z"/></svg><span><small>GET IT ON</small><b>Google Play</b></span></a>',
    "appstore": '<a class="store" href="https://apps.apple.com/app/georgify/id6762257616" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.4 12.6c0-2.6 2.1-3.8 2.2-3.9-1.2-1.8-3.1-2-3.7-2-1.6-.2-3.1.9-3.9.9-.8 0-2-.9-3.4-.9-1.7 0-3.3 1-4.2 2.6-1.8 3.1-.5 7.7 1.3 10.2.8 1.2 1.8 2.6 3.1 2.6 1.3-.1 1.7-.8 3.3-.8 1.5 0 1.9.8 3.3.8 1.4 0 2.2-1.3 3-2.5 1-1.4 1.4-2.8 1.4-2.9-.1 0-2.4-.9-2.4-4.1zM13.9 4.9c.7-.9 1.2-2 1-3.2-1 0-2.2.7-2.9 1.6-.6.7-1.2 1.9-1 3 1.1.1 2.2-.6 2.9-1.4z"/></svg><span><small>Download on the</small><b>App Store</b></span></a>',
}


def render(text: str) -> str:
    return re.sub(r"\{\{(\w+)\}\}", lambda m: SNIPPETS.get(m.group(1), m.group(0)), text)


def main() -> None:
    layout = (SRC / "_layout.html").read_text(encoding="utf-8")
    for page in sorted(SRC.glob("[!_]*.html")):
        body = page.read_text(encoding="utf-8")
        meta = re.match(r"<!--\s*title:\s*(.*?)\s*\|\s*description:\s*(.*?)\s*-->\s*", body)
        if not meta:
            raise SystemExit(f"{page.name}: missing title/description comment on first line")
        title, desc = meta.groups()
        html = (layout.replace("{{title}}", title)
                      .replace("{{description}}", desc)
                      .replace("{{content}}", body[meta.end():]))
        (ROOT / page.name).write_text(render(html), encoding="utf-8")
        print("built", page.name)


if __name__ == "__main__":
    main()
