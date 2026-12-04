"""Read RIFF headers of four images actually loaded. Discard the response bodies."""
import json, struct
from urllib.request import urlopen
from pathlib import Path
evidence = Path(__file__).resolve().parents[1] / 'docs/research/evidence'
images = json.loads((evidence / '1440x900/images.json').read_text())
rows = []
for suffix in ('symmetric.webp','preview-cover-480.webp','guided-front-squat-360.webp','symmetry-wordmark-283.webp'):
    img = next(x for x in images if x['src'].endswith('/'+suffix))
    with urlopen(img['src'], timeout=30) as r:
        b = r.read()
    assert b[:4] == b'RIFF' and b[8:12] == b'WEBP'
    i = 12
    chunks = []
    alpha = False
    while i+8 <= len(b):
        name = b[i:i+4].decode('ascii')
        size = int.from_bytes(b[i+4:i+8], 'little')
        chunks.append(name)
        if name == 'ALPH' or (name=='VP8X' and b[i+8]&16) or (name=='VP8L' and ((int.from_bytes(b[i+9:i+13],'little')>>28)&1)):
            alpha = True
        i += 8+size+(size%2)
    rows.append(dict(img,bytes=len(b),chunks=chunks,alpha=alpha))
(evidence / 'webp-samples.json').write_text(json.dumps(rows,indent=2)+'\n')
