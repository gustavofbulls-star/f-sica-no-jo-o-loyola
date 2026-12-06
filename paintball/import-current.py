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
EXTRAS = ROOT / 'host/integration/school-extras.js'
MOTION = ROOT / 'host/integration/school-motion.js'
CAPE = ROOT / 'host/integration/school-cape.js'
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


CAPE_ICON = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'%3E%3Cpath d='M13 4h14l7 32-14 3-14-3z' fill='%2312646a' stroke='%23d5ad4e' stroke-width='2'/%3E%3Cg fill='none' stroke='%23f3d68b' stroke-width='1.2' transform='translate(20 21)'%3E%3Cellipse rx='8' ry='3'/%3E%3Cellipse rx='8' ry='3' transform='rotate(60)'/%3E%3Cellipse rx='8' ry='3' transform='rotate(120)'/%3E%3C/g%3E%3Ccircle cx='20' cy='21' r='2' fill='%23f3d68b'/%3E%3C/svg%3E"
AURA_ICON = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'%3E%3Cdefs%3E%3CradialGradient id='a'%3E%3Cstop offset='0' stop-color='%23fff3b0'/%3E%3Cstop offset='.5' stop-color='%23f2b51c' stop-opacity='.8'/%3E%3Cstop offset='1' stop-color='%23f2b51c' stop-opacity='0'/%3E%3C/radialGradient%3E%3C/defs%3E%3Cellipse cx='20' cy='21' rx='15' ry='18' fill='url(%23a)'/%3E%3Ccircle cx='20' cy='12' r='4' fill='%23fff8dc'/%3E%3Cpath d='M15 17h10l-1 13h-8z' fill='%23fff8dc'/%3E%3Ccircle cx='8' cy='10' r='1.3' fill='%23fff'/%3E%3Ccircle cx='32' cy='16' r='1.1' fill='%23fff'/%3E%3Ccircle cx='30' cy='31' r='1.3' fill='%23fff'/%3E%3C/svg%3E"


def add_school_extras(school):
    # Inverted Loyola: the baseball bat now waits in the starting 3°C room.
    room = '{ x0: 2.0, x1: 12.0, z0: 2.2, z1: 8.2 }'
    patches = [
        ('add("taco", "taco de beisebol", gb, ROOM3B, 0)', 'add("taco", "taco de beisebol", gb, ' + room + ', 0)'),
        ('{ k: "arma", t: "Encontre uma arma no 3°B", hint: "Corra até o 3°B: alguém deixou coisas jogadas no chão." }',
         '{ k: "arma", t: "Pegue o taco de beisebol no 3°C", hint: "O taco de beisebol está aqui no 3°C. Siga o rastro no chão e pegue-o (E)." }'),
        ('return it ? V(it.x, it.y, it.z) : V(5, 0, 35); }', 'return it ? V(it.x, it.y, it.z) : V(7, 0, 5); }'),
        ('think(g, "Esse é o 3°C... mas tudo está podre. Que lugar é esse?! Preciso achar uma arma.")',
         'think(g, "Esse é o 3°C... mas tudo está podre. Que lugar é esse?! Tem um taco de beisebol aqui na sala — preciso pegar!")'),
        ('say(g, "🗡️ Vá até a sala do 3°B pegar uma arma! Aqui no 3°C, com a porta fechada, você está a salvo — mas assim que sair os monstros vão sentir você. Abra a porta (E) e siga o rastro no chão.", 8); showTag("PEGUE UMA ARMA NO 3°B", "Abra a porta do 3°C (E) e siga o rastro até o 3°B", 5);',
         'say(g, "🏏 Pegue o taco de beisebol aqui no 3°C! Siga o rastro no chão até ele e aperte E. Com a porta fechada você está a salvo — mas assim que sair os monstros vão sentir você.", 8); showTag("PEGUE O TACO DE BEISEBOL", "Ele está aqui no 3°C — siga o rastro no chão", 5);'),
        # Admin crown / [ADM] tag on remote players, chat and the online list.
        ('var tag=label(n.displayName);', 'var tag=window.__JL_NAMETAG?window.__JL_NAMETAG(n,data,label):label(n.displayName);'),
        ("if(m.type==='jl-online-player'){if(window.__JL_TEAM_RECV&&window.__JL_TEAM_RECV(d))return;var r=addRemote(g,d);if(r){r.target=d;",
         "if(m.type==='jl-online-player'){if(window.__JL_TEAM_RECV&&window.__JL_TEAM_RECV(d))return;var r=addRemote(g,d);if(r){window.__JL_REMOTE_UPD&&window.__JL_REMOTE_UPD(r,d);r.target=d;"),
        ("window.__JL_CHAT_LINE({who:d.nickname,text:d.text,kind:'online'})", "window.__JL_CHAT_LINE({who:d.nickname,text:d.text,kind:'online',adm:!!d.admin})"),
        ('{ id: ++g.chatSerial, text: o.text, who: o.who, kind: o.kind, act: o.act }', '{ id: ++g.chatSerial, text: o.text, who: o.who, kind: o.kind, act: o.act, adm: window.__JL_IS_ADM_LINE ? window.__JL_IS_ADM_LINE(o) : false }'),
        ('(c === "o" ? "<i>☁</i>" : "") + "<b>" + esc(e.who)', '(c === "o" ? "<i>☁</i>" : "") + "<b>" + (e.adm ? window.__JL_ADM_HTML : "") + esc(e.who)'),
        ('\'<div class="row"><span><b>\' + esc(p.nickname)', '\'<div class="row"><span><b>\' + (p.admin ? window.__JL_ADM_HTML : "") + esc(p.nickname)'),
        ('O=data;O.joinedAt=performance.now();', 'O=data;O.joinedAt=performance.now();window.__JL_ME={admin:!!data.admin,nick:data.profile.nickname};'),
        ('nickname:O.profile.nickname,hidden:inv,inst:TM?', 'nickname:O.profile.nickname,aura:!!window.__JL_AURA_ON,physicsCape:!!window.__JL_CAPE_ON,hidden:inv,inst:TM?'),
        # Golden aura: admin-only back-slot item.
        ("'jordanRosa','jordanVermelho'];", "'jordanRosa','jordanVermelho','aura','skillCapeFisica'];"),
        ('na lateral.`)],hy=[', 'na lateral.`),{id:`aura`,name:`Aura Dourada`,slot:`cape`,legendary:!0,healthLoss:0,needsSpeed:0,examine:`Aura dourada e animada do administrador do Loyola. Vai no lugar da capa e brilha mais quando você se move.`},{id:`skillCapeFisica`,name:`skill cape de física`,slot:`cape`,legendary:!0,healthLoss:0,needsSpeed:0,examine:`Capa de Física com bordas douradas e um átomo bordado. Seu tecido acompanha os passos. Equipada no lugar da capa ou da aura.`}],hy=['),
        ('var tS={', 'var tS={skillCapeFisica:"' + CAPE_ICON + '",aura:"' + AURA_ICON + '",'),
    ]
    for before, after in patches:
        assert school.count(before) == 1, f'v10 extras hook changed: {before}'
        school = school.replace(before, after)
    return school + '\n;\n' + CAPE.read_text() + '\n' + EXTRAS.read_text()


def add_school_motion(school):
    # Run after optimize_school: two NPC heading patches target its rewritten lines.
    patches = [
        # Classroom chair backrest leaned forward while its uprights lean back.
        ('.multiply(new Bt().setFromAxisAngle(new U(1,0,0),.14))', '.multiply(new Bt().setFromAxisAngle(new U(1,0,0),-.14))'),
        ('u=Um(n,{t:this.time,phase:o,rate:a,', 'u=Um(n,{t:this.time,phase:window.__JL_STRIDE(this,o,e),rate:a,'),
        ('this.avatarMesh&&(this.avatarMesh.rotation.y=t.yaw)', 'this.avatarMesh&&(this.avatarMesh.rotation.y=window.__JL_BODY_YAW(this))'),
        ('this.avatarMesh.rotation.set(0,t.yaw,0);let i=new U(t.x,t.y+1.05', 'this.avatarMesh.rotation.set(0,window.__JL_BODY_YAW_R(this),0);let i=new U(t.x,t.y+1.05'),
        ('n.mesh.position.y=n.y+g,n.mesh.rotation.set(0,n.yaw,0)', 'n.mesh.position.y=n.y+g,n.mesh.rotation.set(0,window.__JL_NPC_YAW(this,n),0)'),
        ('window.__JL_SKIP_NPC_POSE(this,n)){n.mesh.rotation.y=n.yaw;continue}', 'window.__JL_SKIP_NPC_POSE(this,n)){n.mesh.rotation.y=window.__JL_NPC_YAW(this,n);continue}'),
    ]
    for before, after in patches:
        assert school.count(before) == 1, f'v10 motion hook changed: {before}'
        school = school.replace(before, after)
    return school + '\n;\n' + MOTION.read_text()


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
    school = add_school_extras(add_school_content(add_school_motion(optimize_school(bundle.read_text()))))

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
