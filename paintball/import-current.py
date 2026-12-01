#!/usr/bin/env python3
"""Reproduce the uploaded static school build (currently v10) and adapt its network
client to this project. The upload has no editable source, so every compatibility
change happens here: the lazily loaded online client is replaced by the same-origin
adapter, and the served page is written to public/jogo.html."""
from pathlib import Path
import hashlib, re, shutil

ROOT = Path(__file__).resolve().parent
SOURCE = ROOT / 'host/current'
PUBLIC = ROOT.parent / 'public'
ADAPTER = ROOT / 'host/integration/online.js'
LAZY_IMPORT = re.compile(r'import\("/online/online\.js\?v=[0-9a-f]{8,16}"\)')


def publish_import():
    # The upload stays read-only import material; only public/ is rewritten.
    for folder in ['assets', 'pb']:
        shutil.copytree(SOURCE / folder, PUBLIC / folder, dirs_exist_ok=True)
    shutil.copy2(SOURCE / 'CREDITOS.txt', PUBLIC / 'CREDITOS.txt')
    shutil.copy2(SOURCE / 'favicon.svg', PUBLIC / 'favicon.svg')

    net = ADAPTER.read_bytes()
    (PUBLIC / 'online').mkdir(exist_ok=True)
    (PUBLIC / 'online/online.js').write_bytes(net)

    bundles = sorted((SOURCE / 'assets').glob('index-loyola-*.js'))
    assert len(bundles) == 1, [b.name for b in bundles]
    bundle = bundles[0]
    school = bundle.read_text()

    matches = list(LAZY_IMPORT.finditer(school))
    assert len(matches) == 1, len(matches)
    hit = matches[0]
    adapter_url = 'import("/online/online.js?v=' + hashlib.sha256(net).hexdigest()[:12] + '")'
    school = school[:hit.start()] + adapter_url + school[hit.end():]

    filename = 'index-loyola-' + hashlib.sha256(school.encode()).hexdigest()[:12] + '.js'
    for stale in (PUBLIC / 'assets').glob('index-loyola-*.js'):
        stale.unlink()
    (PUBLIC / 'assets' / filename).write_text(school)

    html = (SOURCE / 'index.html').read_text()
    assert bundle.name in html, bundle.name
    (PUBLIC / 'jogo.html').write_text(html.replace(bundle.name, filename))
    print('school build installed:', filename)


if __name__ == '__main__':
    publish_import()
