"""Writes the JPEG image streams embedded in a PDF, in file order.

Stand-in for `pdfimages -j` (poppler-utils) for DCT images. Standard library only.
Usage: python3 -I pdf-jpeg-extract.py input.pdf output_dir
"""
import base64
import pathlib
import re
import sys
import zlib

pdf = pathlib.Path(sys.argv[1]).read_bytes()
out = pathlib.Path(sys.argv[2])
count = 0
# One match per object: the dictionary may not run past "endobj".
for match in re.finditer(rb'(\d+) 0 obj\s*<<((?:(?!endobj).)*?)>>\s*stream\r?\n', pdf, re.S):
    head = match.group(2)
    if not re.search(rb'/Subtype\s*/Image', head) or b'/DCTDecode' not in head:
        continue
    data = pdf[match.end():pdf.index(b'endstream', match.end())]
    for name in re.findall(rb'/(ASCII85Decode|FlateDecode|DCTDecode)', head):
        if name == b'ASCII85Decode':
            data = base64.a85decode(data.strip().removeprefix(b'<~').removesuffix(b'~>'))
        elif name == b'FlateDecode':
            data = zlib.decompress(data)
    if data[:2] != b'\xff\xd8':
        raise SystemExit(f'object {match.group(1).decode()} is not a JPEG')
    count += 1
    (out / f'img-{count:02d}.jpg').write_bytes(data)
print(count, 'JPEG images')
