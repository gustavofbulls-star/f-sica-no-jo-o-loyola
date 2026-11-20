#!/usr/bin/env python3
"""Reproduce the uploaded v6 static game, adapting its network client to this project."""
from pathlib import Path
import hashlib, shutil
ROOT = Path(__file__).resolve().parent
SOURCE = ROOT / 'host/v6'
PUBLIC = ROOT.parent / 'public'
ADAPTER = ROOT / 'host/integration/online.js'

def publish_v6():
    # Preserve v6 as read-only import material; all compatibility changes happen here.
    for folder in ['assets', 'pb']:
        shutil.copytree(SOURCE / folder, PUBLIC / folder, dirs_exist_ok=True)
    shutil.copy2(SOURCE / 'CREDITOS.txt', PUBLIC / 'CREDITOS.txt')
    shutil.copy2(SOURCE / 'favicon.svg', PUBLIC / 'favicon.svg')
    net = ADAPTER.read_bytes()
    (PUBLIC / 'online').mkdir(exist_ok=True)
    (PUBLIC / 'online/online.js').write_bytes(net)
    school = (SOURCE / 'assets/index-loyola-31a40947.js').read_text()
    old = 'import("/online/online.js?v=d6dd29955d")'
    assert school.count(old) == 1
    school = school.replace(old, 'import("/online/online.js?v=' + hashlib.sha256(net).hexdigest()[:12] + '")')
    filename = 'index-loyola-' + hashlib.sha256(school.encode()).hexdigest()[:12] + '.js'
    for oldfile in (PUBLIC / 'assets').glob('index-loyola-*.js'):
        oldfile.unlink()
    (PUBLIC / 'assets' / filename).write_text(school)
    html = (SOURCE / 'index.html').read_text().replace('index-loyola-31a40947.js', filename)
    (PUBLIC / 'jogo.html').write_text(html)
    print('v6 school installed:', filename)

if __name__ == '__main__':
    publish_v6()
