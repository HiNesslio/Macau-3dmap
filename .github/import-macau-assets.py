"""Materialize the reviewed public assets without importing the live site config."""
from concurrent.futures import ThreadPoolExecutor
from hashlib import sha256
from pathlib import Path
from urllib.request import build_opener, HTTPRedirectHandler, Request
import re
import time

ORIGIN = "https://parkgo-senado-3d.chi-lio.chatgpt.site"

class NoRedirect(HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None

def checked_download(item):
    digest, count, name = item.split()
    target = Path(name)
    assert name.startswith('dist/') and re.fullmatch(r'[A-Za-z0-9_./-]+', name)
    assert not any(part in ('.', '..') for part in target.parts)
    assert target.name not in ('mapbox-config.js', 'index.html', 'manifest.json')
    assert len(digest) == 64 and 0 < int(count) < 8_000_000
    if target.exists():
        body = target.read_bytes()
        if len(body) != int(count) or sha256(body).hexdigest() != digest:
            raise ValueError('existing file failed review hash: ' + name)
        return name
    for attempt in range(3):
        try:
            url = ORIGIN + '/' + name.removeprefix('dist/')
            with build_opener(NoRedirect).open(Request(url,headers={'User-Agent':'ParkGo-Macau-3dmap release snapshot'}),timeout=35) as response:
                body = response.read(int(count)+1)
            if len(body) != int(count) or sha256(body).hexdigest() != digest:
                raise ValueError('hash or byte count mismatch for ' + name)
            target.parent.mkdir(parents=True, exist_ok=True)
            if target.exists() and target.read_bytes() != body:
                raise ValueError('refusing to overwrite different existing file: ' + name)
            target.write_bytes(body)
            return name
        except (OSError, TimeoutError):
            if attempt == 2:
                raise
            time.sleep(1 + attempt * 2)

if __name__ == '__main__':
    rows = Path('.github/macau-assets.lock').read_text().splitlines()
    with ThreadPoolExecutor(max_workers=8) as pool:
        for i, name in enumerate(pool.map(checked_download, rows), 1):
            if i % 100 == 0 or i == len(rows):
                print(f'{i}/{len(rows)} verified', flush=True)
