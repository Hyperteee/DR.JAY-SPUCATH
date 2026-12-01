import html
import json
import re
import time
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urljoin
from urllib.request import Request, urlopen

ROOT = Path(__file__).resolve().parents[1]
MAIN = (ROOT / 'src' / 'main.js').read_text(encoding='utf-8')
array = MAIN.split('const recipes = [', 1)[1].split('\n]', 1)[0]
names = re.findall(r"'([^']*)'|\"([^\"]*)\"", array)
names = [a or b for a, b in names]


class Links(HTMLParser):
    def __init__(self):
        super().__init__()
        self.href = None
        self.text = []
        self.items = []

    def handle_starttag(self, tag, attrs):
        if tag == 'a':
            self.href = dict(attrs).get('href')
            self.text = []

    def handle_data(self, data):
        if self.href:
            self.text.append(data)

    def handle_endtag(self, tag):
        if tag == 'a' and self.href:
            self.items.append((' '.join(self.text).strip(), self.href))
            self.href = None


def fetch(url):
    req = Request(url, headers={'User-Agent': 'Mozilla/5.0 (compatible; StillroomRecipeIndexer/1.0)'})
    with urlopen(req, timeout=25) as response:
        return response.read().decode('utf-8', 'replace')


def norm(text):
    return re.sub(r'[^a-z0-9]+', '', html.unescape(text).lower())


links = {}
for page in ['', 'page/2/', 'page/3/']:
    parser = Links()
    parser.feed(fetch(urljoin('https://mocktail.net/mocktails/', page)))
    for title, href in parser.items:
        key = norm(title)
        if href.startswith('/') or href.startswith('https://mocktail.net/'):
            links[key] = urljoin('https://mocktail.net/mocktails/', href)


def walk(node):
    if isinstance(node, dict):
        kind = node.get('@type', [])
        if isinstance(kind, str):
            kind = [kind]
        if 'Recipe' in kind:
            yield node
        for value in node.values():
            yield from walk(value)
    elif isinstance(node, list):
        for value in node:
            yield from walk(value)


def instructions(value):
    if isinstance(value, str):
        return [re.sub('<[^>]+>', '', html.unescape(value)).strip()]
    if isinstance(value, list):
        result = []
        for item in value:
            if isinstance(item, str):
                result.append(item.strip())
            elif isinstance(item, dict):
                text = item.get('text') or item.get('name')
                if text:
                    result.append(re.sub('<[^>]+>', '', html.unescape(text)).strip())
        return result
    return []


out = {}
for index, name in enumerate(names, 1):
    page_url = links.get(norm(name))
    if not page_url:
        continue
    try:
        source = fetch(page_url)
        scripts = re.findall(r'<script[^>]+type=["\']application/ld\+json["\'][^>]*>(.*?)</script>', source, re.I | re.S)
        found = None
        for raw in scripts:
            try:
                payload = json.loads(html.unescape(raw))
            except Exception:
                continue
            found = next(walk(payload), None)
            if found:
                break
        if not found:
            print(f'[{index}/{len(names)}] no recipe data: {name}')
            continue
        out[name] = {
            'servings': str(found.get('recipeYield', '')),
            'prep': found.get('prepTime', ''),
            'ingredients': found.get('recipeIngredient', []),
            'directions': instructions(found.get('recipeInstructions', [])),
        }
        print(f'[{index}/{len(names)}] imported: {name}')
        time.sleep(.15)
    except Exception as exc:
        print(f'[{index}/{len(names)}] failed: {name}: {exc}')

(ROOT / 'src' / 'recipes.json').write_text(json.dumps(out, ensure_ascii=False, indent=2), encoding='utf-8')
print(f'Wrote {len(out)} recipe records to src/recipes.json')
