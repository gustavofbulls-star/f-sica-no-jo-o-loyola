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
PERFORMANCE = ROOT / 'host/integration/school-performance.js'
CONTENT = ROOT / 'host/integration/school-content.js'
PHYSICS = ROOT / 'host/physics-lessons.json'
LAZY_IMPORT = re.compile(r'import\("/online/online\.js\?v=[0-9a-f]{8,16}"\)')


def add_school_content(school):
    patches = [
        ('get activeLesson(){return ey[this.discipline][Math.min(this.phase,ey[this.discipline].length-1)]}',
         'get activeLesson(){return window.__JL_ACTIVE_LESSON(this,ey)}'),
        ('[`Física II`,`Física III`,`Física e Tecnociência`]',
         '[`Física`,`Física II`,`Física III`,`Física e Tecnociência`]'),
        ('className:`grid md:grid-cols-3 gap-3 mt-4`', 'className:`grid sm:grid-cols-2 gap-3 mt-4`'),
        ('e===`Física III`?`🤖`:e===`Física II`?`🌞`:`👁️`',
         'e===`Física`?`⚛️`:e===`Física III`?`🤖`:e===`Física II`?`🌞`:`👁️`'),
        ('e===`Física III`?`Robótica, circuitos e eletromagnetismo`:e===`Física II`?`Energia, Astronomia, luz e espelhos`:`Óptica do olho e instrumentos ópticos`',
         'e===`Física`?`Mecânica, energia, ondas, eletricidade e Física Moderna`:e===`Física III`?`Robótica, circuitos e eletromagnetismo`:e===`Física II`?`Energia, Astronomia, luz e espelhos`:`Óptica do olho e instrumentos ópticos`'),
        ('this.phase>=ey[this.discipline].length-1', 'this.phase>=window.__JL_LESSONS(ey,this.discipline).length-1'),
        ('🎓 Você concluiu todos os 5 dias!', '🎓 Você concluiu todos os dias!'),
        ('Mt=Math.min(100,(Ot.phase||1)/5*100)', 'Mt=Math.min(100,(Ot.phase||1)/(jt?.length||5)*100)'),
    ]
    for before, after in patches:
        assert school.count(before) >= 1, f'v10 content hook changed: {before}'
        school = school.replace(before, after)
    assert school.count('ey[e]') == 3, 'v10 lesson initialization changed'
    school = school.replace('ey[e]', 'window.__JL_LESSONS(ey,e)')
    physics = PHYSICS.read_text()
    return school + '\nwindow.__JL_PHYSICS_LESSONS=' + physics + ';\n' + CONTENT.read_text()


def optimize_school(school):
    # Keep GPU detection, replace only v10's visual-performance hooks. Install the
    # replacement last: an imported quest hook overwrites early __JL_TICK handlers.
    start = school.index('  var FURN = null, furnOff = false, frame = 0, prevLevel = 0, base = null;')
    end = school.index('// Account persistence, same-room speech bubbles', start)
    school = school[:start] + '})();\n' + school[end:]
    patches = [
        ('this.basePixelRatio=Math.min(window.devicePixelRatio||1,n?r.pixelRatioCapMobile:r.pixelRatioCap)',
         'this.basePixelRatio=window.__JL_PIXEL_RATIO(this,0)'),
        ('s&&this.frameNo%this.quality.npcAnimFarEvery!==0&&!n.moving',
         'window.__JL_SKIP_NPC_POSE(this,n)'),
        ('n.mesh.position.y=n.y+g,n.mesh.rotation.set(0,n.yaw,0)',
         'window.__JL_NPC_POSED(this,n,g),n.mesh.position.y=n.y+g,n.mesh.rotation.set(0,n.yaw,0)'),
        ('let t=e>=5?Math.min(this.basePixelRatio,.6):e>=4?Math.min(this.basePixelRatio,.72):e>=3?Math.min(this.basePixelRatio,.9):e>=2?Math.min(this.basePixelRatio,1.15):this.basePixelRatio;',
         'let t=window.__JL_PIXEL_RATIO(this,e);'),
        ('this.renderer.setSize(e,t,!1),this.camera.aspect=e/t',
         'this.renderer.setPixelRatio(window.__JL_PIXEL_RATIO(this,this.perfLevel,e,t)),this.renderer.setSize(e,t,!1),this.camera.aspect=e/t'),
    ]
    for before, after in patches:
        assert school.count(before) == 1, f'v10 performance hook changed: {before}'
        school = school.replace(before, after)
    return school + '\n;\n' + PERFORMANCE.read_text()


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
    school = add_school_content(optimize_school(bundle.read_text()))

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
