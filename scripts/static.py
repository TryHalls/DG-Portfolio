"""Record public build metadata and numeric landmarks. Store no response bodies."""
from concurrent.futures import ThreadPoolExecutor
from hashlib import sha256
from html.parser import HTMLParser
from pathlib import Path
from urllib.request import urlopen
from urllib.parse import urljoin
import datetime, json, re

URL = 'https://symmetry.club/es'
OUT = Path(__file__).resolve().parents[1] / 'docs/research/evidence'
class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.files = []
        self.sections = []
        self.root = {}
    def handle_starttag(self, name, attrs):
        d = dict(attrs)
        if d.get('id') == 'root':
            self.root = d
        if name == 'section':
            self.sections.append(d.get('id'))
        if name in ('script', 'link'):
            asset = d.get('src') or d.get('href', '')
            if asset.startswith('/assets/') and asset.endswith(('.css','.js')):
                self.files.append((asset, d.get('rel', name)))

def fingerprint(item):
    path, rel = item
    with urlopen(urljoin(URL,path),timeout=40) as response:
        raw = response.read()
    source = raw.decode()
    markers = ['@license React', '18.3.1','@remix-run/router v1.23.0','React Router v6.30.1','react-router','__vite__mapDeps','data-framer-portal-id','MotionHandoffAnimation','motion-dom','window.lenisVersion','1.3.26','lucide-react v0.344.0','createRoot','hydrateRoot','prerenderPath','--tw-ring','getContext("webgl','new ResizeObserver','requestAnimationFrame','prefers-reduced-motion']
    # Offsets refer to decoded Unicode text, not UTF-8 bytes.
    numeric = [r'merged:[.\d]+,beats:\[[.,\d]+\],setsDone:\[[.,\d]+\],streak:[.\d]+',r'intro:[.\d]+,beats:\[[.,\d]+\],typing:[^}]+',r'beats:\[[.,\d]+\],lightFrom:[^}]+',r'facing:[.\d]+,beats:[^}]+',r'part:\[[.,\d]+\],expand:\[[.,\d]+\]',r'width:300,height:640,[^}]+',r'\[\.22,1,\.36,1\]']
    return dict(path=path,link=rel,bytes=len(raw),sha256=sha256(raw).hexdigest(),markers={m:source.index(m) for m in markers if m in source},parameters=[{'offset':m.start(),'value':m.group()} for pattern in numeric for m in re.finditer(pattern,source)],fonts=re.findall(r'[^/("]+\.woff2',source) if path.endswith('.css') else [])

with urlopen(URL,timeout=40) as response:
    html = response.read()
    data = dict(date=datetime.datetime.now(datetime.timezone.utc).isoformat(),url=response.url,status=response.status,htmlBytes=len(html),sha256=sha256(html).hexdigest())
page = Page()
page.feed(html.decode())
with ThreadPoolExecutor(4) as pool:
    data.update(root=page.root,sections=page.sections,resources=list(pool.map(fingerprint,page.files)))
(OUT / 'public-build.json').write_text(json.dumps(data,indent=2)+'\n')
