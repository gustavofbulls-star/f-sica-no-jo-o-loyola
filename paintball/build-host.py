#!/usr/bin/env python3
"""Patches the original school game bundle so the physics-lab portal opens Paintball do Loyola,
then writes the playable site into public/ (jogo.html + assets/ + pb/).
Run after `vite build -c paintball/vite.config.ts`."""
import hashlib, os, re, shutil, time, runpy
ROOT = os.path.dirname(os.path.abspath(__file__))
if os.path.exists(os.path.join(ROOT, 'host', 'current', 'index.html')):
    runpy.run_path(os.path.join(ROOT, 'import-current.py'), run_name='__main__')
    raise SystemExit(0)
ORIG = os.path.join(ROOT, "host", "original")
PUB = os.path.join(ROOT, "..", "public")
SRC_JS = "index-CJzuF69o.js"

pb_js = open(os.path.join(PUB, "pb", "paintball.js"), "rb").read()
PB_VER = hashlib.sha1(pb_js).hexdigest()[:10]

bootstrap = r"""
window.__PB_SPENT=function(g){try{var n=((g.avatarProfile&&g.avatarProfile.name)||"aluno").trim().toLowerCase();var s=JSON.parse(localStorage.getItem("jl_paintball:"+n)||"null");return s&&+s.spent||0}catch(e){return 0}};
window.__PB_ENTER=function(g,duel){
 if(window.__PB_BUSY)return;window.__PB_BUSY=1;
 import("/pb/paintball.js?v=__VER__").then(function(m){
  m.open({
   xp:function(){return Math.max(0,Math.floor(g.xp||0))},
   spendXp:function(n){if((g.xp||0)<n)return false;g.xp-=n;try{g.notifyProgress()}catch(e){}try{g.pushHUD(!0)}catch(e){}return true},
   addXp:function(n){try{g.gainXp("fisica",n)}catch(e){g.xp+=n}try{g.notifyProgress()}catch(e){}try{g.pushHUD(!0)}catch(e){}},
   name:function(){return (g.avatarProfile&&g.avatarProfile.name)||"Aluno"},
   pause:function(){g.__pbPaused=1;cancelAnimationFrame(g.raf);
    removeEventListener("keydown",g.onKey);removeEventListener("keyup",g.onKeyUp);
    document.removeEventListener("mousemove",g.onMouse);document.removeEventListener("pointerlockchange",g.onLockChange);
    try{g.keys.clear()}catch(e){}g.moveVelX=0;g.moveVelZ=0;
    if(document.pointerLockElement)document.exitPointerLock();
    try{g.sfx.ctx&&g.sfx.ctx.suspend()}catch(e){}
    if(g.canvas)g.canvas.style.visibility="hidden"},
   resume:function(){if(g.canvas)g.canvas.style.visibility="";g.__pbPaused=0;
    addEventListener("keydown",g.onKey);addEventListener("keyup",g.onKeyUp);
    document.addEventListener("mousemove",g.onMouse);document.addEventListener("pointerlockchange",g.onLockChange);
    try{g.keys.clear()}catch(e){}
    try{g.sfx.ctx&&g.sfx.ctx.resume()}catch(e){}
    g.last=performance.now();cancelAnimationFrame(g.raf);g.raf=requestAnimationFrame(g.loop);
    try{g.pushHUD(!0)}catch(e){}try{g.flash&&g.flash("Você voltou do Paintball do Loyola para o laboratório de física.",3)}catch(e){}try{window.__PB_MCHECK&&window.__PB_MCHECK(g)}catch(e){}try{g.lock()}catch(e){}},
   duelEnd:function(){try{window.__JL_DUEL_END&&window.__JL_DUEL_END(g)}catch(e){}}
  },duel||undefined);
 }).catch(function(e){console.error(e);alert("Não foi possível abrir o portal do paintball: "+(e&&e.message||e))}).finally(function(){window.__PB_BUSY=0});
};
""".replace("__VER__", PB_VER)

s = open(os.path.join(ORIG, "assets", SRC_JS), encoding="utf-8").read()
def rep(old, new, count=1):
    global s
    n = s.count(old)
    assert n == count, f"expected {count} of {old[:60]!r}, found {n}"
    s = s.replace(old, new)

old_portal = re.search(r"if\(t\.name===`portal-paintball`\)\{this\.sfx\.tone\(180,\.9,`sine`,\.12,0,260\),this\.sfx\.tone\(90,1\.1,`triangle`,\.08,\.05,-40\),this\.shake=\.2,this\.openDialog\(\{id:`portal`.*?continue:!0\}\);return\}", s)
assert old_portal, "portal handler not found"
s = s.replace(old_portal.group(0), "if(t.name===`portal-paintball`){this.sfx.tone(180,.9,`sine`,.12,0,260),this.sfx.tone(90,1.1,`triangle`,.08,.05,-40),this.shake=.2,window.__PB_ENTER(this);return}")
rep("E — Examinar o portal (Paintball do Loyola)", "E — Entrar no portal (Paintball do Loyola)")
rep("⚠ PORTAL EM BREVE ⚠", "⚡ PORTAL ABERTO ⚡")
rep("return}this.raf=requestAnimationFrame(this.loop)};nearestFountain", "return}this.__pbPaused||(this.raf=requestAnimationFrame(this.loop))};nearestFountain")
rep("this.skillXp.fisica=this.xp+this.shopSpentXp", "this.skillXp.fisica=this.xp+this.shopSpentXp+(window.__PB_SPENT?window.__PB_SPENT(this):0)")
rep("RECREIO! 1 minuto e 15 segundos livres. Pegue a merenda no refeitório.`,4),this.recessT=75,this.fade(()=>{this.mode=`recess`,this.recessT=75,", "RECREIO! 3 minutos e 15 segundos livres. Pegue a merenda no refeitório.`,4),this.recessT=195,this.fade(()=>{this.mode=`recess`,this.recessT=195,")
rep("return r?t.length>=1?{ok:!1,reason:`limit`", "return r?t.includes(n)?{ok:!1,reason:`limit`")
rep("Você já comprou o seu item! Cada aluno só pode comprar 1 item.", "Você já comprou este item! Cada aluno pode comprar 1 unidade de cada item.")
rep("JSON.stringify({id:this.shopPurchased[0],price:this.shopSpentXp})", "JSON.stringify({id:this.shopPurchased[0],ids:this.shopPurchased,price:this.shopSpentXp})")
rep("let e=JSON.parse(localStorage.getItem(this.purchaseKey())||`null`),t=e?.id?fy(e.id):void 0;if(!t)return;this.shopPurchased=[t.id],this.shopSpentXp=Number(e?.price)||t.price,t.grants.forEach(", "let e=JSON.parse(localStorage.getItem(this.purchaseKey())||`null`),L=(Array.isArray(e?.ids)?e.ids:e?.id?[e.id]:[]).map(fy).filter(Boolean);if(!L.length)return;this.shopPurchased=L.map(t=>t.id),this.shopSpentXp=Number(e?.price)||L.reduce((a,t)=>a+t.price,0);for(let t of L)t.grants.forEach(")
# --- infrastructure hooks for school mods ---
rep("try{i=new Ob(r,", "try{i=window.__jlGame=new Ob(r,")
rep("instanceMatrix.needsUpdate=!0}function Qv(e,t=ah()){", "instanceMatrix.needsUpdate=!0}window.__JLT={Mesh:W,Box:G,Cyl:K,Sphere:us,Plane:os,Torus:ds,Capsule:Ia,Cone:Ra,Extrude:ns,Shape:vo,ShapeGeo:cs,Circle:La,Ring:ss,Ico:as,Std:q,Lam:ws,Basic:xi,Group:zn,Inst:ia,Obj:Rn,CanvasTex:Ma,Sprite:mi,SpriteMat:ei,PointLight:_c,Geo:Ur,Color:Kn,Euler:xn,M4:dn,V3:U,V2:H,Quat:Bt,Box3:ur,TexLoader:$s,F32:jr,merge:Xd,RBox:ef,SRGB:V,qb:q_,rb:J_,cy:Y_,mg:K_,Z:Z};function Qv(e,t=ah()){")
rep("Zv(e,n,t,Le),n.finishClassrooms(),n.finalize();", "Zv(e,n,t,Le),window.__JL_MODS&&window.__JL_MODS(n,e,t),n.finishClassrooms(),n.finalize();")
rep("Z:Z};function Qv(e,t=ah()){", "Z:Z,Vm:Vm,Ym:Ym};function Qv(e,t=ah()){")
# --- round 2: economy ---
rep("this.gainXp(`fisica`,60),this.addScore(60,`🎯 +60 XP — desafio do recreio`)", "this.gainXp(`fisica`,180),this.addScore(180,`🎯 +180 XP — desafio do recreio`)")
rep("this.addScore(25,`💧 +25 Água fresquinha!`)", "this.addScore(75,`💧 +75 Água fresquinha!`)")
rep("this.addScore(80,`🍽️ +80 refeição concluída`)", "this.addScore(240,`🍽️ +240 refeição concluída`)")
rep("nextPhase(){if(this.addScore(500,`🏆 +500 Dia ${this.phase+1} concluído!`),", "nextPhase(){if(this.addScore(500,`🏆 +500 Dia ${this.phase+1} concluído!`),this.gainXp(`fisica`,500),this.flash(`🏆 +500 XP por concluir o Dia ${this.phase+1}!`,4),this.notifyProgress(),")
rep("this.gameOver(`SUSPENSO pelo Diretor!`)", "(this.xp=Math.max(0,(this.xp||0)-200),this.gameOver(`SUSPENSO pelo Diretor! (−200 XP)`))")
# mission rewards x3 (the "desafios" list)
i0 = s.index("var ny=[")
depth = 0
for j in range(i0 + 7, len(s)):
    ch = s[j]
    if ch == "[": depth += 1
    elif ch == "]":
        depth -= 1
        if depth == 0: break
seg = s[i0:j]
seg2, nrw = re.subn(r"reward:(\d+)", lambda m: "reward:" + str(int(m.group(1)) * 3), seg)
assert nrw > 5, nrw
s = s[:i0] + seg2 + s[j:]
# --- account: lobby keeps XP/items/missions, classes restart on day 1 ---
rep("n&&n.discipline===e&&(this.phase=Math.max(", "(n=window.__JL_ACC?window.__JL_ACC(this,t,n,e):n),n&&n.discipline===e&&(this.phase=Math.max(")
rep("this.flash(`Progresso restaurado: Dia ${this.phase+1}. A aula recomeça no início desta etapa.`,4)", "this.flash(`Conta restaurada: XP, itens e desafios continuam salvos. As aulas recomeçam no 1º dia.`,5)")
rep("this.loadPurchase(),this.skillXp.fisica=", "window.__JL_ACCR&&window.__JL_ACCR(this,n),this.loadPurchase(),this.skillXp.fisica=")
rep("notifyProgress(){let e=this.progressSnapshot();", "notifyProgress(){let e=this.progressSnapshot();window.__JL_ACCS&&window.__JL_ACCS(this);")
rep("Pt&&Pt.discipline===D.discipline&&Pt.display_name===D.name&&", "Pt&&Pt.display_name===D.name&&")
rep("children:[`↻ Retomar progresso deste navegador — Dia `,Pt.phase]", "children:[`↻ Continuar com a minha conta (XP, itens e desafios) — as aulas voltam ao Dia 1`]")
# --- trails only on the surface ---
rep("if(this.trail.count){let t=this.trail.material;", "if(this.trail.visible=this.player.y>-.6,this.trail.count){let t=this.trail.material;")
# --- teacher speech bubbles only for players in the same room ---
rep("this.bubble.visible=this.mode!==`recess`&&this.mode!==`transition`&&this.state!==`menu`&&this.hiddenK<.3,", "this.bubble.visible=this.mode!==`recess`&&this.mode!==`transition`&&this.state!==`menu`&&this.hiddenK<.3&&(!window.__JL_SAMEROOM||window.__JL_SAMEROOM(this,A)),")
rep("n.sprite.visible=r&&(a||o)&&this.mode!==`transition`&&this.state!==`menu`&&this.hiddenK<.3,", "n.sprite.visible=r&&(a||o)&&this.mode!==`transition`&&this.state!==`menu`&&this.hiddenK<.3&&(!window.__JL_SAMEROOM||window.__JL_SAMEROOM(this,n.npc)),")
# --- lag fix: memoize the walk-grid probe used by the inspectors' A*, repath less when no path exists ---
rep("g=(e,t,n)=>{if(e<0||t<0||e>f||t>p)return null;let{x:r,z:i}=m(e,t),a=this.world.ground(r,i,n+.55);return a<-50||Math.abs(a-n)>.43||this.hit(r,i,a,.2,!0)?null:{ix:e,iz:t,x:r,z:i,y:a,g:1/0,f:1/0,key:h(e,t,a)}},",
    "g=(e,t,n)=>{if(e<0||t<0||e>f||t>p)return null;let C=this.__wgc||(this.__wgc=new Map),K=c+`,`+u+`,`+e+`,`+t+`,`+Math.round(n*5),V=C.get(K);if(V===void 0){let{x:r,z:i}=m(e,t),a=this.world.ground(r,i,n+.55);V=a<-50||Math.abs(a-n)>.43||this.hit(r,i,a,.2,!0)?null:[r,i,a],C.size>3e5&&C.clear(),C.set(K,V)}return V?{ix:e,iz:t,x:V[0],z:V[1],y:V[2],g:1/0,f:1/0,key:h(e,t,V[2])}:null},")
rep("toggleHatch(e=0){", "toggleHatch(e=0){this.__wgc=null;")
rep("(n.repath<=0||!n.path||n.path.length===0)&&(n.repath=.85,n.path=this.findWalkPath(n.x,n.z,n.y,r,i,t.y))", "n.repath<=0&&(n.path=this.findWalkPath(n.x,n.z,n.y,r,i,t.y),n.repath=n.path.length?.85:2.2)")
# --- NPCs sit exactly on their seat (position + facing) ---
rep("let i=r[r.length-1];e.tx=i.x,e.tz=i.z,e.ty=i.y,", "let i=r[r.length-1];n.sit&&n.target&&n.target.yaw!==void 0&&Math.hypot(n.target.x-i.x,n.target.z-i.z)<.9?(e.tx=n.target.x,e.tz=n.target.z,e.ty=n.target.y??i.y,e.tyaw=n.target.yaw):(e.tx=i.x,e.tz=i.z,e.ty=i.y,e.tyaw=void 0),")
rep("this.setSit(e,!!e.arriveSit),e.arrivalRect", "(e.arriveSit&&e.tyaw!==void 0&&(e.yaw=e.tyaw),e.tyaw=void 0),this.setSit(e,!!e.arriveSit),e.arrivalRect")
# --- standing up never gets stuck ---
rep("standUp(){let e=this.player;if(!e.seated)return;e.seated=!1;let t=Math.sin(e.yaw)*.25,n=Math.cos(e.yaw)*.25;this.hit(e.x+t,e.z+n,e.y,.22)||(e.x+=t,e.z+=n)}",
    "standUp(){let e=this.player;if(!e.seated)return;e.seated=!1;if(!this.hit(e.x,e.z,e.y,.22))return;for(let r of[.3,.5,.75,1,1.3])for(let a of[0,Math.PI/2,-Math.PI/2,Math.PI,Math.PI/4,-Math.PI/4,3*Math.PI/4,-3*Math.PI/4]){let t=Math.sin(e.yaw+a)*r,n=Math.cos(e.yaw+a)*r;if(!this.hit(e.x+t,e.z+n,e.y,.22)){e.x+=t,e.z+=n;return}}}")
# --- desks never under a swinging door ---
rep("let[C,w]=g(p/2+.3,.9),T=[];if(c.desks!==!1){", "let[C,w]=g(p/2+.3,.9),T=[],RN=e;if(c.desks!==!1){")
rep("let e=.8+r*t,[i,o]=g(e,n);this.desk(i,o,a,_[0],_[1]);let[s,c]=g(e,n+.45);", "let e=.8+r*t,[i,o]=g(e,n),[s,c]=g(e,n+.45),SH=window.__JL_DESKSH?window.__JL_DESKSH(RN,i,o,s,c):null;SH&&(i+=SH[0],o+=SH[1],s+=SH[0],c+=SH[1]);this.desk(i,o,a,_[0],_[1]);")
# --- world: remove brown blocks (pátio, bathrooms) and the grey block in the physics lab ---
rep("for(let[e,t]of[[60,196],[560,196],[1060,540]])n.pbox(", "for(let[e,t]of[])n.pbox(")
# The administrator uses the same black outfit as the Prof. Gustavo NPC.
rep("i=Wm(e.outfit||`Uniforme padrão`),{shirt:a,pants:o}=i", "i=e.style===`gustavo`?{...Wm(e.outfit||`Uniforme padrão`),shirt:`#151515`,pants:`#111111`}:Wm(e.outfit||`Uniforme padrão`),{shirt:a,pants:o}=i")
rep("n.box(Z(1750),1,Z(20),Z(1782),3.35,Z(52),`#727e87`,!0),n.box(Z(1749),1.08,Z(20)-.02,Z(1765),3.27,Z(21),`#aeb8be`),n.box(Z(1766),1.08,Z(20)-.02,Z(1781),3.27,Z(21),`#939fa7`),", "")
# director office + coordination are rebuilt by the mods
d0 = s.index("{n.pbox(1558,686,1795,828,1,1.012,`#3a1d1d`);let t=Z(1700),r=Z(757);")
d1 = s.index("n.label(`PEDAGOGIA`,Z(1558)-.15,3.4,Z(609),1.3);", d0) + len("n.label(`PEDAGOGIA`,Z(1558)-.15,3.4,Z(609),1.3);")
blk = s[d0:d1]
assert blk.count("n.lightsDirector.push(i)") == 1 and len(blk) < 2600, len(blk)
s = s[:d0] + "{let t=Z(1700),r=Z(757);let i=new _c(`#ff2a1a`,0,9,1.6);i.position.set(t,3.8,r),e.add(i),n.lightsDirector.push(i)}" + s[d1:]
# director room is only dark during the scolding
rep("let P=this.state!==`menu`&&this.inDirector(),", "let P=this.state!==`menu`&&this.mode===`director`&&this.inDirector(),")
# computer room rebuilt by the mods (keep the interaction point)
c0 = s.index("let t=Z(1187),r=Z(660);n.box(t-1.6,e,r-.6,t+1.6,4.26,r+.6,`#d8c7a5`,!0);")
c1 = s.index("for(let e=600;e<=700;e+=25)i(Z(1064)+.5,Z(e),1,0)}", c0) + len("for(let e=600;e<=700;e+=25)i(Z(1064)+.5,Z(e),1,0)}")
s = s[:c0] + "}" + s[c1:]
# bathroom fixtures rebuilt by the mods (keep stalls/doors, colliders stay)
rep("n.box(r+.21,0,o-.55,r+.77,.45,o-.1,`#ffffff`,!0),", "n.colliders.push({x0:r+.21,x1:r+.77,y0:0,y1:.45,z0:o-.55,z1:o-.1}),(window.__JL_TOILETS=window.__JL_TOILETS||[]).push([r+.49,o-.3]),")
rep("n.box(a,.78,o,a+.78,.88,o+.62,`#e9e9e9`,!0),n.box(a+.16,.88,o+.14,a+.62,.94,o+.48,`#b9c4cc`),n.box(a+.32,.94,o+.25,a+.38,1.18,o+.31,`#a5adb4`);", "n.colliders.push({x0:a,x1:a+.78,y0:0,y1:.88,z0:o,z1:o+.62}),(window.__JL_SINKS=window.__JL_SINKS||[]).push([a,o,r===`FEMININO`]);")
# --- NPC hooks (director look, coordination staff, McLovin) ---
rep("this.scene.add(this.dirEyes),", "this.scene.add(this.dirEyes),window.__JL_NPCS&&window.__JL_NPCS(this),")
rep("this.dirEyes.position.set(D.x-.1984*(1+O*.12),k,D.z),this.dirEyes.rotation.y=D.yaw,", "this.dirEyes.parent===this.scene&&(this.dirEyes.position.set(D.x-.1984*(1+O*.12),k,D.z),this.dirEyes.rotation.y=D.yaw),")
rep("let c=n.kind===`teacher`&&i<.3&&!n.sit,", "let c=(n.kind===`teacher`||n.gest)&&i<.3&&!n.sit,")
rep("if(this.updateFx(e),this.muambeira&&this.muambaGem){", "if(window.__JL_POSTANIM&&window.__JL_POSTANIM(this,e),this.updateFx(e),this.muambeira&&this.muambaGem){")
rep("this.state===`play`?this.update(t):", "this.state===`play`?(this.update(t),window.__JL_TICK&&window.__JL_TICK(this,t)):")
rep("interact(){let e=this.player;if(this.nearMuambeira()){this.talkToMuambeira();return}", "interact(){let e=this.player;if(window.__JL_MCL_E&&window.__JL_MCL_E(this))return;if(this.nearMuambeira()){this.talkToMuambeira();return}")
rep("this.nearMuambeira()&&(i=this.muambaFree()?`E — Falar com a Muambeira do 2°B`:`A Muambeira do 2°B está em aula (fale com ela no recreio)`),", "this.nearMuambeira()&&(i=this.muambaFree()?`E — Falar com a Muambeira do 2°B`:`A Muambeira do 2°B está em aula (fale com ela no recreio)`),window.__JL_MCL_P&&(i=window.__JL_MCL_P(this,i)),")
# --- paintball missions in the challenges panel ---
rep("availableMissions(){if(this.discipline===", "availableMissions(){return this.__am().concat(window.__PB_MISSIONS?window.__PB_MISSIONS(this):[])}__am(){if(this.discipline===")
rep("children:t?.question||`Conclua a atividade prática no laboratório.`", "children:e.hint||t?.question||`Conclua a atividade prática no laboratório.`")

# --- round 3: story quests (McLovin / Loyola Oculta / zombies / IT), items, hooks ---
rep("Z:Z,Vm:Vm,Ym:Ym};function Qv(e,t=ah()){", "Z:Z,Vm:Vm,Ym:Ym,by:by,gy:gy};function Qv(e,t=ah()){")
rep("dialogChoose(e){let t=this.dialog;", "dialogChoose(e){let t=this.dialog;if(window.__JL_DLG&&t&&window.__JL_DLG(this,t,e))return;")
rep("dialogContinue(){this.closeDialog()}", "dialogContinue(){if(window.__JL_DLGC&&this.dialog&&window.__JL_DLGC(this,this.dialog))return;this.closeDialog()}")
rep("updatePlayer(e){", "updatePlayer(e){if(window.__JL_FREEZE&&window.__JL_FREEZE(this))return;")
rep("toggleHatch(e=0){this.__wgc=null;", "toggleHatch(e=0){this.__wgc=null;if(window.__JL_HATCH&&window.__JL_HATCH(this,e))return;")
rep("if(t.name===`door`&&t.targetId!==void 0){let n=this.world.doors[t.targetId];if(!n)return;", "if(t.name===`door`&&t.targetId!==void 0){let n=this.world.doors[t.targetId];if(!n)return;if(window.__JL_DOOR&&window.__JL_DOOR(this,n))return;")
rep("(n.open||=!0,n.autoCloseAt=this.time+3.8)}}updateAutomaticDo", "(n.locked||(n.open||=!0,n.autoCloseAt=this.time+3.8))}}updateAutomaticDo")
rep("n.updateMatrixWorld();try{this.beforeDraw(e),this.renderer.render(this.scene,n),this.renderErrorShown=!1}", "window.__JL_CAM&&window.__JL_CAM(this,n,e),n.updateMatrixWorld();try{this.beforeDraw(e),this.renderer.render(this.scene,n),this.renderErrorShown=!1}")
rep("className:`bg-white/8 rounded-xl border border-white/15 p-3`", "className:window.__JL_MCLS?window.__JL_MCLS(e,i):`bg-white/8 rounded-xl border border-white/15 p-3`")
rep("children:i?`✓ Desafio concluído`:`Verificar desafio`", "children:e.story?(i?`✓ Missão concluída`:e.status||`Missão em andamento`):i?`✓ Desafio concluído`:`Verificar desafio`")
# legendary shirts (−20% health loss) + the almoxarifado key item
rep("my=[py(", "my=[{id:`camisetaTWD`,name:`Camiseta Lendária The Walking Dead`,slot:`shirt`,legendary:!0,healthLoss:.2,needsSpeed:0,examine:`Prêmio da missão \"Sobrevivente do Ataque Zumbi do Loyola\". Camiseta preta com um zumbi aterrorizante.`},{id:`camisetaIT`,name:`Camiseta Lendária do IT`,slot:`shirt`,legendary:!0,healthLoss:.2,needsSpeed:0,examine:`Prêmio da missão \"Sobrevivi ao IT\". Camiseta cinza com o rosto do palhaço.`},py(")
rep("var Wy={", "var Wy={camisetaTWD:`/assets/print_twd.jpg`,camisetaIT:`/assets/print_it.jpg`,")
rep("Zy={camisetaAthletico:", "Zy={camisetaTWD:{tee:`#141414`,collar:`#141414`,paint:(e,t,n,r,i)=>r.at(e,0,1.1,()=>qy(e,i,.25,.34))},camisetaIT:{tee:`#a8aaac`,collar:`#a8aaac`,paint:(e,t,n,r,i)=>r.at(e,0,1.12,()=>qy(e,i,.26,.28))},camisetaAthletico:")
KEY_SVG = "data:image/svg+xml;utf8," + "%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'%3E%3Ccircle cx='13' cy='20' r='7' fill='none' stroke='%23d9b13b' stroke-width='4'/%3E%3Cpath d='M20 20h15M30 20v6M34 20v4' stroke='%23d9b13b' stroke-width='4' stroke-linecap='round'/%3E%3C/svg%3E"
rep("var tS={", "var tS={camisetaTWD:`/assets/icon_twd.png`,camisetaIT:`/assets/icon_it.png`,chaveAlmox:`" + KEY_SVG + "`,")
rep("function wy(e){let t=gy(e.kind)??fy(e.kind);", "function wy(e){if(e.kind===`chaveAlmox`)return`Chave do almoxarifado`;let t=gy(e.kind)??fy(e.kind);")
rep("function Ty(e){let t=gy(e.kind)??fy(e.kind);", "function Ty(e){if(e.kind===`chaveAlmox`)return`Cópia da chave do almoxarifado que o McLovin do 1°A te deu. Abre a porta do almoxarifado, ao lado do 3°C.`;let t=gy(e.kind)??fy(e.kind);")
rep("function Ey(e){return gy(e.kind)", "function Ey(e){return e.kind===`chaveAlmox`?`Examinar`:gy(e.kind)")
rep("useItem(e){if(this.state!==`play`)return;let t=this.inventory[e];if(!t)return;", "useItem(e){if(this.state!==`play`)return;let t=this.inventory[e];if(!t)return;if(t.kind===`chaveAlmox`){this.examineItem(t);return}")
# --- round 4: preserve overlays and add inspected map / points ---
rep("function wy(e){", "function wy(e){if(window.__JL_ITEM_NAME){let n=window.__JL_ITEM_NAME(e);if(n)return n}")
rep("function Ty(e){", "function Ty(e){if(window.__JL_ITEM_DESC){let n=window.__JL_ITEM_DESC(e);if(n)return n}")
rep("function Ey(e){", "function Ey(e){if(e.kind===`mapaEsgoto`)return`Abrir mapa`;if(e.kind===`fichasPontos`)return`Transformar em XP`;")
rep("let t=this.inventory[e];if(!t)return;if(t.kind===`chaveAlmox`)", "let t=this.inventory[e];if(!t)return;if(window.__JL_ITEM_USE&&window.__JL_ITEM_USE(this,t))return;if(t.kind===`chaveAlmox`)")
rep("var tS={", "var tS={mapaEsgoto:`/assets/icon_mapa.png`,fichasPontos:`/assets/icon_fichas.png`,")
rep("this.phoneView.group.visible=t,t){", "this.phoneView.group.visible=t,this.phoneView.group.traverse(o=>{o.frustumCulled=!1}),t){")
# Plain sewer doors had no handle: their latch timer never counted down, freezing the spring.
rep("i=t.handleT||0,a=t.open?30:46", "i=t.handle?(t.handleT||0):0,a=t.open?30:46")
# Remove the tablet cabinet body, doors and handles (not the learning terminal).
t0 = s.index("let l=Z(850),u=Z(610),d=Z(700);")
t1 = s.index("let f=Z(880),p=Z(720);", t0)
s = s[:t0] + s[t1:]
mods_dir = os.path.join(ROOT, "host", "mods")
mods_js = "\n".join(open(os.path.join(mods_dir, f), encoding="utf-8").read() for f in sorted(os.listdir(mods_dir)) if f.endswith(".js"))
out = bootstrap.strip() + "\n" + mods_js + "\n" + s
h = hashlib.sha1(out.encode()).hexdigest()[:8]
new_name = f"index-loyola-{h}.js"

assets = os.path.join(PUB, "assets")
os.makedirs(assets, exist_ok=True)
for f in os.listdir(assets):
    if f.startswith("index-loyola-") and f.endswith(".js"):
        os.remove(os.path.join(assets, f))
for f in os.listdir(os.path.join(ORIG, "assets")):
    if f == SRC_JS: continue
    shutil.copy2(os.path.join(ORIG, "assets", f), os.path.join(assets, f))
open(os.path.join(assets, new_name), "w", encoding="utf-8").write(out)
html = open(os.path.join(ORIG, "index.html"), encoding="utf-8").read()
assert SRC_JS in html
html = html.replace(SRC_JS, new_name)
html = html.replace("aulas, laboratório, muambeira, escola oculta e esgoto no subsolo.", "aulas, laboratório, muambeira, escola oculta, esgoto e o Paintball do Loyola.")
open(os.path.join(PUB, "jogo.html"), "w", encoding="utf-8").write(html)
extra = os.path.join(ROOT, "host", "extra")
for f in os.listdir(extra):
    shutil.copy2(os.path.join(extra, f), os.path.join(assets, f))
for f in ("favicon.svg",):
    shutil.copy2(os.path.join(ORIG, f), os.path.join(PUB, f))
print("patched bundle:", new_name, "paintball version:", PB_VER)
